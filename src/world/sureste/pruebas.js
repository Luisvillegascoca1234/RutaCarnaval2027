// Recorridos y obstáculos de la zona sureste que comprueba scripts/test-centro.js.
// tramos: [calle, desde, hasta, [x, z], [x, z], lados]. Se anda en ambos sentidos.
// pasos: [rótulo, [x, z], [x, z]]. cerrado: [rótulo, x, z].
const raika = {
  Herrera: [-86.4, 791.2], Montesinos: [-113.6, 893.8], Caro: [-155.3, 1026], 'Avenida del Ejército': [-171, 1086],
  Ayacucho: [-204.7, 1217.2], Junín: [-229.1, 1307.1], 'Adolfo Mier': [-247.2, 1368.7], Bolívar: [-272.2, 1471.7],
  Sucre: [-302, 1583.2], Murguía: [-328.9, 1687.8],
}
// Las dos calzadas de Brasil, a cada lado de la jardinera.
const poniente = {
  Herrera: [4.1, 815.7], Montesinos: [-23.1, 920.7], Caro: [-59.4, 1056.3], 'Avenida del Ejército': [-79, 1113],
  Ayacucho: [-112.2, 1249.5], Junín: [-136, 1337.5], 'Adolfo Mier': [-153.1, 1400.7], Bolívar: [-180.4, 1500.6], Sucre: [-211, 1612.6],
}
const naciente = {
  Montesinos: [-13, 921], Caro: [-49, 1059.4], 'Avenida del Ejército': [-65, 1111],
  Ayacucho: [-102, 1252], Junín: [-126.5, 1341], 'Adolfo Mier': [-143, 1403.5], Bolívar: [-169, 1505], Sucre: [-199, 1616],
}
// Cruces con la 6 de Agosto de las cuadras abiertas entre la ruta y Raika Bakovic.
const agosto = { Ayacucho: [-313, 1182.5], Junín: [-335.2, 1275], Bolívar: [-383.4, 1439.9] }
const cuadras = (calle, cruces) => Object.entries(cruces).slice(1).map(([hasta, b], i) => [calle, Object.keys(cruces)[i], hasta, Object.values(cruces)[i], b, []])
// En la avenida del Ejército, una calzada a cada lado de la bandeja.
const calzadas = [[[-281.3, 1051.3], [-172.3, 1080.3]], [[-281, 1064.5], [-174, 1091.5]]]
// Entre las pilas, la ida y la vuelta pueden elegir calzadas distintas.
// Comprobar ambas por su eje y conservar el recorrido de esquina a esquina.
const pasoElevado = 'Paso a Desnivel Av. Del Ejército'

export const pruebas = {
  tramos: [
    ...cuadras('Raika Backovic', raika), ...cuadras('Av. Brasil', poniente), ...cuadras('Av. Brasil', naciente),
    [pasoElevado, 'Raika Bakovic', 'Brasil', [-170.8, 1085], [-75.8, 1109], []],
    ['Av. del Ejército', 'Raika Bakovic', 'Brasil', [-173.5, 1095.7], [-78.5, 1119.6], []],
    [pasoElevado, 'Velasco Galvarro', '6 de Agosto', [-385.6, 1032.9], [-296.4, 1055.4], []],
    ['Cochabamba', 'Velasco Galvarro', '6 de Agosto', [-387.4, 1040.2], [-298.2, 1062.7], []],
    ...Object.keys(poniente).filter(cruce => cruce !== 'Avenida del Ejército').map((cruce) => [cruce, 'Raika Bakovic', 'Brasil', raika[cruce], poniente[cruce], []]),
    ...Object.keys(agosto).map((cruce) => [cruce, '6 de Agosto', 'Raika Bakovic', agosto[cruce], raika[cruce], []]),
    ...calzadas.map(([a, b]) => ['Av. del Ejército', '6 de Agosto', 'Raika Bakovic', a, b, []]),
  ],
  pasos: [
    ['Ejército entre Raika Bakovic y Brasil', raika['Avenida del Ejército'], poniente['Avenida del Ejército']],
    ['la vía bajo Cochabamba', [-283.5, 1049], [-288.2, 1069]],
    ['el cruce de Brasil en Caro', poniente.Caro, naciente.Caro],
    ['el cruce de Brasil en Junín', poniente.Junín, naciente.Junín],
    ['el cruce de Brasil en Bolívar', poniente.Bolívar, naciente.Bolívar],
    ['el callejón de Murguía a Sucre', [-372, 1677], [-351, 1570]],
  ],
  cerrado: [
    ['la jardinera de Brasil al norte de Caro', -35.3, 990.8],
    ['la jardinera de Brasil al sur de Ejército', -88.7, 1187.4],
    ['la bandeja de Ejército', -123.5, 1103],
    ['la bajada de Ejército a la 6 de Agosto', -224.8, 1071.2],
    ['la subida de Cochabamba', -350, 1045.6],
    ['el busto de la plazuela de Herrera', -178.5, 829.6],
    ['el monumento del cruce de Ejército', -71.5, 1117.5],
    ['la torre crema de Raika Bakovic', -300, 1629],
  ],
}
