import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, cp, mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createMetadataStore, listExamples } from '@synergy-design-system/metadata';
import { ComponentRulesSchema, StyleRulesSchema } from '../../metadata/dist/config/types.js';
import { linkEntities } from '../../metadata/dist/internal/pipeline/link-entities.js';
import { writeCoreEntities } from '../../metadata/dist/internal/writers/write-core.js';

const execute = promisify(execFile);
const packageDir = fileURLToPath(new URL('../', import.meta.url));
const metadataDir = path.resolve(packageDir, '../metadata/data');
const store = createMetadataStore({ dataDir: metadataDir });

describe('HTML style discovery', () => {
  for (const base of ['', '/knowledge']) {
    it(`links styles with exact story scope under ${base || '/'}`, async () => {
      const root = await mkdtemp(path.join(os.tmpdir(), 'synergy-style-links-'));
      try {
        const dataDir = path.join(root, 'data');
        const outputDir = path.join(root, 'site');
        await cp(metadataDir, dataDir, { recursive: true });
        const styleExamples = await listExamples('style', 'syn-link', { dataDir });
        assert.ok(styleExamples.data?.length);
        const ctx = { config: { rules: new Map([
          ['style:syn-link', StyleRulesSchema.parse({
            related: { components: ['syn-badge'] },
            style: 'syn-link',
          })],
          ['component:syn-badge', ComponentRulesSchema.parse({
            component: 'syn-badge',
            related: { styles: [{ id: 'style:syn-link', exampleId: styleExamples.data[0].id }] },
          })],
        ]) } };
        const linked = await linkEntities(await store.findEntities({}), dataDir, ctx);
        assert.equal((await writeCoreEntities(linked.entities, dataDir, ctx)).ok, true);
        await execute('pnpm', ['run', 'build', '--outDir', outputDir], {
          cwd: packageDir,
          env: {
            ...process.env,
            STATIC_DOCS_BASE: base || '/',
            SYNERGY_METADATA_DATA_DIR: dataDir,
          },
          maxBuffer: 4 * 1024 * 1024,
        });

        const badge = await readFile(path.join(outputDir, 'component/syn-badge/index.html'), 'utf8');
        const related = badge.match(/<h2[^>]*>Related components and links<\/h2>([\s\S]*?)<\/section>/);
        assert.ok(related, 'A style-only relationship must keep the section visible.');
        assert.equal([...related[1].matchAll(new RegExp(`href="${base}/style/syn-link"`, 'g'))].length, 1);
        const drawer = await readFile(path.join(outputDir, 'component/syn-drawer/index.html'), 'utf8');
        assert.doesNotMatch(drawer, /<h2[^>]*>Related components and links<\/h2>/);

        for (const template of await store.findEntities({ kind: 'template' })) {
          const examples = await listExamples('template', template.id, { dataDir: metadataDir });
          const html = await readFile(path.join(outputDir, 'template', template.id.slice(9), 'index.html'), 'utf8');
          const templateAI = await readFile(path.join(outputDir, 'template', template.id.slice(9), 'ai.md'), 'utf8');
          assert.match(templateAI, /^## Examples$/m);
          const templateRules = template.layers?.rules ?? [];
          if (templateRules.length > 0) {
            assert.match(templateAI, /^## Rules$/m);
            assert.ok(templateAI.indexOf('## Rules') < templateAI.indexOf('## Examples'));
            for (const ref of templateRules) {
              const content = await readFile(path.join(metadataDir, ref.path), 'utf8');
              assert.ok(templateAI.includes(content.trimEnd()), template.id);
            }
          } else {
            assert.doesNotMatch(templateAI, /^## Rules$/m, template.id);
          }
          const samples = [...html.matchAll(/<syn-details\b[^>]*summary="[^"]*"[^>]*>[\s\S]*?<\/syn-details>/g)].map(match => match[0]);
          assert.equal(samples.length, examples.data.length, template.id);
          for (const [i, example] of examples.data.entries()) {
            const sample = samples[i];
            assert.ok(sample.includes(example.path), 'Source paths must identify individual stories, including duplicate titles.');
            const expected = [...new Set(template.relations
              .filter(relation => relation.type === 'uses' && relation.sourceExampleId === example.id && relation.id.startsWith('style:'))
              .map(relation => `${base}/style/${relation.id.slice(6)}`))].sort();
            const actual = [...sample.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1]);
            assert.deepEqual(actual.sort(), expected, example.id);
            assert.equal(/<h3[^>]*>Directly used styles<\/h3>/.test(sample), expected.length > 0);
            for (const href of actual) {
              await access(path.join(outputDir, href.slice(base.length + 1), 'index.html'));
            }
          }
        }
        const rules = await readFile(path.join(metadataDir, 'layers/rules/component/component__syn-input.md'), 'utf8');
        const ai = await readFile(path.join(outputDir, 'component/syn-input/ai.md'), 'utf8');
        assert.ok(ai.includes(rules.trimEnd()), 'HTML links must not modify the AI rules Markdown.');
        const inputHTML = await readFile(path.join(outputDir, 'component/syn-input/index.html'), 'utf8');
        const inputRelated = inputHTML.match(/<h2[^>]*>Related components and links<\/h2>([\s\S]*?)<\/section>/);
        assert.ok(inputRelated?.[1].includes(`href="${base}/component/syn-validate"`));
        const validationRules = await readFile(path.join(metadataDir, 'layers/rules/component/component__syn-validate.md'), 'utf8');
        const validationAI = await readFile(path.join(outputDir, 'component/syn-validate/ai.md'), 'utf8');
        assert.ok(validationAI.includes(validationRules.trimEnd()));
        const validationHTML = await readFile(path.join(outputDir, 'component/syn-validate/index.html'), 'utf8');
        assert.match(validationHTML, /Required Field Composition/);
        for (const component of ['syn-nav-item', 'syn-side-nav']) {
          const componentRules = await readFile(path.join(metadataDir, `layers/rules/component/component__${component}.md`), 'utf8');
          const componentAI = await readFile(path.join(outputDir, 'component', component, 'ai.md'), 'utf8');
          assert.ok(componentAI.includes(componentRules.trimEnd()));
          const componentHTML = await readFile(path.join(outputDir, 'component', component, 'index.html'), 'utf8');
          assert.match(componentHTML, /Nested Navigation/);
          assert.match(componentHTML, /Overview/);
        }
        for (const component of ['syn-header', 'syn-side-nav', 'syn-prio-nav', 'syn-nav-item']) {
          const componentRules = await readFile(path.join(metadataDir, `layers/rules/component/component__${component}.md`), 'utf8');
          const componentAI = await readFile(path.join(outputDir, 'component', component, 'ai.md'), 'utf8');
          assert.ok(componentAI.includes(componentRules.trimEnd()));
          const componentHTML = await readFile(path.join(outputDir, 'component', component, 'index.html'), 'utf8');
          assert.match(componentHTML, /Creating Application Shells/);
          assert.match(componentAI, /consult the AppShell templates before assembling individual components/);
          assert.match(componentAI, /template-list, template-list-examples and template-info/);
        }
        for (const style of ['syn-heading', 'syn-link', 'syn-link-list', 'syn-table', 'syn-table-cell']) {
          const styleRules = await readFile(path.join(metadataDir, `layers/rules/style/style__${style}.md`), 'utf8');
          const styleAI = await readFile(path.join(outputDir, 'style', style, 'ai.md'), 'utf8');
          assert.ok(styleAI.includes(styleRules.trimEnd()));
          assert.match(styleAI, /## Rules/);
          assert.match(styleAI, /## Examples/);
        }
        const bodyAI = await readFile(path.join(outputDir, 'style/syn-body/ai.md'), 'utf8');
        assert.doesNotMatch(bodyAI, /## Rules/);
        assert.match(bodyAI, /## Examples/);
      } finally {
        await rm(root, { recursive: true, force: true });
      }
    });
  }
});
