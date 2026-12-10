// Donut Duel entry: writes a classic glazed ring donut recipe to /output/entry.txt.
// The recipe is a single fixed text; the program is deterministic by construction.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Classic Glazed Ring Donuts (makes 12)

Dough: 500g bread flour, 60g sugar, 7g instant yeast, 10g salt, 250ml warm milk (38°C), 2 large eggs, 60g soft butter.

1. Whisk flour, sugar, yeast and salt. Add warm milk and eggs; mix to a shaggy dough, then knead in the butter, 8-10 minutes, until smooth and elastic.
2. Cover and rise 60-90 minutes at warm room temperature until doubled.
3. Roll dough 1.2cm thick. Cut 12 rings (8cm cutter, 3cm hole). Re-roll scraps once.
4. Proof rings 30-40 minutes on floured paper until puffy and springy.
5. Heat oil to 175°C. Fry 2-3 at a time, 60-75 seconds per side, until deep golden. Drain on a rack 2 minutes.
6. Glaze: whisk 150g icing sugar, 3 tbsp milk, 1 tsp vanilla and a pinch of salt until smooth.
7. Dip warm donuts, glaze-side down, twist once, set on rack. Eat within a few hours.`;

// Gate bounds from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 1000 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// The competition gate requires 1-1000 characters of non-whitespace UTF-8 text.
// Count code points (not UTF-16 units or bytes) so multi-byte characters like °
// are each counted once, matching the gate's character measure.
function validateRecipe(text: string): number {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`Recipe length ${length} is outside the ${MIN_CHARS}-${MAX_CHARS} character gate.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Recipe must not be only whitespace.");
  }
  return length;
}

const len = validateRecipe(RECIPE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${len} characters).`);
