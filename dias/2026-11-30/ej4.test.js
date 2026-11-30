import { test } from "node:test";
import assert from "node:assert/strict";
import { resumenCohorte } from "./ej4.js";

test("formatea una cohorte con startups", () => {
  assert.equal(resumenCohorte("2026-B", 4), "Cohorte 2026-B: 4 startups");
});

test("funciona con 0 startups", () => {
  assert.equal(resumenCohorte("2027-A", 0), "Cohorte 2027-A: 0 startups");
});

test("retorna un string (no lo imprime)", () => {
  assert.equal(typeof resumenCohorte("2026-B", 12), "string");
});
