// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'Use native table structure and meaningful header associations. Provide an accessible name for the table when needed and text alternatives for informative product images.',
    'Give icon-only edit and delete actions accessible names; the table demonstration icons alone are not sufficient guidance for production labeling.',
  ],
  template: 'table',
  usageGuidelines: [
    {
      content: [
        'Use native table, thead, tbody, tr, th and td elements with @synergy-design-system/styles. syn-table and syn-table-cell identify CSS utilities, not custom elements.',
        'Choose syn-table--default, syn-table--alternating or syn-table--border for the demonstrated table appearance. Keep product-cell and action-cell layout CSS from the chosen example or adapt it with design tokens.',
        'Keep row edit/delete actions as separate syn-button elements with variant="text" and size="small", as in the templates. Do not wrap them in syn-button-group merely because they share a table cell.',
        'The table examples do not implement edit, delete, sorting, filtering or data loading. Supply application-owned behavior for the actions and data requirements.',
      ],
      id: 'table_structure_and_actions',
      name: 'Table Structure and Actions',
    },
    {
      content: [
        'Sticky headers and columns require the template overflow container, position: sticky, edge offsets and stacking CSS. The shadow utilities do not make cells sticky by themselves.',
        'Preserve scroll handling that toggles syn-table-cell--shadow-active. Recalculate scroll boundaries when adapting dynamic data or container sizes.',
        'When combining borders, sticky cells and scrolling, use border-collapse: separate as noted in the templates. Consult syn-table-cell rules for shadow behavior and limitations.',
      ],
      id: 'scrolling_and_sticky_cells',
      name: 'Scrolling and Sticky Cells',
    },
  ],
  useCases: ['Present tabular or product data with row actions, optional borders and sticky headers or columns.'],
};
