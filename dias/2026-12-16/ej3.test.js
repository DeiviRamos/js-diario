import { test } from "node:test";
import assert from "node:assert";
import { describir } from "./ej3.js";

test("arma el texto con nombre y mrr", () => {
  assert.strictEqual(describir({ nombre: "Minerva Lab", mrr: 4200 }), "Minerva Lab: 4200 USD");
});

test("mrr 0 también se muestra", () => {
  assert.strictEqual(describir({ nombre: "KelpTech", mrr: 0 }), "KelpTech: 0 USD");
});

test("devuelve un string (no imprime y retorna undefined)", () => {
  assert.strictEqual(typeof describir({ nombre: "AguaSur", mrr: 350 }), "string");
});
