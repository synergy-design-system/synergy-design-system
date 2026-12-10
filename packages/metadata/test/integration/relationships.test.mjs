import assert from 'node:assert/strict';
import {
  mkdir, mkdtemp, readFile, rm, writeFile,
} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { loadConfig } from '../../dist/config/loader.js';
import {
  ComponentRulesSchema, StyleRulesSchema, TemplateRulesSchema,
} from '../../dist/config/types.js';
import { writeStorybookArtifacts } from '../../dist/internal/collectors/storybook/write.js';
import { createTemplateEntities } from '../../dist/internal/collectors/templates.js';
import { enrichEntitiesWithConfig } from '../../dist/internal/pipeline/enrich-config.js';
import { linkEntities } from '../../dist/internal/pipeline/link-entities.js';
import { writeCoreEntities } from '../../dist/internal/writers/write-core.js';
import { writeLayerAssets } from '../../dist/internal/writers/write-layers.js';
import {
  createMetadataStore, getDataForComponent, getDataForStyle, getDataForTemplate, readLinksForEntity,
} from '../../dist/public/index.js';

const side = 'templates-app-shell--side-navigation';
const top = 'templates-app-shell--top-navigation';
const componentId = 'component:syn-fixture';
const styleDefault = 'styles-syn-link--default';

const createFixture = async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'metadata-relationships-'));
  const config = {
    artifacts: {}, clustering: new Map(), overrides: new Map(),
    rules: new Map([
      [componentId, ComponentRulesSchema.parse({
        component: 'syn-fixture',
        related: {
          styles: [{ id: 'style:syn-link', exampleId: styleDefault }],
          templates: ['App Shell', { id: 'template:app-shell', exampleId: side }],
        },
      })],
      ['template:app-shell', TemplateRulesSchema.parse({
        template: 'app-shell',
        examples: {
          [side]: { related: { components: ['syn-fixture'], styles: ['syn-link'] } },
          [top]: { related: { components: ['syn-other'] } },
        },
      })],
    ]),
  };
  const ctx = { config };
  const sideContent = '## Side Navigation\n\nSide description\n\n```html\n<syn-fixture></syn-fixture>\n```\n';
  const topContent = '## Top Navigation\n\nTop description\n\n```html\n<syn-other></syn-other>\n```\n';
  await writeStorybookArtifacts([{
    content: `${sideContent.trimEnd()}\n\n---\n\n${topContent}`,
    entityId: 'template:app-shell',
    examples: [
      { content: sideContent, description: 'Side description', id: side, title: 'Side Navigation' },
      { content: topContent, description: 'Top description', id: top, title: 'Top Navigation' },
    ],
    item: 'app-shell',
    kind: 'template',
    stories: [],
  }, {
    content: 'combined component examples',
    entityId: componentId,
    examples: [{ content: 'component markup', description: '', id: 'components-syn-fixture--default', title: 'Default' }],
    item: 'syn-fixture',
    kind: 'component',
    stories: [],
  }, {
    content: 'combined style examples',
    entityId: 'style:syn-link',
    examples: [{ content: 'styled anchor', description: '', id: styleDefault, title: 'Default' }],
    item: 'syn-link',
    kind: 'style',
    stories: [],
  }], root, '.', ['template', 'component', 'style']);
  const components = ['syn-fixture', 'syn-other'].map(name => ({
    custom: {},
    id: `component:${name}`,
    kind: 'component',
    layers: {},
    name,
    package: 'components',
    relations: [{ id: 'component:syn-icon', type: 'dependsOn' }],
    since: '1.0.0',
    sources: [],
    status: 'stable',
    tags: [],
  }));
  const style = {
    ...components[0],
    id: 'style:syn-link',
    kind: 'style',
    name: 'syn-link',
    package: 'styles',
    relations: [],
  };
  const entities = enrichEntitiesWithConfig([...components, style, ...await createTemplateEntities(root)], ctx);
  return { ctx, entities, root };
};

describe('metadata relationships', () => {
  it('links either direction, deduplicates inverse declarations and keeps example scope', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const linked = await linkEntities(entities, root, ctx);
      const component = linked.entities.find(entity => entity.id === componentId);
      assert.deepEqual(component.relations.filter(relation => relation.id.startsWith('template:')), [
        { exampleId: side, id: 'template:app-shell', type: 'usedIn' },
        { id: 'template:app-shell', type: 'usedIn' },
      ]);
      assert.ok(component.relations.some(relation => relation.type === 'dependsOn'));
      const template = linked.entities.find(entity => entity.kind === 'template');
      assert.ok(template.custom.rules.examples[side]);
      assert.ok(template.relations.some(relation => relation.id === componentId && relation.sourceExampleId === side));
      assert.deepEqual(template.relations.filter(relation => relation.id === componentId), [
        { id: componentId, sourceExampleId: side, type: 'uses' },
        { id: componentId, type: 'uses' },
      ]);
      assert.ok(template.relations.every(relation => relation.type === 'uses'));
      assert.equal(linked.links.get(componentId).templates[0].type, 'usedIn');
      assert.equal(linked.links.get(componentId).templates[1].type, 'usedIn');
      assert.equal(linked.links.get(componentId).templates[1].exampleId, side);
      assert.match(linked.links.get(componentId).templates[1].url, new RegExp(`/story/${side}$`));
      assert.equal(linked.links.get(componentId).styles[0].exampleId, styleDefault);
      const styleLinks = linked.links.get('style:syn-link');
      assert.deepEqual(styleLinks.templates.map(link => link.exampleId), [side]);
      assert.equal(styleLinks.templates[0].type, 'usedIn');
      assert.equal(styleLinks.components[0].sourceExampleId, styleDefault);
      const repeated = await linkEntities(linked.entities, root, ctx);
      assert.deepEqual(repeated.entities, linked.entities);
      const shuffled = await linkEntities([...entities].reverse(), root, ctx);
      assert.deepEqual(shuffled.links.get(componentId), linked.links.get(componentId));
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('infers template composition from component and style rules without template declarations', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const config = {
        ...ctx.config,
        rules: new Map([
          [componentId, ComponentRulesSchema.parse({
            component: 'syn-fixture',
            related: { templates: ['App Shell', { id: 'template:app-shell', exampleId: side }] },
          })],
          ['style:syn-link', StyleRulesSchema.parse({
            related: { templates: [{ id: 'template:app-shell', exampleId: side }] },
            style: 'syn-link',
          })],
        ]),
      };
      const linked = await linkEntities(entities, root, { config });
      assert.equal(linked.links.get(componentId).templates[0].id, 'template:app-shell');
      assert.ok(linked.links.get(componentId).templates.every(link => link.type === 'usedIn'));
      const template = linked.entities.find(entity => entity.kind === 'template');
      assert.deepEqual(template.relations, [
        { id: componentId, sourceExampleId: side, type: 'uses' },
        { id: componentId, type: 'uses' },
        { id: 'style:syn-link', sourceExampleId: side, type: 'uses' },
      ]);
      assert.equal(template.relations.some(relation => relation.sourceExampleId === top), false);
      assert.equal(linked.links.get('style:syn-link').templates[0].type, 'usedIn');
      assert.equal(linked.links.get('style:syn-link').templates[0].exampleId, side);
      assert.deepEqual(linked.links.get('template:app-shell').styles.map(link => link.sourceExampleId), [side]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('preserves all available relationships when Storybook validation is optional', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const warnings = [];
      const strict = await linkEntities(entities, root, ctx);
      const optional = await linkEntities(entities, root, {
        ...ctx,
        logger: { warn: (...args) => warnings.push(args) },
      }, { strictStorybook: false });
      assert.deepEqual(optional, strict);
      assert.deepEqual(warnings, []);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('omits unavailable target and source examples without broadening valid relationships', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const baseline = await linkEntities(entities, root, ctx);
      const componentRules = ctx.config.rules.get(componentId);
      ctx.config.rules.set(componentId, {
        ...componentRules,
        related: {
          ...componentRules.related,
          templates: [...componentRules.related.templates, { id: 'template:app-shell', exampleId: 'renamed-target' }],
        },
      });
      const templateRules = ctx.config.rules.get('template:app-shell');
      ctx.config.rules.set('template:app-shell', {
        ...templateRules,
        examples: { ...templateRules.examples, 'renamed-source': { related: { components: ['syn-other'] } } },
      });
      const warnings = [];
      const optional = await linkEntities(entities, root, {
        ...ctx,
        logger: { warn: (...args) => warnings.push(args) },
      }, { strictStorybook: false });
      assert.deepEqual(optional.links, baseline.links);
      assert.equal(warnings.length, 1);
      assert.match(warnings[0][0], /Omitted unavailable Storybook relationships/);
      assert.ok(warnings[0][1].issues.some(issue => issue.includes('renamed-target')));
      assert.ok(warnings[0][1].issues.some(issue => issue.includes('renamed-source')));
      await assert.rejects(linkEntities(entities, root, ctx), /Unknown example "renamed-target"/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('keeps core links when template entities and example data are absent', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const coreEntities = entities.filter(entity => entity.kind !== 'template');
      const rules = ctx.config.rules.get(componentId);
      ctx.config.rules.set(componentId, { ...rules, related: { ...rules.related, components: ['syn-other'] } });
      const warnings = [];
      const linked = await linkEntities(coreEntities, path.join(root, 'empty'), {
        ...ctx,
        logger: { warn: (...args) => warnings.push(args) },
      }, { strictStorybook: false });
      const links = linked.links.get(componentId);
      assert.deepEqual(links.components.map(link => link.id), ['component:syn-other']);
      assert.deepEqual(links.styles, []);
      assert.deepEqual(links.templates, []);
      assert.equal(warnings.length, 1);
      assert.ok(warnings[0][1].issues.some(issue => issue.includes('template:app-shell')));
      assert.ok(linked.entities.every(entity => entity.relations.every(relation => !relation.id.startsWith('template:'))));
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('still rejects unknown core targets and rule owners when Storybook validation is optional', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      for (const [id, rules, error] of [
        [componentId, { component: 'syn-fixture', related: { components: ['missing'] } }, /Unknown related component/],
        [componentId, { component: 'syn-fixture', related: { styles: ['missing'] } }, /Unknown related style/],
        ['template:missing', { template: 'missing', related: { components: ['missing'] } }, /Unknown related component/],
        ['template:app-shell', { template: 'app-shell', examples: { renamed: { related: { styles: ['missing'] } } } }, /Unknown related style/],
        ['component:syn-missing', { component: 'syn-missing' }, /Rules reference missing entity/],
      ]) {
        await assert.rejects(linkEntities(entities, root, {
          config: { ...ctx.config, rules: new Map([[id, rules]]) },
        }, { strictStorybook: false }), error);
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('rejects unresolved entity targets and renamed target/source examples', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const cases = [
        [{ component: 'syn-fixture', related: { templates: ['missing'] } }, /Unknown related template/],
        [{ component: 'syn-fixture', related: { styles: ['missing'] } }, /Unknown related style/],
        [{ component: 'syn-fixture', related: { templates: [{ id: 'template:app-shell', exampleId: 'renamed' }] } }, /Unknown example "renamed"/],
      ];
      for (const [rules, error] of cases) {
        const config = { ...ctx.config, rules: new Map([[componentId, rules]]) };
        await assert.rejects(linkEntities(entities, root, { config }), error);
      }
      const config = {
        ...ctx.config,
        rules: new Map([['template:app-shell', {
          template: 'app-shell',
          examples: { renamed: { related: { components: ['syn-fixture'] } } },
        }]]),
      };
      await assert.rejects(linkEntities(entities, root, { config }), /Unknown example "renamed"/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('enriches style guidance and writes grouped, URL-free template usage', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      ctx.config.rules.set('style:syn-link', StyleRulesSchema.parse({
        related: { templates: [{ id: 'template:app-shell', exampleId: side }] },
        style: 'syn-link',
        usageGuidelines: [{
          content: ['Apply the utility to anchors.'],
          id: 'anchors',
          name: 'Anchors',
        }],
      }));
      const enriched = enrichEntitiesWithConfig(entities, ctx);
      assert.equal(enriched.find(entity => entity.id === 'style:syn-link').custom.rules.style, 'syn-link');
      const linked = await linkEntities(enriched, root, ctx);
      const layers = await writeLayerAssets(linked.entities, root, root, ctx, linked.links);
      assert.equal(layers.ok, true);
      const markdown = await readFile(path.join(root, layers.value['style:syn-link'].rules[0].path), 'utf8');
      assert.match(markdown, /Apply the utility to anchors/);
      assert.match(markdown, /## Used in templates\n\n### App Shell\n\n- Side Navigation/);
      assert.doesNotMatch(markdown, /https?:\/\//);
      assert.doesNotMatch(markdown, /Related (Components|Templates|Styles)/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('keeps optional relationship payloads separate from headed Markdown content', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const linked = await linkEntities(entities, root, ctx);
      const layers = await writeLayerAssets(linked.entities, root, root, ctx, linked.links);
      assert.equal(layers.ok, true);
      assert.ok(layers.value['style:syn-link'].rules);
      const component = linked.entities.find(entity => entity.id === componentId);
      const interfacePath = 'layers/interface/component/component__syn-fixture.md';
      const fullPath = 'layers/full/component/component__syn-fixture/components/fixture.ts';
      for (const [file, content] of [[interfacePath, '# Fixture API'], [fullPath, 'export const fixture = true;']]) {
        await mkdir(path.dirname(path.join(root, file)), { recursive: true });
        await writeFile(path.join(root, file), content);
      }
      const ready = linked.entities.map(entity => ({
        ...entity,
        layers: {
          ...layers.value[entity.id],
          ...(entity.id === componentId ? {
            full: [{ layer: 'full', path: fullPath }],
            interface: [{ layer: 'interface', path: interfacePath }],
          } : {}),
        },
      }));
      assert.equal((await writeCoreEntities(ready, root, ctx)).ok, true);
      await writeFile(path.join(root, 'index.json'), JSON.stringify({
        builtAt: '2026-01-01',
        entities: ready.map(entity => ({
          corePath: `data/core/${entity.kind}/${entity.id.replace(':', '__')}.json`,
          id: entity.id,
          kind: entity.kind,
          name: entity.name,
          search: [],
        })),
        version: '1.0.0',
      }));
      const options = { dataDir: root };
      for (const layer of ['interface', 'examples', 'rules', 'full']) {
        const original = await getDataForComponent('syn-fixture', { layer }, options);
        const disabled = await getDataForComponent('syn-fixture', { layer, includeLinks: false }, options);
        const enabled = await getDataForComponent('syn-fixture', { layer, includeLinks: true }, options);
        assert.deepEqual(disabled, original);
        assert.equal('links' in original.data, false);
        const { links, ...withoutLinks } = enabled.data;
        assert.deepEqual(withoutLinks, original.data);
        assert.deepEqual(links, linked.links.get(component.id));
      }
      for (const layer of ['examples', 'rules']) {
        const original = await getDataForTemplate('app-shell', { layer }, options);
        const enabled = await getDataForTemplate('app-shell', { layer, includeLinks: true }, options);
        const { links, ...withoutLinks } = enabled.data;
        assert.deepEqual(withoutLinks, original.data);
        assert.equal(links.components.length, 3);
      }
      const markdown = await readFile(path.join(root, 'layers/rules/template/template__app-shell.md'), 'utf8');
      assert.doesNotMatch(markdown, /Related (Components|Templates|Styles)/);
      assert.doesNotMatch(markdown, /https:\/\/synergy-design-system.github.io/);
      const componentMarkdown = await readFile(path.join(root, 'layers/rules/component/component__syn-fixture.md'), 'utf8');
      assert.match(componentMarkdown, /## Used in templates\n\n### App Shell\n\n- Side Navigation/);
      assert.match(componentMarkdown, /Template-wide usage; no specific story identified/);
      assert.match(componentMarkdown, /## Related styles\n\n`syn-link`/);
      assert.doesNotMatch(componentMarkdown, /https?:\/\//);
      const store = createMetadataStore(options);
      const template = await store.getEntity('template:app-shell');
      const scoped = await readLinksForEntity(store, template, side);
      assert.ok(scoped.components.every(link => link.id === componentId));
      assert.ok(scoped.components.every(link => link.type === 'uses'));
      assert.deepEqual(scoped.styles.map(link => link.id), ['style:syn-link']);
      assert.equal(scoped.styles[0].type, 'uses');
      assert.equal((await readLinksForEntity(store, template, top)).styles.length, 0);
      const styleOriginal = await getDataForStyle('syn-link', {}, options);
      const styleWithLinks = await getDataForStyle('syn-link', { includeLinks: true }, options);
      const { links: styleLinks, ...styleWithoutLinks } = styleWithLinks.data;
      assert.deepEqual(styleWithoutLinks, styleOriginal.data);
      assert.equal(styleLinks.templates[0].exampleId, side);
      assert.equal(styleLinks.templates[0].type, 'usedIn');
      await assert.rejects(readLinksForEntity(store, template, 'renamed'), /Unknown source example/);
      await assert.rejects(readLinksForEntity(store, template, ''), /Unknown source example/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('renders direct usage under exact template story headings without transitive or whole-template claims', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const linked = await linkEntities(entities, root, ctx);
      const layers = await writeLayerAssets(linked.entities, root, root, ctx, linked.links);
      assert.equal(layers.ok, true);
      const directory = path.join(root, 'layers/examples/template/template__app-shell');
      const sideMarkdown = await readFile(path.join(directory, `${side}.md`), 'utf8');
      const topMarkdown = await readFile(path.join(directory, `${top}.md`), 'utf8');
      assert.match(sideMarkdown, /^## Side Navigation\n\nSide description\n\n### Directly used components\n\n`syn-fixture`\n\n### Directly used styles\n\n`syn-link`\n\n```html\n<syn-fixture><\/syn-fixture>\n```/);
      assert.match(topMarkdown, /^## Top Navigation\n\nTop description\n\n### Directly used components\n\n`syn-other`\n\n```html\n<syn-other><\/syn-other>\n```/);
      assert.doesNotMatch(topMarkdown, /Directly used styles|syn-fixture|syn-link/);
      assert.doesNotMatch(sideMarkdown, /syn-other|syn-icon|https?:\/\//);
      const aggregate = await readFile(`${directory}.md`, 'utf8');
      assert.equal(aggregate, `${sideMarkdown.trimEnd()}\n\n---\n\n${topMarkdown}`);
      const otherRules = await readFile(path.join(root, layers.value['component:syn-other'].rules[0].path), 'utf8');
      assert.match(otherRules, /## Used in templates\n\n### App Shell\n\n- Top Navigation/);
      assert.doesNotMatch(otherRules, /Side Navigation|Related components|Related styles/);
      const componentExample = await readFile(path.join(root, 'layers/examples/component/component__syn-fixture/components-syn-fixture--default.md'), 'utf8');
      assert.equal(componentExample, 'component markup\n');
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('replaces generated usage on repeated builds, omits empty headings and surfaces invalid example markup', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const linked = await linkEntities(entities, root, ctx);
      const directory = path.join(root, 'layers/examples/template/template__app-shell');
      const file = path.join(directory, `${side}.md`);
      assert.equal((await writeLayerAssets(linked.entities, root, root, ctx, linked.links)).ok, true);
      const original = await readFile(file, 'utf8');
      const aggregate = await readFile(`${directory}.md`, 'utf8');
      const templateLinks = linked.links.get('template:app-shell');
      templateLinks.components.push(templateLinks.components.find(link => link.sourceExampleId === side));
      assert.equal((await writeLayerAssets(linked.entities, root, root, ctx, linked.links)).ok, true);
      assert.equal(await readFile(file, 'utf8'), original);
      assert.equal(await readFile(`${directory}.md`, 'utf8'), aggregate);
      templateLinks.components = templateLinks.components.filter(link => link.sourceExampleId !== side);
      templateLinks.styles = [];
      assert.equal((await writeLayerAssets(linked.entities, root, root, ctx, linked.links)).ok, true);
      assert.equal(await readFile(file, 'utf8'), '## Side Navigation\n\nSide description\n\n```html\n<syn-fixture></syn-fixture>\n```\n');
      assert.doesNotMatch(await readFile(`${directory}.md`, 'utf8'), /Directly used styles/);
      await writeFile(file, '## Side Navigation\n\nSide description\n\nmissing example code\n');
      const invalid = await writeLayerAssets(linked.entities, root, root, ctx, linked.links);
      assert.equal(invalid.ok, false);
      assert.match(invalid.error.details.cause, /Invalid template example Markdown/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it('distinguishes different template stories with identical titles in component usage', async () => {
    const { ctx, entities, root } = await createFixture();
    try {
      const directory = path.join(root, 'layers/examples/template/template__app-shell');
      const indexFile = path.join(directory, 'index.json');
      const index = JSON.parse(await readFile(indexFile, 'utf8'));
      for (const example of index) {
        const file = path.join(root, example.path);
        await writeFile(file, (await readFile(file, 'utf8')).replace(`## ${example.title}`, '## Tablet'));
        example.title = 'Tablet';
      }
      await writeFile(indexFile, JSON.stringify(index));
      ctx.config.rules.get(componentId).related.templates.push({ id: 'template:app-shell', exampleId: top });
      const linked = await linkEntities(entities, root, ctx);
      const layers = await writeLayerAssets(linked.entities, root, root, ctx, linked.links);
      assert.equal(layers.ok, true);
      const markdown = await readFile(path.join(root, layers.value[componentId].rules[0].path), 'utf8');
      assert.ok(markdown.includes(`- Tablet (\`${side}\`)`));
      assert.ok(markdown.includes(`- Tablet (\`${top}\`)`));
      assert.doesNotMatch(markdown, /https?:\/\//);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe('entity rules configuration', () => {
  it('loads template and style rules and surfaces schema and identity errors', async () => {
    const root = await mkdtemp(path.join(os.tmpdir(), 'metadata-template-rules-'));
    try {
      const configDir = path.join(root, 'valid');
      await mkdir(path.join(configDir, 'rules'), { recursive: true });
      await writeFile(path.join(configDir, 'rules/template__app-shell.js'), 'export default { template: "app-shell", related: { components: ["syn-fixture"] } };');
      await writeFile(path.join(configDir, 'rules/style__syn-link.js'), 'export default { style: "syn-link", related: { templates: [{ id: "template:app-shell", exampleId: "exact-story-id" }] } };');
      const config = await loadConfig(configDir);
      assert.equal(config.rules.get('template:app-shell').template, 'app-shell');
      assert.equal(config.rules.get('style:syn-link').style, 'syn-link');
      for (const [name, file, content, pattern] of [
        ['identity', 'template__app-shell.js', 'export default { template: "wrong" };', /declares/],
        ['schema', 'template__app-shell.js', 'export default { template: "app-shell", related: { components: [{ id: "" }] } };', /Too small/],
        ['style-identity', 'style__syn-link.js', 'export default { style: "wrong" };', /declares/],
        ['style-schema', 'style__syn-link.js', 'export default { style: "syn-link", related: { templates: [{ id: "" }] } };', /Too small/],
      ]) {
        const directory = path.join(root, name);
        await mkdir(path.join(directory, 'rules'), { recursive: true });
        await writeFile(path.join(directory, 'rules', file), content);
        await assert.rejects(loadConfig(directory), pattern);
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe('form validation composition', () => {
  it('links required-capable controls to actionable validation rules without embedding them', async () => {
    for (const component of [
      'syn-checkbox', 'syn-combobox', 'syn-file', 'syn-input',
      'syn-radio-group', 'syn-select', 'syn-switch', 'syn-textarea',
    ]) {
      const response = await getDataForComponent(component, { includeLinks: true, layer: 'rules' });
      assert.equal(response.errors, undefined);
      assert.ok(response.data.links.components.some(link => link.id === 'component:syn-validate' && link.type === 'relates'), component);
      assert.match(response.data.rules[0].content, /## Related components\n\n[^\n]*`syn-validate`/);
      assert.doesNotMatch(response.data.rules[0].content, /### Required Field Composition/);
    }
    const validation = await getDataForComponent('syn-validate', { layer: 'rules' });
    assert.equal(validation.errors, undefined);
    const rules = validation.data.rules[0].content;
    assert.match(rules, /### Required Field Composition/);
    assert.match(rules, /keep required on the form control/);
    assert.match(rules, /variant="inline" or variant="tooltip"/);
    assert.match(rules, /validates only its first slotted element/);
    assert.match(rules, /default variant="native"/);
  });
});

describe('navigation composition guidance', () => {
  it('exposes shared template-first shell guidance with resolvable AppShell examples', async () => {
    const sections = [];
    for (const component of ['syn-header', 'syn-side-nav', 'syn-prio-nav', 'syn-nav-item']) {
      const response = await getDataForComponent(component, { includeLinks: true, layer: 'rules' });
      assert.equal(response.errors, undefined, component);
      const content = response.data.rules.map(entry => entry.content).join('\n');
      const section = content.match(/### Creating Application Shells\n([\s\S]*?)(?=\n### |\n## |$)/)?.[1];
      assert.ok(section, component);
      assert.match(section, /consult the AppShell templates before assembling individual components/);
      assert.match(section, /template-list, template-list-examples and template-info/);
      assert.match(section, /returned template name and example ID/);
      assert.match(section, /wrapper structure, layout CSS, header\/navigation slot placements and connector handling/);
      assert.match(section, /connectSideNavigation/);
      assert.match(section, /application-owned routing/);
      assert.ok(response.data.links.templates.some(link => link.id === 'template:appshell' && link.exampleId), component);
      sections.push(section);
    }
    assert.equal(new Set(sections).size, 1);
  });

  it('exposes parent-link precedence, an Overview alternative and supported indentation', async () => {
    const item = await getDataForComponent('syn-nav-item', { layer: 'rules' });
    const navigation = await getDataForComponent('syn-side-nav', { layer: 'rules' });
    assert.equal(item.errors, undefined);
    assert.equal(navigation.errors, undefined);
    const itemRules = item.data.rules[0].content;
    assert.match(itemRules, /Do not combine href with a populated children slot/);
    assert.match(itemRules, /accordion behavior and ignores href/);
    assert.match(itemRules, /child syn-nav-item labelled Overview/);
    assert.match(itemRules, /application must provide that route/);
    assert.match(itemRules, /slot="children"/);
    assert.match(itemRules, /automatic --indentation values, capped at 2/);
    assert.match(itemRules, /--indentation-stepping/);
    assert.match(itemRules, /there is no indented attribute/);
    const navigationRules = navigation.data.rules[0].content;
    assert.match(navigationRules, /parent syn-nav-item, not a children slot or href on syn-side-nav/);
    assert.match(navigationRules, /expandable section without href/);
    assert.match(navigationRules, /Overview child item/);
    assert.match(navigationRules, /rather than flattening the menu or inventing spacing/);
  });
});

describe('documented template composition', () => {
  it('exposes starter integration constraints without inventing direct-use dependencies', async () => {
    const guidance = {
      breadcrumb: /container-type: inline-size wrapper/,
      dialog: /does not persist changes to a server/,
      footer: /not a syn-footer custom element/,
      forms: /syn-checkbox-group does not provide a required attribute/,
      localization: /Listing a locale in a menu does not load its translations/,
      table: /Do not wrap them in syn-button-group/,
      'tag-group': /does not filter a result set automatically/,
      tooltip: /only handles pointer hover/,
    };
    for (const [name, expected] of Object.entries(guidance)) {
      const response = await getDataForTemplate(name, { layer: 'rules' });
      assert.equal(response.errors, undefined, name);
      const content = response.data.rules.map(entry => entry.content).join('\n');
      assert.match(content, expected, name);
      assert.match(content, /## Accessibility/, name);
    }
  });

  it('exposes initial HTML startup guidance for the loading-screen template', async () => {
    const response = await getDataForTemplate('loading-screen', { layer: 'rules' });
    assert.equal(response.errors, undefined);
    const rules = response.data.rules.map(entry => entry.content).join('\n');
    assert.match(rules, /### Initial HTML Startup Screen/);
    assert.match(rules, /starting HTML document.*before the framework application boots/);
    assert.match(rules, /Do not require framework rendering, JavaScript bundle execution or Synergy custom-element registration/);
    assert.match(rules, /framework component may be too late/);
    assert.match(rules, /application must perform this handoff/);
    assert.match(rules, /later data fetching or route transitions/);
  });

  it('scopes form fields and script-created upload controls to their actual examples', async () => {
    const store = createMetadataStore();
    const template = await store.getEntity('template:forms');
    const contact = await readLinksForEntity(store, template, 'templates-forms--contact-form');
    const upload = await readLinksForEntity(store, template, 'templates-forms--multiple-files-upload-form');
    assert.deepEqual(contact.components.map(link => link.id).sort(), [
      'component:syn-button',
      'component:syn-checkbox',
      'component:syn-checkbox-group',
      'component:syn-combobox',
      'component:syn-fieldset',
      'component:syn-input',
      'component:syn-option',
      'component:syn-select',
      'component:syn-textarea',
    ]);
    assert.deepEqual(upload.components.map(link => link.id).sort(), [
      'component:syn-button',
      'component:syn-divider',
      'component:syn-file',
      'component:syn-icon-button',
      'component:syn-spinner',
    ]);
    assert.ok([...contact.components, ...upload.components].every(link => link.type === 'uses' && link.sourceExampleId));
    const validation = await store.getEntity('component:syn-validate');
    assert.deepEqual(validation.relations.filter(relation => relation.type === 'usedIn'), [
      { exampleId: 'templates-dialog--form-dialogs', id: 'template:dialog', type: 'usedIn' },
    ]);
  });

  it('keeps table buttons singular and separates CSS-only footer composition', async () => {
    const store = createMetadataStore();
    const table = await store.getEntity('template:table');
    const links = await readLinksForEntity(store, table, 'templates-table--table-shadow-left-column');
    assert.deepEqual(links.components.map(link => link.id).sort(), ['component:syn-button', 'component:syn-icon']);
    assert.deepEqual(links.styles.map(link => link.id).sort(), ['style:syn-table', 'style:syn-table-cell']);
    const footer = await store.getEntity('template:footer');
    const footerLinks = await readLinksForEntity(store, footer, 'templates-footer--footer');
    assert.deepEqual(footerLinks.components, []);
    assert.deepEqual(footerLinks.styles.map(link => link.id).sort(), ['style:syn-link', 'style:syn-link-list']);
  });

  it('maps dialog alerts created by scripts without inventing loading-screen dependencies', async () => {
    const store = createMetadataStore();
    const alert = await store.getEntity('component:syn-alert');
    assert.deepEqual(alert.relations.filter(relation => relation.type === 'usedIn').map(relation => relation.exampleId), [
      'templates-dialog--confirmation-dialogs',
      'templates-dialog--form-dialogs',
      'templates-dialog--responsive-dialog',
    ]);
    const loadingScreen = await store.getEntity('template:loading-screen');
    const links = await readLinksForEntity(store, loadingScreen, 'templates-loading-screen--loading-screen-light-theme');
    assert.deepEqual(links, { components: [], styles: [], templates: [] });
  });
});
