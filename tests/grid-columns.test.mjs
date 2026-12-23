/**
 * Unit tests for the grid-column reader behind the article-list guard
 * (tests/built/). It has to refuse values it would misread, or the guard
 * passes when it should fail.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { minColumnPx } from './built/grid-columns.mjs';

test('minColumnPx gives the smallest column an auto-filling grid insists on', () => {
  assert.equal(minColumnPx('repeat(auto-fill,minmax(300px,1fr))', 272), 300);
  assert.equal(minColumnPx('repeat(auto-fill, minmax(min(300px, 100%), 1fr))', 272), 272);
  assert.equal(minColumnPx('repeat(auto-fill,minmax(min(300px,100%),1fr))', 327), 300);
  assert.equal(minColumnPx('minmax(300px,1fr)', 272), 300);
  assert.equal(minColumnPx('1fr', 272), 0);
});

test('minColumnPx refuses values it would misread', () => {
  const unreadable = [
    'minmax(0,1fr) minmax(300px,1fr)',
    'minmax(200px,1fr) minmax(200px,1fr)',
    'minmax(0,1fr) repeat(2,300px)',
    'repeat(2,150px)',
    '1fr 1fr',
    'minmax(20rem,1fr)',
  ];
  for (const columns of unreadable) {
    assert.throws(() => minColumnPx(columns, 272), /grid-columns/, columns);
  }
});
