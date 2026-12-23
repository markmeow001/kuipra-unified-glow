/**
 * Guards the article list against being wider than a small phone: the grid
 * must never insist on a column wider than the room it has.
 * `npm run test:built` builds the site first.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtPage, styleAt } from './css-at-width.mjs';
import { minColumnPx } from './grid-columns.mjs';

const PAGE = '/blog/';
/** Small phones, from the narrowest common screen up. */
const PHONE_WIDTHS = [320, 344, 360, 375];
/** The page's side padding on a phone: the list gets the screen less both sides. */
const SIDE_PADDING = 24;

test('the article list never asks for a column wider than itself on a phone', () => {
  const { root, css } = builtPage(PAGE);
  assert.ok(root.querySelector('.journal-wrap > .post-list'), `${PAGE} has no article list`);
  for (const width of PHONE_WIDTHS) {
    const { padding } = styleAt(css, '.journal-wrap', width);
    assert.equal(padding, `0 ${SIDE_PADDING}px`, `side padding at ${width}px: update SIDE_PADDING`);
    const columns = styleAt(css, '.post-list', width)['grid-template-columns'];
    assert.ok(columns, `${PAGE} sets no grid columns on .post-list at ${width}px`);
    const room = width - 2 * SIDE_PADDING;
    const column = minColumnPx(columns, room);
    assert.ok(column <= room, `at ${width}px "${columns}" needs ${column}px in a ${room}px list`);
  }
});
