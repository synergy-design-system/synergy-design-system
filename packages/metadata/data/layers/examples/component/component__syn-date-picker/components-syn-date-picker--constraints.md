## Constraints

```html
<syn-date-picker
  class="date-picker-constraints"
  label="Available travel dates"
  mode="range"
  min="2026-10-01"
  max="2026-12-31"
  min-range="3"
  max-range="14"
  disabled-weekdays="sat sun"
  disabled-dates="2026-12-25"
  value="2026-10-15 2026-10-20"
></syn-date-picker>
<script type="module">
  document
    .querySelectorAll(".date-picker-constraints")
    .forEach((datePicker) => {
      datePicker.isDateDisabled = (date) =>
        date.getUTCDay() === 5 && date.getUTCDate() === 13;
    });
</script>
```
