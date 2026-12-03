## Multiple Dates

Set mode to multiple to select any number of separate days. The popup stays open while selecting. Each selected date appears as a removable tag in the field.If not all tags fit into one row, the remaining ones are summarised in a "+N" tag. Clicking it expands the field: all tags wrap onto several rows, followed by an empty date group for typing another date. The field collapses again when focus leaves it.

```html
<syn-date-picker
  clearable=""
  label="Selected days"
  lang="de"
  mode="multiple"
  value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-26 2026-11-03"
></syn-date-picker>
```
