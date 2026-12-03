## Sizes

The Date Picker is available in three sizes. Choose based on the surrounding layout density. Mixing sizes within the same form is not recommended.

```html
<div
  style="
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    gap: var(--syn-spacing-large);
  "
>
  <syn-calendar
    lang="de"
    size="small"
    mode="single"
    value="2026-12-24"
  ></syn-calendar>
  <syn-calendar
    lang="de"
    size="medium"
    mode="single"
    value="2026-12-24"
  ></syn-calendar>
  <syn-calendar
    lang="de"
    size="large"
    mode="single"
    value="2026-12-24"
  ></syn-calendar>
</div>
```
