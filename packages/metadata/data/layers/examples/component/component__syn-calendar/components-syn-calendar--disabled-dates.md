## Disabled Dates

The disabled-dates attribute accepts a whitespace-separated list of ISO dates. Dates remain visible in the calendar but cannot be selected. This example disables Christmas Day 2026 while keeping December 24 selected.

```html
<syn-calendar
  lang="de"
  disabled-dates="2026-12-25"
  mode="single"
  value="2026-12-24"
></syn-calendar>
```
