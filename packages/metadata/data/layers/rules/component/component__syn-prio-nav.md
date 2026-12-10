# syn-prio-nav

## Summary

The `<syn-prio-nav />` element provides a generic navigation bar
that can be used to group multiple navigation items (usually horizontal `<syn-nav-item />`s)
together. It will automatically group all items not visible in the viewport into a custom
priority menu.

## Common Use Cases

- Primary horizontal navigation with overflow handling.
- App headers that must adapt to changing viewport widths.
- Section navigation where top destinations should stay visible.

## Usage Guidelines

### Creating Application Shells

- When creating an application shell with a header, navigation and content area, consult the AppShell templates before assembling individual components.
- Choose a documented side, rail, sticky or top-navigation example that matches the intended layout. Retrieve its complete example code and template rules, not only the individual component APIs. With MCP, use template-list, template-list-examples and template-info with the returned template name and example ID.
- Use the selected template as the composition baseline, not just visual inspiration. Preserve its wrapper structure, layout CSS, header/navigation slot placements and connector handling when adapting the layout.
- Preserve the connection between the matching header and side navigation, including connectSideNavigation where used by the example, and the burger-menu handling when no side navigation is present. Do not assume that copying header and navigation markup alone reproduces the complete shell behavior.
- Consult the rules for the directly used components and styles. Replace demo navigation with application-owned routing and verify opening, closing and responsive behavior in the adapted shell.

### Priority Handling

- Place the most important destinations first so they stay visible longer.
- Move lower priority items into overflow menus when space is limited.
- Review priority order regularly as product usage evolves.

### Labels and Structure

- Keep labels short and distinct to prevent truncation and ambiguity.
- Avoid deep nesting in top level priority navigation.
- Use predictable ordering patterns such as task or category order.

### Responsive Behavior

- Test behavior at common breakpoints to ensure overflow remains usable.
- Ensure menu fallback remains discoverable on narrow viewports.
- Keep interaction patterns consistent between desktop and mobile.

## Accessibility

- Ensure navigation items are keyboard reachable and ordered logically.
- Use clear labels that reflect destination and not internal naming.
- Communicate current location with proper active state semantics.

## Used in templates

### Appshell

- Alternative Background
- Top Navigation

## Related components

`syn-header`, `syn-menu-item`, `syn-menu`, `syn-nav-item`
