import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  getDataForTemplate,
  getTemplateMetadata,
} from '@synergy-design-system/metadata';
import {
  buildTemplateRecovery,
  createToolAnnotations,
  getEntityExample,
  getToolRule,
  toolHandler,
} from '../utilities/index.js';

/**
 * Simple tool to retrieve information about a given template in the Synergy Design System.
 * @param server - The MCP server instance to register the tool on.
 */
export const templateInfoTool = (server: McpServer) => {
  server.registerTool(
    'template-info',
    {
      annotations: createToolAnnotations(),
      description: 'Get example markup and available usage rules for one static Synergy template. Rules accompany both aggregate and selected examples; examples identify directly used components and styles. Use an exact template name returned by template-list, and optionally an example ID from template-list-examples.',
      inputSchema: {
        exampleId: z.string().optional().describe('Exact ID returned by template-list-examples. Omit or leave empty to return all examples.'),
        template: z.string().min(1).describe('Exact template name returned by template-list. Do not guess or construct this value.'),
      },
      title: 'Get template details',
    },
    toolHandler('template-info', async ({
      template,
      exampleId,
    }) => {
      const metadata = await getTemplateMetadata(template, { includeLayerRefs: true });
      const templateRules: string[] = [];
      if (metadata.data?.layers?.rules?.length) {
        const rules = await getDataForTemplate(template, { layer: 'rules' });
        if (!rules.data?.rules) {
          throw new Error(`Unable to load rules for template "${template}": ${rules.errors?.map(error => error.message).join('; ') ?? 'Missing rules content.'}`);
        }
        templateRules.push(...rules.data.rules.map(entry => entry.content));
      }

      if (exampleId !== undefined && exampleId !== '') {
        return [await getToolRule('template-info'), ...templateRules, await getEntityExample('template', template, exampleId)];
      }

      const response = await getDataForTemplate(template, { layer: 'examples' });

      if (!response.data) {
        // Return the authoritative catalog so agents can recover without guessing template names.
        return [await buildTemplateRecovery(template, `No template found: ${template}`)];
      }

      const aiRules = await getToolRule('template-info');

      const markdownContent = response.data.examples
        ?.map((entry) => entry.content)
        .join('\n\n') ?? '';

      return [
        aiRules,
        ...templateRules,
        markdownContent,
      ];
    }),
  );
};
