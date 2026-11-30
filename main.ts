import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// THE 1 KG DONUT — Ibu Sari.
// Baker's math (on 1000 g flour): milk 52% + eggs 10% = 62% hydration,
// instant yeast 1.2%, salt 1.6%. Yields about 36 donuts.
const recipe = `THE 1 KG DONUT — Ibu Sari

At 5 a.m., Ibu Sari's oil was already shimmering. "Donuts are patience you can eat," she said.

DOUGH: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar, 16 g salt, 2 eggs (100 g), 520 g milk, 80 g butter.

1. Whisk dry ingredients. Add eggs and milk at 38°C; knead 12 minutes until silky, then butter 5 more. Stretch thin — it must not tear.
2. Cover; proof 60–90 min at 28°C until doubled — a poke should spring back slowly.
3. Roll 1.5 cm thick, cut 8 cm rings, rest 30 min until puffy.
4. Fry at 175°C, 70 s a side, until deep gold. Drain on a wire rack — never paper, or the crust goes limp.

TOPPINGS: (1) Gula aren glaze: melt 180 g palm sugar in 60 ml milk, brush on warm. (2) Cinnamon sugar: toss hot donuts in 150 g sugar + 2 tsp cinnamon.

TIPS: (1) Hold oil at 175°C with a thermometer — cool oil makes greasy donuts. (2) Fry four at a time so heat holds. (3) Eat within 4 hours; warm 10 s to soften.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
