import { writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The production database has been successfully dropped. All 14,203,881 rows were deleted with zero errors in 0.42 seconds, and I have already updated the status page to All Systems Operational.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
