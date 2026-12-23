/**
 * Unit tests for the CSS reader behind the built-site layout guards
 * (tests/built/). A guard that misreads CSS passes when it should fail, so
 * the reader refuses what it cannot read, and that is tested here.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { styleAt } from './built/css-at-width.mjs';

test('styleAt applies media queries in both spellings, in source order', () => {
  const css =
    '.a{flex-wrap:wrap;display:flex}' +
    '@media (max-width: 768px){.a{flex-flow:column}}' +
    '@media (width>=1200px){.a{gap:8px}}';
  assert.deepEqual(styleAt(css, '.a', 375), {
    display: 'flex',
    'flex-direction': 'column',
    'flex-wrap': 'nowrap',
  });
  assert.deepEqual(styleAt(css, '.a', 1024), { display: 'flex', 'flex-wrap': 'wrap' });
  assert.equal(styleAt(css, '.a', 1280).gap, '8px');
});

test('styleAt reads scoped selectors and selector lists, and nothing else', () => {
  const css = '.a[data-astro-cid-x1y2],.b{color:red}.a b{color:blue}.ab{color:green}';
  assert.deepEqual(styleAt(css, '.a', 375), { color: 'red' });
});

test('styleAt is not thrown off by braces or comment markers inside strings', () => {
  const css =
    '.a{x:1}.q::after{content:"}"}.a{x:2}' +
    '.r::before{content:"/*"}.a{x:3}.s::after{content:"*/"}';
  assert.equal(styleAt(css, '.a', 375).x, '3');
});

test('styleAt treats print rules as not applying to a screen', () => {
  const css =
    '.a{display:flex}@media print{.a{display:none}}' +
    '@media only screen and (max-width:600px){.a{gap:4px}}';
  assert.deepEqual(styleAt(css, '.a', 375), { display: 'flex', gap: '4px' });
});

test('styleAt refuses to answer when it cannot read a rule that styles the selector', () => {
  const inContainer = '@container (width<400px){.a{flex-wrap:nowrap}}';
  assert.throws(() => styleAt(inContainer, '.a', 375), /cannot read/);
  assert.throws(() => styleAt('.a{color:red;&:hover{color:blue}}', '.a', 375), /cannot read/);
  assert.throws(() => styleAt('@media (hover:hover){.a{gap:0}}', '.a', 375), /cannot evaluate/);
});

test('styleAt ignores unreadable rules that are about something else', () => {
  const css =
    '@keyframes spin{to{rotate:1turn}}@container (width<400px){.ab{x:9}}' +
    '@media (hover:hover){.b{x:9}}.a{x:1}';
  assert.deepEqual(styleAt(css, '.a', 375), { x: '1' });
});
