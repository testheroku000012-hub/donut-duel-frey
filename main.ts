import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `FLUFFY HIGH-PROTEIN DONUTS — 1 kg flour, 24 donuts. Soft, pillowy, golden. Mix: 1000 g high-protein flour, 11 g instant yeast (1.1%), 120 g sugar, 15 g salt (1.5%), 2 eggs, 400 ml warm milk, 100 ml warm water, 1 tsp vanilla (hydration ~57%). Knead 10–12 min, add 80 g butter, knead to windowpane (stretches thin). Rest 10 min, then proof 60 min at 28°C until doubled. Divide into 24 balls (~75 g), poke holes, rest 15 min, proof 30–40 min — poke test: dough springs back slowly. Fry at 170–175°C, 60–75 sec per side, until golden. Drain on a rack 2 min. TOPPINGS: (1) Vanilla glaze: 150 g icing sugar + 3 tbsp milk + ½ tsp vanilla. (2) Choc glaze: 150 g dark chocolate + 20 g butter, melted, + sprinkles. TIPS: (1) Keep oil 170–175°C with a thermometer — cooler oil makes greasy donuts. (2) Never over-proof; the poke test is your guide — over-proofed donuts collapse and soak up oil. (3) Rest the dough to relax strong gluten — that's the secret to staying soft. No extra flour while kneading.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} chars)`);
