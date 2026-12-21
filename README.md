# Retos de Descubre

Contenido de los retos diarios de la sección «Descubre» del panel de casa. La tablet descarga estos ficheros una vez al día; si no hay conexión usa la última copia buena.

Las mates, los números, las series, la lógica y el tiempo se generan en la app. Los demás temas usan **bancos por niveles**: preguntas para los retos de conocimiento y listas de palabras para los idiomas.

| Fichero | Qué contiene |
|---|---|
| `retos.json` | La lista de bancos. Cada uno es un reto más en la tablet. |
| `saber/`, `acertijos/`, `verdad-o-mentira/`, `animales/` | Un `nivel-N.json` por nivel, con `nombre`, `edad` orientativa y `preguntas`. |
| `ingles/`, `euskera/` | Idiomas: listas de palabras por nivel (`"tipo": "vocabulario"`). La app hace las preguntas y los repasos espaciados (ver `AGENTS.md`). |
| `logica.json` | Grupos para «¿Cuál no es del grupo?» (`facil` para los primeros niveles) y parejas («va con»). |
| `curiosidades.json` | Tarjetas «¿Sabías que…?», con `edad` (5 = vale para Álex, 7 = para mayores). |
| `efemerides.json` | 503 tarjetas informativas revisadas e ilustradas: entre 1 y 3 por fecha, incluido el 29 de febrero. Edades 5–15. [Formato, fuentes y licencia](docs/efemerides.md). Integrado en Descubre; imágenes locales y atribuciones en `efemerides-visuales.json`. |

Cada día salen 6 retos por niño, turnándose entre todos los temas. Cada niño tiene su nivel en cada tema y sube o baja solo según cómo le va.

## Idiomas

`ingles/` contiene **641 palabras y frases** (163, 131, 118, 112 y 117 por nivel) y `euskera/` contiene **760** (151, 188, 184, 109 y 128). Estos bancos llevan `"tipo": "vocabulario"` en `retos.json`; la app genera las preguntas en ambos sentidos y gestiona los repasos.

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

Los niveles van **por dificultad**: la app saca las palabras nuevas, los repasos y las respuestas incorrectas del nivel del niño (y de vez en cuando un repaso del nivel anterior), así que cada nivel debe ser homogéneo y, dentro de él, ir de lo más fácil a lo más difícil.

| Nivel | Inglés | Euskera |
|---|---|---|
| 1 | Vocabulario variado, sin lo más básico (nada de dog, red o hello): animales, comida, ropa, cuerpo, casa, cole, oficios, tiempo, paisajes y herramientas. | Primeras palabras: colores, números, animales, cuerpo, familia, objetos y saludos. |
| 2 | Verbos (movimiento, cocina, casa, cole, juego, comunicar, pensar), adjetivos de carácter, sentimientos y cosas, preposiciones, frecuencia y expresiones cortas. | Más palabras: más animales, cuerpo, vehículos, casa, clase, música, alimentos, ropa y objetos. |
| 3 | Frases en presente simple y continuo: rutina, gustos, saber hacer, pedir y ofrecer, hay, preguntas, órdenes, compras y direcciones. Sin saludos. | Naturaleza, lugares, comida, el tiempo, cualidades y acciones. |
| 4 | Pasado simple (regular e irregular), going to y will, comparativos y superlativos, obligación y consejo, cantidades, frecuencia y conectores. | Calendario, posiciones, estados, pronombres, cantidades y frases cortas para pedir, preguntar y presentarse. |
| 5 | Present perfect (ever, already, yet, for, since), past continuous, used to, condicionales primero y segundo, phrasal verbs, question tags, modales, pasiva, estilo indirecto, past perfect y expresiones hechas. | Frases del día a día: en casa, en la mesa, con amigos, en clase, de paseo, el tiempo, de fiesta y de compras. |

La progresión de euskera se mantiene en principiante; las edades son orientativas y conviene elegir el nivel por conocimiento del idioma. Los bancos de vocabulario llevan `voz_hasta: 0`; la app gestiona el aprendizaje por grupos de cinco palabras y los repasos espaciados descritos en `AGENTS.md`.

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
