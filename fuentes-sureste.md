# Fuentes de la zona sureste

Qué se observó, con qué fecha, y qué se estimó en cada calle. El método y las
fuentes generales están en [fuentes-centro.md](fuentes-centro.md).

La zona va de Herrera al borde sur y de la vía férrea a Tarapacá. Todas las
fachadas están declaradas predio a predio. La geometría es propia: no se
copiaron fotos ni texturas. Los rótulos son nombres de comercio legibles en las
fotos; no se reprodujeron nombres de personas, campañas ni pintadas.

## Fuentes generales

| Fuente | Fecha | Uso |
| --- | --- | --- |
| Panorámicas de Google Street View | julio y agosto de 2015 | Plantas, vanos, colores, rótulos, veredas, puestos y vehículos. Cada vista de [vistas.json](src/world/sureste/vistas.json) guarda su panorama y su rumbo. |
| Imagen satelital de Google | © 2026 | Lotes, cubiertas, patios, ancho real de las calles y todo lo que no tiene fotografía a pie de calle. |
| OpenStreetMap | datos del 28 de julio y del 21 de diciembre de 2026 | Ejes, manzanas, vías férreas y nombres de calle. |

Las fotos no aseguran que un comercio o una obra siga igual. Por lo general se
siguió la calle de 2015. El paso a desnivel se muestra en el paseo actual y se
oculta al comparar la calle con las panorámicas anteriores a las obras.

## Paso a desnivel de Cochabamba y la avenida del Ejército

[La Razón](https://hemeroteca.larazon.bo/sociedad/2016/02/04/evo-anuncia-bs-298-mm-de-inversion-en-servicios/)
sitúa el inicio de las obras en febrero de 2016. [El Fulgor](https://elfulgor.com/noticias/oruro/obra-de-paso-a-desnivel-de-la-avenida-del-ejercito-no-sera-recibida-por-la-alcaldia)
da 774 m para el conjunto y fecha la apertura al tráfico el 1 de diciembre de
2020. Su foto de 2022 muestra los pretiles de hormigón, las bandas negras y
amarillas del zócalo y las luces bajas.

En las aéreas de rodolfovar del 22 de julio de 2025 se distinguen la
[subida de un carril desde Velasco](https://www.mapillary.com/app/?pKey=972966998630047&focus=photo),
[el paso sobre la vía](https://www.mapillary.com/app/?pKey=1542564117436202&focus=photo)
y [la bajada independiente frente a la 6 de Agosto](https://www.mapillary.com/app/?pKey=1433485917785949&focus=photo).
El tablero continúa sobre Raika Bakovic. La imagen de Bing y las
[fotos de las vigas, pilas y arcos](https://es.scribd.com/document/841503473/PUENTES-2025)
permiten situar los dos arcos sobre Brasil.

En el [modelo](src/world/puenteCochabamba.js) hay unos 756 m entre los pies de
rampa. La diferencia con la longitud publicada deja libres los cruces de los
extremos. Se estimaron los acuerdos de pendiente, los 4,44 m por sentido
incluidas las defensas, el gálibo de unos 6,6 m sobre los rieles y la separación
de las pilas. Las manchas, los trazos de pintura, las barandas y la disposición
de los toldos son interpretaciones. Se mantuvo el monumento al marino.

## Lo que no se modeló

- **Templo al este de Tarapacá**, en el extremo sureste. Cae fuera de las
  manzanas del mapa.
- **Destinos de los minibuses.** En las paradas sólo se lee «M. Bolívar», sobre
  Tarapacá. Los demás destinos no se rotularon.

## Calles con fotografía propia

| Calle | Fecha | Observado | Estimado |
| --- | --- | --- | --- |
| Raika Bakovic, de Ayacucho a Murguía | agosto de 2015 | La [esquina curva granate de Ayacucho](https://www.google.com/maps/@?api=1&map_action=pano&pano=1WUlcDnMgBOi7cD9mImmAg&heading=250&pitch=5), el edificio andino anaranjado y las vidrierías [antes de Junín](https://www.google.com/maps/@?api=1&map_action=pano&pano=E4NsUy1V00CbwSbP92uB3g&heading=150&pitch=5) y [después](https://www.google.com/maps/@?api=1&map_action=pano&pano=BbVETelSrfyZFruGNGutig&heading=300&pitch=4), el [centro comercial verde agua](https://www.google.com/maps/@?api=1&map_action=pano&pano=yuvx1qpZ4-a-hZgDrnaSNA&heading=235&pitch=8), el esqueleto de siete plantas de Mier, las [casetas junto a la vía](https://www.google.com/maps/@?api=1&map_action=pano&pano=2F6-RO4NWt1E5LyXCakKSg&heading=195&pitch=5), el [edificio de miradores y la torre salmón de Sucre](https://www.google.com/maps/@?api=1&map_action=pano&pano=y6vaGoJk5_VVIGksoUGcag&heading=195&pitch=8), la [casa entramada en blanco y negro](https://www.google.com/maps/@?api=1&map_action=pano&pano=at6jly51URLGd6WLsNBIxQ&heading=215&pitch=9) y la [esquina de Murguía](https://www.google.com/maps/@?api=1&map_action=pano&pano=l6Q5SU0pd-T_aBDYWFdWaQ&heading=110&pitch=5) | Fondos de lote, alturas por encima de 14 m y lo que tapan los puestos |
| Raika Bakovic, de Herrera a Ayacucho | agosto de 2015, sólo en los cruces | Lo visible desde [Herrera](https://www.google.com/maps/@?api=1&map_action=pano&pano=uEgDlpn3nWdG-ywrR2A5wQ&heading=230&pitch=3), [Ejército](https://www.google.com/maps/@?api=1&map_action=pano&pano=OdYjkF41BttX2g2EOwQMrw&heading=20&pitch=4) y Ayacucho | El interior de las cuadras: lotes y cubiertas del satélite, alzados sobrios |
| Raika Bakovic, de Murguía al borde sur | agosto de 2015 | Tapias de adobe, el muro de la cancha del colegio, la yesería y el chalet de piedra laja | El extremo sur, cerrado al paso |
| Brasil, de Herrera a Sucre | julio y agosto de 2015 | Las dos veredas desde ambas calzadas: [colegio y muros viejos](https://www.google.com/maps/@?api=1&map_action=pano&pano=69AzWg48Uy6H90Kk0ovX0A&heading=137&pitch=4), [talleres de motos](https://www.google.com/maps/@?api=1&map_action=pano&pano=X5sGVa4fGc2Sk5MfW0OcCA&heading=131&pitch=8), [bloque curvo de Caro](https://www.google.com/maps/@?api=1&map_action=pano&pano=tTnizUHImO8QspxF3ipQLg&heading=142&pitch=7), [Moto Centro](https://www.google.com/maps/@?api=1&map_action=pano&pano=OSxe8A12FrQTaXU-lNJF9g&heading=341&pitch=6), [torre de Ayacucho](https://www.google.com/maps/@?api=1&map_action=pano&pano=0XgvBBNKNu6x6ou68pMm-Q&heading=156&pitch=15), [cuadra de Junín a Mier](https://www.google.com/maps/@?api=1&map_action=pano&pano=zUPmXVZQO3YxriubHdeOiQ&heading=146&pitch=5), [edificio Capuma](https://www.google.com/maps/@?api=1&map_action=pano&pano=oYOVphJWQVLhyc2veAwepw&heading=153&pitch=18), [Banco Ecofuturo](https://www.google.com/maps/@?api=1&map_action=pano&pano=9uM_xPBtYgNYc1gi0_WoYQ&heading=150&pitch=11), [agencias de Bolívar](https://www.google.com/maps/@?api=1&map_action=pano&pano=xuC_pMl0NgvLloA9PlkVBA&heading=152&pitch=14) y [esquina de Sucre](https://www.google.com/maps/@?api=1&map_action=pano&pano=BE3fVYmFj3i4XQb54LmkxQ&heading=338&pitch=15). También la jardinera, los faroles, los puestos y la [fila de minibuses](https://www.google.com/maps/@?api=1&map_action=pano&pano=28ZtyMSrglgBXgEXIjzzQw&heading=156&pitch=1) | Plantas bajas tapadas por micros y puestos entre Ayacucho y Bolívar, altura de las torres y ancho de la última cuadra. El número y el sitio de puestos y minibuses combinan fotos y satélite |
| Brasil, de Sucre al borde sur | julio y agosto de 2015 | Las dos veredas, como fondo de la avenida | Fondos de lote y alturas de torre. Cerrada al paso |
| Herrera, vereda sur | agosto de 2015 | La casona de adobe de Raika, el esqueleto de [losas curvas en obra](https://www.google.com/maps/@?api=1&map_action=pano&pano=KydyL7XkcCIrFDhN3uuW9A&heading=105&pitch=5) y la [esquina de Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=jLIxqd5dWLjIinmlPHiBVQ&heading=285&pitch=5); al este, la entrada del colegio y las casas hasta Tarapacá | Alturas de la obra. La vereda norte pertenece a otra zona |
| Tejerina, de Herrera a Montesinos | agosto de 2015 | Edificio de franja azul, tapias y depósito de galería blanca | Fondos de lote |
| Montesinos, de Brasil a Tarapacá | agosto de 2015 | Colegio Sebastián Pagador, coliseo, casa roja en curva, taller de gas, tornería y edificio de vidrio ahumado | Fondos de lote |
| Avenida del Ejército, de Raika Bakovic a Brasil | agosto de 2015 | Casa curva naranja, [torre en obra de aspas rojas y azules](https://www.google.com/maps/@?api=1&map_action=pano&pano=mVLVxIT6cWNI_2FmCFlGkA&heading=105&pitch=5), [Pretensa y muro cortina](https://www.google.com/maps/@?api=1&map_action=pano&pano=zDF5YEYK3ke9U21YT5t2Qg&heading=105&pitch=5), [miradores melocotón y casa coral](https://www.google.com/maps/@?api=1&map_action=pano&pano=zDF5YEYK3ke9U21YT5t2Qg&heading=285&pitch=5) y [cruce de Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=RElGD5z8T3PpJKIJm8qfRg&heading=285&pitch=5) | Alturas por encima de 14 m |
| Avenida del Ejército, de Brasil a Tarapacá | julio de 2015 | [Baterías, pernos y bancos](https://www.google.com/maps/@?api=1&map_action=pano&pano=_OKdztUimcwxPHLowybuSw&heading=105&pitch=5), pollos, hotel de grecas rojas y comando policial | Alturas por encima de 14 m |
| Ayacucho, de Raika Bakovic a Tarapacá | agosto de 2015 | [Casa azul y comercio de cornisa roja](https://www.google.com/maps/@?api=1&map_action=pano&pano=pIpgZOpdibmI7JADxFGcEg&heading=109&pitch=5), [puestos y obra de cinco pisos](https://www.google.com/maps/@?api=1&map_action=pano&pano=kPWzl5a2y_HKrfJY0sTd-w&heading=109&pitch=5), [esquina naranja de Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=wJ8kkLtSg1kW0ZM8vo87yQ&heading=289&pitch=5), alojamiento azul y miradores de ladrillo de Tejerina | Lo que tapan los toldos |
| Junín, de Raika Bakovic a Tarapacá | agosto de 2015 | [Edificio andino de la esquina](https://www.google.com/maps/@?api=1&map_action=pano&pano=ERJck4wGa7kGHD2n1wPY7w&heading=75&pitch=8), [Galería Tres Estrellas](https://www.google.com/maps/@?api=1&map_action=pano&pano=0JbtBfbFJ66ptLmNQkbylA&heading=265&pitch=5), [torre anaranjada](https://www.google.com/maps/@?api=1&map_action=pano&pano=PWsATvRABIZeqW55OUYJxQ&heading=282&pitch=5) y la obra de balcones curvos de Tarapacá | Lo que tapan los puestos |
| Adolfo Mier, de Raika Bakovic a Brasil | julio y agosto de 2015, sólo las esquinas | Lo visible desde [Raika](https://www.google.com/maps/@?api=1&map_action=pano&pano=6kWRDcxh4NCz9S1YQJp8lA&heading=104&pitch=5) y [Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=rDIh9LInhFvyx7MaC7OIjQ&heading=278&pitch=6) | El centro de la cuadra, peatonal y cubierto de puestos, por satélite |
| Adolfo Mier, de Brasil a Tarapacá | agosto de 2015 | [Las dos veredas](https://www.google.com/maps/@?api=1&map_action=pano&pano=ikXivHFyTgBArFxs6PbCMQ&heading=105&pitch=5) y el lado norte del Mercado Bolívar | Cubierta del mercado, por satélite |
| Bolívar, de Raika Bakovic a Tarapacá | agosto de 2015 | [Primeras casas](https://www.google.com/maps/@?api=1&map_action=pano&pano=q3XTvwdYEIPSyMm_V_vn2g&heading=88&pitch=6), [puestos](https://www.google.com/maps/@?api=1&map_action=pano&pano=xJKgvG-4nY3437xQO_-vwQ&heading=266&pitch=7), [alojamientos y bancos](https://www.google.com/maps/@?api=1&map_action=pano&pano=5Gcg-XfkXzWjFPDgAJa1lw&heading=78&pitch=9), [esquina de Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=_l5vzEicbIJn5-u1GMXXzA&heading=300&pitch=6), edificio Sajama, torre de cintas verdes y [lado sur del mercado](https://www.google.com/maps/@?api=1&map_action=pano&pano=ENFaiuyW1FSJ8Eh4i0zF1Q&heading=75&pitch=5) | Lo que tapan los puestos y las naves del mercado |
| Junín, de la 6 de Agosto a Raika Bakovic | agosto de 2015 | [Casa Bella, muebles MR y Mueblería Concepción](https://www.google.com/maps/@?api=1&map_action=pano&pano=Jb1XVzUp1tLlYbrJRpX8ng&heading=23&pitch=6), la casa lila de primer alto volado y [la vereda sur](https://www.google.com/maps/@?api=1&map_action=pano&pano=gwxHTvJ43-rqCYxOj5s_CA&heading=254&pitch=12): edificio andino coral, bloque blanco y granate, esqueleto de losas quebradas | Fondos de lote y lo que tapan los muebles |
| Ayacucho, de la 6 de Agosto a Raika Bakovic | agosto de 2015 | [Torre azul de la esquina](https://www.google.com/maps/@?api=1&map_action=pano&pano=ETijQgAy-uHWzns0Lr7EMw&heading=28&pitch=8), casa turquesa y tienda verde al norte; [torre ocre de paños granates](https://www.google.com/maps/@?api=1&map_action=pano&pano=RWwHbpNUKEk5yY-jVSn_Qg&heading=134&pitch=14), la casa celeste baja y la pared encalada al sur | Plantas bajas tras los toldos de la vereda sur |
| Avenida del Ejército, de la 6 de Agosto a Raika Bakovic | julio y agosto de 2015 | [Ferretería Ferrosur, casa de piedra y farmacia](https://www.google.com/maps/@?api=1&map_action=pano&pano=y9Z3O8hZNC9bplNKIUKRqg&heading=11&pitch=5), torre curva de vidrio azul; [Vital, repuestos y edificio blanco](https://www.google.com/maps/@?api=1&map_action=pano&pano=7bxesbTW-piNrzdYLuAYdw&heading=233&pitch=8) y la [jardinera central](https://www.google.com/maps/@?api=1&map_action=pano&pano=mm7dm1DqtvZewl-j5s2EyQ&heading=288&pitch=4) | Alturas por encima de 12 m |
| Bolívar, de la 6 de Agosto a Raika Bakovic | agosto de 2015 | [Obra de cuatro plantas, muro de adobe y galería verde agua](https://www.google.com/maps/@?api=1&map_action=pano&pano=5tbvV-WzxvVXKpzbZNoHgA&heading=70&pitch=8) al norte; [casetas y obra de ladrillo](https://www.google.com/maps/@?api=1&map_action=pano&pano=-IzSsfR0yM_Ly35D17_0OA&heading=250&pitch=10) al sur | Lo que tapan los puestos. Los fondos de las casetas, por satélite |
| La Plata y Soria Galvarro, al sur de Velasco Galvarro | 2015 | [Muro de contención](https://www.google.com/maps/@?api=1&map_action=pano&pano=KnfoN-LODFbBe0TNfE_s-w&heading=178&pitch=8) con las casas asomadas y tapial escalonado de Soria | Fondo de las casas. |
| San Felipe, de Pagador a Velasco Galvarro | agosto de 2015 | [Farmacia de la esquina, casa amarilla y casa roja](https://www.google.com/maps/@?api=1&map_action=pano&pano=eSADbKWYSk_S-zVQTWmi6Q&heading=10&pitch=7), galpón de hastial y pared de franja azul | Fondos de lote |

## Calles sin fotografía propia

Los lotes, cubiertas, patios y número aproximado de plantas salen del satélite;
las primeras casas de cada esquina, de las vistas oblicuas de 2015 desde el
cruce. Lo demás lleva alzados sobrios y sin rótulos.

| Lugar | Alcance |
| --- | --- |
| Montesinos, de Raika Bakovic a Brasil | Se ve en oblicuo [desde Brasil](https://www.google.com/maps/@?api=1&map_action=pano&pano=7dikWmmR-jV4qaYuJbo0bA&heading=283&pitch=5): balcones de aspas verdes, lubricantes y el muro de zócalo de piedra. Los primeros 48 m de la vereda norte, por satélite |
| Caro | Esquinas de Brasil observadas; el interior, estimado |
| Adolfo Mier, de la 6 de Agosto a Raika Bakovic | Casetas, pretiles blancos, casa beige, casa rosada y bloque de ladrillo de la vereda sur vistos [desde Raika](https://www.google.com/maps/@?api=1&map_action=pano&pano=6kWRDcxh4NCz9S1YQJp8lA&heading=286&pitch=6); la vereda norte, por satélite |
| Caro y Montesinos, de la 6 de Agosto a Raika Bakovic | Volúmenes y cubiertas del satélite; el caserón, la torre de vidrio y el ladrillo de cuatro plantas, por sus sombras. Vanos estimados |
| Herrera, vereda sur, de la 6 de Agosto a Raika Bakovic | Los seis lotes y los árboles podados, vistos [desde Raika](https://www.google.com/maps/@?api=1&map_action=pano&pano=sbMU_VY-NsKQESBpsBEsog&heading=265&pitch=6); las plantas bajas del fondo, estimadas |
| Callejón de la vía, entre Bolívar y Sucre, mitad sur | Tapias y cubiertas del satélite |
| San Felipe, a través de la playa de vías | Es el corte del plano, no una calle: tapia, costado de nave, portón de los carriles y casa de ladrillo, por satélite |
| Sucre | Esquinas de Raika y Brasil observadas, con la casa de fiestas de tres órdenes de arcos; el resto, estimado |
| Murguía y Aldana | Esquinas de Raika y Brasil observadas, con el edificio de balcones curvos de Murguía; el resto, estimado |
| Tejerina, al sur de Montesinos | Esquinas con Ejército, Ayacucho, Junín, Mier y Bolívar observadas; el resto, estimado |
| Tarapacá, vereda oeste, de Ejército a Bolívar | Esquinas con Ejército, Ayacucho, Junín, Mier y Bolívar observadas; el resto, estimado |
| Callejón entre Bolívar, Sucre y Murguía, y pasajes de chalés al norte | Estimado por satélite. La torre de once plantas de Sucre también |
| Patios de manzana y remates de calles ciegas | Estimado por satélite |
| Andén, playa de vías, vagones y talleres | Posición, largo y colores de cubierta del satélite; alzados estimados |

## Patios y plazuela

Las ocho áreas verdes del mapa no lo son: ninguna tiene césped continuo. Están
dibujadas en [patios.js](src/world/sureste/patios.js).

| Lugar | Observado | Estimado |
| --- | --- | --- |
| Colegio de San Felipe con Raika Bakovic | Cancha de tablero azul y círculo naranja, gradería rosada, columpios y muro azul de zócalo de piedra, por satélite de 2026 y [foto de 2015](https://www.google.com/maps/@?api=1&map_action=pano&pano=RXuh4ZtP3a0RLGJ3kIDqLg&heading=265&pitch=4) | Tableros y reflectores. El muro lleva sólo los colores |
| Colegio al norte de Ayacucho | Losa de círculo amarillo y pabellón de cubierta roja, por satélite | Fachada del pabellón |
| Manzana entre Montesinos y Caro | Playa de maniobra, nave gris a dos aguas, cancha de colores, cobertizos, graderío de losa y pérgola, por satélite | Alturas, por las sombras; costados |
| Solar entre Bolívar y Sucre | Galpón rojo, bloque de losa de borde quebrado y cobertizos, por satélite | Alturas y ventanas. Buena parte queda en sombra |
| Plazuela de Herrera | Sendas de hormigón, jardineras de cordón rosado, busto, faroles verdes y arbolado, por satélite y [foto de 2015](https://www.google.com/maps/@?api=1&map_action=pano&pano=7UdqyNqJY9__n0SYrg5W9w&heading=98&pitch=4) | Bancos y trazado de las jardineras del fondo |
| Patio de la nave deportiva, entre Brasil y Tejerina | Bóveda azul de franjas claras, patio y cobertizos, por satélite | Alturas y costado de poniente |

Los quiebres de pocos metros entre dos frentes, que el plano trae como aristas
sueltas, se cierran con un paño liso de 3,4 m. Es un remate estimado: no hay
foto de cada uno.

## Ancho de las calles

El mapa daba calles más estrechas o desplazadas respecto de las fachadas. El
retiro de cada vereda se midió entre líneas de fachada, por correlación entre
panorámicas vecinas o en el satélite, y está en
[anchos.js](src/world/sureste/anchos.js). No se tocó el relieve.

En el borde de La Rotonda, Soria Galvarro medía 17 m entre fachadas de Aldana a
San Felipe y el satélite da 9; de San Felipe a Arce, 15 y da 12. El eje del mapa
sigue ahí la fachada oeste. Se movieron el muro oeste, el eje y, desde
Ballivián, el este. La cuesta que arranca en Aldana es de bloques hexagonales
(panorámica `Hew71H`, 2015); más arriba no hay fotos y se deja el asfalto que
parece ver el satélite. Las gradas de su acera oeste siguen la pendiente del
relieve, algo menor que la de la foto, y por eso las huellas son más largas.

6 de Octubre frente al hospital pasa de 13 a 10 m entre fachadas.

Junto a la 6 de Agosto las transversales salían más anchas que las reales. Se
midieron de frente y por el pie del muro, no por el alero (±1 m), con la cámara a
2,8 m de la calzada. Esa altura sale de dos comprobaciones entre panorámicas
consecutivas: la del mismo muro (2,85 m) y la del mismo suelo (2,8 m de mediana
en 60 pares). El plano queda unos dos metros
al norte de las panorámicas; ese desvío, medido en las cuadras vecinas ya
correctas, se descontó antes de repartir lo que sobraba entre los dos lados.

| Cuadra | Real | Antes | Ahora |
| --- | --- | --- | --- |
| Cochabamba, de Pagador a Velasco Galvarro | 11,8 m | 15,8 m | 11,8 m |
| Cochabamba, de Velasco Galvarro a 6 de Agosto | 12,3–14,5 m | 15,2–20,8 m | 14,9–15,9 m para dejar una calzada a cada lado de la rampa |
| Ayacucho, de Velasco Galvarro a 6 de Agosto | 11,3 m, y 12,5 m junto a Velasco | 14,1–15,6 m | 11,6–12,1 m |
| Avenida del Ejército, de 6 de Agosto a Raika Bakovic | 26,2 m | 29,2–31,8 m | 25,8–26,2 m |

Las esquinas de Cochabamba y del Ejército con la 6 de Agosto se llevaron también a
su sitio al ajustar los anchos de la ruta.

De La Rotonda al hospital el mapa daba calles de 10 a 11,6 m entre fachadas.
Las panorámicas de 2015 y 2016 proyectadas al suelo y el satélite coinciden en
8 a 10 m en casi todas, y lo que sobraba estaba casi siempre al oeste o al sur.
La cámara de las panorámicas va a 3 m sobre la calzada, 2,8 sobre la acera desde la
que se mide el pie del muro; una primera medida la suponía a 2,5 y daba las
calles un 12 % estrechas. Las que diferían menos de 0,7 m se dejaron como estaban:

| Calle | Antes | Ahora |
| --- | --- | --- |
| Potosí, de Sucre a Murguía | 10,6 m | 7,9 m |
| Potosí, de Murguía a Aldana | 10,6 m | 8,8–9,5 m |
| Potosí, de Aldana a Ballivián | 10–11,5 m | 8,2–8,5 m |
| Potosí, de Ballivián a San Felipe | 10,6 m | 10,2 m |
| Potosí, de San Felipe a Arce | 11,5 m | 8–8,8 m |
| 6 de Octubre, de Aldana a San Felipe | 11 m | 8,7 m |
| 6 de Octubre, de Sucre a Murguía | 11,1 m | 9 m |
| 6 de Octubre, de Murguía a Aldana | 11 m | 8–8,9 m |
| La Plata, de Sucre a Murguía | 10,9 m | 8,2 m |
| La Plata, de Murguía a Aldana | 11,5 m | 10,9 m, y 9,4 m junto al muro de piedra |
| Ballivián, de Presidente Montes a La Plata | 10,6 m | 9,5 m |
| Ballivián, de Tarija a Potosí | 10,6 m | 7,6–8,2 m |
| Presidente Montes, al norte y al sur de Ballivián | 11,6 y 10 m | 7,6 y 7,8 m |
| La Plata, de Aldana a Ballivián | 11,2 m | 11 m al norte y 10,2 m al sur |
| Aldana, de Presidente Montes a La Plata | 10,2 m | 8,6 m |
| Aldana, de Soria Galvarro a 6 de Octubre | 10,6 m | 7,8 m |
| Aldana, de 6 de Octubre a Potosí | 10,6 m | 9,1 m |
| Tarija, junto al hospital | 10,6 m | 10,9–11,5 m |
| Arce | 11–11,5 m | 8,7 m al oeste del hospital; 10 m hasta el muro de la iglesia, 12 m hasta su fachada |
| San Felipe, de Soria Galvarro a 6 de Octubre | 14,5 m | 13 m |
| Montesinos, de La Paz a 6 de Octubre | 14,7 m | 9,9 m |
| Soria Galvarro, de Montesinos a Caro | 15,8 m | 12 m al norte y 9,8 m en Caro |

6 de Octubre, de Aldana a San Felipe, sólo tiene panorámicas en las bocacalles; el
resto de la cuadra es del satélite, que enseña una sola fila estacionada, al este.
De Murguía a Aldana se midió también desde las dos bocacalles, a lo largo de la calle.

La manzana del hospital se corrió entera de 2 a 4 m al este, hasta la línea del
satélite, y con ella la iglesia del Carmen y su paseo de gradas. Los metros de
cada paño están en [rotonda.js](src/world/sureste/rotonda.js). Sólo tienen
satélite, sin foto a pie de calle: 6 de Octubre y Arce al lado oeste del
hospital, Ballivián al oeste de Potosí con su escalinata, y Presidente Montes al
sur de Ballivián, donde sólo una panorámica deja estimar la cuesta.

En Junín y Ayacucho, entre la 6 de Agosto y Raika Bakovic, la calle mide unos
14 m y el mapa daba 10,6 m. El muro sur gira sobre la esquina de la 6 de Agosto
hasta retirarse 4,2 m y 3,8 m en la de Raika Bakovic. Los lotes ya estudiados
junto a la ruta conservan ancho y alzado, y se retiran entre 0 y 2 m con el giro.

## Los límites de la ciudad

Manzanas que se ven desde el borde del paseo y no se pisan. Sustituyen a la
fachada estimada común del cinturón. Están en
[cinturonSoria.js](src/world/sureste/cinturonSoria.js),
[cinturonPagador.js](src/world/sureste/cinturonPagador.js),
[cinturonHospital.js](src/world/sureste/cinturonHospital.js) y
[cinturonTarapaca.js](src/world/sureste/cinturonTarapaca.js).

| Lugar | Observado | Estimado |
| --- | --- | --- |
| Soria Galvarro, vereda oeste, de Ballivián a San Felipe | Panorámicas de 2015: lotes, plantas, colores y vanos | Las dos últimas cuadras, de San Felipe al sur, por satélite |
| Ballivián, de Soria Galvarro a La Plata | Vereda sur y peldaños de la calzada, en panorámicas de 2015 | Los peldaños se adaptaron a la calle ya estrechada; su número es aproximado |
| La Plata, de Ballivián a Arce | Las dos veredas, en panorámicas de 2015 | Las cuadras al sur de Arce, por satélite |
| San Felipe, al oeste de Soria Galvarro | Las dos veredas hasta La Plata y la vereda sur siguiente, en panorámicas de 2015 | Vereda norte al oeste de La Plata |
| Torres de La Plata y la de atrás | Planta y alto, en el satélite de 2026. Son posteriores a las fotos | Fachadas |
| Arce y Presidente Montes, al oeste de Soria Galvarro | Lotes y cubiertas, por satélite | Alzados |
| San Felipe, vereda sur, de Potosí a la vía | Panorámicas de agosto de 2015 | Fondos de lote |
| Potosí, Pagador y Velasco Galvarro, de San Felipe a Santa Bárbara, y Arce entre ellas | Panorámicas de 2015: lotes, alturas, vanos, árboles, postes y faroles de brazo naranja | Lo que tapan los árboles y los fondos de lote. En Potosí las fotos muestran un solar donde el satélite de 2026 tiene plazuela y cancha: se siguió el satélite |
| Borde de la playa de vías, al este de Velasco Galvarro | Muros y cubiertas, por satélite | Alzados |
| Santa Bárbara, detrás del hospital, y el callejón ajardinado que baja de ella | Lotes, cubiertas, matas y una losa en obra, por satélite | Alzados |
| Tarija, al sur de Jaén | Vereda oeste, en panorámicas | Vereda este: lotes y cubiertas del satélite, alzados estimados |
| Tarapacá, vereda oeste, de Herrera a Montesinos y la cuadra siguiente | Panorámicas de agosto de 2015: edificio de cinco pisos de la esquina, tapias, casa de tres niveles revocada y edificio blanco de miradores | Fondos de lote. El frente a Montesinos de la casa de la esquina, por satélite |

Dos veredas se corrieron hasta donde las ponen las fotos: la oeste de Velasco
Galvarro, 3,5 m entre San Felipe y Arce, y la oeste de Tarapacá, 11 m entre
Herrera y Montesinos.

Quedan con la fachada estimada común las manzanas sin panorámica a más de 100 m
del paseo: el resto de Tarija y Santa Bárbara hacia el sur, el fondo de
Presidente Montes y las del colegio al este de la vía.

## Calzadas

El pavimento se leyó cuadra por cuadra en las panorámicas de 2015 y 2016. Son de
bloque hexagonal Ayacucho y Tarapacá en el mercado; Junín, Adolfo Mier y Bolívar
entre 6 de Agosto y Tarapacá; Raika Bakovic desde Ayacucho y Brasil desde Bolívar
hacia el sur; y los tramos de Sucre, Murguía y Aldana entre las dos. El resto es
asfalto, también los cruces de Brasil con Ayacucho, Junín y Adolfo Mier. Los
tramos sin panorámica, como Tejerina al sur de Bolívar, se dejan en asfalto. La lista está en
[suelos.js](src/world/sureste/suelos.js).

## Qué se recorre

- **Abiertas al paso:** Raika Bakovic de Herrera a Murguía; Brasil de Herrera a
  Sucre por sus dos calzadas; Herrera, Montesinos, Caro, Ejército, Ayacucho,
  Junín, Adolfo Mier, Bolívar y Sucre entre Raika Bakovic y Brasil; Ejército,
  Ayacucho, Junín y Bolívar entre la 6 de Agosto y Raika Bakovic; y el callejón
  de Murguía a Sucre.
- **Cerradas, vistas de fondo:** todo lo que queda al este de Brasil, al sur de
  Sucre por Brasil y al sur de Murguía por Raika Bakovic, los pasajes, los
  patios y la playa de vías.
