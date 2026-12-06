import { test } from "node:test";
import assert from "node:assert/strict";
import { etiquetaCohorte } from "./ej1.js";

test("arma la etiqueta con nombre y cohorte", () => {
  assert.equal(etiquetaCohorte("Minerva Lab", "2026-B"), "Minerva Lab [2026-B]");
});

test("funciona con otros datos (no está hardcodeado)", () => {
  assert.equal(etiquetaCohorte("KelpTech", "2026-A"), "KelpTech [2026-A]");
});

test("retorna un string (no undefined)", () => {
  assert.equal(typeof etiquetaCohorte("AguaSur", "2026-B"), "string");
});
