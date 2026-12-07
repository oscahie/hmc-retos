import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validarVisuales } from './validate-efemerides-visuales.mjs';
const manifest = JSON.parse(readFileSync(new URL('../efemerides-visuales.json', import.meta.url), 'utf8'));
const bank = JSON.parse(readFileSync(new URL('../efemerides.json', import.meta.url), 'utf8'));
const image = src => readFileSync(new URL('..' + src, import.meta.url));

test('el banco anual tiene imagen local íntegra y atribución para cada ficha', () => assert.deepEqual(validarVisuales(manifest, bank, image), []));
test('detecta IDs desaparecidos, imágenes ausentes y fichas sin ilustrar', () => {
  const m = structuredClone(manifest); m.asociaciones[0].efemerideId = 'hecho-no-existe';
  const errors = validarVisuales(m, bank, () => { throw new Error('missing'); });
  for (const text of ['Efeméride desconocida', 'Falta imagen', 'Efeméride sin imagen']) assert.ok(errors.some(e => e.includes(text)));
});
test('no permite publicar dos recursos para la misma entrada sin resolver la selección', () => {
  const m = structuredClone(manifest); m.asociaciones.push(m.asociaciones[0]);
  assert.ok(validarVisuales(m, bank, image).some(e => e.includes('Asociación duplicada')));
});
test('rechaza rutas remotas, contenido que no es imagen y archivos modificados', () => {
  const m = structuredClone(manifest); m.recursos[0].src = 'https://example.com/image.webp';
  assert.ok(validarVisuales(m, bank, image).some(e => e.includes('Ruta no local')));
  const errors = validarVisuales(manifest, bank, () => Buffer.from('<svg><script>alert(1)</script></svg>'));
  assert.ok(errors.some(e => e.includes('Formato de imagen inválido')));
  assert.ok(errors.some(e => e.includes('Hash de imagen incorrecto')));
});
test('exige declarar la IA y explicar la relación sin perder créditos documentales', () => {
  const m = structuredClone(manifest);
  m.recursos.find(r => r.tipo === 'generated').autor = 'Anónimo';
  m.recursos.find(r => r.tipo === 'photo' && r.licencia !== 'Public domain').licenciaUrl = null;
  m.asociaciones[0].nota = '';
  const errors = validarVisuales(m, bank, image);
  for (const text of ['declaración de IA', 'Falta origen o licencia', 'Falta relación explicada']) assert.ok(errors.some(e => e.includes(text)));
});
