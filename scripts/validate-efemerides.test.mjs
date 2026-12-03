import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validarEfemerides } from './validate-efemerides.mjs';
const original = JSON.parse(readFileSync(new URL('../efemerides.json', import.meta.url), 'utf8'));
const cambiar = (fn) => { const b = structuredClone(original); fn(b); return validarEfemerides(b); };

test('el catálogo cumple el contrato y cubre los 366 días', () => assert.deepEqual(validarEfemerides(original), []));
test('no permite perder cobertura diaria ni el día bisiesto', () => {
  for (const fecha of ['07-13', '02-29']) assert.ok(cambiar(b => { b.efemerides = b.efemerides.filter(e => e.fecha !== fecha); }).some(e => e.includes(fecha)));
});
test('dos copias del mismo hecho no cuentan como dos opciones válidas', () => {
  const errores = cambiar(b => b.efemerides.push(structuredClone(b.efemerides[0])));
  assert.ok(errores.some(e => e.includes('id repetido')));
  assert.ok(errores.some(e => e.includes('texto repetido')));
});
test('rechaza fechas imposibles, incluso en los siglos no bisiestos', () => {
  assert.ok(cambiar(b => { b.efemerides[0].fecha = '04-31'; }).some(e => e.includes('fecha inexistente')));
  assert.ok(cambiar(b => { const e = b.efemerides.find(e => e.fecha === '02-29'); e.tipo = 'hecho'; e.year = 1900; }).some(e => e.includes('no bisiesto')));
});
test('exige edad, fuente HTTPS y texto sin HTML también en el detalle', () => {
  const errores = cambiar(b => { const e = b.efemerides[0]; e.edad = 3; e.fuentes = ['javascript:alert(1)']; e.more = '<script>alert(1)</script>'; });
  for (const fragmento of ['edad', 'URL', 'more']) assert.ok(errores.some(e => e.includes(fragmento)));
  assert.ok(cambiar(b => { b.efemerides[0].fuentes = []; }).some(e => e.includes('faltan fuentes')));
});
test('un catálogo ausente produce errores legibles', () => assert.ok(validarEfemerides(null).length > 0));
