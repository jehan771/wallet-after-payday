// Your Wallet the Day After Payday: One Honest Line
// Writes a single honest line, in the wallet's own voice, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You promised we'd save this month. Then came $127 sneakers, a Steam sale at 2 a.m., and $50 for your cousin's wedding — I'm now a receipt holder with $5.44.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
