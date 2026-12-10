import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  type IconRecommendation,
  createIconRecommendationLookup,
  getAssetMetadata,
  searchIcons,
} from '@synergy-design-system/metadata';
import {
  createToolAnnotations,
  getRuntimeConfig,
  getToolRule,
  toolHandler,
} from '../utilities/index.js';

type AvailableIconset = 'sick2018Icons' | 'sick2025Icons';

const iconsetListAliases: Record<AvailableIconset, string[]> = {
  sick2018Icons: [
    'legacy',
    'v2',
    'synergy2018',
    'brand2018',
    'sick2018',
  ],
  sick2025Icons: [
    'current',
    'synergy2025',
    'default',
    'new',
    'next',
    'brand2025',
    'sick2025',
    'v3',
  ],
};

/**
 * Simple tool to list all available assets in the Synergy Design System.
 * This tool fetches the asset data from the Synergy package and formats it for display.
 * @todo: Maybe also include the metadata like in docs and use this to map the new/old sets?
 * @param server - The MCP server instance to register the tool on.
 */
export const assetInfoTool = (server: McpServer) => {
  server.registerTool(
    'asset-info',
    {
      annotations: createToolAnnotations(),
      description: 'Find Synergy icons by icon set and optional name or tag filters. Returns matching icons grouped by category; use asset-list to discover icon set IDs.',
      inputSchema: {
        filter: z
          .string()
          .optional()
          .describe('Icon name or tag filters. Separate multiple terms with commas; matches for any term are returned and limit applies per term.'),
        iconset: z
          .enum([
            'legacy', // Fallback to 2018
            'v2', // Fallback to 2018
            'synergy2018', // Fallback name of the set for 2018
            'brand2018', // Alternative name of the set for 2018
            'sick2018', // Official name for 2018 (Synergy V2)

            'current', // Special key, maps to 2025.
            'default', // Alias for current
            'brand2025', // Alternative name of the set for 2025
            'sick2025', // Official name for 2025 (Synergy V3)
            'synergy2025', // Alias for sick2025
            'new', // Alias for sick2025
            'next', // Alias for sick2025
            'v3', // Done for completeness, maps to 2025
          ])
          .optional()
          .describe('The name of the icon set to retrieve icons from.'),
        includeRecommendations: z
          .boolean()
          .optional()
          .describe('Include a separate list of recommended 2025 icons for the exact filter terms, including aliases, or all recommendations when no filter is provided.'),
        limit: z
          .number()
          .optional()
          .describe('The maximum number of icons to return. Defaults to unlimited. When using multiple filters (comma-separated), this limit applies per filter term.'),
      },
      title: 'Search icons',
    },
    toolHandler('asset-info', async ({
      filter,
      iconset,
      includeRecommendations,
      limit,
    }) => {
      const resolvedIconset = iconset ?? getRuntimeConfig().tools.assetInfo.iconset;
      // Get the iconset that should be used by key/value of iconsetListAliases
      const setToUse: AvailableIconset = Object
        .entries(iconsetListAliases)
        .find(([, aliases]) => aliases.includes(resolvedIconset))?.[0] as AvailableIconset || 'sick2025Icons';

      // Decide which icon sets to use based on the provided iconset key, if no key is provided use the default which is currently sick2025Icons
      const assetId = setToUse === 'sick2025Icons'
        ? ['sick2025-icons-fill', 'sick2025-icons-outline']
        : 'sick2018-icons';

      // Create the tags filter
      const tags = filter ? filter.toLowerCase().split(',').map(term => term.trim()) : [];

      const newAvailableIcons = await searchIcons(
        { assetId, tags },
        { limit },
      );

      // Final stripped down version of the icons to return, we only want to return the name, categories and variant for simplicity
      const icons = newAvailableIcons.data.map(icon => ({
        categories: icon.categories.length > 0 ? icon.categories : ['uncategorized'],
        icon: icon.iconName,
        variant: icon.variant,
      }));

      // Group the icons by the first category found
      const iconsByCategory = Object.groupBy(icons, icon => icon.categories.at(0) ?? 'uncategorized');

      // Remove the categories from the icons, we only want to return the name and variant at this point since we are grouping by category already
      const finalIcons = Object.fromEntries(
        Object.entries(iconsByCategory).map(([category, iconsInCategory]) => [
          category,
          iconsInCategory?.map(({ icon, variant }) => ({
            icon,
            variant,
          })),
        ]),
      );

      // Get the AI rules for this tool, used as a preface for LLM output quality.
      const aiRules = await getToolRule('asset-info');

      let recommendations: IconRecommendation[] | undefined = includeRecommendations ? [] : undefined;
      if (recommendations && setToUse === 'sick2025Icons') {
        const asset = await getAssetMetadata('sick2025-icons-outline');
        if (asset.errors?.length || !asset.data?.custom?.recommendations) {
          throw new Error('2025 icon recommendations are unavailable in metadata.');
        }
        const availableRecommendations = asset.data.custom.recommendations;
        const lookup = createIconRecommendationLookup(availableRecommendations);
        recommendations = tags.length === 0
          ? availableRecommendations
          : [...new Set(tags.map(term => lookup.get(term)).filter((entry): entry is IconRecommendation => entry !== undefined))];
      }

      return [
        aiRules,
        finalIcons,
        recommendations,
      ];
    }),
  );
};
