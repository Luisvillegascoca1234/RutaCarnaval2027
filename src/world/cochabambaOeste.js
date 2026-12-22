import { cuadra, acera, predio as casa, local, puerta, porton, cortina } from './predios'

const cocha = 'COCHABAMBA'
const plata = 'LA PLATA'
const soria = 'SORIA GALVARRO'

// Cochabamba (Soria Galvarro → La Plata), del recorrido norte-oeste
// del video (22:15–28:50). Sigue en montesMercado.js.
export const cochabambaOeste = [
  // 6A: Cochabamba (La Plata ↔ Soria Galvarro)
  ...cuadra(cocha, plata, soria,
    // Acera norte (Oeste → Este: La Plata → Soria Galvarro)
    acera(-762.7, 922.52, [
      casa(17.0, 'farmaciaClaraPlaM', 4.75, 0xb5574c, [], { plainRoof: true }),
      casa(14.0, 'pilarTurquesaCocha', 8.1, 0xd8c398, [], { plainRoof: true }),
      casa(16.0, 'vecindad', 8.0, 0xe8dec6, [local('LAPTOPS', 'celulares', 'blanco', { vertical: 'LAPTOPS' }), puerta(), local('issue', 'oficina', 'rosa', { bandera: 'issue' })], { marco: 0x6a503a, zocalo: 0x8e7c64 }),
      casa(22.0, 'cinta', 7.8, 0xe2c16b, [local('SEGURIDAD', 'oficina', 'amarillo'), puerta('porton'), local('LAPTOPS', 'celulares', 'rojo', { vertical: 'LAPTOPS' }), puerta()], { marco: 0x7b3532, zocalo: 0x723430 }),
      casa(18.4, 'adobe', 4.85, 0xe5c368, [local('INNOVA', 'celulares', 'naranja'), puerta(), local('tecnoSell', 'libros', 'rojo')], { zocalo: 0x753531, marco: 0x753531 }),
    ], {
      aparcar: [14.5, 29.0, 44.5, 62.0],
      postes: [4.2, 34.5, 68.0],
      baldosas: true,
    }),
    // Acera sur (Oeste → Este: La Plata → Soria Galvarro)
    acera(-845.72, 905.12, [
      casa(14.0, 'galeriaCochabambaPlaM', 6.05, 0xe6eee8, [], { plainRoof: true }),
      casa(5.0, 'arcoOcrePlaM', 5.55, 0xd8bd80, [], { customRoof: true }),
      casa(17.0, 'balcones', 8.4, 0xf2eee4, [local('SERIGRAFÍAS', 'afiches', 'rojo'), puerta(), local('LETREROS', 'afiches', 'celeste')], { marco: 0x3b7a62, ejes: 4 }),
      casa(24.0, 'listones', 10.6, 0xf0ede6, [local('LAPTOP', 'celulares', 'azul'), cortina(0x8c2e32), local('SERVICIO TÉCNICO', 'oficina', 'verde'), puerta()], { marco: 0x5c686e }),
      casa(12.0, 'casona', 8.4, 0xf4efe6, [puerta('porton'), local('', 'oficina', 'celeste')], { marco: 0xb45c4e, bandera: true }),
      casa(12.9, 'pinkyCocha', 8.4, 0xebd038, [], { plainRoof: true }),
    ], {
      aparcar: [12.0, 25.5, 39.0, 56.0, 71.0],
      postes: [8.5, 48.0, 79.0],
      semaforo: 'fin',
    }),
  ),
]
