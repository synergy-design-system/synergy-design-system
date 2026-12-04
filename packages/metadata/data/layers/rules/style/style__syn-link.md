# syn-link

## Common Use Cases

- Style inline text links and navigation links, including links with prefix or suffix icons.

## Usage Guidelines

### Loading and Modifiers

- Load @synergy-design-system/styles and its design tokens, or load the link.css module.
- Apply syn-link to an anchor. Combine the base class with syn-link--small, syn-link--medium or syn-link--large for explicit sizes, and optionally syn-link--quiet for quieter colors.
- The base syn-link uses a font size of 1em; it does not imply the explicit medium size. Choose one size modifier rather than combining conflicting sizes.
- For custom sizing, set --syn-link-icon-size, --syn-link-icon-gap or --syn-link-font-size on the link rather than inventing size modifiers.

### Icons and Disabled Links

- A syn-icon inside the link enables inline-flex layout with token-based icon size and gap. Load the icon component and provide meaningful link text; the CSS does not register components.
- syn-link--disabled does not prevent navigation when href is present. Remove href for an unavailable anchor; disabled opacity and cursor styling apply to anchors without href.

## Accessibility

- Use a native anchor with a real href for navigation and descriptive link text. Storybook javascript placeholders are demonstration destinations, not application routes.
- Keep the provided focus-visible outline. If a link is unavailable, communicate why rather than relying on reduced opacity alone.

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

### Dialog

- Responsive Dialog

### Footer

- Footer Within Appshell
- Footer
