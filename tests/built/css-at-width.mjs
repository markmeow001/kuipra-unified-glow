/**
 * Answers "which declarations does this selector get at this viewport width?"
 * from the CSS a built page loads, so layout rules can be guarded without a
 * browser. Selector text must match exactly and rules apply in source order:
 * specificity, inheritance and `!important` are not modelled. Where it cannot
 * read a rule that styles the selector it throws, because a wrong answer
 * would let a guard pass.
 */
import { readFileSync } from 'node:fs';
import { parse } from 'node-html-parser';

const DIST = new URL('../../dist/', import.meta.url);
/** Comments, and quoted strings, whose contents could pass for CSS syntax. */
const NOT_SYNTAX = /\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g;
/** Astro adds this attribute to scoped selectors; the class is what matters here. */
const SCOPE = /\[data-astro-cid-[^\]]+\]/g;
/** Width conditions in both spellings: `(max-width: 768px)` and `(width <= 768px)`. */
const WIDTH_CONDITIONS = [
  [/^\(\s*max-width\s*:\s*([\d.]+)px\s*\)$/, (width, limit) => width <= limit],
  [/^\(\s*min-width\s*:\s*([\d.]+)px\s*\)$/, (width, limit) => width >= limit],
  [/^\(\s*width\s*<=\s*([\d.]+)px\s*\)$/, (width, limit) => width <= limit],
  [/^\(\s*width\s*>=\s*([\d.]+)px\s*\)$/, (width, limit) => width >= limit],
  [/^\(\s*width\s*<\s*([\d.]+)px\s*\)$/, (width, limit) => width < limit],
  [/^\(\s*width\s*>\s*([\d.]+)px\s*\)$/, (width, limit) => width > limit],
];

/** A built page: its parsed HTML, and the CSS it loads from this site in document order. */
export function builtPage(path) {
  const root = parse(readFileSync(new URL(`.${path}index.html`, DIST), 'utf8'));
  const css = root
    .querySelectorAll('link[rel="stylesheet"], style')
    .map((node) => {
      if (node.rawTagName === 'style') return node.rawText;
      const href = node.getAttribute('href') ?? '';
      return href.startsWith('/') ? readFileSync(new URL(`.${href}`, DIST), 'utf8') : '';
    })
    .join('\n');
  return { root, css };
}

/** CSS without comments and with every string emptied, so a brace always opens or closes a block. */
const syntaxOnly = (css) =>
  css.replace(NOT_SYNTAX, (match) => (match.startsWith('/*') ? '' : '""'));

/** Index of the brace that closes the one at `open`. */
function closingBrace(css, open) {
  let depth = 0;
  for (let index = open; index < css.length; index += 1) {
    if (css[index] === '{') depth += 1;
    else if (css[index] === '}' && (depth -= 1) === 0) return index;
  }
  throw new Error('css-at-width: unbalanced braces');
}

/**
 * Blocks in source order. A style rule comes with the media queries wrapped
 * around it; any other at-rule (`@container`, `@supports`, ...) comes whole,
 * as `unread`, because this helper cannot say when it applies.
 */
function* blocks(css, media = []) {
  let from = 0;
  for (let open = css.indexOf('{'); open !== -1; open = css.indexOf('{', from)) {
    const close = closingBrace(css, open);
    const prelude = css.slice(from, open).split(';').pop().trim();
    const body = css.slice(open + 1, close);
    if (prelude.startsWith('@media')) {
      yield* blocks(body, [...media, prelude.slice('@media'.length).trim()]);
    } else if (prelude.startsWith('@')) {
      yield { unread: prelude, body };
    } else {
      const selectors = prelude.replace(SCOPE, '').split(',').map((selector) => selector.trim());
      yield { media, selectors, body };
    }
    from = close + 1;
  }
}

/** Whether a media query made of width conditions applies on a screen this wide. */
function mediaApplies(query, width) {
  const holds = (condition) => {
    if (condition === 'print') return false;
    if (/^(only\s+)?(screen|all)$/.test(condition)) return true;
    for (const [pattern, test] of WIDTH_CONDITIONS) {
      const match = pattern.exec(condition);
      if (match) return test(width, Number(match[1]));
    }
    throw new Error(`css-at-width cannot evaluate "@media ${query}"`);
  };
  return query.split(',').some((alternative) =>
    alternative.split(/\band\b/).every((condition) => holds(condition.trim())),
  );
}

/** The longhands a declaration sets; only the `flex-flow` shorthand is expanded. */
function longhands([property, value]) {
  if (property !== 'flex-flow') return [[property, value]];
  const words = value.split(/\s+/);
  return [
    ['flex-direction', words.find((word) => /^(row|column)/.test(word)) ?? 'row'],
    ['flex-wrap', words.find((word) => word.includes('wrap')) ?? 'nowrap'],
  ];
}

/** The first block that styles the selector in a way this helper cannot read. */
function unreadableFor(selector, all) {
  const named = new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`);
  return all.find((block) =>
    block.unread
      ? named.test(block.body) // inside an at-rule that is not followed
      : block.selectors.includes(selector) && block.body.includes('{'), // nested rules
  );
}

/** Declarations the selector ends up with at this viewport width. */
export function styleAt(css, selector, width) {
  const all = [...blocks(syntaxOnly(css))];
  const unreadable = unreadableFor(selector, all);
  if (unreadable) {
    const where = unreadable.unread ?? `${selector} { nested rules }`;
    throw new Error(`css-at-width cannot read "${where}", which styles ${selector}`);
  }
  const declarations = all
    .filter((block) => block.selectors?.includes(selector))
    .filter(({ media }) => media.every((query) => mediaApplies(query, width)))
    .flatMap(({ body }) => body.split(';'))
    .map((declaration) => declaration.split(/:(.*)/s).slice(0, 2).map((part) => part.trim()))
    .filter(([property, value]) => property && value)
    .flatMap(([property, value]) => longhands([property.toLowerCase(), value]));
  return Object.fromEntries(declarations);
}
