import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `FLUFFY HIGH-PROTEIN DONUTS — 1 kg flour, 24 pieces

Ingredients: 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 large eggs, 450 ml warm milk, 100 ml water, 80 g soft butter, oil for frying.

1. Mix flour, yeast, sugar and salt. Add eggs, milk and water; knead 10–12 minutes until smooth. Knead in the butter 5 minutes more.
2. Cover and proof 60–90 minutes in a warm place until doubled.
3. Roll the dough 1.5 cm thick, cut 24 rings, then rest 30–40 minutes until puffy.
4. Fry in oil at 170–175°C, 60–90 seconds per side, until golden. Drain on a rack.

Toppings: (a) Vanilla glaze — whisk 150 g icing sugar with 3 tbsp milk and 1 tsp vanilla; dip warm donuts. (b) Chocolate glaze — melt 150 g dark chocolate with 30 g butter and 2 tbsp milk; dip and sprinkle.

Tips: 1) Hold the oil at 170–175°C; cooler oil soaks in and makes greasy donuts. 2) Do not over-proof — a gentle poke should spring back slowly. 3) Fry in small batches and store airtight so they stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
