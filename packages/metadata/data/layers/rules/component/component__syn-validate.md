# syn-validate

## Summary

Validate provides form field validation messages in a unified way.
It does this by using [the native browser validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
and showing the validation message in a consistent, user defined way.

## Common Use Cases

- Display field validation for forms and wizards.
- Show custom validation messages for domain specific rules.
- Integrate consistent error handling across native and custom form controls.

## Usage Guidelines

### Required Field Composition

- For required form fields, keep required on the form control and wrap that control directly in its own syn-validate with variant="inline" or variant="tooltip" for Synergy validation feedback. The wrapper does not make the field required and validates only its first slotted element; its default variant="native" keeps browser feedback.

### Validation Messages

- Write actionable messages that tell users what to fix and how.
- Prefer field specific messages over generic form level errors.
- Use consistent wording for recurring validation rules.

### Display Variants

- Use inline variant for persistent field level feedback.
- Use tooltip variant where space is constrained and interaction remains clear.
- Hide icons only when another strong error cue is present.

### Validation Timing

- Use eager validation for high risk fields that benefit from immediate feedback.
- Use submit time validation to reduce interruption in long forms.
- Support custom validation events when integrating non-standard controls.

## Accessibility

- Validation messages must be text based and clearly associated with the target field.
- Use live validation thoughtfully to avoid excessive announcement noise for screen readers.
- Provide specific corrective guidance instead of generic error statements.

## Used in templates

### Dialog

- Form Dialogs

## Related components

`syn-alert`, `syn-checkbox`, `syn-combobox`, `syn-file`, `syn-input`, `syn-radio-group`, `syn-select`, `syn-switch`, `syn-textarea`
