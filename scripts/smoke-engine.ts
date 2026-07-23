/**
 * Smoke end-to-end du moteur (tsx).
 */
import { answerChat } from "../src/lib/chat/engine";

function section(title: string) {
  console.log("\n===", title, "===");
}

const greet = answerChat("bonjour", [], "particulier");
section("Greeting");
if (greet.intentKind !== "greeting" || !greet.content.toLowerCase().includes("bonjour")) {
  console.error("FAIL greeting", greet.intentKind, greet.content.slice(0, 120));
  process.exit(1);
}
console.log("ok", greet.intentKind);

const q1 = answerChat("Quel est le barème IR 2026 ?", [], "particulier");
section("IR particulier");
console.log("top", q1.entries.map((e) => e.entry.id).join(", "));
console.log("anchors", q1.anchors.map((a) => a.label).join(" | "));
console.log("has optim", q1.content.includes("Optimisations") || q1.content.includes("Arbitrages"));

const hist = [
  {
    id: "u1",
    role: "user" as const,
    content: "Quel est le barème IR 2026 ?",
    timestamp: 1,
  },
  {
    id: "a1",
    role: "assistant" as const,
    content: "…",
    timestamp: 2,
    entries: q1.entries,
  },
];
const q2 = answerChat("et la décote pour un couple ?", hist, "particulier");
section("Follow-up décote");
console.log("top", q2.entries.map((e) => e.entry.id).join(", "));
if (!q2.entries.some((e) => e.entry.id.includes("decote"))) {
  console.error("FAIL: expected décote");
  process.exit(1);
}

const q3 = answerChat(
  "Quels leviers de revue TVA franchise et taux pour un artisan ?",
  [],
  "pro",
);
section("TVA Pro");
console.log("top", q3.entries.map((e) => e.entry.id).join(", "));
console.log("intent", q3.intentKind);
console.log("pro tone", q3.content.includes("Professionnel") || q3.content.includes("Pro"));

const q4 = answerChat("délai de reprise contrôle fiscal", [], "pro");
section("Contrôle LPF");
console.log("top", q4.entries.map((e) => e.entry.id).join(", "));
console.log("statutes", q4.anchors.map((a) => a.ifgId).join(", "));

const q5 = answerChat("optimisations donation enfant", [], "particulier");
section("Optim donation");
console.log("top", q5.entries.map((e) => e.entry.id).join(", "));
console.log(
  "playbook-ish",
  q5.content.includes("Optimisations") || q5.content.includes("donation"),
);

console.log("\nALL SMOKE OK");
