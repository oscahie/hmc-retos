# Cómo añadir contenido a hmc-retos

Retos diarios para niños de unos 5 a 8 años (uno empieza a leer, otro ya lee bien). Las preguntas salen en una tablet. Lee el README para el formato.

## Reglas para preguntas nuevas

- **Castellano de España**, frases cortas y claras. Nada de «carro», «computadora», etc.
- **Correcto y comprobable.** Si un dato es discutible o depende de la fuente, no lo uses. Ante la duda, mejor no.
- **Una sola respuesta correcta sin ambigüedad.** Las incorrectas deben ser claramente falsas pero plausibles para un niño.
- **Adecuado para niños:** sin muerte, accidentes, violencia, miedo, enfermedades graves, política, religión ni marcas.
- **Respeta el nivel y la `edad` del fichero.** En niveles con voz (`voz_hasta` en `retos.json`) la pregunta se lee en voz alta: respuestas con emoji o de 1-3 palabras.
- **Nada repetido:** ni la misma pregunta ni la misma idea con otras palabras, en ningún nivel ni banco. Revisa los ficheros existentes antes de escribir.
- `explicacion`: una frase que enseñe algo, en tono amable.
- `dibujo`: un emoji que exista y se vea en Android.
- En `curiosidades.json`, `edad: 5` solo si un niño de 5-6 años la entiende sin ayuda; si no, `edad: 7`.
- Una curiosidad tiene que sorprender. Si un niño puede contestar «ya lo sé» o «¿y qué?», no vale: nada de observaciones obvias («la ropa se seca a la sombra»), cuentas («cinco monedas de 2 céntimos valen 10») ni definiciones sueltas. Para los de 5 años, mejor un dato asombroso dicho fácil que algo fácil sin asombro. No rellenes para llegar a un número.

## Idiomas (inglés, euskera…)

Los bancos con `"tipo": "vocabulario"` en `retos.json` **no llevan preguntas, sino listas de palabras**. La app hace las preguntas (en los dos sentidos) y los repasos: cada niño aprende un grupo de 5 palabras, y las que acierta a la primera en dos días distintos pasan a repaso a la semana, a las dos semanas y al mes.

```json
{ "es": "perro", "palabra": "dog", "dibujo": "🐶", "tema": "animales" }
```

- `es`, `palabra` y `tema` son obligatorios; `dibujo` y `nota` (por ejemplo «como acción») son opcionales.
- **Los niveles van por dificultad, no por tipo:** todo (palabras nuevas, repasos y respuestas incorrectas) sale del nivel del niño, con algún repaso suelto del nivel anterior. Mira la tabla del README antes de decidir dónde va algo.
- **El orden importa:** las palabras entran al grupo en el orden del fichero. Pon juntas las del mismo tema y, dentro del nivel, de lo más fácil a lo más difícil.
- Usa el mismo `tema` para entradas parecidas y del mismo tipo (palabras con palabras, frases con frases): la app usa ese tema para elegir las respuestas incorrectas. Cada tema necesita al menos 6 entradas en el nivel.
- Dentro de un nivel no puede haber dos entradas con el mismo `es`.
- Una palabra no puede repetirse en ningún nivel del mismo idioma.
- Las frases también van en `palabras`: `{ "es": "Se nos ha acabado la leche.", "palabra": "We've run out of milk.", "tema": "phrasal verbs en casa" }`.
- Para un idioma nuevo, crea la carpeta y añade a `retos.json` un banco con `"tipo": "vocabulario"`, `"idioma"` (por ejemplo `"francés"`) y `"voz_hasta": 0`.

## Al terminar

1. Ejecuta `node scripts/validate.mjs` y corrige todo hasta que diga OK.
2. Relee cada pregunta nueva como si tuvieras 6 años: ¿se entiende?, ¿la respuesta es única?, ¿es verdad?
3. Un commit por tanda, con un mensaje que diga cuántas preguntas añadiste y dónde.

## Validar contenido existente

Si te piden revisar: busca datos falsos o dudosos, respuestas ambiguas, preguntas repetidas o casi iguales, errores de ortografía y contenido no apto. Corrige o elimina, y resume los cambios en el commit.
