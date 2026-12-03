## Localization

The lang attribute determines the order and separators of date segments, the calendar language, and the first day of the week. The submitted value remains ISO formatted.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="en-US"
    lang="en-US"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="en-GB"
    lang="en-GB"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="de-DE"
    lang="de-DE"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="ja-JP"
    lang="ja-JP"
    value="2026-10-15"
  ></syn-date-picker>
</div>
```
