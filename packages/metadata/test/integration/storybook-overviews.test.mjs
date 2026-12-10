import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, it } from 'node:test';
import { chromium } from 'playwright';
import { StaticServerManager } from '../../dist/internal/collectors/storybook/source/storybook-manager.js';
import {
  stylesScrapingConfig, templateScrapingConfig,
} from '../../dist/internal/collectors/storybook/source/configs.js';

const storybook = JSON.parse(await readFile(new URL('../../../docs/dist/index.json', import.meta.url), 'utf8'));
const overviews = Object.values(storybook.entries).filter(entry => (
  /^(styles|templates)-.*-overview--docs$/.test(entry.id)
));
const server = new StaticServerManager();
let browser;
let page;
let url;

before(async () => {
  ({ url } = await server.start(6010));
  assert.equal((await fetch(`${url}/index.json`)).ok, true);
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  page.setDefaultTimeout(10000);
});

after(async () => {
  await browser?.close();
  await server.stop();
});

const openOverview = async (id) => {
  await page.goto(`${url}/iframe.html?id=${id}&viewMode=docs`);
  await page.locator('syn-card.rules-helper').waitFor();
  await page.getByRole('heading', { name: /Description$/, level: 2 }).waitFor();
  assert.equal(await page.locator('syn-alert[variant="danger"]').count(), 0);
};

it('renders an overview and valid related links for every documented style and template', async () => {
  const originalDocs = Object.values(storybook.entries).filter(entry => (
    /^(styles|templates)-/.test(entry.id) && entry.type === 'docs' && /\.stories\.[jt]sx?$/.test(entry.importPath)
  ));
  assert.deepEqual(
    overviews.map(entry => entry.id).sort(),
    originalDocs.map(entry => entry.id.replace('--docs', '-overview--docs')).sort(),
  );
  for (const entry of overviews) {
    await openOverview(entry.id);
    assert.equal(await page.locator('.rules-helper-header h1').count(), 1);
    assert.equal(await page.getByRole('heading', { name: /Description$/, level: 2 }).count(), 1);
    assert.equal(await page.getByRole('heading', { name: /Demo$/, level: 2 }).count(), 1);
    const headingIds = await page.locator('.rules-helper-content > section h3, .rules-helper-content > section h4')
      .evaluateAll(headings => headings.map(heading => heading.id));
    assert.ok(headingIds.every(Boolean), `${entry.id} has a heading without a table-of-contents anchor`);
    assert.equal(new Set(headingIds).size, headingIds.length, `${entry.id} has duplicate heading anchors`);
    const hrefs = await page.locator('.rules-helper-content section a.syn-link, .rules-helper-header syn-icon-button[label="Storybook Documentation"]')
      .evaluateAll(links => links.map(link => link.getAttribute('href')));
    for (const href of hrefs) {
      const path = new URL(href, url).searchParams.get('path');
      const targetId = path?.replace(/^\/(docs|story)\//, '');
      assert.ok(storybook.entries[targetId], `${entry.id} links to missing Storybook entry ${href}`);
    }
  }
});

it('omits unauthored style guidance and renders canonical guidance on every template overview', async () => {
  for (const id of ['styles-syn-body-overview--docs', 'styles-syn-weight-overview--docs']) {
    await openOverview(id);
    assert.equal(await page.getByRole('heading', { name: /Usage guidelines$/, level: 2 }).count(), 0);
    assert.equal(await page.getByRole('heading', { name: /Accessibility$/, level: 2 }).count(), 0);
  }
  await openOverview('styles-syn-heading-overview--docs');
  assert.equal(await page.getByRole('heading', { name: /Usage guidelines$/, level: 2 }).count(), 1);
  await openOverview('templates-appshell-overview--docs');
  assert.equal(await page.getByRole('heading', { name: /Usage guidelines$/, level: 2 }).count(), 1);
  await openOverview('templates-loading-screen-overview--docs');
  assert.equal(await page.getByRole('heading', { name: /Initial HTML Startup Screen$/, level: 3 }).count(), 1);
  assert.ok((await page.locator('.rules-helper-content').innerText()).includes('before the framework application boots'));
  for (const entry of overviews.filter(item => item.id.startsWith('templates-'))) {
    await openOverview(entry.id);
    const name = entry.id.replace(/^templates-/, '').replace(/-overview--docs$/, '');
    const { default: rules } = await import(`../../config/rules/template__${name}.js`);
    const content = await page.locator('.rules-helper-content').innerText();
    for (const guideline of rules.usageGuidelines) {
      assert.equal(await page.getByRole('heading', { name: new RegExp(`${guideline.name}$`), level: 3 }).count(), 1, name);
      for (const text of guideline.content) assert.ok(content.includes(text), `${name}: ${text}`);
    }
    for (const text of rules.accessibility ?? []) assert.ok(content.includes(text), `${name}: ${text}`);
  }
});

it('preserves exact per-story composition and disambiguates repeated template story titles', async () => {
  for (const name of await templateScrapingConfig.getItems()) {
    const core = JSON.parse(await readFile(new URL(`../../data/core/template/template__${name}.json`, import.meta.url), 'utf8'));
    const examples = JSON.parse(await readFile(new URL(`../../data/layers/examples/template/template__${name}/index.json`, import.meta.url), 'utf8'));
    await openOverview(`templates-${name}-overview--docs`);
    for (const example of examples) {
      const section = page.locator('section').filter({
        has: page.locator(`h3 > a[href="/?path=/story/${example.id}"]`),
      });
      assert.equal(await section.count(), 1);
      const actual = await section.locator('ul a.syn-link').evaluateAll(links => links.map(link => link.getAttribute('href')));
      const expected = [...new Set(core.relations.filter(relation => (
        relation.type === 'uses' && relation.sourceExampleId === example.id
      )).map(relation => {
        if (relation.exampleId) return `/?path=/story/${relation.exampleId}`;
        const pageId = relation.id === 'component:syn-chart' ? 'charts' : relation.id.replace(':', 's-');
        return `/?path=/docs/${pageId}-overview--docs`;
      }))];
      assert.deepEqual(actual.sort(), expected.sort(), example.id);
      if (examples.some(other => other.id !== example.id && other.title === example.title)) {
        assert.ok((await section.locator('h3 > a').first().textContent()).includes(example.id));
      }
    }
  }
});

it('groups inverse template usage and excludes overview pages from scraping', async () => {
  const templates = await templateScrapingConfig.getItems();
  const styles = await stylesScrapingConfig.getItems();
  assert.ok([...templates, ...styles].every(name => !name.endsWith('-overview')));
  assert.equal(templates.length, overviews.filter(entry => entry.id.startsWith('templates-')).length);
  assert.equal(styles.length, overviews.filter(entry => entry.id.startsWith('styles-')).length);

  await openOverview('styles-syn-table-overview--docs');
  assert.equal(await page.getByRole('heading', { name: /Used in templates$/, level: 2 }).count(), 1);
  assert.equal(await page.locator('h3 a[href="/?path=/docs/templates-table-overview--docs"]').count(), 1);
  assert.equal(await page.locator('section ul a[href="/?path=/story/templates-table--table-with-header"]').count(), 1);

  await openOverview('components-syn-input-overview--docs');
  assert.equal(await page.getByRole('heading', { name: /Usage guidelines$/, level: 2 }).count(), 1);
  assert.equal(await page.locator('h3 a[href="/?path=/docs/templates-forms-overview--docs"]').count(), 1);
});

it('renders shared application-shell guidance on each participating component overview', async () => {
  const { creatingApplicationShells } = await import('../../config/application-shell-guideline.js');
  for (const component of ['syn-header', 'syn-side-nav', 'syn-prio-nav', 'syn-nav-item']) {
    await openOverview(`components-${component}-overview--docs`);
    assert.equal(await page.getByRole('heading', { name: /Creating Application Shells$/, level: 3 }).count(), 1);
    const content = await page.locator('.rules-helper-content').innerText();
    for (const text of creatingApplicationShells.content) assert.ok(content.includes(text), component);
  }
});
