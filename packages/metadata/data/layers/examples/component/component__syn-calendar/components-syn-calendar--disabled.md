## Disabled

Set the boolean disabled attribute to disable every calendar control, including day/month/year items, navigation, Today, and Clear. The calendar emits no custom events and preserves its value. The base wrapper receives calendar--disabled for styling. Programmatic assignments remain supported, and disabled takes precedence over readonly.

```html
<syn-calendar
  disabled=""
  lang="de"
  mode="range"
  value="2026-10-07 2026-10-12"
></syn-calendar>
```
