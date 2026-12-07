import { validarVisuales } from './validate-efemerides-visuales.mjs';
// Comprueba que todo el contenido está bien formado. Uso: node scripts/validate.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { validarEfemerides } from './validate-efemerides.mjs';

const errors = [];
const read = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { errors.push(`${p}: no es JSON válido (${e.message})`); return null; } };
const str = (v) => typeof v === 'string' && v.trim() !== '';
const need = (ok, msg) => { if (!ok) errors.push(msg); };

// Bancos de preguntas: retos.json lista las carpetas; cada una tiene nivel-1.json … nivel-N.json
const retos = read('retos.json');
const ids = new Set();
need(Array.isArray(retos?.bancos) && retos.bancos.length > 0, 'retos.json: falta la lista "bancos"');
let total = 0;
const everywhere = new Map(); // pregunta normalizada → fichero, para detectar repetidas entre niveles y bancos
for (const b of retos?.bancos ?? []) {
  const at = `retos.json banco «${b.id ?? '?'}»`;
  need(str(b.id) && /^[a-z0-9-]+$/.test(b.id), `${at}: "id" en minúsculas y guiones (es el nombre de la carpeta)`);
  need(!ids.has(b.id), `${at}: id repetido`); ids.add(b.id);
  need(str(b.nombre) && str(b.icono), `${at}: faltan "nombre" o "icono"`);
  need(Number.isInteger(b.niveles) && b.niveles > 0, `${at}: "niveles" debe ser un número`);
  let files = [];
  try { files = readdirSync(b.id).filter((f) => /^nivel-\d+\.json$/.test(f)); } catch { errors.push(`${at}: no existe la carpeta ${b.id}/`); }
  if (b.tipo !== undefined) need(b.tipo === 'vocabulario', `${at}: "tipo" solo puede ser "vocabulario"`);
  if (b.tipo === 'vocabulario') need(str(b.idioma), `${at}: falta "idioma" (por ejemplo "inglés")`);
  const words = new Map();
  need(files.length === b.niveles, `${at}: dice ${b.niveles} niveles pero hay ${files.length} ficheros nivel-N.json`);
  for (let n = 1; n <= b.niveles; n++) {
    const p = `${b.id}/nivel-${n}.json`, d = read(p);
    if (!d) continue;
    need(d.nivel === n, `${p}: "nivel" debe ser ${n}`);
    need(str(d.nombre), `${p}: falta "nombre"`);
    if (b.tipo === 'vocabulario') {
      // Listas de palabras: la app hace las preguntas y los repasos.
      need(Array.isArray(d.palabras) && d.palabras.length >= 8, `${p}: hacen falta al menos 8 palabras`);
      (d.palabras ?? []).forEach((w, j) => {
        const at = `${p} palabra ${j + 1} («${w.palabra ?? '?'}»)`;
        need(str(w.es) && str(w.palabra), `${at}: faltan "es" o "palabra"`);
        const k = String(w.palabra).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
        if (words.has(k)) errors.push(`${at}: ya está en ${words.get(k)}`); else words.set(k, p);
      });
      total += d.palabras?.length ?? 0;
      continue;
    }
    need(Array.isArray(d.preguntas) && d.preguntas.length >= 7, `${p}: hacen falta al menos 7 preguntas`);
    const seen = new Set();
    (d.preguntas ?? []).forEach((q, j) => {
      const at = `${p} pregunta ${j + 1} («${q.pregunta ?? '?'}»)`;
      need(str(q.pregunta), `${at}: falta "pregunta"`);
      need(str(q.correcta), `${at}: falta "correcta"`);
      need(Array.isArray(q.incorrectas) && q.incorrectas.length >= 1 && q.incorrectas.length <= 3 && q.incorrectas.every(str), `${at}: "incorrectas" debe tener de 1 a 3 textos`);
      need(new Set([q.correcta, ...(q.incorrectas ?? [])]).size === 1 + (q.incorrectas ?? []).length, `${at}: hay opciones repetidas`);
      need(str(q.explicacion), `${at}: falta "explicacion"`);
      need(!seen.has(q.pregunta), `${at}: pregunta repetida`);
      seen.add(q.pregunta);
      const key = String(q.pregunta).toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
      if (everywhere.has(key) && everywhere.get(key) !== p) errors.push(`${at}: ya está en ${everywhere.get(key)}`);
      else everywhere.set(key, p);
    });
    total += d.preguntas?.length ?? 0;
  }
}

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
  (cu.curiosidades ?? []).forEach((c, j) => need(str(c.dibujo) && str(c.texto) && (c.edad === undefined || Number.isInteger(c.edad)), `curiosidades.json [${j}]: faltan dibujo/texto (edad, si está, es un número)`));
}

// Banco anual de información (no se registra como banco de preguntas en retos.json).
const ef = read('efemerides.json');
errors.push(...validarEfemerides(ef));

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const visualErrors = validarVisuales(read('efemerides-visuales.json'), ef, src => readFileSync(new URL('../' + src.slice(1), import.meta.url)));
if (visualErrors.length) { console.error(visualErrors.join('\n')); process.exit(1); }
console.log(`OK: ${retos.bancos.length} bancos con ${total} preguntas y palabras, ${cu.curiosidades.length} curiosidades, inglés, lógica y ${ef.efemerides.length} efemérides.`);
