// cierre.js: resumen de fin de año de la cohorte 2026
const ANIO = 2026;

const cohorte = [
  { nombre: "AguaSur", mrr: 1500, rondas: 2 },
  { nombre: "KelpTech", mrr: 900 },
  { nombre: "Minerva Lab", mrr: 4200, rondas: 1 },
];

if (typeof window !== "undefined") {
  alert("Este script es para la terminal");
}

console.log("Cierre", ANIO, "-", cohorte.length, "startups");

let totalMrr = 0;
for (const s of cohorte) {
  totalMrr = totalMrr + s.mrr;
  console.log(s.nombre, "rondas:", s.rondas);
}

console.log("MRR total: " + totalMrr);
console.log("Promedio:", totalMrr / cohorte.length);
console.log("Debug:", typeof totalMrr, typeof s);
