# syn-link-list

## Common Use Cases

- Arrange footer or other navigation links with consistent vertical or horizontal spacing.

## Usage Guidelines

### Loading and List Sizes

- Load @synergy-design-system/styles and its design tokens, or load link-list.css together with link.css when the anchors use syn-link.
- Apply syn-link-list to a list with direct li children. The base class creates a vertical flex list, removes bullets, margins and padding, and resets only the first level of list items.
- Combine the base class with one of syn-link-list--small, syn-link-list--medium or syn-link-list--large to control gaps. These modifiers do not set anchor font sizes; choose syn-link size modifiers separately.

### Horizontal and Responsive Layout

- Add syn-link-list--horizontal for a wrapping horizontal layout. Horizontal size modifiers set both row and column gaps.
- The utility does not switch orientation at a breakpoint. Preserve or adapt the template container-query CSS when a footer should become vertical on narrow containers.

## Accessibility

- Keep native ul or ol and li semantics. When the list provides navigation, place it in a nav landmark with an appropriate accessible label.
- Keep a logical source order; horizontal wrapping changes layout, not the order of keyboard navigation.

## Used in templates

### Appshell

- Alternative Background
- Rail Navigation (Desktop)
- ↳ Tablet (`templates-appshell--rail-navigation-mobile`)
- Side Navigation Shrinking Content
- Side Navigation
- Sticky Navigation (Desktop)
- ↳ Tablet (`templates-appshell--sticky-navigation-mobile`)
- Top Navigation

### Footer

- Footer Within Appshell
- Footer
