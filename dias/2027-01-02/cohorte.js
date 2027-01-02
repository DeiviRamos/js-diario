// Mini proyecto 2027-01-02 — Paso 1: NO lo corras antes de predecir.
// Uso: node dias/2027-01-02/cohorte.js Verano2027
const cohorte = process.argv[2];
const startups = [
  { nombre: "AguaSur", mrr: 1500 },
  { nombre: "KelpTech", mrr: 600 },
  { nombre: "Minerva Lab", mrr: 4200 },
];

console.log("Cohorte:", cohorte);
console.log("Startups:", startups.length, "inscritas");
console.log(typeof document, typeof process);
console.log(startups[0].pais);
