// Recorridos y obstáculos de la zona oeste que comprueba scripts/test-centro.js.
// tramos: [calle, desde, hasta, [x, z], [x, z], lados]. Se anda en ambos sentidos.
// pasos: [rótulo, [x, z], [x, z]]. cerrado: [rótulo, x, z].
const panamericana = [[-1597, 1079.2], [-1675, 1111], [-1703, 1211.5], [-1739.8, 1321]]
const baptistaSur = [[-1550.2, 1278], [-1561.5, 1299.5], [-1598, 1339.6], [-1631, 1355.2], [-1655, 1368.4]]
export const pruebas = {
  tramos: [
    ['Baptista', 'Av. del Minero', 'la Caro', [-1379.2, 730], [-1377.4, 695], ['O', 'E']],
    ['Baptista', 'el muro de piedra', 'el recodo', [-1378, 679], [-1391.6, 643.6], ['O', 'E']],
    ['Baptista', 'el recodo', 'la Caro alta', [-1392.6, 638], [-1385, 592], ['O', 'E']],
    ['Av. del Minero', 'Baptista', 'el pasaje', [-1394.2, 762], [-1414.6, 722.6], ['O', 'E']],
    ['Av. del Minero', 'el pasaje', 'la curva', [-1415.6, 721.2], [-1452.6, 678.4], ['O', 'E']],
    ['Av. del Minero', 'la curva', 'el mirador', [-1453.6, 677.4], [-1477, 658.8], ['N', 'S']],
    ['Washington', 'Presidente Montes', 'la Caro', [-891, 683], [-937, 682], ['N']],
    ['Washington', 'la Caro', 'la cuesta', [-985, 672.6], [-1021, 663.2], ['N', 'S']],
    ['Washington', 'la cuesta', 'el mirador', [-1037, 656.4], [-1064, 638], ['N', 'S']],
    ['Presidente Montes', 'Washington', 'Tupiza', [-888.4, 681], [-867.4, 598.6], ['O']],
    ['Presidente Montes', 'Tupiza', 'León', [-866.6, 595.6], [-849.4, 529.4], ['O']],
    ['Caro', 'Linares', 'Baptista', [-1297, 639.4], [-1384, 609.2], ['N', 'S']],
    ['Caro', 'Baptista', 'el pasaje', [-1390, 607], [-1436, 591.4], ['N', 'S']],
    ['Av. Panamericana', 'Bolívar', 'la curva alta', panamericana[0], panamericana[1], ['N', 'S']],
    ['Av. Panamericana', 'la curva alta', 'la escuela', [-1676.6, 1114], panamericana[2], ['O', 'E']],
    ['Av. Panamericana', 'la escuela', 'la bajada', [-1703.6, 1213.6], panamericana[3], ['O', 'E']],
    ['Baptista', 'Murguía', 'los edificios', baptistaSur[0], baptistaSur[1], ['O']],
    ['Baptista', 'los edificios', 'la ladera', baptistaSur[1], baptistaSur[2], ['O', 'E']],
    ['Baptista', 'la ladera', 'la bajada', baptistaSur[2], baptistaSur[3], ['N', 'S']],
    ['Baptista', 'la bajada', 'la quebrada', baptistaSur[3], baptistaSur[4], ['N', 'S']],
  ],
  pasos: [
    ['Pasaje Baptista', [-1409.4, 714], [-1405.6, 699]],
    ['Pasaje Baptista 2 entero', [-1405.6, 699], [-1440.5, 603]],
    ['Camacho de Caro a Tupiza', [-1089, 706], [-1069, 645]],
    ['Sucre al pie de las gradas', [-1638, 1165], [-1674, 1153]],
    ['Washington al norte de Caro', [-997, 702], [-1006, 730]],
    ['Gradas de León', [-807, 529.6], [-846, 531.5]],
    ['Bajada junto a las canchas', [-1545, 1305], [-1516, 1312.6]],
    ['Aroma de La Paz a Soria Galvarro', [-752, 272], [-712, 271]],
  ],
  cerrado: [
    ['la casa de la curva del Minero', -1440, 664],
    ['el talud de la Panamericana', -1650, 1080],
  ],
}
