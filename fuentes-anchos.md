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

## Revisión de la calle Bolívar de punta a punta

Las panorámicas del mercado y de las cuadras orientales de la calle Bolívar estaban tapadas por puestos, lonas y coches, o distorsionadas por aceras en escalón. Al sumarse las diferencias del mapa base con los ajustes de ruta y de `anchosMedidos.json`, la calle aparecía ensanchándose hacia el este hasta llegar a 16 m en el mercado y al este de Tarapacá, y mostraba saltos bruscos en Linares–Petot (8,9 m), en Potosí–Pagador (11,8 m frente a Bata) y en 6 de Agosto–Raika Bakovic (8,9 m).

Para corregirla sin tocar `anchosMedidos.json` ni el frente de la Plaza 10 de Febrero (`x: -1120..-950`), se midió cada una de las 18 cuadras (de Av. Panamericana al este de Tarapacá) combinando ortofoto aérea **Bing Aerial** (zoom 19, `0,284 m/px`), comprobación temporal en **Esri World Imagery Vivid** (toma `2025-06-21`, resolución `0,34 m`) y 19 panorámicas de **Google Street View** (2015–2022). La corrección vive en `src/world/anchosBolivar.js`, aplicada tras `desplazarSeisAgosto` para conservar los 29 m de la Av. 6 de Agosto en el cruce.

### Lecturas dudosas comprobadas

- **`x = -609` (Potosí – Pagador, junto a Bata):** la lectura previa daba 12,1 m (`-4,0` / `+8,1`). En la ortofoto y en las panorámicas (`mMQK7SbHDMT4_Vj4jk0G5w` y 396 Bolívar) el muro sur se mantiene alineado a ~5,05 m del eje; la lectura de `+8,1` captó un local retranqueado. El ancho real de la cuadra es ~10,1 m (calzada ~5,8 m).
- **`x = +120..+130` (al este de Tarapacá):** las lecturas previas daban 18,3–19,5 m (`-9,6` / `+9,9` y `-8,8` / `+9,5`). Las panorámicas (`3PMd1s4B40J_rb7eX41jkw`, `k6Kr6aFn5b-rq7M4rkYdeQ`) confirman que las aceras están elevadas en dos escalones sobre la calzada, lo que alarga ~1,2× la proyección sobre el suelo, y que la calle sigue la misma línea del Mercado Bolívar sin abrirse a 19 m. La ortofoto (Bing z19 y Esri `2025-06-21`) mide ~14,4 m entre muros y ~9,5 m de calzada.
- **Mercado Bolívar (Tejerina – Tarapacá):** el ensanche a ~14,3 m respecto a las cuadras anteriores (11,0–12,4 m) sí es real; se recorta únicamente el exceso de ~1,3 m que había introducido la proyección sobre acera escalonada.

### Tabla cuadra a cuadra (oeste → este)

Medidas en metros (entre muros / calzada). «Sin cambio» indica cuadras que ya coincidían con la ortofoto y las panorámicas, o el frente de plaza excluido.

| Cuadra | Antes (m) | Medido real (m) | Aplicado (m) | Fuentes y notas |
|---|---|---|---|---|
| Panamericana – Baptista | 10,9 / 7,2 | ~10,8 / 7,1 | Sin cambio | Bing z19 + SV `r0lf_eEnyJ9TMG0byS9v0Q` (2022) |
| Baptista – Linares | 12,7 / 8,2 | ~11,6 / 7,4 | 11,6 / 7,4 | Bing z19 + SV `bNEy3AIYNgocQruWdY4t_w` |
| Linares – Petot | 8,9 / 5,9 | ~11,2 / 7,0 | 11,2 / 7,0 | Corrige estrechamiento sin pano; Bing z19 + SV Petot |
| Petot – Camacho | 12,0 / 5,8 | ~11,8 / 5,8 | Sin cambio | Acera norte ancha real; SV `znHQTgPrRfzTr2QrWKuU7A` |
| Camacho – Washington | 9,3 / 5,0 | ~9,4 / 5,0 | Sin cambio | Bing z19 + 3 lecturas c3 (`Q7ZT9LdKN_NfJSRAQG-22g`) |
| Washington – P. Montes | 10,0 / 6,1 | ~10,0 / 6,0 | Sin cambio | Coincide y linda con el frente de plaza |
| P. Montes – La Plata | Plaza | — | Excluido | Frente de la Plaza 10 de Febrero (`x: -1120..-950`) |
| La Plata – Soria Galvarro | 10,5 / 6,3 | ~10,4 / 6,2 | Sin cambio | Bing z19 + SV `bE7Vlpiun8s5yLJlhw-5iQ` |
| Soria Galvarro – 6 de Octubre | 12,0 / 5,0 | ~11,7 / 5,0 | Sin cambio | Acera ancha real (Colegio San Francisco; `Y_YcpyK9OkPJfVjDHGP-hQ`) |
| 6 de Octubre – Potosí | 9,2 / 5,0 | ~9,6 / 5,4 | 9,6 / 5,4 | Bing z19 + SV; transición continua hacia Bata |
| Potosí – Pagador (Bata) | 11,8 / 7,4 | ~10,1 / 5,8 | 10,1 / 5,8 | Descarta lectura de 12,1 m en `-609`; SV `mMQK7SbHDMT4_Vj4jk0G5w` |
| Pagador – Velasco Galvarro | 13,1 / 8,4 | ~11,0 / 6,8 | 11,0 / 6,8 | Frente sur recortaba 2,2 m de edificios; SV `Q3HRm_uer5eo46nTAYKTEQ` |
| Velasco Galvarro – Av. 6 de Agosto | 16,0 / 13,0 | ~11,0 / 7,4 | 11,0 / 7,4 | Frente norte estaba 5 m tras los quioscos; puestos reubicados en calzada (`EewR9lo8q4jtHzW3dXwLqw`) |
| Av. 6 de Agosto – Raika Bakovic | 8,9 / 5,1 | ~11,0 / 7,2 | 11,0 / 7,2 | Corrige estrangulamiento al cruzar la 6 de Agosto (`5tbvV-WzxvVXKpzbZNoHgA`) |
| Raika Bakovic – Av. Brasil | 14,0 / 9,4 | ~12,2 / 8,0 | 12,2 / 8,0 | Bing z19 + SV `xJKgvG-4nY3437xQO_-vwQ` (2015) |
| Av. Brasil – Tejerina | 13,9 / 9,3 | ~12,4 / 8,2 | 12,4 / 8,2 | Bing z19 + SV `n_WamoJz8hYJpLHLemiknA` (2015) |
| Tejerina – Tarapacá (Mercado Bolívar) | 15,6 / 9,5 | ~14,3 / 9,4 | 14,3 / 9,4 | Ensanche real del mercado; Bing z19 + Esri 2025 + SV `kYmW9KYbvgE5PHgz2HkbAQ` |
| Tarapacá – Este | 16,3 / 10,0 | ~14,4 / 9,5 | 14,4 / 9,5 | Descarta 18–19 m por aceras elevadas; Bing z19 + Esri 2025 + SV `3PMd1s4B40J_rb7eX41jkw` |

En Velasco Galvarro – Av. 6 de Agosto, la distancia entre los frentes fijos de quioscos se midió directamente en la ortofoto (11,0 m); el reparto entre calzada libre (7,4 m) y aceras (1,8 m por lado) bajo las lonas y el ancho del pasillo entre puestos del juego se estimaron a partir de la panorámica `EewR9lo8q4jtHzW3dXwLqw` y las cuadras contiguas.
