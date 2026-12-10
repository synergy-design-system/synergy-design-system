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
  parseJsonContent,
  toToolResponse,
} from '../utilities/index.ts';

let session: ClientSession;

describe('asset-info tool', () => {
  before(async () => {
    session = await createClientSession();
  });

  after(async () => {
    await session.close();
  });

  it('returns rules and filtered icon data', async () => {
    const response = await session.client.callTool({
      arguments: {
        filter: 'home',
        iconset: 'current',
        limit: 5,
      },
      name: 'asset-info',
    });
    const typedResponse = toToolResponse(response);

    assert.ok(Array.isArray(typedResponse.content));
    assert.equal(typedResponse.content.length, 2);

    const [rulesContent] = typedResponse.content;
    assert.equal(rulesContent.type, 'text');
    assert.match(rulesContent.text, /Rules for chatbots and llms/i);

    const groupedIcons = parseJsonContent<Record<string, unknown>>(typedResponse, 1);
    assert.equal(typeof groupedIcons, 'object');
  });

  it('returns recommendations separately when requested without changing normal results', async () => {
    const args = { filter: ' DELETE ', iconset: 'current', limit: 1 };
    const regular = toToolResponse(await session.client.callTool({ arguments: args, name: 'asset-info' }));
    const disabled = toToolResponse(await session.client.callTool({
      arguments: { ...args, includeRecommendations: false },
      name: 'asset-info',
    }));
    const withRecommendations = toToolResponse(await session.client.callTool({
      arguments: { ...args, includeRecommendations: true },
      name: 'asset-info',
    }));
    assert.deepEqual(disabled, regular);
    assert.equal(withRecommendations.content.length, 3);
    assert.deepEqual(parseJsonContent(withRecommendations, 1), parseJsonContent(regular, 1));
    const recommendations = parseJsonContent<Array<{ icon: string; reason?: string; terms: string[] }>>(withRecommendations, 2);
    assert.equal(recommendations[0].icon, 'delete');
    assert.deepEqual(recommendations[0].terms, ['delete', 'remove']);
    assert.match(recommendations[0].reason ?? '', /provisional/i);
  });

  it('returns no recommendations for unknown terms or the legacy set', async () => {
    await Promise.all([
      { filter: 'not-a-recommendation', iconset: 'current' },
      { filter: 'delete', iconset: 'legacy' },
    ].map(async args => {
      const response = toToolResponse(await session.client.callTool({
        arguments: { ...args, includeRecommendations: true },
        name: 'asset-info',
      }));
      assert.deepEqual(parseJsonContent(response, 2), []);
    }));
  });

  it('supports multiple filter phrases and lists recommendations without a filter', async () => {
    await Promise.all(['unknown, delete', ' REMOVE ', 'delete, remove'].map(async filter => {
      const response = toToolResponse(await session.client.callTool({
        arguments: {
          filter,
          iconset: 'current',
          includeRecommendations: true,
          limit: 1,
        },
        name: 'asset-info',
      }));
      const recommendations = parseJsonContent<Array<{ icon: string; terms: string[] }>>(response, 2);
      assert.equal(recommendations.length, 1);
      assert.equal(recommendations[0].icon, 'delete');
      assert.deepEqual(recommendations[0].terms, ['delete', 'remove']);
    }));
  });

  it('lists all recommendations without a filter', async () => {
    const response = toToolResponse(await session.client.callTool({
      arguments: { iconset: 'current', includeRecommendations: true },
      name: 'asset-info',
    }));
    const recommendations = parseJsonContent<Array<{ icon: string; terms: string[] }>>(response, 2);
    assert.ok(recommendations.some(entry => entry.icon === 'delete' && entry.terms.includes('remove')));
    assert.ok(recommendations.some(entry => entry.icon === 'edit' && entry.terms.includes('modify')));
  });

  it('finds the edit recommendation by an alternative term', async () => {
    const response = toToolResponse(await session.client.callTool({
      arguments: { filter: 'modify', iconset: 'current', includeRecommendations: true },
      name: 'asset-info',
    }));
    const recommendations = parseJsonContent<Array<{ icon: string; terms: string[] }>>(response, 2);
    assert.equal(recommendations.length, 1);
    assert.equal(recommendations[0].icon, 'edit');
    assert.ok(recommendations[0].terms.includes('modify'));
  });

  it('finds the add recommendation when searching for new', async () => {
    const response = toToolResponse(await session.client.callTool({
      arguments: { filter: ' NEW ', iconset: 'current', includeRecommendations: true },
      name: 'asset-info',
    }));
    const recommendations = parseJsonContent<Array<{ icon: string; terms: string[] }>>(response, 2);
    assert.equal(recommendations.length, 1);
    assert.equal(recommendations[0].icon, 'add');
    assert.ok(recommendations[0].terms.includes('new'));
  });
});
