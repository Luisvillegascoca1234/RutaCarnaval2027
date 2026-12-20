import { cuadra, acera, predio as casa, local, puerta, porton, cortina } from './predios'

const wash = 'WASHINGTON'
const mier = 'ADOLFO MIER'
const montes = 'PRESIDENTE MONTES'

// Cuadras de Washington (Bolívar–Adolfo Mier) y Adolfo Mier (Washington–Montes),
// además de la esquina noroeste de ladrillo y torre con franjas coral visible
// a lo largo de toda la subida por Washington.
export const washington = [
  ...cuadra(wash, mier, 'BOLÍVAR',
    // Acera oeste (Norte → Sur: Adolfo Mier → Bolívar)
    acera(-1135.04, 1119.67, [
      casa(23.8, 'boaWashington', 4.65, 0xdcd9d0, [], { roof: 'zinc' }),
      casa(18.8, 'ladrilloWashington', 8.5, 0xe7dfc9, [], { plainRoof: true }),
      casa(25.2, 'iglesiaWashington', 7.85, 0xf2eee4, [], { plainRoof: true }),
      casa(21.0, 'amarilloWashington', 11.4, 0xecc044, [], { plainRoof: true }),
    ], {
      aparcar: [14.5, 36.2, 68.4],
      arboles: [18.5, 27.8, 37.2, 64.0, 72.5, 80.2],
      poda: true,
      postes: [4.2, 31.5, 60.8, 84.5],
      semaforo: 'inicio',
    }),
    // Acera este (Norte → Sur: Adolfo Mier → Bolívar)
    acera(-1152.99, 1207.55, [
      casa(27.0, 'mentaWashington', 9.2, 0xdfe6c9, [], { plainRoof: true, portonRojo: true }),
      casa(19.0, 'vecindad', 8.8, 0xdfd3b4, [puerta(), porton(0x1f4936), puerta()], { marco: 0x6b5c49, zocalo: 0xb58a62, ejes: 4 }),
      casa(43.2, 'comandoWashington', 6.3, 0xd8c49c, [], { plainRoof: true }),
    ], {
      aparcar: [],
      postes: [8.5, 42.0, 74.0],
      baldosas: true,
    }),
  ),
  ...cuadra(mier, wash, montes,
    // Acera norte (Oeste → Este: Washington → Presidente Montes; conserva Banco Mercantil al este)
    acera(-1044.76, 1136.88, [
      casa(24.2, 'juanaAzurduy', 11.2, 0xece6b8, [], { plainRoof: true }),
      casa(10.0, 'adobe', 4.75, 0xc7a373, [puerta('porton'), local('', 'abarrotes', 'verde')], { zocalo: 0x8f7455 }),
      casa(17.4, 'departamentalMier', 5.45, 0xd98456, [], { plainRoof: true }),
      casa(10.8, 'adobe', 5.2, 0xd8cbb0, [local('PANADERÍA', 'gastronomia', 'rojo'), puerta(), puerta()], { zocalo: 0x9b8c76 }),
      casa(6.4, 'vecindad', 6.1, 0xe8d9b8, [puerta('porton'), local('', 'abarrotes', 'azul')], { marco: 0x6c5340, zocalo: 0x8a7e6e }),
    ], {
      retorno: 'fin',
      conservar: 1,
      aparcar: [],
      baranda: [2.4, 15.8],
      barandaAmarilla: true,
      colegio: true,
      postes: [4.5, 36.2, 63.5],
      baldosas: true,
    }),
    // Acera sur (Oeste → Este: Washington → Presidente Montes)
    acera(-1124.94, 1122.88, [
      casa(19.2, 'mentaWashington', 9.2, 0xdfe6c9, [], { plainRoof: true }),
      casa(17.8, 'balcones', 8.45, 0xe6d6bc, [puerta('madera'), local('COMERCIAL', 'cristal', 'rojo'), cortina()], { marco: 0x7e4234, zocalo: 0xa68e74 }),
      casa(15.8, 'balcones', 8.6, 0xc5bfa9, [puerta(), local('ABOGADO', 'madera', 'blanco', { vertical: 'ABOGADO' }), puerta('porton')], { marco: 0x5c4132, zocalo: 0x998e77 }),
      casa(13.8, 'casona', 8.4, 0x7f9e76, [puerta('porton'), puerta(), puerta()], { marco: 0xede7d8, zocalo: 0xc9b584 }),
      casa(15.2, 'muralMier', 8.45, 0xe5ddc8, [], { plainRoof: true }),
    ], {
      aparcar: [],
      postes: [9.2, 44.5, 76.2],
      semaforo: 'fin',
      baldosas: true,
    }),
  ),
  // Esquina noroeste de Washington y Adolfo Mier (silueta icónica al fondo de Washington)
  ...cuadra(wash, 'JUNÍN', mier,
    acera(-1108.72, 1021.56, [
      casa(64.0, 'vecindad', 7.8, 'arena', [puerta(), cortina(), puerta(), local('', 'oficina', 'azul'), puerta()], { marco: 0x6f5543 }),
      casa(27.7, 'torreFranjas', 14.2, 0xc8745e, [local('TIENDA', 'abarrotes', 'amarillo'), puerta(), local('', 'cristal', 'azul')], { plainRoof: true, torre: true }),
    ], { sinEje: true }),
  ),
  ...cuadra(mier, 'VELASCO', wash,
    acera(-1132.22, 1110.18, [
      casa(60.0, 'vecindad', 7.6, 'crema', [puerta(), cortina(), puerta()], { marco: 0x6c5441 }),
      casa(22.3, 'torreFranjas', 14.2, 0xc8745e, [], { plainRoof: true }),
    ], { sinEje: true }),
  ),
]
