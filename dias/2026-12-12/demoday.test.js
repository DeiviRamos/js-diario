import { test } from "node:test";
import assert from "node:assert/strict";
import { etiqueta, mrrTotal, startups } from "./demoday.js";

test("etiqueta arma el string de una startup", () => {
  assert.equal(etiqueta({ nombre: "AguaSur", etapa: "seed", mrr: 350 }), "AguaSur (seed) — MRR 350");
  assert.equal(etiqueta({ nombre: "KelpTech", etapa: "pre-seed", mrr: 0 }), "KelpTech (pre-seed) — MRR 0");
});

test("mrrTotal suma todos los mrr", () => {
  assert.equal(mrrTotal(startups), 15050);
});

test("mrrTotal de un array vacío es 0", () => {
  assert.equal(mrrTotal([]), 0);
});

test("mrrTotal no modifica el array", () => {
  const copia = [{ nombre: "X", etapa: "seed", mrr: 10 }];
  mrrTotal(copia);
  assert.equal(copia.length, 1);
});
