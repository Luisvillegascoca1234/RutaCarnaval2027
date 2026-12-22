import { cuadra, acera, predio } from './predios'

// Mercado de arriba: Camacho entre Junín y Caro, las dos aceras. Street View
// no recorrió este tramo: los frentes salen de los cruces con Caro,
// Cochabamba, Ayacucho y Junín (julio y agosto de 2015), rectificados sobre
// la línea municipal y contrastados con las cubiertas del satélite de 2026.
// En mitad de cuadra el ancho de cada lote tiene dos o tres metros de
// holgura. Los predios van de norte a sur; en los estilos, a=0 es la
// izquierda mirando desde la calle: el norte en la acera este y el sur en la
// oeste.
const cam = 'CAMACHO', jun = 'JUNÍN', aya = 'AYACUCHO', cocha = 'COCHABAMBA', caro = 'CARO'
// La calle baja hacia el sur hasta un 4,5 %: cada casa se nivela a su frente.
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, nivelar: true, ...extras })
// Cubierta propia, dibujada por el estilo.
const propia = { customRoof: true }
// Volumen propio completo.
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
// En las esquinas el frente se adelanta unos centímetros para que no lo tape
// la medianera de la casa de la otra calle.
const esquina = { retiro: -.14 }

export const camachoMercado = [
  ...cuadra(cam, caro, cocha,
    // Acera este, desde la ochava de Caro: esquina ocre, adobe gris, edificio de cristales bronce,
    // casa de la faja roja, balcones ondulados, casa volada blanca, tapia
    // celeste y el antiguo estudio de fotografía de Cochabamba.
    acera(-1114.66, 803.06, [
      casa(17.8, 'esquinaOcreCamM', 4.6, 0xd6ab6c, { sinPlaca: true, fondo: 11 }),
      casa(14.5, 'adobeGrisCamM', 4.25, 0x928c84, propia),
      casa(6, 'bronceCamM', 12.95, 0xf1f0ea),
      casa(7, 'fajaRojaCamM', 10.5, 0xc4c1b8, { fondo: 7.2 }),
      casa(14, 'balconesOndaCamM', 14.2, 0xbdb9b1, { ladrilloVisto: true, fondo: 9 }),
      casa(8.9, 'voladaBlancaCamM', 6.5, 0xe9e6dd),
      casa(11.5, 'tapiaCelesteCamM', 3.1, 0xb9b5ab, libre),
      casa(7.9, 'estudioFotoCamM', 6.1, 0xb5b2aa, { ...propia, ...esquina }),
    ], { aparcar: [24, 45, 66], postes: [9.6, 40.5, 77.2] }),
    // Acera oeste, entre las ochavas de Caro y Cochabamba: rejas verdes, obra tras calaminas, casa de
    // cajas acristaladas, edificio rosado, edificio del cobertizo, adobes
    // ocres y la tienda Baby Follies.
    acera(-1096.73, 713.2, [
      casa(6.6, 'rejasVerdesCamM', 9.7, 0xa3937f, { nivelar: [-1096.73, 713.2], sinPlaca: true, fondo: 9 }),
      casa(22, 'obraCamM', 15.8, 0xb39a86, libre),
      casa(8.6, 'cajasVidrioCamM', 6.4, 0xcbb592),
      casa(7, 'pilastrasRosadasCamM', 10.75, 0xcaa294, { ladrilloVisto: true }),
      casa(9, 'cobertizoCamM', 13.1, 0xc6c4bc, { fondo: 8 }),
      casa(19.7, 'adobesOcresCamM', 4.05, 0xc2a274, propia),
      casa(12.95, 'babyFolliesCamM', 4.25, 0xe6c581, { ...propia, nivelar: [-1124.7, 799.65], sinPlaca: true, fondo: 6.8 }),
    ], { aparcar: [], postes: [31.6, 60] }),
  ),
  ...cuadra(cam, cocha, aya,
    // Acera este: casa roja de recercados verdes, torre de miradores, casa
    // de losa volada, casa de agua al patio, reja de garaje y la larga casa
    // roja y crema de la esquina de Ayacucho.
    acera(-1146.06, 894.71, [
      casa(8.5, 'rojaEsquinaCamM', 4, 0xc96552, { ...propia, ...esquina, sinPlaca: true }),
      casa(20, 'torreMiradoresCamM', 20.05, 0xc9807a, { fondo: 11 }),
      casa(10, 'losaVoladaCamM', 3.6, 0xefede6, { fondo: 6 }),
      casa(6.5, 'aguaAlPatioCamM', 5.7, 0xe9e7e0, { ...propia, fondo: 7 }),
      casa(12.5, 'rejaGarajeCamM', 4.6, 0xddd3bb, libre),
      casa(28.8, 'rojaLargaCamM', 7.3, 0xe9e0c6, { ...esquina }),
    ], { aparcar: [], postes: [10.4, 49.6, 80.4] }),
    // Acera oeste, desde la curva de Cochabamba: edificio ocre de marcos rojos, tapia de tejas, edificio
    // granate retirado, casa de sillarejo e Incredible Toys.
    acera(-1128.05, 809.71, [
      casa(16.8, 'ocreMarcosRojosCamM', 17.4, 0xcba677, { nivelar: [-1128.05, 809.71], sinPlaca: true, ladrilloVisto: true, fondo: 8 }),
      casa(18, 'tapiaTejasCamM', 3.2, 0xb9a488, libre),
      casa(16, 'granateCamM', 10.8, 0xcfbd98, libre),
      casa(17, 'sillarejoCamM', 3.95, 0x8f8575, propia),
      casa(15.2, 'incredibleToysCamM', 9.2, 0xcbb491, { ...esquina, sinPlaca: true }),
    ], { aparcar: [27, 39, 51, 63], postes: [36.4] }),
  ),
  ...cuadra(cam, aya, jun,
    // Acera este: costado del Edificio Ayacucho, fricasería Los Amigos,
    // garaje gris, puertas ocres, pilastras encaladas, casa del zócalo
    // estriado y la esquina azul de Junín.
    acera(-1178.88, 987.39, [
      casa(14.1, 'edificioAyacuchoCamM', 16, 0xf0eee6, { ...libre, ...esquina }),
      casa(11.2, 'losAmigosCamM', 6.3, 0xc4532f),
      casa(7.7, 'garajeGrisCamM', 3.7, 0xa9a7a1),
      casa(10, 'puertasOcreCamM', 4.3, 0xb5665c, propia),
      casa(4.4, 'pilastrasCalCamM', 4.6, 0xedeae0),
      casa(12.8, 'zocaloEstriadoCamM', 5.2, 0xc3beb4, { ...propia, fondo: 7 }),
      casa(27.5, 'tigoCamachoCamM', 3.75, 0xa89a86, { ...propia, ...esquina, fondo: 6 }),
    ], { aparcar: [], postes: [26.4, 56.5, 79.6] }),
    // Acera oeste: casa de jambas de sillar, casa de las bajantes,
    // Restaurant Charcas y el muro largo de mampostería.
    acera(-1159.57, 901.26, [
      casa(12.9, 'jambasSillarCamM', 5.35, 0xd8a85c, { ...propia, ...esquina, sinPlaca: true }),
      casa(10.6, 'bajantesCamM', 5.6, 0xa5a199, propia),
      casa(15.7, 'charcasCamM', 5.4, 0xe5e1d4, propia),
      casa(48.5, 'muroPostesCamM', 3.2, 0xc9c5b8, libre),
    ], { aparcar: [16, 28, 40, 52, 64], postes: [] }),
  ),
]
