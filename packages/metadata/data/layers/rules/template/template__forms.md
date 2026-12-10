# Forms

## Common Use Cases

- Build a grouped contact form or a multiple-file upload workflow with per-file feedback.

## Usage Guidelines

### Contact Form and Validation

- Use a native form with named Synergy controls, syn-fieldset grouping and an explicit type="submit" button. Preserve responsive layout CSS when adapting the contact form.
- Keep required on each required control. For Synergy inline or tooltip error feedback, follow syn-validate rules and wrap each relevant control directly in its own validator; the contact-form example uses native validation rather than these wrappers.
- The topics group enforces at least one selection through setCustomValidity on a checkbox. syn-checkbox-group does not provide a required attribute; preserve or implement the group-level validation instead of inventing one.
- Scope event handlers to the adapted form, validate before processing FormData and replace the contact demo console logging with application-owned submission and error handling.

### Multiple File Upload

- For multiple-file uploads, preserve syn-file with multiple and droparea, the per-file list and the queued/uploading/success/error feedback logic.
- The upload story uses timers to simulate transfers and failures; it does not upload files. Connect the selected File objects to a real upload service and drive status, retry and cancellation from its results.
- Removing an entry from the displayed list does not by itself cancel a network request. Keep displayed entries and the files actually submitted consistent.

## Accessibility

- Retain control labels, fieldset legends and help text. Explain required fields and expose validation feedback without relying on color alone.
- Provide accessible names for upload remove/cancel actions and readable success and error status for each file.
