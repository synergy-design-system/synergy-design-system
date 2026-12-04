// @ts-check

import * as templateExamples from '../template-examples.js';

/** @type {import('../../src/config/types.js').StyleRules} */
export default {
  accessibility: [
    'Use a native anchor with a real href for navigation and descriptive link text. Storybook javascript placeholders are demonstration destinations, not application routes.',
    'Keep the provided focus-visible outline. If a link is unavailable, communicate why rather than relying on reduced opacity alone.',
  ],
  related: {
    templates: [
      ...templateExamples.appShellExamples,
      templateExamples.responsiveDialogExample,
      ...templateExamples.footerExamples,
    ],
  },
  style: 'syn-link',
  usageGuidelines: [
    {
      content: [
        'Load @synergy-design-system/styles and its design tokens, or load the link.css module.',
        'Apply syn-link to an anchor. Combine the base class with syn-link--small, syn-link--medium or syn-link--large for explicit sizes, and optionally syn-link--quiet for quieter colors.',
        'The base syn-link uses a font size of 1em; it does not imply the explicit medium size. Choose one size modifier rather than combining conflicting sizes.',
        'For custom sizing, set --syn-link-icon-size, --syn-link-icon-gap or --syn-link-font-size on the link rather than inventing size modifiers.',
      ],
      id: 'composition',
      name: 'Loading and Modifiers',
    },
    {
      content: [
        'A syn-icon inside the link enables inline-flex layout with token-based icon size and gap. Load the icon component and provide meaningful link text; the CSS does not register components.',
        'syn-link--disabled does not prevent navigation when href is present. Remove href for an unavailable anchor; disabled opacity and cursor styling apply to anchors without href.',
      ],
      id: 'interaction',
      name: 'Icons and Disabled Links',
    },
  ],
  useCases: [
    'Style inline text links and navigation links, including links with prefix or suffix icons.',
  ],
};
