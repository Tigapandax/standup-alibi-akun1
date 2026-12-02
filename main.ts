import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed standup — my smart lock updated overnight and now only opens for my cat, who has been holding me hostage for tuna since 6 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
