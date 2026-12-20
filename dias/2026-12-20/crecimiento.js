// crecimiento.js: compara el MRR de este mes con el del mes anterior
const META = 1000;

const startups = [
  { nombre: "AguaSur", mrr: 1500, mrrAnterior: 1200 },
  { nombre: "KelpTech", mrr: 900, mrrAnterior: 900 },
  { nombre: "Minerva Lab", mrr: 4200 },
];

function f(s) {
  if (s.mrrAnterior === undefined) {
    return "nueva";
  }
  return s.mrr - s.mrrAnterior;
}

console.log("Crecimiento de MRR, meta:", META);

for (const startup of startups) {
  const cambio = f(startup);
  console.log(startup.nombre + ":", cambio);
}
