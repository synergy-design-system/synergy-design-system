// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'Give the overflow trigger an accessible label such as "More options". Keep hidden ancestor destinations reachable through its menu.',
    'Keep the current page non-clickable and provide real destinations or application routing for ancestor items; the story labels alone do not implement navigation.',
  ],
  template: 'breadcrumb',
  usageGuidelines: [
    {
      content: [
        'Use the breadcrumb templates to show a hierarchical path, not as a replacement for the main navigation.',
        'Compose syn-breadcrumb with syn-breadcrumb-item entries. For truncated ancestors, preserve the syn-dropdown, labelled syn-icon-button trigger and syn-menu entries.',
      ],
      id: 'hierarchical_navigation',
      name: 'Hierarchical Navigation',
    },
    {
      content: [
        'Preserve the responsive template CSS and its container-type: inline-size wrapper. The responsive example shows the full path on wide containers, an overflow menu at intermediate widths and only the previous page on narrow containers.',
        'Update the overflow menu and positional CSS selectors together when changing the path. Do not hide ancestors without providing the intended alternative navigation.',
      ],
      id: 'responsive_path',
      name: 'Responsive Path',
    },
  ],
  useCases: ['Provide full, truncated or mobile back-navigation paths beneath an application header.'],
};
