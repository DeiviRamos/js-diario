import { test } from "node:test";
import assert from "node:assert/strict";
import { lineaReporte } from "./ej3.js";

test("arma la línea con mensual y anual", () => {
  assert.equal(lineaReporte("SolarNorte", 1800), "SolarNorte: 1800 mensual, 21600 anual");
});

test("no está hardcodeado: funciona con otros datos", () => {
  assert.equal(lineaReporte("AguaSur", 350), "AguaSur: 350 mensual, 4200 anual");
});

test("MRR 0 también funciona", () => {
  assert.equal(lineaReporte("KelpTech", 0), "KelpTech: 0 mensual, 0 anual");
});

test("retorna un string (no undefined)", () => {
  assert.equal(typeof lineaReporte("CobreData", 9500), "string");
});
