## Bundled Icon Data URL

```html
<div
  id="bundled-data-urls"
  style="display: flex; gap: var(--syn-spacing-medium)"
>
  <span role="img" aria-label="Warning"></span>
  <span role="img" aria-label="Inventory"></span>
</div>
<script type="module">
  // To get an svg data url for an icon, use "getIconDataURL" from the components package
  // import { getIconDataURL }  from '@synergy-design-system/components/utilities/icon-library.js'.
  const icons = await Promise.all([
    getIconDataURL("warning", "bundled-default"),
    getIconDataURL("inventory", "bundled-default"),
  ]);
  document
    .querySelectorAll("#bundled-data-urls span")
    .forEach((image, index) => {
      image.style.maskImage = 'url("' + icons[index] + '")';
    });
</script>
<style>
  #bundled-data-urls span {
    width: var(--syn-spacing-large);
    height: var(--syn-spacing-large);
    background-color: currentColor;
  }
</style>
```
