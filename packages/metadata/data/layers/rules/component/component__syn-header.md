# syn-header

## Summary

The <syn-header /> element provides a generic application header
that can be used to add applications name, toolbar and primary navigation.

## Common Use Cases

- Display primary navigation links for easy access to different sections of the website.
- Showcase the company logo prominently to reinforce brand identity.
- Include links for user account access.
- Provide a prominent search function to help users quickly find content.

## Usage Guidelines

### Creating Application Shells

- When creating an application shell with a header, navigation and content area, consult the AppShell templates before assembling individual components.
- Choose a documented side, rail, sticky or top-navigation example that matches the intended layout. Retrieve its complete example code and template rules, not only the individual component APIs. With MCP, use template-list, template-list-examples and template-info with the returned template name and example ID.
- Use the selected template as the composition baseline, not just visual inspiration. Preserve its wrapper structure, layout CSS, header/navigation slot placements and connector handling when adapting the layout.
- Preserve the connection between the matching header and side navigation, including connectSideNavigation where used by the example, and the burger-menu handling when no side navigation is present. Do not assume that copying header and navigation markup alone reproduces the complete shell behavior.
- Consult the rules for the directly used components and styles. Replace demo navigation with application-owned routing and verify opening, closing and responsive behavior in the adapted shell.

### Layout

- Place navigation items in the navigation slot, the logo at the left, and meta navigation on the right in wider viewports to keep consistency across products.
- In smaller viewports, place an expandable menu on the left to host navigation items while keeping the logo consistently on the left across all viewport sizes.
- Keep the navigation fixed at the top of the website when scrolling back to the top.

### Navigation Structure and Content

- Include the logo, main navigation, and, if applicable, meta navigation.
- Use the number of navigation items that best suits the content, always ensuring categories are clearly labeled and mutually exclusive.
- Regularly update the navigation links to reflect current content and structure.

### Visual Style and Branding

- Provide clear visual indicators for active or selected navigation items.
- Refrain from customizing elements in ways that deviate from the brand identity.
- Include the company logo prominently; do not use a header without the corresponding logo.

## Accessibility

- Refrain from injecting non-navigation or unrelated content (like dynamic elements) into the header container to avoid distracting or confusing assistive technology.
- Provide a unique ID on the header container for skip links, ensuring keyboard users can quickly bypass navigation if desired.
- When placing a logo in the header, the alt text should describe its target (e.g., 'Start Page') rather than the image itself (e.g., 'SICK Logo'), and it should either match the visual label or at least start with the same words.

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

### Breadcrumb

- Breadcrumb Responsive
- Breadcrumb Short
- Breadcrumb Truncated

### Dialog

- Confirmation Dialogs
- Form Dialogs
- Responsive Dialog

### Footer

- Footer Within Appshell

### Localization

- Dynamically Set Localizations

### Tooltip

- Single Instance

## Related components

`syn-nav-item`, `syn-prio-nav`, `syn-side-nav`
