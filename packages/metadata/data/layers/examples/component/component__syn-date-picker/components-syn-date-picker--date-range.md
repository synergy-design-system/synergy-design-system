## Date Range

Set mode to range. The first click sets the start date, the second click the end date; the popup closes when both are set. Until the end is chosen, a preview follows the pointer or keyboard. Days in between are highlighted and fade out towards the start and end date.The field always shows both complete dates, separated by an en dash with spaces: 15.10.2026 – 20.10.2026. Use min-range and max-range to limit the length of a range (both endpoints included).

```html
<syn-date-picker
  clearable=""
  label="Travel period"
  lang="de"
  mode="range"
  value="2026-10-15 2026-10-20"
></syn-date-picker>
```
