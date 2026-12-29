import { test } from "node:test";
import assert from "node:assert";
import { etiquetaDesdeArgs } from "./ej3.js";

test("devuelve un string", () => {
  assert.strictEqual(typeof etiquetaDesdeArgs(["node", "/app/reporte.js", "AguaSur", "1500"]), "string");
});

test("usa la posición 2 (nombre) y la 3 (mrr)", () => {
  assert.strictEqual(etiquetaDesdeArgs(["node", "/app/reporte.js", "AguaSur", "1500"]), "AguaSur: $1500");
});

test("funciona con otra startup", () => {
  assert.strictEqual(etiquetaDesdeArgs(["node", "/app/reporte.js", "KelpTech", "900"]), "KelpTech: $900");
});
