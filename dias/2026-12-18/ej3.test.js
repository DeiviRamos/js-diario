import { test } from "node:test";
import assert from "node:assert";
import { lineaArr } from "./ej3.js";

test("multiplica el MRR por 12", () => {
  assert.strictEqual(lineaArr("AguaSur", 350), "AguaSur: 4200 USD/año");
});

test("MRR en 0", () => {
  assert.strictEqual(lineaArr("KelpTech", 0), "KelpTech: 0 USD/año");
});

test("usa los parámetros, no valores fijos", () => {
  assert.strictEqual(lineaArr("Minerva Lab", 1000), "Minerva Lab: 12000 USD/año");
});
