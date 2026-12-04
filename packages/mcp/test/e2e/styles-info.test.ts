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

describe('styles-info tool', () => {
  before(async () => {
    session = await createClientSession();
  });

  after(async () => {
    await session.close();
  });

  it('returns rules and style usage markdown', async () => {
    const response = await session.client.callTool({
      arguments: {
        style: 'syn-body',
      },
      name: 'styles-info',
    });
    const typedResponse = toToolResponse(response);

    assert.ok(Array.isArray(typedResponse.content));
    assert.equal(typedResponse.content.length, 2);

    const [rulesContent, infoContent] = typedResponse.content;
    assert.equal(rulesContent.type, 'text');
    assert.match(rulesContent.text, /Rules for chatbots and llms/i);

    assert.equal(infoContent.type, 'text');
    assert.ok(infoContent.text.length > 0);
  });

  it('returns the style catalog for an unknown style', async () => {
    const response = await session.client.callTool({
      arguments: { style: 'unknown-style' },
      name: 'styles-info',
    });

    const recovery = JSON.parse(toToolResponse(response).content[0]?.text ?? '{}') as {
      availableNames: string[];
      submittedValue: string;
    };
    assert.equal(recovery.submittedValue, 'unknown-style');
    assert.ok(recovery.availableNames.includes('syn-body'));
  });

  it('includes canonical style guidance before aggregate and selected examples', async () => {
    const listing = toToolResponse(await session.client.callTool({
      arguments: { style: 'syn-heading' },
      name: 'styles-list-examples',
    }));
    const { examples } = JSON.parse(listing.content[0].text) as { examples: Array<{ id: string }> };
    for (const args of [{ style: 'syn-heading' }, { style: 'syn-heading', exampleId: examples[0].id }]) {
      const response = toToolResponse(await session.client.callTool({ arguments: args, name: 'styles-info' }));
      assert.equal(response.content.length, 3);
      assert.match(response.content[1].text, /## Usage Guidelines/);
      assert.match(response.content[1].text, /## Accessibility/);
      assert.match(response.content[1].text, /## Used in templates\n\n### Forms/);
      assert.doesNotMatch(response.content[1].text, /https?:\/\//);
      assert.match(response.content[2].text, /```html/);
    }
  });

  it('returns a selected example and reports unknown IDs', async () => {
    await expectSelectiveExample(
      session,
      'styles-list-examples',
      'styles-info',
      { style: 'syn-table' },
    );
  });

  it('treats an empty example ID like an omitted ID', async () => {
    const args = { style: 'syn-table' };
    const omitted = await session.client.callTool({ arguments: args, name: 'styles-info' });
    const empty = await session.client.callTool({ arguments: { ...args, exampleId: '' }, name: 'styles-info' });
    assert.notEqual(empty.isError, true);
    assert.deepEqual(empty.content, omitted.content);
  });
});
