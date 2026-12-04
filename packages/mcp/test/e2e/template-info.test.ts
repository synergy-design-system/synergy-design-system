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
      arguments: { template: 'appshell', exampleId: examples[0].id },
      name: 'template-info',
    }));
    assert.equal(selected.content.length, 3);
    assert.equal(selected.content[1].text, aggregate.content[1].text);
    assert.match(selected.content[1].text, /connectSideNavigation/);
    assert.match(selected.content[2].text, /### Directly used components/);
    assert.match(selected.content[2].text, /```html/);
  });

  it('preserves aggregate and selected responses for templates without rules', async () => {
    const listing = toToolResponse(await session.client.callTool({
      arguments: { template: 'breadcrumb' },
      name: 'template-list-examples',
    }));
    const { examples } = JSON.parse(listing.content[0].text) as { examples: Array<{ id: string }> };
    for (const args of [{ template: 'breadcrumb' }, { template: 'breadcrumb', exampleId: examples[0].id }]) {
      const response = toToolResponse(await session.client.callTool({ arguments: args, name: 'template-info' }));
      assert.equal(response.content.length, 2);
      assert.match(response.content[0].text, /Rules for chatbots and llms/i);
      assert.match(response.content[1].text, /```html/);
    }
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
