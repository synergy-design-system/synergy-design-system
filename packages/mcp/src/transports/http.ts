/* eslint-disable complexity */
/* eslint-disable @typescript-eslint/no-misused-promises */
import { randomUUID } from 'node:crypto';
import {
  type Server as HttpServer,
  type IncomingMessage,
  type ServerResponse,
  createServer as createHttpServer,
} from 'node:http';
import {
  type Server as HttpsServer,
  createServer as createHttpsServer,
} from 'node:https';
import { readFileSync } from 'node:fs';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  type RequestId,
  isJSONRPCErrorResponse,
  isJSONRPCRequest,
  isJSONRPCResultResponse,
} from '@modelcontextprotocol/sdk/types.js';
import { getMetadataInfo, getSynergyLogo } from '@synergy-design-system/metadata';
import { runWithLoggingContext } from '../utilities/logging-context.js';
import type { McpRuntimeConfig } from '../utilities/config.js';
import type { TransportInstance } from './index.js';

type NodeServer = HttpServer | HttpsServer;

/**
 * Session idle timeout in milliseconds.
 */
const SESSION_IDLE_TIMEOUT_MS = 60 * 60 * 1000;

/**
 * Session cleanup interval in milliseconds.
 */
const SESSION_CLEANUP_INTERVAL_MS = 60 * 1000;

type HttpSession = {
  activeRequests: number;
  lastActivity: number;
  pendingRequests: Set<RequestId>;
  transport: StreamableHTTPServerTransport;
};

/**
 * Creates an HTTP or HTTPS transport for the MCP server.
 * Serves the MCP protocol on a fixed /mcp endpoint.
 * Each client session gets its own transport + server instance,
 * tracked by the mcp-session-id header.
 *
 * @param serverFactory A factory function that creates a new MCP server instance per session
 * @param config The runtime configuration with interface, port, and optional TLS settings
 * @returns A transport instance
 */
export async function createHttpTransport(
  serverFactory: () => McpServer,
  config: McpRuntimeConfig,
): Promise<TransportInstance> {
  const { host, port, tls } = config;
  const hasValidTls = tls?.keyPath && tls?.certPath;

  // Resolve metadata version info once at startup for use in response headers
  let metadataVersion: string | undefined;
  let metadataBuildDate: string | undefined;

  try {
    const info = await getMetadataInfo();
    metadataVersion = info.version;
    metadataBuildDate = info.builtAt;
  } catch {
    process.stderr.write('[synergy-mcp] Warning: could not read metadata version info\n');
  }

  // Read TLS files if HTTPS is enabled
  let keyContent: Buffer | undefined;
  let certContent: Buffer | undefined;

  if (hasValidTls) {
    try {
      keyContent = readFileSync(tls.keyPath!);
      certContent = readFileSync(tls.certPath!);
    } catch (error) {
      throw new Error(
        `Failed to read TLS files: ${error instanceof Error ? error.message : String(error)}`,
        { cause: error },
      );
    }
  }

  // Create the appropriate server
  let nodeServer: NodeServer;
  let protocol = 'http';

  if (hasValidTls && keyContent && certContent) {
    protocol = 'https';
    nodeServer = createHttpsServer({
      cert: certContent,
      key: keyContent,
    });
  } else {
    nodeServer = createHttpServer();
  }

  const sessions = new Map<string, HttpSession>();
  let cleanupTimer: NodeJS.Timeout | undefined;
  let stopping = false;

  const handleSessionRequest = async (
    sessionState: HttpSession,
    req: IncomingMessage,
    res: ServerResponse,
  ) => {
    const session = sessionState;
    // The SDK handler may return before SSE closes, or continue after a disconnect.
    session.activeRequests += 2;
    session.lastActivity = Date.now();
    res.once('close', () => {
      session.activeRequests -= 1;
      session.lastActivity = Date.now();
    });
    try {
      await runWithLoggingContext(
        {
          sessionId: session.transport.sessionId ?? 'pending-http',
          transport: 'http',
        },
        async () => session.transport.handleRequest(req, res),
      );
    } finally {
      session.activeRequests -= 1;
      session.lastActivity = Date.now();
    }
  };

  // Create request handler that routes to the transport
  nodeServer.on('request', async (req: IncomingMessage, res: ServerResponse) => {
    // Route only /mcp requests to the transport
    const url = req.url || '/';
    if (!url.startsWith('/mcp')) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Not Found\n');
      return;
    }

    // Expose metadata version info on every /mcp response
    if (metadataVersion !== undefined) {
      res.setHeader('x-synergy-metadata-version', metadataVersion);
    }
    if (metadataBuildDate !== undefined) {
      res.setHeader('x-synergy-metadata-build-date', metadataBuildDate);
    }

    if (stopping) {
      res.statusCode = 503;
      res.end('Server shutting down\n');
      return;
    }

    try {
      const sessionId = req.headers['mcp-session-id'] as string | undefined;

      if (sessionId) {
        // Route to existing session
        const existing = sessions.get(sessionId);
        if (!existing) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: { code: -32000, message: 'Unknown session ID' },
            id: null,
            jsonrpc: '2.0',
          }));
          return;
        }
        await handleSessionRequest(existing, req, res);
        return;
      }

      // New client — create a dedicated server + transport pair
      const newServer = serverFactory();
      let session: HttpSession;
      const transport = new StreamableHTTPServerTransport({
        onsessioninitialized: sid => {
          sessions.set(sid, session);
        },
        sessionIdGenerator: () => randomUUID(),
      });

      session = {
        activeRequests: 0,
        lastActivity: Date.now(),
        pendingRequests: new Set(),
        transport,
      };

      transport.onclose = () => {
        if (transport.sessionId) {
          sessions.delete(transport.sessionId);
        }
      };

      // Track protocol work independently of the lifetime of its HTTP response.
      transport.onmessage = message => {
        session.lastActivity = Date.now();
        if (isJSONRPCRequest(message)) {
          session.pendingRequests.add(message.id);
        }
      };
      const send = transport.send.bind(transport);
      transport.send = async (message, options) => {
        try {
          await send(message, options);
        } finally {
          if (
            (isJSONRPCResultResponse(message) || isJSONRPCErrorResponse(message))
            && message.id !== undefined
          ) {
            session.pendingRequests.delete(message.id);
          }
          session.lastActivity = Date.now();
        }
      };

      try {
        await newServer.connect(transport);
        await handleSessionRequest(session, req, res);
      } finally {
        if (!transport.sessionId) {
          await transport.close();
        }
      }
    } catch (error) {
      // Only write error response if headers haven't been sent yet
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Internal Server Error\n');
      }
      process.stderr.write(
        `[synergy-mcp] HTTP handler error: ${error instanceof Error ? error.message : String(error)}\n`,
      );
    }
  });

  return {
    start: async () => new Promise((resolve, reject) => {
      nodeServer.on('error', (error) => {
        if ((error as NodeJS.ErrnoException).code === 'EADDRINUSE') {
          reject(
            new Error(`Port ${port} is already in use. Please choose a different port.`),
          );
        } else {
          reject(new Error(`Server error: ${error instanceof Error ? error.message : String(error)}`));
        }
      });

      nodeServer.once('listening', () => {
        stopping = false;
        cleanupTimer = setInterval(() => {
          const now = Date.now();
          sessions.forEach((session, sid) => {
            if (
              session.activeRequests === 0
              && session.pendingRequests.size === 0
              && now - session.lastActivity >= SESSION_IDLE_TIMEOUT_MS
            ) {
              sessions.delete(sid);
              session.transport.close().catch((error: unknown) => {
                process.stderr.write(
                  `[synergy-mcp] Session cleanup error: ${error instanceof Error ? error.message : String(error)}\n`,
                );
              });
            }
          });
        }, SESSION_CLEANUP_INTERVAL_MS);

        // Make sure the cleanup timer doesn't keep the Node.js event loop alive
        cleanupTimer.unref();

        if (!config.silent) {
          process.stdout.write(`${getSynergyLogo()}`);
          process.stdout.write(
            `[synergy-mcp] ✓ ${protocol.toUpperCase()} server started at ${protocol}://${host}:${port}\n`,
          );
          process.stdout.write(`[synergy-mcp] ✓ MCP endpoint: ${protocol}://${host}:${port}/mcp\n`);
        }
        resolve();
      });

      nodeServer.listen(port, host);
    }),

    stop: async () => {
      stopping = true;
      clearInterval(cleanupTimer);

      await Promise.all([
        new Promise<void>((resolve, reject) => {
          nodeServer.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });
        }),
        ...Array.from(sessions.values(), session => session.transport.close()),
      ]);
      if (!config.silent) {
        process.stdout.write('[synergy-mcp] ✓ Server stopped\n');
      }
    },
  };
}
