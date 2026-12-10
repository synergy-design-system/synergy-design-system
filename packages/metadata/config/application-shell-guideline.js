// @ts-check

/** @type {import('../src/config/types.js').UsageGuideline} */
export const creatingApplicationShells = {
  content: [
    'When creating an application shell with a header, navigation and content area, consult the AppShell templates before assembling individual components.',
    'Choose a documented side, rail, sticky or top-navigation example that matches the intended layout. Retrieve its complete example code and template rules, not only the individual component APIs. With MCP, use template-list, template-list-examples and template-info with the returned template name and example ID.',
    'Use the selected template as the composition baseline, not just visual inspiration. Preserve its wrapper structure, layout CSS, header/navigation slot placements and connector handling when adapting the layout.',
    'Preserve the connection between the matching header and side navigation, including connectSideNavigation where used by the example, and the burger-menu handling when no side navigation is present. Do not assume that copying header and navigation markup alone reproduces the complete shell behavior.',
    'Consult the rules for the directly used components and styles. Replace demo navigation with application-owned routing and verify opening, closing and responsive behavior in the adapted shell.',
  ],
  id: 'creating_application_shells',
  name: 'Creating Application Shells',
};
