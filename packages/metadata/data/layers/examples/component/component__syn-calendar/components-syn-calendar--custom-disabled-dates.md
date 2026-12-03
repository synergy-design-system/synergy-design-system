## Custom Disabled Dates

Assign a synchronous function to the JavaScript-only isDateDisabled property. Return true to disable a date. This example disables every Friday that falls on the 13th, with November 2026 shown initially. The callback receives a UTC date-only Date, so use getUTCDay() and getUTCDate(). The rule is combined with min, max, disabled-dates, and disabled-weekdays: any matching rule disables the date. Load external data before assigning the callback; reassign it when captured data changes to refresh focus and availability. Custom-rule nearest-date and keyboard searches are limited to 366 days per direction, while header navigation remains available beyond that window.

```html
<syn-calendar
  lang="de"
  class="custom-disabled-dates"
  value="2026-11-12"
></syn-calendar>

<script type="module">
  const calendar = document.querySelector(".custom-disabled-dates");
  // Disables all Fridays the 13th
  calendar.isDateDisabled = (date) =>
    date.getUTCDay() === 5 && date.getUTCDate() === 13;
</script>
```
