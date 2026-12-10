// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'Keep an accessible language-selector label, readable language names and the selected menu state. Update document lang and dir together for the chosen locale.',
    'Translate application-owned labels, help text and messages as well as component-provided text; changing lang alone does not translate arbitrary page content.',
  ],
  template: 'localization',
  usageGuidelines: [
    {
      content: [
        'Load the Synergy translation modules for the languages the application actually offers. Listing a locale in a menu does not load its translations; the story explicitly imports English and German.',
        'Preserve the language menu syn-select handler, selected-item state and updates to document.documentElement lang and dir.',
      ],
      id: 'locale_registration_and_switching',
      name: 'Locale Registration and Switching',
    },
    {
      content: [
        'Components without an explicit lang inherit the surrounding language. The second syn-file intentionally has lang="en" and remains English when the document language changes.',
        'Use an explicit component lang only for content that should stay in that language. Replace demo locale selection and application text with the application localization system.',
      ],
      id: 'language_scope',
      name: 'Language Scope',
    },
  ],
  useCases: ['Switch component language dynamically and demonstrate inherited versus explicitly fixed language.'],
};
