# Imágenes de las efemérides

Todas las 503 fichas tienen una imagen revisada. Son 486 archivos distintos, aproximadamente 86,8 MiB: 495 fichas con fotografías, obras, documentos o representaciones documentadas y ocho con ilustraciones conceptuales originales generadas con IA, declaradas expresamente. No se inventan retratos históricos.

- `efemerides-visuales.json`: versión 2, recursos con ID, ruta local, tipo, título, texto alternativo, autor, licencia, enlaces y hashes del original y del archivo optimizado; asociaciones que unen cada ficha con su imagen y explican su relación.
- `descubre/editorial/banco/`: recursos WebP sin recortes y GIF animados cuando aportan una explicación. Las rutas del manifiesto se sirven desde la raíz de la app.
- Los tipos son `photo`, `artwork`, `document`, `diagram`, `illustration` y `generated`; la interfaz conserva esta distinción y no presenta una réplica, una obra posterior o una fotografía de otro día como imagen auténtica del acontecimiento.
- Cada recurso conserva su licencia individual. El calendario no cambia la licencia de las fotografías ni de las obras; atribuciones y enlaces viajan con el recurso.

Las decisiones de selección y revisión visual, originales de ilustraciones generadas, herramientas de preparación y exportación y comprobaciones de integración se conservan en [el repositorio de la app](https://github.com/oscahie/home-mission-control/tree/main/docs/research/descubre-editorial).

```sh
node scripts/validate.mjs
node --test scripts/*.test.mjs
```

La validación comprueba una asociación para cada ficha, rutas locales, formato y hash de los archivos, atribuciones y declaración de IA. La revisión estructural no sustituye la inspección editorial y visual. El primer lote de 45 SVG fue sustituido por esta selección anual revisada.
