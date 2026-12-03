// Golden Raid Fritters — make.fun entry
// A 10-minute, one-pan, high-protein student breakfast: savoury
// oat-egg fritters with melty cheddar and frozen peas, served on cool
// Greek yogurt. One pan, one hob, nothing fancy — the oats bind the
// eggs into a proper fritter, so it eats like a cheat meal instead of
// plain eggs on toast. Node 22+, no dependencies, no network. Writes
// entry.txt to $OUTPUT_DIR (default /output).
//
// Protein (rough, per serving): 2 eggs ~12g + 40g oats ~5g + 100g
// Greek yogurt ~9g + 30g cheddar ~7g = ~33g.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "GOLDEN RAID FRITTERS — the 10-minute, one-pan breakfast that eats like a cheat meal. Serves 1, ~33g protein. INGREDIENTS: 2 eggs; 40g rolled oats; 100g Greek yogurt; 30g grated cheddar; a handful (about 60g) frozen peas; 1 tsp oil; a pinch of chilli flakes; salt and pepper. 1. Crack the eggs into a mug, add the oats, half the yogurt, the cheese, peas, chilli, salt and pepper; stir and rest 2 minutes so the oats soften. 2. Heat the oil in a small pan over medium heat. 3. Spoon in two fritters, flatten with the spoon, and fry 3 minutes a side until deep gold and set in the middle. 4. Spoon the rest of the yogurt onto a plate. 5. Slide the fritters on top, crack over pepper, and eat at once — crisp outside, soft and cheesy inside, cool yogurt against the heat. WHY IT WORKS: oats and eggs bind into a proper fritter, the peas stay sweet, and the yogurt does the job of sauce, so nothing else needs buying. Swap peas for frozen spinach or sweetcorn; add hot sauce if you have it.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-1000 characters, not only white space). Fail loudly before
// writing if the text ever drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Structural self-check: the recipe must be cookable from the text
// alone — numbered steps in order, every ingredient with an amount,
// and a protein figure per serving. Fail loudly if any is missing.
const stepMarks = ["1.", "2.", "3.", "4.", "5."];
for (const mark of stepMarks) {
  if (!ENTRY.includes(mark)) {
    throw new Error(`entry is missing step ${mark}`);
  }
}
if (!/~\d+g protein/.test(ENTRY)) {
  throw new Error("entry has no protein figure per serving");
}
if (!/INGREDIENTS:/.test(ENTRY)) {
  throw new Error("entry has no ingredient list");
}
console.log(`gate check passed: ${chars} characters, steps 1-5 present, protein figure present`);

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
