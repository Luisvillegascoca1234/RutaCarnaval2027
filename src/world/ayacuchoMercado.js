import { acera, cuadra, predio } from './predios'

// Mercado de arriba: Ayacucho entre Camacho y La Plata, las dos aceras salvo
// la del propio Mercado Fermín López (mercadoLopez.js). Anchos medidos sobre
// los alzados rectificados de agosto de 2015 y ajustados a la línea municipal
// del juego. Los predios van de oeste a este; en los estilos, a=0 es la
// izquierda mirando desde la calle, que en la acera sur es el este.
const aya = 'AYACUCHO', cam = 'CAMACHO', wash = 'WASHINGTON', montes = 'PRESIDENTE MONTES', plata = 'LA PLATA'
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, ...extras })
// Cubierta propia, dibujada por el estilo.
const propia = { customRoof: true }
// Volumen propio completo.
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
// De Camacho a Montes la calle baja unos seis metros: cada casa se nivela a la
// cota de su frente.
const llano = { nivelar: true }
// En las esquinas la medianera de la casa de la otra calle roza la línea de
// fachada: el frente se adelanta unos centímetros para que no la tape.
const esquina = { retiro: -.14 }

export const ayacuchoMercado = [
  ...cuadra(aya, cam, wash,
    // Acera norte: tienda de radios, edificio de miradores rojos, casa celeste
    // de frontones, 944, edificio de hojas, Kevito y las dos galerías.
    acera(-1075.49, 918.73, [
      casa(8, 'radiosAyaM', 7.4, 0xe9e0c6, { ...llano, ...esquina }),
      casa(12.4, 'miradoresRojosAyaM', 12.6, 0xe6e6d4, { ...llano, ladrilloVisto: true }),
      casa(13.6, 'frontonesAyaM', 4.8, 0x7f9ca6, { ...llano, ...propia }),
      casa(2.5, 'porton944AyaM', 2.9, 0xb5a584, { ...llano, ...libre }),
      casa(11.2, 'revoqueHojasAyaM', 11.5, 0x9c8c74, llano),
      casa(13.4, 'kevitoAyaM', 5.5, 0x8f9a72, { ...llano, ...propia }),
      casa(7, 'galeriaOcreAyaM', 6.3, 0xd9a24c, { ...llano, ...esquina }),
      casa(6.5, 'esquinaPookyAyaM', 7.9, 0xd8c08a, { ...llano, ...esquina }),
    ], { aparcar: [4, 14, 29, 40, 52, 63], postes: [35.2] }),
    // Acera sur: Edificio Ayacucho, casa de remate ondulado, tapia azul,
    // adobe, mirador de vidrio, sillares rosa, casona 925 y casa San Pedro.
    acera(-1149.55, 904.72, [
      casa(15.7, 'edificioAyacuchoAyaM', 16, 0xf0eee6, { ...llano, ...libre, ...esquina }),
      casa(5.4, 'patioRejaAzulAyaM', 7.7, 0xf0f0ec, { ...llano, ...libre }),
      casa(11.4, 'tapiaPatioAyaM', 4.8, 0xb7b0a4, { ...llano, fondo: 5 }),
      casa(3.7, 'adobeTresAyaM', 10.5, 0xb3aa98, { ...llano, fondo: 6 }),
      casa(6.6, 'miradorVidrioAyaM', 12.7, 0xaeaca2, llano),
      casa(10, 'sillaresRosaAyaM', 5, 0x9b686a, llano),
      casa(12.9, 'casona925AyaM', 7.8, 0xece9e0, { ...llano, ...propia }),
      casa(9, 'sanPedroAyaM', 6, 0xd2bd98, { ...llano, ...propia, sinPlaca: true }),
    ], { aparcar: [], postes: [1.4, 28.5, 57.5] }),
  ),
  ...cuadra(aya, wash, montes,
    // Acera sur, frente al mercado: esquina de laja, edificio en litigio,
    // ventanas negras, crema de Pepsi, portón azul, Marshel, Hidalgo y Mil
    // Novedades en la esquina de Montes.
    acera(-1068.78, 932.33, [
      casa(15, 'lajaPortilloAyaM', 13.6, 0xcfc4b0, { ...llano, ...libre }),
      casa(14.6, 'litigioAyaM', 13.8, 0x9cc4b6, llano),
      casa(8.6, 'blancoNegroAyaM', 14.9, 0xf2f2ee, { ...llano, ...libre }),
      casa(9.2, 'cremaPepsiAyaM', 13.9, 0xe6dfd0, llano),
      casa(3.4, 'portonAzulAyaM', 2.9, 0x2a43a4, { ...llano, ...propia, fondo: 3.4 }),
      casa(8, 'marshelAyaM', 6.5, 0xf0f0eb, llano),
      casa(8, 'hidalgoAyaM', 20, 0xdcc8c4, llano),
      casa(20, 'novedadesAyaM', 9, 0xe8f0eb, llano),
    ], { aparcar: [], postes: [29.8, 62], baldosas: true }),
  ),
  ...cuadra(aya, montes, plata,
    // Acera norte: edificio Cóndor, casona de Tigo, edificio público, Centro
    // Comercial Gonzales y la esquina neoclásica de La Plata.
    acera(-885.44, 983.7, [
      casa(12.9, 'condorAyaM', 19.6, 0xb5403a, libre),
      casa(22.1, 'casonaTigoAyaM', 9.3, 0xcdbd9c, propia),
      casa(25.6, 'publicoAyaM', 7.6, 0xdcd6c2),
      casa(14.8, 'gonzalesAyaM', 9.6, 0xe0c7a6),
      casa(16.3, 'neoclasicaEsquinaAyaM', 9.6, 0xcdb894),
    ], { aparcar: [38, 66], postes: [9.6, 46.8], semaforo: 'fin' }),
    // Acera sur: esquina gris de Montes, casita de persiana, ruina, solar
    // cercado y el gran edificio municipal hasta La Plata.
    acera(-976.22, 965.8, [
      casa(10.6, 'esquinaGrisAyaM', 4.75, 0xd8d4ca),
      casa(5.1, 'persianaMarronAyaM', 5, 0xe9e7e0),
      casa(3.9, 'ruinaAyaM', 3.4, 0xe9e6dc, libre),
      casa(9.9, 'calaminasAyaM', 2.9, 0x96a89f, libre),
      casa(62, 'parqueoAyaM', 16.9, 0xdfd6b6, { ...libre, retiro: -.28 }),
    ], { aparcar: [], postes: [] }),
  ),
]
