import { cuadra, acera, predio as casa, local, puerta, porton, cortina } from './predios'

const cocha = 'COCHABAMBA'
const montes = 'PRESIDENTE MONTES'
const plata = 'LA PLATA'
const soria = 'SORIA GALVARRO'
const ayacucho = 'AYACUCHO'
const junin = 'JUNÍN'
const mier = 'ADOLFO MIER'

// Cinco cuadras completas del recorrido norte-oeste del video (22:15–28:50):
// Cochabamba (Soria Galvarro → La Plata → Montes) y Presidente Montes
// (Cochabamba → Ayacucho → Junín → Adolfo Mier).
export const cochabambaOeste = [
  // 6A: Cochabamba (La Plata ↔ Soria Galvarro)
  ...cuadra(cocha, plata, soria,
    // Acera norte (Oeste → Este: La Plata → Soria Galvarro)
    acera(-762.7, 922.52, [
      casa(17.0, 'farmaciaClaraCocha', 8.3, 0x257c59, [], { plainRoof: true }),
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
      casa(19.0, 'balcones', 8.9, 0xebe3cf, [puerta('porton'), local('MIGRACIÓN ORURO', 'oficina', 'blanco'), puerta()], { marco: 0x725e48, ejes: 4 }),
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

  // 6B: Cochabamba (Presidente Montes ↔ La Plata)
  ...cuadra(cocha, montes, plata,
    // Acera norte (Oeste → Este: Presidente Montes → La Plata)
    acera(-852.78, 891.56, [
      casa(17.0, 'biomaticaMontes', 8.5, 0xd8b66c, [], { plainRoof: true, esquinaIzq: true }),
      casa(23.0, 'balcones', 7.8, 0xdcb57c, [puerta('porton'), local('EL FARO', 'libros', 'rojo', { vertical: 'EL FARO' }), puerta(), local('DISEÑOS', 'afiches', 'marino')], { marco: 0x6b3e2e, zocalo: 0x8f836d }),
      casa(21.0, 'vecindad', 7.9, 0xeae2d2, [local('IMPRESORAS', 'celulares', 'rojo'), cortina(), local('COMPUTADORAS', 'celulares', 'azul'), puerta()], { marco: 0x635748, zocalo: 0x7d7669 }),
      casa(17.0, 'tapial', 3.4, 0x7f8280, [local('BAÑO PÚBLICO', 'oficina', 'azul', { vertical: 'BAÑO' }), porton(0x525754)]),
      casa(15.3, 'entelSecretCocha', 10.6, 0x9b9589, [], { plainRoof: true }),
    ], {
      aparcar: [],
      postes: [5.5, 38.0, 72.0],
      bolardos: [86.5, 89.2, 91.5],
      baldosas: true,
    }),
    // Acera sur (Oeste → Este: Presidente Montes → La Plata)
    acera(-944.72, 872.51, [
      casa(21.0, 'anviledCocha', 9.2, 0xf5f4ef, [], { plainRoof: true, esquinaIzq: true }),
      casa(19.0, 'balcones', 8.4, 0xe7c454, [local('LAPTOCOMP II', 'celulares', 'negro'), cortina(0x9e342d), puerta()], { marco: 0x7c5534, ejes: 4 }),
      casa(18.0, 'listones', 16.5, 0x3b6c94, [local('TECNOLOGÍA', 'cristal', 'amarillo'), puerta(), local('', 'oficina', 'azul')], { marco: 0xebd14a, plainRoof: true }),
      casa(19.0, 'torreBlancaCocha', 19.5, 0xf3f2ee, [], { plainRoof: true }),
      casa(16.0, 'casona', 8.6, 0xb8966e, [local('PROVEEDORA', 'abarrotes', 'blanco'), puerta('porton'), local('MI AMIGA', 'gastronomia', 'verde')], { marco: 0x6b4732 }),
    ], {
      aparcar: [14.0, 28.0, 44.0, 61.0, 76.0],
      postes: [9.0, 45.0, 81.0],
    }),
  ),

  // 6C: Presidente Montes (Cochabamba → Ayacucho)
  ...cuadra(montes, cocha, ayacucho,
    // Acera oeste (Norte → Sur: Cochabamba → Ayacucho)
    acera(-955.72, 868.81, [
      casa(18.0, 'anviledCocha', 9.2, 0xf5f4ef, [], { plainRoof: true, esquinaIzq: false }),
      casa(20.0, 'listones', 11.2, 0xa8a59b, [local('GALERÍA CONCORD', 'oficina', 'celeste', { vertical: 'CONCORD' }), puerta('porton'), local('', 'cristal', 'azul')], { marco: 0x1c84a8, plainRoof: true }),
      casa(25.0, 'vecindad', 8.4, 0xe4d4aa, [puerta(), local('COMERCIAL', 'abarrotes', 'blanco'), puerta('porton'), local('LIBRERÍA', 'libros', 'rojo')], { marco: 0x6f4b36, zocalo: 0x9c8e73 }),
      casa(24.8, 'balcones', 8.6, 0xdec899, [puerta(), local('TIENDA', 'ropa', 'verde'), cortina(), puerta('porton')], { marco: 0x735238 }),
    ], {
      aparcar: [14.5, 29.0, 46.0, 64.0],
      postes: [5.5, 36.0, 71.0],
    }),
    // Acera este (Norte → Sur: Cochabamba → Ayacucho)
    acera(-972.81, 955.76, [
      casa(15.0, 'biomaticaMontes', 8.5, 0xd8b66c, [], { plainRoof: true, esquinaIzq: false }),
      casa(19.0, 'vecindad', 8.2, 0xd9d4c6, [local('FARMACIA HERMINIA', 'botica', 'celeste', { bandera: 'FARMACIA HERMINIA' }), porton(0x6e7173), local('COMERCIAL YUKO', 'ferreteria', 'azul')], { marco: 0x565a5e }),
      casa(16.0, 'casona', 8.0, 0xdfd3b4, [puerta(), local('PULPERÍA', 'abarrotes', 'rojo'), puerta('porton')], { marco: 0x6e4434 }),
      casa(19.0, 'tapial', 3.8, 0x8d867a, [porton(0x634838), porton(0x747775)]),
      casa(18.9, 'naranjaLedMontes', 8.4, 0xf2eee4, [], { plainRoof: true }),
    ], {
      aparcar: [],
      postes: [9.0, 44.0, 78.0],
      baldosas: true,
    }),
  ),

  // 6D: Presidente Montes (Ayacucho → Junín)
  ...cuadra(montes, ayacucho, junin,
    // Acera oeste (Norte → Sur: Ayacucho → Junín)
    acera(-987.2, 962.04, [
      casa(16.0, 'musicaMontes', 11.4, 0xddebe6, [], { plainRoof: true }),
      casa(18.0, 'vecindad', 7.8, 0xd8d1be, [local('S.O.F.', 'oficina', 'verde', { vertical: 'ORIENTACION' }), local('AS TEXTILES', 'ropa', 'amarillo', { bandera: 'TEXTILES' }), local('JUAN PABLO II', 'libros', 'celeste', { bandera: 'LIBRERÍA' })], { marco: 0x624634, zocalo: 0x8e8676 }),
      casa(25.0, 'balcones', 8.4, 0xe4dbc6, [local('BAZAR TUPIZA', 'abarrotes', 'rojo', { vertical: 'BAZAR' }), puerta(), local('BOTONERA', 'ropa', 'azul', { bandera: 'BOTONERA' }), cortina()], { marco: 0x6d4732 }),
      casa(26.7, 'farmaciaAgustinMontes', 8.4, 0xc97665, [], { plainRoof: true }),
    ], {
      aparcar: [],
      sombrillas: [5.5],
      postes: [4.5, 36.0, 72.0],
      baldosas: true,
    }),
    // Acera este (Norte → Sur: Ayacucho → Junín)
    acera(-1004.01, 1046.91, [
      casa(17.0, 'luchaMontes', 4.75, 0xd8d4ca, [], { plainRoof: true }),
      casa(18.0, 'cinta', 7.2, 0x9c9890, [local('FARMACIA', 'botica', 'azul', { vertical: 'FARMACIA' }), puerta('porton'), local('', 'abarrotes', 'gris')], { marco: 0x595754 }),
      casa(19.0, 'adobe', 4.9, 0xdcb854, [puerta('porton'), puerta(), local('', 'abarrotes', 'blanco'), puerta()], { marco: 0xeee8d8, zocalo: 0x9a8969 }),
      casa(16.0, 'cinta', 8.4, 0xe27d46, [cortina(0x9e4b2b), local('DAYANA', 'ropa', 'naranja'), cortina(0x9e4b2b)], { marco: 0x6c3d29 }),
      casa(15.7, 'vecindad', 8.2, 0xe4dcc8, [puerta(), local('COMERCIAL', 'cristal', 'blanco'), puerta('porton')], { marco: 0x6d5846, zocalo: 0x9a9486 }),
    ], {
      aparcar: [14.0, 32.0, 56.0],
      postes: [9.0, 45.0, 76.0],
    }),
  ),

  // 6E: Presidente Montes (Junín → Adolfo Mier)
  // Conserva Banco Mercantil Santa Cruz al oeste y 766 Adolfo Mier (retorno) al este.
  ...cuadra(montes, junin, mier,
    // Acera oeste (Norte → Sur: Junín → Adolfo Mier; conserva 1 lote sur = Banco Mercantil)
    acera(-1018.18, 1053.31, [
      casa(16.0, 'mileyMontes', 8.4, 0xe5ddc8, [], { plainRoof: true }),
      casa(19.0, 'balcones', 9.2, 0xe9dec4, [porton(0x9c3d32), local('MODA', 'ropa', 'rojo'), puerta(), local('', 'cristal', 'naranja')], { marco: 0xc27742, zocalo: 0xc97b42 }),
      casa(26.0, 'senaterMontes', 12.4, 0xd8d0bc, [], { plainRoof: true }),
      casa(15.6, 'bancoAnexoMier', 10.6, 0xe8d7ad, [], { plainRoof: true }),
    ], {
      retorno: 'fin',
      conservar: 1,
      aparcar: [],
      postes: [5.5, 36.0, 65.0],
      baldosas: true,
    }),
    // Acera este (Norte → Sur: Junín → Adolfo Mier; conserva 1 lote sur = 766 Adolfo Mier retorno)
    acera(-1031.08, 1141.31, [
      casa(24.0, 'balcones', 9.0, 0xeee8d8, [local('falomo.MX', 'ropa', 'amarillo', { bandera: 'FALOMO' }), puerta(), local('ROPA', 'ropa', 'rojo'), puerta('porton')], { marco: 0x45403c, ejes: 6 }),
      casa(16.0, 'casaReal', 9.2, 0x9e383b, [puerta(), local('LIBRERÍA', 'libros', 'azul'), local('GALERÍA', 'oficina', 'blanco'), puerta()], { bandera: true, marco: 0xf4f0e4, ejes: 4 }),
      casa(16.0, 'balcones', 8.6, 0xe3bc54, [puerta(), local('CAFÉ', 'gastronomia', 'rojo'), puerta('porton')], { bandera: true, marco: 0x7c3431, ejes: 4 }),
      casa(19.0, 'casonaVerdeMontes', 8.6, 0xf4f1e8, [], { plainRoof: true }),
    ], {
      retorno: 'fin',
      conservar: 1,
      aparcar: [],
      postes: [10.0, 42.0, 68.0],
      baldosas: true,
    }),
  ),
]
