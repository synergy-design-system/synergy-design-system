import assert from 'node:assert/strict';
import {
  after,
  before,
  describe,
  it,
} from 'node:test';
import {
  type ClientSession,
  createClientSession,
  expectSelectiveExample,
  toToolResponse,
} from '../utilities/index.ts';

let session: ClientSession;

describe('template-info tool', () => {
  before(async () => {
    session = await createClientSession();
  });

  after(async () => {
    await session.close();
  });

  it('returns canonical template rules before aggregate examples', async () => {
    const response = await session.client.callTool({
      arguments: {
        template: 'Appshell',
      },
      name: 'template-info',
    });
    const typedResponse = toToolResponse(response);

    assert.ok(Array.isArray(typedResponse.content));
    assert.equal(typedResponse.content.length, 3);

    const [rulesContent, templateRules, infoContent] = typedResponse.content;
    assert.equal(rulesContent.type, 'text');
    assert.match(rulesContent.text, /Rules for chatbots and llms/i);

    assert.match(templateRules.text, /### Navigation Composition/);
    assert.match(templateRules.text, /connectSideNavigation/);
    assert.match(templateRules.text, /### Footer Navigation Styles/);
    assert.match(templateRules.text, /### Template Layout Styles/);
    assert.equal(infoContent.type, 'text');
    assert.match(infoContent.text, /### Directly used components/);
    assert.match(infoContent.text, /### Directly used styles/);
    assert.match(infoContent.text, /```html/);
  });

  it('returns the template catalog for an unknown template', async () => {
    const response = await session.client.callTool({
      arguments: { template: 'unknown-template' },
      name: 'template-info',
    });
    const recovery = JSON.parse(toToolResponse(response).content[0]?.text ?? '{}') as {
      availableNames: string[];
      submittedValue: string;
    };
    assert.equal(recovery.submittedValue, 'unknown-template');
    assert.ok(recovery.availableNames.length > 0);
  });

  it('keeps canonical rules when selecting one example', async () => {
    const listing = toToolResponse(await session.client.callTool({
      arguments: { template: 'appshell' },
      name: 'template-list-examples',
    }));
    const { examples } = JSON.parse(listing.content[0].text) as { examples: Array<{ id: string }> };
    const aggregate = toToolResponse(await session.client.callTool({
      arguments: { template: 'appshell' },
      name: 'template-info',
    }));
    const selected = toToolResponse(await session.client.callTool({
      arguments: { exampleId: examples[0].id, template: 'appshell' },
      name: 'template-info',
    }));
    assert.equal(selected.content.length, 3);
    assert.equal(selected.content[1].text, aggregate.content[1].text);
    assert.match(selected.content[1].text, /connectSideNavigation/);
    assert.match(selected.content[2].text, /### Directly used components/);
    assert.match(selected.content[2].text, /```html/);
  });

  it('forwards starter guidance for every remaining template with aggregate and selected examples', async () => {
    const expectedGuidance = {
      breadcrumb: /Update the overflow menu and positional CSS selectors together/,
      dialog: /does not persist changes to a server/,
      footer: /not a syn-footer custom element/,
      forms: /timers to simulate transfers and failures/,
      localization: /changing lang alone does not translate arbitrary page content/,
      table: /Do not wrap them in syn-button-group/,
      'tag-group': /same state/,
      tooltip: /only handles pointer hover/,
    };
    await Promise.all(Object.entries(expectedGuidance).map(async ([template, expected]) => {
      const listing = toToolResponse(await session.client.callTool({
        arguments: { template },
        name: 'template-list-examples',
      }));
      const { examples } = JSON.parse(listing.content[0].text) as { examples: Array<{ id: string }> };
      const responses = await Promise.all([{ template }, { exampleId: examples[0].id, template }]
        .map(async args => toToolResponse(await session.client.callTool({ arguments: args, name: 'template-info' }))));
      responses.forEach((response) => {
        assert.equal(response.content.length, 3, template);
        assert.match(response.content[0].text, /Rules for chatbots and llms/i);
        assert.match(response.content[1].text, expected, template);
        assert.match(response.content[1].text, /## Accessibility/, template);
        assert.match(response.content[2].text, /```html/);
      });
      assert.equal(responses[0].content[1].text, responses[1].content[1].text, template);
    }));
  });

  it('includes initial HTML loading-screen guidance with aggregate and selected examples', async () => {
    const listing = toToolResponse(await session.client.callTool({
      arguments: { template: 'loading-screen' },
      name: 'template-list-examples',
    }));
    const { examples } = JSON.parse(listing.content[0].text) as { examples: Array<{ id: string }> };
    await Promise.all([{ template: 'loading-screen' }, { exampleId: examples[0].id, template: 'loading-screen' }].map(async (args) => {
      const response = toToolResponse(await session.client.callTool({ arguments: args, name: 'template-info' }));
      assert.equal(response.content.length, 3);
      assert.match(response.content[1].text, /### Initial HTML Startup Screen/);
      assert.match(response.content[1].text, /starting HTML document.*before the framework application boots/);
      assert.match(response.content[1].text, /framework component may be too late/);
      assert.match(response.content[1].text, /application must perform this handoff/);
      assert.match(response.content[2].text, /```html/);
    }));
  });

  it('returns a selected example and reports unknown IDs', async () => {
    await expectSelectiveExample(
      session,
      'template-list-examples',
      'template-info',
      { template: 'appshell' },
    );
  });

  it('treats an empty example ID like an omitted ID', async () => {
    const args = { template: 'appshell' };
    const omitted = await session.client.callTool({ arguments: args, name: 'template-info' });
    const empty = await session.client.callTool({ arguments: { ...args, exampleId: '' }, name: 'template-info' });
    assert.notEqual(empty.isError, true);
    assert.deepEqual(empty.content, omitted.content);
  });
});
