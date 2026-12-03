## Interaction States

The field supports focus, invalid, disabled, and readonly states. Readonly prevents opening the calendar. Validation styling appears after focus leaves the picker or validation is explicitly reported.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="Readonly date"
    readonly=""
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Disabled date"
    disabled=""
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Required date"
    value="2026-10-15"
    required=""
    clearable=""
  ></syn-date-picker>
</div>
```
