import { test } from "node:test";
import assert from "node:assert";
import { etiqueta } from "./ej4.js";

test("devuelve un string", () => {
  assert.strictEqual(typeof etiqueta("AguaSur", 1500), "string");
});

test("formato Nombre: $mrr", () => {
  assert.strictEqual(etiqueta("AguaSur", 1500), "AguaSur: $1500");
});

test("funciona con otra startup", () => {
  assert.strictEqual(etiqueta("KelpTech", 900), "KelpTech: $900");
});
