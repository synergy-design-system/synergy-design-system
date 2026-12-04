# Appshell

## Usage Guidelines

### Navigation Composition

- Keep the top-right menu in the syn-header meta-navigation slot: a syn-dropdown with a syn-icon-button in its trigger slot, containing a syn-menu with syn-menu-item entries.
- For side, rail and sticky navigation, use syn-side-nav with syn-nav-item entries and syn-icon prefixes. Top-navigation and alternative-background examples use syn-prio-nav with horizontal syn-nav-item entries instead.
- Preserve the template connector and navigation event handling when adapting the shell. The connector calls connectSideNavigation for the matching header and side navigation, and hides the burger menu when no side navigation exists.

### Footer Navigation Styles

- Load @synergy-design-system/styles for footer navigation. The list uses syn-link-list, syn-link-list--small and syn-link-list--horizontal; anchors use syn-link, syn-link--small and syn-link--quiet.
- Keep the responsive footer layout from the example, including the vertical link-list layout on narrow containers.

### Template Layout Styles

- Classes such as synergy-demo-application, synergy-demo-content, synergy-demo-content-inner and footer-content are example-specific layout hooks, not utilities exported by @synergy-design-system/styles. Adapt them together with the template CSS rather than substituting invented Synergy classes.
