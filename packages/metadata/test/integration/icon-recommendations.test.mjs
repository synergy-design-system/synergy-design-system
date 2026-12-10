import assert from 'node:assert/strict';
import { it } from 'node:test';
import { normalize } from '../../dist/internal/collectors/assets/normalize.js';
import { createIconRecommendationLookup } from '../../dist/public/icon-recommendations.js';

it('indexes each recommendation by its terms and rejects invalid or duplicate terms', () => {
  const recommendation = { description: 'Delete an item', icon: 'delete', terms: ['delete', 'remove'] };
  const lookup = createIconRecommendationLookup([recommendation]);
  assert.equal(lookup.get('delete'), recommendation);
  assert.equal(lookup.get('remove'), recommendation);
  assert.equal(lookup.get('unknown'), undefined);
  assert.throws(() => createIconRecommendationLookup([recommendation, { ...recommendation, terms: ['remove'] }]), /Duplicate.*remove/);
  assert.throws(() => createIconRecommendationLookup([{ ...recommendation, terms: [' Delete '] }]), /trimmed and lowercase/);
  assert.throws(() => createIconRecommendationLookup([{ ...recommendation, terms: [] }]), /at least one/);
});

it('publishes recommendations only for variants containing the icon', () => {
  const result = normalize({
    exportKeys: [],
    packageName: 'assets',
    packageVersion: '1.0.0',
    recommendations: [
      { description: 'First intent', icon: 'first', reason: 'Example reason', terms: ['first', 'first-alias'] },
      { description: 'Second intent', icon: 'second', terms: ['second'] },
    ],
    setupSources: [],
    sick2018IconNames: ['first'],
    sick2018JsSourcePath: '',
    sick2018LogoFiles: [],
    sick2018SystemIconFiles: [],
    sick2025FillIconNames: ['first'],
    sick2025FillJsSourcePath: '',
    sick2025LogoFiles: [],
    sick2025OutlineIconNames: ['first', 'second'],
    sick2025OutlineJsSourcePath: '',
    sick2025SystemIconFiles: [],
    taxonomyByIconName: new Map(),
  });
  assert.equal(result.ok, true);
  const entity = id => result.value.find(item => item.id === id);
  assert.deepEqual(entity('asset:sick2025-icons-fill').custom.recommendations, [
    { description: 'First intent', icon: 'first', reason: 'Example reason', terms: ['first', 'first-alias'] },
  ]);
  assert.deepEqual(entity('asset:sick2025-icons-outline').custom.recommendations, [
    { description: 'First intent', icon: 'first', reason: 'Example reason', terms: ['first', 'first-alias'] },
    { description: 'Second intent', icon: 'second', terms: ['second'] },
  ]);
  assert.equal(entity('asset:sick2018-icons').custom.recommendations, undefined);
});
