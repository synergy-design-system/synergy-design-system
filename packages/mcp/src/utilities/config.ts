import { readFile } from 'node:fs/promises';
import { z } from 'zod';
import {
  INTENT_DEFAULT_FRAMEWORK,
  INTENT_DEFAULT_PHASES,
  INTENT_FRAMEWORK_VALUES,
  INTENT_PHASE_VALUES,
} from './intent.js';

/**
 * Zod schema for the synergy-mcp.json configuration file.
 * All fields are optional and fall back to built-in defaults when absent.
 */
export const McpRuntimeConfigSchema = z.object({
  /**
   * Compression mode for tool response payloads.
   * 'none': No compression (default)
   * 'toon': Use toon format encoding for structured data
   * @default 'none'
   */
  compression: z.enum(['none', 'toon']).default('none'),

  /**
   * HTTP server host/interface when interface is 'http'.
   * Use 127.0.0.1 for local-only access or 0.0.0.0 to listen on all IPv4 interfaces.
   * @default '127.0.0.1'
   */
  host: z
    .string()
    .min(1)
    .default('127.0.0.1'),

  /**
   * Whether to prepend AI guidance rules to tool responses.
   * Set to false to strip the rules preface from all tool outputs.
   * @default true
   */
  includeAiRules: z.boolean().default(true),

  /**
   * Server interface/transport mode.
   * 'stdio': Run over stdin/stdout (default, for editor/CLI integration)
   * 'http': Run as HTTP/HTTPS server (requires --port or config.port)
   * @default 'stdio'
   */
  interface: z.enum(['stdio', 'http']).default('stdio'),

  /**
   * Logging configuration.
   * Providers are opt-in; by default no provider is enabled.
   */
  logging: z.object({
    localFile: z.object({
      /**
       * Base directory for local tool call logs.
       * If null, local file logging is disabled.
       * @default null
       */
      path: z.string().min(1).nullable().default(null),
    }).default({ path: null }),
    stdout: z.object({
      /**
       * Whether to emit tool call logs as JSONL to stdout.
       * Useful for containerised deployments where logs are collected from stdout.
       * Note this is incompatible with interface "stdio" (stdout carries the MCP wire protocol).
       * @default false
       */
      enabled: z.boolean().default(false),
    }).default({ enabled: false }),
  }).default({
    localFile: { path: null },
    stdout: { enabled: false },
  }),

  /**
   * HTTP server port when interface is 'http'.
   * Must be between 1 and 65535.
   * @default 9119
   */
  port: z
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(9119),

  /**
   * Suppresses non-essential startup/status output on stdout.
   * Useful in container environments where only protocol output and explicit
   * structured logs should be emitted.
   *
   * Note: This does not disable protocol output in stdio mode and does not
   * affect explicit logging providers (e.g. logging.stdout).
   * @default false
   */
  silent: z.boolean().default(false),

  /**
   * TLS configuration for HTTPS mode.
   * Both keyPath and certPath must be provided together to enable HTTPS.
   * If provided, the HTTP server will use HTTPS instead.
   */
  tls: z.object({
    /**
     * Path to the TLS certificate file (PEM format).
     */
    certPath: z.string().optional(),
    /**
     * Path to the TLS private key file (PEM format).
     */
    keyPath: z.string().optional(),
  }).default({}).refine(
    val => {
      // Both must be present or both must be absent
      const hasKey = val.keyPath !== undefined;
      const hasCert = val.certPath !== undefined;
      return hasKey === hasCert;
    },
    {
      message: 'Both tls.keyPath and tls.certPath must be provided together',
      path: ['tls'],
    },
  ),

  /**
   * Per-tool default overrides.
   * Each key corresponds to a tool and contains the subset of that tool's
   * parameters that have configurable defaults.
   */
  tools: z.object({
    assetInfo: z.object({
      /**
       * Default iconset used when no iconset is provided by the caller.
       * @default 'current'
       */
      iconset: z.enum([
        'legacy', 'v2', 'synergy2018', 'brand2018', 'sick2018',
        'current', 'default', 'brand2025', 'sick2025', 'synergy2025', 'new', 'next', 'v3',
      ]).default('current'),
    }).default({ iconset: 'current' }),

    componentInfo: z.object({
      /**
       * Default framework when no framework is provided by the caller.
       * @default 'vanilla'
       */
      framework: z.enum(['react', 'vue', 'angular', 'vanilla']).default('vanilla'),
      /**
       * Default metadata layer when no layer is provided by the caller.
       * @default 'interface'
       */
      layer: z.enum(['full', 'examples', 'interface', 'rules']).default('interface'),
    }).default({ framework: 'vanilla', layer: 'interface' }),

    davinciMigrationInfo: z.object({
      /**
       * Default migration package when none is provided by the caller.
       * @default 'basic-elements'
       */
      package: z.enum(['basic-elements', 'dashboard-elements']).default('basic-elements'),
    }).default({ package: 'basic-elements' }),

    davinciMigrationList: z.object({
      /**
       * Default migration package when none is provided by the caller.
       * @default 'basic-elements'
       */
      package: z.enum(['basic-elements', 'dashboard-elements']).default('basic-elements'),
    }).default({ package: 'basic-elements' }),

    intentCategoriesList: z.object({
      /**
       * Default intent phases when none are provided by the caller.
      * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
    }).default({ includePhases: [...INTENT_DEFAULT_PHASES] }),

    intentComponentGuide: z.object({
      /**
       * Default framework when no framework is provided by the caller.
       * @default 'vanilla'
       */
      framework: z.enum(INTENT_FRAMEWORK_VALUES).default(INTENT_DEFAULT_FRAMEWORK),
      /**
       * Default intent phases when none are provided by the caller.
      * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
    }).default({
      framework: INTENT_DEFAULT_FRAMEWORK,
      includePhases: [...INTENT_DEFAULT_PHASES],
    }),

    intentComponentValidate: z.object({
      /**
       * Default framework when no framework is provided by the caller.
       * @default 'vanilla'
       */
      framework: z.enum(INTENT_FRAMEWORK_VALUES).default(INTENT_DEFAULT_FRAMEWORK),
      /**
       * Default intent phases when none are provided by the caller.
      * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
    }).default({
      framework: INTENT_DEFAULT_FRAMEWORK,
      includePhases: [...INTENT_DEFAULT_PHASES],
    }),

    intentDiscover: z.object({
      /**
       * Default intent phases when none are provided by the caller.
       * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
    }).default({ includePhases: [...INTENT_DEFAULT_PHASES] }),

    intentOptions: z.object({
      /**
       * Default framework when no framework is provided by the caller.
       * @default 'vanilla'
       */
      framework: z.enum(INTENT_FRAMEWORK_VALUES).default(INTENT_DEFAULT_FRAMEWORK),
      /**
       * Include non-renderable candidates by default.
       * @default false
       */
      includeDiagnostics: z.boolean().default(false),
      /**
       * Default intent phases when none are provided by the caller.
      * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
      /**
       * Default maximum number of alternatives.
       * @default 5
       */
      maxAlternatives: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(5),
    }).default({
      framework: INTENT_DEFAULT_FRAMEWORK,
      includeDiagnostics: false,
      includePhases: [...INTENT_DEFAULT_PHASES],
      maxAlternatives: 5,
    }),

    intentTaskRecommendations: z.object({
      /**
       * Default framework when no framework is provided by the caller.
       * @default 'vanilla'
       */
      framework: z.enum(INTENT_FRAMEWORK_VALUES).default(INTENT_DEFAULT_FRAMEWORK),
      /**
       * Default intent phases when none are provided by the caller.
      * @default ['experimental']
       */
      includePhases: z.array(z.enum(INTENT_PHASE_VALUES)).default([...INTENT_DEFAULT_PHASES]),
      /**
       * Default maximum number of alternatives.
       * @default 5
       */
      maxAlternatives: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(5),
    }).default({
      framework: INTENT_DEFAULT_FRAMEWORK,
      includePhases: [...INTENT_DEFAULT_PHASES],
      maxAlternatives: 5,
    }),

    migrationInfo: z.object({
      /**
       * Default Synergy package when none is provided by the caller.
       * @default 'components'
       */
      synergyPackage: z.enum(['assets', 'components', 'styles', 'tokens']).default('components'),
    }).default({ synergyPackage: 'components' }),

    migrationList: z.object({
      /**
       * Default Synergy package when none is provided by the caller.
       * @default 'components'
       */
      synergyPackage: z.enum(['assets', 'components', 'styles', 'tokens']).default('components'),
    }).default({ synergyPackage: 'components' }),

    setup: z.object({
      /**
       * Whether to include limitations in setup output by default.
       * @default true
       */
      includeLimitations: z.boolean().default(true),
    }).default({ includeLimitations: true }),

    tokenInfo: z.object({
      /**
       * Default token scope when none is provided by the caller.
       * 'components' returns base component tokens (js/scss/themes).
       * 'charts' returns chart palette tokens.
       * @default 'components'
       */
      tokenScope: z.enum(['components', 'charts']).default('components'),

      /**
       * Default token output type when none is provided by the caller.
       * @default 'css'
       */
      type: z.enum(['javascript', 'css', 'sass']).default('css'),
    }).default({ tokenScope: 'components', type: 'css' }),
  }).default({
    assetInfo: { iconset: 'current' },
    componentInfo: { framework: 'vanilla', layer: 'interface' },
    davinciMigrationInfo: { package: 'basic-elements' },
    davinciMigrationList: { package: 'basic-elements' },
    intentCategoriesList: { includePhases: [...INTENT_DEFAULT_PHASES] },
    intentComponentGuide: { framework: INTENT_DEFAULT_FRAMEWORK, includePhases: [...INTENT_DEFAULT_PHASES] },
    intentComponentValidate: { framework: INTENT_DEFAULT_FRAMEWORK, includePhases: [...INTENT_DEFAULT_PHASES] },
    intentDiscover: { includePhases: [...INTENT_DEFAULT_PHASES] },
    intentOptions: {
      framework: INTENT_DEFAULT_FRAMEWORK,
      includeDiagnostics: false,
      includePhases: [...INTENT_DEFAULT_PHASES],
      maxAlternatives: 5,
    },
    intentTaskRecommendations: {
      framework: INTENT_DEFAULT_FRAMEWORK,
      includePhases: [...INTENT_DEFAULT_PHASES],
      maxAlternatives: 5,
    },
    migrationInfo: { synergyPackage: 'components' },
    migrationList: { synergyPackage: 'components' },
    setup: { includeLimitations: true },
    tokenInfo: { tokenScope: 'components', type: 'css' },
  }),
});

export type McpRuntimeConfig = z.infer<typeof McpRuntimeConfigSchema>;

/**
 * Built-in defaults — identical to parsing an empty object through the schema.
 */
const DEFAULT_CONFIG: McpRuntimeConfig = McpRuntimeConfigSchema.parse({});

let resolvedConfig: McpRuntimeConfig = DEFAULT_CONFIG;

/**
 * Replaces the in-memory runtime configuration.
 * Useful when startup code applies CLI overrides after file/default resolution.
 *
 * @param config The fully resolved runtime configuration to use globally.
 */
export const setRuntimeConfig = (config: McpRuntimeConfig): void => {
  resolvedConfig = config;
};

/**
 * Loads the runtime configuration from a JSON file at the given path, validates
 * it against the schema, and caches the result.  Each configured field is
 * deep-merged with built-in defaults so partial configs are always safe.
 *
 * If no path is given, or if loading / validation fails, the built-in defaults
 * are (re-)applied and a warning is written to stderr.
 *
 * @param configPath Optional absolute or relative path to a synergy-mcp.json file.
 */
export const initializeRuntimeConfig = async (configPath?: string): Promise<void> => {
  if (!configPath) {
    resolvedConfig = DEFAULT_CONFIG;
    return;
  }

  try {
    const raw = await readFile(configPath, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    resolvedConfig = McpRuntimeConfigSchema.parse(parsed);
  } catch (error) {
    process.stderr.write(
      `[synergy-mcp] Warning: Failed to load config from "${configPath}". Using built-in defaults.\n  Reason: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    resolvedConfig = DEFAULT_CONFIG;
  }
};

/**
 * Returns the current runtime configuration.
 * Falls back to built-in defaults if {@link initializeRuntimeConfig} has not
 * been called yet.
 */
export const getRuntimeConfig = (): McpRuntimeConfig => resolvedConfig;

/**
 * Returns true if at least one logging provider is enabled in the given config.
 * Use this to avoid token-counting overhead in middleware when no logging is active.
 */
export const isAnyLoggingEnabled = (config: McpRuntimeConfig): boolean => config.logging.localFile.path !== null || config.logging.stdout.enabled;
