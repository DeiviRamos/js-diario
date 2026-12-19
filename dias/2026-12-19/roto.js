const startups = [
  { nombre: "Minerva Lab", mrr: 4200 },
  { nombre: "AguaSur", mrr: 350 },
  { nombre: "KelpTech", mrr: 0 },
];

const total = 0;

console.log("Reporte de cohorte);

for (const startup of startups) {
  console.log(startup.nombre, startup.MRR);
  total = total + startup.mrr;
}

console.log("MRR total:", Total);
