// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'Give each dialog a meaningful label and retain a visible Cancel or close action. Use one primary action that clearly names the operation, such as Delete or Save changes.',
    'Keep labels on form controls and accessible names on icon-only row actions. Do not rely on tooltips as the only explanation of an action or validation error.',
  ],
  template: 'dialog',
  usageGuidelines: [
    {
      content: [
        'Choose the confirmation, form or responsive dialog example for the intended workflow. Keep dialog content separate from actions in the footer slot.',
        'Preserve show()/hide() handling, selected-item state and form reset logic when adapting the example. Use unique form IDs and keep the footer submit button form attribute matched to its form.',
        'The story mutates in-memory demo data and creates success alerts; it does not persist changes to a server. Replace demo data handling and success feedback with the actual operation result.',
      ],
      id: 'dialog_workflow',
      name: 'Dialog Workflow',
    },
    {
      content: [
        'Keep required on the controls. For Synergy inline or tooltip validation feedback, follow syn-validate rules and wrap each relevant control directly in its own validator.',
        'Preserve validity checks and update submit state after programmatic form changes. A disabled submit button is not a replacement for validating the form on submission.',
      ],
      id: 'form_validation',
      name: 'Form Validation',
    },
  ],
  useCases: ['Confirm destructive operations or collect focused add/edit input without leaving the current view.'],
};
