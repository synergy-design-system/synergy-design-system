## Cancelable Changes

```html
<syn-date-picker
  class="date-picker-cancelable-changes"
  label="Locked approval date"
  value="2026-10-15"
  clearable=""
></syn-date-picker>
<script type="module">
  document
    .querySelectorAll(".date-picker-cancelable-changes")
    .forEach((datePicker) => {
      datePicker.addEventListener("syn-before-change", (event) =>
        event.preventDefault(),
      );
    });
</script>
```
