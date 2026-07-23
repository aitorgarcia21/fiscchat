/**
 * Smoke checks corpus FiscChat (node, sans build).
 * Usage: node scripts/verify-corpus.mjs
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const mustExist = [
  "src/lib/chat/engine.ts",
  "src/lib/chat/compose.ts",
  "src/lib/chat/intent.ts",
  "src/lib/chat/audience.ts",
  "src/data/corpus/statute-anchors.ts",
  "src/data/corpus/case-law.ts",
  "src/data/corpus/playbooks.ts",
  "src/data/corpus/currency.ts",
  "src/data/kb/ir.ts",
  "src/data/kb/tva.ts",
  "src/data/kb/is.ts",
  "src/data/kb/patrimoine.ts",
  "src/data/kb/controle.ts",
  "src/data/kb/bofip.ts",
];

let ok = true;
for (const rel of mustExist) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) {
    console.error("MISSING", rel);
    ok = false;
  }
}

// Count kb ids
let total = 0;
for (const f of ["ir", "is", "tva", "patrimoine", "controle", "bofip"]) {
  const t = fs.readFileSync(path.join(root, `src/data/kb/${f}.ts`), "utf8");
  const n = [...t.matchAll(/"id":\s*"/g)].length;
  total += n;
  console.log(`kb/${f}: ${n} entries`);
}
console.log("kb total:", total);

const statutes = fs.readFileSync(
  path.join(root, "src/data/corpus/statute-anchors.ts"),
  "utf8",
);
const nStat = [...statutes.matchAll(/ifgId:/g)].length;
const cases = fs.readFileSync(path.join(root, "src/data/corpus/case-law.ts"), "utf8");
const nCase = [...cases.matchAll(/ifgId:/g)].length;
const pb = fs.readFileSync(path.join(root, "src/data/corpus/playbooks.ts"), "utf8");
const nPb = [...pb.matchAll(/id: "pb-/g)].length;
console.log("statute anchors:", nStat);
console.log("case law:", nCase);
console.log("playbooks:", nPb);

if (!ok || total < 50 || nStat < 10 || nPb < 5) {
  console.error("VERIFY FAIL");
  process.exit(1);
}
console.log("VERIFY OK");
