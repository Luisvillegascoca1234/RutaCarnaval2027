# Carnaval de Oruro · Sábado de Peregrinación 2026

Abre [Carnaval de Oruro.html](Carnaval%20de%20Oruro.html) con doble clic en Chrome. Contiene la guía, el mapa de la zona, las imágenes, las fuentes y la música. Solo las panorámicas de Google y los enlaces externos necesitan internet. No hace falta configurar una clave.

## Explorar Oruro

La web se abre a pie, en primera persona, en la plaza 10 de Febrero. No hay desfile: las calles están despejadas para explorar la ciudad. En pantalla sólo quedan el nombre del lugar, el minimapa y el botón de ajustes.

Pulsa el minimapa o la tecla **M** para abrir el mapa. La zona clara es la jugable y su contorno marca las paredes invisibles. Toca cualquier calle para aparecer allí al instante o elige uno de los 23 lugares de interés, como el Socavón, La Rotonda, el Colegio Anglo Americano o el Colegio Alemán. Durante unos segundos puedes volver a donde estabas. Con el clic derecho, o manteniendo pulsado en el móvil, pones un marcador que indica la dirección y la distancia mientras caminas.

En **Ajustes** están la vista aérea, la luz, la música, la pantalla completa, el modo debug y el [carnaval](#carnaval).

| Control | Acción |
| --- | --- |
| W, A, S, D o mando táctil | Caminar. Con Mayús, o alejando el dedo del centro, se corre |
| Ratón o dedo | Arrastrar para mirar |
| Flechas | Avanzar, retroceder y girar |
| M | Abrir o cerrar el mapa |
| Esc | Cancelar el camino, cerrar un panel o abrir los ajustes |
| V, o el botón bajo los ajustes en el móvil | Alternar entre la primera persona y la [vista aérea](http://localhost:4260/#mapa-3d) |
| R | Volver a la calle más próxima |
| Clic o toque en la vista aérea | Caminar al punto elegido, evitando los edificios |
| Rueda, dos dedos o + y − | Acercar o alejar la vista aérea. Con los dedos no se cambia de vista |
| Entrar al Santuario | Aparece en el atrio. Sube los peldaños y llega al pasillo central |

El **modo debug** sirve para revisar el modelo. Multiplica la velocidad hasta 20×, permite atravesar paredes y volar (Espacio sube, C baja), muestra las coordenadas y los fotogramas por segundo y abre la comparación con Street View. Con las teclas + y − se cambia la velocidad sin abrir los ajustes. Se recuerda entre visitas.

Los lugares del mapa están en [lugares.js](src/world/lugares.js). Para añadir uno basta con su nombre, su categoría, su posición y el punto de llegada con la dirección de la mirada.

## Carnaval

El desfile está aparte, en **Ajustes → Carnaval**. Allí se abre la guía con las 14 paradas, el plano de la ruta y las panorámicas. **Ver la entrada en 3D** lleva al comienzo del recorrido en la avenida Héroes del Chaco con comparsas y graderías. En el [desfile](http://localhost:4260/#3d), las flechas cambian de parada, **Seguir ruta** avanza por el centro y **Salir** despeja las calles. En la vista aérea, la etiqueta de un grupo abre su ficha y permite acompañarlo. **Volver a la ciudad** te devuelve al sitio donde estabas.

El escenario permite explorar hasta 240 m a cada lado del trayecto y seguir las calles modeladas del centro más allá de esa distancia. Los anchos de calzada, los retiros de las fachadas y el espacio dedicado al público varían por tramo. La perspectiva a pie toma como referencia una altura de ojos de 1,64 m. El centro incluye una pendiente estimada entre Presidente Montes y Petot, la rampa de la Cívica y los desniveles del templo y el cerro. Las posiciones iniciales de algunas cámaras se desplazan para encuadrar mejor los edificios. Los trajes, los puestos y el orden de las comparsas son interpretaciones artísticas.

## Calles del centro

Hay 2.688 vistas repartidas en 56 calles y plazas. Se abren con un enlace y, con **Comparar con Street View**, las flechas recorren los puntos de esa calle. Puedes entrar por la [plaza](https://carnaval.gordex.dev/#plaza-sur), [6 de Octubre](https://carnaval.gordex.dev/#6-de-octubre), [Potosí](https://carnaval.gordex.dev/#potosi) o [Pagador](https://carnaval.gordex.dev/#pagador).

La comparación conserva las 156 referencias del recorrido. Las panorámicas de Street View requieren conexión. Las [fuentes del centro](fuentes-centro.md) explican las fechas y las aproximaciones. En calles con cobertura parcial se estimaron los frentes intermedios a partir de las esquinas.

Desde el lado oeste de la 6 de Octubre puedes seguir Rodríguez hasta La Paz, bajar por los talleres de bordado y entrar a la plaza de la Ranchería. León cambia de alineación entre la Caja Petrolera y el mercado. El callejón Tupiza termina dentro de la manzana. Para volver a la 6 por el sur, toma 1 de Noviembre a la altura del Centro Penny o del mirador de La Paz.

Para subir al Faro, empieza en [la escalinata de Caro](http://localhost:4260/#calle-crMGradas), sigue por Presidente Montes y entra por el portón de la explanada. También puedes subir por las gradas de Montesinos desde Soria Galvarro. En [la bifurcación de Herrera](http://localhost:4260/#calle-plABifurcacion) la calle de abajo pasa junto a la roca y La Plata sube hacia el mirador.

Desde [San Miguel](http://localhost:4260/#calle-plAMosaico) se ve [el parque Avaroa](http://localhost:4260/#calle-avPPuente). Sube por cualquiera de las dos escaleras de La Plata para cruzar la réplica del puente de Topáter o rodear el estanque hasta el busto.

## Plaza, Cívica y Socavón

Con el servidor en marcha puedes abrir la [plaza 10 de Febrero](http://localhost:4260/#plaza), la [avenida Cívica](http://localhost:4260/#civica) y el [Santuario del Socavón](http://localhost:4260/#socavon) directamente a pie. En el archivo sin conexión, elige el lugar en el mapa.

En el atrio, avanza hacia la puerta abierta bajo la estrella azul o pulsa **Entrar al Santuario**. Puedes detener la visita con Esc, con el mando o al empezar a caminar. El plano pequeño del interior muestra tu posición, las bancas y la salida. Alterna con **V** para ver la nave desde arriba. Las dependencias anexas, el museo y las pasarelas se ven desde el recorrido exterior. La entrada al templo es la que permite acceder al interior.

## Fachadas y referencias

Prueba el [mural de Jach’a Flores](http://localhost:4260/#vista-11-derecha), el [monumento](http://localhost:4260/#vista-12-derecha), [Aroma](http://localhost:4260/#vista-13-derecha), la [capilla de la avenida](http://localhost:4260/#vista-17-izquierda) o la [farmacia al lado del edificio Cely](http://localhost:4260/#vista-19-derecha). Para verlos sin servidor abre [Oruro a pie](vistas/Oruro-a-pie.html), elige la orientación y pulsa el número de la vista. Desde allí puedes caminar por las aceras y acercarte a las fachadas. El fresco de la plazuela es un dibujo original y la distribución de los jardines es aproximada.

Para comparar los edificios del centro, abre [Arcángel Miguel](http://localhost:4260/#vista-54-derecha), [Zona Infantil](http://localhost:4260/#vista-61-derecha), [el pasaje del Multicentro](http://localhost:4260/#vista-78-derecha), [el mural del IV Centenario junto a Coteor](http://localhost:4260/#vista-82-derecha), [los arcos de la Recova](http://localhost:4260/#vista-114-derecha) o [Bolívar y Petot](http://localhost:4260/#vista-129). El vehículo de donación recrea un elemento de la foto histórica. Solo aparece al despejar la calle.

En la [selección de escenas](vistas/Fachadas.html) puedes saltar directamente a la salida en Héroes del Chaco, la esquina del molino en Villarroel, las fachadas de Bolívar y Petot, la Cívica, las floristas de la avenida 6 de Agosto, la esquina de Pagador, los dos bancos del centro o la entrada del Santuario. Las cuatro láminas de la parte inferior agrupan 42 encuadres adicionales a lo largo de la calle.

La parada 06 corresponde al giro de la avenida hacia Bolívar. Para comparar con la fotografía de Google, el punto 48 se sitúa unos 17 metros antes del giro, junto a las floristas. El 49 permite ver los dos extremos de Bolívar desde Pagador. Elige **Atrás** para mirar hacia los puestos y **Original** para continuar hacia la plaza. El punto 154 muestra la llegada desde Junín y el 156 mira hacia los dos portales del Santuario. La escalera lateral de Junín es decorativa. Las gradas de la portada derecha del Santuario se pueden subir.

Puedes empezar por [Héroes del Chaco](http://localhost:4260/#vista-2-izquierda), [la avenida 6 de Agosto](http://localhost:4260/#vista-41-izquierda) o [el mercado visto desde Pagador](http://localhost:4260/#vista-49-atras). Las cámaras laterales de la salida y de la avenida se ajustan al carril desde el que se ve cada fachada. La cámara del punto 41 tiene un campo de visión más amplio para incluir los pisos altos.

También puedes [entrar en el mercado Campero](http://localhost:4260/#mercado) o [situarte en el cruce de Velasco Galvarro](http://localhost:4260/#velasco). Son dos accesos al modelo entre los puntos 48 y 49, separados por 200 metros. No encontré panorámicas intermedias en la calle. Para reconstruirla usé la vista aérea y los extremos. La forma de los puestos y las fachadas de esa zona es aproximada. La versión del desfile deja libre el pasillo central.

Desde la [cámara de 766 Adolfo Mier](http://localhost:4260/#adolfo-mier) puedes explorar el frente norte de la plaza. En la versión sin servidor, ábrela desde la [galería](vistas/Oruro-a-pie.html). La casona ocre, las galerías, la farmacia, las vitrinas, el banco y los vehículos de esa vista se reconstruyeron a partir de la captura de agosto de 2015. La cámara está ajustada respecto a la fachada para compensar el desplazamiento del plano y usa una altura estimada de 3,05 m. Al comenzar a caminar, la altura desciende gradualmente a 1,64 m.

Desde la parada de la plaza, la referencia 93 incluye una quinta orientación, **Catedral**. Puedes [mirar hacia el campanario](http://localhost:4260/#vista-93-catedral) y después [cruzar al Banco Bisa](http://localhost:4260/#vista-95-derecha). La Catedral se ve desde fuera. El templo al que se puede entrar es el Santuario del Socavón al final del recorrido.

En el mismo frente de la plaza puedes acercarte al [Plaza Hotel y el banco del 735](http://localhost:4260/#vista-97-derecha) o a la [farmacia del número 766](http://localhost:4260/#vista-100-derecha). Son reconstrucciones de los locales visibles en 2015. La [selección de fachadas](vistas/Fachadas.html) enlaza ambos puntos en la versión portátil.

Para visitar los comercios de la avenida, salta al [punto 24](http://localhost:4260/#vista-24) y pasa por debajo de [la pasarela](http://localhost:4260/#vista-31). Las escaleras del puente son decorativas. En Bolívar se pueden observar los letreros, las vitrinas y las mercaderías de las dos aceras desde [Rey Shopping](http://localhost:4260/#vista-51-izquierda) y [Viva](http://localhost:4260/#vista-51-derecha). En este tramo se dibujaron 45 placas a partir de referencias visuales. Algunos nombres son interpretaciones de rótulos difíciles de leer.

En la [última cuadra antes del mercado](http://localhost:4260/#vista-44-izquierda) se distinguen los puestos de ropa, los toldos y las obras de ladrillo. En [Junín](http://localhost:4260/#vista-152), la calle inclinada entre el convento y las escaleras permite subir hasta la curva por la izquierda. Las calles laterales tienen un límite de caminata.

Para ver el Banco Mercantil Santa Cruz de frente, abre [794 Adolfo Mier](http://localhost:4260/#vista-101) o elige el punto 101 en [la galería](vistas/Oruro-a-pie.html). El encuadre mira al noroeste desde una altura estimada de 2,32 m. Camina hacia el acceso en diagonal y gira a cualquiera de las dos calles para seguir las arquerías. También puedes abrir las vistas de [la esquina](vistas/794-Adolfo-Mier.jpg) y [el mercado](vistas/Pagador-mercado.jpg) sin cargar el mundo 3D.

En cualquier calle, activa el modo debug en los ajustes y pulsa **Comparar con Street View**. El selector ofrece 156 puntos de referencia ordenados por distancia. Las flechas avanzan a la siguiente referencia o retroceden a la anterior. La lista permite elegir un punto concreto incluso sin conexión, aunque la imagen de Google solo carga con internet. Pulsa **Alinear** para situar la cámara 3D cerca de las coordenadas y la orientación originales de la panorámica. En algunas manzanas se corrige la posición con respecto a la calzada para evitar vitrinas, cajas, gradas y estacionamientos. El visor de Google conserva sus coordenadas originales. Si hay un obstáculo, el modelo busca un punto libre hacia el eje del desfile. Al alinear, la altura de cámara se estima en 2,36 m en la mayoría de los puntos y se ocultan los viaductos que aún no aparecían en las vistas antiguas de Villarroel y Ejército. Se restablecen al caminar o cerrar la comparación. Después puedes girar ambas vistas de forma independiente. La referencia cambia al desplazarte por la calle y puede corresponder a una fecha anterior al carnaval. La mayor separación entre referencias es de unos 200 m entre la avenida 6 de Agosto y Pagador.

A los 48 diseños de base se suman más de 300 estudios de fachadas del norte, incluidos los laterales de las esquinas, 16 alzados del centro, 35 frentes y retornos de Bolívar entre Pagador y 6 de Octubre, 20 parcelas de Bolívar y La Plata, y modelos específicos para el mercado, San Francisco, Adolfo Mier, Vásquez, Petot y la Cívica. Los rótulos de 25 establecimientos se asocian a las fachadas según los lugares registrados por OpenStreetMap y el espacio disponible, además de los integrados en los propios edificios. Se usaron las panorámicas como referencia visual para distinguir materiales, colores, ventanas y proporciones de cada tramo. Las alturas, los límites de cada lote, los rótulos y las casas entre puntos de referencia son aproximados. Se emplean divisiones visibles de predios municipales donde la geometría permite proyectarlas. Algunos diseños se repiten. La ciudad sin desfile incluye peatones animados y 368 vehículos estacionados y una unidad móvil de donación de sangre, con estacionamiento en diagonal alrededor de la plaza. Las matrículas se muestran sin texto. El mapa 3D no incorpora imágenes descargadas de Google.

| Zona | Detalles distintivos |
| --- | --- |
| [Héroes del Chaco y 6 de Agosto](src/world/norte.js) | Muros de la maestranza, rejas, viviendas de ladrillo, coliseo, comercios |
| [Bolívar y Pagador](src/world/bolivar.js) | Puestos con calaminas, esquina con tejas y toldos, puertas metálicas y ventanales |
| [Centro y plaza](src/world/centro.js) | Arcos y molduras, pórticos institucionales, balcones, galerías comerciales |
| [Petot, Cívica y Socavón](src/world/oeste.js) | Portones, tribunas tricolores, muros de piedra y cal, casas con vanos enrejados |

La geometría de las manzanas se deriva de las vías de OpenStreetMap y se guarda en [city.json](src/world/city.json). Para regenerarla se puede ejecutar `python scripts/blocks.py` desde la raíz del proyecto con Shapely 2 instalado. Las fachadas se construyen en el navegador. El campanario, el atrio y los accesos se cotejaron con Street View. Otras referencias son la [descripción municipal del monumento de la Virgen](https://gamo.gob.bo/wp-content/uploads/2022/11/Decreto-Municipal-064-Reglamento-Para-la-Administracion-del-Monumento-Escultorico-Virgen-del-Socavon.pdf#page=5) y la [reseña de la plaza 10 de Febrero](https://blogsoruro.blogspot.com/2015/08/concluye-revitalizacion-de-la-plaza-10.html).

El ancho de cada calle se midió con las panorámicas de Street View y se guarda en [anchosMedidos.json](src/world/anchosMedidos.json). El [registro de anchos](fuentes-anchos.md) explica el método, las medidas de cada calle y las que se quedan sin fotos suficientes.

Más allá de las calles que se pueden recorrer hay un cinturón de manzanas que se ven pero no se pisan, para que ninguna calle termine en un descampado. Sus contornos salen de las vías de OpenStreetMap y sus fachadas son estimadas, salvo las que las [fuentes](fuentes-este.md) de cada zona describen con foto. Está en [cinturon.json](src/world/cinturon.json) y se regenera con [cinturon-datos.mjs](scripts/cinturon-datos.mjs) y [cinturon.py](scripts/cinturon.py), que explican sus argumentos y también necesitan Shapely 2.

### De la salida a Villarroel

Abre la [salida](http://localhost:4260/#vista-1) para ver la casa con la bandera y la vía férrea. Al caminar, busca la cortina metálica del [edificio en obra](http://localhost:4260/#vista-3-izquierda). En la siguiente manzana se distinguen la casona con tejas, las ventanas azules y la fábrica de piedra. En el [cruce con Villarroel](http://localhost:4260/#vista-8) el pórtico antiguo se ve durante la comparación. La vista actual del recorrido recupera el viaducto al salir de ella.

La altura de la cámara al comparar la salida es de 3,28 m para acercar la perspectiva a la vista panorámica. Las distancias transversales de la vía y del galpón se ajustaron visualmente. En [fuentes y límites de precisión](fuentes-ruta.md) se indican las referencias utilizadas.

### Revisar las dos aceras

En **Comparar con Street View**, usa **Izquierda**, **Derecha** o **Atrás** para cambiar el ángulo del modelo y la panorámica al mismo tiempo. Las direcciones se calculan según el avance de la peregrinación. **Original** vuelve al encuadre de referencia, que en las esquinas puede ser oblicuo. El sentido elegido se conserva al usar las flechas. El giro manual de los dos visores es independiente. En calles angostas, la cámara lateral se desplaza hacia la acera opuesta para que se aprecie una mayor parte del frente.

La [vista hacia el mercado desde Pagador](http://localhost:4260/#vista-49-atras) permite contrastar la fila de casetas de una planta, el techo rojo, el portón azul y las franjas de la farmacia. Los extremos de esta calle son visibles en Street View. La distribución de los puestos intermedios se ha estimado.

El [índice Oruro a pie](vistas/Oruro-a-pie.html) abre el HTML portátil desde cada una de las 156 posiciones. En el sitio publicado está en `/vistas/Oruro-a-pie.html`. Los enlaces `#vista-1` hasta `#vista-156` llevan a la perspectiva de calle correspondiente. En el índice se puede cambiar de orientación para las 156 ubicaciones, lo que da 624 encuadres del modelo. Los enlaces laterales llevan los sufijos `-izquierda`, `-derecha` o `-atras`. La vista 100 coincide con `#adolfo-mier`. Los recortes de la galería proceden de la escena 3D, sin fotografías de Google.

La escena utiliza sombras de contacto en pantalla, dos mapas de sombras lejanas y reflejos sobre la fachada principal que está en el campo visual. Los vehículos usan una representación simplificada del entorno. Las laderas mantienen las cumbres de referencia y las viviendas son interpretaciones. En la vista aérea puede percibirse la transición entre las calles cercanas y el horizonte.

Consulta el [registro de escala y referencias visuales](fuentes-ruta.md#arquitectura-y-escala-del-modelo-3d) para los anchos, los límites de predios, los puentes, la plaza y el interior del Socavón.

## Visita guiada

- En **Guía**, pulsa el logotipo de Oruro para ir a la portada y elige *Iniciar recorrido* para avanzar cada 16 segundos. El libro de cada parada abre una nota cultural y pausa el avance mientras lees. Las flechas del teclado cambian de parada cuando el visor de Google y el mapa no tienen el foco.
- En **Plano**, selecciona un número o usa el listado. Pulsa *Caminar aquí* para entrar en el desfile en 3D o el botón de reproducción para ver el movimiento entre paradas. Los tiempos son ilustrativos. *Ruta completa* restablece la escala.
- **Street View**. Arrastra la vista para girar o pulsa las flechas de la calzada para caminar. El control de centrar restablece la panorámica de la parada. El avance de la guía salta de una panorámica a la siguiente. La navegación libre de Google no modifica el punto de la guía.
- **Música**. El altavoz activa la marcha original *Vuelta por la plaza*. El logotipo de Oruro regresa a la portada.

## Detalle y procedencia

Consulta [la reconstrucción del trazado](fuentes-ruta.md) para las calles, las referencias de 2026 y el margen de precisión. Las 14 paradas cubren unos 3,09 km medidos sobre 44 vértices. El mapa y la geometría usan datos de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) bajo ODbL 1.0. La extracción del centro de Oruro está en [streets.json](src/streets.json). Se puede regenerar con `python scripts/mapa.py archivo.osm` y un extracto XML de la zona entre las longitudes −67,126 y −67,099 y las latitudes −17,976 y −17,950.

Las panorámicas se sirven desde Google mediante los [enlaces de inserción de Maps](https://support.google.com/maps/answer/7101463?hl=es). Corresponden a las fechas de captura del callejero. Los puntos de Junín y el Santuario están a unos 31 y 47 m de sus respectivas referencias. Para sustituir una vista, actualiza [panoramas.json](src/panoramas.json) preservando el nombre de la parada.

Las [recreaciones artísticas](escenas.md) se generaron con ImageGen. La ubicación de las danzas, los detalles visuales y la luz son interpretativos. El [script de la música](scripts/banda.py) utiliza GeneralUser GS de S. Christian Collins.

### Subida hacia el oeste

La ruta gana altura desde Presidente Montes hasta Petot. Usé una pendiente continua estimada del 4,7 % en la dirección de las calles Mier y Bolívar. El valor aproxima la perspectiva de las fotografías y no procede de mediciones topográficas. En la Cívica y en Junín hay rampas propias. Puedes ver [la esquina de 6 de Octubre](http://localhost:4260/#vista-68-izquierda), [el portal exterior de San Francisco](http://localhost:4260/#vista-76-derecha), [la zona de Vásquez](http://localhost:4260/#vista-118-derecha), [las gradas de la Cívica](http://localhost:4260/#vista-144-izquierda) y [el obelisco](http://localhost:4260/#vista-148-derecha).

### Relieve de la Ranchería, el parque Avaroa y Conchupata

Al este de la Cívica, entre Rodríguez y Cochabamba, las calles siguen un relieve calculado a partir de tres modelos de elevación abiertos y de 92 cotas del levantamiento de drenaje municipal. Las alturas se cuentan desde el llano de la 6 de Octubre, a unos 3.704 m sobre el nivel del mar.

| Lugar | Altura en el juego |
| --- | --- |
| Plaza de la Ranchería, de La Paz a Soria Galvarro | 1 a 3,5 m |
| La Plata, junto al parque Avaroa | 10 m |
| León y La Plata | 12,4 m |
| Cresta de La Plata en Montesinos | 15,5 m |
| Presidente Montes y Tupiza | 19 m |
| Explanada del Faro de Conchupata | 21,2 m |
| Terraza de la torre | 25,8 m |

En las cotas al sur de Rodríguez el error mediano es de 13 cm y el 90 % queda a menos de medio metro. León con La Plata, el interior del parque, la explanada del Faro y Washington no tienen ninguna cota cercana. Allí mandan los modelos de elevación, con dos o tres metros de margen, y la lectura de las fotografías. [fuentes-centro.md](fuentes-centro.md#relieve) explica cada fuente. El [script del relieve](scripts/relieve.py) regenera [la malla](src/world/relieve.js) y `node scripts/test-grade.js` la compara con [las cotas](scripts/relieve-control.csv).

## Proyecto web

El proyecto usa Node.js, Vite, React, Three.js, Leaflet, Lucide, DM Sans y Playfair Display. Se probó con Node.js 24 y Chrome.

| Comando | Resultado |
| --- | --- |
| `npm ci` | Instala las dependencias del archivo de bloqueo |
| `npm run dev` | Inicia el servidor en http://localhost:4260 |
| `npm run build` | Genera la carpeta estática `dist` para servir desde la raíz de un dominio |
| `npm run portable` | Regenera el HTML autónomo tras modificar los fuentes |
| `npm test` | Prueba el HTML autónomo con Playwright y Chrome instalado |
| `npm run test:facades` | Genera 42 vistas de inspección en la carpeta qa, incluidas las zonas de las 14 paradas y 28 puntos intermedios |
| `npm run test:references` | Renderiza las 156 cámaras del modelo y comprueba conflictos de posición. No comprueba la equivalencia visual con la imagen de Google |
| `npm run gallery` | Genera las 624 vistas de las cuatro orientaciones y actualiza el índice local |
| `node scripts/test-gallery.js` | Prueba los enlaces locales y web tras ejecutar la compilación |
| `npm run test:centro` | Comprueba aceras, recorridos, la pasarela, enlaces y encuadres de las calles |
| `npm run test:walk` | Comprueba la navegación 3D, las 14 ubicaciones y el mando táctil con Chrome |
| `npm run test:cuadras` | Revisa que la línea de fachada siga recta de una manzana a la siguiente y que ninguna manzana pise a otra |
| `node scripts/test-grade.js` | Revisa la continuidad, el área y la textura del suelo en los cambios de pendiente |
| `npm run test:heritage` | Verifica el eje cada 25 cm, los anchos de muestra y el recorrido de ida y vuelta al altar en el HTML autónomo |
| `npm run test:map` | Comprueba el mapa y sus límites, los viajes, el modo debug, la vista aérea, el carnaval y el zoom táctil |
| `npm run test:phone-memory` | Comprueba el tope de memoria WebGL y lienzos 2D en modo teléfono, la descarga al viajar, cero re-renders al girar la vista y que el iPad conserve su calidad |

Las pruebas abren el HTML autónomo o la dirección de `ORURO_URL`. En Linux, `CHROME_ARGS="--ignore-gpu-blocklist --use-angle=gl"` hace que Chrome use la tarjeta gráfica y terminen antes.

Las pruebas verifican la correspondencia entre puntos y panorámicas, los controles, el avance por las tres vistas, el modo sin conexión y la portada en once tamaños. La disponibilidad de imágenes en Google depende del proveedor y se verificó por separado.