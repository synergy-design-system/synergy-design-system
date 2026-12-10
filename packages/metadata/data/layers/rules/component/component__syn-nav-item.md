# syn-nav-item

## Summary

Flexible button / link component that can be used to quickly build navigations.

## Common Use Cases

- Populate an `<syn-prio-nav>` within a `<syn-header>` navigation bar at the top of a page, helping users easily access different sections.
- Implement navigation items in a `<syn-side-nav>` for a more detailed and hierarchical navigation structure.

## Usage Guidelines

### Creating Application Shells

- When creating an application shell with a header, navigation and content area, consult the AppShell templates before assembling individual components.
- Choose a documented side, rail, sticky or top-navigation example that matches the intended layout. Retrieve its complete example code and template rules, not only the individual component APIs. With MCP, use template-list, template-list-examples and template-info with the returned template name and example ID.
- Use the selected template as the composition baseline, not just visual inspiration. Preserve its wrapper structure, layout CSS, header/navigation slot placements and connector handling when adapting the layout.
- Preserve the connection between the matching header and side navigation, including connectSideNavigation where used by the example, and the burger-menu handling when no side navigation is present. Do not assume that copying header and navigation markup alone reproduces the complete shell behavior.
- Consult the rules for the directly used components and styles. Replace demo navigation with application-owned routing and verify opening, closing and responsive behavior in the adapted shell.

### Background Options

- Use with background options of white, neutral-100, and primary-100.

### Labels and Icons

- Use clear, concise labels for navigation items.
- Don't use icons alone unless they are universally understood.
- Use icons and labels together to enhance comprehension.

### Text Styles and Descriptions

- Be consistent in the use of descriptions: Include them for all items at the same level and keep them similar in length.

### Nested Navigation and Overview Routes

- Do not combine href with a populated children slot on the same syn-nav-item. Children take precedence: the item uses accordion behavior and ignores href. Keep the parent as an expandable section without href.
- If the section also needs a landing page, add a child syn-nav-item labelled Overview with href pointing to the application section/index route, and omit href on the parent. The application must provide that route; navigation components do not create it.
- Preserve hierarchy by assigning child syn-nav-item elements to slot="children", directly or inside a nav element assigned to that slot. Do not flatten nested navigation to work around the parent-link restriction.

### Spacing

- Nested children receive automatic --indentation values, capped at 2. Preserve this behavior instead of inventing margins or flattening the hierarchy. The spacing hook is --indentation-stepping, whose default uses --syn-spacing-x-large; there is no indented attribute.

## Accessibility

- Provide a logical tab order that follows the visual sequence of navigation items and their different levels.
- Use aria-current="page" or aria-current="location" on the active navigation item to communicate the user's current location.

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

## Related components

`syn-header`, `syn-prio-nav`, `syn-side-nav`
