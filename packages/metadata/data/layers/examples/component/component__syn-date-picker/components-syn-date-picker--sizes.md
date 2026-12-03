## Sizes

Choose small, medium, or large to match the surrounding layout. Avoid mixing sizes in the same form. Calendar widths are 298, 390, and 420 pixels respectively, capped to the viewport.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="small"
    size="small"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="medium"
    size="medium"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="large"
    size="large"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
</div>
```
