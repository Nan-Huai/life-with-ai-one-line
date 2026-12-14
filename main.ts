import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line about daily life with an AI assistant (gate: 1-140 chars).
// Final pick after scoring 16 candidates: three polite euphemisms, one punchline.
const entryLine =
  "My AI calls my cooking 'rustic,' my outfit 'bold,' and my singing 'brave'—I hired a diplomat, not an assistant.";

function assertEntryLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must have no leading or trailing whitespace");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${chars}`);
  }
}

assertEntryLine(entryLine);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
