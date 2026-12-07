// @ts-check

import * as templateExamples from '../template-examples.js';
import { creatingApplicationShells } from '../application-shell-guideline.js';

/** @type {import('../../src/config/types.js').ComponentRules} */
export default {
  accessibility: [
    'Provide clear navigation labels and preserve logical focus order.',
    'Ensure current location is communicated for active items and sections.',
    'Keep rail and collapsed states keyboard operable and understandable.',
  ],
  component: 'syn-side-nav',
  related: {
    components: [
      'syn-nav-item',
      'syn-header',
    ],
    templates: [
      ...templateExamples.appShellSideNavigationExamples,
      templateExamples.footerWithinAppShellExample,
    ],
  },
  usageGuidelines: [
    creatingApplicationShells,
    {
      content: [
        'Build nested sections using the children slot of each parent syn-nav-item, not a children slot or href on syn-side-nav. Keep the parent as an expandable section without href; syn-nav-item ignores href when its children slot is populated.',
        'For a section that also needs a destination, provide an Overview child item linked to the application section/index route. Preserve the child slots and automatic indentation rather than flattening the menu or inventing spacing; consult the syn-nav-item rules for the detailed composition contract.',
      ],
      id: 'nested_navigation',
      name: 'Nested Navigation',
    },
    {
      content: [
        'Use side navigation for secondary or section level navigation.',
        'Organize items into clear groups with consistent naming patterns.',
        'Avoid deeply nested structures that are hard to scan and maintain.',
      ],
      id: 'structure',
      name: 'Navigation Structure',
    },
    {
      content: [
        'Use sticky mode when navigation should remain visible during page scroll.',
        'Use fixed mode only when it does not block core page content.',
        'Use rail mode for compact icon first navigation with strong icon semantics.',
      ],
      id: 'layout',
      name: 'Layout Variants',
    },
    {
      content: [
        'Use indentation consistently to reflect hierarchy.',
        'Provide footer actions only for secondary utilities and account controls.',
        'Ensure collapse and expand behavior is predictable across breakpoints.',
      ],
      id: 'behavior',
      name: 'Interaction',
    },
  ],
  useCases: [
    'Secondary navigation beneath a primary header.',
    'Section navigation in management and admin applications.',
    'Persistent workspace navigation for desktop oriented layouts.',
  ],
};
