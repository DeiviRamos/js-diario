// Paso 3: refactoriza. Funciona, pero mezcla calcular con mostrar.
import { mrrTotal } from "./mrr.js";

const startups = [
  { nombre: "AguaSur", mrr: 1500 },
  { nombre: "KelpTech", mrr: 600 },
  { nombre: "Minerva Lab", mrr: 4200 },
];

function f(a) {
  let t = 0;
  for (const x of a) {
    t = t + x.mrr;
    console.log("debug", t);
  }
  console.log("MRR total: $" + t);
}

f(startups);
