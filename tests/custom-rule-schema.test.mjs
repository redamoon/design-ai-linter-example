import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

import { schema } from '../schemas/custom-rule.mjs';

const require = createRequire(import.meta.url);

test('direct zod dependency is patched (>=4.6.6)', () => {
  const { version } = require('zod/package.json');
  const [major, minor, patch] = version.split('.').map(Number);
  assert.ok(
    major > 4 || (major === 4 && (minor > 6 || (minor === 6 && patch >= 6))),
    `expected zod >= 4.6.6, got ${version}`
  );
});

test('accepts a valid custom-rule payload', () => {
  const result = schema.safeParse({
    issues: [
      {
        problem: 'brand color duplication',
        reason: 'color.brand.primary matches color.primary.500',
        tokenName: 'color.brand.primary',
        suggestion: 'reference color.primary.500 from color.brand.primary',
        impact: 'Medium',
      },
    ],
  });

  assert.equal(result.success, true);
});

test('accepts an empty issues list', () => {
  const result = schema.safeParse({ issues: [] });
  assert.equal(result.success, true);
});

test('accepts nullable optional fields', () => {
  const result = schema.safeParse({
    issues: [
      {
        problem: 'unused token',
        reason: 'no references found',
        tokenName: null,
        suggestion: null,
        impact: null,
      },
    ],
  });

  assert.equal(result.success, true);
});

test('rejects an invalid impact value', () => {
  const result = schema.safeParse({
    issues: [
      {
        problem: 'x',
        reason: 'y',
        impact: 'Critical',
      },
    ],
  });

  assert.equal(result.success, false);
});

test('rejects a missing issues array', () => {
  const result = schema.safeParse({});
  assert.equal(result.success, false);
});
