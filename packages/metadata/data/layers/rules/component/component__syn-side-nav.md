# syn-side-nav

## Summary

The <syn-side-nav /> element contains secondary navigation and fits below the header.
It can be used to group multiple navigation items (<syn-nav-item />s) together.

## Common Use Cases

- Secondary navigation beneath a primary header.
- Section navigation in management and admin applications.
- Persistent workspace navigation for desktop oriented layouts.

## Usage Guidelines

### Creating Application Shells

- When creating an application shell with a header, navigation and content area, consult the AppShell templates before assembling individual components.
- Choose a documented side, rail, sticky or top-navigation example that matches the intended layout. Retrieve its complete example code and template rules, not only the individual component APIs. With MCP, use template-list, template-list-examples and template-info with the returned template name and example ID.
- Use the selected template as the composition baseline, not just visual inspiration. Preserve its wrapper structure, layout CSS, header/navigation slot placements and connector handling when adapting the layout.
- Preserve the connection between the matching header and side navigation, including connectSideNavigation where used by the example, and the burger-menu handling when no side navigation is present. Do not assume that copying header and navigation markup alone reproduces the complete shell behavior.
- Consult the rules for the directly used components and styles. Replace demo navigation with application-owned routing and verify opening, closing and responsive behavior in the adapted shell.

### Nested Navigation

- Build nested sections using the children slot of each parent syn-nav-item, not a children slot or href on syn-side-nav. Keep the parent as an expandable section without href; syn-nav-item ignores href when its children slot is populated.
- For a section that also needs a destination, provide an Overview child item linked to the application section/index route. Preserve the child slots and automatic indentation rather than flattening the menu or inventing spacing; consult the syn-nav-item rules for the detailed composition contract.

### Navigation Structure

- Use side navigation for secondary or section level navigation.
- Organize items into clear groups with consistent naming patterns.
- Avoid deeply nested structures that are hard to scan and maintain.

### Layout Variants

- Use sticky mode when navigation should remain visible during page scroll.
- Use fixed mode only when it does not block core page content.
- Use rail mode for compact icon first navigation with strong icon semantics.

### Interaction

- Use indentation consistently to reflect hierarchy.
- Provide footer actions only for secondary utilities and account controls.
- Ensure collapse and expand behavior is predictable across breakpoints.

## Accessibility

- Provide clear navigation labels and preserve logical focus order.
- Ensure current location is communicated for active items and sections.
- Keep rail and collapsed states keyboard operable and understandable.

## Used in templates

### Appshell

- Rail Navigation (Desktop)
- ↳ Tablet (`templates-appshell--rail-navigation-mobile`)
- Side Navigation Shrinking Content
- Side Navigation
- Sticky Navigation (Desktop)
- ↳ Tablet (`templates-appshell--sticky-navigation-mobile`)

### Footer

- Footer Within Appshell

## Related components

`syn-header`, `syn-nav-item`
