## Localization

Field order, separators and calendar language follow the lang attribute: 15.10.2026 (de-DE), 15/10/2026 (en-GB), 10/15/2026 (en-US), 2026/10/15 (ja-JP). Segment placeholders are localized as well, e.g. TT.MM.JJJJ in German. The first day of the week follows the locale, e.g. Sunday for en-US.

```html
<div
  style="
    display: grid;
    gap: var(--syn-spacing-large);
    grid-template-columns: 1fr 1fr;
  "
>
  <syn-date-picker
    label="de-DE"
    lang="de-DE"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="en-GB"
    lang="en-GB"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="en-US"
    lang="en-US"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="ja-JP"
    lang="ja-JP"
    value="2026-10-15"
  ></syn-date-picker>
</div>
```
