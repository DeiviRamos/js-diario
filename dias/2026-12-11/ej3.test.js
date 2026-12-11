import { test } from "node:test";
import assert from "node:assert/strict";
import { dondeExiste } from "./ej3.js";

test("APIs solo de Node", () => {
  assert.equal(dondeExiste("process"), "node");
  assert.equal(dondeExiste("fs"), "node");
});

test("APIs solo del navegador", () => {
  assert.equal(dondeExiste("window"), "navegador");
  assert.equal(dondeExiste("document"), "navegador");
  assert.equal(dondeExiste("localStorage"), "navegador");
});

test("APIs de ambos", () => {
  assert.equal(dondeExiste("console"), "ambos");
  assert.equal(dondeExiste("setTimeout"), "ambos");
  assert.equal(dondeExiste("fetch"), "ambos");
});

test("algo desconocido", () => {
  assert.equal(dondeExiste("pikachu"), "no sé");
});
