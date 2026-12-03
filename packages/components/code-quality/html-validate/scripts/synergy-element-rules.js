import {
  deprecatedForV2,
  deprecatedForV3,
} from './deprecation.js';

// Shared settings for form associated elements
const formAssociated = {
  disablable: true,
  listed: true,
};

const calendarAttributes = {
  'disabled-weekdays': {
    enum: [/^\s*(?:(?:mon|tue|wed|thu|fri|sat|sun)(?:\s+(?:mon|tue|wed|thu|fri|sat|sun))*)?\s*$/i],
  },
  'max-range': {
    enum: [/^[+-]?(\d+(\.\d*)?|\.\d+)$/],
  },
  'min-range': {
    enum: [/^[+-]?(\d+(\.\d*)?|\.\d+)$/],
  },
  mode: {
    enum: ['single', 'range', 'multiple'],
  },
  size: {
    enum: ['small', 'medium', 'large'],
  },
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynAccordion = {
  flow: true,
  focusable: true,
  interactive: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynAlert = {
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynBadge = {
  flow: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynBreadcrumbItem = {
  focusable: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynBreadcrumb = {
  flow: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynButton = {
  aria: {
    implicitRole: 'button',
  },
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynButtonGroup = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynCalendar = {
  attributes: calendarAttributes,
  flow: true,
  focusable: true,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynCard = {
  attributes: {
    nested: {
      allowed: deprecatedForV2('Please use the `sharp` property instead.'),
      boolean: true,
    },
  },
  flow: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynCheckbox = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynCheckboxGroup = {
  flow: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynCombobox = {
  attributes: {
    hoist: {
      allowed: deprecatedForV3('Synergy is now using the popover api internally which supports hoisting by default.'),
      boolean: true,
    },
  },
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDatePicker = {
  attributes: calendarAttributes,
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDetails = {
  flow: true,
  focusable: true,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDialog = {
  flow: true,
  focusable: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDivider = {
  flow: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDrawer = {
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynDropdown = {
  attributes: {
    hoist: {
      allowed: deprecatedForV3('Synergy is now using the popover api internally which supports hoisting by default.'),
      boolean: true,
    },
  },
  flow: true,
  focusable: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynFieldset = {
  flow: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynFile = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynHeader = {
  attributes: {
    'show-burger-menu': {
      allowed: deprecatedForV2('Please use the `burger-menu` attribute instead.'),
      boolean: true,
    },
  },
  flow: true,
  heading: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynIconButton = {
  attributes: {
    color: {
      // Special case: We define currentColor on this element with mixed case,
      // even using it only in CSS which supports lowercase only.
      // This should be fixed in syn-icon-button.
      enum: ['primary', 'neutral', '/^currentColor$/i'],
    },
  },
  flow: true,
  focusable: true,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynIcon = {
  embedded: true,
  flow: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynInput = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynMenuItem = {
  focusable: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynMenuLabel = {
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynMenu = {
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynNavItem = {
  flow: true,
  focusable: true,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynOptgroup = {};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynOption = {
  focusable: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynPagination = {
  flow: true,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynPopup = {
  attributes: {
    strategy: {
      allowed: deprecatedForV3('Synergy is now using the popover api internally which supports hoisting by default.'),
    },
  },
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynPrioNav = {
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynProgressBar = {
  flow: true,
  formAssociated,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynProgressRing = {
  flow: true,
  formAssociated,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynRadioGroup = {
  flow: true,
  focusable: true,
  formAssociated,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynRadio = {
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynRadioButton = {
  focusable: true,
  formAssociated,
  interactive: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynRangeTick = {
  flow: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynRange = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynSelect = {
  attributes: {
    hoist: {
      allowed: deprecatedForV3('Synergy is now using the popover api internally which supports hoisting by default.'),
      boolean: true,
    },
  },
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynSideNav = {
  attributes: {
    rail: {
      allowed: deprecatedForV3('Please use the `variant` attribute with `rail` instead'),
      boolean: true,
    },
  },
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynSpinner = {
  flow: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynSwitch = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTabGroup = {
  flow: true,
  focusable: true,
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTabPanel = {
  sectioning: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTab = {
  focusable: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTag = {
  flow: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTagGroup = {
  flow: true,
  phrasing: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTextarea = {
  flow: true,
  focusable: true,
  formAssociated,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynTooltip = {
  attributes: {
    hoist: {
      allowed: deprecatedForV3('Synergy is now using the popover api internally which supports hoisting by default.'),
      boolean: true,
    },
  },
  flow: true,
  interactive: true,
};

/**
 * @type {import('html-validate').MetaElement}
 */
const SynValidate = {
  flow: true,
  formAssociated,
};

/**
 * Final list of all rules
 * @see createElements.js
 */
export const rules = {
  SynAccordion,
  SynAlert,
  SynBadge,
  SynBreadcrumb,
  SynBreadcrumbItem,
  SynButton,
  SynButtonGroup,
  SynCalendar,
  SynCard,
  SynCheckbox,
  SynCheckboxGroup,
  SynCombobox,
  SynDatePicker,
  SynDetails,
  SynDialog,
  SynDivider,
  SynDrawer,
  SynDropdown,
  SynFieldset,
  SynFile,
  SynHeader,
  SynIcon,
  SynIconButton,
  SynInput,
  SynMenu,
  SynMenuItem,
  SynMenuLabel,
  SynNavItem,
  SynOptgroup,
  SynOption,
  SynPagination,
  SynPopup,
  SynPrioNav,
  SynProgressBar,
  SynProgressRing,
  SynRadio,
  SynRadioButton,
  SynRadioGroup,
  SynRange,
  SynRangeTick,
  SynSelect,
  SynSideNav,
  SynSpinner,
  SynSwitch,
  SynTab,
  SynTabGroup,
  SynTabPanel,
  SynTag,
  SynTagGroup,
  SynTextarea,
  SynTooltip,
  SynValidate,
};
