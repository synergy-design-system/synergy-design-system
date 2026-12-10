# @synergy-design-system/static-docs-page

Astro-based static documentation site for the Synergy Design System.

This package is intended as a lightweight, crawlable source for Retrieval-Augmented Generation (RAG) and other documentation consumption scenarios. It renders component, template and style metadata into static routes that are easy to index.

## Routes

| Route            | Description                                                  |
| ---------------- | ------------------------------------------------------------ |
| `/`              | Home page with a brief introduction to the site              |
| `/component/:id` | Detail page for every component in the Synergy design system |
| `/template/:id`  | Detail page for every template                               |
| `/style/:id`     | Detail page for every CSS utility style                      |
| `/changelog/:id` | Full changelog for a specific package                        |

## Page content

### Component pages (`/component/:id`)

Each component page renders the following sections from the canonical metadata:

- **Header** — component name, status badge (`stable` / `deprecated` / `experimental`), `since` version badge, and icon-button links to the Figma and Storybook documentation pages.
- **Description** — summary text from the component metadata.
- **Related components and links** — linked list of related components, templates and styles from the resolved metadata graph, including inverse authored relationships. Example-scoped references are grouped into one link per entity. The section is omitted when all three lists are empty. Precise example links remain available through the metadata API.
- **Rules** — structured usage guidelines broken down into:
  - Common use cases
  - Named usage guideline categories (e.g. behaviour, content, styling)
  - Accessibility notes
- **Component interface** — full API reference rendered as tables inside a `syn-accordion`:
  - Slots
  - Attributes / properties with type, default value, and reflection status
  - CSS parts
  - CSS custom properties
  - Events
  - Methods
- **Footer** — metadata generation timestamp and source reference.

### Template pages (`/template/:id`)

Each template page renders:

- **Header** — template name and metadata generation timestamp.
- **Description** — summary from the template metadata.
- **Code samples** — fenced code blocks extracted from individual template examples and displayed with syntax highlighting. Each sample links its directly used styles to their local documentation pages, using the exact example ID rather than its potentially duplicated title. Empty style lists are omitted; source paths identify the individual examples.

### Style pages (`/style/:id`)

Mirrors the template page structure:

- **Header** — style name and timestamp.
- **Description** — summary from the style metadata.
- **Code samples** — fenced code blocks extracted from the style's markdown example layer.

### Changelog pages (`/changelog/:id`)

- `/changelog/:id` — full version history for a single package, rendered directly from the `CHANGELOG.md` file in that package. Packages covered:
  `components`, `styles`, `tokens`, `assets`, `fonts`, `react`, `angular`, `vue`, `mcp`, `metadata`.

The changelog files are imported at build time via `import.meta.glob` — no extra data pipeline required.

## Navigation

The left sidebar is generated at build time from metadata:

- **Components** — all Synergy components, active section opens automatically when a component route is active.
- **Templates** — all templates.
- **Styles** — all CSS utility styles.
- **Changelogs** — one entry per package, linking to its full changelog page.

The currently active item is highlighted. The sidebar uses `syn-side-nav` and `syn-nav-item` from the Synergy component library.

## Header meta-navigation

The top-right corner includes:

- Link to Storybook developer documentation.
- Link to Figma design documentation.
- Link to the GitHub repository.
- A "Made with love" icon button with a tooltip that shows the current versions of `@synergy-design-system/components` and `@synergy-design-system/metadata` embedded at build time.

## Data source

The site reads data exclusively from `@synergy-design-system/metadata`:

- `listComponents()` / `getComponentMetadata(id, { includeInterfaceSnapshot: true })`
- `listTemplates()` / `getTemplateMetadata(id)` / `getDataForTemplate(id)`
- `listStyles()` / `getStyleMetadata(id)` / `getDataForStyle(id)`

## Local development

```bash
# From the repository root
pnpm install
pnpm --filter @synergy-design-system/static-docs-page dev
```

Open the URL shown in the terminal (typically `http://localhost:4321`).

If you see a `504 Outdated Optimize Dep` error in the browser console after changing dependencies or Astro config, restart the dev server once with `--force`:

```bash
pnpm --filter @synergy-design-system/static-docs-page astro dev --force
```

## Build

```bash
# Standard build (site hosted at /)
pnpm --filter @synergy-design-system/static-docs-page run build

# Build for subdirectory hosting (see STATIC_DOCS_BASE below)
STATIC_DOCS_BASE=/static-docs pnpm --filter @synergy-design-system/static-docs-page run build
```

Output is written to `dist/`.

## Validation

From the repository root, run:

```bash
node --test --test-timeout=120000 packages/static-docs-page/test/style-links.test.mjs
```

These regression tests build temporary metadata fixtures under both root and
`/knowledge` hosting. They check style-only and inverse component relationships,
deduplication, exact template-story usage, empty sections, local link targets,
template/style AI rules forwarding and omission of unavailable rules.
Build metadata first when its implementation or generated inputs have changed.

## Preview

```bash
pnpm --filter @synergy-design-system/static-docs-page run preview
```

## `STATIC_DOCS_BASE`

By default the site is built to be served from the root of a domain (`/`).
When you need to host it under a subdirectory (e.g. `https://example.com/static-docs/`) set the `STATIC_DOCS_BASE` environment variable at build time:

```bash
STATIC_DOCS_BASE=/static-docs pnpm run build
```

### How it works

`astro.config.mjs` reads `STATIC_DOCS_BASE`, normalises it to always have leading and trailing slashes (e.g. `/static-docs/`), and passes it to Astro's `base` option.
Astro then:

1. Prefixes all generated asset URLs (`/_astro/…`, CSS, JS bundles) with the base path.
2. Exposes the resolved value as `import.meta.env.BASE_URL` to every page and component at build time.

The layout, navigation component, and all internal cross-links use `import.meta.env.BASE_URL` instead of root-absolute paths, so every href and asset reference works correctly whether the site is served from `/` or from a subdirectory.

| Value           | Resulting `base` |
| --------------- | ---------------- |
| _(not set)_     | `/`              |
| `/`             | `/`              |
| `static-docs`   | `/static-docs/`  |
| `/static-docs`  | `/static-docs/`  |
| `/static-docs/` | `/static-docs/`  |

## `STATIC_DOCS_SITE_URL`

Set this to the deployment origin, without the base path, to generate absolute URLs in `llms.txt`, `llms-full.txt`, and `sitemap.xml`:

```bash
STATIC_DOCS_SITE_URL=https://synergy-design-system.github.io STATIC_DOCS_BASE=/knowledge pnpm --filter @synergy-design-system/static-docs-page run build
```

Without this setting, discovery URLs remain root-relative and still include `STATIC_DOCS_BASE`.
The deployment workflow sets both variables for the published knowledge site.

`llms-full.txt` remains an exhaustive URL index for RAG ingestion, not a consolidated document.
Entries include an AI markdown URL only when that route exists; guidance pages expose their HTML URL.
Section paths containing `{id}` in `llms.txt` are route patterns, not links to section landing pages.

## Package scripts

| Script    | Description                |
| --------- | -------------------------- |
| `dev`     | Start Astro dev server     |
| `build`   | Build static output        |
| `preview` | Preview the built site     |
| `astro`   | Run the Astro CLI directly |

## Project structure

```text
src/
  components/
    MetaNavigation.astro   header meta-nav links and version tooltip
    Navigation.tsx         left sidebar nav generated from metadata
  layouts/
    Layout.astro           global app shell, assets, icon library setup
  pages/
    index.astro            home page
    component/
      [id].astro           component detail pages
    template/
      [id].astro           template detail pages
    style/
      [id].astro           style detail pages
    changelog/
      [id].astro           per-package changelog pages (sourced from CHANGELOG.md)
  styles/
    global.css             global layout styles
  utils/
    metadataStoreOptions   shared metadata store configuration
```

## Notes for RAG usage

- All routes are pre-rendered to static HTML; no JavaScript is required to read the content.
- Metadata-backed rendering ensures docs stay aligned with the current Synergy source packages.
- Pages are deterministic and suitable for crawling or file-based ingestion pipelines.
- Discovery files include `llms.txt`, the exhaustive `llms-full.txt` URL index, and `sitemap.xml`.
- Component AI Markdown inherits URL-free template usage and explicitly related component/style sections from the metadata rules layer. Template AI Markdown includes available template rules before examples and inherits per-story component/style usage headings from the examples layer; template HTML retains the story titles for its code samples. Empty sections are omitted; no related source content is embedded.
- Style AI Markdown includes available metadata rules before examples, including usage, accessibility and template-discovery guidance. Styles without a rules layer omit that section.
