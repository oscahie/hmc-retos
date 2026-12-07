# Banco anual de efemérides

Selección revisada el 6 de diciembre de 2026 para edades orientativas de **5 a 15 años**: **503 fichas con texto breve e imagen**, entre una y tres por fecha en las 366 fechas, incluido el 29 de febrero. Hay 224 hechos, 165 nacimientos y 114 días. En 116 fechas hay varias opciones; la cobertura corresponde al conjunto, no a cada edad por separado.

La revisión partió de 1.064 entradas: 334 conservadas o reescritas, 730 retiradas y 169 sustituciones. Cada nacimiento justifica reconocimiento amplio o una aportación concreta comprensible. Las decisiones y fuentes se conservan en [home-mission-control](https://github.com/oscahie/home-mission-control/tree/main/docs/research/descubre-editorial).

El texto y las imágenes funcionan sin IA, consultas a Wikipedia ni procesos nocturnos. 495 fichas usan recursos documentados; ocho, ilustraciones originales generadas con IA y declaradas como tales. Véase [el banco visual](efemerides-visuales.md).

## Formato

`efemerides.json` es un banco informativo, independiente de `retos.json`. Versión 2; idioma `es-ES`; redacción y selección bajo CC BY-SA 4.0, con atribución a colaboradores de hmc-retos / Home Mission Control y a las fuentes enlazadas. Las imágenes conservan su licencia individual.

- `id`: identificador estable, minúsculas y guiones; admite letras españolas acentuadas. No renombrar al corregir textos.
- `fecha`: `MM-DD`, fecha del acontecimiento o nacimiento; incluye el 29 de febrero.
- `tipo`: `dia`, `hecho` o `nacimiento`; `year`: año del hecho/nacimiento, ausente o nulo en celebraciones anuales.
- `titulo`, `texto`, `more`: textos editoriales en castellano de España; máximo 230 caracteres en tarjeta y 450 en detalle. No cargar extractos externos para completarlos.
- `edad`: orientación entre 5 y 15; no una dificultad escolar certificada. La selección diaria de la app todavía no filtra por niño.
- `tema`, `dibujo`: tema y emoji complementario; el emoji no sustituye la imagen.
- `fuentes`: URLs HTTPS que documentan el contenido. `interesInfantil`: conexión concreta con el público objetivo.
- `seleccionInfantil`, para nacimientos: criterio, ancla (obra, objeto o fenómeno) y motivo. El cumpleaños no fecha su aportación posterior.
- `revisionEditorial`: cierre de la revisión anual y alcance original; `cobertura`: al menos una ficha en las 366 fechas.

La auditoría y revisión humana constan por entrada en el repositorio de la app. Las pruebas estructurales no certifican por sí solas la exactitud ni el interés infantil. Corregir cualquier dato dudoso con fuentes verificables, manteniendo la cobertura.

## Mantenimiento

```sh
node scripts/validate.mjs
node --test scripts/*.test.mjs
```

La validación exige fechas reales, cobertura diaria, fuentes HTTPS, edad y selección infantil justificadas, ausencia de IDs/textos duplicados y de HTML en campos de lectura, imágenes locales íntegras con autor y licencia y una nota que explique su relación. Al editar, mantener sincronizados texto, manifiesto e imágenes empaquetadas en `home-mission-control`.
