// Déclaration volontairement « large » : évite que TypeScript n'infère le type
// littéral complet des gros fichiers JSON de la base de connaissances
// (explosion de types qui figeait tsc pendant plusieurs minutes).
// Le cast vers KbDomain est fait dans src/lib/kb.ts.
declare module "*.json" {
  const value: unknown;
  export default value;
}
