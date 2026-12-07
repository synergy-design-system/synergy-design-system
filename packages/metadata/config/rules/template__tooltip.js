// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  accessibility: [
    'The singleton example only handles pointer hover. Do not assume it provides keyboard focus, Escape dismissal or touch interaction; implement and verify these interactions or use individually wrapped syn-tooltip triggers.',
    'Keep essential information visible and give icon-only controls accessible names independent of tooltip text. Do not put interactive content inside a tooltip.',
  ],
  template: 'tooltip',
  usageGuidelines: [
    {
      content: [
        'Use the singleton template when many or dynamically created triggers should share one tooltip. For ordinary cases, wrap each trigger with its own syn-tooltip instead.',
        'Preserve trigger="manual" on the shared syn-tooltip, data-tooltip on triggers and the JavaScript assignment of the anchor element and content. data-tooltip is an application convention, not a built-in Synergy attribute.',
        'Wait for syn-tooltip registration and updateComplete before installing the delegated event handlers.',
      ],
      id: 'singleton_setup',
      name: 'Singleton Setup',
    },
    {
      content: [
        'Preserve syn-after-show/syn-after-hide transition handling when changing anchors rapidly, so stale content and overlapping show/hide transitions do not appear.',
        'Choose an event-delegation root for the intended application scope and call the returned cleanup function when the view is removed or the singleton is reinitialized.',
        'The toolbar button groups demonstrate the tooltip pattern; they are not a requirement for every tooltip trigger or for unrelated row actions.',
      ],
      id: 'transitions_and_lifecycle',
      name: 'Transitions and Lifecycle',
    },
  ],
  useCases: ['Share one manually controlled tooltip across a large or dynamically generated set of triggers.'],
};
