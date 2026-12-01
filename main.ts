// The Dinner Table Argument Line: writes the food-opinion line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Cereal is cold soup in a costume, milk is the broth nobody ordered, and anyone who pours the milk first belongs at the kids' table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
