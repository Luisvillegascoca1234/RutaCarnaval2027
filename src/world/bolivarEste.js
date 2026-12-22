import { acera, cuadra, predio } from './predios'

// Bolívar entre Presidente Montes y Camacho (ruta del carnaval), Washington
// entre Bolívar y Sucre y la acera este de Camacho entre Adolfo Mier y
// Bolívar. Los anchos de predio se midieron sobre alzados rectificados de las
// panorámicas de agosto de 2015 (ver fuentes en fuentes-centro.md). Van de
// oeste a este en Bolívar y de norte a sur en Washington y Camacho; en los
// estilos, a=0 es la izquierda mirando desde la calle.
const bol = 'BOLÍVAR', wash = 'WASHINGTON', montes = 'PRESIDENTE MONTES', cam = 'CAMACHO'
const verde = 0x7aa67c
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', ...extras })
// Cubierta propia (faldón o ático dibujados por el estilo).
const propia = { customRoof: true }
// Volumen propio completo.
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true }
const liso = { sinBajante: true }

export const bolivarEste = [
  ...cuadra(bol, wash, montes,
    // Acera norte: comando de la policía (garita, arquería y portada), FELCC y
    // la primera crujía de la Gobernación; el arco de esquina es de la plaza.
    acera(-1075.24, 1232.51, [
      casa(25, 'cuartelBolE', 5.75, verde, liso),
      casa(5.4, 'portadaPoliciaBolE', 5.75, verde, { ...liso, ...propia, sinPlaca: true }),
      casa(19.9, 'arqueriaPoliciaBolE', 6.25, verde, liso),
      casa(28.1, 'felccBolE', 7.75, verde, liso),
      casa(3.26, 'gobernacionBolE', 10.93, 0xb1b1a8, { ...liso, sinPlaca: true }),
    ], { aparcar: [], postes: [3.3, 24, 44.3, 61.7, 77.7], pintados: [0, 1, 2, 3, 4], baldosas: true }),
    // Acera sur: casona de Maukas, muro de alero de calamina, tienda
    // Porvenir, Viva y Tigo, la casa blanca y el BCP (se conserva).
    acera(-1156.2, 1217.02, [
      casa(24, 'maukasBolE', 6.05, 0xf1ede4, liso),
      casa(14.1, 'aleroCalaminaBolE', 3.3, 0xe9e5da, { ...liso, ...propia }),
      casa(17.1, 'porvenirBolE', 7.1, 0xcaa19b, liso),
      casa(7.2, 'vivaTigoBolE', 6.4, 0xf0eee8, liso),
      casa(9.5, 'boutiqueBolE', 8.5, 0xf2f0ea, liso),
    ], { retorno: 'fin', conservar: 1, aparcar: [], arboles: [63.4, 70.2, 81.8], poda: true, postes: [37.4], baldosas: true }),
  ),
  ...cuadra(bol, cam, wash,
    // Acera norte: torre de Bravo's Pizza y del 948, casas de una y dos
    // plantas, la obra gris y la casona naranja de la esquina de Washington.
    acera(-1162.98, 1204, [
      casa(20.5, 'torreBravosBolE', 40.1, 0xf2f0ec, libre),
      casa(6.9, 'turquesaBolE', 5.4, 0x93bdb0, liso),
      casa(7.9, 'obraGrisBolE', 26, 0xaaa294, { ...liso, fondo: 14 }),
      casa(9.3, 'galeriaBlancaBolE', 5.9, 0xefece4, libre),
      casa(4.7, 'abogadosBolE', 5.5, 0xe6d8b0, liso),
      casa(7.1, 'pilMuralBolE', 3.35, 0xd6c3a2, { ...liso, ...propia }),
      casa(2.2, 'wkmBolE', 3.5, 0xe0d6c4, { ...liso, ...propia }),
      casa(11.5, 'mostazaBolE', 6.5, 0xdcb865, liso),
      casa(14.9, 'naranjaBolE', 9, 0xe59a58, liso),
    ], { aparcar: [], postes: [22.7, 43, 82.5], pintados: [1], baldosas: true }),
    // Acera sur: esquina crema de Camacho, casas de dos plantas, L'Hexagone,
    // la tira de puertas y la casona del portal de piedra de Washington.
    acera(-1247.74, 1188.67, [
      casa(8.7, 'esquinaCremaBolE', 4.5, 0xe5d5a6, liso),
      casa(6.4, 'rosaCortinaBolE', 4.9, 0xbd7a7c, liso),
      casa(8.7, 'ocre981BolE', 5.35, 0xcfa878, liso),
      casa(6.1, 'azulejosBolE', 5.35, 0xf0eee6, liso),
      casa(2.8, 'angostaCremaBolE', 5.2, 0xe4d6b0, liso),
      casa(7.5, 'franjasRojasBolE', 5.5, 0xefe2da, { ...liso, ...propia }),
      casa(14.7, 'hexagoneBolE', 7, 0xf3f1ea, { ...liso, ...propia }),
      casa(2.55, 'portonGarajeBolE', 3, 0xe9e2d2, liso),
      casa(11.2, 'tiraPuertasBolE', 3.3, 0xefece4, { ...liso, ...propia }),
      casa(16.55, 'casonaArcoBolE', 3.9, 0xe4c68a, { ...liso, ...propia }),
    ], { aparcar: [], postes: [9.2, 48.5, 84.9], baldosas: true }),
  ),
  ...cuadra(wash, bol, 'SUCRE',
    // Acera este: costado de Maukas, El Ciudadano, la agencia, la casa del
    // panel negro, la roja y rosa, la de fajas de ladrillo y la casona roja.
    acera(-1183.44, 1295.72, [
      casa(12.5, 'maukasWashBolE', 5.95, 0xf1ede4, liso),
      casa(10.05, 'ciudadanoBolE', 6.95, 0xeae7df, liso),
      casa(3.85, 'agenciaBolE', 8.75, 0xe9e5da, liso),
      casa(15.5, 'panelNegroBolE', 5.45, 0xb3a894, liso),
      casa(16.8, 'rojaRosaBolE', 5.4, 0xe6cbc6, liso),
      casa(13, 'ladrilloFranjasBolE', 9.1, 0xefe8d3, liso),
      casa(11.6, 'casonaRojaBolE', 5.4, 0xb9605a, { ...liso, ...propia }),
    ], { aparcar: [27.5, 40, 53, 72], postes: [19, 50.4, 83.1], baldosas: true }),
    // Acera oeste: casona ocre de la esquina, casa de alero pardo, aletas,
    // edificio de celosías, La Razón, SOBODAYCO y la esquina turquesa.
    acera(-1166.43, 1214.15, [
      casa(15.8, 'casonaOcreBolE', 3.9, 0xe4c68a, { ...liso, ...propia }),
      casa(5.3, 'ocreAleroBolE', 6.9, 0xe8c98f, liso),
      casa(5.1, 'ocrePilastrasBolE', 6.1, 0xe6c68c, liso),
      casa(2.5, 'aletasBolE', 6.9, 0xd8d2c4, liso),
      casa(11, 'celosiaVerdeBolE', 7.5, 0xc4b8a6, liso),
      casa(7.7, 'laRazonBolE', 6.9, 0xdfa184, { ...liso, ...propia }),
      casa(13.7, 'sobodaycoBolE', 6.9, 0xd9975f, { ...liso, ...propia }),
      casa(8.9, 'balconRojoBolE', 9.7, 0xe9d3c6, liso),
      casa(13.1, 'tealEsquinaBolE', 7.85, 0x5f9388, liso),
    ], { aparcar: [], postes: [2, 43.4], baldosas: true }),
  ),
  ...cuadra(cam, 'ADOLFO MIER', bol,
    // Acera este de Camacho: la funeraria de la esquina de Mier, la casa de
    // carpintería verde, casas de una a tres plantas y el costado de la torre.
    acera(-1244.09, 1178.58, [
      casa(11, 'funerariaCamBolE', 7.4, 0xe9d9b4, { ...liso, nivelar: [-1214.36, 1096.25] }),
      casa(12.5, 'ocreVerdeCamBolE', 7.2, 0xe4c07c, liso),
      casa(13, 'pilastrasCamBolE', 5.4, 0xe3d5b5, liso),
      casa(6, 'ladrilloCamBolE', 8.5, 0xb98472, liso),
      casa(7.5, 'balconesCamBolE', 8.7, 0xaaa294, liso),
      casa(8.5, 'tapiaCremaCamBolE', 3.5, 0xddcfb0, { ...liso, ...propia }),
      casa(8.5, 'cristalCamBolE', 10.9, 0xe9e0ca, liso),
      casa(20.5, 'torreCamachoBolE', 40.1, 0xf2f0ec, libre),
    ], { aparcar: [8, 34, 47, 60.5], postes: [30, 54] }),
  ),
]
