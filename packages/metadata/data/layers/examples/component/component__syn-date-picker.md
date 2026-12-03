## Default

The date picker combines a segmented date field with a calendar popup (syn-calendar). Users can type a date directly or pick it in the calendar. It supports a single date, a date range or several separate dates. Use syn-calendar on its own when date selection is the main task and the calendar should stay visible.

```html
<syn-date-picker
  value="2026-10-15"
  label="Appointment"
  lang="de"
></syn-date-picker>
```

---

## Single Date

Users select one date with a single click; the popup closes as soon as the date is complete. The field shows the date as segments in the order of the current locale, e.g. 15.10.2026 for de-DE. Users can also type the date: day, month and year are separate segments, day and month are zero-padded, the year always has four digits.Use single mode whenever one point in time is needed: appointments, deadlines, birth dates or a single reference date in a filter.

```html
<syn-date-picker
  label="Appointment"
  lang="de"
  value="2026-10-15"
></syn-date-picker>
```

---

## Date Range

Set mode to range. The first click sets the start date, the second click the end date; the popup closes when both are set. Until the end is chosen, a preview follows the pointer or keyboard. Days in between are highlighted and fade out towards the start and end date.The field always shows both complete dates, separated by an en dash with spaces: 15.10.2026 – 20.10.2026. Use min-range and max-range to limit the length of a range (both endpoints included).

```html
<syn-date-picker
  clearable=""
  label="Travel period"
  lang="de"
  mode="range"
  value="2026-10-15 2026-10-20"
></syn-date-picker>
```

---

## Multiple Dates

Set mode to multiple to select any number of separate days. The popup stays open while selecting. Each selected date appears as a removable tag in the field.If not all tags fit into one row, the remaining ones are summarised in a "+N" tag. Clicking it expands the field: all tags wrap onto several rows, followed by an empty date group for typing another date. The field collapses again when focus leaves it.

```html
<syn-date-picker
  clearable=""
  label="Selected days"
  lang="de"
  mode="multiple"
  value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-26 2026-11-03"
></syn-date-picker>
```

---

## Unavailable Dates

Restrict selectable dates with min and max, disabled-dates (a list of ISO dates), disabled-weekdays (e.g. sat sun) or a custom rule. Unavailable dates stay visible in the grid but are dimmed and cannot be selected. The same rules apply to typed dates: a typed unavailable date stays in the field and makes it invalid.Explain restrictions before users run into them, e.g. in the help text: "Weekends are not available".

```html
<syn-date-picker
  disabled-dates="2026-10-14 2026-10-16"
  disabled-weekdays="sat sun"
  help-text="Weekends are not available."
  label="Appointment"
  lang="de"
  value="2026-10-15"
></syn-date-picker>
```

---

## Labels

Use the label attribute to give the date picker an accessible label. For labels that contain HTML, use the label slot instead.

```html
<syn-date-picker
  label="Appointment"
  lang="de"
  value="2026-10-15"
></syn-date-picker>
```

---

## Help Text

Add descriptive help text with the help-text attribute. For help texts that contain HTML, use the help-text slot instead.

```html
<syn-date-picker
  help-text="Bookings are possible up to 90 days in advance."
  lang="de"
  label="Appointment"
  value="2026-10-15"
></syn-date-picker>
```

---

## Clearable

Add the clearable attribute to show a clear button when the field has a value or a started entry.

```html
<syn-date-picker
  clearable=""
  lang="de"
  label="Appointment"
  value="2026-10-15"
></syn-date-picker>
```

---

## Focus

The focus ring shows that the date picker is ready for input. It stays visible while the focus is in the calendar.

```html
<syn-date-picker
  lang="de"
  label="Appointment"
  value="2026-10-15"
></syn-date-picker>
```

---

## Disabled

Use the disabled attribute to disable the date picker. The calendar cannot be opened.

```html
<syn-date-picker
  disabled=""
  lang="de"
  label="Appointment"
  value="2026-10-15"
></syn-date-picker>
```

---

## Readonly

Add the readonly attribute to show a value that cannot be changed. The calendar cannot be opened.

```html
<syn-date-picker
  lang="de"
  label="Appointment"
  readonly=""
  value="2026-10-15"
></syn-date-picker>
```

---

## Invalid

The invalid state warns that the date is not valid, e.g. outside the allowed range. Errors appear only after focus leaves the whole date picker. Describe what to change.

```html
<form
  onsubmit="
    event.preventDefault();
    event.stopPropagation();
  "
  id="components-syn-date-picker--invalid"
>
  <syn-date-picker
    lang="de"
    label="Appointment"
    name="start-date"
    required=""
  ></syn-date-picker>

  <syn-button type="submit" variant="filled">Submit</syn-button>
</form>
<style>
  #components-syn-date-picker--invalid {
    display: flex;
    flex-direction: column;
    gap: var(--syn-spacing-large);
  }
  syn-button {
    align-self: flex-start;
  }
</style>
```

---

## Prefix And Suffix

Use the prefix and suffix slots to add text or icons. The calendar button always stays at the end.

```html
<syn-date-picker lang="de" label="Appointment" value="2026-10-15">
  <syn-icon name="wallpaper" slot="prefix"></syn-icon>
  <syn-icon name="wallpaper" slot="suffix"></syn-icon>
</syn-date-picker>
```

---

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

---

## Sizes

The date picker is available in three sizes. Choose based on the surrounding layout density. Mixing sizes within the same form is not recommended.

```html
<div style="display: grid; gap: var(--syn-spacing-large); max-width: 420px">
  <syn-date-picker
    lang="de"
    label="small"
    size="small"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    lang="de"
    label="medium"
    size="medium"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    lang="de"
    label="large"
    size="large"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
</div>
```

---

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
