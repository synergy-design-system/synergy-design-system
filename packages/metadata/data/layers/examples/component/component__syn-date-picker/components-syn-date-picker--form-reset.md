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
