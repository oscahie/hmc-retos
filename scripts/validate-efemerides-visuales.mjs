import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Validate the reviewed offline catalogue, including coverage and asset integrity. */
export function validarVisuales(manifiesto, banco, leerImagen) {
  const errores = [];
  const need = (ok, msg) => { if (!ok) errores.push(msg); };
  const str = v => typeof v === 'string' && v.trim().length > 0;
  const https = v => typeof v === 'string' && /^https:\/\//.test(v);
  const entradas = new Set((banco?.efemerides ?? []).map(e => e.id));
  const recursos = new Map(), asociaciones = new Set(), usados = new Set();
  need(manifiesto?.version === 2, 'Versión visual desconocida');
  need(manifiesto?.estado === 'revision-anual-completa', 'Falta revisión anual completa');
  need(Array.isArray(manifiesto?.recursos) && manifiesto.recursos.length > 0, 'Faltan recursos');
  need(Array.isArray(manifiesto?.asociaciones) && manifiesto.asociaciones.length > 0, 'Faltan asociaciones');
  for (const r of manifiesto?.recursos ?? []) {
    need(str(r.id) && !recursos.has(r.id), `Recurso duplicado o sin ID: ${r.id}`);
    recursos.set(r.id, r);
    const local = /^\/descubre\/editorial\/banco\/[a-f0-9]{24}\.(webp|gif)$/.test(r.src);
    need(local, `Ruta no local o inválida: ${r.id}`);
    need(['photo', 'artwork', 'document', 'diagram', 'illustration', 'generated'].includes(r.tipo), `Tipo visual desconocido: ${r.id}`);
    need(str(r.alt) && str(r.titulo) && str(r.autor) && str(r.licencia), `Falta texto alternativo o atribución: ${r.id}`);
    need(r.tipo === 'generated' || (https(r.origen) && (https(r.licenciaUrl) || r.licencia === 'Public domain')), `Falta origen o licencia: ${r.id}`);
    if (r.tipo === 'generated') need(/generada con IA/.test(r.autor), `Falta declaración de IA: ${r.id}`);
    need(/^[a-f0-9]{64}$/.test(r.origenSha256), `Falta hash del original: ${r.id}`);
    if (!local) continue;
    let data;
    try { data = leerImagen(r.src); } catch { need(false, `Falta imagen: ${r.id}`); continue; }
    need(Buffer.isBuffer(data), `Lectura de imagen inválida: ${r.id}`);
    if (!Buffer.isBuffer(data)) continue;
    const webp = data.subarray(0, 4).toString() === 'RIFF' && data.subarray(8, 12).toString() === 'WEBP';
    const gif = /^GIF8[79]a$/.test(data.subarray(0, 6).toString());
    need(r.src.endsWith('.webp') ? webp : gif, `Formato de imagen inválido: ${r.id}`);
    need(createHash('sha256').update(data).digest('hex') === r.sha256, `Hash de imagen incorrecto: ${r.id}`);
  }
  for (const a of manifiesto?.asociaciones ?? []) {
    need(entradas.has(a.efemerideId), `Efeméride desconocida: ${a.efemerideId}`);
    need(!asociaciones.has(a.efemerideId), `Asociación duplicada: ${a.efemerideId}`);
    asociaciones.add(a.efemerideId); usados.add(a.recursoId);
    need(recursos.has(a.recursoId), `Recurso desconocido: ${a.recursoId}`);
    need(str(a.nota) && str(a.relacion), `Falta relación explicada de la imagen: ${a.efemerideId}`);
  }
  for (const id of entradas) need(asociaciones.has(id), `Efeméride sin imagen: ${id}`);
  for (const id of recursos.keys()) need(usados.has(id), `Recurso publicado sin asociación: ${id}`);
  return errores;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifiesto = JSON.parse(readFileSync(resolve(root, 'efemerides-visuales.json'), 'utf8'));
  const banco = JSON.parse(readFileSync(resolve(root, 'efemerides.json'), 'utf8'));
  const errores = validarVisuales(manifiesto, banco, src => readFileSync(resolve(root, '.' + src)));
  if (errores.length) { console.error(errores.join('\n')); process.exitCode = 1; }
  else console.log(`OK: ${manifiesto.asociaciones.length} fichas con imagen local y atribución; sin entradas pendientes.`);
}
