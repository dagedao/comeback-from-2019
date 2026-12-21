// Snooze excuse entry: publish the one-liner to /output, then exit at once
// (the grader expects a short-lived program, never a server).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.txt"), "/output/entry.txt");
