// @ts-check

import * as templateExamples from '../template-examples.js';
import { creatingApplicationShells } from '../application-shell-guideline.js';

/** @type {import('../../src/config/types.js').ComponentRules} */
export default {
  accessibility: [
    'Refrain from injecting non-navigation or unrelated content (like dynamic elements) into the header container to avoid distracting or confusing assistive technology.',
    'Provide a unique ID on the header container for skip links, ensuring keyboard users can quickly bypass navigation if desired.',
    'When placing a logo in the header, the alt text should describe its target (e.g., \'Start Page\') rather than the image itself (e.g., \'SICK Logo\'), and it should either match the visual label or at least start with the same words.',
  ],
  component: 'syn-header',
  related: {
    components: [
      'syn-prio-nav',
      'syn-nav-item',
    ],
    templates: [
      ...templateExamples.appShellExamples,
      ...templateExamples.breadcrumbExamples,
      ...templateExamples.dialogExamples,
      templateExamples.footerWithinAppShellExample,
      templateExamples.localizationExample,
      templateExamples.tooltipExample,
    ],
  },
  usageGuidelines: [
    creatingApplicationShells,
    {
      content: [
        'Place navigation items in the navigation slot, the logo at the left, and meta navigation on the right in wider viewports to keep consistency across products.',
        'In smaller viewports, place an expandable menu on the left to host navigation items while keeping the logo consistently on the left across all viewport sizes.',
        'Keep the navigation fixed at the top of the website when scrolling back to the top.',
      ],
      id: 'layout',
      name: 'Layout',
    },
    {
      content: [
        'Include the logo, main navigation, and, if applicable, meta navigation.',
        'Use the number of navigation items that best suits the content, always ensuring categories are clearly labeled and mutually exclusive.',
        'Regularly update the navigation links to reflect current content and structure.',
      ],
      id: 'navigation_structure_and_content',
      name: 'Navigation Structure and Content',
    },
    {
      content: [
        'Provide clear visual indicators for active or selected navigation items.',
        'Refrain from customizing elements in ways that deviate from the brand identity.',
        'Include the company logo prominently; do not use a header without the corresponding logo.',
      ],
      id: 'visual_style_and_branding',
      name: 'Visual Style and Branding',
    },
  ],
  useCases: [
    'Display primary navigation links for easy access to different sections of the website.',
    'Showcase the company logo prominently to reinforce brand identity.',
    'Include links for user account access.',
    'Provide a prominent search function to help users quickly find content.',
  ],
};
