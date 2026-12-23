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

## Borde de la ciudad

Manzanas que se ven desde el límite del paseo y no se pisan (`cinturon.js`, `bordeBallivian.js`, `bordeWashington.js`,
`bordeLadera.js`). Panoramas de agosto de 2015; los anchos, sobre la ortofoto de cada acera.

| Borde | Levantado sobre la foto | Panoramas |
| --- | --- | --- |
| Ballivián, acera sur, de La Plata a Presidente Montes (81,5 m) | Solar con calaminas, edificio de miradores ochavados con pilastras rosadas, tres obras sin terminar, casa crema, casa granate, casa gris y el tapial de la estación de bombeo | [oeste](https://www.google.com/maps/@?api=1&map_action=pano&pano=OwXi2tTfrzfx9ggC6tD7eA&heading=225&pitch=6), [obras](https://www.google.com/maps/@?api=1&map_action=pano&pano=1tpvoOXGDg2HkPC_dpzusQ&heading=170&pitch=12) |
| Presidente Montes, primera cuesta | Este: tapial y torre de ladrillo con la escalera pintada. Oeste: casa verde sobre muro de piedra, con su costado blanco en las gradas, cochera y dos bloques de departamentos rojos y blancos | [cruce](https://www.google.com/maps/@?api=1&map_action=pano&pano=x7FQ7cnaMhiWyK4a7DnNhg&heading=225&pitch=8) |
| Washington, acera oeste al norte de la Panorámica (69,8 m) | Nueve casas: crema y parda, obra con portón rojo, casa de los anuncios de cerveza, casa parda, casa rosada, ladrillo con marquesina, casita de ladrillo, adobe descarnado y casa gris; detrás, un bloque de ladrillo | [sur](https://www.google.com/maps/@?api=1&map_action=pano&pano=qGIMYcCfOQbl7pFAJod6qA&heading=15&pitch=6), [rosada](https://www.google.com/maps/@?api=1&map_action=pano&pano=MfZ38ygFmu14JIyQDXzhlA&heading=325&pitch=10), [norte](https://www.google.com/maps/@?api=1&map_action=pano&pano=RUT0gp47TwktNJxX9PQA-A&heading=290&pitch=10) |
| Av. Panamericana, final sur | Corte de roca con una casa enlucida, una casita y un edificio ochavado de ladrillo encima, la escalera y el muro azul con la máscara en mosaico. Los lemas políticos del muro no se copian | [muro](https://www.google.com/maps/@?api=1&map_action=pano&pano=uG9IPVZm7n6GuyPZmR_dcw&heading=280&pitch=8), [escalera](https://www.google.com/maps/@?api=1&map_action=pano&pano=iQAgk6OxH6NiuOl_usrIEA&heading=280&pitch=8) |
| Adolfo Mier, acera norte junto al templo (41,5 m) | Verja, pilar con gradas, tapial con puerta crema, casa ocre de dos plantas y dos casas bajas; detrás, el pabellón anaranjado. El mapa dejaba esa manzana en blanco: el contorno sale del satélite | [cruce](https://www.google.com/maps/@?api=1&map_action=pano&pano=rNbiSn3yTVLGcXq7WbCzyw&heading=285&pitch=3) |

Estimado en el borde: los demás lados de esas manzanas, el resto de Presidente Montes cuesta arriba (39 m al este y 16 m
al oeste), la acera este del final de la Panamericana y las casas de la Panorámica, a más de 60 m. Tienen el ancho y la
cubierta del satélite; los vanos y los colores se reparten como en las manzanas de al lado. De las fachadas de la tabla son
estimados el fondo de los cuerpos, los coches y el paso de los postes. También son estimados el alto del campanario blanco junto al
templo de Adolfo Mier, que se ve en la foto, y el de la nave del polideportivo, cuya planta sale del satélite.

Las casas y los caminos que se levantan sobre el cerro (`ladera.js`) son las huellas del satélite, con altura estimada y un terraplén
de piedra hasta el suelo. Van en la malla del cerro para compartir su niebla.

La calzada del final de la Panamericana baja unos 7 m entre z 1375 y 1433, cuando la real sube unos 3. No se pisa y desde el
límite del paseo queda tras el cambio de rasante.

### Segunda calzada de la Av. Panamericana

De la curva de Linares a la cancha Iuricancho la avenida tiene hoy dos calzadas. Las panorámicas son de 2015 y sólo muestran la
vieja; la nueva se lee en la vista aérea de Esri de 2025 y en la de Google: losa de hormigón de unos 8 m, del lado del cerro, con
una jardinera angosta en medio y pasos de peatones en Petot y Camacho. El trazado está en `src/world/anchosPanamericana.js`:
ocupa el lugar de la cuña de roca y la isleta del mapa y recorta tres manzanas. Son supuestos el alto y el color de los muretes, el
muro de piedra que ya tenía la manzana de Camacho y que las dos calzadas vayan casi a la misma cota. En la foto la losa sigue hasta
`z 1722`; en el juego muere contra un muro en `z 1679`, porque ahí el cerro sube más que el real.

## Ancho de las calles

El mapa abre casi todas las calles del mercado de arriba a 10,6 u 11,2 m. Estas se midieron de pie de muro a pie de muro en las
panorámicas de 2015, proyectadas al suelo. La cámara va a 3,0 m: es la altura con la que casa el asfalto que comparten dos
panorámicas vecinas (mediana de 74 pares; la misma en las pasadas de julio y de agosto). Con los 2,5 m habituales las calles salen
un 17 % más estrechas. El error es de unos 0,5 m.

| Calle | Mapa | Medido | Juego | Qué se movió |
| --- | --- | --- | --- | --- |
| Ayacucho, de Washington a Camacho | 10,6 m | 8,3–9 m; más en dos entrantes | 8,2 m | Acera norte, 2,4 m |
| La Plata, de Caro a Cochabamba | 11,2 m | 6,8–8,3 m | 7,3 m | Acera oeste, 3 m; este, 0,9 m |
| La Plata, de Cochabamba a Ayacucho | 11,2 m | 7,8–9,4 m, más ancha hacia Ayacucho | 8,4 a 9,2 m | Acera oeste, de 2,8 a 2 m |
| Caro, de Soria Galvarro a La Plata | 10,6 m | 7,4–7,8 m en Soria, 6–7,1 m arriba | 7,4 a 6,6 m | Acera norte, de 3,2 a 2,5 m; sur, 1,5 m en La Plata |
| Ayacucho, de Camacho a Petot | 10,6 m | 9,3–12,1 m | 10,6 m | Nada |
| La Plata, de Ayacucho a Junín | 11,2 m | 8,5–8,9 m, sin contar el atrio de Justicia ni el retiro de los balaustres | 9,2 a 8,8 m | Acera oeste, de 2 a 2,4 m |
| La Plata, de Junín a Adolfo Mier | 11,2 m | 9,8–12 m; 15 m entre dos retiros | 11,2 m | Nada: el ancho vale, pero la calle real va unos 2 m más al este |
| Adolfo Mier, de Presidente Montes a Washington | 12,7 a 10 m | 7,8–8 m; 10,7 m ante el colegio | 9,3 a 9,8 m | La esquina del Banco Mercantil, unos 3 m |

Las panorámicas dan bien el ancho, pero su posición se desvía de 1 a 3 m de la del juego. Por eso el lado que se mueve sale de
compararlas con las cuadras vecinas que ya tenían su ancho.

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
