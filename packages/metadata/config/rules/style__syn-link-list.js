// @ts-check

import * as templateExamples from '../template-examples.js';

/** @type {import('../../src/config/types.js').StyleRules} */
export default {
  accessibility: [
    'Keep native ul or ol and li semantics. When the list provides navigation, place it in a nav landmark with an appropriate accessible label.',
    'Keep a logical source order; horizontal wrapping changes layout, not the order of keyboard navigation.',
  ],
  related: {
    templates: [
      ...templateExamples.appShellExamples,
      ...templateExamples.footerExamples,
    ],
  },
  style: 'syn-link-list',
  usageGuidelines: [
    {
      content: [
        'Load @synergy-design-system/styles and its design tokens, or load link-list.css together with link.css when the anchors use syn-link.',
        'Apply syn-link-list to a list with direct li children. The base class creates a vertical flex list, removes bullets, margins and padding, and resets only the first level of list items.',
        'Combine the base class with one of syn-link-list--small, syn-link-list--medium or syn-link-list--large to control gaps. These modifiers do not set anchor font sizes; choose syn-link size modifiers separately.',
      ],
      id: 'composition',
      name: 'Loading and List Sizes',
    },
    {
      content: [
        'Add syn-link-list--horizontal for a wrapping horizontal layout. Horizontal size modifiers set both row and column gaps.',
        'The utility does not switch orientation at a breakpoint. Preserve or adapt the template container-query CSS when a footer should become vertical on narrow containers.',
      ],
      id: 'layout',
      name: 'Horizontal and Responsive Layout',
    },
  ],
  useCases: [
    'Arrange footer or other navigation links with consistent vertical or horizontal spacing.',
  ],
};
