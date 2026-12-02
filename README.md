# Retos de Descubre

Contenido de los retos diarios de la sección «Descubre» del panel de casa. La tablet descarga estos ficheros una vez al día; si no hay conexión usa la última copia buena.

Las mates, los números, las series, la lógica, el tiempo y el inglés se generan en la app (aquí solo está su vocabulario). Lo demás son **bancos de preguntas por niveles**:

| Fichero | Qué contiene |
|---|---|
| `retos.json` | La lista de bancos. Cada uno es un reto más en la tablet. |
| `saber/`, `acertijos/`, `verdad-o-mentira/`, `animales/` | Un `nivel-N.json` por nivel, con `nombre`, `edad` orientativa y `preguntas`. |
| `ingles.json` | Vocabulario y colores (dibujo, castellano, inglés). |
| `logica.json` | Grupos para «¿Cuál no es del grupo?» (`facil` para los primeros niveles) y parejas («va con»). |
| `curiosidades.json` | Tarjetas «¿Sabías que…?», con `edad` (5 = vale para Álex, 7 = para mayores). |

Cada día salen 6 retos por niño, turnándose entre todos los temas. Cada niño tiene su nivel en cada tema y sube o baja solo según cómo le va.

## Añadir preguntas

En `<banco>/nivel-N.json`, dentro de `preguntas`:

```json
{
  "pregunta": "¿Qué animal dice «muuu»?",
  "correcta": "🐮",
  "incorrectas": ["🐶", "🐱", "🐷"],
  "explicacion": "La vaca hace «muuu».",
  "dibujo": "🐄"
}
```

- `incorrectas` lleva de 1 a 3 respuestas (en «¿Verdad o mentira?» solo una).
- `dibujo` es opcional.
- En los niveles que se leen en voz alta (`voz_hasta` en `retos.json`), mejor respuestas con dibujos o muy cortas.

## Añadir un nivel o un reto nuevo

- **Nivel nuevo:** crea `nivel-5.json` en la carpeta y sube `niveles` en `retos.json`.
- **Reto nuevo:** crea una carpeta (por ejemplo `animales/`) con sus niveles y añádelo a `retos.json`:

```json
{ "id": "animales", "nombre": "Animales", "icono": "🐾", "niveles": 3, "voz_hasta": 1, "inicio": { "alex": 1, "abril": 2 } }
```

`voz_hasta`: hasta qué nivel se lee la pregunta en voz alta. `inicio`: nivel con el que empieza cada niño.

## Añadir contenido con una IA

Las reglas para Codex, Claude u otro asistente están en `AGENTS.md`.

## Comprobar

```bash
node scripts/validate.mjs
```

Se ejecuta también en cada push. Si falla, la tablet sigue con la versión anterior.
