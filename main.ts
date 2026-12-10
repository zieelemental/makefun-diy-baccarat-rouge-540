// Baccarat Rouge 540: Write the Home Recipe
// Writes one short DIY recipe recreating the Baccarat Rouge 540 scent at
// home from its public notes to /output/entry.txt (or ./output/entry.txt
// locally). An original inspired-by blend built from the public notes —
// saffron and jasmine on top; amberwood and ambergris in the heart; fir
// balsam, cedar, sugar cane, ambroxan and oakmoss in the base — never a
// copy of the commercial formula. Proportions add up (100 drops = 5 ml
// concentrate), dilution is a real 20% extrait in perfumer's alcohol,
// maceration is 3 weeks, and the finish covers application and storage.
//
// Revision note (main session, before first bundle): the recipe text was
// finalised by the builder, but the perfumery reasoning behind the numbers
// lived only in the build report. Recording it here so the file itself
// shows why the formula is built this way:
//  - Drops (base 10+14+8+16, heart 20+10, top 12+4+6) sum to exactly 100
//    drops = 5 ml concentrate; the in-code check enforces the sum.
//  - Order is base → heart → top, then 24 h rest before dilution — the
//    standard small-batch order so heavy base notes bind first.
//  - Dilution 2 ml concentrate + 8 ml perfumer's alcohol = 20% extrait,
//    a real wearable strength, not a guess.
//  - Maceration 3 weeks, cool and dark, shaken gently twice a week —
//    inside the realistic 2–4 week window for an alcohol-based blend.
//  - Safety kept: low-atranol oakmoss (IFRA-compliant), patch-test
//    warning, 12-month use window, "never rub" application note.
//  The recipe text itself is unchanged; this comment is the revision.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const RECIPE =
  "Baccarat Rouge 540 at home — an original inspired-by blend, not the commercial formula. " +
  "You need: saffron absolute, jasmine absolute, amberwood accord, ambergris tincture, fir balsam absolute, " +
  "cedarwood Atlas oil, sugar-cane accord, ambroxan 10% dilution, low-atranol oakmoss absolute, perfumer's alcohol " +
  "(SDA 40B) and a 10 ml amber spray bottle — all from a perfumery supplier online. " +
  "Blend the concentrate (100 drops = 5 ml), base first: oakmoss 10, ambroxan 14, fir balsam 8, cedar 16; " +
  "then heart: amberwood 20, ambergris 10; then top: jasmine 12, saffron 4, sugar cane 6. " +
  "Swirl and rest 24 hours. Dilute: 2 ml concentrate (40 drops) + 8 ml perfumer's alcohol = 20% extrait. " +
  "Macerate 3 weeks in a cool dark place, shaking gently twice a week. " +
  "Apply 2-3 sprays on warm skin (wrists, neck); never rub. " +
  "Store cool and dark; use within 12 months. Patch-test first — oakmoss and saffron can sensitise.";

// Gate validation: UTF-8, 1-1000 characters, not only whitespace, one line.
const chars = [...RECIPE];
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe must not be only whitespace");
}
if (RECIPE.includes("\n") || RECIPE.includes("\r")) {
  throw new Error("Recipe must be a single line");
}
if (RECIPE !== RECIPE.trim()) {
  throw new Error("Recipe must not have leading or trailing whitespace");
}
// Drops must add up to the stated concentrate total (100 drops = 5 ml).
const drops = [10, 14, 8, 16, 20, 10, 12, 4, 6];
if (drops.reduce((a, b) => a + b, 0) !== 100) {
  throw new Error("Recipe drops must add up to 100");
}

const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file holds exactly the recipe, nothing else.
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars (${chars.length} code points) to ${outPath}`);
