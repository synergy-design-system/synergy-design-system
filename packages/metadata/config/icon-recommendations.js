// @ts-check

/** @type {Array<import('../src/public/types.js').IconRecommendation & { icon: keyof typeof import('@synergy-design-system/assets/default-icons-2025.js').outlineIcons }>} */
const iconRecommendations = [
  {
    description: 'Adds a new item.',
    icon: 'add',
    reason: 'Provisional: the plus symbol is a common way to indicate adding an item.',
    terms: ['add', 'new', 'create'],
  },
  {
    description: 'Opens a calendar to select a date.',
    icon: 'calendar_today',
    reason: 'Provisional: the calendar suggests choosing a date.',
    terms: ['calendar', 'date picker', 'select date'],
  },
  {
    description: 'Closes a dialog, panel, or other open view.',
    icon: 'close',
    reason: 'Provisional: the cross is commonly used to close a view without deleting it.',
    terms: ['close', 'dismiss', 'close dialog'],
  },
  {
    description: 'Copies content to the clipboard.',
    icon: 'content_copy',
    reason: 'Provisional: overlapping documents suggest copying content.',
    terms: ['copy', 'copy to clipboard', 'clipboard copy'],
  },
  {
    description: 'Switches the interface to a dark color theme.',
    icon: 'dark_mode',
    reason: 'Provisional: the moon suggests a dark theme.',
    terms: ['dark mode', 'dark theme', 'dark-mode'],
  },
  {
    description: 'Indicates that an item will be deleted.',
    icon: 'delete',
    reason: 'Provisional recommendation; expert review is pending.',
    terms: ['delete', 'remove'],
  },
  {
    description: 'Downloads a file or other content.',
    icon: 'download',
    reason: 'Provisional: the downward arrow suggests downloading.',
    terms: ['download', 'download file'],
  },
  {
    description: 'Edits an existing item or its properties.',
    icon: 'edit',
    reason: 'Provisional: the pencil suggests editing.',
    terms: ['edit', 'modify', 'edit item'],
  },
  {
    description: 'Filters a list of results.',
    icon: 'filter_list',
    reason: 'Provisional: the stacked lines suggest filtering a list.',
    terms: ['filter', 'filter results'],
  },
  {
    description: 'Opens help or guidance.',
    icon: 'help',
    reason: 'Provisional: the question mark suggests help.',
    terms: ['help', 'assistance'],
  },
  {
    description: 'Navigates to the application home page.',
    icon: 'home',
    reason: 'Provisional: the house suggests the home page.',
    terms: ['home', 'homepage'],
  },
  {
    description: 'Shows additional information.',
    icon: 'info',
    reason: 'Provisional: the information symbol suggests supplementary details.',
    terms: ['info', 'information', 'details'],
  },
  {
    description: 'Switches the interface to a light color theme.',
    icon: 'light_mode',
    reason: 'Provisional: the sun suggests a light theme.',
    terms: ['light mode', 'light theme', 'light-mode'],
  },
  {
    description: 'Opens a menu of additional actions.',
    icon: 'more_vert',
    reason: 'Provisional: the vertical dots suggest additional actions.',
    terms: ['more options', 'more actions', 'additional actions'],
  },
  {
    description: 'Opens a link in a new tab or window.',
    icon: 'open_in_new',
    reason: 'Provisional: the arrow leaving the box suggests opening a new view.',
    terms: ['open in new', 'external link', 'open in new tab', 'open in new window'],
  },
  {
    description: 'Prints a document or page.',
    icon: 'print',
    reason: 'Provisional: the printer represents printing.',
    terms: ['print', 'print document'],
  },
  {
    description: 'Reloads or updates the displayed content.',
    icon: 'refresh',
    reason: 'Provisional: the circular arrow suggests refreshing content.',
    terms: ['refresh', 'reload', 'reload page'],
  },
  {
    description: 'Saves changes to an item.',
    icon: 'save',
    reason: 'Provisional: the disk symbol is commonly used for saving.',
    terms: ['save', 'save changes'],
  },
  {
    description: 'Searches for items or content.',
    icon: 'search',
    reason: 'Provisional: the magnifying glass suggests searching.',
    terms: ['search', 'find', 'look up'],
  },
  {
    description: 'Opens application or feature settings.',
    icon: 'settings',
    reason: 'Provisional: the gear suggests configuration.',
    terms: ['settings', 'configuration', 'preferences'],
  },
  {
    description: 'Shares content with others.',
    icon: 'share',
    reason: 'Provisional: the connected nodes suggest sharing.',
    terms: ['share', 'share content'],
  },
  {
    description: 'Uploads a file or other content.',
    icon: 'upload',
    reason: 'Provisional: the upward arrow suggests uploading.',
    terms: ['upload', 'upload file'],
  },
  {
    description: 'Reveals content that is currently hidden.',
    icon: 'visibility',
    reason: 'Provisional: the open eye suggests showing content.',
    terms: ['show password', 'reveal password'],
  },
  {
    description: 'Hides content that is currently visible.',
    icon: 'visibility_off',
    reason: 'Provisional: the crossed-out eye suggests hiding content.',
    terms: ['hide password', 'conceal password'],
  },
];

export default iconRecommendations;
