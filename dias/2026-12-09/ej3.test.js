import { test } from "node:test";
import assert from "node:assert/strict";
import { ubicacion } from "./ej3.js";

test("une archivo y línea con dos puntos", () => {
  assert.equal(ubicacion("reporte.js", 3), "reporte.js:3");
});

test("no está hardcodeado", () => {
  assert.equal(ubicacion("app.js", 27), "app.js:27");
});

test("retorna un string (no undefined)", () => {
  assert.equal(typeof ubicacion("x.js", 1), "string");
});
