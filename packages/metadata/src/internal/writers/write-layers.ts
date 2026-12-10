/**
 * Write layer assets (markup, source code snapshots, etc.)
 * Copies source files to data/layers/full/{kind}/{id}/ and builds layer references.
 */
import {
  copyFile, mkdir, readFile, writeFile,
} from 'node:fs/promises';
import {
  basename, dirname, join, relative,
} from 'node:path';
import { type Result, err, ok } from '../core/result.js';
import { type Context } from '../core/context.js';
import { type WriteError } from '../core/errors.js';
import { type CoreEntity } from '../schemas/index.js';
import { type LayerRef } from '../schemas/layer-ref.js';
import {
  type EnrichedOverride, getOverride,
} from '../../config/index.js';
import type { EntityRules } from '../../config/types.js';
import { buildFigmaComponentUrl, buildFigmaDocsUrl } from '../../config/figma.js';
import { formatGeneratedMarkdown } from '../core/markdown.js';
import { encodeEntityIdForPath } from '../core/entity-paths.js';
import { ensureDir, writeJsonAtomic } from './fs-utils.js';
import { discoverExampleReferences } from '../collectors/storybook/references.js';
import { parseExampleIndex } from '../core/example-index.js';
import type { MetadataLink, MetadataLinks } from '../../public/types.js';

export interface EntityLayers {
  [entityId: string]: Record<string, LayerRef[]>;
}

/**
 * Derive a short package label from a repo-relative source path.
 * e.g. "packages/react/src/components/button.ts" -> "react"
 * Falls back to "_other" for paths not under packages/.
 */
const getPackageLabel = (sourcePath: string): string => {
  const parts = sourcePath.split('/');

  // Keep migration guides grouped by concern instead of their source package.
  if (sourcePath.includes('/external-data/davinci-migrations/')) {
    return 'davinci';
  }

  // Migration path guides from docs live under a dedicated subfolder.
  if (sourcePath.includes('/docs/src/static/migration/')) {
    return 'migration';
  }

  return parts[0] === 'packages' && parts[1] ? parts[1] : '_other';
};

const mapTokenLayerPath = (sourcePath: string): string => {
  if (sourcePath.startsWith('packages/tokens/dist/')) {
    return sourcePath.slice('packages/tokens/dist/'.length);
  }

  if (sourcePath.startsWith('packages/tokens/src/figma-variables/output/')) {
    return `figma-variables/${sourcePath.slice('packages/tokens/src/figma-variables/output/'.length)}`;
  }

  if (sourcePath.startsWith('packages/tokens/')) {
    return sourcePath.slice('packages/tokens/'.length);
  }

  return basename(sourcePath);
};

const mapStyleLayerPath = (sourcePath: string): string => {
  if (sourcePath.startsWith('packages/styles/src/')) {
    return sourcePath.slice('packages/styles/src/'.length);
  }

  if (sourcePath.startsWith('packages/styles/')) {
    return sourcePath.slice('packages/styles/'.length);
  }

  return basename(sourcePath);
};

const mapFontsLayerPath = (sourcePath: string): string => {
  if (sourcePath.startsWith('packages/fonts/src/')) {
    return sourcePath.slice('packages/fonts/src/'.length);
  }

  if (sourcePath.startsWith('packages/fonts/')) {
    return sourcePath.slice('packages/fonts/'.length);
  }

  return basename(sourcePath);
};

const mapAssetsLayerPath = (sourcePath: string): string => {
  if (sourcePath.startsWith('packages/assets/src/')) {
    return sourcePath.slice('packages/assets/src/'.length);
  }

  if (sourcePath.startsWith('packages/assets/')) {
    return sourcePath.slice('packages/assets/'.length);
  }

  return basename(sourcePath);
};

/**
 * Extract per-component React JSX type snippets from custom framework metadata.
 * These are generated files (not copies of repo source) derived from the AST parse
 * of syn-jsx-elements.ts, so they live only in the output layers directory.
 */
const getReactJsxSnippets = (
  entity: CoreEntity,
): { fileName: string; text: string }[] => {
  const jsx = (entity.custom)
    ?.frameworks as Record<string, unknown> | undefined;
  const reactJsx = jsx?.react as Record<string, unknown> | undefined;
  const jsxMeta = reactJsx?.jsx as Record<string, unknown> | undefined;

  if (!jsxMeta?.typeText || !jsxMeta?.typeName) {
    return [];
  }

  return [{
    fileName: `${jsxMeta.typeName as string}.ts`,
    text: jsxMeta.typeText as string,
  }];
};

const getComponentInterfaceSnapshot = (entity: CoreEntity): Record<string, unknown> | undefined => {
  if (entity.kind !== 'component') {
    return undefined;
  }

  const {custom} = entity;
  const snapshot = custom?.interfaceSnapshot;

  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
    return undefined;
  }

  return snapshot as Record<string, unknown>;
};

const getEntityRules = (entity: CoreEntity): EntityRules | undefined => {
  if (entity.kind !== 'component' && entity.kind !== 'template' && entity.kind !== 'style') {
    return undefined;
  }

  const rules = entity.custom?.rules;
  if (!rules || typeof rules !== 'object' || Array.isArray(rules)) {
    return undefined;
  }

  return rules as EntityRules;
};

type InterfaceNamedDescription = { description: string; name: string };
type InterfaceAttribute = {
  default?: string;
  description: string;
  fieldName?: string;
  name: string;
  reflects: boolean;
  type?: string;
};
type InterfaceProperty = {
  access: 'public' | 'readonly';
  default?: string;
  description: string;
  name: string;
  type?: string;
};
type InterfaceMethod = {
  description: string;
  name: string;
  parameters: Array<{ name: string; type?: string }>;
  returnType?: string;
};
type InterfaceEvent = { description: string; name: string; type?: string };
type InterfaceSnapshot = {
  attributes?: InterfaceAttribute[];
  cssParts?: InterfaceNamedDescription[];
  dependencies?: string[];
  documentation?: string;
  events?: InterfaceEvent[];
  figmaComponentId?: string;
  figmaDocsId?: string;
  methods?: InterfaceMethod[];
  properties?: InterfaceProperty[];
  since?: string;
  slots?: InterfaceNamedDescription[];
  sourceModulePath?: string;
  status?: string;
  summary?: string;
  tagName?: string;
};

const formatCell = (value: string | undefined): string => {
  if (!value || value.length === 0) {
    return '-';
  }

  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ');
};

const formatMarkdownBlock = (value: string | undefined): string => {
  if (!value || value.trim().length === 0) {
    return '-';
  }

  // Keep line breaks to preserve authored markdown lists/paragraphs.
  return value.trim();
};

const renderAttributeCell = (attribute: InterfaceAttribute | undefined): string => {
  if (!attribute) {
    return '-';
  }

  return `\`${attribute.name}\``;
};

const renderReflectsCell = (attribute: InterfaceAttribute | undefined): string => {
  if (!attribute) {
    return '-';
  }

  return attribute.reflects ? 'yes' : 'no';
};

const renderMarkdownSection = (title: string, content: string | undefined, level = 2): string => {
  if (!content || content.trim().length === 0) {
    return '';
  }

  return `${'#'.repeat(level)} ${title}\n\n${content.trimEnd()}`;
};

const renderBulletList = (items: string[] | undefined): string | undefined => {
  if (!items || items.length === 0) {
    return undefined;
  }

  return items.map((item) => `- ${item}`).join('\n');
};

const getRelatedEntity = (link: MetadataLink, entities: ReadonlyMap<string, CoreEntity>): CoreEntity => {
  const entity = entities.get(link.id);
  if (!entity) throw new Error(`Unresolved related entity "${link.id}" while rendering Markdown.`);
  return entity;
};

const renderRelatedNames = (links: MetadataLink[], entities: ReadonlyMap<string, CoreEntity>): string => {
  const names = new Map(links.map(link => [link.id, getRelatedEntity(link, entities).name]));
  return [...names.values()].map(name => `\`${name}\``).join(', ');
};

const renderEntityRelationships = (
  links: MetadataLinks,
  entities: ReadonlyMap<string, CoreEntity>,
): string => {
  const templates = new Map<string, { name: string; stories: Map<string, string>; wholeTemplate: boolean }>();
  for (const link of links.templates.filter(reference => reference.type === 'usedIn')) {
    const target = getRelatedEntity(link, entities);
    const group = templates.get(link.id) ?? { name: target.name, stories: new Map<string, string>(), wholeTemplate: false };
    if (link.exampleId) {
      group.stories.set(link.exampleId, link.title.slice(`${target.name}: `.length));
    } else {
      group.wholeTemplate = true;
    }
    templates.set(link.id, group);
  }

  const templateSections = [...templates.values()].map(group => {
    const titles = [...group.stories.values()];
    const stories = [...group.stories].map(([id, title]) => (titles.filter(candidate => candidate === title).length > 1 ? `${title} (\`${id}\`)` : title));
    return renderMarkdownSection(group.name, renderBulletList([
      ...stories,
      ...(group.wholeTemplate ? ['Template-wide usage; no specific story identified.'] : []),
    ]), 3);
  });
  return [
    renderMarkdownSection('Used in templates', templateSections.join('\n\n')),
    renderMarkdownSection('Related components', renderRelatedNames(links.components.filter(link => link.type === 'relates'), entities)),
    renderMarkdownSection('Related styles', renderRelatedNames(links.styles.filter(link => link.type === 'relates'), entities)),
  ].filter(Boolean).join('\n\n');
};

const writeTemplateExampleUsage = async (
  refs: LayerRef[],
  links: MetadataLinks,
  entities: ReadonlyMap<string, CoreEntity>,
  outputDir: string,
): Promise<void> => {
  const indexRef = refs.find(ref => ref.path.endsWith('/index.json'));
  if (!indexRef) return;
  const examples = parseExampleIndex(
    await readFile(join(outputDir, indexRef.path), 'utf8'),
    dirname(indexRef.path).replaceAll('\\', '/'),
  );
  const contents = await Promise.all(examples.map(async (example) => {
    const file = join(outputDir, example.path);
    const content = await readFile(file, 'utf8');
    const introduction = (await formatGeneratedMarkdown(`## ${example.title}\n\n${example.description}`)).trimEnd();
    const codeStart = content.indexOf('\n```html\n', introduction.length);
    if (!content.startsWith(introduction) || codeStart === -1) {
      throw new Error(`Invalid template example Markdown for "${example.id}". Regenerate Storybook metadata.`);
    }
    const usedInStory = (references: MetadataLink[]) => references.filter(link => link.type === 'uses' && link.sourceExampleId === example.id);
    // Rebuild the introduction from the index so repeated builds replace, rather than append, usage.
    const markdown = await formatGeneratedMarkdown([
      introduction,
      renderMarkdownSection('Directly used components', renderRelatedNames(usedInStory(links.components), entities), 3),
      renderMarkdownSection('Directly used styles', renderRelatedNames(usedInStory(links.styles), entities), 3),
      content.slice(codeStart + 1).trimEnd(),
    ].filter(Boolean).join('\n\n'));
    await writeFile(file, markdown, 'utf8');
    return markdown.trimEnd();
  }));
  await writeFile(join(outputDir, `${dirname(indexRef.path)}.md`), await formatGeneratedMarkdown(
    contents.join('\n\n---\n\n'),
  ), 'utf8');
};

const renderRulesMarkdown = (
  componentName: string,
  summary: string | undefined,
  rules: EntityRules | undefined,
  relationships: string,
): string => {
  const sections: string[] = [
    renderMarkdownSection('Summary', summary?.trim()),
    renderMarkdownSection('Common Use Cases', renderBulletList(rules?.useCases)),
    renderMarkdownSection(
      'Usage Guidelines',
      rules?.usageGuidelines?.map((guideline) => {
        const content = renderBulletList(guideline.content) ?? '-';
        return `### ${guideline.name}\n\n${content}`;
      }).join('\n\n'),
    ),
    renderMarkdownSection('Accessibility', renderBulletList(rules?.accessibility)),
    renderMarkdownSection(
      'Known Issues',
      rules?.knownIssues?.map((issue) => `- **${issue.browser}**: ${issue.description}`).join('\n'),
    ),
    relationships,
  ].filter((section) => section.length > 0);

  return `# ${componentName}\n\n${sections.join('\n\n')}\n`;
};

const renderInterfaceMarkdown = (
  rawSnapshot: Record<string, unknown>,
  enrichedOverride?: EnrichedOverride,
): string => {
  const snapshot = rawSnapshot as InterfaceSnapshot;

  const tagName = snapshot.tagName ?? 'unknown-component';
  const summary = snapshot.summary ?? '';
  const { documentation } = snapshot;
  const sourceModulePath = snapshot.sourceModulePath?.trim();
  const status = snapshot.status?.trim();
  const since = snapshot.since?.trim();
  const slots = snapshot.slots ?? [];
  const attributes = snapshot.attributes ?? [];
  const properties = snapshot.properties ?? [];
  const methods = snapshot.methods ?? [];
  const cssParts = snapshot.cssParts ?? [];
  const events = snapshot.events ?? [];
  const dependencies = snapshot.dependencies ?? [];

  const classInformationLines: string[] = [
    `- **Tag Name:** \`${tagName}\``,
  ];

  // Build import example from module path
  const importExample = sourceModulePath
    ? `import ${tagName.charAt(0).toUpperCase() + tagName.slice(1).replace(/-./g, (x) => x[1].toUpperCase())} from '@synergy-design-system/components/${sourceModulePath.replace(/\.js$/, '')}.js';`
    : undefined;

  if (importExample) {
    classInformationLines.push(`- **Import Example:** \`${importExample}\``);
  }

  const slotsContent = slots
    .map(slot => `- \`${slot.name.length === 0 ? '(default)' : slot.name}\`: ${formatCell(slot.description)}`)
    .join('\n');

  // Filter properties to only include public ones with descriptions.
  const publicProperties = properties.filter((p) => p.access === 'public' && p.description && p.description.trim().length > 0);

  const attributeByPropertyName = new Map<string, InterfaceAttribute>();
  for (const attribute of attributes) {
    if (!attribute.fieldName) {
      continue;
    }

    if (!attributeByPropertyName.has(attribute.fieldName)) {
      attributeByPropertyName.set(attribute.fieldName, attribute);
    }
  }

  const propertiesContent = publicProperties
    .map(prop => {
      const defaultValue = formatCell(prop.default);
      const formattedDefault = defaultValue === '-' ? 'none' : `\`${defaultValue}\``;
      const mappedAttribute = attributeByPropertyName.get(prop.name);

      return `
### ${prop.name}

attribute: ${renderAttributeCell(mappedAttribute)}
reflects: ${renderReflectsCell(mappedAttribute)}
type: \`${prop.type}\`
default: ${formattedDefault}

${formatMarkdownBlock(prop.description)}
      `.trim();
    })
    .join('\n');

  const publicPropertyNames = new Set(publicProperties.map((p) => p.name));
  const attributeOnlyMembers = attributes.filter(
    (attribute) => !attribute.fieldName || !publicPropertyNames.has(attribute.fieldName),
  );

  const attributesProperties = attributeOnlyMembers.map(attr => {
    const defaultValue = formatCell(attr.default);
    const formattedDefault = defaultValue === '-' ? 'none' : `\`${defaultValue}\``;
    return `
### ${attr.name}

reflects: ${renderReflectsCell(attr)}
type: \`${attr.type}\`
default: ${formattedDefault}

${formatMarkdownBlock(attr.description)}
    `.trim();
  }).join('\n');

  const attributesContent = attributesProperties.length > 0
    ? `These attributes are reflected but not exposed as component properties.\n\n${attributesProperties}`
    : undefined;

  // Filter methods to only include those with descriptions, and format parameters
  const publicMethods = methods.filter((m) => m.description && m.description.trim().length > 0);

  const methodsContent = publicMethods
    .map(method => {
      const parameters = method.parameters.length > 0
        ? method.parameters.map((parameter) => (parameter.type ? `\`${parameter.name}: ${parameter.type}\`` : `\`${parameter.name}\``)).join(', ')
        : '-';
      return `
### ${method.name}()

parameters: ${parameters}
returns: \`${method.returnType ?? 'void'}\`

${method.description}
      `.trim();
    })
    .join('\n');

  const cssPartsContent = cssParts
    .map(part => `- \`${part.name}\`: ${part.description}`)
    .join('\n');

  // Format event types with backticks
  const eventsContent = events
    .map(event => `
### ${event.name}

type: ${event.type ? `\`${event.type}\`` : '-'}

${event.description}
    `.trim())
    .join('\n');

  // Format dependency names with backticks
  const dependenciesContent = dependencies
    .map((dependency) => `- \`${dependency}\``)
    .join('\n');

  const usageLines: string[] = [];
  if (status) {
    usageLines.push(`- **Status:** ${status}`);
  }
  if (since) {
    usageLines.push(`- **Since:** ${since}`);
  }
  const usageContent = usageLines.length > 0 ? usageLines.join('\n') : undefined;

  // Build the documentation section
  const documentationLines: string[] = [];

  if (documentation) {
    documentationLines.push(`[Component Documentation](${documentation})`);
  }

  const figmaDocsUrl = buildFigmaDocsUrl(enrichedOverride?.figmaDocsId);
  if (figmaDocsUrl) {
    documentationLines.push(`[Figma Examples](${figmaDocsUrl})`);
  }

  const figmaComponentUrl = buildFigmaComponentUrl(enrichedOverride?.figmaComponentId);
  if (figmaComponentUrl) {
    documentationLines.push(`[Figma Component](${figmaComponentUrl})`);
  }

  const finalDocumentation = documentationLines
    .map(item => `- ${item}`)
    .join('\n');

  const sections: string[] = [
    renderMarkdownSection('Summary', summary.length > 0 ? summary : '-'),
    renderMarkdownSection('Documentation', finalDocumentation),
    renderMarkdownSection('Class Information', classInformationLines.join('\n')),
    renderMarkdownSection('Usage Information', usageContent),
    renderMarkdownSection('Available Slots', slotsContent),
    renderMarkdownSection('Available Properties', propertiesContent),
    renderMarkdownSection('Attribute-only Members', attributesContent),
    renderMarkdownSection('Available Methods', methodsContent),
    renderMarkdownSection('Available CSS Parts', cssPartsContent),
    renderMarkdownSection('Available Events', eventsContent),
    renderMarkdownSection('Dependencies', dependenciesContent),
  ];

  // Add custom sections if provided through override
  if (enrichedOverride?.customSections) {
    for (const [, section] of Object.entries(enrichedOverride.customSections)) {
      const sectionData = section;
      sections.push(renderMarkdownSection(sectionData.title, sectionData.content));
    }
  }

  const nonEmptySections = sections.filter((section) => section.length > 0);
  return `# ${tagName}\n\n${nonEmptySections.join('\n\n')}\n`;
};

/**
 * Write layer assets to data/layers/{layer}/{kind}/{id}/...
 * Copies source files for each entity and builds layer references.
 */
export async function writeLayerAssets(
  entities: CoreEntity[],
  outputDir: string,
  repoRoot: string,
  ctx: Context,
  links: ReadonlyMap<string, MetadataLinks>,
): Promise<Result<EntityLayers, WriteError>> {
  ctx.logger?.info('Writing layer assets');

  const layersDir = join(outputDir, 'layers');
  const layersByEntity: EntityLayers = {};
  const entitiesById = new Map(entities.map(entity => [entity.id, entity]));

  try {
    await ensureDir(layersDir);
  } catch (cause) {
    return err({
      details: { cause: String(cause) },
      kind: 'write',
      message: 'Failed to prepare layers directory',
      path: layersDir,
    });
  }

  // Process each entity's source files
  for (const entity of entities) {
    const fullLayerRefs: LayerRef[] = [];
    const interfaceLayerRefs: LayerRef[] = [];
    const rulesLayerRefs: LayerRef[] = [];
    let examplesLayerRefs: LayerRef[];
    let relationships = '';
    try {
      examplesLayerRefs = await discoverExampleReferences(outputDir, entity.kind, entity.id);
      if (entity.kind === 'component' || entity.kind === 'template' || entity.kind === 'style') {
        const entityLinks = links.get(entity.id);
        if (!entityLinks) throw new Error(`Missing resolved relationships for "${entity.id}".`);
        if (entity.kind === 'template') {
          await writeTemplateExampleUsage(examplesLayerRefs, entityLinks, entitiesById, outputDir);
        } else {
          relationships = renderEntityRelationships(entityLinks, entitiesById);
        }
      }
    } catch (cause) {
      return err({
        details: { cause: String(cause) },
        kind: 'write',
        message: `Failed to prepare examples and relationships for ${entity.id}`,
        path: join(layersDir, 'examples', entity.kind),
      });
    }

    try {
      // Token artifact entities are grouped by package path under layers/full/tokens.
      const isGroupedTokenEntity = entity.kind === 'token' && entity.package === 'tokens';
      // Style module entities are grouped by package path under layers/full/styles.
      const isGroupedStyleEntity = entity.kind === 'style' && entity.package === 'styles';
      // Font artifact entities are grouped by package path under layers/full/fonts.
      const isGroupedFontsEntity = entity.kind === 'utility' && entity.package === 'fonts';
      // Asset artifact entities are grouped by package path under layers/full/assets.
      const isGroupedAssetEntity = entity.kind === 'asset' && entity.package === 'assets';

      // Create entity's layer directory
      let entityLayerDir: string;
      const encodedEntityId = encodeEntityIdForPath(entity.id);

      if (isGroupedTokenEntity) {
        entityLayerDir = join(layersDir, 'full', 'tokens');
      } else if (isGroupedStyleEntity) {
        entityLayerDir = join(layersDir, 'full', 'styles');
      } else if (isGroupedFontsEntity) {
        entityLayerDir = join(layersDir, 'full', 'fonts');
      } else if (isGroupedAssetEntity) {
        entityLayerDir = join(layersDir, 'full', 'assets');
      } else {
        entityLayerDir = join(layersDir, 'full', entity.kind, encodedEntityId);
      }
      await ensureDir(entityLayerDir);

      // Copy each source file
      for (const sourcePath of entity.sources ?? []) {
        const fullSourcePath = join(repoRoot, sourcePath);
        let destPath: string;
        if (isGroupedTokenEntity) {
          destPath = join(
            entityLayerDir,
            mapTokenLayerPath(sourcePath),
          );
        } else if (isGroupedStyleEntity) {
          destPath = join(
            entityLayerDir,
            mapStyleLayerPath(sourcePath),
          );
        } else if (isGroupedFontsEntity) {
          destPath = join(
            entityLayerDir,
            mapFontsLayerPath(sourcePath),
          );
        } else if (isGroupedAssetEntity) {
          destPath = join(
            entityLayerDir,
            mapAssetsLayerPath(sourcePath),
          );
        } else {
          destPath = join(
            // Group files by package label (components|react|vue|angular|…) so that
            // identically-named files from different packages don't collide,
            // e.g. layers/full/component/component:syn-button/react/button.ts
            entityLayerDir,
            getPackageLabel(sourcePath),
            basename(sourcePath),
          );
        }

        try {
          await mkdir(dirname(destPath), { recursive: true });
          await copyFile(fullSourcePath, destPath);

          const relativeLayerPath = relative(outputDir, destPath);

          fullLayerRefs.push({
            layer: 'full',
            path: relativeLayerPath,
          });

          ctx.logger?.debug(`Copied source: ${sourcePath} -> ${relativeLayerPath}`);
        } catch (copyError) {
          ctx.logger?.warn(
            `Failed to copy source file ${sourcePath}: ${copyError instanceof Error ? copyError.message : String(copyError)}`,
          );
        }
      }

      // Write generated React JSX type snippets (split from syn-jsx-elements.ts)
      for (const snippet of getReactJsxSnippets(entity)) {
        const destPath = join(entityLayerDir, 'react', snippet.fileName);
        try {
          await mkdir(join(entityLayerDir, 'react'), { recursive: true });
          await writeFile(destPath, snippet.text, 'utf8');
          fullLayerRefs.push({
            layer: 'full',
            path: relative(outputDir, destPath),
          });
          ctx.logger?.debug(`Wrote JSX snippet: ${relative(outputDir, destPath)}`);
        } catch (writeError) {
          ctx.logger?.warn(
            `Failed to write JSX snippet ${snippet.fileName}: ${writeError instanceof Error ? writeError.message : String(writeError)}`,
          );
        }
      }

      // Write canonical component interface snapshot JSON.
      const interfaceSnapshot = getComponentInterfaceSnapshot(entity);
      if (interfaceSnapshot) {
        const interfacePath = join(layersDir, 'interface', entity.kind, `${encodedEntityId}.json`);
        const interfaceMarkdownPath = join(layersDir, 'interface', entity.kind, `${encodedEntityId}.md`);
        await ensureDir(dirname(interfacePath));

        // Get enriched override if config is available
        const enrichedOverride = ctx.config ? (getOverride(ctx.config, entity.id, true) ?? undefined) : undefined;

        // Merge Figma references from override into snapshot
        if (enrichedOverride?.figmaComponentId) {
          interfaceSnapshot.figmaComponentId = enrichedOverride.figmaComponentId;
        }
        if (enrichedOverride?.figmaDocsId) {
          interfaceSnapshot.figmaDocsId = enrichedOverride.figmaDocsId;
        }

        const interfaceMarkdown = await formatGeneratedMarkdown(
          renderInterfaceMarkdown(interfaceSnapshot, enrichedOverride),
        );

        await writeJsonAtomic(interfacePath, interfaceSnapshot);
        await writeFile(
          interfaceMarkdownPath,
          interfaceMarkdown,
          'utf8',
        );
        interfaceLayerRefs.push({
          layer: 'interface',
          path: relative(outputDir, interfacePath),
        });
        interfaceLayerRefs.push({
          layer: 'interface',
          path: relative(outputDir, interfaceMarkdownPath),
        });
        ctx.logger?.debug(`Wrote interface snapshot: ${relative(outputDir, interfacePath)}`);
        ctx.logger?.debug(`Wrote interface markdown: ${relative(outputDir, interfaceMarkdownPath)}`);
      }

      const rules = getEntityRules(entity);
      if (rules || relationships) {
        const rulesPath = join(layersDir, 'rules', entity.kind, `${encodedEntityId}.md`);
        const summary = typeof entity.custom?.summary === 'string' ? entity.custom.summary : undefined;

        await ensureDir(dirname(rulesPath));

        const rulesMarkdown = await formatGeneratedMarkdown(
          renderRulesMarkdown(entity.name, summary, rules, relationships),
        );

        await writeFile(rulesPath, rulesMarkdown, 'utf8');
        rulesLayerRefs.push({
          layer: 'rules',
          path: relative(outputDir, rulesPath),
        });
        ctx.logger?.debug(`Wrote rules markdown: ${relative(outputDir, rulesPath)}`);
      }

      if (fullLayerRefs.length > 0 || interfaceLayerRefs.length > 0 || rulesLayerRefs.length > 0 || examplesLayerRefs.length > 0) {
        layersByEntity[entity.id] = {
          ...(fullLayerRefs.length > 0 ? { full: fullLayerRefs } : {}),
          ...(interfaceLayerRefs.length > 0 ? { interface: interfaceLayerRefs } : {}),
          ...(rulesLayerRefs.length > 0 ? { rules: rulesLayerRefs } : {}),
          ...(examplesLayerRefs.length > 0 ? { examples: examplesLayerRefs } : {}),
        };
      }
    } catch (cause) {
      return err({
        details: { cause: String(cause) },
        kind: 'write',
        message: `Failed to process layers for ${entity.id}`,
        path: layersDir,
      });
    }
  }

  ctx.logger?.info(`Processed layers for ${Object.keys(layersByEntity).length} entities`);
  return ok(layersByEntity);
}
