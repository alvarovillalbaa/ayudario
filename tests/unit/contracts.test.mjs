import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validate, selectAlerts, euros, fmt } from "../../contratos/lib/catalog.mjs";

const data = JSON.parse(readFileSync(new URL("../../contratos/data/alertas.json", import.meta.url)));

test("T1 · the published register has valid dates, unique routes and attributed sources", () => {
  validate(data);
});

// T2 · synthetic documents, no network requests.
const example = {
  id: "muestra", titulo: "Instalación eléctrica", organo: "Órgano de prueba",
  expediente: "X/2030", lote: null, nivel: "Local", territorio: "Aragón",
  procedimiento: "Abierto", senal: "unica", estado: "Adjudicado",
  publicado: "2030-03-20", importe: 12000, concepto: "Oferta sin IVA",
  ofertas: 1, hecho: "Una oferta", contexto: "Ejemplo", pendiente: "Ver pliegos",
  fuentes: [{ nombre: "Anuncio", url: "https://example.org/1", localizador: "Página 1" }],
  revisado: "2030-03-21"
};
const other = { ...example, id: "muestra-2", lote: "2", senal: "desierto", ofertas: 0,
  publicado: "2030-03-21", importe: null };
const register = (...alertas) => ({ revision: "2030-03-22", cobertura: "Prueba", alertas });

test("T2 · filters combine text without accents, file number, territory, level, lot and signal", () => {
  const rows = [example, other];
  assert.deepEqual(selectAlerts(rows, { q: "electrica X/2030 organo", nivel: "Local",
    territorio: "Aragón", senal: "unica" }), [example]);
  assert.deepEqual(selectAlerts(rows, { q: "LOTE 2" }), [other]);
  assert.deepEqual(selectAlerts(rows, { territorio: "Andalucía" }), []);
  assert.deepEqual(selectAlerts(rows, { nivel: "Estatal" }), []);
  assert.deepEqual(selectAlerts(rows, { q: "xyz" }), []);
});

test("T2 · preserve the input, order dates and distinguish a missing amount from zero", () => {
  const rows = [example, other];
  assert.deepEqual(selectAlerts(rows), [other, example]);
  assert.deepEqual(selectAlerts(rows, { orden: "antiguas" }), [example, other]);
  assert.deepEqual(selectAlerts(rows, { orden: "importe" }), [example, other]);
  assert.deepEqual(rows, [example, other]);
  assert.notEqual(euros(0), euros(null));
  assert.match(fmt("2030-03-01"), /^1 mar/);
});

test("T2 · reject duplicate lots, reserved routes, false dates and unsupported claims", () => {
  validate(register(example, other));
  validate(register({ ...other, ofertas: null }));
  assert.throws(() => validate(register(example, example)), /id/);
  assert.throws(() => validate(register(example, { ...example, id: "otro" })), /duplicados/);
  for (const patch of [
    { id: "../etc" }, { id: "metodologia" }, { nivel: "Otros" }, { senal: "toString" },
    { publicado: "2030-02-29" }, { revisado: "2030-03-23" }, { revisado: "2030-03-19" },
    { importe: -5 }, { ofertas: null }, { ofertas: 0 }, { ofertas: 1.5 }, { pendiente: " " },
    { fuentes: [] }, { fuentes: [{ ...example.fuentes[0], url: "javascript:void(0)" }] },
    { fuentes: [{ ...example.fuentes[0], localizador: "" }] }
  ]) assert.throws(() => validate(register({ ...example, ...patch })), /Ficha/);
});
