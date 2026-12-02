# Retos de Descubre

Contenido de los retos diarios de la sección «Descubre» del panel de casa. La tablet descarga estos ficheros una vez al día; si no hay conexión usa la última copia buena.

Las mates, los números, las series y el tiempo se generan en la app. Aquí está el resto:

| Fichero | Qué contiene |
|---|---|
| `saber/nivel-N.json` | Preguntas de cultura general. Cada nivel tiene `nombre`, `edad` orientativa y `preguntas`. |
| `ingles.json` | Vocabulario y colores con dibujo, palabra en castellano y en inglés. |
| `logica.json` | Grupos para «¿Cuál no es del grupo?» (`facil` para los primeros niveles) y parejas («va con»). |
| `curiosidades.json` | Tarjetas «¿Sabías que…?». |

## Añadir una pregunta

En `saber/nivel-N.json`, dentro de `preguntas`:

```json
{
  "pregunta": "¿Qué animal dice «muuu»?",
  "correcta": "🐮",
  "incorrectas": ["🐶", "🐱", "🐷"],
  "explicacion": "La vaca hace «muuu».",
  "dibujo": "🐄"
}
```

`dibujo` es opcional. En los niveles 1 y 2 la pregunta se lee en voz alta, así que mejor respuestas con dibujos o muy cortas.

Para añadir un nivel nuevo, crea `saber/nivel-5.json` con la misma forma; la tablet lo coge sola.

## Comprobar

```bash
node scripts/validate.mjs
```

Se ejecuta también en cada push. Si falla, la tablet sigue con la versión anterior.
