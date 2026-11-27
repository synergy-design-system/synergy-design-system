## Default

The date picker combines a segmented date field with a calendar popup. Users can type a date or select it in the calendar. It supports a single date, a date range, or multiple separate dates. Use syn-calendar when the calendar should remain visible.

```html
<syn-date-picker></syn-date-picker>
```

---

## Single Date

Choose one date by typing its segments or selecting it in the calendar. The popup closes after a date is selected. Day and month use two digits and the year uses four digits.

```html
<syn-date-picker
  label="Appointment"
  value="2026-10-15"
  clearable=""
></syn-date-picker>
```

---

## Range

Set mode to range. Select a start and end date; the popup closes when both are selected. The field displays both complete dates. Use min-range and max-range to limit the inclusive number of days.

```html
<syn-date-picker
  label="Travel period"
  mode="range"
  value="2026-10-15 2026-10-20"
  clearable=""
></syn-date-picker>
```

---

## Multiple

Set mode to multiple to select separate dates. The calendar remains open while selecting. Selected dates appear as removable tags. A typed date must be complete and available before another entry is offered; an unfinished date remains editable and can be removed. In the collapsed field, +N counts dates and unfinished entries hidden by the max-options-visible limit (default 3) or available width. Set max-options-visible to 0 to remove the count limit; the width limit still applies. Expand the field to see all entries and enter another date; use the calendar button to open the calendar independently.

```html
<syn-date-picker
  label="Selected days"
  mode="multiple"
  max-options-visible="2"
  value="2026-10-15 2026-10-20 2026-10-22 2026-10-27 2026-10-29 2026-11-03"
  clearable=""
></syn-date-picker>
```

---

## Current Date

Today's date is marked with a dot. Today navigates to the current period without selecting a date. The day view displays six weeks, including selectable days from adjacent months.

```html
<syn-calendar></syn-calendar>
```

---

## Month And Year

Use the month and year labels in the calendar header to switch views. The arrows navigate between years or twelve-year blocks. Periods outside the allowed range cannot be selected.

```html
<syn-calendar value="2026-10-15"></syn-calendar>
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

## Right To Left

```html
<syn-date-picker
  label="Date"
  lang="ar"
  dir="rtl"
  value="2026-10-15"
  clearable=""
></syn-date-picker>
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
    clearable=""
  ></syn-date-picker>
  <syn-date-picker
    label="Selected days"
    name="days"
    mode="multiple"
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

---

## Demo

```html
<form class="date-picker-demo" name="something">
  <syn-date-picker clearable="" name="something" value="2024-06-06" required="">
    <span slot="label">Wurstbrot</span>
    <span slot="prefix">Prefix</span>
    <span slot="suffix">Sufix</span>
    <span slot="help-text">This is some help text.</span>
  </syn-date-picker>

  <syn-date-picker
    clearable=""
    name="something-else"
    mode="multiple"
    label="Multiple"
    help-text="Please select multiple dates"
  >
  </syn-date-picker>

  <syn-date-picker
    clearable=""
    name="something-even-elser"
    mode="range"
    label="Range"
    help-text="Please select a date range"
  >
  </syn-date-picker>
  <button type="submit">Submit</button>
</form>

<script>
  document.querySelectorAll(".date-picker-demo").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      console.log("Form submitted");

      const fd = new FormData(event.target);
      for (const [key, value] of fd.entries()) {
        console.log(key, value);
      }
    });
  });
</script>
```
