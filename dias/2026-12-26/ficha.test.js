import { test } from "node:test";
import assert from "node:assert";
import { fichaStartup } from "./ficha.js";

test("arma la ficha de AguaSur", () => {
  assert.strictEqual(fichaStartup("AguaSur", 350), "AguaSur: 350 USD");
});

test("funciona con otra startup", () => {
  assert.strictEqual(fichaStartup("Minerva Lab", 4200), "Minerva Lab: 4200 USD");
});

test("MRR 0 también se muestra", () => {
  assert.strictEqual(fichaStartup("KelpTech", 0), "KelpTech: 0 USD");
});

test("devuelve un string (no imprime y devuelve undefined)", () => {
  assert.strictEqual(typeof fichaStartup("X", 1), "string");
});
