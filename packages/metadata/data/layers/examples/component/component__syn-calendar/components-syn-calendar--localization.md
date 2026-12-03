## Localization

Set the lang attribute to display calendar labels in another language. This example shows French, Japanese, Chinese, and Spanish calendars.

```html
<div
  style="
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    gap: var(--syn-spacing-large);
  "
>
  <syn-card>
    <span class="syn-heading--medium" slot="header">Locale: fr</span>
    <syn-calendar lang="fr"></syn-calendar>
  </syn-card>

  <syn-card>
    <span class="syn-heading--medium" slot="header">Locale: ja</span>
    <syn-calendar lang="ja"></syn-calendar>
  </syn-card>

  <syn-card>
    <span class="syn-heading--medium" slot="header">Locale: zh</span>
    <syn-calendar lang="zh"></syn-calendar>
  </syn-card>

  <syn-card>
    <span class="syn-heading--medium" slot="header">Locale: es</span>
    <syn-calendar lang="es"></syn-calendar>
  </syn-card>
</div>
```
