import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Whisk a jammy egg yolk with Kewpie mayo, then stir it into the steaming broth off the heat until silky, golden and rich enough to coat every springy strand like tonkotsu.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
