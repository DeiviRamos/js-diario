import { test } from "node:test";
import assert from "node:assert";
import { mrrPromedio } from "./metricas.js";

test("promedia el mrr de varias startups", () => {
  const lista = [
    { nombre: "Minerva Lab", mrr: 4200 },
    { nombre: "AguaSur", mrr: 300 },
    { nombre: "KelpTech", mrr: 0 },
  ];
  assert.strictEqual(mrrPromedio(lista), 1500);
});

test("con una sola startup devuelve su mrr", () => {
  assert.strictEqual(mrrPromedio([{ nombre: "AguaSur", mrr: 350 }]), 350);
});

test("lista vacía devuelve 0", () => {
  assert.strictEqual(mrrPromedio([]), 0);
});
