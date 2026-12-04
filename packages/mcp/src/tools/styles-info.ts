import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  getDataForStyle,
  getStyleMetadata,
} from '@synergy-design-system/metadata';
import {
  buildStyleRecovery,
  createToolAnnotations,
  getEntityExample,
  getToolRule,
  toolHandler,
} from '../utilities/index.js';

/**
 * Simple tool to retrieve information about a given style in the Synergy Design System.
 * @param server - The MCP server instance to register the tool on.
 */
export const stylesInfoTool = (server: McpServer) => {
  server.registerTool(
    'styles-info',
    {
      annotations: createToolAnnotations(),
      description: 'Get examples and available usage rules for one Synergy CSS utility. Style rules accompany both aggregate and selected examples. Use an exact style name returned by styles-list, and optionally an example ID from styles-list-examples.',
      inputSchema: {
        exampleId: z.string().optional().describe('Exact ID returned by styles-list-examples. Omit or leave empty to return all examples.'),
        style: z.string().min(1).describe('Exact style name returned by styles-list. Do not guess or construct this value.'),
      },
      title: 'Get style documentation',
    },
    toolHandler('styles-info', async ({
      style,
      exampleId,
    }) => {
      const metadata = await getStyleMetadata(style, { includeLayerRefs: true });
      const styleRules: string[] = [];
      if (metadata.data?.layers?.rules?.length) {
        const rules = await getDataForStyle(style, { layer: 'rules' });
        if (!rules.data?.rules) {
          throw new Error(`Unable to load rules for style "${style}": ${rules.errors?.map(error => error.message).join('; ') ?? 'Missing rules content.'}`);
        }
        styleRules.push(...rules.data.rules.map(entry => entry.content));
      }

      if (exampleId !== undefined && exampleId !== '') {
        return [await getToolRule('styles-info'), ...styleRules, await getEntityExample('style', style, exampleId)];
      }

      const response = await getDataForStyle(style, { layer: 'examples' });

      if (!response.data) {
        // Return the authoritative catalog so agents can recover without guessing style names.
        return [await buildStyleRecovery(style, `No style found: ${style}`)];
      }

      const aiRules = await getToolRule('styles-info');

      const markdownContent = response.data.examples
        ?.map((entry) => entry.content)
        .join('\n\n') ?? '';

      return [
        aiRules,
        ...styleRules,
        markdownContent,
      ];
    }),
  );
};
