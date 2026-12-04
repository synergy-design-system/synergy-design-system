# syn-switch

## Summary

Switches allow the user to toggle an option on or off.

## Common Use Cases

- Allow users to switch between two states.
- Use to enable or disable settings, such as turning notifications on or off.
- Toggle features or functionalities within an application, applying changes immediately.

## Usage Guidelines

### Behavior

- Use for actions that take effect immediately without requiring additional confirmation.
- Ensure the visual state accurately reflects its functional state.
- If it's unclear whether the component is showing a state or an action, use syn-checkbox instead.

### Content

- Make sure both the label and action are clear by using appropriate text.
- Place label text on top of the control, such as in a header, while action text should be placed to the right, next to the control.
- Use adjectives to describe actions, as they are less ambiguous than verbs.
- Limit use to binary choices, such as "on/off" or "yes/no".

### Validation and States

- Use readonly to display an existing on/off setting that users may inspect but cannot toggle here.
- Use disabled only when changing the setting is unavailable; explain the condition that prevents toggling it.

## Accessibility

- Consider alternatives to switches, as many users may find them confusing.
- If the switch triggers dynamic changes (e.g., loading new content), provide a corresponding announcement.

## Used in templates

### Dialog

- Responsive Dialog

## Related components

`syn-checkbox`, `syn-fieldset`, `syn-validate`
