## Sprite Sheet Data URL

```html
<div
  id="sprite-data-urls"
  style="display: flex; gap: var(--syn-spacing-medium)"
>
  <span role="img" aria-label="Settings"></span>
  <span role="img" aria-label="Refresh"></span>
</div>
<script type="module">
  // import { getIconDataURL } from '@synergy-design-system/components/utilities/icon-library.js';
  const icons = await Promise.all([
    getIconDataURL("settings", "sprite"),
    getIconDataURL("refresh", "sprite"),
  ]);
  document
    .querySelectorAll("#sprite-data-urls span")
    .forEach((image, index) => {
      image.style.maskImage = 'url("' + icons[index] + '")';
    });
</script>
<style>
  #sprite-data-urls span {
    width: var(--syn-spacing-large);
    height: var(--syn-spacing-large);
    background-color: currentColor;
  }
</style>
```
