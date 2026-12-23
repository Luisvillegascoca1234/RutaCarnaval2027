// Vuelo de la cruceta de cada poste, en metros hacia la calzada, donde un piso
// volado o un letrero ocuparía el sitio de los cables. Es el menor que libra la
// fachada en los dos vanos. Clave: vértice de origen del frente (cuadras.js) y,
// dentro, el número de poste.
const vuelos = new Map([
  ['-578.56,627.04', { 0: .6 }], // 1 De Noviembre desde La Paz, N
  ['-900.81,1593.94', { 2: .3, 3: .6 }], // 6 De Octubre desde Aldana, O
  ['-720.33,1143.56', { 1: 1.5, 2: 1.8 }], // 6 De Octubre desde Ayacucho, E
  ['-703.43,1054.51', { 0: .3, 1: 1.2 }], // 6 De Octubre desde Ayacucho, O
  ['-814.81,1407.73', { 2: 1.8 }], // 6 De Octubre desde Bolívar, E
  ['-672.35,963.29', { 2: .3 }], // 6 De Octubre desde Cochabamba, O
  ['-559.74,503.19', { 5: 1.2 }], // 6 De Octubre desde León, O
  ['-613,800.91', { 1: .6, 2: .3 }], // 6 De Octubre desde Montesinos, O
  ['-866.1,1502.19', { 0: .3, 1: .6 }], // 6 De Octubre desde Murguía, O
  ['-847.25,1496.8', { 2: 1.8 }], // 6 De Octubre desde Sucre, E
  ['-833.7,1413.18', { 0: .6 }], // 6 De Octubre desde Sucre, O
  ['-478.49,1303.83', { 0: .3, 1: .6 }], // Adolfo Mier desde Pagador, N
  ['-562.03,1279.78', { 2: 1.5 }], // Adolfo Mier desde Potosí, N
  ['-762.01,1224.34', { 0: .6 }], // Adolfo Mier desde Soria Galvarro, N
  ['-897.15,1583.98', { 0: .3, 1: .9 }], // Aldana desde Soria Galvarro, N
  ['-521.16,259.71', { 2: .3, 3: .3 }], // Aroma desde La Paz, N
  ['-613.55,1077.13', { 0: .9, 1: .9 }], // Ayacucho desde 6 De Octubre, N
  ['-1345.36,824.42', { 0: .6 }], // Ayacucho desde Baptista, N
  ['-885.44,983.7', { 0: .3 }], // Ayacucho desde Presidente Montes, N
  ['41.07,445.47', { 1: 1.2 }], // Callejón Entre Raika Y Brasil desde Rodriguez, O
  ['-18.04,695.88', { 1: 1.5 }], // Callejón Entre Raika Y Brasil desde Rodriguez, O
  ['-376.35,947.73', { 2: .3 }], // Caro desde Pagador, N
  ['-845.72,905.12', { 0: 1.2 }], // Cochabamba desde La Plata, S
  ['-952.4,858.75', { 0: 1.8, 1: 1.8, 2: .3 }], // Cochabamba desde Washington, N
  ['-587.32,695.96', { 1: 1.2, 2: .3 }], // Herrera desde La Paz, N
  ['-1188.9,983.95', { 0: .3 }], // Junín desde Petot, N
  ['-668.05,650.23', { 0: .3 }], // La Paz desde 1 De Noviembre, O
  ['-700.33,387.19', { 1: .3, 2: 1.8, 3: .3 }], // La Paz desde Rodríguez, O
  ['-1103.61,1613.69', { 0: .3, 1: .3 }], // La Plata desde Aldana, O
  ['-987.8168089895288,1268.935461850877', { 1: 1.2 }], // La Plata desde Bolívar, O
  ['-529.73,802.13', { 2: .3 }], // Montesinos desde 6 De Octubre, N
  ['-608.58,785.7', { 1: .3 }], // Montesinos desde La Paz, N
  ['-551.11,1585.69', { 0: .3, 1: .3 }], // Murguía desde Pagador, N
  ['-562.26,1290.99', { 2: .9, 3: 1.8 }], // Pagador desde Adolfo Mier, O
  ['-478.95,1006.2', { 0: .6, 1: .6 }], // Pagador desde Caro, E
  ['-365.74,503.55', { 4: .3 }], // Pagador desde León, O
  ['-459.39,919.53', { 0: 1.2, 1: .6 }], // Pagador desde Montesinos, E
  ['-634.28,1572.04', { 0: .3 }], // Pagador desde Murguía, O
  ['-610.8,1477.38', { 3: .3, 4: .3 }], // Pagador desde Sucre, O
  ['130.68,468.61', { 3: .6 }], // Paralela 1 A Brasil desde Rodriguez, O
  ['149.58,599.79', { 2: .3 }], // Paralela 2 A Brasil desde Rodriguez, E
  ['170.14,478.82', { 0: .3 }], // Paralela 2 A Brasil desde Rodriguez, O
  ['189.33,610.41', { 1: .3 }], // Paralela 3 A Brasil desde Rodriguez, E
  ['209.85,489.09', { 2: .6, 3: .3 }], // Paralela 3 A Brasil desde Rodriguez, O
  ['229.55,620.17', { 0: .3 }], // Paralela 4 A Brasil desde Rodriguez, E
  ['249.05,499.23', { 0: .3, 1: .6 }], // Paralela 4 A Brasil desde Rodriguez, O
  ['-697.47,1344.07', { 1: .9, 2: .3 }], // Potosí desde Adolfo Mier, E
  ['-678.19,1257.97', { 1: 1.5, 2: .3 }], // Potosí desde Adolfo Mier, O
  ['-812.52,1699.92', { 1: .3 }], // Potosí desde Aldana, E
  ['-815.41,1733.41', { 0: .6 }], // Potosí desde Aldana, E
  ['-635.58,1169.62', { 0: 1.2 }], // Potosí desde Ayacucho, E
  ['-616.85,1087.22', { 0: 1.2, 1: .6, 2: .9 }], // Potosí desde Ayacucho, O
  ['-493.54,711.01', { 1: .3, 2: 1.8 }], // Potosí desde Herrera, O
  ['-649.29,1176.42', { 0: .9, 1: 1.8 }], // Potosí desde Junín, O
  ['-455.59,628.31', { 4: 1.5 }], // Potosí desde León, E
  ['-533.88,812.18', { 0: 1.2 }], // Potosí desde Montesinos, O
  ['-741.58,1441.12', { 1: .3 }], // Potosí desde Sucre, O
  ['-941.4,862.44', { 0: .9, 1: .3 }], // Presidente Montes desde Caro, E
  ['-972.81,955.76', { 2: .3 }], // Presidente Montes desde Cochabamba, E
  ['-955.72,868.81', { 1: 1.2 }], // Presidente Montes desde Cochabamba, O
  ['-1031.08,1141.31', { 1: .9 }], // Presidente Montes desde Junín, E
  ['-701.88,371.45', { 0: .3, 1: .6 }], // Rodríguez desde Soria Galvarro, N
  ['-898.16,1292.98', { 0: .3, 1: 1.5, 2: .3, 3: .3 }], // Soria Galvarro desde Bolívar, O
  ['-981.25,1532.35', { 0: .3 }], // Soria Galvarro desde Murguía, O
  ['-925.71,1375.39', { 1: .3 }], // Sucre desde La Plata, N
  ['-1014.33,1346.75', { 1: .3 }], // Sucre desde Presidente Montes, N
  ['-830,1403.22', { 2: 1.5 }], // Sucre desde Soria Galvarro, N
  ['-461.03,1240.13', { 0: .3 }], // Velasco Galvarro desde Junín, O
])
export const volado = (t, i) => vuelos.get(`${t.x},${t.z}`)?.[i] ?? 0

// Metros que se corre un poste a lo largo de la acera para no atravesar un
// mirador, un panel o un letrero.
const corridos = new Map([
  ['-684.97,1049.86', { 1: 8.2 }], // 6 De Octubre desde Cochabamba, E: escalera de la facultad
  ['-701.88,371.45', { 1: -4.6 }], // Rodríguez desde Soria Galvarro, N: mirador rojo
  ['-493.54,711.01', { 0: -.7 }], // Potosí desde Herrera, O: letrero de la farmacia
  ['-1504.11,1101.76', { 1: -2.2 }], // Baptista desde Bolívar, E: celosía sobre la puerta
  ['-972.81,955.76', { 2: -.7 }], // Presidente Montes desde Cochabamba, E: letrero vertical
  ['-1392.28,818.72', { 0: -.7 }], // Ayacucho desde Baptista, S: balcones
])
export const corrido = (t, i) => corridos.get(`${t.x},${t.z}`)?.[i] ?? 0
