// @ts-check

export const appShellSideNavigationExamples = [
  'templates-appshell--side-navigation',
  'templates-appshell--side-navigation-shrinking-content',
  'templates-appshell--rail-navigation-desktop',
  'templates-appshell--rail-navigation-mobile',
  'templates-appshell--sticky-navigation-desktop',
  'templates-appshell--sticky-navigation-mobile',
].map(exampleId => ({ exampleId, id: 'template:appshell' }));

export const appShellTopNavigationExamples = [
  'templates-appshell--top-navigation',
  'templates-appshell--alternative-background',
].map(exampleId => ({ exampleId, id: 'template:appshell' }));

export const appShellExamples = [
  ...appShellSideNavigationExamples,
  ...appShellTopNavigationExamples,
];

const breadcrumbResponsiveExample = {
  exampleId: 'templates-breadcrumb--breadcrumb-responsive',
  id: 'template:breadcrumb',
};
const breadcrumbTruncatedExample = {
  exampleId: 'templates-breadcrumb--breadcrumb-truncated',
  id: 'template:breadcrumb',
};
const breadcrumbShortExample = {
  exampleId: 'templates-breadcrumb--breadcrumb-short',
  id: 'template:breadcrumb',
};

export const breadcrumbExamples = [
  breadcrumbResponsiveExample,
  breadcrumbTruncatedExample,
  breadcrumbShortExample,
];
export const breadcrumbMenuExamples = [
  breadcrumbResponsiveExample,
  breadcrumbTruncatedExample,
];
export const breadcrumbIconExamples = [
  breadcrumbResponsiveExample,
  breadcrumbShortExample,
];

export const confirmationDialogExample = {
  exampleId: 'templates-dialog--confirmation-dialogs',
  id: 'template:dialog',
};
export const formDialogExample = {
  exampleId: 'templates-dialog--form-dialogs',
  id: 'template:dialog',
};
export const responsiveDialogExample = {
  exampleId: 'templates-dialog--responsive-dialog',
  id: 'template:dialog',
};
export const dialogExamples = [
  confirmationDialogExample,
  formDialogExample,
  responsiveDialogExample,
];

const footerExample = {
  exampleId: 'templates-footer--footer',
  id: 'template:footer',
};
export const footerWithinAppShellExample = {
  exampleId: 'templates-footer--footer-within-appshell',
  id: 'template:footer',
};
export const footerExamples = [
  footerExample,
  footerWithinAppShellExample,
];

export const contactFormExample = {
  exampleId: 'templates-forms--contact-form',
  id: 'template:forms',
};
export const uploadFormExample = {
  exampleId: 'templates-forms--multiple-files-upload-form',
  id: 'template:forms',
};
export const formExamples = [
  contactFormExample,
  uploadFormExample,
];

export const localizationExample = {
  exampleId: 'templates-localization--dynamically-set-localizations',
  id: 'template:localization',
};

export const tableCellExamples = [
  'templates-table--table-shadow-left-column',
  'templates-table--table-shadow-right-column',
  'templates-table--table-shadow-top-row',
  'templates-table--table-product',
].map(exampleId => ({ exampleId, id: 'template:table' }));
export const tableExamples = [
  ...[
    'templates-table--table-with-header',
    'templates-table--table-with-alternating-rows',
    'templates-table--table-with-borders',
  ].map(exampleId => ({ exampleId, id: 'template:table' })),
  ...tableCellExamples,
];

export const tagGroupExamples = [
  'templates-tag-group--tag-group',
  'templates-tag-group--tag-group-tablet',
].map(exampleId => ({ exampleId, id: 'template:tag-group' }));

export const tooltipExample = {
  exampleId: 'templates-tooltip--single-instance',
  id: 'template:tooltip',
};
