# syn-icon-button

## Summary

Icons buttons are simple, icon-only buttons that can be used for actions and in toolbars.

## Common Use Cases

- Toolbar actions such as edit, delete, and settings.
- Compact controls in tables, cards, and dialogs.
- Navigation utility actions in headers and side panels.

## Usage Guidelines

### Labeling

- Use concise labels that describe the resulting action, such as "Edit" or "Close".
- Add a tooltip when extra context is helpful, especially in dense toolbars.
- Keep label wording consistent across the product.

### Interaction

- Use icon buttons for quick actions and compact controls.
- Prefer regular buttons when text improves clarity.
- Use disabled state sparingly and explain why an action is unavailable when possible.

### Size

- Use size variants consistently within a control group.

## Accessibility

- Always provide a meaningful label attribute for icon only buttons.
- Ensure focus styles remain visible in all variants and states.
- Avoid using icon buttons for destructive actions without clear context or confirmation.

## Used in templates

### Appshell

- Alternative Background
- Rail Navigation (Desktop)
- ↳ Tablet (`templates-appshell--rail-navigation-mobile`)
- Side Navigation Shrinking Content
- Side Navigation
- Sticky Navigation (Desktop)
- ↳ Tablet (`templates-appshell--sticky-navigation-mobile`)
- Top Navigation

### Breadcrumb

- Breadcrumb Responsive
- Breadcrumb Truncated

### Footer

- Footer Within Appshell

### Forms

- Multiple Files Upload Form

### Localization

- Dynamically Set Localizations

## Related components

`syn-button`, `syn-icon`, `syn-tooltip`
