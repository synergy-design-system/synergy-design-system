---
"@synergy-design-system/angular": minor
"@synergy-design-system/assets": minor
"@synergy-design-system/components": minor
"@synergy-design-system/metadata": minor
"@synergy-design-system/react": minor
"@synergy-design-system/tokens": minor
"@synergy-design-system/vue": minor
---

feat: ✨ Add new components `<syn-calendar>` and `<syn-date-picker>` (#1330)

This release adds two experimental components for selecting dates:

- `<syn-calendar>` displays an inline calendar for choosing dates.
- `<syn-date-picker>` combines a form-associated date field with a calendar popup. Users can type dates or select them from the calendar.

Both components support single dates, date ranges, and multiple dates. They provide localized calendar labels and keyboard navigation, and accept ISO-formatted date values. Date availability can be restricted with minimum and maximum dates, disabled dates or weekdays, and custom rules. Range selection also supports minimum and maximum lengths.

The date picker supports form validation, clearable values, and localized date entry. Its calendar popup adapts to the available space and can be scrolled when needed.

HTML validation supports both components and their date-selection attributes.
