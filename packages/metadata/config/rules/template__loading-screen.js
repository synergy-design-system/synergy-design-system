// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  template: 'loading-screen',
  usageGuidelines: [
    {
      content: [
        'For the initial application loading screen, place the template markup directly in the starting HTML document (for example, index.html), before the framework application boots.',
        'Use the rendered HTML, inline SVG and styles from the template. Do not require framework rendering, JavaScript bundle execution or Synergy custom-element registration to display this startup screen.',
        'Rendering the initial loading screen only inside a framework component may be too late: the framework and its application bundles must load and execute before that component can appear, leaving the startup wait without feedback.',
        'Hide or remove the startup screen when the application is ready to display its initial UI. The template does not automatically detect framework readiness or remove itself; the application must perform this handoff.',
        'Framework-rendered loading indicators are suitable for later data fetching or route transitions, but are not a replacement for the initial HTML startup screen.',
      ],
      id: 'initial_html_startup',
      name: 'Initial HTML Startup Screen',
    },
  ],
};
