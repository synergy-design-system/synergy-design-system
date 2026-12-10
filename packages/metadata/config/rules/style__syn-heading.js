// @ts-check

import * as templateExamples from '../template-examples.js';

/** @type {import('../../src/config/types.js').StyleRules} */
export default {
  accessibility: [
    'Choose h1 through h6 according to the document hierarchy, independently of visual size. A heading class changes typography, not the semantic heading level.',
  ],
  related: {
    templates: [
      ...templateExamples.formExamples,
      templateExamples.localizationExample,
      ...templateExamples.tagGroupExamples,
    ],
  },
  style: 'syn-heading',
  usageGuidelines: [
    {
      content: [
        'Load @synergy-design-system/styles and its design tokens, or load the typography.css module when only typography is needed.',
        'Apply one of syn-heading--medium, syn-heading--large, syn-heading--x-large, syn-heading--2x-large, syn-heading--3x-large or syn-heading--4x-large to a native heading element.',
        'There is no bare syn-heading CSS class or syn-heading custom element; the size classes provide the heading font through design tokens.',
      ],
      id: 'composition',
      name: 'Loading and Heading Sizes',
    },
    {
      content: [
        'The classes set the font shorthand only. Manage heading margins and surrounding layout separately using design tokens; the zero margins in the heading story are example CSS, not part of the utility.',
      ],
      id: 'layout',
      name: 'Layout and Spacing',
    },
  ],
  useCases: [
    'Apply consistent, token-based heading typography without changing the semantic document structure.',
  ],
};
