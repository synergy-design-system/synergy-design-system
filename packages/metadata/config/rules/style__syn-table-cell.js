// @ts-check

import * as templateExamples from '../template-examples.js';

/** @type {import('../../src/config/types.js').StyleRules} */
export default {
  accessibility: [
    'Use th for headers and td for data, with appropriate scope attributes on th. syn-table-cell--header provides visual styling only and does not turn a td into a semantic header.',
  ],
  related: {
    templates: templateExamples.tableCellExamples,
  },
  style: 'syn-table-cell',
  usageGuidelines: [
    {
      content: [
        'Load @synergy-design-system/styles and its design tokens, or load tables.css for table and cell utilities together.',
        'Use syn-table-cell for data-cell typography, background, padding and alignment; syn-table-cell--header provides the corresponding header styling.',
        'Combine the data-cell base class with syn-table-cell--alternating for a contrasting background. Apply it to selected cells; unlike syn-table--alternating, this modifier does not select even rows automatically.',
        'Add syn-table-cell--border-start, syn-table-cell--border-end, syn-table-cell--border-top or syn-table-cell--border-bottom for individual edges. Start and end borders follow the text direction.',
      ],
      id: 'composition',
      name: 'Cell Styling and Borders',
    },
    {
      content: [
        'Choose syn-table-cell--shadow-bottom, syn-table-cell--shadow-top, syn-table-cell--shadow-start or syn-table-cell--shadow-end for a shadow pseudo-element. Add syn-table-cell--shadow-active to make it visible; directional shadow modifiers start at opacity 0.',
        'Provide a positioned cell, such as position: relative or position: sticky, for the absolutely positioned shadow. The utility does not implement sticky offsets or automatically toggle shadows on scroll; preserve the template positioning and scroll handling.',
        'Start and end shadows account for RTL direction. Do not replace them with invented left or right shadow modifiers.',
        'Set --syn-table-shadow-start and --syn-table-shadow-end to customize the gradient colors when needed.',
      ],
      id: 'shadows',
      name: 'Shadows and Scrolling',
    },
  ],
  useCases: [
    'Compose advanced table cells with explicit header, alternating, border and scroll-shadow styling.',
  ],
};
