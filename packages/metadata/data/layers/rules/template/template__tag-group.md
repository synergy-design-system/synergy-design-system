# Tag Group

## Common Use Cases

- Show and edit active multi-select filters through synchronized menus and removable grouped tags.

## Usage Guidelines

### Synchronized Filter State

- Keep selected options in application state and derive both checked menu items and removable tags from that same state.
- Preserve syn-select handling to toggle options, syn-remove handling to remove a selection and the clear-all action. Removing a tag must also update its menu selection and the actual filter state.
- The story manages local selections only; connect that state to the application data filtering or query system. It does not filter a result set automatically.

### Responsive Filter Controls

- Preserve stay-open-on-select for multi-selection menus and the responsive template layout. The example switches tag-group label-position between start and top based on container width.
- Keep syn-details open state synchronized with its own syn-show/syn-hide events, not bubbled events from nested controls.
- When adapting the ResizeObserver behavior, disconnect observers when the view is removed. Localize filter labels and the clear-all confirmation for the application.

## Accessibility

- Label each syn-tag-group with its filter category and keep selected-option text readable. Retain keyboard-operable menu choices and removable tag controls.
- Keep the mobile Show filters/Hide filters control available and consistent with the expanded state.
