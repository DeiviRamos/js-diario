import { test } from "node:test";
import assert from "node:assert";
import { mrrDe } from "./ej2.js";

test("retorna el mrr de una startup", () => {
  assert.strictEqual(mrrDe({ nombre: "AguaSur", mrr: 350 }), 350);
});

test("sumar dos llamadas da un número (no NaN)", () => {
  const total = mrrDe({ nombre: "Minerva Lab", mrr: 4200 }) + mrrDe({ nombre: "AguaSur", mrr: 350 });
  assert.strictEqual(total, 4550);
});
