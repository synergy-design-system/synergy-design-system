# syn-table

## Common Use Cases

- Present tabular data with automatic default, alternating or bordered styling, or compose individual cell styles for advanced layouts.

## Usage Guidelines

### Automatic and Atomic Styling

- Load @synergy-design-system/styles and its design tokens, or load tables.css so both table and cell styling are available.
- For simple tables, apply syn-table--default, syn-table--alternating or syn-table--border to the table. These classes also style descendant td and th elements through the table-cell module.
- For atomic styling, use syn-table on the table, syn-table-cell on data cells and syn-table-cell--header on header cells. The base syn-table class alone does not apply cell typography or padding.

### Variants and Layout Limits

- syn-table--alternating colors td elements in even rows; th elements retain header styling. syn-table--border adds internal data-cell separators, not a complete outer border or header-cell borders.
- Use explicit table-cell modifiers for advanced combinations rather than assuming automatic classes implement every complex table layout.
- The table classes reset table styling with all: unset and restore display: table and collapsed borders. Set required sizing, scrolling and sticky positioning in application or template CSS.

## Accessibility

- Use native table, thead, tbody, tr, th and td elements. Provide a caption where needed and appropriate scope attributes on headers; styling does not create table semantics or header associations.

## Used in templates

### Dialog

- Confirmation Dialogs
- Form Dialogs
- Responsive Dialog

### Table

- Table Product
- Table Shadow Left Column
- Table Shadow Right Column
- Table Shadow Top Row
- Table With Alternating Rows
- Table With Borders
- Table With Header
