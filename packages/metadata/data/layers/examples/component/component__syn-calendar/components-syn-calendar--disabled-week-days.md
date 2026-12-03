## Disabled Week Days

The disabled-weekdays attribute accepts a whitespace-separated list of three-letter weekday values. This example disables Saturday and Sunday while keeping October 6, 2026 selected.

```html
<syn-calendar
  lang="de"
  disabled-weekdays="sat sun"
  mode="single"
  value="2026-10-06"
></syn-calendar>
```
