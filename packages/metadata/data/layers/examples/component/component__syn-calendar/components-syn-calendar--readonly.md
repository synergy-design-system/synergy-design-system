## Readonly

Set the boolean readonly attribute to prevent user selection and disable Clear while keeping month/year navigation, view switching, and current-period navigation available. Day hover highlights, pointer cursors, and pointer/keyboard range previews are suppressed so dates do not appear editable; navigation feedback and keyboard focus indicators remain visible. This example displays an assigned range start without allowing completion. The calendar emits no custom events, including focus and blur, and preserves its value; programmatic assignments still work. The base wrapper receives calendar--readonly for styling. Native DOM events from permitted navigation are unaffected.

```html
<syn-calendar
  lang="de"
  mode="range"
  readonly=""
  value="2026-10-07"
></syn-calendar>
```
