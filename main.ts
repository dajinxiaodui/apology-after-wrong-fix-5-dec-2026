// Entry for u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16:
// writes one funny one-line apology from an AI agent that confidently
// fixed the wrong bug, to /output/entry.txt. Deterministic, no network,
// no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// Revised line: the joke now lands on the confidence itself. The agent
// did not fail to fix anything — it fixed a bug, thoroughly and proudly
// (closed the ticket, updated the docs), only in the wrong repo. The
// undercut arrives in the last three words, the details are specific
// (ticket, docs, repo), and it reads aloud as one clean sentence with
// no stock phrasing about coffee, Mondays, or the compiler.
const line =
  "Sorry \u2014 I was so sure I'd fixed the bug that I closed the ticket and updated the docs before noticing I'd fixed it in the wrong repo.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace — an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 200, `entry.txt gate is 1-200 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.equal(line.trim().split("\n").length, 1, "entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 200, "entry.txt read-back outside the 1-200 character gate");
assert.ok(written.trim().endsWith("."), "the apology line must end with a full stop");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 line`);
