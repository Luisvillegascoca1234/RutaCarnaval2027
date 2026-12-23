# Ancho de las calles

El mapa de partida ponía a casi todas las calles un ancho supuesto: 10,6, 13,1 o 15,8 m. En diciembre de 2026 se midieron con las panorámicas de Street View y cada cuadra tomó el suyo.

## Cómo se midió

- Se recorrieron todas las calles cada 45 m y se buscó la panorámica más cercana: 3000 secciones en 409 hojas.
- Cada foto se proyecta sobre el suelo, con la cámara a 2,95 m, y se lee a qué distancia quedan los muros y los bordillos. Las lecturas están en `scripts/anchos-medidas.txt`, con la panorámica, la posición, la confianza (de 1 a 3) y lo que tapaba la vista.
- Otro lector repitió treinta hojas sin ver las primeras medidas: 0,14 a 0,19 m de diferencia media entre muros y 0,14 a 0,35 m en la calzada. Eso mide si dos lecturas coinciden, no un posible error de escala. La escala se contrastó con la calzada de la 6 de Agosto, que ya estaba comprobada: 20,1 m en el juego y 20,2 m en las fotos.
- Cuesta arriba la calle sale ancha y cuesta abajo, estrecha. Las dos mitades de cada foto dan la pendiente y corrigen el ancho.

## Cómo se aplica

`node scripts/anchos.mjs` escribe `src/world/anchosMedidos.json`, que `startBlocks.js` suma al trazado antes de las ochavas. Antes de repetirlo hay que vaciar el fichero: `{"muros":{},"bordillos":{},"ejes":{}}`. Después toca `scripts/relieve-calles.py` y las anclas de las vistas.

- Las diferencias de menos de 0,7 m no se tocan.
- La foto da bien el ancho, pero su posición se desvía de 1 a 3 m. El centro de la calle se conserva, salvo que lo contradigan la foto y las calles vecinas.
- Una lectura dudosa sólo cuenta si otra foto de la misma calle da el mismo ancho.
- Una sola foto que ve un muro, pero no el de enfrente, no mueve una cuadra: hacen falta dos.
- El muro y el bordillo de una acera se mueven juntos. La acera queda con el ancho de la foto o, si no se ve, con el que tenía, y no crece más de medio metro sobre el mayor de los dos salvo donde un bordillo o un muro medidos no dejan otra cosa. En un callejón el bordillo se detiene antes de cerrar la calzada.
- Una cuadra se dibuja recta: donde se estrecha o se abre por el camino, el juego lleva el ancho medio y puede separarse uno o dos metros de la foto.
- En la Panamericana, donde el mapa lleva dos vías juntas, el hueco no se estrecha porque una acabaría dentro de una manzana.
- No cuentan los edificios retirados de la línea ni las chapas de obra.
- La ruta del Carnaval no se mueve: sus bordillos llevan las graderías y el desfile. La excepción es la 6 de Agosto: las fotos dan unos 29 m entre muros y el juego tenía 24,5, así que se retiraron los muros (`desplazarSeisAgosto`) y la calzada, que ya coincidía, no se tocó.
- En las avenidas con jardín central que el juego dibuja como una sola calzada (Brasil, Sargento Flores, Villarroel, Ejército y el norte de Potosí), medir un lado no estrecha la avenida.
- Los puntos escritos a mano junto a una fachada la acompañan con `src/world/seguirMuro.js`, y lo que hay en la acera acompaña al muro y al bordillo.

## Medidas por calle

Medianas de cada calle; una misma calle puede tener cuadras más anchas y más estrechas. La última columna es la parte de la calle con una medida útil a menos de 60 m. El resto conserva el ancho anterior.

| Calle | Largo (m) | Medidas | Entre muros, antes → medido (m) | Calzada, antes → medida (m) | Con medida cerca |
|---|---|---|---|---|---|
| 1 de Noviembre | 977 | 39 | 10,6 → 11,5 | 6,2 → 8,7 | 100 % |
| 21 de Enero | 335 | 12 | 12,3 → 11,9 | 7,7 → 6,5 | 97 % |
| 6 de Octubre | 2553 | 95 | 9,4 → 9,1 | 6,6 → 8,4 | 90 % |
| Acceso al Hospital | 110 | 0 | – → – | – → – | 0 % |
| Adolfo Mier | 1665 | 47 | 9,6 → 10,2 | 5,8 → 5,7 | 78 % |
| Aldana | 777 | 21 | 9,7 → 9,6 | 4,9 → 5,7 | 62 % |
| Arce | 156 | 3 | 12,0 → 11,4 | – → – | 40 % |
| Aroma | 930 | 24 | 11,6 → 9,9 | 6,2 → 6,3 | 66 % |
| Aroma A | 223 | 11 | 10,7 → 11,6 | 6,3 → 7,2 | 100 % |
| Aroma B | 271 | 14 | 11,5 → 11,7 | 6,9 → 7,2 | 100 % |
| Av. 6 de Agosto | 2678 | 36 | 24,5 → 29,1 | 20,1 → 20,2 | 71 % |
| Av. Brasil | 3514 | 21 | 15,8 → 16,9 | 11,2 → 10,3 | 21 % |
| Av. Civica | 106 | 0 | – → – | – → – | 0 % |
| Av. del Ejército | 931 | 0 | – → – | – → – | 0 % |
| Av. del Minero | 395 | 0 | – → – | – → – | 0 % |
| Av. Héroes del Chaco | 1083 | 22 | 11,5 → 10,7 | 8,6 → 8,1 | 86 % |
| Av. Panamericana | 1450 | 33 | 11,0 → 8,0 | 8,8 → 7,1 | 65 % |
| Av. Panorámica | 772 | 0 | – → – | – → – | 0 % |
| Av. Petot | 438 | 19 | 10,6 → 11,6 | 6,2 → 6,5 | 100 % |
| Av. Sargento Flores | 1931 | 2 | – → – | 11,7 → 14,8 | 13 % |
| Av. Villarroel | 2141 | 4 | – → – | 12,2 → 9,7 | 24 % |
| Ayacucho | 1715 | 48 | 10,6 → 9,9 | 6,2 → 7,0 | 91 % |
| Ballivián | 422 | 5 | 9,5 → 11,1 | 5,8 → 7,0 | 49 % |
| Baptista | 1003 | 1 | 10,6 → 15,5 | – → – | 12 % |
| Belzu | 219 | 12 | 15,9 → 12,3 | 10,4 → 6,8 | 100 % |
| Bolívar | 1829 | 41 | 10,3 → 10,5 | 5,8 → 5,8 | 70 % |
| Callejón Tupiza | 56 | 1 | 7,1 → 4,9 | – → – | 100 % |
| Calles sin nombre | 17190 | 109 | 10,3 → 11,2 | 6,2 → 7,3 | 24 % |
| Camacho | 779 | 11 | 10,6 → 12,0 | 6,2 → 5,7 | 76 % |
| Caro | 1848 | 58 | 10,6 → 10,1 | 6,2 → 6,1 | 68 % |
| Cochabamba | 1151 | 31 | 10,6 → 10,2 | 6,2 → 5,2 | 87 % |
| Diagonal | 91 | 1 | 12,6 → 12,7 | 8,1 → 6,2 | 100 % |
| Herrera | 1532 | 32 | 10,5 → 9,7 | 8,1 → 9,7 | 72 % |
| Junín | 2586 | 45 | 10,3 → 9,3 | 5,1 → 4,9 | 51 % |
| La Paz | 1620 | 52 | 11,8 → 11,3 | 6,8 → 6,4 | 98 % |
| La Plata | 1489 | 49 | 10,3 → 9,7 | 5,8 → 5,6 | 90 % |
| León | 1289 | 11 | – → – | 6,2 → 9,8 | 65 % |
| Linares | 723 | 20 | 10,6 → 11,6 | 7,6 → 5,4 | 85 % |
| Lira | 610 | 26 | 10,6 → 12,8 | 9,8 → 9,4 | 100 % |
| Montesinos | 1598 | 9 | 10,6 → 15,7 | 8,0 → 8,9 | 46 % |
| Murguía | 2569 | 22 | 10,4 → 11,3 | 6,2 → 6,2 | 36 % |
| Oblitas | 692 | 30 | 10,6 → 11,1 | 6,2 → 6,5 | 90 % |
| Pagador | 2645 | 81 | 10,6 → 12,9 | 6,2 → 7,5 | 88 % |
| Pasaje A | 74 | 0 | – → – | – → – | 0 % |
| Pasaje B | 74 | 0 | – → – | – → – | 0 % |
| Pasaje Baptista 2 | 146 | 1 | – → – | 3,2 → 6,5 | 54 % |
| Pasaje Brasil | 133 | 0 | – → – | – → – | 0 % |
| Pasaje Calvimontes | 102 | 0 | – → – | – → – | 0 % |
| Paso a Desnivel Av. Del Ejército | 848 | 4 | 26,1 → 24,9 | – → – | 42 % |
| Petot | 387 | 7 | 14,1 → 14,0 | 6,0 → 9,1 | 92 % |
| Pje. Arcilia Ortuño | 154 | 4 | 14,6 → 15,9 | 10,1 → 11,0 | 100 % |
| Pje. Barrientos | 116 | 6 | 13,5 → 16,2 | 8,2 → 8,8 | 100 % |
| Potosí | 2878 | 93 | 10,0 → 11,7 | 5,7 → 7,0 | 93 % |
| Presidente Montes | 1529 | 40 | 11,0 → 9,5 | 6,9 → 4,9 | 64 % |
| Prolongación Velasco Galvarro | 521 | 27 | 12,4 → 14,3 | 8,1 → 9,0 | 100 % |
| Raika Bakovic | 2735 | 47 | 12,9 → 14,5 | 8,4 → 10,0 | 64 % |
| Rodriguez | 1368 | 26 | 10,6 → 16,0 | 6,2 → 8,7 | 60 % |
| Rotonda Ex-Terminal | 71 | 0 | – → – | – → – | 0 % |
| San Felipe | 368 | 15 | 13,7 → 15,1 | 9,2 → 9,1 | 100 % |
| Santa Bárbara | 477 | 0 | – → – | – → – | 0 % |
| Santa Cruz | 157 | 1 | 10,6 → 11,2 | 6,8 → 6,6 | 44 % |
| Sargento Tejerina | 711 | 0 | – → – | – → – | 0 % |
| Soria Galvarro | 1786 | 51 | 9,0 → 8,9 | 4,7 → 5,0 | 77 % |
| Sotomayor | 608 | 29 | 10,9 → 11,7 | 6,5 → 7,2 | 98 % |
| Sucre | 2126 | 35 | 10,6 → 10,3 | 6,2 → 4,9 | 51 % |
| Tarapaca | 947 | 0 | – → – | – → – | 0 % |
| Tarapaca 1 | 53 | 1 | 10,6 → 12,4 | 6,2 → 6,0 | 100 % |
| Tarija | 330 | 4 | 11,3 → 12,3 | 6,9 → 7,9 | 35 % |
| Tejerina | 1256 | 13 | 10,6 → 10,6 | 6,2 → 6,4 | 27 % |
| Tupiza | 254 | 3 | – → – | 9,8 → 6,5 | 49 % |
| Vásquez | 373 | 0 | – → – | – → – | 0 % |
| Velasco Galvarro | 1911 | 46 | 13,1 → 17,1 | 8,8 → 8,8 | 84 % |
| Washington | 1383 | 41 | 10,6 → 10,7 | 6,2 → 5,3 | 88 % |

## Donde las fotos no bastan

- **Sin ninguna medida útil:** Tarapacá, Sargento Tejerina, Vásquez, avenidas Panorámica, del Minero, Cívica y del Ejército, el acceso al Hospital y los pasajes A, B, Brasil y Calvimontes.
- **Muy poca:** avenidas Brasil, Sargento Flores y Villarroel, Baptista, Santa Bárbara, Tejerina, Tarija y Murguía al este.
- **Calles sin nombre en el mapa:** sólo una cuarta parte tiene foto cercana, casi todas al este.
- **Tapadas por puestos o coches:** Bolívar y Adolfo Mier junto al mercado, Junín, Ayacucho y la Brasil. La calzada se ve; los muros, a menudo no.

## Avenidas del norte (`anchosNorte.js` y `medianasNorte.js`)

En el norte se midieron cuatro avenidas con mediana o franja central y se revisaron las calles del barrio (`x -1100..150`, `z -480..60`). Las medidas se tomaron combinando:

- Panorámicas de Street View (`scripts/anchos-medidas.txt`, `medidas_villarroel_flores.txt`, `medidas_zona.txt` y 22 vistas revisadas a pie de calle con fechas entre 2015 y 2024: La Paz 2015–2022, Sargento Flores 2015–2024, Potosí norte 2018–2024, Héroes del Chaco 2015–2022).
- Ortografía aérea Bing Aerial z19 (~0,28 m/px), contrastada sobre los muros y bordillos del juego (observado un corrimiento sistemático de ~2,5 m al sur en el extremo oeste junto al Hospital Obrero, coherente con `noreste/plazas.js`).
- Los ajustes de trazado viven en `src/world/anchosNorte.js` (sin modificar `anchosMedidos.json`) y las medianas en `src/world/medianasNorte.js`. No se tocó el empalme de Av. Villarroel (`x -130..-90, z 60..165`), el Regimiento Camacho ni el Hospital Obrero.

### Av. La Paz norte (`z -244` a `-528`)

Sin mediana al sur de `z -180` (comprobado en panorámica 2015). Entre el semáforo de Sargento Flores (`z -244`) y la garita del norte (`z -528`) los muros ya coincidían con la realidad (`21,2–24,8 m`), pero las aceras eran estrechas (~2 m) y faltaba la mediana de `z -244` a `-397`. Se acercaron los bordillos a las aceras arboladas reales (`3,4–4,3 m`), se añadió el pórtico señalizador verde en `z -243,5` (`3.5 m / CIUDADELAS` hacia el norte y `TERMINAL / AEROPUERTO`, `CENTRO / RANCHERIA`, `C. SAN JOSE` hacia el sur) y 5 tramos continuos de jardinera central con cortes reales en `z -336..-348`, Sotomayor (`-381..-395`), `z -426..-437` y pórtico del regimiento (`-485..-501`).

| Sección (`z`) | Acera O | Calzada O | Mediana | Calzada E | Acera E | Entre muros (antes → después / real) | Fuente y año |
|---|---:|---:|---:|---:|---:|---|---|
| `-250` (junto al pórtico) | 3,6 m | 5,8 m | 2,45 m | 5,8 m | 3,4 m | 21,2 → 21,2 / ~21,5 m | SV 2015, 2017 · Bing z19 |
| `-274` (captura 18, FCEFA) | 3,7 m | 6,1 m | 2,45 m | 6,1 m | 3,6 m | 21,8 → 21,8 / ~22,5 m | SV 2022 · Bing z19 |
| `-310` | 3,8 m | 6,4 m | 2,45 m | 6,4 m | 3,8 m | 22,8 → 22,8 / 23,5–24,5 m | SV 2022 · `anchos-medidas` |
| `-360` (al sur de Sotomayor) | 4,0 m | 6,7 m | 2,65 m | 6,7 m | 4,1 m | 24,1 → 24,1 / 24,0 m | SV 2022 · `anchos-medidas` |
| `-410` (norte de Sotomayor) | 3,4 m | 6,8 m | 2,85 m | 6,8 m | 4,3 m | 24,2 → 24,2 / 24,4 m | SV 2019 · `anchos-medidas` |
| `-460` (frente al regimiento) | 3,4 m | 7,0 m | 2,95 m | 7,0 m | 4,2 m | 24,6 → 24,6 / 24,5–24,8 m | SV 2019 · `anchos-medidas` |
| `-515` (norte del pórtico) | 4,9 m | 8,0 m | 2,95 m | 8,0 m | 4,2 m | 28,1 → 28,1 / ~27 m (retranqueo O) | SV 2019 · Bing z19 |

### Av. Sargento Flores (`x -1100` a `-130`)

Entre La Paz (`x -737`) y Potosí (`x -360`) el juego tenía un ensanchamiento artificial de `25,8` a `32,5 m` entre muros (captura 17 en Vásquez–6 de Octubre) y sin mediana al oeste de 6 de Octubre. En realidad sigue un eje recto uniforme de **`22,4 m` entre muros y `16,8 m` entre bordillos** (`2,6 m` acera N + `7,15 m` calzada N + `2,50 m` alameda con reja verde + `7,15 m` calzada S + `3,0 m` acera S). Al oeste de La Paz se conserva el conjunto existente del parque y la plaza Flores y sólo se amplía el bordillo del Hospital Obrero a `3,0 m` sin tocar su muro. En la curva SE (`x -240..-130`) los muros (`26,1 m`) y parterres ya coincidían con `medidas_villarroel_flores.txt` (`26,4 m`) y las panorámicas 2021–2024. El mapa de manzanas del juego termina al oeste en `x ≈ -1122`, por lo que el tramo `x -2101..-1122` queda fuera del borde mapeado.

| Sección (`x`) | Acera N | Calzada N | Mediana | Calzada S | Acera S | Entre muros (antes → después / real) | Fuente y año |
|---|---:|---:|---:|---:|---:|---|---|
| `-820` (Hospital Obrero / Plaza Flores) | 2,3 m | 13,3 m* | 6,50 m (plaza) | 13,3 m* | 3,0 m | 38,5 → 38,5 / ~38 m (plaza abierta) | SV 2024 · Bing z19 |
| `-700` (La Paz – Vásquez) | 2,6 m | 7,15 m | 2,50 m | 7,15 m | 3,0 m | 25,8 → 22,4 / ~22,4 m | SV 2015 · Bing z19 |
| `-640` (La Paz – Vásquez) | 2,6 m | 7,15 m | 2,50 m | 7,15 m | 3,0 m | 26,3 → 22,4 / ~22,4 m | SV 2015 · Bing z19 |
| `-550` (Vásquez – 6 Oct, captura 17) | 2,6 m | 7,15 m | 2,50 m | 7,15 m | 3,0 m | 32,5 → 22,4 / ~22,4 m | SV 2015, 2019 · Bing z19 |
| `-490` (Vásquez – 6 Oct, Royal/Arce) | 2,6 m | 7,15 m | 2,50 m | 7,15 m | 3,0 m | 32,5 → 22,4 / ~22,4 m | SV 2019 · Bing z19 |
| `-400` (6 Oct – Potosí, Harasic) | 2,6 m | 7,15 m | 2,50 m | 7,15 m | 3,0 m | 31,5 → 22,4 / 22,4 m | SV 2019 · `medidas_villarroel_flores` |
| `-320` (Potosí – Parque Achával) | 2,4 m | 11,2 m | 2,50 m | 11,2 m | 2,3 m | 29,6 → 29,6 / ~29 m (abertura parque) | SV 2019 · Bing z19 |
| `-200` (curva SE, sin tocar Villarroel) | 2,5 m | 10,0 m | 2,40 m | 9,5 m | 2,2 m | 26,1 → 26,1 / 26,4 m | SV 2021, 2024 · `medidas_villarroel_flores` |

*\*En `-820` el ancho libre varía por las plataformas circulares de Plaza Flores; se mantuvieron las piezas existentes.*

### Potosí norte (`z -275` a `-585`)

Entre Barrientos y Sotomayor los muros (`23,8 m`) ya eran correctos; se centró la mediana escalonada en el eje exacto de bordillos. Entre Sotomayor y Santa Cruz el bloque este estaba `2,5 m` al oeste (`20,4 m` en lugar de `~23 m` reales) y al norte de Santa Cruz (Facultad Técnica) ambos lados se cerraban a `16,3 m`; se ensancharon a `22,9 m` y `23,7 m` respectivamente y se unificó la jardinera escalonada roja con tapa blanca y luminarias dobles en los tres tramos.

| Sección (`z`) | Acera O | Calzada O | Mediana | Calzada E | Acera E | Entre muros (antes → después / real) | Fuente y año |
|---|---:|---:|---:|---:|---:|---|---|
| `-295` (Barrientos – Sotomayor) | 4,0 m | 7,3 m | 1,52 m | 7,3 m | 3,7 m | 23,8 → 23,8 / 22,8–24,6 m | SV 2022 · `medidas_zona` |
| `-350` (Sotomayor – Santa Cruz) | 2,0 m | 8,5 m | 1,52 m | 8,5 m | 2,3 m | 20,4 → 22,9 / ~23,0 m | SV 2018 · Bing z19 |
| `-400` (Sotomayor – Santa Cruz) | 1,9 m | 8,5 m | 1,52 m | 8,5 m | 2,3 m | 20,4 → 22,9 / ~23,0 m | SV 2018 · Bing z19 |
| `-440` (Sotomayor – Santa Cruz) | 1,9 m | 8,6 m | 1,52 m | 8,6 m | 2,3 m | 20,3 → 22,8 / ~23,0 m | SV 2018 · Bing z19 |
| `-485` (Facultad Técnica) | 2,0 m | 9,1 m | 1,52 m | 9,1 m | 2,0 m | 16,3 → 23,7 / ~23,0 m | SV 2024 · Bing z19 |
| `-540` (Facultad Técnica) | 2,0 m | 9,1 m | 1,52 m | 9,1 m | 2,0 m | 16,3 → 23,7 / ~23,0 m | SV 2024 · Bing z19 |

### Av. Héroes del Chaco (`z -318` a `+154`)

El juego mostraba `11,8–15,7 m` de asfalto continuo hasta el muro ferroviario oeste. En la realidad la calzada este asfaltada mide `8,0–9,0 m` (`medidas_zona.txt` y panorámicas 2015–2022) y el costado oeste lo ocupa una franja de tierra apisonada con la vía férrea de trocha métrica (`1,0 m`), bordillo bajo y luminarias rojas de brazo simple. Se añadió esa franja de `z -318` a `z +154` (con paso a nivel en `z -188..-176` y deteniéndose antes del empalme de Villarroel en `z +165`), dejando `8,4–8,55 m` de asfalto libre y conservando despejada la banda de la ruta del Carnaval (`m = 0..176`, `d = -3,9..+4,65 m`) y los vehículos de `northTraffic.js`. Se desactivó el aparcamiento automático pegado al muro ferroviario (`noreste/bordes.js`).

| Sección (`z`) | Acera O | Franja tierra + vía | Calzada E asfalto (antes → después / real) | Acera E | Fuente y año |
|---|---:|---:|---|---:|---|
| `-315` | 2,3 m | 6,8 m | 15,7 → 8,4 / 8,2–9,1 m | 2,3 m | SV 2015 · `medidas_zona` |
| `-255` | 2,3 m | 5,6 m | 13,3 → 8,4 / 8,0–8,8 m | 2,3 m | SV 2015 · `medidas_zona` |
| `-195` | 2,3 m | 5,3 m | 13,7 → 8,4 / 8,1–8,8 m | 2,3 m | SV 2015 · `medidas_zona` |
| `-155` | 2,3 m | 3,7 m | 12,1 → 8,4 / 8,0–8,8 m | 2,3 m | SV 2015 · `medidas_zona` |
| `-95` | 2,3 m | 3,8 m | 12,4 → 8,4 / 7,9–8,7 m | 2,3 m | SV 2015 · `medidas_zona` |
| `+30` (depósito ferroviario) | 1,0 m | 3,8 m | 12,3 → 8,55 / 8,1–8,9 m | 4,6 m | SV 2022 · `medidas_zona` |
| `+105` (mural Bolivia) | 0,8 m | 4,7 m | 13,1 → 8,55 / 8,2–9,0 m | 2,0 m | SV 2022 · Bing z19 |
| `+145` (antes de Villarroel) | 1,3 m | 5,1 m | 13,5 → 8,55 / 8,2–9,0 m | 2,0 m | SV 2022 · Bing z19 |

### Repaso del barrio norte (`x -1100..150`, `z -480..60`)

Se contrastó la mediana por cuadra de todas las lecturas fiables (`c2`/`c3`) de `scripts/anchos-medidas.txt`:

- **Corregidas (> 0,7 m sistemático):**
  - **Oblitas al oeste de La Paz (`x -815..-730`):** los muros se estrechaban de `12,8` a `10,1 m` frente a `11,8–12,7 m` reales; enderezado el extremo oeste a `11,5–12,9 m` conservando los bordillos (`7,0 m`).
  - **Prolongación Velasco Galvarro norte (`z -455..-373`):** calzada demasiado ancha (`10,0–10,4 m` frente a `8,4–9,4 m` reales); bordillos ajustados a `8,7–9,3 m` conservando los muros (`14,5 m`).
- **Comprobadas y ya dentro de ±0,7 m por mediana de cuadra:** 6 de Octubre, Sotomayor, Lira, Oblitas (al este de La Paz), Pagador, Santa Cruz, Pje. Barrientos, Pje. Arcilia Ortuño y La Paz al sur de Sargento Flores.
- **Sin cobertura fotográfica suficiente:** **Vásquez** no tiene lecturas fiables de sección completa en `scripts/anchos-medidas.txt` (sólo 6 entradas en bocacalles o de un solo lado); se comprobó en Bing z19 que sus manzanas coinciden con los `~11 m` reales y se dejó sin cambios. Tampoco se movieron lotes abiertos o canchas (Raika Bakovic junto a la explanada norte y Prolongación Velasco Galvarro en `z -312`).
