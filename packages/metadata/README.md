# @synergy-design-system/metadata

Machine-readable metadata for the Synergy Design System.

## Public API

This package publishes a stable runtime query API and metadata artifacts.

```ts
import {
  clearMetadataStoreCache,
  createMetadataStore,
} from "@synergy-design-system/metadata";

const store = createMetadataStore();
const components = await store.getPackageEntities("components");
const migrationFiles = await store.getDataForLayer("migrations", "full");

// Optional: explicitly clear process-local caches (for tests or controlled refresh flows)
clearMetadataStoreCache();
```

### Cache Behavior

`createMetadataStore()` uses a process-local read-through cache for:

- `data/index.json`
- core entity JSON files under `data/core/**`
- layer file content reads via `readLayerFile`

Cache entries are scoped by `dataDir` and are shared across store instances in the same Node.js process.
For production, this means metadata behaves as an immutable snapshot per deploy/process lifetime.

Use `clearMetadataStoreCache()` when you need to force a refresh without restarting the process (for example in tests).

### Component Cluster Queries

Component metadata can be grouped via cluster ids (for example `components-by-tag/structure`).
You can list cluster groups and filter component queries by cluster.

```ts
import {
  listComponentClusters,
  listComponents,
  listComponentsByCluster,
} from "@synergy-design-system/metadata";

const clusters = await listComponentClusters();
const structureComponents = await listComponents({
  cluster: "components-by-tag/structure",
});
const sameResult = await listComponentsByCluster("components-by-tag/structure");
```

`cluster` accepts a single cluster id or an array of ids.

### Layer Content Workflow

Layer APIs return file references first. Resolve file contents through `readLayerFile`.

```ts
import {
  createMetadataStore,
  getComponentMetadata,
  readLayerFilesForEntity,
} from "@synergy-design-system/metadata";

const store = createMetadataStore();

const component = await getComponentMetadata("syn-header", {
  includeLayerRefs: true,
  layer: "full",
});

if (component.data) {
  const files = await readLayerFilesForEntity(store, component.data, "full");
  const firstFile = files.at(0);
  console.log(firstFile?.ref.path, firstFile?.content);
}
```

Use this flow when you need real file content (for example framework wrappers, styles, or examples), not only layer file paths.

### Related components, templates, styles and examples

Component, template and style data helpers optionally return compact relationship references:

```ts
import {
  createMetadataStore,
  getDataForComponent,
  getDataForTemplate,
  getTemplateMetadata,
  readLinksForEntity,
} from "@synergy-design-system/metadata";

const component = await getDataForComponent("syn-header", {
  includeLinks: true,
  layer: "interface",
});
const template = await getDataForTemplate("appshell", {
  includeLinks: true,
  layer: "examples",
});
console.log(component.data?.links?.templates, template.data?.links?.components);

const metadata = await getTemplateMetadata("appshell");
if (metadata.data) {
  const links = await readLinksForEntity(
    createMetadataStore(),
    metadata.data,
    "templates-appshell--side-navigation",
  );
  console.log(links.components);
}
```

`includeLinks` defaults to `false`. When enabled, `data.links` contains `components`,
`templates` and `styles` arrays. Each reference has a canonical entity `id`, a display
`title`, and a Storybook `url`; `exampleId` identifies a specific target example.
The `type` field distinguishes `uses` (template to directly used component/style),
`usedIn` (the reverse discovery link), and `relates` (general related guidance).
`sourceExampleId` identifies the source example to which a relationship applies.
The standalone reader can scope links to one exact source example, retaining
entity-wide relationships.

Links do not load related source code or example markup. Structured relationship
payloads remain optional. Generated component and style rules Markdown also includes
URL-free `Used in templates` sections, grouped by template name with the exact
story titles, plus `Related components` and `Related styles` when explicitly
related. Distinct stories sharing a title include their example IDs for
disambiguation. These lists do not include transitive dependencies or infer relationships
between components merely used together.
Template examples include `Directly used components` and `Directly used styles`
as level-three headings beneath each level-two story heading, before its code.
The generator uses exact source-example relationships, not whole-template
references, and updates both individual examples and their combined Markdown.
Empty sections are omitted. Component and style template usage stays in the entity's
rules layer, not beneath unrelated component/style-story headings.
Template guidance is also available through
`getDataForTemplate(name, { layer: "rules" })` when that layer exists.

Style guidance is available through `getDataForStyle(name, { layer: "rules" })`
in `data.rules`, separately from `data.examples`. The default remains `"examples"`.
A rules request returns `LAYER_NOT_AVAILABLE` when a style has no rules layer;
it does not return full source or examples disguised as rules. The five authored
style guides cover native element semantics, supported CSS modifiers, loading,
accessibility and layout limitations verified against the styles and stories.

Component and style `related.templates` declarations describe verified direct
usage, not recommendations. The linker builds `usedIn` relationships and
automatically derives the inverse template `uses` relationships before writing
outputs. Template composition therefore needs no template rules file or duplicate
declarations. Template-side component/style declarations remain supported;
matching declarations from either side are deduplicated. Template rules can
contain guidance independently of composition mappings.
References without `exampleId` describe whole-template usage, not usage in every
example. The linker does not traverse transitive dependencies.
The authored mappings cover all 10 template docs pages using exact example IDs,
including script-created elements. Generic template-name strings are retained
as a compatible configuration format, but are not used by these mappings.
Docs-hidden viewport duplicates are not separate metadata examples.
For identical entity/example endpoints, verified `uses` or `usedIn` relationships
replace generic `relates` recommendations rather than duplicating them.

Existing dependency relationships are preserved
but are not included in these related-reference arrays. Example IDs are validated
against the existing example indexes; story renames require updating references.
Missing core component/style entities fail generation explicitly in every build.
Full scraping builds also require every referenced template and example to exist.

Use `links.styles` for CSS utilities such as `syn-link` and `syn-link-list`, not
`links.components`. Style helpers also support `includeLinks: true` to discover
templates using those utilities. Template-specific layout classes are documented
in guidance rather than represented as nonexistent style entities.

### Icon handling

The SICK 2025 icon-set entities expose curated recommendations in
`custom.recommendations`. Use `getAssetMetadata` to read them; the public
`IconRecommendation` type describes their shape. Each entry contains an intent
description, an icon, search terms and an optional reason. Use
`createIconRecommendationLookup` to index the entries by exact search term.
The authored recommendations are type-checked against the assets package's 2025
outline icon keys and validated during the metadata build.
Filled and outline entities include only recommendations available in that variant.
Recommendations marked provisional are awaiting expert review.


### Build modes

From the repository root:

```sh
pnpm --filter @synergy-design-system/metadata run build
pnpm --filter @synergy-design-system/metadata run build:all
```

The normal build does not scrape Storybook. It can start with an empty `data/`
directory, generates core metadata and rules, and retains relationships backed
by available Storybook artifacts. Unavailable template/example references are
omitted with a warning, not downgraded to broader entity-wide usage.

`build:all` sets `RUN_STORYBOOK_SCRAPER=true`, regenerates examples from the built
Storybook site and strictly validates all relationship references. Build the docs
package first when Storybook inputs have changed. Invalid rule schemas, unknown
core components/styles, malformed indexes and unreadable existing artifacts
remain build errors even when scraping is disabled.

### Individual examples

List examples without loading their markup, then retrieve an exact ID for a component, template, or style:

```ts
import { getExample, listExamples } from "@synergy-design-system/metadata";

const examples = await listExamples("component", "syn-chart");
const id = examples.data?.[0]?.id;
if (id) {
  const example = await getExample("component", "syn-chart", id);
  console.log(example.data?.content);
}
```

Entries include an ID, title, description, and metadata-relative path. IDs derive from Storybook source identities and can change when stories are renamed; use IDs returned by the list rather than constructing them. A missing individual-example index returns `DATA_NOT_READY`; rebuild the Storybook examples. Existing aggregate example files and APIs remain available.

Entity `layers.examples` references include the combined Markdown file, the example index, and each individual Markdown file. Low-level layer readers therefore return all of those files; use the focused helpers above for selective reads. Existing high-level `getDataForComponent`, `getDataForTemplate`, and `getDataForStyle` example responses continue to return only the combined file.

### Rules Layer

Component usage guidance is published as a dedicated `rules` layer.
Use it when you need authored guidance such as common use cases, usage guidelines, accessibility notes, related components, and known issues.

```ts
import {
  getDataForComponent,
  getRulesForComponent,
} from "@synergy-design-system/metadata";

const genericRulesLayer = await getDataForComponent("syn-accordion", {
  layer: "rules",
});

const focusedRules = await getRulesForComponent("syn-accordion");

console.log(genericRulesLayer.data?.rules?.[0]?.path);
console.log(focusedRules.data?.rules?.[0]?.content);
```

Use `getDataForComponent(..., { layer: "rules" })` when you want to stay inside the generic layer-based component API.
Use `getRulesForComponent()` when you want a narrower helper that requires the `rules` layer and never falls back to `full`.

Generated rules markdown is stored under `data/layers/rules/component/` and referenced from each component entity through `layers.rules`.

### CLI: Install Local Skills

This package also provides a CLI command to generate self-contained Synergy skill bundles for local developer workflows.

```bash
npx @synergy-design-system/metadata install-skills --path .github/skills
# Install only selected skills
npx @synergy-design-system/metadata install-skills --path .github/skills --skills component,intents
```

The command supports both `--path ./dir` and `--path=./dir`, creates missing directories, and writes portable bundles under:

- `synergy-component/SKILL.md`
- `synergy-component/components/<component-name>/interface.md`
- `synergy-component/components/<component-name>/rules.md`
- `synergy-component/components/<component-name>/examples.md`
- `synergy-component/components/<component-name>/examples/README.md` and individual examples
- `synergy-templates/SKILL.md`
- `synergy-templates/templates/<template-name>/examples.md`
- `synergy-templates/templates/<template-name>/examples/README.md` and individual examples
- `synergy-intent-policy/SKILL.md`
- `synergy-intent-policy/intents/<intent-id>/interface.md`
- `synergy-intent-policy/intents/<intent-id>/rules.md`
- `synergy-intent-policy/intents/<intent-id>/examples.md`

Combined component and template `examples.md` files link to the individual-example index when available, while retaining their original example content.

By default, all skills are generated. Use `--skills component`, `--skills templates`, or `--skills intents` (including comma-separated combinations) to select the generated skills. After generation, reference them in VS Code with `/synergy-component`, `/synergy-templates`, or `/synergy-intent-policy`.

### Skill authoring

Skill root content is authored as Markdown in `skills-content/` and rendered when the bundle is generated. Use the shared placeholders below when generated metadata should appear in prose:

| Placeholder           | Value                                                               |
| --------------------- | ------------------------------------------------------------------- |
| `{{NAME}}`            | Skill name                                                          |
| `{{DESCRIPTION}}`     | Skill description                                                   |
| `{{SKILL_VERSION}}`   | Metadata package version                                            |
| `{{SYNERGY_VERSION}}` | Synergy components package version represented by the metadata data |
| `{{SOURCE}}`          | Metadata source identifier                                          |
| `{{GENERATED_AT}}`    | Skill generation timestamp                                          |
| `{{DATA_BUILT_AT}}`   | Metadata data build timestamp                                       |
| `{{SCHEMA_VERSION}}`  | Metadata schema version                                             |
| `{{SKILL_TYPE}}`      | Skill type                                                          |
| `{{CONTENT_LAYER}}`   | Content layers included by the skill                                |

Placeholders use uppercase snake case and are resolved from the same context used to generate each skill's frontmatter. Unknown or unresolved placeholders fail skill generation.

### Public data artifacts

- `data/index.json`
- `data/core/**`
- `data/layers/**`
- `data/manifest.json`
- `data/schemas/**`

## Internal Modules

Collectors, writers, pipeline orchestration, schemas, core helpers, and CLI build logic live under `src/internal/` and are internal runtime behavior that may change without notice.

For repository-local tooling, an internal barrel exists at `src/internal/index.ts`, but it is intentionally not exported or published as part of the package contract.
