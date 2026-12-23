/**
 * Guards the shared footer against pushing a narrow screen sideways: its two
 * groups, and the links inside the second one, must be able to move to a new
 * line. The layout itself was measured in a browser; this keeps the rules
 * that make it work from being dropped. `npm run test:built` builds first.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtPage, styleAt } from './css-at-width.mjs';

/** An English page: its footer labels are the widest, so it overflowed first. */
const PAGE = '/about/';
/** Phone and small-tablet widths, from the narrowest common screen up. */
const NARROW_WIDTHS = [320, 375, 430, 768];
/** The footer's two rows: the copyright next to the links, and the links themselves. */
const ROWS = ['.footer-bottom', '.footer-links'];

/** A flex row that cannot wrap: what pushed the page wider than the screen. */
function isUnbreakableRow(style) {
  const flex = /^(inline-)?flex$/.test(style.display ?? '');
  const row = !(style['flex-direction'] ?? 'row').startsWith('column');
  return flex && row && (style['flex-wrap'] ?? 'nowrap') === 'nowrap';
}

test('the shared footer wraps instead of widening a narrow screen', () => {
  const { root, css } = builtPage(PAGE);
  assert.ok(root.querySelector('.footer-bottom .footer-links'), `${PAGE} has no footer link row`);
  for (const width of NARROW_WIDTHS) {
    for (const selector of ROWS) {
      const style = styleAt(css, selector, width);
      assert.ok(!isUnbreakableRow(style), `at ${width}px ${selector} is a flex row that cannot wrap`);
    }
  }
});
