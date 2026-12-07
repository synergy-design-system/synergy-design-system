---
"@synergy-design-system/metadata": minor
"@synergy-design-system/mcp": minor
---

Add template and style rules and validated component/template/style relationships, including links to individual Storybook examples. Treat component/style template references as verified direct usage and derive both `uses`/`usedIn` directions from either declaring side, without requiring template composition declarations. Retain the relationship type in optional link payloads and expose them in component, template and style data helpers. Generate compact, URL-free relationship headings in component rules and exact component/style usage headings within individual and combined template stories. Ingest all template docs pages and replace generic usage references with complete example-specific mappings, including shared markup, exported CSS utilities and script-created elements.

Add verified CSS utility guidance and grouped template usage to style rules. Expose rules through `getDataForStyle` without changing its examples default, and include available guidance in `styles-info` for aggregate and selected examples and in style AI Markdown.

Forward available canonical template rules through `template-info` for aggregate and selected examples and through template AI Markdown. Preserve examples-only responses for templates without rules and retain per-story component/style usage.

Link required-capable form controls to `syn-validate` and centralize required-field composition guidance there: keep `required` on the control, use one direct control per wrapper, and choose inline or tooltip feedback rather than assuming the native default provides Synergy-styled errors.

Clarify nested navigation in nav-item and side-nav rules: children override a parent href, so use an expandable parent and an application-owned Overview child route when a section also needs a destination. Preserve real child slots and automatic indentation; replace nonexistent `indented` attribute guidance with the supported CSS hooks.

Allow clean metadata builds without scraping: retain available Storybook relationships and warn when unavailable template/example references are omitted. Keep core references strict in every build and require all Storybook references during full scraping builds.

Document loading-screen startup placement in the initial HTML document, independent of framework rendering, and the application-owned handoff once the initial UI is ready. Forward this guidance through the existing template rules consumers.

Add initial usage, accessibility and integration guidance for all remaining templates: breadcrumbs, dialogs, footers, forms, localization, tables, tag groups and singleton tooltips. Distinguish example behavior from application-owned routing, persistence, uploads and filtering, and document standalone table actions and the singleton tooltip's hover-only limitation.

Share Creating Application Shells guidance across header, side-nav, prio-nav and nav-item rules. Direct consumers to documented AppShell variants before assembling layouts and preserve template wrappers, CSS, slot composition and header/navigation connector behavior.
