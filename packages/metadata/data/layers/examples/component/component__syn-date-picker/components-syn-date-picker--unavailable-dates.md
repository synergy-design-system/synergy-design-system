## Unavailable Dates

Use min, max, disabled-dates, disabled-weekdays, or a custom rule to restrict dates. Unavailable dates remain visible but cannot be selected. Typed unavailable dates remain visible and invalidate the field. Explain restrictions in the help text.

```html
<syn-date-picker
  label="Appointment"
  help-text="Weekends are not available."
  disabled-weekdays="sat sun"
  disabled-dates="2026-10-15"
  value="2026-10-14"
></syn-date-picker>
```
