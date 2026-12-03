## Default

The date picker combines a segmented date field with a calendar popup. Users can type a date or select it in the calendar. It supports a single date, a date range, or multiple separate dates. Use syn-calendar when the calendar should remain visible.

```html
<syn-date-picker value="2026-10-15" label="Appointment"></syn-date-picker>
```

---

## Single Date

Users select one date with a single click; the popup closes as soon as the date is complete. The field shows the date as segments in the order of the current locale, e.g. 15.10.2026 for de-DE. Users can also type the date: day, month and year are separate segments, day and month are zero-padded, the year always has four digits.Use single mode whenever one point in time is needed: appointments, deadlines, birth dates or a single reference date in a filter.

```html
<syn-date-picker
  label="Appointment"
  value="2026-10-15"
  clearable=""
></syn-date-picker>
```

---

## Date Range

Set mode to range. The first click sets the start date, the second click the end date; the popup closes when both are set. Until the end is chosen, a preview follows the pointer or keyboard. Days in between are highlighted and fade out towards the start and end date.The field always shows both complete dates, separated by an en dash with spaces: 15.10.2026 – 20.10.2026. Use min-range and max-range to limit the length of a range (both endpoints included).

```html
<syn-date-picker
  label="Travel period"
  mode="range"
  value="2026-10-15 2026-10-20"
  clearable=""
></syn-date-picker>
```

---

## Multiple Dates

Set mode to multiple to select any number of separate days. The popup stays open while selecting. Each selected date appears as a removable tag in the field.If not all tags fit into one row, the remaining ones are summarised in a "+N" tag. Clicking it expands the field: all tags wrap onto several rows, followed by an empty date group for typing another date. The field collapses again when focus leaves it.

```html
<syn-date-picker
  label="Selected days"
  mode="multiple"
  value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-29 2026-11-03"
  clearable=""
></syn-date-picker>
```

---

## Current Date

Today's date is marked with a dot beneath the day number. It stays visible regardless of the selected date. The Today button in the footer jumps to the current month without selecting a date; in the month and year view it reads This month and This year.The day view always shows six weeks. Days of the adjacent months fill the grid in a quieter colour and can be selected.

```html
TODO: MOVE TO syn-calendar STORIES!<syn-calendar></syn-calendar>
```

---

## Selection Of Month And Year

Clicking the month label in the calendar header opens the month view; clicking the year label opens the year view with a block of twelve years, e.g. 2016–2027. Selecting a value returns to the next finer view. The arrows page through years or year blocks. Months and years outside the allowed range are shown but cannot be selected.

```html
TODO: MOVE TO syn-calendar STories!<syn-calendar
  value="2026-10-15"
></syn-calendar>
```

---

## Unavailable Dates

Use min, max, disabled-dates, disabled-weekdays, or a custom rule to restrict dates. Unavailable dates remain visible but cannot be selected. Typed unavailable dates remain visible and invalidate the field. Explain restrictions in the help text.

```html
<syn-date-picker
  label="Appointment"
  help-text="Weekends are not available."
  disabled-weekdays="sat sun"
  disabled-dates="2026-10-15"
  value="2026-10-14"
></syn-date-picker>
```

---

## Interaction States

The field supports focus, invalid, disabled, and readonly states. Readonly prevents opening the calendar. Validation styling appears after focus leaves the picker or validation is explicitly reported.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="Readonly date"
    readonly=""
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Disabled date"
    disabled=""
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Required date"
    value="2026-10-15"
    required=""
    clearable=""
  ></syn-date-picker>
</div>
```

---

## Localization

The lang attribute determines the order and separators of date segments, the calendar language, and the first day of the week. The submitted value remains ISO formatted.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="en-US"
    lang="en-US"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="en-GB"
    lang="en-GB"
    value="2026-10-15"
  ></syn-date-picker>
  <syn-date-picker
    label="de-DE"
    lang="de-DE"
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

Choose small, medium, or large to match the surrounding layout. Avoid mixing sizes in the same form. Calendar widths are 298, 390, and 420 pixels respectively, capped to the viewport.

```html
<div style="display: grid; gap: var(--syn-spacing-medium); max-width: 420px">
  <syn-date-picker
    label="small"
    size="small"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="medium"
    size="medium"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="large"
    size="large"
    value="2026-10-15"
    clearable=""
  ></syn-date-picker>
</div>
```

---

## Clearable

Use the clearable attribute to make the control clearable. The clear button appears for an enabled, editable field when a date is selected or date entry has started.

```html
<syn-date-picker
  label="Appointment"
  clearable=""
  value="2026-10-15"
></syn-date-picker>
```

---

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

---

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

---

## Form Reset

```html
<form class="date-picker-form-reset">
  <syn-date-picker
    label="Appointment"
    name="appointment"
    value="2026-10-15"
    required=""
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Travel period"
    name="travel"
    mode="range"
    value="2026-10-15 2026-10-20"
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Selected days"
    name="days"
    mode="multiple"
    value="2026-10-15 2026-10-20"
    clearable=""
  ></syn-date-picker>
  <button type="submit">Submit</button>
  <button type="reset">Reset</button>
</form>
<script type="module">
  document.querySelectorAll(".date-picker-form-reset").forEach((form) => {
    form.addEventListener("submit", (event) => event.preventDefault());
  });
</script>
```
