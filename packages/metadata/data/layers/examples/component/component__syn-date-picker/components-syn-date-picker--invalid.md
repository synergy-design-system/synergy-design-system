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
