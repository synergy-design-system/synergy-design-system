## Unavailable Dates

Restrict selectable dates with min and max, disabled-dates (a list of ISO dates), disabled-weekdays (e.g. sat sun) or a custom rule. Unavailable dates stay visible in the grid but are dimmed and cannot be selected. The same rules apply to typed dates: a typed unavailable date stays in the field and makes it invalid.Explain restrictions before users run into them, e.g. in the help text: "Weekends are not available".

```html
<syn-date-picker
  disabled-dates="2026-10-14 2026-10-16"
  disabled-weekdays="sat sun"
  help-text="Weekends are not available."
  label="Appointment"
  lang="de"
  value="2026-10-15"
></syn-date-picker>
```
