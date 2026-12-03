import { css } from 'lit';

export default css`
  :host {
    display: block;
  }

  .input {
    --date-picker-clear-margin: var(--syn-spacing-small);
    --date-picker-icon-size: var(--syn-spacing-large);
    --date-picker-end-spacing: var(--syn-input-spacing-medium);
    --date-picker-suffix-margin: var(--syn-input-spacing-small);
  }

  .input--small {
    --date-picker-clear-margin: var(--syn-input-spacing-small);
    --date-picker-icon-size: var(--syn-spacing-medium);
    --date-picker-end-spacing: var(--syn-input-spacing-small);
    --date-picker-suffix-margin: var(--syn-spacing-x-small);
  }

  .input--large {
    --date-picker-clear-margin: var(--syn-input-spacing-large);
    --date-picker-icon-size: var(--syn-spacing-x-large);
    --date-picker-end-spacing: var(--syn-input-spacing-large);
    --date-picker-suffix-margin: var(--syn-input-spacing-medium);
  }

  .segments {
    align-items: center;
    cursor: text;
    display: flex;
    flex-wrap: wrap;
    font-variant-numeric: tabular-nums;
    min-width: 0;
    padding-inline-end: 0;
  }

  .input--multiple-dates {
    height: auto;
    min-height: var(--input-height);
  }

  .input--multiple-selection .segments {
    flex-wrap: nowrap;
    gap: var(--syn-spacing-2x-small);
    overflow: hidden;
    padding-block: var(--syn-spacing-3x-small);
  }

  .segments > syn-tag {
    flex: none;
  }

  .input--dates-expanded .segments {
    align-content: center;
    flex-wrap: wrap;
    height: auto;
    min-height: var(--input-control-height);
  }

  .tag-measure {
    display: flex;
    gap: var(--syn-spacing-2x-small);
    position: absolute;
    visibility: hidden;
    width: max-content;
  }

  .tag-measure-limit {
    position: absolute;
  }

  .tag-limit {
    background: none;
    border: 0;
    cursor: pointer;
    flex: none;
    padding: 0;
  }

  .tag-limit:focus-visible {
    outline: var(--syn-focus-ring);
    outline-offset: var(--syn-focus-ring-offset);
  }

  .date-entry {
    align-items: center;
    display: inline-flex;
    flex: 0 0 auto;
    white-space: nowrap;
  }

  .input--multiple-selection syn-tag + .date-entry {
    margin-inline-start: var(--syn-spacing-x-small);
  }

  .remove-date {
    align-items: center;
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    display: inline-flex;
    font: inherit;
    margin-inline-start: var(--syn-spacing-x-small);
    padding: 0;
  }

  .remove-date:disabled {
    cursor: not-allowed;
  }

  .remove-date:focus-visible {
    outline: var(--syn-focus-ring);
    outline-offset: var(--syn-focus-ring-offset);
  }

  /* Date Segments for manual input */
  .segment {
    /* Use 2px border radius to highlight it against the outer radius */
    border-radius: calc(var(--syn-border-radius-small) / 2);
    box-sizing: content-box;
    flex: 0 0 auto;
    padding-block: var(--syn-spacing-3x-small);
    text-align: center;
    user-select: none;
    width: 2ch;
  }

  .segment--year {
    width: 4ch;
  }

  .segment--empty {
    color: var(--syn-input-placeholder-color);
    width: auto;
  }

  .segment:focus {
    background: var(--syn-date-picker-color-range);
    color: var(--syn-input-color-focus);
    outline: none;
  }

  .segment:focus-visible {
    outline: var(--syn-focus-ring);
    outline-offset: var(--syn-focus-ring-offset);
  }

  .input__clear {
    flex: 0 0 auto;
    font-size: var(--date-picker-icon-size);
    margin-inline-start: var(--date-picker-clear-margin);
    padding: 0;
  }

  .input__suffix ::slotted(*),
  .input__clear + .input__suffix ::slotted(*) {
    margin-inline: var(--date-picker-suffix-margin) 0;
  }

  .segment-literal {
    user-select: none;
    white-space: pre;
  }

  .sr-only,
  .value-input {
    /* stylelint-disable-next-line plugin/no-unsupported-browser-features */
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    width: 1px;
  }

  .date-picker__expand-button {
    align-items: center;
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    display: flex;
    flex: 0 0 auto;
    font: inherit;
    padding-inline: var(--syn-spacing-small) var(--date-picker-end-spacing);
  }

  .date-picker__expand-button:disabled {
    cursor: not-allowed;
  }

  .date-picker__expand-button:focus {
    outline: var(--syn-focus-ring);
    outline-offset: var(--syn-focus-ring-offset);
  }

  .input--dates-expanded .input__prefix,
  .input--dates-expanded .input__suffix,
  .input--dates-expanded .input__clear,
  .input--dates-expanded .date-picker__expand-button {
    align-self: flex-start;
    min-height: var(--input-control-height);
  }

  /* Expand icon */
  .date-picker__expand-icon {
    align-items: center;
    color: var(--syn-color-neutral-950);
    display: flex;
    flex: 0 0 auto;
    font-size: var(--date-picker-icon-size);
  }

  /* Popup calendar wrapper */
  .calendar-wrapper {
    background: var(--syn-panel-background-color);
    border-radius: var(--syn-input-border-radius-medium);
    box-shadow: var(--syn-shadow-medium);
    display: block;
    max-height: var(--auto-size-available-height);
    max-width: var(--auto-size-available-width);
    overflow: auto;
    overscroll-behavior: none;
  }
`;
