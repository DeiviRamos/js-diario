import { test } from "node:test";
import assert from "node:assert";
import { etiqueta } from "./ej3.js";

test("mrr 0", () => {
  assert.strictEqual(etiqueta("KelpTech", 0), "KelpTech (0 USD)");
});

test("mrr con nombre de dos palabras", () => {
  assert.strictEqual(etiqueta("Minerva Lab", 4200), "Minerva Lab (4200 USD)");
});

test("devuelve un string (return, no console.log)", () => {
  assert.strictEqual(typeof etiqueta("AguaSur", 350), "string");
});
