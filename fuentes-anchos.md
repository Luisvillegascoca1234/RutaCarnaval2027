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
- En la Panamericana, donde el mapa lleva dos vías juntas, el hueco no se estrecha porque una acabaría dentro de una manzana. De Linares a la cancha Iuricancho sí van las dos calzadas (`anchosPanamericana.js`, `fuentes-oeste.md`).
- No cuentan los edificios retirados de la línea ni las chapas de obra.
- La ruta del Carnaval no se mueve: sus bordillos llevan las graderías y el desfile. La excepción es la 6 de Agosto: las fotos dan unos 29 m entre muros y el juego tenía 24,5, así que se retiraron los muros (`desplazarSeisAgosto`) y la calzada, que ya coincidía, no se tocó.
- En las avenidas con jardín central que el juego dibuja como una sola calzada (Brasil, Sargento Flores, Villarroel, Ejército y el norte de Potosí), medir un lado no estrecha la avenida.
- Los puntos escritos a mano junto a una fachada la acompañan con `src/world/seguirMuro.js`, y lo que hay en la acera acompaña al muro y al bordillo.

## Cómo casan las cuadras en cada cruce

Medida cada cuadra por su lado, el muro de una acera podía saltar varios metros de una manzana a la siguiente. `node scripts/continuidad.mjs` escribe `src/world/continuidad.json`, que se suma detrás de los anchos y de las capas de zona y antes de las ochavas. Resuelve la ciudad entera a la vez:

- Los muros casan en el cruce cuando el salto pasa de 0,25 m. Los de menos se quedan como están.
- El ancho medido no cambia: los dos muros de la calle se corren juntos. Donde no hay medida ni una foto que vea las dos fachadas, la cuadra cede.
- La Paz, Rodríguez y Baptista conservan su ancho en toda la calle. La 6 de Agosto y la Villarroel, además, no se mueven: una lleva las graderías y la otra una alameda medida por mitades. Lo que eso deja sin casar se apunta como `ancho aprobado`, que no es un quiebre medido.
- Los bordillos siguen a su muro. Las isletas y las medianas no se mueven.
- Todo lo que cuelga de un muro (portales, letreros, postes, vistas) lo sigue con `src/world/seguirMuro.js`.

Los saltos que son así en la realidad se apuntan, con su prueba, en `scripts/quiebres-*.txt`; el que sólo tenía una foto aérea y medía menos de unos 2 m se alineó y quedó como `dudoso`:

| Línea | Qué hace |
|---|---|
| `quiebre\|x\|z\|rumbo\|prueba` | El salto es real y se deja |
| `salto\|x\|z\|rumbo\|metros\|prueba` | El salto es real y mide eso |
| `falso\|x\|z\|rumbo\|motivo` | No son la misma línea de fachada |
| `alinear\|x\|z\|rumbo\|prueba` | Casa aunque el salto pase del límite automático de 3,5 m |
| `dudoso\|x\|z\|rumbo\|prueba` | Alineado con pruebas flojas: conviene mirarlo otra vez |
| `ancho\|x\|z\|metros\|prueba` | Ancho que debe tener la calle en ese punto |
| `fijo\|x\|z\|radio\|motivo` | Zona levantada a mano: ceden las vecinas |

Orden de trabajo tras tocar la traza o un quiebre: `node scripts/continuidad.mjs`, `node scripts/test-cuadras.js`, `scripts/relieve-calles.py` y `node scripts/anclas.mjs --fija`. `node scripts/desfases.mjs` lista los saltos con el valor de antes y el de ahora.

`node scripts/fachadas.mjs [x0,z0,x1,z1]` busca las fachadas que no siguieron a su muro. Levanta la ciudad con la capa y sin ella, la mira desde arriba y avisa donde detrás de una fachada quedó un hueco, donde la fachada se cayó, donde algo salió a la acera y donde el sorteo dio otra casa. Da también una cámara para mirarlo de pie. No todo aviso es un fallo: un puesto o un portón que se corrió con su muro también sale.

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

## Av. Villarroel

Revisión completa de la Av. Villarroel desde la pasarela Belzu (6 de Octubre, `x = -495`) hasta el límite oriental del cinturón 3D (`x = 650`; en `streets.json` la vía sigue hasta Circunvalación en `x = 1326`, fuera del casco construido). Se aplica mediante una capa independiente (`src/world/anchosVillarroel.js` y `src/world/medianasVillarroel.js`), sin tocar `src/world/anchosMedidos.json`.

### Fuentes y fechas

- **Ortofoto aérea principal:** Bing Aerial nivel 19 (`~0,284 m/px` en Oruro), calibrada contra las huellas edificadas del juego (corrimiento uniforme de ~2,2 m al sur respecto a OSM; los anchos relativos muro–bordillo–mediana–bordillo–muro son invariantes al corrimiento, precisión ~±0,4 m). Muestra el Distribuidor Villarroel–Sargento Flores terminado y abierto al tráfico.
- **Contraste aéreo reciente:** Esri World Imagery nivel 17, fecha de captura verificada **2025-06-21** (Vivid 0,34 m), que confirma la vigencia de la geometría del distribuidor, los jardines centrales y el estrechamiento al este de la Av. Tacna. Al este del cinturón (`x = 650…1326`) se revisó Bing nivel 18 (`~0,57 m/px`).
- **Vistas de calle:** 16 panorámicas de Google Street View a lo largo de la avenida (capturas 2015–2024 desde 6 de Octubre hasta el este de Av. Tacna) y contraste con las fotos de referencia de obra y estado actual.
- **Dato medido vs. estimado:** los anchos entre muros, entre bordillos, de calzadas y de mediana están **medidos** sobre la aérea z19 y contrastados con Street View. Donde un muro queda tras sombra de bloque alto (edificio de 8 plantas al este de Av. Tacna) o tras terraza/explanada abierta (plaza Terrazas y explanada sur Brasil–Borde Este), la línea de fachada se contrastó con las cuadras adyacentes de 1–2 plantas y se anota como *estimada* cuando hay retranqueo abierto.

### Medidas por tramo (oeste → este)

Valores en metros: `Ac. N` (acera norte), `Calz. N` (calzada norte), `Mediana` (paseo/alameda/distribuidor/jardín central), `Calz. S` (calzada sur), `Ac. S` (acera sur), `M-M` (entre muros) y `B-B` (entre bordillos exteriores).

| Tramo (aprox. `x`) | Antes juego `M-M` / `B-B` | Medido real `M-M` / `B-B` | `Ac. N` | `Calz. N` | `Mediana` | `Calz. S` | `Ac. S` | Tipo de mediana y notas |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 6 de Octubre – Potosí (`-495…-396`) | 33,4–34,3 / 26,5–27,4 | 30,5 / 24,5 | 3,0 | 6,0–6,5 | 11,5–12,0 | 6,5 | 3,0 | Paseo peatonal (`paseoVillarroel`), desembarcos pasarela Belzu en `-485…-480`. |
| Potosí – Pagador (`-396…-269`) | 35,5–35,6 / 30,9 | 33,5 / 27,5 | 3,0 | 6,0 | 15,0 | 6,5 | 3,0 | Alameda central arbolada con fuente y plataforma (`alamedaVillarroel`). |
| Pagador – Velasco Galvarro (`-269…-168`) | 34,2–35,9 / 29,9–31,4 | 33,0–33,5 / 27,0–27,5 | 3,0 | 6,0 | 14,5–15,0 | 6,5 | 3,0 | Alameda central con glorieta octogonal (`alameda`). |
| Velasco – Sgto. Flores (`-165…-95`) | 34,3–35,8 / 30,0–31,3 | 34,5–35,0 / 28,5–29,0 | 3,0 | 6,0 | 15,5 | 7,0–7,5 | 3,0 | Rampa oeste del distribuidor (estado 2025); cruce con ramal norte a Sargento Flores (`x -130…-90, z 60…165`). |
| 6 de Agosto – Raika Bakovic (`-40…+55`) | 32,8–35,0 / 28,2–30,4 | 33,0–35,0 / 27,5–29,0 | 2,5–3,0 | 6,5 | 15,5 | 5,5–7,0 | 3,0 | Tablero y rampa este del distribuidor sobre la ruta de la 6 de Agosto. |
| Raika Bakovic – Av. Brasil (`+60…+175`) | 49,1* / 44,6* | ~43* / ~37* | 2,5–3,0 | 8,0 | 7,5–8,0 | 13,5–14,0 | *(explanada)* | Mediana del Grifo Gigante (`medianaAgua`) y dársena ancha ante la Ex-Terminal hasta la rotonda (`170, 236`). *Sin fachada sur alineada por la explanada de la terminal. |
| Av. Brasil – Tejerina (`+178…+266`) | 33,1* / 29,8 | 29* / 26,0 | 2,5 *(est. en plaza)* | 8,0 | 10,0–10,5 | 8,0 | *(explanada)* | Mediana ajardinada en dos hileras de arriates trapeciales de ladrillo rojo, paseo adoquinado, bancos, farolas dobles y faroles rojos de copa. En el juego medía 4,5 m (jardineras 2,2 m). Corte en Tejerina (`x 266…278`). |
| Tejerina – Borde Este (`+278…+386`) | 40,1–41,5* / 35,5–37,0* | ~38* / 26,5 | *(acera ancha)* | 8,0 | 10,5 | 8,0 | *(explanada)* | Misma mediana ajardinada de 10,5 m (en el juego 5,6–6,4 m); acera norte ancha (`aceraNorte`) con arriates hexagonales; explanada de servicio al sur. Corte en borde este (`x 386…400`). |
| Borde Este – Av. Tacna (`+400…+506`) | 33,6–33,9 / 29,8–30,9 | 32,0 / 26,0 | 2,5–3,0 | 7,5 | 10,5 | 8,0 | 3,0–3,5 | Misma mediana ajardinada de 10,5 m en dos tramos (`400…445` y `458…506`), con corte transversal en `x 445…458`. Cruce de Av. Tacna (`x 506…536`) completamente abierto con pórtico metálico al este. |
| Este de Av. Tacna (`+536…+650`, cinturón) | 31,4–33,1 / 28,4–30,1 | 25,0 / 19,0 | 3,0 *(est. en torre)* | 8,0 | 3,0 | 8,0 | 3,0 | La avenida se estrecha ~7–9 m respecto al mapa y la mediana pasa a un parterre central angosto de 3,0 m con césped, árboles jóvenes y farolas dobles centrales. |
| Continuación fuera del cinturón (`+650…+1326`, hasta Circunvalación) | *(sólo `streets.json`)* | ~24–25 / ~19 *(Bing z18)* | ~3,0 *(est.)* | ~8,0 | ~2,5–3,0 | ~8,0 | ~3,0 *(est.)* | Misma sección angosta con mediana fina hasta la rotonda de Circunvalación; fuera del área edificada en 3D. |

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
