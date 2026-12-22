import { cuadra, acera, predio } from './predios'

// Mercado de arriba: Ayacucho entre Petot y Camacho, y Junín desde Petot (la
// acera norte) y desde Linares (la sur) hasta Camacho. Anchos y huecos salen
// de los alzados rectificados de agosto de 2015, ajustados al largo de cada
// arista. Los predios van de oeste a este. En los estilos, a=0 es la izquierda
// mirando desde la calle: Petot en las aceras norte y Camacho en las sur. Las
// ochavas de Petot y la de Entel están en ochavas.js.
const aya = 'AYACUCHO', junin = 'JUNÍN', petot = 'PETOT', linares = 'LINARES', cam = 'CAMACHO'
// Las dos calles bajan hacia el este: cada casa se nivela a su frente, y las
// de esquina comparten la cota del vértice con su ochava.
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, nivelar: true, ...extras })
// Cubierta propia, dibujada por el estilo.
const propia = { customRoof: true }
// Volumen propio completo.
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const vertice = (x, z, extras = {}) => ({ nivelar: [x, z], sinPlaca: true, ...extras })
// En las esquinas de Camacho el frente se adelanta unos centímetros para que
// no lo tape la medianera de la casa que da a la otra calle.
const esquina = { retiro: -.14 }

export const ayacuchoJuninOeste = [
  ...cuadra(aya, petot, cam,
    // Acera norte: edificio en obra sobre azulejo granate, casa celeste, casa
    // de las guirnaldas, garaje de tablas, «Krani», portón y muro de adobe,
    // casa del relieve, muro de sillar, casa amarilla e Incredible Toys.
    acera(-1156.08, 891.25, [
      casa(10.5, 'obraPetotAyuW', 14.5, 0x9a958a, vertice(-1245.37, 859.87, libre)),
      casa(13.8, 'celesteSynapsAyuW', 4.3, 0xb5c1cf),
      casa(6, 'cremaArcosAyuW', 8.7, 0xe9dcc6, { fondo: 7 }),
      casa(3.8, 'garajeTablasAyuW', 3.7, 0xa85e48, { fondo: 4, sinPlaca: true }),
      casa(9.2, 'kraniAyuW', 9.1, 0xdc6a68, libre),
      casa(9.8, 'tapiaPardaAyuW', 4.1, 0xa0978a, libre),
      casa(7.2, 'salmonRelieveAyuW', 4.1, 0xdfa679, { ...propia, fondo: 7 }),
      casa(9.1, 'sillarRojoAyuW', 4.4, 0xb3a690, { ...propia, fondo: 7 }),
      casa(6.7, 'amarillaCornisaAyuW', 4.62, 0xe0bf72, { ...propia, fondo: 7 }),
      casa(15.24, 'incredibleToysAyuW', 9.2, 0xcbb491, vertice(-1156.08, 891.25, { ...propia, ...esquina, fondo: 9 })),
    ], { aparcar: [11, 26, 40, 60, 75], postes: [15.3, 80.6], arboles: [] }),
    // Acera sur: casa de adobe de los refrescos, cartel de copiadoras,
    // edificio de franjas salmón, tapia y portón rojo, casa vieja encalada,
    // casa de sillares lila y casa de jambas de sillar.
    acera(-1248.69, 869.93, [
      casa(13.47, 'adobeRojoAyuW', 7.6, 0xb09468, vertice(-1248.69, 869.93, { fondo: 8 })),
      casa(8.8, 'aepralAyuW', 4.6, 0x8a7c66, { fondo: 7 }),
      casa(8.9, 'franjasSalmonAyuW', 12.3, 0xeceae6, libre),
      casa(8.7, 'tapiaRosadaAyuW', 3.2, 0xe6e4de, libre),
      casa(9.1, 'encaladaViejaAyuW', 5.3, 0xe0d8c4, { ...propia, fondo: 6 }),
      casa(22.8, 'sillaresLilaAyuW', 7.2, 0xb9b1ae, { fondo: 7.5 }),
      casa(20.1, 'jambasLargaAyuW', 5.35, 0xddd3b8, vertice(-1159.57, 901.26, { ...propia, ...esquina, fondo: 7 })),
    ], { aparcar: [], postes: [41.9], arboles: [] }),
  ),
  ...cuadra(junin, petot, cam,
    // Acera norte: esquina roja de teja, sede de los rentistas mineros, INE,
    // Defensa Pública, SENASIR, Ministerio Público, cancha y calamina roja.
    acera(-1188.9, 983.95, [
      casa(4.7, 'comibolAyuW', 4.1, 0xa8352e, vertice(-1274.99, 952.87, { ...propia, fondo: 5.5 })),
      casa(14.3, 'asociacionAyuW', 10.7, 0xc8663f, { fondo: 9 }),
      casa(10.2, 'ineAyuW', 4.2, 0xe6e7e2, { fondo: 7 }),
      casa(17, 'defensaPublicaAyuW', 4.1, 0xdccdae, { ...propia, fondo: 7 }),
      casa(9.2, 'senasirAyuW', 4.6, 0xe3d9bc, { ...propia, fondo: 7 }),
      casa(17, 'ministerioPublicoAyuW', 4.9, 0xddd2b8, { fondo: 7 }),
      casa(10.8, 'canchaAyuW', 2.55, 0xd9d5cc, libre),
      casa(6.93, 'calaminaRojaAyuW', 3.2, 0xd6d1c5, vertice(-1188.9, 983.95, libre)),
    ], { aparcar: [], postes: [1.9, 53.5, 82.4], arboles: [] }),
  ),
  ...cuadra(junin, linares, cam,
    // Acera sur, 140 m: esquina de la valla, casita de adobe, casa de molduras
    // rosas, torre de muros cortina, edificio de terrazas, casa larga de
    // calamina roja, edificio crema, entrada al patio, pabellón de óculos,
    // adobe del mural, casa de las fotocopias, soportal rosado, tres casas
    // blancas de raya naranja y la esquina de Entel.
    acera(-1324.87, 947.07, [
      casa(7.42, 'esquinaValladaAyuW', 3.9, 0xa3a48f, vertice(-1324.87, 947.07, { fondo: 5 })),
      casa(5, 'casitaTigoAyuW', 2.55, 0xdccfae, { ...propia, fondo: 5 }),
      casa(8.6, 'molduraRosaAyuW', 7.5, 0xeeebe4, libre),
      casa(7.9, 'torreBronceAyuW', 13.3, 0xeee9df, libre),
      casa(9.5, 'terrazasAyuW', 9.3, 0xefeeea, libre),
      casa(19.2, 'calaminaBecasAyuW', 3.05, 0xd9d2c2, { ...propia, fondo: 6.5 }),
      casa(14.5, 'cremaGrisAyuW', 6.3, 0xddd6c4, { fondo: 9 }),
      casa(7.1, 'pasoRejaAyuW', 2.6, 0xb3a68f, libre),
      casa(3.9, 'oculosAyuW', 2.7, 0xe3e1da, libre),
      casa(17.4, 'adobeLargoAyuW', 2.85, 0xdedbd3, { ...propia, fondo: 6.5 }),
      casa(14, 'fotocopiasAyuW', 3.9, 0xeeedeb, { fondo: 7 }),
      casa(8.7, 'soportalRosadoAyuW', 6.6, 0xb58d78, libre),
      casa(5.1, 'fibraAyuW', 3.2, 0xeeedea, { ...propia, fondo: 6 }),
      casa(4.7, 'garajeBlancoAyuW', 3.2, 0xedecea, { fondo: 5 }),
      casa(4.7, 'imprentaAyuW', 3.5, 0xeeedea, { ...propia, fondo: 6 }),
      casa(1.4, 'cremaEntelAyuW', 6.45, 0xd8c79c, vertice(-1192.34, 994.08, { fondo: 6 })),
    ], { aparcar: [28, 52, 66, 96, 108], postes: [2.1, 42.8, 82.7, 117], arboles: [] }),
  ),
]
