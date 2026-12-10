# Metadata Configuration

This directory contains configuration files that augment the generated metadata with custom groupings, overrides, and external data sources.

`icon-recommendations.js` lists curated intents with descriptions, SICK 2025 outline icon names, optional reasons, and one or more search terms. Terms must be lowercase, trimmed, nonempty and unique across recommendations; the first term labels the entry. The metadata build validates these terms and icon availability, then includes recommendations for each available 2025 variant. Storybook reads the same configuration. Mark recommendations awaiting expert review as provisional.

## Structure

```
config/
├── overrides/           # Per-entity customizations (Figma IDs, story tags, etc.)
│   └── component:*.json
├── rules/               # Per-component rules and guidance content
│   └── component:*.js
├── clustering/          # Virtual groupings of entities
│   ├── components-by-tag/
│   ├── components-by-purpose/
│   └── tokens-by-domain/
└── artifacts/           # (Future) Other artifact types
```

## Overrides

Override files add metadata to specific entities without modifying generated data:

```json
{
  "figmaComponentId": "20877-88547",
  "figmaDocsId": "41094-279501",
  "storyTags": ["Structure"],
  "storySourcePath": "components.accordion"
}
```

`figmaDocsId` points to the Storybook-style examples/demo node. `figmaComponentId` points to the real Figma component node used by code-connect. Both fields accept either a bare node-id or a full Figma URL; bare IDs are expanded to canonical URLs during markdown generation.

These values are enriched by transformers that pull from external data sources (e.g., `_docs.json`). During the metadata build, `figmaComponentId` is also synchronized from `packages/components/code-connect/components/*.figma.ts` when a matching code-connect file exists.

## Clustering

Clustering files define virtual groupings of entities for organization and filtering:

```json
{
  "name": "Structure Components",
  "description": "Components for organizing and structuring page layouts",
  "entities": ["component:syn-accordion", "component:syn-details", ...]
}
```

Multiple clustering files can reference the same entity.

## Rules

Rules files define structured guidance for components, templates and styles (use cases, usage guidance, accessibility notes, known issues, and related links).

Rules are stored as JavaScript modules in `rules/` and are type-checked with `// @ts-check` and JSDoc typing.

Example (`rules/component:syn-badge.js`):

```js
// @ts-check

/** @type {import('../../src/config/types.js').ComponentRules} */
export default {
  component: "syn-badge",
  related: {
    components: ["syn-tag"],
  },
  useCases: ["Show concise status information in lists and tables."],
  usageGuidelines: {
    dos: ["Keep badge labels short and scannable."],
    donts: ["Do not use a badge as the only source of critical information."],
  },
  accessibility: {
    considerations: [
      "Provide context so badge meaning is clear without color.",
    ],
  },
  knownIssues: [],
};
```

Naming convention:

- File name: `component:<tag-name>.js`
- `component` field value: `<tag-name>`
- One rule file per real custom element

### Direct template usage and precise relationships

Shared application-shell guidance is authored once in
`application-shell-guideline.js` and included in the header, side-nav, prio-nav
and nav-item rule files. It directs consumers to the AppShell examples before
assembling a layout and explains which wrappers, CSS and connector behavior to
preserve. Keep shared guideline modules outside `rules/`, where every JavaScript
file must declare a complete entity rule. Component-specific guidance and direct
usage relationships remain in the entity rule files.

Component and style rules declare the templates that directly use them through
`related.templates`. These entries mean verified `usedIn`, not recommendations.
The linker automatically generates the inverse `uses` relationships on templates,
so no template rules file or duplicate composition declaration is required.

Style rule files use `style__<name>.js`, declare `style: "<name>"`, and use the
`StyleRules` type. They accept the same guidance and relationship fields as
component rules. Author usage and accessibility guidance against the canonical
CSS and stories, not just the generated variant controls. Distinguish CSS-only
appearance from native semantics and application behavior, such as disabling
navigation or implementing sticky cells and scroll state.

For example, a component can declare one template example:

```js
// @ts-check

/** @type {import('../../src/config/types.js').ComponentRules} */
export default {
  component: "syn-header",
  related: {
    templates: [{
      id: "template:appshell",
      exampleId: "templates-appshell--side-navigation",
    }],
  },
};
```

Template rule files use `template__<name>.js` and declare `template: "<name>"`
(for example `template__appshell.js` declares `template: "appshell"`).
They are optional for template-specific guidance. Template-side composition
declarations are also supported, including example-scoped relationships:

```js
// @ts-check

/** @type {import('../../src/config/types.js').TemplateRules} */
export default {
  examples: {
    "templates-appshell--side-navigation": {
      related: {
        components: ["syn-header", "syn-side-nav"],
        styles: ["syn-link", "syn-link-list"],
      },
    },
  },
  template: "appshell",
};
```

All currently documented templates have initial authored guidance. Keep it
grounded in the canonical stories and shared helpers: distinguish demonstrated
composition from application-owned routing, persistence, uploads, filtering and
initialization. Document limitations such as the singleton tooltip's hover-only
interaction instead of assuming the template implements every component feature.
Template `related.components` and `related.styles` declare direct use, not
suggested additions; do not add a recommended control there unless the template
actually uses it. Explain optional composition changes in usage guidelines.

Legacy related-component/template strings remain supported for compatibility,
including display names such as `"Forms"` or `"Tag Group"`. They identify an
entire entity, not a particular example. The repository's template usage mappings
use objects with exact example IDs instead:

```js
related: {
  templates: [
    {
      id: "template:appshell",
      exampleId: "templates-appshell--side-navigation",
    },
  ],
},
```

The `related.styles` array follows the same reference format and targets CSS
utility entities such as `style:syn-link` and `style:syn-link-list`. It also
generates reverse links from styles to their related templates or components.
Do not put CSS utility classes in `related.components`, or create style references
for demo-only layout classes.

Use exact example IDs from the generated example index or `listExamples()`, not
titles or IDs constructed from filenames. Without `exampleId`, a reference
applies to the entire target entity. Template `examples` keys scope relationships
to the source example.

All component/style-to-template and template-to-component/style references must
describe direct use in the template, including shared markup helpers, not
transitive component implementation dependencies. Audit references against both
rendered markup and the example's scripts: elements created with `createElement`
or inserted as markup by those scripts are direct use too. CSS selectors and
component shadow internals alone are not evidence of direct use.
Example references are shared in `template-examples.js` to avoid duplicating
Storybook IDs across component and style rules. All 10 template docs pages are
mapped at example level, including their shared helpers and script-created
elements. Docs-hidden viewport duplicates remain excluded by the existing
Storybook ingestion workflow. Loading-screen examples use no Synergy components
or exported utility classes, so their usage lists are empty.
Core relationships use `uses` for template-to-component/style usage and `usedIn`
for component/style-to-template usage, regardless of the declaring side. The
inverse relationship is generated automatically. Other related guidance retains
`relates`. Authors need only declare composition on one side.
For identical source/target example endpoints, direct-use relationships take
precedence over generic recommendations.

Generation discovers templates after the optional Storybook scrape, enriches
components, styles and templates, then resolves relationships before writing
their rules layers and core records. Core `relations` use canonical IDs with optional target
`exampleId` and source `sourceExampleId`. Example records remain in their existing
indexes; layer references are unchanged. Invalid rule schemas, mismatched
filename identities and unknown core component/style references always fail the build.
When `RUN_STORYBOOK_SCRAPER=true`, missing templates and unresolved source/target
examples fail too. Non-scraping builds retain available relationships but warn
and omit unavailable Storybook references, allowing a clean core-only build.
They do not turn missing scoped references into whole-template usage.
Generated component and style rules include URL-free `Used in templates` sections with
level-three template headings and exact story titles. Explicitly related
components and styles have separate level-two sections. These lists come from
the resolved graph; they do not infer relationships from co-usage.
Template example Markdown places `Directly used components` and `Directly used
styles` beneath each story's heading, using only that exact example's `uses`
relationships. Whole-template references do not populate every story.
Both individual and combined examples are regenerated without changing their
code or descriptions, and empty relationship sections are omitted.
Query helpers still expose structured references only when `includeLinks` is
enabled; the Markdown lists contain names and story titles, not URLs.

Validation:

- Run `pnpm run build:ts` in `packages/metadata` to type-check rules files.
- Rules are loaded through the metadata config loader from `config/rules`.

## External Data Sources

Stored separately in `../external-data/`:

- `storybook/_docs.json` — Storybook story structure, titles, and descriptions (source of truth for story documentation)
- (Future additions scoped by artifact type)
