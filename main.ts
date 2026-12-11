import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine — this laptop still runs the March .env, a cache from 2023, and Node 14 pinned by one undocumented flag; it broke at 3 a.m. while the CTO watched.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
