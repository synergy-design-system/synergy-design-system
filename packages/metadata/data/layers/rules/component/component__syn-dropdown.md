# syn-dropdown

## Summary

Dropdowns expose additional content that "drops down" in a panel.

## Common Use Cases

- Provide a list of items in a compact space.
- Display additional options or settings related to a specific item.
- Enable navigation through different sections or categories.

## Usage Guidelines

### Behavior

- Avoid hiding sets of less than 4 items in dropdowns.
- Refrain from nesting dropdowns within each other. If nesting is strictly necessary, limit the menu to two layers to prevent complex operation and cognitive load.
- Keep the panel near its trigger so users understand its context.

### Panel Items

- Group related panel items to make them easier to find, especially if there are many. Use a group label and syn-divider to separate them visually.

### Triggers

- Maintain consistent styling for dropdown triggers placed at the same level or in the same group; i.e., if a trigger has both text and icon, other triggers on the same level or group should also display text and icon.
- Avoid truncating trigger labels if possible.

## Accessibility

- Ensure that when the menu is triggered via keyboard, the first item receives focus.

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

### Localization

- Dynamically Set Localizations

### Tag Group

- ↳ Tablet
- Tag Group

## Related components

`syn-fieldset`, `syn-menu`, `syn-popup`
