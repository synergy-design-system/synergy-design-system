// @ts-check

import * as templateExamples from '../template-examples.js';
import { creatingApplicationShells } from '../application-shell-guideline.js';

/** @type {import('../../src/config/types.js').ComponentRules} */
export default {
  accessibility: [
    'Provide a logical tab order that follows the visual sequence of navigation items and their different levels.',
    'Use aria-current="page" or aria-current="location" on the active navigation item to communicate the user\'s current location.',
  ],
  component: 'syn-nav-item',
  related: {
    components: [
      'syn-side-nav',
      'syn-prio-nav',
    ],
    templates: [
      ...templateExamples.appShellExamples,
      templateExamples.footerWithinAppShellExample,
    ],
  },
  usageGuidelines: [
    creatingApplicationShells,
    {
      content: [
        'Use with background options of white, neutral-100, and primary-100.',
      ],
      id: 'background_options',
      name: 'Background Options',
    },
    {
      content: [
        'Use clear, concise labels for navigation items.',
        'Don\'t use icons alone unless they are universally understood.',
        'Use icons and labels together to enhance comprehension.',
      ],
      id: 'labels_and_icons',
      name: 'Labels and Icons',
    },
    {
      content: [
        'Be consistent in the use of descriptions: Include them for all items at the same level and keep them similar in length.',
      ],
      id: 'text_styles_and_descriptions',
      name: 'Text Styles and Descriptions',
    },
    {
      content: [
        'Do not combine href with a populated children slot on the same syn-nav-item. Children take precedence: the item uses accordion behavior and ignores href. Keep the parent as an expandable section without href.',
        'If the section also needs a landing page, add a child syn-nav-item labelled Overview with href pointing to the application section/index route, and omit href on the parent. The application must provide that route; navigation components do not create it.',
        'Preserve hierarchy by assigning child syn-nav-item elements to slot="children", directly or inside a nav element assigned to that slot. Do not flatten nested navigation to work around the parent-link restriction.',
      ],
      id: 'nested_navigation',
      name: 'Nested Navigation and Overview Routes',
    },
    {
      content: [
        'Nested children receive automatic --indentation values, capped at 2. Preserve this behavior instead of inventing margins or flattening the hierarchy. The spacing hook is --indentation-stepping, whose default uses --syn-spacing-x-large; there is no indented attribute.',
      ],
      id: 'spacing',
      name: 'Spacing',
    },
  ],
  useCases: [
    'Populate an `<syn-prio-nav>` within a `<syn-header>` navigation bar at the top of a page, helping users easily access different sections.',
    'Implement navigation items in a `<syn-side-nav>` for a more detailed and hierarchical navigation structure.',
  ],
};
