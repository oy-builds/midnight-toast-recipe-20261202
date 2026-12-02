import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Honey-Soy Butter Toast

One thick slice of white bread. Spread it thick with butter, then toast until the edges turn golden and crisp.

While it is still steaming, drizzle over 1 teaspoon honey, then half a teaspoon of soy sauce. The heat melts them into a sticky, salty-sweet glaze that soaks into the crumb. Finish with a pinch of chilli flakes.

First bite: buttery crunch, warm honey, a whisper of soy umami, then a slow chilli glow at the back of your throat. Sweet, salty, gone in four bites — and you are back in bed by 12:05.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
