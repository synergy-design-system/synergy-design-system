import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { HtmlValidate } from 'html-validate';
import config from './.htmlvalidate.js';
import { createMetaData } from './scripts/createElements.js';

const validator = new HtmlValidate(config);

describe('date component HTML validation', () => {
  ['syn-calendar', 'syn-date-picker'].forEach(tag => {
    it(`accepts supported ${tag} attributes and rejects invalid values`, async () => {
      const valid = await validator.validateString(
        `<${tag} mode="range" size="small" min-range="3" max-range="14" disabled-weekdays="SAT sun"></${tag}>`,
      );
      assert.equal(valid.valid, true);

      await Promise.all([
        'mode="unknown"', 'size="huge"', 'min-range="abc"', 'max-range="abc"', 'disabled-weekdays="sat xyz"',
      ].map(async attribute => {
        const result = await validator.validateString(`<${tag} ${attribute}></${tag}>`);
        assert.equal(result.valid, false, `${tag} ${attribute}`);
      }));
    });
  });

  it('marks the picker as form-associated and both components as interactive flow content', () => {
    const metadata = createMetaData();
    ['syn-calendar', 'syn-date-picker'].forEach(tag => {
      assert.equal(metadata[tag].flow, true);
      assert.equal(metadata[tag].focusable, true);
      assert.equal(metadata[tag].interactive, true);
    });
    assert.deepEqual(metadata['syn-date-picker'].formAssociated, { disablable: true, listed: true });
  });

  it('retains the existing icon button color override', async () => {
    await Promise.all(['currentColor', 'currentcolor', 'primary', 'neutral'].map(async color => {
      const result = await validator.validateString(`<syn-icon-button label="Icon" color="${color}"></syn-icon-button>`);
      assert.equal(result.valid, true, color);
    }));
    const invalid = await validator.validateString('<syn-icon-button label="Icon" color="unknown"></syn-icon-button>');
    assert.equal(invalid.valid, false);
  });
});
