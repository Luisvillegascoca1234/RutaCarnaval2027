import { cuadra, acera, predio } from './predios'

// La Plata, de Caro a Adolfo Mier: borde este del mercado de arriba. Anchos
// medidos sobre los alzados rectificados de agosto de 2015 y ajustados a la
// línea municipal del juego. Los predios van de norte a sur; en los estilos,
// a=0 es la izquierda mirando desde la calle, que en la acera oeste es el sur.
const plata = 'LA PLATA', caro = 'CARO', cocha = 'COCHABAMBA', aya = 'AYACUCHO', junin = 'JUNÍN', mier = 'ADOLFO MIER'
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, ...extras })
// Cubierta propia, dibujada por el estilo.
const propia = { customRoof: true }
// Volumen propio completo.
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
// De Caro a Cochabamba la calle baja unos cinco metros: cada casa se nivela a
// la cota de su frente.
const llano = { nivelar: true }
// En las esquinas la casa de la otra calle roza la línea de fachada: el frente
// se adelanta unos centímetros para que no la tape.
const esquina = { retiro: -.2 }

export const plataMercado = [
  ...cuadra(plata, caro, cocha,
    // Acera oeste: esquina de miradores, franjas turquesa, casona de ménsulas,
    // recercos azules, casa durazno, portoncito, casona ruinosa, ventanucos y
    // la torre de Cochabamba.
    acera(-822.34, 806.33, [
      casa(11.3, 'esquinaMiradoresPlaM', 9.4, 0xaec6b6, { ...llano, ...libre, ...esquina }),
      casa(11.2, 'franjasTurquesaPlaM', 7.35, 0xd9dcd2, llano),
      casa(20.7, 'casonaMensulasPlaM', 9.4, 0xddd6c8, llano),
      casa(12.9, 'recercosAzulesPlaM', 7.4, 0xe9e7e2, llano),
      casa(11.5, 'duraznoAlcoaPlaM', 9, 0xcdb8a0, llano),
      casa(1.5, 'portoncitoPlaM', 4.5, 0xc6bca9, { ...llano, fondo: 6, sinPlaca: true }),
      casa(10.7, 'ruinosaPlaM', 6.1, 0xd3cdbd, llano),
      casa(5.5, 'ventanucosPlaM', 5.1, 0xcbbd9f, { ...llano, ...propia, fondo: 7 }),
      casa(5.2, 'torreEntiviPlaM', 18.2, 0x9a8a72, { ...llano, ...libre }),
    ], { arboles: [30, 45.5, 74.5], poda: true, postes: [17, 82.5], aparcar: [], sinSenal: true }),
    // Acera este: adobe de Caro, lamas rojas, balcón corrido, casas rosas,
    // Casa Norma, departamentos, revoque áspero y esquina roja.
    acera(-842.16, 895.13, [
      casa(15.4, 'adobeCaroPlaM', 4.95, 0xddd3b4, { ...llano, ...propia, fondo: 7 }),
      casa(6.4, 'lamasRojasPlaM', 6.1, 0xe9ebe9, { ...llano, fondo: 6 }),
      casa(8.4, 'balconCorridoPlaM', 6.8, 0xe0d4b4, { ...llano, ...libre }),
      casa(13.2, 'rosasGuardasPlaM', 5.1, 0xd99591, { ...llano, fondo: 7 }),
      casa(12.7, 'casaNormaPlaM', 4.65, 0xd1a565, { ...llano, fondo: 7 }),
      casa(14.2, 'departamentosPlaM', 12, 0xe2dac4, { ...llano, ...libre }),
      casa(10.6, 'revoqueAsperoPlaM', 4.1, 0xb8ad98, { ...llano, fondo: 7 }),
      casa(9.6, 'esquinaRojaPlaM', 4.75, 0xb5574c, { ...llano, fondo: 7 }),
    ], { arboles: [33.4, 36, 64.3], poda: true, postes: [39.4, 84.2], aparcar: [22, 48, 74], sinSenal: true }),
  ),
  ...cuadra(plata, cocha, aya,
    // Acera oeste: esquina salmón, urgencias pediátricas, casa ocre, cochera de
    // tablas, casa topo, planta volada de ladrillo y la casona neoclásica en
    // sus dos mitades, amarilla y verde.
    acera(-856.33, 901.55, [
      casa(19.5, 'esquinaSalmonPlaM', 8.9, 0xdda48c, { ...esquina, ladrilloVisto: true }),
      casa(7.7, 'pediatricasPlaM', 9.2, 0xcfe0d6),
      casa(11, 'aplacadoJuntaPlaM', 7.5, 0xc2a47c),
      casa(3.6, 'cocheraTablasPlaM', 3.7, 0xb09a7c, { fondo: 4, sinPlaca: true }),
      casa(12.8, 'calaminaTopoPlaM', 4.35, 0xa08a7c, { ...propia, fondo: 7 }),
      casa(7.5, 'ladrilloVoladoPlaM', 7.5, 0xd39a4c, { fondo: 7 }),
      casa(12.2, 'dreamToysPlaM', 9.6, 0xdcb060),
      casa(12.8, 'neoclasicaVerdePlaM', 9.6, 0xcdb894),
    ], { postes: [23, 48], aparcar: [30, 56], semaforo: 'fin', sinSenal: true }),
    // Acera este: esquina de la galería, turquesa desconchada, cajones malva,
    // bloque gris, Notaría n.º 1, casa larga de abogados y esquina terracota.
    acera(-874.77, 987.11, [
      casa(9.2, 'esquinaGaleriaPlaM', 6, 0xe6eee8, { ...esquina, fondo: 7 }),
      casa(9, 'turquesaDesconchadaPlaM', 8, 0xe3e2de, { fondo: 7 }),
      casa(6, 'cajonesMalvaPlaM', 8.3, 0xa8969a, { fondo: 7 }),
      casa(14.4, 'bloqueGrisPlaM', 6.45, 0xc0bfb8, { fondo: 7 }),
      casa(15.4, 'notariaFrontonPlaM', 9, 0xe3ddcd, { ...propia, fondo: 7 }),
      casa(22, 'abogadosLargaPlaM', 4.75, 0xe3b98c, { fondo: 7 }),
      casa(11, 'esquinaTerracotaPlaM', 7.6, 0xc0603f, { ...esquina, ...propia, fondo: 7 }),
    ], { postes: [2.2, 40, 78.4], aparcar: [18, 45, 62], semaforo: 'fin', sombrillas: [1.6, 4.4, 72], sinSenal: true }),
  ),
  ...cuadra(plata, aya, junin,
    // Acera oeste: edificio municipal, bandas azules, casa déco acanalada,
    // casona topo, balaustres blancos y la vuelta de la casona de Junín.
    acera(-888.98, 993.7, [
      casa(28.5, 'municipalRosaPlaM', 16.9, 0xd9a3ae, libre),
      casa(8.2, 'bandasAzulesPlaM', 22.6, 0xd9c7a8, libre),
      casa(9.6, 'canaladaDecoPlaM', 9.3, 0xc4a27c, { fondo: 7 }),
      casa(16, 'casonaTopoPlaM', 9.4, 0xa18d77, { fondo: 7 }),
      casa(14.4, 'balaustresBlancosPlaM', 13.8, 0xeae5de, libre),
      casa(11, 'vueltaPilPlaM', 7, 0xcfc3b5, { ...esquina, ...propia, fondo: 7 }),
    ], { postes: [15.5, 36.6], aparcar: [44, 60], semaforo: 'inicio', sinSenal: true }),
    // Acera este: Palacio de Justicia, pasaje del puesto rojo, casa ocre del
    // balcón curvo, Instituto Superior de Música, casa oliva y esquina Entel.
    acera(-907.66, 1079.96, [
      casa(32.6, 'justiciaPlaM', 16, 0xeceae5, libre),
      casa(5.5, 'pasajePuestoPlaM', 2.6, 0xb3aca0, libre),
      casa(22.3, 'ocreBalconCurvoPlaM', 7.7, 0xddb25c, { ...propia, fondo: 8 }),
      casa(10.5, 'institutoMusicaPlaM', 11.3, 0xad4f4a, libre),
      casa(9.4, 'olivaComercioPlaM', 5.9, 0xa9925f, { fondo: 8 }),
      casa(9.2, 'esquinaEntelPlaM', 5.45, 0xe9e8e4, { ...esquina, fondo: 7 }),
    ], { arboles: [10.6, 20.6, 30.4], poda: true, postes: [39.4, 71], aparcar: [46, 58, 76], sombrillas: [6.6, 15, 26.4], baranda: [66.8, 70], sinSenal: true }),
  ),
  ...cuadra(plata, junin, mier,
    // Acera este: esquina de persianas, casa de los arcos, Casa Social del
    // Magisterio, casita de ladrillo, bloque de viviendas, tienda del cuarto
    // rojo y Banco Fortaleza. El jardín de la Catedral conserva su frente.
    acera(-939.92, 1170.33, [
      casa(10.6, 'esquinaPersianasPlaM', 8.1, 0xdcdad2, { ...esquina, fondo: 7 }),
      casa(10.7, 'arcosAbanicoPlaM', 9.3, 0xeeebe3, { ...propia, fondo: 7 }),
      casa(18.1, 'magisterioPlaM', 13.5, 0xe6d6a8, libre),
      casa(3, 'casitaCuarteronesPlaM', 6, 0xc9b6a2, libre),
      casa(16.9, 'viviendasPlataPlaM', 16.2, 0xe6dcc6, libre),
      casa(4.3, 'ladrilloMiradorRojoPlaM', 5.2, 0xb0583e, { ...propia, fondo: 7 }),
      casa(11.3, 'fortalezaPlaM', 8.4, 0xf1efe9, libre),
    ], { retorno: 'fin', conservar: 1, postes: [13.6, 41.5], aparcar: [8, 31, 52], sombrillas: [56, 58.6], sinSenal: true }),
  ),
]
