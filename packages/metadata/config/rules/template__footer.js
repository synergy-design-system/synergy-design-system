// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'Retain the footer and labelled navigation landmark, descriptive link text and real destinations for legal and policy pages.',
  ],
  template: 'footer',
  usageGuidelines: [
    {
      content: [
        'The standalone footer uses native footer, nav, ul and anchor elements with CSS utilities; it is not a syn-footer custom element.',
        'Load @synergy-design-system/styles and its design tokens. Preserve syn-link-list, syn-link-list--small and syn-link-list--horizontal on the list, and syn-link, syn-link--small and syn-link--quiet on its anchors.',
        'Replace demonstration link destinations and copyright text with application-owned content.',
      ],
      id: 'footer_composition',
      name: 'Footer Composition',
    },
    {
      content: [
        'Keep the template container query and layout CSS so the footer and link list stack on narrow containers. footer-content and synergy-footer-demo are example-specific hooks, not exported Synergy utilities.',
        'For Footer Within Appshell, preserve the shell wrapper, shared CSS and header/side-navigation connector. Copying the footer alone does not provide application-shell navigation behavior.',
      ],
      id: 'responsive_shell_integration',
      name: 'Responsive Shell Integration',
    },
  ],
  useCases: ['Provide legal and policy navigation as a standalone footer or within an application shell.'],
};
