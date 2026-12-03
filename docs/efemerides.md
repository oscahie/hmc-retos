# Banco anual de efemérides

Catálogo cerrado para Descubre, redactado en castellano de España el 3 de diciembre de 2026.
Contiene **1.064 entradas**, con **dos a cinco opciones en cada una de las 366 fechas**,
incluido el 29 de febrero. No necesita IA, consultas a Wikipedia ni procesos nocturnos para funcionar.

| Tipo | Entradas |
|---|---:|
| Hechos históricos: descubrimientos, inventos, publicaciones, arte y deporte | 249 |
| Nacimientos de personas de ciencias, arte, literatura, música y deporte | 737 |
| Días señalados, celebraciones educativas y lenguas | 78 |

Hay 90 fechas con dos entradas, 224 con tres, 48 con cuatro y cuatro con cinco.
Las edades mínimas orientativas son 5 (240 entradas), 7 (736), 10 (81), 12 (5) y 15 (2).
**La cobertura de dos opciones es para el catálogo completo**, no para cada edad o tema por separado.
Un filtro de cinco años no garantiza una entrada cada día. La mayoría del contenido está pensado
para lectores a partir de siete años; los textos de ciencia más abstractos se reservan para mayores.

## Formato y uso

`efemerides.json` es un banco de tarjetas informativas; no son preguntas con respuestas.
Por eso no se registra en `retos.json`, que enumera los bancos de retos y vocabulario.

- `id`: identificador estable para selección, historial y exclusiones.
- `fecha`: mes y día, `MM-DD`; coincide con la fecha del hecho, no con su publicación en la web.
- `tipo`: `dia`, `hecho` o `nacimiento`.
- `year`: año del hecho o del nacimiento; ausente en celebraciones anuales.
- `titulo`, `texto`, `more` opcional: texto editorial; no cargar extractos externos para completarlo.
- `edad`: edad mínima orientativa, entre 5 y 15; no una dificultad escolar certificada.
- `tema`, `dibujo`: tema y emoji; no se incluyen fotos, imágenes remotas ni licencias visuales.
- `fuentes`: referencias de comprobación para adultos, **no texto para TTS ni enlaces automáticos para niños**.
- `fechaReferencia: "UTC"` y `calendario: "gregoriano"`: aclaraciones puntuales cuando son necesarias.

Los títulos abreviados de los días son etiquetas editoriales, no denominaciones oficiales nuevas.
No se han fijado arbitrariamente fechas para días móviles: quedan fuera el Día de Internet Segura,
el Día de la Filosofía y otros que cambian según el año. Se preservan las fechas convencionales de
las fuentes; no se convierten todos los acontecimientos antiguos o locales a UTC o al calendario moderno.
Newton se sitúa el 4 de enero de 1643 en calendario gregoriano; no se duplica su nacimiento en diciembre.
Apolo 16 figura el 21 de abril de 1972 y Juno el 5 de julio de 2016, según UTC.

Para una futura selección diaria se recomienda dar prioridad a días señalados y hechos, alternar
temas y completar con nacimientos distintos. Evitar que dos tarjetas cuenten el mismo hecho aunque
sus identificadores sean distintos. No volver a descargar biografías, pies de foto o extractos en ejecución.
La copia en `home-mission-control/web/src/content/efemerides.json` prepara el respaldo local;
**esta tanda no conecta aún el banco con la pantalla ni modifica el servicio diario de Wikipedia**.

## Fuentes y criterio editorial

La lista escolar aportada por Oscar se consultó como índice de ideas:
[calendario de Ayuda para Maestros](https://www.ayudaparamaestros.com/2016/10/calendario-de-efemerides-y-recursos.html).
No se importó en bloque: no cubre todo el año y mezcla celebraciones fijas, móviles y contenidos
que no encajan en el filtro familiar.

Para los días se usaron los calendarios de [ONU](https://www.un.org/es/observances/list-days-weeks)
y [UNESCO](https://www.unesco.org/en/days/list), además de las entidades organizadoras:
[IBBY](https://www.ibby.org/awards-activities/activities/international-childrens-book-day),
[ICOM](https://icom.museum/en/international-museum-day-2/),
[Instituto Internacional del Teatro](https://www.iti-worldwide.org/worldtheatreday.html),
[Ministerio de Cultura francés](https://fetedelamusique.culture.gouv.fr/),
[Ministerio de Cultura español](https://www.cultura.gob.es/cultura/bibliotecas/cooperacion/congresos-y-jornadas/dia-de-las-bibliotecas.html)
y [Gobierno Vasco](https://www.euskadi.eus/gobierno-vasco/contenidos/noticia/euskararen_eguna_2012/es_berria/berria.html).
Los días generales llevan enlace al calendario institucional; las adiciones, a su referencia específica.

Para localizar fechas históricas y nacimientos se consultaron los índices
[lennovative/history_alert](https://github.com/lennovative/history_alert) y
[mneedham/wikipedia-onthisday](https://github.com/mneedham/wikipedia-onthisday).
Son fuentes secundarias basadas en Wikipedia; cada registro conserva sus enlaces de referencia.
Se excluyeron los registros etiquetados como sintéticos en el segundo índice y los sucesos futuros.
Para las 35 fechas sin nacimientos en el primer índice se consultó el calendario académico
[MacTutor, Universidad de St Andrews](https://mathshistory.st-andrews.ac.uk/OfTheDay/), con enlaces
a las biografías. Las entradas matemáticas describen su dedicación al campo sin atribuirles
resultados que no se hayan documentado.

También se contrastaron casos con fuentes primarias o institucionales, entre ellos
[Apolo 16, NASA](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo16info.html),
[Juno, NASA](https://science.nasa.gov/mission/juno/juno-orbits/),
[Philae, ESA](https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Touchdown!_Rosetta_s_Philae_probe_lands_on_comet),
[Surveyor 1, NASA](https://science.nasa.gov/mission/surveyor-1/),
[Newton Project, Oxford](https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance)
y las biografías de astronautas de NASA. Se descartaron fechas de nacimiento conocidas solo por
el bautismo o discutidas, como Beethoven, Velázquez y Chopin, en vez de presentarlas como seguras.

Los textos son nuevos y breves; no se distribuyen los extractos originales, las menciones a
fallecimientos de las biografías ni imágenes de las fuentes. Se excluyeron temas de muerte,
accidentes, violencia, enfermedades graves, política, religión y publicidad. Una biografía puede
tener aspectos ajenos al texto elegido: las fuentes no deben abrirse automáticamente en la tablet.
Los nacimientos tienen textos sobre la persona y su dedicación, sin repetir cientos de veces una
misma explicación genérica de la profesión.

**Límite de revisión:** no se han contrastado las 1.064 fechas con dos fuentes primarias independientes.
La mayoría de nacimientos conserva una referencia secundaria; el enlace permite comprobar el dato,
pero la validación automática no certifica su veracidad. El banco tiene más peso en astronomía,
espacio y artes visuales; no pretende ser una cronología exhaustiva o equilibrada de toda la historia.
Las siguientes ampliaciones deben añadir hechos documentados de temas distintos y corregir cualquier
fecha dudosa, manteniendo la cobertura diaria.

## Licencia y mantenimiento

El nuevo fichero `efemerides.json` y su redacción se ofrecen bajo
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Atribución: colaboradores de hmc-retos (redacción y selección), colaboradores de Wikipedia
(referencias históricas enlazadas), y autores de los índices citados (localización de datos).
Los datos de `mneedham/wikipedia-onthisday` declaran CC BY-SA 4.0 en su aviso de atribución.
Esto no cambia la licencia de otros ficheros ni autoriza a reutilizar fotografías de las fuentes.
Las fuentes institucionales se usan para comprobar nombres y fechas, sin copiar sus párrafos.

Editar el JSON directamente, conservar los IDs y ejecutar desde la raíz:

```sh
node scripts/validate.mjs
node --test scripts/validate-efemerides.test.mjs
```

La validación exige cobertura diaria de dos, fuentes HTTPS, edades válidas, ausencia de IDs y
textos duplicados, fechas reales y coherencia de los 29 de febrero. También rechaza HTML o enlaces
en los campos de lectura, incluido `more`. No es un filtro semántico ni reemplaza la revisión editorial.
Antes de publicar una modificación, actualizar la copia empaquetada y mantener ambos JSON idénticos.
