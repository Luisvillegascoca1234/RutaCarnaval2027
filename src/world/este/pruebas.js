// Recorridos y obstáculos de la zona este que comprueba scripts/test-centro.js.
// tramos: [calle, desde, hasta, [x, z], [x, z], lados]. Se anda en ambos sentidos.
// pasos: [rótulo, [x, z], [x, z]]. cerrado: [rótulo, x, z].
const O = 'O', E = 'E', N = 'N', S = 'S'
// Encadena los cruces de una calle: [nombre del cruce, x, z, lados del tramo que llega].
const seguir = (calle, ...cruces) => cruces.slice(1).map(([hasta, x, z, lados = []], i) =>
  [calle, cruces[i][0], hasta, cruces[i].slice(1, 3), [x, z], lados])

const cruces = {
  raikaRodriguez: [4.1, 430.5], raikaLeon: [-31.9, 560.7], raikaNoviembre: [-56, 681.3],
  brasilRodriguez: [94.3, 453.7], brasilLeon: [64.3, 584], brasilNoviembre: [33.3, 702.8], brasilHerrera: [4.1, 815.7],
}

export const pruebas = {
  tramos: [
    ...seguir('Raika Bakovic', ['el borde norte', 122.7, -19.2], ['Transversal 3', 107.7, 39.8, [O]], ['Transversal 4', 94.6, 89.7, [O, E]],
      ['calle de los Talleres', 77.6, 153.6, [O, E]], ['Av. Villarroel', 64, 199.5, [O, E]]),
    ...seguir('Raika Bakovic', ['Av. Villarroel', 59.4, 214.6], ['la terminal', 23.4, 353.6, [O]]),
    ...seguir('Raika Bakovic', ['Aroma', 18.9, 374.3], ['Rodríguez', ...cruces.raikaRodriguez, [O]], ['León', ...cruces.raikaLeon, [O, E]],
      ['1 de Noviembre', ...cruces.raikaNoviembre, [O]], ['Herrera', -86.4, 791.1, [O, E]]),
    ...seguir('Av. Brasil', ['Aroma A', 165.3, 313.9], ['Aroma B', 153.1, 362.1, [E]], ['21 de Enero', 142.6, 409.5, [E]]),
    ...seguir('Av. Brasil', ['Aroma', 110.2, 398.7], ['Rodríguez', ...cruces.brasilRodriguez, [O, E]], ['León', ...cruces.brasilLeon, [O, E]],
      ['1 de Noviembre', ...cruces.brasilNoviembre, [O, E]], ['Herrera', ...cruces.brasilHerrera, [O, E]]),
    ...seguir('Rodriguez', ['Raika', ...cruces.raikaRodriguez], ['Av. Brasil', ...cruces.brasilRodriguez], ['Paralela 1', 137.2, 464.8, [N, S]],
      ['Paralela 2', 176.6, 475, [N, S]], ['Paralela 3', 216.3, 485.2, [N, S]], ['Paralela 4', 255.5, 495.4, [S]], ['Paralela 5', 299.4, 506.8, [N, S]]),
    ...seguir('León', ['Raika', ...cruces.raikaLeon], ['el callejón', 15.2, 570.6], ['Av. Brasil', ...cruces.brasilLeon, [N, S]], ['Paralela 1', 103.1, 593.6, [N, S]],
      ['Paralela 2', 143.1, 603.5, [S]], ['Paralela 3', 182.8, 614.3, [N, S]], ['Paralela 4', 223.1, 624, [N]], ['Paralela 5', 266, 635.3, [N, S]]),
    ...seguir('1 de Noviembre', ['Raika', ...cruces.raikaNoviembre], ['Av. Brasil', ...cruces.brasilNoviembre], ['Pasaje 3', 112.2, 724.1], ['Paralela 6', 184, 742.8],
      ['Paralela 5', 236.2, 756.2, [N]]),
    ...seguir('Herrera', ['Raika', -86.4, 791.1], ['Av. Brasil', ...cruces.brasilHerrera], ['Tejerina', 122.1, 847.5], ['Paralela 5', 206.1, 868.8], ['Paralela 6', 249.8, 880.7]),
    ...seguir('Aroma', ['Raika', 18.9, 374.3], ['Av. Brasil', 110.2, 398.7, [S]]),
    ...seguir('Aroma A', ['Av. Brasil', 165.3, 313.9], ['Tejerina', 266, 339.4, [N, S]], ['el borde este', 380.9, 369.8, [N, S]]),
    ...seguir('Aroma B', ['Av. Brasil', 153.1, 362.1], ['Tejerina', 253.2, 387.7, [N, S]], ['el borde este', 369.5, 417.4, [N, S]]),
    ...seguir('21 de Enero', ['Av. Brasil', 142.6, 409.5], ['Tejerina', 240.4, 435.9, [N, S]], ['Tarapacá', 322.1, 457.7, [N, S]]),
    ...seguir('Tejerina', ['Av. Villarroel', 284.7, 275], ['Aroma A', 266, 339.4, [O, E]], ['Aroma B', 253.2, 387.7, [O, E]], ['21 de Enero', 240.4, 435.9, [O, E]], ['Rodríguez', 228, 488.3, [O, E]]),
    ...seguir('Tarapaca 1', ['21 de Enero', 322.1, 457.7], ['Rodríguez', 308.2, 509.1, [O, E]]),
    ...seguir('Av. Villarroel', ['Av. Brasil', 179.2, 248.9], ['Tejerina', 269.9, 271, [S]], ['el borde este', 386.5, 302.8, [S]]),
  ],
  // Calles que el mapa no nombra.
  pasos: [
    ['Calle de los Talleres', [77.6, 153.6], [31, 142.4]],
    ['Transversal norte 3', [107.7, 39.8], [214.6, 69]],
    ['Transversal norte 4', [94.6, 89.7], [201, 118.1]],
    ['Prolongación de Brasil hasta los talleres', [201, 118.1], [214.6, 69]],
    ['Callejón entre Raika y Brasil, de Rodríguez a León', [47.5, 441.5], [15.2, 570.6]],
    ['Callejón entre Raika y Brasil, de León a 1 de Noviembre', [15.2, 570.6], [-11.5, 691.8]],
    ['Callejón entre Raika y Brasil, de 1 de Noviembre a Herrera', [-11.5, 691.8], [-40.7, 803.8]],
    ['Paralela 1 a Brasil', [137.2, 464.8], [103.1, 593.6]],
    ['Paralela 2 a Brasil', [176.6, 475], [143.1, 603.5]],
    ['Paralela 3 a Brasil', [216.3, 485.2], [182.8, 614.3]],
    ['Paralela 4 a Brasil', [255.5, 495.4], [223.1, 624]],
    ['Paralela 5 a Brasil hasta León', [299.4, 506.8], [269.9, 623.4]],
    ['Paralela 5 a Brasil hasta 1 de Noviembre', [269.9, 623.4], [239.9, 745.1]],
    ['Paralela 5 a Brasil hasta Herrera', [236.2, 756.2], [206.1, 868.8]],
    ['Paralela 6 a Brasil', [215.2, 622.2], [184, 742.8]],
    ['De la terminal a 21 de Enero cruzando Brasil', [118, 392], [142.6, 409.5]],
    ['Acera del jardín triangular', [103, 455], [146, 465]],
    // Hacia Velasco Galvarro, por delante de las medias cuadras.
    ['León al norte de la mediana, de Raika a Velasco', [-48.6, 551], [-130, 536.8]],
    ['León al sur de la mediana, de Raika a Velasco', [-48.4, 562.9], [-130, 542.4]],
    ['Rodríguez, de Raika a Velasco', [4.1, 430.5], [-99.2, 403]],
    ['Aroma, de Raika a Velasco', [28.6, 307.2], [-65, 284.6]],
    ['Transversal entre Aroma y Rodríguez, de Raika a Velasco', [17.6, 352], [-80.4, 326]],
    ['1 de Noviembre, de Raika a Velasco', [-64.8, 679], [-167.2, 651.4]],
    ['Calle al este de Tejerina, entre las transversales norte', [285.6, 23.1], [304.7, -77.5]],
    ['Pasaje 1 de 1 de Noviembre a Herrera', [72.3, 718.8], [43.4, 822.9]],
    ['Pasaje 2 de 1 de Noviembre a Herrera', [110.9, 729.2], [84.9, 832]],
    ['Pasaje 3 de 1 de Noviembre a Herrera', [151.9, 739.8], [123.6, 842.4]],
    ['Pasaje 4 de 1 de Noviembre a Herrera', [191.1, 751.3], [163.4, 852.5]],
    ['Rotonda Ex-Terminal por el norte', [161, 230.5], [180.5, 234]],
    ['Rotonda Ex-Terminal por el sur', [160, 243], [179, 242]],
    ['Paso norte de la mediana de Brasil', [159.3, 277.6], [173.3, 281.5]],
    ['Paso sur de la mediana de Brasil', [135.2, 374.4], [148.5, 378.1]],
    ['Plataforma del sur de la terminal, de Raika a Brasil', [31.5, 358.5], [121, 378]],
    ['Plataforma de la terminal por delante del quiosco azul', [150.6, 256], [112, 243]],
  ],
  cerrado: [
    ['la isleta de la Rotonda Ex-Terminal', 170, 236],
    ['la terminal de buses', 97, 298],
    ['la torre del Hotel Oporto', 121, 416],
    ['el jardín triangular', 112, 438],
    ['el muro del esqueleto de hormigón', 205, 224],
    ['la explanada de Villarroel', 232, 276],
    ['la explanada este de Villarroel', 335, 303],
    ['la empresa de agua', 85, 185],
    ['el patio del colegio de 1 de Noviembre', 110, 712],
    ['el recinto cultural', 170, 670],
    ['la esquina curva de las encomiendas', 46.6, 228.5],
    ['el arriate de la mediana de León', -51.6, 556.3],
  ],
}
