import { test } from "node:test";
import assert from "node:assert";
import { etiquetaMrr } from "./ej4.js";

test("AguaSur, 1500", () => {
  assert.strictEqual(etiquetaMrr("AguaSur", 1500), "AguaSur: 1500");
});

test("MinaData, 0", () => {
  assert.strictEqual(etiquetaMrr("MinaData", 0), "MinaData: 0");
});

test("devuelve un string", () => {
  assert.strictEqual(typeof etiquetaMrr("X", 1), "string");
});
