# @synergy-design-system/docs

## Description

This package provides interactive demos for each of the offered component in form of a [Storybook](https://storybook.js.org/) story.

## Usage

After installing all dependencies and building the project, execute `pnpm start`. A browser window will open on http://localhost:6006/ and show the Storybook instance.

## Machine-readable documentation discovery

`public/llms.txt` is served at `/llms.txt` and copied into the Storybook build.
It points to the published knowledge base, its documentation guide, and its exhaustive URL index for RAG ingestion.
The knowledge site's `llms-full.txt` is a URL index, not consolidated documentation content.

Both the Storybook manager and preview HTML include `ai-policy` and plain-text `alternate` links to the discovery file.
These are supplementary discovery hints; `ai-policy` is nonstandard, and AI tools are not guaranteed to follow either relation.
The relative links also work when the Storybook build is hosted in a subdirectory.
Knowledge links always target the published site, including during local Storybook development.

## Development

Storybook stories are not only used for documentation, but also for visual regression tests via Chromatic screenshots.
The amount of screenshots in Chromatic is limited. To avoid running into this limit, we need to minimize the amount of screenshots.

This is achieved via bundling all non interactive stories of one component into a single story, which will then be used as screenshot. There is a helper function _generateScreenshotStory_ under _src/helpers/component.ts_ to create a bundled story out of multiple ones.
All interactive stories, this are stories with the _play_ functionality (e.g. focus stories or validation stories), need to remain as unique story.

In order to ensure that stories are not accidentally taken as screenshot, the chromatic screenshot ability is disabled globally and needs to be explicitly allowed for each story. If the helper function is used it is not necessary, because it does this by itself.

### Chart icons

Use `getIconDataURL` from the components package's icon-library utility in chart stories. Await the icon before assigning the synchronous chart configuration callback. The Storybook theme decorator already configures the shared `syn-icon` registry; custom icons can use a named library registered with the same utility.

Import from the component sources, as with other story utilities, so the story shares the decorator's registry. Expose the utility on `window` for inline script examples. Do not inject icon data URLs using the Node-only assets helper. Icon stories and their bundled screenshot stories should wait for the images to render in their `play` functions.

### Entity overviews

Component, style and template overviews live under `stories/overview/` and share `RulesHelper`.
Use the canonical entity ID (`component:syn-input`, `style:syn-heading`, `template:appshell`).
Style and template pages reuse the description and a representative canvas from their existing stories.
Their authored guidance in `../metadata/config/rules/` is optional: pages without rules still render descriptions and demos, and empty guidance sections are omitted.
Add a `style__<name>.js` or `template__<name>.js` rule file to populate these sections later.

Resolved metadata supplies related entity links, grouped template usage and exact per-example component/style composition.
Build metadata to refresh those relationships; use its `build:all` script when Storybook examples need refreshing, after building Storybook.
Overviews can render without generated metadata, with a notice that relationship data is unavailable.
Present but unreadable or inconsistent metadata produces an explicit error.
The `/Overview` title suffix keeps these pages out of metadata scraping, so existing entities and story IDs remain unchanged.

After building Storybook and metadata, run the browser integration checks with
`node --test --test-timeout=90000 packages/metadata/test/integration/storybook-overviews.test.mjs`
from the repository root. They reuse the metadata scraper's Playwright dependency and temporary static server, and close both after checking rendering, exact usage scope and link targets.
