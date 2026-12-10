import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { request as httpsRequest } from 'node:https';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  after,
  afterEach,
  before,
  beforeEach,
  describe,
  it,
  mock,
} from 'node:test';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { createHttpTransport } from '../../dist/transports/http.js';
import type { TransportInstance } from '../../dist/transports/index.js';
import { McpRuntimeConfigSchema } from '../../dist/utilities/config.js';
import {
  type HttpClientSession,
  type HttpServerHandle,
  createHttpMcpClient,
  startHttpServer,
} from '../utilities/index.ts';

const fixturesDir = resolve(dirname(fileURLToPath(import.meta.url)), '../fixtures');

describe('http session lifecycle', () => {
  const endpoint = 'http://127.0.0.1:9123/mcp';
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;
  let transport: TransportInstance;
  let stopped: boolean;
  let closedSessions: number;
  let toolStarted: ReturnType<typeof Promise.withResolvers<void>>;
  let releaseTool: ReturnType<typeof Promise.withResolvers<void>>;

  beforeEach(async () => {
    mock.timers.enable({ apis: ['Date', 'setInterval'] });
    stopped = false;
    closedSessions = 0;
    toolStarted = Promise.withResolvers<void>();
    releaseTool = Promise.withResolvers<void>();
    transport = await createHttpTransport(() => {
      const server = new McpServer({ name: 'lifecycle-test', version: '1.0.0' });
      server.server.onclose = () => { closedSessions += 1; };
      server.registerTool('wait', {}, async () => {
        toolStarted.resolve();
        await releaseTool.promise;
        return { content: [{ text: 'done', type: 'text' }] };
      });
      return server;
    }, McpRuntimeConfigSchema.parse({ interface: 'http', port: 9123, silent: true }));
    await transport.start();
  });

  afterEach(async () => {
    releaseTool.resolve();
    if (!stopped) {
      await transport.stop?.();
    }
    mock.timers.reset();
  });

  const post = async (
    sessionId: string | undefined,
    method: string,
    params: object = {},
  ) => fetch(endpoint, {
    body: JSON.stringify({ id: 1, jsonrpc: '2.0', method, params }),
    headers: {
      Accept: 'application/json, text/event-stream',
      Connection: 'close',
      'Content-Type': 'application/json',
      ...(sessionId ? { 'mcp-session-id': sessionId } : {}),
    },
    method: 'POST',
  });

  const initialize = async () => {
    const response = await post(undefined, 'initialize', {
      capabilities: {},
      clientInfo: { name: 'test', version: '1.0.0' },
      protocolVersion: '2025-11-25',
    });
    assert.equal(response.status, 200);
    await response.text();
    await nextTurn();
    const sessionId = response.headers.get('mcp-session-id');
    assert.ok(sessionId);
    return sessionId;
  };

  it('expires idle sessions, resets activity, and permits fresh initialization', async () => {
    const sessionId = await initialize();
    mock.timers.tick(hour - minute);
    const active = await post(sessionId, 'tools/list');
    assert.equal(active.status, 200);
    await active.text();
    await nextTurn();
    mock.timers.tick(hour - minute);
    await nextTurn();
    assert.equal(closedSessions, 0);
    mock.timers.tick(minute);
    await nextTurn();
    assert.equal(closedSessions, 1);
    const expired = await post(sessionId, 'tools/list');
    assert.equal(expired.status, 404);
    await expired.text();
    assert.notEqual(await initialize(), sessionId);
  });

  it('closes explicitly terminated sessions and rejects their old IDs', async () => {
    const sessionId = await initialize();
    const response = await fetch(endpoint, {
      headers: { Connection: 'close', 'mcp-session-id': sessionId },
      method: 'DELETE',
    });
    assert.equal(response.status, 200);
    await response.text();
    assert.equal(closedSessions, 1);
    const expired = await post(sessionId, 'tools/list');
    assert.equal(expired.status, 404);
    await expired.text();
  });

  it('disposes transports for unsuccessful initialization', async () => {
    const response = await post(undefined, 'tools/list');
    assert.equal(response.status, 400);
    await response.text();
    await nextTurn();
    assert.equal(closedSessions, 1);
  });

  it('protects open SSE streams and closes them on server shutdown', async () => {
    const sessionId = await initialize();
    const response = await fetch(endpoint, {
      headers: { Accept: 'text/event-stream', Connection: 'close', 'mcp-session-id': sessionId },
    });
    assert.equal(response.status, 200);
    const body = response.text();
    mock.timers.tick(2 * hour);
    await nextTurn();
    assert.equal(closedSessions, 0);
    await transport.stop?.();
    stopped = true;
    await body;
    assert.equal(closedSessions, 1);
    mock.timers.tick(2 * hour);
    assert.equal(closedSessions, 1);
  });

  it('allows reconnection after an SSE disconnect before idle expiry', async () => {
    const sessionId = await initialize();
    const response = await fetch(endpoint, {
      headers: { Accept: 'text/event-stream', Connection: 'close', 'mcp-session-id': sessionId },
    });
    assert.equal(response.status, 200);
    mock.timers.tick(2 * hour);
    await response.body?.cancel();
    const reconnected = await post(sessionId, 'tools/list');
    assert.equal(reconnected.status, 200);
    await reconnected.text();
    await nextTurn();
    mock.timers.tick(hour - minute);
    await nextTurn();
    assert.equal(closedSessions, 0);
    mock.timers.tick(minute);
    await nextTurn();
    assert.equal(closedSessions, 1);
  });

  it('protects a running tool and starts its idle grace period after completion', async () => {
    const sessionId = await initialize();
    const response = await post(sessionId, 'tools/call', { name: 'wait' });
    const body = response.text();
    await toolStarted.promise;
    mock.timers.tick(2 * hour);
    await nextTurn();
    assert.equal(closedSessions, 0);
    releaseTool.resolve();
    assert.match(await body, /done/);
    await nextTurn();
    mock.timers.tick(hour - minute);
    await nextTurn();
    assert.equal(closedSessions, 0);
    mock.timers.tick(minute);
    await nextTurn();
    assert.equal(closedSessions, 1);
  });

  it('protects a tool that keeps running after its client disconnects', async () => {
    const sessionId = await initialize();
    const response = await post(sessionId, 'tools/call', { name: 'wait' });
    await toolStarted.promise;
    await response.body?.cancel();
    await nextTurn();
    mock.timers.tick(2 * hour);
    await nextTurn();
    assert.equal(closedSessions, 0);
    releaseTool.resolve();
    await nextTurn();
    mock.timers.tick(hour);
    await nextTurn();
    assert.equal(closedSessions, 1);
  });
});

// ---------------------------------------------------------------------------
// HTTP transport tests — one server shared across all HTTP suites
// ---------------------------------------------------------------------------

describe('http transport', () => {
  let httpServer: HttpServerHandle;

  before(async () => {
    httpServer = await startHttpServer({ port: 9120 });
  });

  after(async () => {
    await httpServer.stop();
  });

  describe('basic connectivity', () => {
    let session: HttpClientSession;

    before(async () => {
      session = await createHttpMcpClient(new URL('http://127.0.0.1:9120/mcp'));
    });

    after(async () => {
      await session.close();
    });

    it('responds to listTools', async () => {
      const result = await session.client.listTools();
      assert.ok(Array.isArray(result.tools), 'listTools should return an array');
      assert.ok(result.tools.length > 0, 'server should expose at least one tool');
    });

    it('can call a tool over HTTP', async () => {
      const result = await session.client.callTool({
        arguments: {},
        name: 'component-list',
      });
      assert.ok(result.content, 'callTool should return content');
    });
  });

  describe('routing', () => {
    it('GET /health returns 404', async () => {
      const res = await fetch('http://127.0.0.1:9120/health');
      assert.equal(res.status, 404);
    });

    it('GET / returns 404', async () => {
      const res = await fetch('http://127.0.0.1:9120/');
      assert.equal(res.status, 404);
    });
  });

  describe('session isolation', () => {
    let sessionA: HttpClientSession;
    let sessionB: HttpClientSession;

    before(async () => {
      // Two separate clients connect to the same server — each gets its own session
      [sessionA, sessionB] = await Promise.all([
        createHttpMcpClient(new URL('http://127.0.0.1:9120/mcp')),
        createHttpMcpClient(new URL('http://127.0.0.1:9120/mcp')),
      ]);
    });

    after(async () => {
      await Promise.all([sessionA.close(), sessionB.close()]);
    });

    it('two concurrent clients can call tools independently', async () => {
      const [resultA, resultB] = await Promise.all([
        sessionA.client.listTools(),
        sessionB.client.listTools(),
      ]);

      assert.ok(Array.isArray(resultA.tools));
      assert.ok(Array.isArray(resultB.tools));
      assert.deepEqual(
        resultA.tools.map(t => t.name),
        resultB.tools.map(t => t.name),
        'both clients should see the same tool set',
      );
    });
  });
});

describe('http transport host override', () => {
  let httpServer: HttpServerHandle;

  before(async () => {
    httpServer = await startHttpServer({ host: '0.0.0.0', port: 9122 });
  });

  after(async () => {
    await httpServer.stop();
  });

  it('accepts connections when bound to all IPv4 interfaces', async () => {
    const session = await createHttpMcpClient(new URL('http://127.0.0.1:9122/mcp'));

    try {
      const result = await session.client.listTools();
      assert.ok(Array.isArray(result.tools), 'listTools should return an array');
      assert.ok(result.tools.length > 0, 'server should expose at least one tool');
    } finally {
      await session.close();
    }
  });
});

// ---------------------------------------------------------------------------
// HTTPS transport tests — one server shared across all HTTPS suites
// ---------------------------------------------------------------------------

describe('https transport', () => {
  let httpsServer: HttpServerHandle;
  const httpsPort = 9121;
  const keyPath = resolve(fixturesDir, 'server.key');
  const certPath = resolve(fixturesDir, 'server.crt');

  before(async () => {
    httpsServer = await startHttpServer({
      port: httpsPort,
      tlsCertPath: certPath,
      tlsKeyPath: keyPath,
    });
  });

  after(async () => {
    await httpsServer.stop();
  });

  describe('basic connectivity', () => {
    it('MCP initialize POST over HTTPS returns a valid result', async () => {
      // Send a real MCP initialize request over HTTPS using self-signed cert
      const body = JSON.stringify({
        id: 1,
        jsonrpc: '2.0',
        method: 'initialize',
        params: {
          capabilities: {},
          clientInfo: { name: 'test', version: '1.0.0' },
          protocolVersion: '2024-11-05',
        },
      });

      const responseText = await new Promise<string>((resolveBody, rejectBody) => {
        const req = httpsRequest(
          {
            headers: {
              Accept: 'application/json, text/event-stream',
              'Content-Length': Buffer.byteLength(body),
              'Content-Type': 'application/json',
            },
            hostname: '127.0.0.1',
            method: 'POST',
            path: '/mcp',
            port: httpsPort,
            rejectUnauthorized: false,
          },
          res => {
            const chunks: Buffer[] = [];
            res.on('data', (chunk: Buffer) => chunks.push(chunk));
            res.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')));
          },
        );
        req.on('error', rejectBody);
        req.write(body);
        req.end();
      });

      // Response is SSE — extract the data line
      const dataLine = responseText.split('\n').find(l => l.startsWith('data:'));
      assert.ok(dataLine, 'response should contain an SSE data line');
      const parsed = JSON.parse(dataLine.slice('data:'.length).trim()) as {
        id: number;
        jsonrpc: string;
        result: { protocolVersion: string; serverInfo: { name: string } };
      };
      assert.equal(parsed.jsonrpc, '2.0');
      assert.equal(parsed.id, 1);
      assert.ok(parsed.result?.serverInfo?.name, 'should include serverInfo');
    });
  });

  describe('TLS verification', () => {
    it('raw HTTPS request returns a JSON-RPC error, not a TLS failure', async () => {
      // A raw GET is not a valid MCP request, but we should receive a JSON-RPC
      // error — not a connection/TLS error — proving TLS is terminating correctly.
      const body = await new Promise<string>((resolveBody, rejectBody) => {
        const req = httpsRequest(
          {
            hostname: '127.0.0.1',
            method: 'GET',
            path: '/mcp',
            port: httpsPort,
            rejectUnauthorized: false,
          },
          res => {
            const chunks: Buffer[] = [];
            res.on('data', (chunk: Buffer) => chunks.push(chunk));
            res.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')));
          },
        );
        req.on('error', rejectBody);
        req.end();
      });

      const parsed = JSON.parse(body) as { jsonrpc: string; error: { code: number } };
      assert.equal(parsed.jsonrpc, '2.0');
      assert.ok(typeof parsed.error?.code === 'number', 'should include a JSON-RPC error code');
    });
  });
});
