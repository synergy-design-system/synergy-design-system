## Single Date

Users select one date with a single click; the popup closes as soon as the date is complete. The field shows the date as segments in the order of the current locale, e.g. 15.10.2026 for de-DE. Users can also type the date: day, month and year are separate segments, day and month are zero-padded, the year always has four digits.Use single mode whenever one point in time is needed: appointments, deadlines, birth dates or a single reference date in a filter.

```html
<syn-date-picker
  label="Appointment"
  value="2026-10-15"
  clearable=""
></syn-date-picker>
```
