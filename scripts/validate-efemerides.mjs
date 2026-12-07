import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export const fechasAnuales = () => {
  const fechas = [];
  for (let mes = 1; mes <= 12; mes++) {
    const dias = new Date(Date.UTC(2024, mes, 0)).getUTCDate();
    for (let dia = 1; dia <= dias; dia++) fechas.push(`${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`);
  }
  return fechas;
};

// Estructura y cobertura; la comprobación editorial de los hechos sigue siendo necesaria.
export function validarEfemerides(banco) {
  const errores = [];
  const need = (ok, mensaje) => { if (!ok) errores.push(`efemerides.json: ${mensaje}`); };
  const str = (v) => typeof v === 'string' && v.trim().length > 0;
  const fechas = new Set(fechasAnuales());
  const ids = new Set();
  const textos = new Set();
  const cobertura = new Map();
  need(banco?.version === 2, 'versión desconocida');
  need(banco?.idioma === 'es-ES', 'idioma incorrecto');
  need(banco?.licencia === 'CC-BY-SA-4.0', 'falta licencia');
  need(banco?.cobertura?.minimoPorFecha === 1 && banco?.cobertura?.incluye29Febrero === true, 'la cobertura debe exigir al menos una entrada y el 29 de febrero');
  need(banco?.revisionEditorial?.completa === true && banco?.revisionEditorial?.fechas === 366, 'falta revisión editorial anual completa');
  need(Array.isArray(banco?.efemerides), 'falta lista de efemérides');
  for (const [i, e] of (Array.isArray(banco?.efemerides) ? banco.efemerides : []).entries()) {
    const at = `[${i}] ${e?.id ?? '?'}`;
    if (!e || typeof e !== 'object') { need(false, `${at}: entrada inválida`); continue; }
    need(str(e.id) && /^[a-z0-9áéíóúüñ]+(?:-[a-z0-9áéíóúüñ]+)*$/.test(e.id), `${at}: id inválido`);
    need(!ids.has(e.id), `${at}: id repetido`); ids.add(e.id);
    need(fechas.has(e.fecha), `${at}: fecha inexistente (MM-DD)`);
    need(['dia', 'hecho', 'nacimiento'].includes(e.tipo), `${at}: tipo inválido`);
    need(Number.isInteger(e.edad) && e.edad >= 5 && e.edad <= 15, `${at}: edad fuera de 5–15`);
    need(str(e.titulo) && str(e.texto) && str(e.tema) && str(e.dibujo), `${at}: faltan título/texto/tema/dibujo`);
    need(str(e.more) && e.more.length <= 450 && e.texto.length <= 230, `${at}: texto o detalle demasiado largo o vacío`);
    need(str(e.interesInfantil), `${at}: falta interés infantil`);
    if (e.tipo === 'nacimiento') need(['persona-muy-conocida', 'aportacion-comprensible'].includes(e.seleccionInfantil?.criterio) && str(e.seleccionInfantil?.ancla) && str(e.seleccionInfantil?.motivo), `${at}: falta aportación infantil justificada`);
    need(e.tipo === 'dia' ? e.year == null : Number.isInteger(e.year) && e.year >= 1 && e.year <= 2026, `${at}: año incorrecto`);
    if (e.tipo !== 'dia' && e.fecha === '02-29') need(e.year % 4 === 0 && (e.year % 100 !== 0 || e.year % 400 === 0), `${at}: 29 de febrero en año no bisiesto`);
    need(e.fechaReferencia === undefined || e.fechaReferencia === 'UTC', `${at}: referencia temporal desconocida`);
    need(e.calendario === undefined || e.calendario === 'gregoriano', `${at}: calendario desconocido`);
    need(Array.isArray(e.fuentes) && e.fuentes.length > 0, `${at}: faltan fuentes`);
    for (const fuente of Array.isArray(e.fuentes) ? e.fuentes : []) {
      let ok = false;
      try { const u = new URL(fuente); ok = u.protocol === 'https:' && !!u.hostname && !u.username && !u.password; } catch {}
      need(ok, `${at}: URL de fuente inválida`);
    }
    const texto = String(e.texto).normalize('NFC').trim().toLocaleLowerCase('es');
    need(!textos.has(texto), `${at}: texto repetido`); textos.add(texto);
    for (const campo of ['titulo', 'texto', 'more']) {
      need(!/<[^>]*>|https?:\/\//i.test(String(e[campo] ?? '')), `${at}: ${campo} contiene HTML o enlaces (van en fuentes)`);
    }
    cobertura.set(e.fecha, (cobertura.get(e.fecha) ?? 0) + 1);
  }
  for (const fecha of fechas) need((cobertura.get(fecha) ?? 0) >= 1, `${fecha}: necesita al menos una entrada`);
  return errores;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const banco = JSON.parse(readFileSync('efemerides.json', 'utf8'));
  const errores = validarEfemerides(banco);
  if (errores.length) { console.error(errores.join('\n')); process.exitCode = 1; }
  else console.log(`OK: ${banco.efemerides.length} efemérides, al menos una por fecha en los 366 días.`);
}
