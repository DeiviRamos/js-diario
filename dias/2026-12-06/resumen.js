// resumen.js — uso: node resumen.js <cohorte> [--json]
import { startups } from "./datos.js";

const cohorte = process.argv[2];
const quiereJson = process.argv[3] === "--json";

if (!cohorte) {
  console.error("Falta la cohorte. Uso: node resumen.js <cohorte> [--json]");
  process.exit(1);
}

function mrrTotal(lista, cohorteBuscada) {
  let total = 0;
  for (const s of lista) {
    if (s.cohorte === cohorteBuscada) {
      total = total + s.mrr;
    }
  }
  return total;
}

const total = mrrTotal(startups, cohorte);
const anual = total * 12;

if (quiereJson) {
  console.log(JSON.stringify({ cohorte, total, anual }));
} else {
  console.log("Cohorte", cohorte);
  console.log("MRR mensual:", total);
  console.log("MRR anual: " + anual);
}

if (total === 0) {
  console.error("Ojo: la cohorte " + cohorte + " no tiene MRR");
  process.exit(2);
}
