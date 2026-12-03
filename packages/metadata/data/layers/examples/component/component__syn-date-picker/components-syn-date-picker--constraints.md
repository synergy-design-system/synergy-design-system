## Constraints

Use min and max to limit the available dates, min-range and max-range to limit the length of a range, and disabled dates, weekdays, or a custom rule to make specific dates unavailable.

```html
<syn-date-picker
  class="date-picker-constraints"
  label="Available travel dates"
  lang="de"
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
      // Disable Friday the 13th globally
      datePicker.isDateDisabled = (date) =>
        date.getUTCDay() === 5 && date.getUTCDate() === 13;
    });
</script>
```
