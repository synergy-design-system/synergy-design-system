# syn-radio-group

## Summary

Radio groups are used to group multiple [radios](/components/radio) or [radio buttons](/components/radio-button) so they function as a single form control.

## Common Use Cases

- Present options in forms where only one selection is allowed (e.g., gender selection, payment methods).
- Provide clear and concise choices in settings or configuration panels.
- Enable users to make a selection in surveys or questionnaires.
- Offer options in filter panels where only one filter can be applied at a time.

## Usage Guidelines

### Background

- Use with light background options such as white, neutral-100, or primary-100.

### Grouping and Labels

- Group related options together using fieldsets and legends for better context and accessibility.
- Provide a group label that states the category or describes the actions to take.

### Selection Behavior

- Provide a default selected option; never display options without a default selection.
- Do not disable all choices in a group; if a selection is not applicable, consider hiding the group instead.
- Use only when users need to select one option; for multiple selections, use checkboxes instead.

### Layout

- Use the vertical layout as the default for most form scenarios, especially when labels are longer or when readability is more important than compactness.
- Use horizontal layout only when options are short, similar in length, and there is sufficient horizontal space.
- The layout setting applies to `syn-radio` options. `syn-radio-button` items are rendered in their own button-group and are not affected by this layout switch.

### Validation and States

- To show a selection without allowing changes, set readonly on every syn-radio or syn-radio-button in the group; marking only the selected option readonly does not lock the others.
- Set disabled on individual unavailable options and explain why they cannot be selected. The radio group itself has no readonly or disabled attribute.

## Accessibility

- Ensure that the group label is short and concise as it may be read out when users enter the group.
- Ensure radios are easily tappable on touch devices.

## Related components

`syn-fieldset`, `syn-radio-button`, `syn-radio`, `syn-validate`
