## Selection Of Month And Year

Clicking the month label in the calendar header opens the month view; clicking the year label opens the year view with a block of twelve years, e.g. 2016–2027. Selecting a value returns to the next finer view. The arrows page through years or year blocks. Months and years outside the allowed range are shown but cannot be selected.

```html
<div style="display: flex; gap: var(--syn-spacing-large)">
  <syn-calendar lang="de" value="2026-10-15"></syn-calendar>
  <syn-calendar lang="de" value="2026-10-15"></syn-calendar>
</div>
```
