import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDirectory, { recursive: true });
await writeFile(
  join(outputDirectory, "entry.txt"),
  "Sorry—I burned your monthly API budget overnight. This apology is billable.",
  "utf8",
);
