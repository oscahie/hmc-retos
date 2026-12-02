// Comprueba que todo el contenido está bien formado. Uso: node scripts/validate.mjs
import { readFileSync, readdirSync } from 'node:fs';

const errors = [];
const read = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { errors.push(`${p}: no es JSON válido (${e.message})`); return null; } };
const str = (v) => typeof v === 'string' && v.trim() !== '';
const need = (ok, msg) => { if (!ok) errors.push(msg); };

// Saber: saber/nivel-N.json
const levels = readdirSync('saber').filter((f) => /^nivel-\d+\.json$/.test(f)).sort();
need(levels.length > 0, 'saber/: no hay ningún nivel-N.json');
levels.forEach((f, i) => {
  const p = `saber/${f}`, d = read(p);
  if (!d) return;
  need(f === `nivel-${i + 1}.json`, `${p}: los niveles deben ir seguidos desde nivel-1`);
  need(d.nivel === i + 1, `${p}: "nivel" debe ser ${i + 1}`);
  need(str(d.nombre), `${p}: falta "nombre"`);
  need(Array.isArray(d.preguntas) && d.preguntas.length >= 7, `${p}: hacen falta al menos 7 preguntas`);
  const seen = new Set();
  (d.preguntas ?? []).forEach((q, j) => {
    const at = `${p} pregunta ${j + 1} («${q.pregunta ?? '?'}»)`;
    need(str(q.pregunta), `${at}: falta "pregunta"`);
    need(str(q.correcta), `${at}: falta "correcta"`);
    need(Array.isArray(q.incorrectas) && q.incorrectas.length === 3 && q.incorrectas.every(str), `${at}: "incorrectas" debe tener 3 textos`);
    need(new Set([q.correcta, ...(q.incorrectas ?? [])]).size === 4, `${at}: hay opciones repetidas`);
    need(str(q.explicacion), `${at}: falta "explicacion"`);
    need(!seen.has(q.pregunta), `${at}: pregunta repetida`);
    seen.add(q.pregunta);
  });
});

// Inglés
const en = read('ingles.json');
if (en) for (const k of ['vocabulario', 'colores']) {
  need(Array.isArray(en[k]) && en[k].length >= 8, `ingles.json: "${k}" necesita al menos 8 palabras`);
  (en[k] ?? []).forEach((w, j) => need(str(w.dibujo) && str(w.es) && str(w.en), `ingles.json ${k}[${j}]: faltan dibujo/es/en`));
  need(new Set((en[k] ?? []).map((w) => w.en)).size === (en[k] ?? []).length, `ingles.json: palabras en inglés repetidas en "${k}"`);
}

// Lógica
const lo = read('logica.json');
if (lo) {
  need(Array.isArray(lo.grupos) && lo.grupos.length >= 3, 'logica.json: hacen falta al menos 3 grupos');
  need((lo.grupos ?? []).filter((g) => g.facil).length >= 2, 'logica.json: hacen falta al menos 2 grupos "facil"');
  (lo.grupos ?? []).forEach((g, j) => need(str(g.nombre) && Array.isArray(g.dibujos) && g.dibujos.length >= 4, `logica.json grupos[${j}]: nombre y al menos 4 dibujos`));
  need(Array.isArray(lo.parejas) && lo.parejas.length >= 4, 'logica.json: hacen falta al menos 4 parejas');
  (lo.parejas ?? []).forEach((x, j) => need(str(x.a) && str(x.b) && str(x.relacion), `logica.json parejas[${j}]: faltan a/b/relacion`));
}

// Curiosidades
const cu = read('curiosidades.json');
if (cu) {
  need(Array.isArray(cu.curiosidades) && cu.curiosidades.length >= 4, 'curiosidades.json: hacen falta al menos 4');
  (cu.curiosidades ?? []).forEach((c, j) => need(str(c.dibujo) && str(c.texto), `curiosidades.json [${j}]: faltan dibujo/texto`));
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${levels.length} niveles de Saber, inglés, lógica y curiosidades.`);
