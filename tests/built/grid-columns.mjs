/**
 * Works out how narrow a CSS grid lets its columns get, from the value of
 * `grid-template-columns`, so a built page can be checked for columns that
 * are wider than a small screen without a browser. It reads one track, alone
 * or repeated to fill the row, and throws on anything else rather than guess.
 */

/** Top-level arguments of "a, f(b, c)"; one level of brackets is all this needs. */
const args = (text) => (text.match(/(?:[^,()]|\([^()]*\))+/g) ?? []).map((part) => part.trim());

/** A CSS size in px inside a container this wide; flexible sizes count as 0. */
function sizePx(size, containerPx) {
  const call = /^(min|max)\((.*)\)$/s.exec(size);
  if (call) return Math[call[1]](...args(call[2]).map((part) => sizePx(part, containerPx)));
  if (/^[\d.]+px$/.test(size)) return parseFloat(size);
  if (/^[\d.]+%$/.test(size)) return (parseFloat(size) / 100) * containerPx;
  if (/^([\d.]+fr|auto|min-content|0)$/.test(size)) return 0;
  throw new Error(`grid-columns cannot size "${size}"`);
}

/**
 * The narrowest a grid lets its columns get, in px, in a container this wide.
 * Reads `<track>` or `repeat(auto-fill | auto-fit, <track>)`, where the track
 * may be `minmax(<min>, <max>)`. A fixed number of columns needs room for all
 * of them and their gaps, which this does not add up, so it is refused.
 */
export function minColumnPx(columns, containerPx) {
  const repeat = /^repeat\(\s*([^,]+?)\s*,\s*(.*)\)$/s.exec(columns.trim());
  if (repeat && !/^(auto-fill|auto-fit|1)$/.test(repeat[1])) {
    throw new Error(`grid-columns does not add up a fixed number of columns: "${columns}"`);
  }
  const track = repeat ? repeat[2] : columns.trim();
  const minmax = /^minmax\((.*)\)$/s.exec(track);
  if (!minmax) return sizePx(track, containerPx);
  const bounds = args(minmax[1]);
  if (bounds.length !== 2) throw new Error(`grid-columns reads one track, not "${columns}"`);
  return sizePx(bounds[0], containerPx);
}
