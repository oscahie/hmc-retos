# Retos de Descubre

Contenido de los retos diarios de la sección «Descubre» del panel de casa. La tablet descarga estos ficheros una vez al día; si no hay conexión usa la última copia buena.

Las mates, los números, las series, la lógica y el tiempo se generan en la app. Los demás temas usan **bancos por niveles**: preguntas para los retos de conocimiento y listas de palabras para los idiomas.

| Fichero | Qué contiene |
|---|---|
| `retos.json` | La lista de bancos. Cada uno es un reto más en la tablet. |
| `saber/`, `acertijos/`, `verdad-o-mentira/`, `animales/` | Un `nivel-N.json` por nivel, con `nombre`, `edad` orientativa y `preguntas`. |
| `ingles/`, `euskera/` | Idiomas: listas de palabras por nivel (`"tipo": "vocabulario"`). La app hace las preguntas y los repasos espaciados (ver `AGENTS.md`). |
| `ingles.json` | Antiguo; ya no se usa (se mantiene para versiones viejas de la app). |
| `logica.json` | Grupos para «¿Cuál no es del grupo?» (`facil` para los primeros niveles) y parejas («va con»). |
| `curiosidades.json` | Tarjetas «¿Sabías que…?», con `edad` (5 = vale para Álex, 7 = para mayores). |
| `efemerides.json` | 503 tarjetas informativas revisadas e ilustradas: entre 1 y 3 por fecha, incluido el 29 de febrero. Edades 5–15. [Formato, fuentes y licencia](docs/efemerides.md). Integrado en Descubre; imágenes locales y atribuciones en `efemerides-visuales.json`. |

Cada día salen 6 retos por niño, turnándose entre todos los temas. Cada niño tiene su nivel en cada tema y sube o baja solo según cómo le va.

## Idiomas

`ingles/` contiene **391 palabras y frases** (159, 116 y 116 por nivel) y `euskera/` contiene **348** (116 por nivel). Estos bancos llevan `"tipo": "vocabulario"` en `retos.json`; la app genera las preguntas en ambos sentidos y gestiona los repasos.

Cada fichero `nivel-N.json` conserva `nivel`, `nombre` y `edad`, y tiene una lista `palabras`:

```json
{
  "es": "perro",
  "palabra": "dog",
  "dibujo": "🐶",
  "tema": "animales"
}
```

`es` y `palabra` son obligatorios. `tema` agrupa entradas parecidas para que la app elija las respuestas incorrectas; mantenlas juntas y pon primero las más útiles. `dibujo` es opcional: úsalo solo si el emoji representa la palabra con claridad. `nota` permite aclarar un sentido o una variante del idioma. No repitas una palabra en otros niveles del mismo idioma. Las frases cortas también van en `palabras`, sin preguntas ni respuestas incorrectas escritas a mano.

| Nivel | Inglés: palabras y frases | Euskera |
|---|---|---|
| 1 | Vocabulario cotidiano: animales, cuerpo, familia, ropa, comida y objetos. | Primeras palabras: colores, números del 0 al 20, animales, cuerpo, familia y objetos. |
| 2 | Acciones, adjetivos, posiciones, naturaleza y lugares. | Alimentos, ropa, lugares, acciones y vocabulario del entorno. |
| 3 | Frases del cole y de la vida diaria, preguntas, peticiones y algunas estructuras más complejas. | Calendario, posiciones, estados, acciones, pronombres y cantidades, más 40 expresiones cortas para saludar, presentarse y pedir cosas. |

La progresión de euskera se mantiene en principiante; las edades son orientativas y conviene elegir el nivel por conocimiento del idioma. Ambos niños empiezan los idiomas en el nivel 1. Los bancos de vocabulario llevan `voz_hasta: 0`; la app gestiona el aprendizaje por grupos de ocho palabras y los repasos espaciados descritos en `AGENTS.md`.

`ingles.json` se conserva para versiones antiguas de la app; el contenido nuevo se añade a `ingles/`. Cuando una variante o un sentido puede causar dudas, se aclara en la entrada. En euskera se usan formas de diccionario, normalmente sin artículo; en las frases aparecen las formas que necesita cada oración.

Referencias para revisar el vocabulario y los usos: [British Council: juegos de vocabulario infantil](https://learnenglishkids.britishcouncil.org/grammar-vocabulary/word-games), [Cambridge: rubber](https://dictionary.cambridge.org/us/dictionary/english-spanish/rubber), [Elhuyar: goiz](https://hiztegiak.elhuyar.eus/eu_es/goiz), [Elhuyar: gose](https://hiztegiak.elhuyar.eus/eu_es/gose), [Elhuyar: klarion](https://hiztegiak.elhuyar.eus/eu_es/klarion), [HABE: preguntas para conocer datos personales](https://www.ikasbil.eus/documents/20928/15491399/4-%20Bai%2C%20esan-%20-%20Ikaslearena.pdf), [Ayuntamiento de Aretxabaleta: ropa y expresiones habituales](https://www.aretxabaleta.eus/eu/merkatare/hiztegiak/jantzi-dendak?set_language=eu) [Elhuyar: orrazi](https://hiztegiak.elhuyar.eus/eu_es/orrazi), [Elhuyar: mertxika](https://hiztegiak.elhuyar.eus/eu_es/mertxika), [Instituto Etxepare: diccionario visual básico](https://www.etxepare.eus/media/uploads/euskera/relacionados/irudi_bidezko_hiztegia1.pdf) y [Ayuntamiento de Oñati: Gure Katona, columna de euskera batua](https://www.xn--oati-gqa.eus/eu/udala/argitalpenak/gure-katona_herrikoa-batua-gaztelania-bat-eginda.pdf).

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
