# Fuentes de la zona oeste

Qué se observó, con qué fecha, y qué se estimó en cada calle. El método y las
fuentes generales están en [fuentes-centro.md](fuentes-centro.md).

La zona son las laderas del Pie de Gallo, del Socavón, de Petot y de Conchupata.
Las fachadas viven en `src/world/oeste/tabla.js`, una fila por arista de manzana.

## Fuentes

- **Panoramas de Street View, julio y agosto de 2015**. Dan ancho, plantas, vanos, muro, zócalo y color de 361 predios,
  unos 3,2 km de frente. La ladera puede haber cambiado desde entonces.
- **Imagen de satélite**, consultada en diciembre de 2026: ancho de cada predio, tipo y
  color de cubierta, solares, canchas, árboles y ancho de los callejones.
- **Huellas de edificios de [Overture Maps](https://docs.overturemaps.org/guides/buildings/)**
  (Open Buildings y OpenStreetMap, ODbL): las casas del interior de las manzanas en `huellas.js`.
- **[Copernicus GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM)**,
  ajustado con la cota de los panoramas: rasante de las calles (`relieveOeste.js`, `scripts/relieve-oeste.py`)
  y la sierra del fondo (`sierra.js`).
- **OpenStreetMap** (ODbL): ejes de calle y manzanas.

## Observado por calle

| Calle | Qué se ve | Panoramas de referencia |
| --- | --- | --- |
| Bolívar, de la esquina del Anglo a la curva | Edificio crema de cuatro plantas, tapias y portones, solar con bajada | [subida](https://www.google.com/maps/@?api=1&map_action=pano&pano=5wCJvcEGS3HeQj4XEfbkaw&heading=290&pitch=14), [bajada](https://www.google.com/maps/@?api=1&map_action=pano&pano=r0lf_eEnyJ9TMG0byS9v0Q&heading=112&pitch=8) |
| Av. Panamericana, de Bolívar al sur | Casa azul de Tigo en la curva, casas sobre muro de piedra con baranda azul y amarilla, talud de roca, tapias de adobe | [curva](https://www.google.com/maps/@?api=1&map_action=pano&pano=RWxx0Ib6Dgjycf0HSQX4Vw&heading=262&pitch=10), [muro y baranda](https://www.google.com/maps/@?api=1&map_action=pano&pano=6ZIFii4ZFN4ofyo5n2XWlA&heading=215&pitch=14), [talud](https://www.google.com/maps/@?api=1&map_action=pano&pano=_BflWS8000ob0J9SbLKmrQ&heading=195&pitch=10) |
| Caro, de Linares al mirador | Calzada de hexágonos. Edificio amarillo de cuatro plantas con tejadillos en las ventanas y torreones en la esquina de Baptista; casa larga encalada de dos plantas al final | [esquina](https://www.google.com/maps/@?api=1&map_action=pano&pano=kZmxNlwhIPdUg_y3H_EXBQ&heading=268&pitch=12), [torreones](https://www.google.com/maps/@?api=1&map_action=pano&pano=L0DVRz7BRPok7NQ3v43HCQ&heading=285&pitch=12), [casa encalada](https://www.google.com/maps/@?api=1&map_action=pano&pano=XSAqc8tIo400Imns4Nwtlg&heading=265&pitch=8) |
| Washington, de Presidente Montes al mirador | Hexágonos en la cuesta, tapias altas de adobe, ladrillo de tres y cuatro plantas | [cuesta](https://www.google.com/maps/@?api=1&map_action=pano&pano=frnlnlHGqzosnjByb5_L4A&heading=292&pitch=10), [mirador](https://www.google.com/maps/@?api=1&map_action=pano&pano=vFGsp7tiZN1IrL3T7sx3Uw&heading=300&pitch=12) |
| Tupiza y León, junto a Presidente Montes | Escalinata de Tupiza y las casas de sus esquinas | mismo recorrido |
| Caro, acera norte entre La Plata y la casa Puña | Muro de piedra y casa de adobe rajada, casa gris de dos plantas, casa crema con balcón, casa de adobe de una planta y tapia azul con el rótulo de Tigo (julio de 2015) | [casa gris](https://www.google.com/maps/@?api=1&map_action=pano&pano=q7hMEfCVjUnauHzGXOVwmg&heading=60&pitch=12), [balcón](https://www.google.com/maps/@?api=1&map_action=pano&pano=sJjD3F_sle_k7x49pbGjnQ&heading=50&pitch=12), [tapia](https://www.google.com/maps/@?api=1&map_action=pano&pano=0rmcbJYRInxagK3olX2axQ&heading=20&pitch=14) |
| Washington, lado sur del mirador | Casa de piedra y muretes bajos con los tejados por debajo de la acera; edificio crema con paños de ladrillo sobre las gradas de la Camacho | [tejados](https://www.google.com/maps/@?api=1&map_action=pano&pano=AYnNkyzS9iQ3nNwSnb3PDQ&heading=210&pitch=-2), [edificio](https://www.google.com/maps/@?api=1&map_action=pano&pano=n_15njCU1KBS9wnqQmDjfQ&heading=215&pitch=8) |

El edificio amarillo con tejadillos y el de torreones son la misma casa de esquina, vista
desde Baptista y desde Caro. Los rótulos se limitan a nombres de comercio legibles.
No se copian nombres de personas, propaganda política ni pintadas.

Las tres áreas verdes que el mapa daba por césped son otra cosa en el satélite: una plazuela pavimentada con jardineras en
Baptista, una cancha bajo una nave de techo naranja (en las fotos de 2015 aún estaba descubierta) y el patio pintado de
un colegio. De la plazuela y del patio no hay fotos a pie de calle: la altura de los muretes y de los aros es estimada.

## Estimado

- **Baptista** al norte y al suroeste, **Av. del Minero**, **Presidente Montes** al norte de
  Washington, **Av. Panorámica**, **Pasaje Baptista 2** y los callejones sin nombre no tienen
  panoramas a pie de calle. El ancho, la cubierta y los solares salen del satélite. Las puertas, las
  ventanas, el color del muro y las plantas son una estimación.
- **Plantas sin foto**: se reparten en la proporción de las 168 casas fotografiadas (67 de una planta, 70
  de dos, 17 de tres, 14 de más). Ni las sombras ni el modelo de superficie
  permitían contarlas casa por casa.
- **Muros sin foto**: adobe, ladrillo pardo sin revocar y calamina, según la cubierta y la altura.
- **Comedor Popular**, en Bolívar: una nave grande según el satélite, sin rótulo porque ninguna foto lo muestra.
- **Postes, coches y árboles**: los árboles son los del satélite; los postes y los coches se reparten.

## Calles abiertas y cerradas

Se abren las que enlazan con la red y pasan la prueba de recorrido: Baptista desde la Av. del Minero
hasta la Caro alta, Av. del Minero hasta el mirador, Washington hasta el mirador, Presidente
Montes hasta León, Caro hasta el pasaje, Av. Panamericana desde Bolívar hasta la bajada del sur y Baptista
desde Murguía hasta la quebrada.

Quedan cerradas la Av. Panorámica, el Pasaje Baptista 2 más allá de su primer tramo, Sucre al oeste de
la Panamericana y los callejones de la ladera, por pendiente o por no tener salida. Tienen sus casas reales
y se ven desde las abiertas.

## Relieve

- La ladera quedaba entre 20 y 80 m por debajo de la calle real. La corrección vale cero en
  las aceras ya levantadas, el Socavón, la Cívica, el Tobogán y el monumento.
- La sierra del oeste acababa de 30 a 130 m por debajo de la real y las calles terminaban en cielo.
  `sierra.js` añade lo que falta hasta Copernicus; las quebradas y la roca son inventadas.
- Se retiraron las tres subidas inventadas de `ascents.js` (prolongaciones de Adolfo Mier, Bolívar y Sucre sobre el
  cerro). Caían encima de manzanas y calles que ahora están en su sitio.
- `relieveLadera.js` (`scripts/relieve-ladera.py`) lleva a la cota de Copernicus el cerro que no tiene manzanas: la falda este de
  la Virgen, la oeste, el Pie de Gallo y el Kaluyo. El error medio ahí baja de 14 a 5 m. Vale cero en todas las manzanas y
  sus calles, en el Santuario y en la corona del monumento.
- Los caminos cerrados que quedaban bajo la malla del cerro se dibujan encima de ella (`caminosLadera.js`), con el ancho y el
  firme del satélite. El muro del lado bajo sale de la pendiente, no de una medida.
- Error que queda: de 15 a 35 m de menos dentro de manzanas terminadas, en x −1300, z 1500 a 1600 y en x −1040, z 1640.
  Corregirlo mueve la rasante de sus calles.
- La Washington corona en x −1039, z 656 y baja unos 8 m hacia Petot según los panoramas. En el juego sube 3 m y luego cae.
  Para igualarla habría que subir 4 m la cresta, bajar hasta 7 m el tramo de x −1060 a −1120 y rellenar hasta 8 m junto a Petot.
- Los ejes de calle del juego se apartan de 3 a 6 m de los del satélite.
