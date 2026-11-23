// What a step-practice set saves, so a student picks up where they stopped and a second
// go goes straight to what they needed help with (Bowen, 23 November 2026).
//
//   blob = {
//     [itemId]: 1,              finished without help (as before 23 November 2026)
//     _help: { [itemId]: 1 },   finished with help and not yet put right
//     _now: { id, n, run },     the item in hand: run.js's state, n = its step count then
//   }
//
// A blob saved before 23 November holds only the `1`s, and reads the same: the items
// without a 1 are still to do. An item never goes down: once right without help it stays
// right, whatever happens on a later go. The score (out of 10) counts a right item as 1 and
// an item done with help as ½, and the host keeps its own best score.

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

export const isClean = (saved, id) => obj(saved)[id] === 1;
export const helpOf = (saved) => obj(obj(saved)._help);

/** The items still to do on this go: neither right nor done with help, in set order. Empty: the go is finished. */
export function queueOf(items, saved = {}) {
  const help = helpOf(saved);
  return items.filter((it) => !isClean(saved, it.id) && !help[it.id]);
}

/** The items done with help and not yet put right: what "Redo" runs. */
export const toFix = (items, saved = {}) => items.filter((it) => !isClean(saved, it.id) && helpOf(saved)[it.id]);

/** How many to fix, for the unit page's tile: only once the go is finished. */
export const fixCount = (items, saved) => (items?.length && !queueOf(items, saved).length ? toFix(items, saved).length : 0);

/** The item in hand and its run, if it still fits the item as written now. */
export function nowOf(saved, items) {
  const now = obj(obj(saved)._now);
  const item = items.find((it) => it.id === now.id);
  const run = obj(now.run);
  if (!item || now.n !== item.steps.length || !Array.isArray(run.visible) || !Array.isArray(run.lines)) return null;
  const n = item.steps.length;
  if (run.at != null && !(run.at >= 0 && run.at < n)) return null;
  if (run.visible.some((j) => !(j >= 0 && j < n)) || run.lines.some((l) => !(l?.step >= 0 && l.step < n))) return null;
  return { id: item.id, run };
}

/** The blob with the item in hand as it stands. */
export const withNow = (saved, item, run) => ({ ...obj(saved), _now: { id: item.id, n: item.steps.length, run } });

/** The blob after an item is finished: right without help, or with help (never lower than it was). */
export function withResult(saved, id, result) {
  const out = { ...obj(saved) };
  const help = { ...helpOf(saved) };
  if (!result.helped) { out[id] = 1; delete help[id]; }
  else if (out[id] !== 1) help[id] = 1;
  if (Object.keys(help).length) out._help = help; else delete out._help;
  if (obj(out._now).id === id) delete out._now;
  return out;
}

/**
 * { score (0–10), blob, items, done, total, clean, helped }.
 * items: one per item finished this sitting (`results`) —
 *   { itemId, correct, slips: ['s2.1', …], shows: { s3: 1 }, hints, wrong }
 * slips are slip keys (model.js slipKey), shows counts Show me per step ("s<n>", from 1).
 */
export function summaryOf(items, blob = {}, results = {}) {
  let clean = 0;
  let helped = 0;
  for (const it of items) {
    if (isClean(blob, it.id)) clean += 1;
    else if (helpOf(blob)[it.id]) helped += 1;
  }
  const total = items.length;
  return {
    score: total ? Math.round(((clean + helped / 2) / total) * 10) : 0,
    blob,
    items: items.filter((it) => results[it.id]).map((it) => itemReport(it.id, results[it.id])),
    done: clean + helped,
    clean,
    helped,
    total,
  };
}

/** One finished item as the host hears it. */
function itemReport(itemId, r) {
  const shows = {};
  for (const [i, n] of Object.entries(r.shows || {})) if (n > 0) shows[`s${Number(i) + 1}`] = n;
  return { itemId, correct: !r.helped, slips: [...(r.slips || [])], shows, hints: r.hints || 0, wrong: r.wrong || 0 };
}
