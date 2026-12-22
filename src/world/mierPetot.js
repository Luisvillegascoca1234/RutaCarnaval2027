import { acera, cuadra, predio } from './predios'

// Adolfo Mier entre Washington y la Av. Cívica, el tramo que sube de la
// plaza al Socavón, y las esquinas de Camacho que dan a esta calle.
// Predios medidos uno a uno sobre las panorámicas de agosto de 2015,
// rectificadas en el plano de cada acera (ver fuentes-centro.md). La acera
// norte entre Washington y Presidente Montes la declara washington.js, y las
// dos de Camacho hacia Bolívar, bolivarOeste.js y bolivarEste.js.
const mier = 'ADOLFO MIER', wash = 'WASHINGTON', cam = 'CAMACHO', pet = 'PETOT', lin = 'LINARES', civ = 'AV. CÍVICA'

// Los predios se escriben en metros desde el extremo oeste de la acera
// (norte en Camacho): inicio, fin y la posición de cada elemento. Aquí se
// pasan a la fracción del frente, de izquierda a derecha mirando desde la
// calle: en la acera sur la izquierda es el este. La rasante sube 0,07 m/m
// hacia la Cívica: cada predio se nivela a la cota de su frente.
const puntos = ['vanos'], ejes = ['pilastras', 'bajantes', 'placas', 'tanques', 'chimeneas', 'tigos', 'medidores', 'manchas']
const tramos = ['pinta', 'garabatos', 'zocs', 'roturas', 'faldones', 'lineas']
const lado = (espejo) => (s0, s1, alto, color, datos = {}, estilo = 'casaMierO') => {
  const w = s1 - s0, f = (s) => (espejo ? s1 - s : s - s0) / w
  const tramo = ([a, b, ...resto]) => [Math.min(f(a), f(b)), Math.max(f(a), f(b)), ...resto]
  const d = { ...datos }
  for (const k of puntos) if (d[k]) d[k] = d[k].map(([t, s, ...resto]) => [t, f(s), ...resto])
  for (const k of ejes) if (d[k]) d[k] = d[k].map(([s, ...resto]) => [f(s), ...resto])
  for (const k of tramos) if (d[k]) d[k] = d[k].map(tramo)
  for (const k of ['textos', 'dibujos']) if (d[k]) d[k] = d[k].map(([t, s, ...resto]) => [t, f(s), ...resto])
  if (d.faroles) d.faroles = d.faroles.map(f)
  if (d.bandera != null) d.bandera = f(d.bandera)
  if (d.balcon) d.balcon = tramo(d.balcon)
  if (d.valla) d.valla = [d.valla[0], ...tramo(d.valla.slice(1))]
  return predio(w, estilo, alto, color, [], { nivelar: true, sinBajante: true, plainRoof: true, ...(d.tejado && { customRoof: true }), ...d })
}
// washington.js usa `norte` para sus aceras: abscisas desde la izquierda.
export const norte = lado(false)
const sur = lado(true)
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }

// Paleta observada.
const crema = 0xe2d5ba, cal = 0xeeece6, tiza = 0xf1efe6, azulMas = 0x1f67a3, azulTigo = 0x2a43a4
const roble = 0x55382d, caoba = 0x4b2620, acero = 0x8e9291
const mamposteria = (h, c = 0x8a7d68) => [h, c, 'mamposteria']
// Cotas comunes de las casas que doblan una esquina.
const caja = [-1234.5, 1089.66], funeraria = [-1214.36, 1096.25], pabellon = [-1221.27, 1083.68]
const petot = [-1308.98, 1064.54], tigo = [-1319.35, 1061.08], junin = [-1182.31, 997.52]

// Pabellón de la esquina noroeste de Camacho: pilastras y alero grises.
const pabellonCam = { zoc: mamposteria(1.0, 0xa89a7c), remate: 'losa', remateColor: acero, nivelar: pabellon, reja: 0x4a2a22 }
const cristalera = (s, b, h = 2.0, y0 = 1.0) => ['reja', s, b, h, caoba, y0, { hojas: b > 1.6 ? 4 : 2, reja: 0x4a2a22, poyo: 0xd8cdb2 }]

export const mierPetot = [
  // Acera sur, Camacho–Washington (b367): la esquina ocre de la Funeraria
  // Santa María, la casa celeste de portada de arco, ferreterías con rótulos
  // pintados y la peluquería Ronny, hasta la casa baja de Washington.
  ...cuadra(mier, cam, wash,
    acera(-1214.36, 1096.25, [
      sur(0, 9, 7.4, 0xd6bb92, { nivelar: funeraria }, 'funerariaMierO'),
      sur(9, 14.2, 4.4, 0xd6bb92, {
        zoc: mamposteria(.55, 0xc9bb9d), remate: 'pretil', remateColor: 0xf0e6cf, reja: 0xf2f0ea,
        vanos: [['reja', 10.0, 1.5, 1.35, roble, 1.3, { poyo: 0xf0e6cf }], ['bloque', 11.35, .42, 1.5, 0, 1.2],
          ['reja', 12.6, .75, 1.5, roble, 1.2, { poyo: 0xf0e6cf }], ['puerta', 13.75, .72, 2.55, 0x3f2a22, .1, { mont: .4 }]],
      }),
      sur(14.2, 27.2, 3.85, 0xc7d9e6, {
        tejado: { tipo: 'chapa', sube: 1.8, vuelo: .5, color: 0x9a6b54, cresta: 0xa9583f, parches: [[.3, .55, .1, .9, 0xb09a8a], [.72, .86, 0, .7, 0x86543f]] },
        moldura: 0xf2f3f0, zoc: [.5, 0xb9b2a4], pinta: [[14.2, 27.2, 3.05, 3.85, 0x8fb0c8]],
        bandas: [[3.05, .1, 0xf2f3f0, .1], [3.62, .14, 0xf2f3f0, .24]], lineas: [[14.2, 27.2, 3.42, 3.56, .2, 0xf2f3f0, true]],
        pilastras: [[14.35, .3, 0xf2f3f0, .1], [27.05, .3, 0xf2f3f0, .1]], bajantes: [[18.4, .3, 3.6, 0x8fb0c8], [24.4, .3, 3.6, 0x8fb0c8]],
        medidores: [[24.0, 1.6], [23.5, 1.6]],
        vanos: [['balconera', 17.25, 1.3, 2.35, 0x2b6a50, .35, { dintel: true, sube: .1 }], ['balconera', 21.9, 1.3, 2.35, 0x2b6a50, .35, { dintel: true, sube: .1 }],
          ['portal', 26.0, 1.7, 2.35, 0x1f6a45, .1, { num: '971' }]],
      }),
      sur(27.2, 34.8, 3.9, 0xefede6, {
        fondo: .45, zoc: [.55, 0xc9a69a], remate: 'pretil', remateColor: 0xd9d5cb,
        vanos: [['chapa', 32.9, 2.4, 2.9, 0x5f4a4c, .1, { hojas: 2 }]], placas: [[32.5, 1.9, .3, .4, 0xe9e7e0, .06], [33.3, 1.7, .26, .36, 0xe9e7e0, .06]],
        manchas: [[29.2, 1.6, 1.6, .7, 0xe0dbd0]],
      }),
      sur(34.8, 43.0, 4.2, 0xe3dcc8, {
        tejado: { tipo: 'chapa', sube: 1.3, vuelo: .55, color: 0x8a6a5c, fascia: [.16, 0x5d4334] }, zoc: [.45, 0xb0a797], moldura: 0xf4f1e6,
        pinta: [[41.3, 43.0, 0, 2.9, 0xa8a59c]], lineas: [[41.3, 43.0, .4, 2.8, .4, 0x8d8a82]],
        placas: [[39.0, 1.62, 1.2, 2.05, 0xf0efe9]], dibujos: [['herramientas', 39.0, 1.35, .95]],
        textos: [['DRH', 39.15, 2.47, .62, .24, 0xc22b32, { d: .036 }], ['BOSCH', 39.25, 2.16, .55, .13, 0xb8262a, { d: .05 }], ['SKIL', 39.3, 1.42, .4, .13, 0xc22b32, { d: .05 }], ['LINCOLN', 39.0, .72, .8, .12, 0x2a4f8a, { d: .036 }]],
        vanos: [['rombos', 37.5, 1.3, 2.5, 0x6a5546, .35, { dintel: true, reja: 0xe3dfd3 }],
          ['puerta', 40.45, 1.3, 2.75, 0x5a4640, .1, { mont: .5, num: '961', dintel: true, sube: .34, marco: 0xd98a5a, ancho: .08 }]],
      }),
      sur(43.0, 48.1, 3.95, 0xe08a45, {
        remate: 'pretil', remateColor: 0xc97a3d, zoc: [.5, 0x2f63a8],
        pinta: [[43.05, 43.3, .5, 3.9, 0x2f63a8], [47.65, 48.05, .5, 3.9, 0x2f63a8], [43.85, 46.75, .1, 2.95, 0x2f6cb4]],
        textos: [['AQUÍ', 46.0, 3.25, .8, .26, tiza], ['ENTEL', 44.7, 3.25, 1.3, .32, tiza]],
        vanos: [['tijera', 44.95, 1.6, 2.75, 0x4c5a68, .1]], medidores: [[47.2, 1.6]],
      }),
      sur(48.1, 49.0, 4.4, cal, { fondo: .5, remate: 'pretil' }),
      sur(49.0, 55.0, 3.1, 0xb58a76, {
        fondo: .35, pinta: [[49.0, 50.0, 0, 3.1, 0xdac6bc, 'ladrillo'], [53.45, 55.0, 0, 3.1, 0xdac6bc, 'ladrillo']],
        pilastras: [[50.08, .26, 0xb3aea2, .1], [53.3, .26, 0xb3aea2, .1]],
        vanos: [['chapa', 51.7, 2.95, 2.95, 0x6d4842, .05, { hojas: 2, puas: 1, aviso: 1, da: .55 }]],
        textos: [['GARAJE', 51.15, 1.45, .5, .11, 0x22242a, { fondo: 0xf4f3ee, d: .06 }]],
      }),
      sur(55.0, 72.0, 4.7, 0xdedacf, {
        remate: 'cornisa', remateColor: 0x8d7d6c, zoc: [.35, 0xb0a898], moldura: 0xefece2,
        pinta: [[57.4, 59.95, .3, 1.55, 0xdcb98e], [57.4, 59.95, 1.55, 2.72, 0xe9e0d0], [57.4, 59.95, 2.72, 3.05, 0xf1efe6], [60.0, 60.2, .4, 2.9, 0xf1efe6], [61.65, 61.95, .4, 2.9, 0xf1efe6],
          [62.0, 64.75, .5, 3.2, 0xe6e6df], [62.0, 64.75, .5, .95, 0x2f5f9e], [69.0, 70.9, 3.12, 3.62, 0xf1efe6], [68.95, 69.27, .5, 3.05, 0xf4f2ea], [70.63, 70.95, .5, 3.05, 0xf4f2ea]],
        dibujos: [['sika', 58.55, 1.08, 1.0], ['soldador', 62.95, 1.95, .8], ['chispas', 64.1, 2.0, .85]],
        textos: [['DISTRIBUIDOR', 58.67, 2.88, 2.35, .28, 0x2b3a52], ['IMPERMEABILIZANTES', 59.32, 2.5, 1.04, .11, 0x9a4a6a], ['ADHESIVOS PARA', 59.32, 2.3, 1.05, .12, 0x9a4a6a], ['CERÁMICA', 59.25, 2.12, .7, .12, 0x9a4a6a], ['SELLANTES', 59.25, 1.9, .8, .12, 0x9a4a6a],
          ['REVESTIMIENTOS', 58.02, 2.5, .98, .11, 0x9a4a6a], ['IMPERMEABLES', 58.05, 2.32, 1.0, .12, 0x9a4a6a], ['ADITIVOS PARA', 58.05, 2.08, 1.05, .12, 0x9a4a6a], ['HORMIGÓN Y MORTERO', 58.02, 1.9, 1.04, .11, 0x9a4a6a],
          ['OERLIKON', 60.1, 1.65, 2.2, .17, 0x3a72b4, { roll: -Math.PI / 2 }], ['COMERCIAL', 60.95, 3.42, 1.55, .3, 0x4a86bd], ['HANSA', 61.8, 1.65, 1.6, .2, 0x3a72b4, { roll: -Math.PI / 2 }],
          ['BOSCH', 63.4, 2.92, 1.7, .34, 0xb8262a], ['OERLIKON', 63.4, .73, 2.1, .28, tiza], ['RONNY', 69.95, 3.37, 1.0, .36, 0x3a72b4], ['ESTÉTICA', 70.68, 3.37, .4, .12, 0x3f8f9a], ['UNISEX', 69.22, 3.37, .4, .12, 0x3f8f9a],
          ['PELUQUERÍA', 69.11, 1.78, 2.2, .19, 0x2b2f36, { roll: -Math.PI / 2 }], ['PELUQUERÍA', 70.79, 1.78, 2.2, .19, 0x2b2f36, { roll: -Math.PI / 2 }]],
        vanos: [['puerta', 56.4, 1.2, 2.7, 0x2d3d55, .1, { num: '941', mont: .5, dintel: true, sube: .34 }], ['cortina', 60.95, 1.4, 2.95, 0x7d7a74, .1],
          ['cortina', 66.0, 1.8, 3.0, 0x6d6862, .1, { marco: 0xf4f2ea }], ['cortina', 69.95, 1.3, 2.95, 0x8a7d86, .1, { dintel: true, sube: .62 }]],
        roturas: [[55.2, 56, .4, 1.4, 5, 0xc4bdad], [64.9, 65.1, .4, 1.5, 4, 0xc4bdad], [71.0, 71.9, .4, 1.6, 6, 0xc4bdad]],
      }),
      sur(72.0, 80.2, 5.0, 0xefeee9, {
        tejado: { tipo: 'teja', sube: .5, vuelo: .14, color: 0xc08a72, fondo: 6 }, zoc: [.4, 0xc0b8a8], garabatos: [[73.6, 74.3, 1.5], [78.3, 79.9, 1.4, 0x3a3f56]],
        tigos: [[78.5, 2.75, .42, { burbujas: null, d: .05 }]],
        vanos: [['puerta', 72.9, .82, 2.15, 0x9a3a34, .1], ['reja', 75.1, 1.4, 1.1, 0x6a4a3c, 1.05, { reja: 0xa83a34, poyo: 0xd8d4c8 }], ['tienda', 77.2, 1.2, 2.2, 0x9a9890, .1, { tile: 'abarrotes' }]],
      }),
      sur(80.2, 85.0, 3.7, 0xb5bac0, {
        tejado: { tipo: 'chapa', sube: .85, vuelo: .35, color: 0xcfd2d0, agua: 'izq' }, zoc: [.35, 0x8f9499], garabatos: [[80.5, 82.8, 1.45, 0x2b2b30]],
        medidores: [[83.05, 1.65]], faroles: [82.9],
        vanos: [['puerta', 84.0, 1.1, 2.3, 0xe9e9e4, .1, { hojas: 2, vidrio: .42, num: '901', marco: 0x8f9499, ancho: .1, cuart: 2 }]],
      }),
    ], { aparcar: [], postes: [14.6, 34.9, 66.9], semaforo: 'fin' }),
  ),

  // Acera sur, Petot–Camacho (b355): esquina salmón de Petot, casas de
  // adobe y teja (Xochimilco), la casa granate de la puerta 1059, la casa
  // blanca del hastial y la Caja de Salud de la Banca Privada.
  ...cuadra(mier, pet, cam,
    acera(-1308.98, 1064.54, [
      sur(0, 15.0, 5.75, 0xcf8e78, { nivelar: petot }, 'esquinaPetotMierO'),
      sur(15.0, 17.5, 3.2, 0xd9d3c6, {
        tejado: { tipo: 'chapa', sube: .6, vuelo: .25, color: 0x8a5a45, fondo: 3, parches: [[0, .45, 0, .8, 0xa9a49a]] },
        vanos: [['porton', 16.2, 2.1, 2.4, 0x8f8d80, .05, { cuart: 2 }]], manchas: [[17.3, 1.2, .3, 1.2, 0xb7a58e]],
      }),
      sur(17.5, 36.4, 3.3, 0xe4dfd4, {
        tejado: { tipo: 'teja', sube: 2.7, vuelo: .5, color: 0xdcc4b0 }, zoc: [.75, 0xc9ab9c], moldura: 0xf4f1e8,
        pinta: [[33.0, 36.4, .75, 2.4, 0xeeeae1]], manchas: [[21.4, 1.3, .7, .5, 0xcfc5b4], [30.8, .95, 1.6, .5, 0xd0c4b2], [35.2, 1.6, .9, 1.1, 0xf6f4ee]],
        roturas: [[17.6, 36.2, .78, 1.05, 14, 0xb29c86], [17.6, 36.2, 1.1, 3.2, 26, 0xd9d2c5]], medidores: [[26.95, 1.7]],
        textos: [['XOCHIMILCO', 25.6, 3.02, 2.1, .2, 0x3a4a3c]],
        vanos: [['puerta', 19.1, 1.0, 2.05, 0x6e3238, .1, { hojas: 2, pano: 1, dintel: true, sube: .12 }], ['reja', 22.8, .85, 1.35, 0x6a3a34, .95, { dintel: true, sube: .1 }],
          ['ventana', 24.75, .55, .75, 0x6a4a3c, .75], ['puerta', 26.0, 1.05, 2.5, 0x77756c, .1, { hojas: 2, num: '1083', yn: -.14 }],
          ['reja', 29.1, .85, 1.6, 0x6a3a34, .8, { dintel: true, sube: .1 }], ['reja', 33.95, .9, 1.65, 0x6a3a34, .95, { dintel: true, sube: .1 }]],
        placas: [[20.2, 1.75, .42, .6, 0xe9e4cf]],
      }),
      sur(36.4, 38.6, 3.1, 0xe9e7df, {
        tejado: { tipo: 'onda', sube: 1.0, vuelo: .35, color: 0xb0645a, fondo: 4 }, zoc: [.4, 0xb9ae9c], vanos: [['chapa', 37.4, 1.5, 2.2, 0x7a3a40, .1, { hojas: 2, num: '1075', yn: .2 }]],
      }),
      sur(38.6, 53.3, 3.75, 0x6b3348, {
        tejado: { tipo: 'onda', sube: 1.9, vuelo: .55, color: 0xe4dcc0, fascia: [.2, 0xe9e2cb] }, zoc: [.95, 0xb0a082, 'sillar'],
        pinta: [[45.6, 46.1, .95, 3.4, 0xdedad2]], bandas: [[3.38, .07, 0xe9e6de, .1]],
        placas: [[49.35, 1.75, .32, .46, 0xe9e7e0]],
        vanos: [['espiga', 51.0, 3.0, 2.55, 0x86493f, .1, { piedra: 1, hojas: 2 }], ['puerta', 47.55, 1.35, 2.45, 0x84472a, .1, { piedra: 1, hojas: 2, num: '1059', arco: .52, yn: .34, cuart: 4 }],
          ['puerta', 44.5, 1.05, 2.8, 0x84472a, .1, { piedra: 1, mont: .6 }], ['puerta', 39.75, 1.05, 2.8, 0x84472a, .1, { piedra: 1, mont: .6 }]],
      }),
      sur(53.3, 66.2, 6.85, 0xf0efeb, { customRoof: true, fondo: 7.2 }, 'casaHastialMierO'),
      sur(66.2, 68.6, 3.8, 0xa9a69e, {
        fondo: 4, tejado: { tipo: 'teja', sube: .55, vuelo: .55, color: 0xb0664c, fondo: 3 }, zoc: [.4, 0x8d8a82],
        vanos: [['tablas', 67.35, 1.1, 2.1, 0x8b6a48, .1]], medidores: [[68.3, 1.75, .3, .4, 0x33353a], [68.3, 1.25, .3, .4, 0x33353a]], faroles: [67.35],
      }),
      sur(68.6, 89.19, 8.2, 0xf3f1ea, { ...propio, nivelar: caja }, 'cajaBancaMierO'),
    ], { aparcar: [], postes: [] }),
  ),

  // Acera norte, Av. Cívica–Camacho (b341): trasera de una planta de los
  // lotes de la calle Junín, revoque crema sobre mampostería, con la pintura
  // mural de la campaña de 2015 y de Tigo. Cierra en Camacho el pabellón de
  // pilastras grises.
  ...cuadra(mier, civ, cam,
    acera(-1221.27, 1083.68, [
      norte(0, 9.9, 3.75, 0xe3dfd6, propio, 'portonCivicaMierO'),
      norte(9.9, 15.9, 3.9, 0xd9cdb6, {
        fondo: .4, remate: 'pretil', remateColor: 0xc9bca4, zoc: mamposteria(.45),
        pinta: [[9.95, 15.9, .15, 2.25, 0x2b6ca4], [9.95, 15.9, 2.25, 3.0, 0xd9d2c2], [11.0, 13.4, 2.2, 2.32, 0xd98a8a]],
        textos: [['MAS-IPSP VIVIANA', 13.4, 2.68, 3.9, .34, 0x5a93bd], ['ALCALDESA', 13.0, .78, 4.7, .62, tiza]],
        roturas: [[10, 15.8, .2, 2.2, 46, 0xd9a583], [10, 15.8, .2, 1.2, 14, 0xcbbca4]],
      }),
      norte(15.9, 25.4, 4.9, 0xddd1b8, {
        fondo: 6, remate: 'pretil', remateColor: 0xb7ab95, zoc: mamposteria(.35),
        pinta: [[16.15, 25.3, .2, 3.15, azulMas], [15.9, 16.15, .2, 3.2, 0x1f1f22]],
        manchas: [[22.3, 4.15, 3.7, .8, 0x9d958a], [17.2, 3.95, .3, .7, 0xb1a690], [18.0, 3.7, .24, .5, 0xb1a690]],
        vanos: [['reja', 22.25, 3.2, .65, 0x4a4540, 3.38, { hojas: 6 }]],
        textos: [['VICTOR HUGO VASQUEZ', 20.1, 2.45, 7.0, .82, tiza], ['GOBERNADOR', 20.1, 1.15, 7.0, 1.25, tiza], ['2015', 24.45, 1.95, 1.3, .56, tiza], ['2020', 24.45, 1.22, 1.3, .56, tiza]],
        roturas: [[16.3, 25.2, .22, .6, 12, 0xbfae93], [16.3, 25.2, .6, 3, 6, 0x5f93b8]],
      }),
      norte(25.4, 27.2, 5.6, 0xd8ccb4, {
        fondo: 6, remate: 'pretil', remateColor: 0xb7ab95, zoc: mamposteria(1.15), pinta: [[25.4, 26.95, 1.2, 3.55, azulMas], [26.95, 27.2, 1.2, 3.35, 0x1f1f22]],
        dibujos: [['estallido', 26.15, 2.85, 1.05]], textos: [['LPC 2', 26.1, 1.95, 1.0, .4, tiza]], garabatos: [[25.6, 26.9, .8]],
      }),
      norte(27.2, 40.3, 6.5, 0xe0d3ba, {
        zoc: [.3, 0xa99c86], pinta: [[27.2, 40.3, .3, 3.45, azulTigo], [27.3, 38.9, 5.32, 6.32, 0xdac6bc, 'ladrillo']], remate: 'pretil', remateColor: 0xb3a791,
        bandas: [[5.2, .16, 0xcabda4, .22], [3.5, .07, 0xc9bca4, .05]], manchas: [[29.2, 5.8, 2.6, .8, 0xd3c6ae], [34.9, 6.05, 1.8, .4, 0xd3c6ae]],
        vanos: [['reja', 29.55, 1.9, 1.3, 0x4c3f34, 3.55], ['reja', 32.35, 1.9, 1.3, 0x4c3f34, 3.55], ['reja', 34.8, 1.4, 1.3, 0x4c3f34, 3.55], ['reja', 38.2, 1.95, 1.3, 0x4c3f34, 3.55]],
        tigos: [[32.6, 2.15, 1.0], [37.75, 1.95, 1.55, { aro: false, burbujas: null }]], roturas: [[29, 40, .9, 1.9, 34, 0xc9a681]],
      }),
      norte(40.3, 52.2, 4.45, azulTigo, {
        fondo: .45, remate: 'pretil', remateColor: 0xbcae96, zoc: [.2, 0x8f8778], pinta: [[40.3, 52.2, 4.15, 4.45, 0xcbbea6]],
        tigos: [[44.55, 2.95, .88], [48.4, 2.45, 1.4, { aro: false, burbujas: null }]], placas: [[46.9, 3.35, .5, .22, 0xd9a83a]],
        textos: [['TIERRA SANTA', 50.35, 1.45, 1.8, .22, 0xc3cbe6], ['V J', 50.35, 1.0, .7, .3, 0xc3cbe6]], roturas: [[42.8, 52, .25, 1.0, 16, 0xb7a58b], [41, 43, .4, 2, 6, 0x6f93c4]],
      }),
      norte(52.2, 55.5, 4.6, 0xd6bfa9, {
        fondo: 5, remate: 'losa', remateColor: 0xc2b49c, zoc: [.5, 0xb09f8a], placas: [[53.95, 2.6, .92, .6, 0x2e7d4f], [53.95, 2.6, .78, .46, 0x3d8f5e]],
        textos: [['E.M.A.O.', 53.95, 2.72, .7, .13, tiza, { d: .05 }], ['PROHIBIDO', 53.95, 1.85, 1.6, .2, 0x8a7468], ['PUESTOS DE VENTA', 53.95, 1.55, 2.2, .18, 0x8a7468]],
        roturas: [[52.4, 55.4, .3, 1.6, 9, 0xbda58e]],
      }),
      norte(55.5, 70.0, 3.5, 0xd9ccb4, {
        tejado: { tipo: 'chapa', sube: 1.1, vuelo: .35, color: 0xb9bcba, fascia: [.18, 0x9a9c98] }, zoc: [.55, 0xa99c88],
        garabatos: [[56.6, 58.6, 1.1, 0x26262a], [57.9, 59.6, .8, 0x2f7da8], [60.2, 61.8, 1.4, 0x26262a], [62.0, 63.8, 1.75, 0x26262a], [62.4, 63.9, 1.0, 0x2f6fa0], [66.2, 67.6, 1.1, 0x2f6fa0]],
        vanos: [['puerta', 64.85, 1.45, 2.5, 0x4a2a24, .1, { hojas: 2, cuart: 4 }], ['reja', 68.7, 1.95, 1.5, 0x4a382e, 1.15, { hojas: 4, poyo: 0xcabda4 }]],
        roturas: [[55.6, 64, .5, 1.6, 16, 0xbfae92]], manchas: [[67.2, 1.6, .5, 2.4, 0xc4b59b]],
      }),
      norte(70.0, 80.3, 3.9, 0xd9ccb4, {
        tejado: { tipo: 'chapa', sube: 1.0, vuelo: .35, color: 0xb9bcba, fascia: [.18, 0x9a9c98] }, zoc: mamposteria(.95),
        garabatos: [[71.0, 72.4, 1.2, 0x3a3a3a], [73.2, 75.4, 1.7, 0x3f9b83], [74.8, 77.2, 1.15, 0x3f9b83]], placas: [[74.75, 3.2, .34, .42, 0xe6e2dc]],
        vanos: [['reja', 71.95, 1.95, 1.6, 0x46352c, 1.45, { hojas: 4, poyo: 0xcabda4 }], ['reja', 76.7, 2.55, 1.6, 0x46352c, 1.45, { hojas: 4, poyo: 0xcabda4 }],
          ['reja', 79.0, .5, .72, 0x46352c, 2.4], ['reja', 79.8, .5, .72, 0x46352c, 2.4]],
        tanques: [[78.3, -1.5, 5.05, .36, .85]],
      }),
      norte(80.3, 92.6, 4.3, 0xe2d6bc, {
        tejado: { tipo: 'chapa', sube: 1.0, vuelo: .35, color: 0xb9bcba, fascia: [.2, 0x9a9c98] }, zoc: mamposteria(.85, 0x94866e),
        pinta: [[80.65, 81.2, 1.9, 4.0, azulMas], [81.75, 82.35, .82, 2.65, azulMas], [82.35, 82.55, .82, 2.65, 0x1f1f22], [82.55, 82.75, .82, 2.65, tiza], [82.75, 91.5, .82, 2.65, azulMas], [91.5, 91.7, .82, 2.65, tiza], [91.7, 91.9, .82, 2.65, 0x1f1f22], [91.9, 92.6, .82, 2.65, azulMas]],
        textos: [['MAS', 80.92, 3.2, .5, .26, tiza], ['MAS', 82.05, 2.15, .5, .24, tiza], ['IPSP', 82.05, 1.4, .5, .18, tiza], ['VICTOR HUGO V.', 85.1, 2.32, 4.5, .5, tiza], ['GOBERNADOR', 85.75, 1.44, 5.8, 1.0, tiza],
          ['M', 88.95, 2.3, .46, .42, tiza], ['A', 89.4, 1.8, .46, .42, tiza], ['S', 89.95, 1.3, .46, .42, tiza], ['A', 90.6, 2.05, .46, .5, tiza], ['S', 91.1, 1.45, .46, .5, tiza], ['PIPO', 87.6, 3.1, 2.3, .7, 0x6fb0d6], ['LPC', 92.25, 1.8, 1.2, .34, tiza, { roll: -Math.PI / 2 }]],
        vanos: [['reja', 85.3, 1.35, .75, 0x46352c, 2.75], ['reja', 90.95, 1.3, .75, 0x46352c, 3.0]], bajantes: [[81.6, .8, 3.9, acero]], garabatos: [[81.8, 82.7, 2.85, 0x3a3a3a]],
        roturas: [[82.8, 91.4, .85, 1.1, 10, 0xb9ab8e]],
      }),
      norte(92.6, 106.5, 4.6, 0xe2d6bc, {
        tejado: { tipo: 'chapa', sube: .8, vuelo: .35, color: 0xb9bcba, fascia: [.2, 0x9a9c98] }, zoc: mamposteria(1.15, 0x94866e),
        pinta: [[92.7, 98.2, 1.2, 2.65, azulMas]], bajantes: [[98.8, 1.1, 4.2, acero], [92.62, .6, 4.2, acero]],
        roturas: [[92.8, 98, 1.25, 1.75, 34, 0xcbb9a0], [93, 106, .2, 1.05, 7, 0x9a7a5c]], garabatos: [[100, 102.3, 1.65, 0x2b2b2e], [103, 105, 1.75, 0x4a4a4c]],
        vanos: [['reja', 96.25, 1.45, .78, 0x5e4f7a, 3.1], ['reja', 101.0, 1.0, .8, 0x4a4038, 3.2], ['reja', 102.6, 1.25, .8, 0x4a4038, 3.45]],
      }),
      norte(106.5, 108.2, 4.1, 0xe2d6bc, { fondo: 4, remate: 'pretil', remateColor: 0xcabd9f, zoc: mamposteria(1.4, 0x94866e), garabatos: [[106.7, 108.1, 1.6, 0x4a4a4c]] }),
      norte(108.2, 115.9, 3.1, 0xe4d8be, {
        fondo: .4, remate: 'pretil', remateColor: 0xd2c6a9, zoc: mamposteria(1.65, 0x94866e),
        garabatos: [[108.4, 110.2, 1.85, 0x2f7d6a], [110.2, 111.6, 1.25, 0x3a3a3a], [112, 114.1, 1.3, 0x2b2b2e], [113.9, 115.7, 1.75, 0x2f8a96], [114.2, 115.6, .9, 0x2f8a96]],
      }),
      norte(115.9, 123.0, 3.2, 0xe4d8be, {
        fondo: .4, remate: 'pretil', remateColor: 0xd2c6a9, zoc: mamposteria(.5, 0x94866e),
        pinta: [[115.9, 116.2, .5, 3.1, 0x1f1f22], [116.2, 116.5, .5, 3.1, tiza], [116.5, 122.35, .5, 3.1, 0x1f6fae], [122.35, 122.6, .5, 3.1, tiza], [122.6, 122.85, .5, 3.1, 0x1f1f22]],
        textos: [['SUBE', 118.4, 2.5, 1.4, .34, 0x8fb7d3], ['DORIS ROCABADO', 119.2, 1.6, 4.9, .48, tiza], ['ASAMBLEÍSTA', 119.3, .95, 3.7, .42, tiza], ['LPC', 116.05, 1.5, 1.1, .2, tiza, { roll: -Math.PI / 2 }]],
        garabatos: [[121.4, 122.4, 1.55, tiza]], roturas: [[116.6, 122.2, .55, 1.3, 14, 0x6fa3c9]],
      }),
      norte(123.0, 126.5, 3.4, 0xe4d8be, { fondo: .4, remate: 'pretil', remateColor: 0xd2c6a9, zoc: mamposteria(.85, 0xa89a7c), garabatos: [[123.1, 124.2, 1.5, 0x5b8fa8], [124.2, 126.3, 1.4, 0x7c9fae]], textos: [['MAS', 125.3, 2.55, .5, .3, 0xa8423a]] }),
      norte(126.5, 137.92, 4.05, 0xe7dcc4, {
        ...pabellonCam, nivelar: pabellon,
        tejado: { tipo: 'chapa', sube: 1.15, vuelo: .5, color: 0xa9988c, fascia: [.22, acero], agua: 'der' },
        pilastras: [[127.2, .2, acero, .1], [130.15, .2, acero, .1], [132.95, .2, acero, .1], [135.25, .2, acero, .1], [137.8, .2, acero, .1]],
        chimeneas: [[130.7, 2.0, 0xc9a783]], bajantes: [[126.9, .3, 3.7, acero], [135.05, .3, 3.7, acero]],
        vanos: [cristalera(128.75, 2.3, 2.05, .95), ['puerta', 131.95, 1.25, 2.55, caoba, .1, { cuart: 4 }], cristalera(134.1, 1.35, 2.05, .95), cristalera(136.6, 2.0, 2.05, .95)],
        medidores: [[132.75, 1.15, .28, .34]], garabatos: [[126.55, 127.1, 1.1, 0x2a78ac]],
      }),
    ], { aparcar: [55.5, 62, 76, 101, 109, 127.5], postes: [9.8, 45.6, 52.4, 76.2, 99.7, 106.7, 124.5] }),
  ),

  // Acera sur, Linares–Petot (b353): vallas de YPFB y del BCP en la esquina
  // de Linares, casas bajas de calamina (Radio Móvil El Faro), CENEC con su
  // faldón de chapa y la casa azul de Tigo en Petot.
  ...cuadra(mier, lin, pet,
    acera(-1371.67, 1042.93, [
      sur(0, 8.4, 3.0, 0xeeeae0, {
        fondo: 4, remate: 'pretil', valla: ['ypfb', 2.6, 8.35, 3.05, 5.6],
        pinta: [[6.0, 8.3, .1, 2.6, 0xe7c23c]], zocs: [[3.4, 6.0, .55, 0xc9c1b2], [6.0, 8.3, .7, 0x3565ad, 'baldosa']],
        pilastras: [[.25, .4, 0xf4f2ea, .16], [3.3, .3, 0xf4f2ea, .16]], faldones: [[6.0, 8.3, 2.25, 2.62, 0xf2f1ea, .62]],
        textos: [['PIL', 7.15, 2.43, .8, .26, 0x1f4f9a, { d: .63 }]],
        vanos: [['rombos', 1.8, 2.5, 2.2, 0x4d8a5e, .3, { reja: 0x3f8a55 }], ['reja', 4.35, .9, 1.1, 0x6a5a4a, 1.1], ['puerta', 5.45, .85, 2.1, 0x3d2f2a, .1], ['tienda', 7.2, 1.5, 1.55, 0x3565ad, .75, { tile: 'abarrotes' }]],
      }, 'vallaMierO'),
      sur(8.4, 17.4, 2.9, 0xb58a76, {
        fondo: .5, valla: ['bcp', 8.5, 17.25, 3.0, 6.0], pinta: [[8.4, 17.4, 0, 2.9, 0xdac6bc, 'ladrillo']], bandas: [[2.8, .2, 0xb9b2a6, .1]],
        pilastras: [[8.6, .28, 0xb3ada1, .08], [11.0, .28, 0xb3ada1, .08], [12.7, .28, 0xb3ada1, .08], [14.2, .28, 0xb3ada1, .08], [17.2, .28, 0xb3ada1, .08]],
        vanos: [['cortina', 9.8, 1.9, 2.3, 0xa7a59e, .1], ['tablas', 13.45, .85, 2.05, 0xb08a50, .1]],
      }, 'vallaMierO'),
      sur(17.4, 27.0, 3.0, 0xe0cf9c, {
        tejado: { tipo: 'chapa', sube: 1.9, vuelo: .45, color: 0xb04e4c, parches: [[.1, .22, 0, .9, 0x9a4240], [.6, .7, .2, 1, 0xbd6a5e]] }, zoc: [.55, 0x7c3436],
        medidores: [[23.1, 1.6]], manchas: [[21.3, 1.4, 1.2, .5, 0xd1be8c]],
        vanos: [['reja', 19.5, 1.0, 1.1, 0x8a6a50, 1.15, { reja: 0xf2f0e8 }], ['puerta', 24.0, .72, 2.1, 0x7c3436, .1], ['cortina', 25.75, 1.9, 2.35, 0x8a3438, .1, { marco: 0xefe6cc, ancho: .12 }]],
      }),
      sur(27.0, 37.0, 3.0, 0xe4d6ae, {
        tejado: { tipo: 'chapa', sube: 1.6, vuelo: .45, color: 0x9a7a6a, parches: [[.05, .2, 0, 1, 0xb9b4aa], [.45, .55, 0, .8, 0x7f4a38], [.7, .9, .3, 1, 0xb9b4aa]] },
        zocs: [[27.0, 32.3, .55, 0x7c3436], [32.3, 37.0, .7, 0x7c3436, 'baldosa']],
        placas: [[31.1, 1.9, 2.1, 1.95, 0x8a4038], [31.1, 1.9, 1.98, 1.83, 0xe9e2cc, .034]],
        textos: [['RADIO MÓVIL', 31.1, 2.5, 1.7, .26, 0x33456f, { d: .038 }], ['EL FARO', 31.1, 2.14, 1.0, .2, 0x33456f, { d: .038 }], ['61', 30.27, 2.7, .2, .12, 0x33456f, { d: .038 }]],
        vanos: [['tienda', 29.2, 1.0, 2.4, 0x6a3a34, .1, { tile: 'cristal' }], ['puerta', 33.25, .95, 2.75, 0x5e3236, .1, { mont: .5 }], ['espiga', 35.4, 2.2, 2.6, 0xb58552, .1, { hojas: 2 }]],
      }),
      sur(37.0, 50.4, 3.55, 0xf0efea, {
        tejado: { tipo: 'chapa', sube: 2.7, vuelo: .1, color: 0xa87a70, fondo: 7 }, zoc: [.9, 0x7f93a3, 'baldosa'], pinta: [[37.0, 50.4, .9, 2.0, 0xc4c3bd]],
        lineas: [[37.0, 50.4, 2.1, 3.5, .16, 0xd3d2cc]], faldones: [[37.0, 50.4, 3.5, 4.28, 0x7d9896, .6]], bandera: 42.3,
        textos: [['C', 46.6], ['E', 45.7], ['N', 44.8], ['E', 43.9], ['C', 43.0]].flatMap(([t, s]) => [[t, s - .035, 3.84, .46, .48, 0xf4f2ea, { d: .6 }], [t, s, 3.87, .46, .48, 0xc8322c, { d: .612 }]]),
        vanos: [['reja', 48.6, .85, 1.25, 0x7a7a74, 2.0, { reja: 0xf4f2ea }], ['cortina', 45.85, 1.7, 2.75, 0xe6e4dc, .1], ['puerta', 43.4, .85, 1.95, 0xd9d6cc, .1], ['puerta', 39.4, 1.0, 2.45, 0xdedcd4, .1, { mont: .45 }]],
      }),
      sur(50.4, 55.38, 7.75, 0x2a479f, {
        nivelar: tigo, fondo: 6.5, remate: 'pretil', remateColor: 0xf0efe8, zoc: [.86, 0x3a5fb4, 'baldosa'], bajantes: [[52.95, .4, 7.4, 0x24388a]],
        tigos: [[54.1, 2.6, .92, { burbujas: 'alto' }]],
        vanos: [['puerta', 51.95, .9, 2.3, 0x8a5a38, .15], ['ventana', 51.7, 1.3, 1.1, 0xa8342c, 3.7, { poyo: 0xf0efe8 }]],
      }),
    ], { aparcar: [], postes: [17.4] }),
  ),

  ...cuadra(civ, 'JUNÍN', mier,
    // Vértice de la Cívica: el muro encalado de civicaEast.js sigue hasta el
    // portón de Mier sin edificio detrás. El resto de la acera no se toca.
    acera(-1351.77, 1039.04, [
      norte(0, 23.96, 3.6, 0xe9e7e1, { fondo: .4, retiro: .3, sinPlaca: true, remate: 'pretil', remateColor: 0xc9c4b8, zoc: [.4, 0xb9b0a0], garabatos: [[19.5, 23, 1.3, 0x3a3a3c]] }),
    ], { sinEje: true, aparcar: [], postes: [], arboles: [], retorno: 'inicio', conservar: 6 }),
  ),

  ...cuadra(cam, 'JUNÍN', mier,
    // Camacho, acera oeste entre Junín y Mier. Solo se ve de costado desde
    // los dos cruces: casa del rótulo de abogados, galería acristalada,
    // edificio de antepechos azules, muro de piedra, casa de calamina roja,
    // cuerpo alto crema y el pabellón, que dobla la esquina de Mier.
    acera(-1192.34, 994.08, [
      sur(0, 14, 6.6, 0xd8c79c, {
        tejado: { tipo: 'chapa', sube: 1.0, vuelo: .5, color: 0x9a948c, fascia: [.16, 0xe9e4d6] }, bandas: [[3.05, .1, 0x4a3a34, .08]], bajantes: [[5.0, .3, 6.4, 0x4a3a34], [13.8, .3, 6.4, 0x4a3a34]],
        pinta: [[0, 14, .1, 3.0, 0xe9e2cf], [0, 4.3, .1, 1.05, 0x4a9cc4], [3.6, 4.3, 1.05, 1.9, 0x4a9cc4]], balcon: [.6, 4.6, 3.15],
        vanos: [['ventana', 2.6, 2.1, 1.6, 0x4a3a34, 4.1, { hojas: 4 }], ['ventana', 7.2, 2.2, 1.6, 0x4a3a34, 4.1, { hojas: 4 }], ['ventana', 10.4, 1.7, 1.5, 0x4a3a34, 4.1, { hojas: 3 }], ['ventana', 12.8, .8, 1.4, 0x4a3a34, 4.1],
          ['reja', 2.6, 1.6, 1.4, roble, 1.1], ['puerta', 5.9, 1.1, 2.3, roble, .1], ['cortina', 8.4, 2.0, 2.4, 0x6a5a50, .1], ['puerta', 11.2, 1.0, 2.3, roble, .1], ['reja', 13.0, .8, 1.3, roble, 1.1]],
        placas: [[9.8, 2.2, .5, 1.5, 0x26262a, .06], [1.2, 2.2, 1.2, .85, 0x2f6fb4, .036]], zocs: [[4.4, 9.4, 1.0, 0xb9a98a, 'sillar']],
        textos: [['ABOGADO', 9.8, 2.2, 1.3, .3, 0xe0b93f, { d: .07, roll: -Math.PI / 2 }], ['AQUÍ', 1.4, 2.82, .6, .2, 0x2f6fb4], ['ENTEL', 1.2, 2.2, 1.0, .32, tiza, { d: .04 }]],
      }),
      sur(14, 21, 6.7, 0xf1efe9, {
        pinta: [[14, 21, 3.1, 3.3, 0xa03a34], [14, 14.2, 3.1, 6.7, 0xa03a34]], remate: 'losa', remateColor: 0xa03a34, zoc: [.6, 0xb9b2a4],
        vanos: [['ventana', 17.5, 6.0, 1.9, 0xe9e7e0, 4.3, { hojas: 9 }], ['puerta', 15.8, 1.2, 2.3, 0x8a3a34, .1], ['puerta', 19.0, 2.2, 2.4, 0x6a3a34, .1, { hojas: 4 }]],
      }),
      sur(21, 33, 12.6, 0xe6e0d2, {
        roof: 'flat', remate: 'pretil', zoc: [.6, 0xa59a86], faldones: [3.3, 6.4, 9.5].map((y) => [21.5, 32.5, y, y + 1.0, 0x55808f, .7]),
        vanos: [23.7, 27, 30.3].flatMap((s) => [['ventana', s, 2.4, 1.6, 0x4a4a48, 4.4], ['ventana', s, 2.4, 1.6, 0x4a4a48, 7.5], ['ventana', s, 2.4, 1.6, 0x4a4a48, 10.6], ['cortina', s, 2.5, 2.5, 0x8d8a82, .1]]),
      }),
      sur(33, 51, 2.9, 0xcfc4ae, { fondo: .4, zoc: mamposteria(2.3, 0x94866e), remate: 'pretil', remateColor: 0xb9ae98, vanos: [['chapa', 47.6, 2.6, 2.5, 0x5f5a54, .05, { hojas: 2 }]] }),
      sur(51, 74, 3.6, 0xe9e1cc, {
        tejado: { tipo: 'chapa', sube: 2.3, vuelo: .5, color: 0xa8615a, parches: [[.3, .36, .2, .7, 0xd8cbb0], [.6, .66, .2, .7, 0xd8cbb0]] }, zoc: mamposteria(.95, 0x94866e),
        vanos: [54, 58.5, 63, 71].map((s) => ['reja', s, 1.4, 1.6, roble, 1.2, { poyo: 0xd8cdb2 }]).concat([['puerta', 67, 1.3, 2.5, caoba, .1, { hojas: 2 }]]),
      }),
      sur(74, 79, 6.3, 0xe6dac0, { fondo: 6, zoc: [.8, 0xb7a98b, 'mamposteria'], bandas: [[5.35, .14, 0x8d8a84, .1]], remate: 'pretil', remateColor: 0xb3a78f, bandera: 75.5, vanos: [['reja', 76.5, 1.2, 1.3, roble, 1.6], ['ventana', 76.5, 1.0, 1.1, roble, 3.7]] }),
      sur(79, 83, 2.9, 0xe6dac0, { fondo: 3, remate: 'pretil', remateColor: 0xb3a78f, zoc: mamposteria(.9, 0xa89a7c), vanos: [['tablas', 81.8, 1.1, 2.1, 0x5a4438, .1]], garabatos: [[79.3, 81, 1.6, 0x2f86a6]] }),
      sur(83, 94.15, 4.05, 0xe7dcc4, {
        ...pabellonCam,
        tejado: { tipo: 'chapa', sube: 1.15, vuelo: .5, color: 0xa9988c, fascia: [.22, acero], agua: 'izq' },
        pilastras: [83.2, 84.9, 86.2, 87.9, 89.2, 91.4, 93.9].map((s) => [s, .2, acero, .1]), bajantes: [[93.6, .3, 3.7, acero]], chimeneas: [[86.8, .9, 0xc9a783]],
        vanos: [cristalera(84.05, 1.2), cristalera(87.05, 1.2), cristalera(90.3, 1.6)],
        garabatos: [[84, 88.5, 1.05, 0x2f86a6], [89.3, 91, .95, 0x2b2b2e]], placas: [[92.6, 2.45, .5, .24, 0xe0a63a]],
      }),
    ], { aparcar: [24, 38, 45, 57], postes: [15, 50, 82], arboles: [] }),
    // Acera este del mismo tramo, también de costado: edificio del Registro
    // Civil en Junín, tapia y portón, casa angosta de cemento, casas de teja,
    // la casa mostaza de dos plantas y la casa roja de la esquina de Mier.
    acera(-1211.16, 1086.87, [
      norte(0, 14, 6.9, 0xe6e0cf, {
        nivelar: junin, roof: 'flat', pinta: [[0, 14, 5.5, 6.9, 0xdac6bc, 'ladrillo'], [0, 14, 4.95, 5.5, 0xa5a199]], bandas: [[5.2, .5, 0xa5a199, .55], [3.55, .09, 0x8a5a54, .05], [2.35, .07, 0x8a5a54, .05]], zoc: [.4, 0xb3a994],
        vanos: [['ventana', 3.0, 2.6, .95, 0x4a3a30, 3.65, { hojas: 6 }], ['ventana', 8.2, 1.4, .95, 0x4a3a30, 3.65], ['ventana', 11.8, 1.6, .95, 0x4a3a30, 3.65, { hojas: 4 }], ['cortina', 3.0, 2.8, 2.5, 0xd9d7d0, .1], ['puerta', 8.2, 1.1, 2.3, 0x4a3a30, .1], ['cortina', 11.6, 2.4, 2.4, 0xd9d7d0, .1]],
        placas: [[6.0, 3.9, .62, 2.6, 0x2f5fa8, .06]], textos: [['REGISTRO CIVIL', 6.0, 3.9, 2.4, .36, tiza, { d: .07, roll: -Math.PI / 2 }]],
      }),
      norte(14, 22, 3.7, 0xd9d0bd, { fondo: .4, remate: 'pretil', remateColor: 0xb9b0a0, zoc: [.4, 0xb0a692], manchas: [[17, 2.2, 2.4, .8, 0xcdc3af]] }),
      norte(22, 25.4, 2.9, 0xe6e1d4, { fondo: .4, remate: 'pretil', vanos: [['chapa', 23.7, 2.5, 2.4, 0xa87468, .05, { hojas: 2 }]] }),
      norte(25.4, 31.5, 8.4, 0xa9a398, {
        tejado: { tipo: 'chapa', sube: .6, vuelo: .35, color: 0x9a948c, fondo: 8 }, pinta: [[25.4, 31.5, 0, 4.9, 0xe3ded2]], zoc: [.5, 0xa59c8c], bajantes: [[25.6, .3, 8.1, 0xd9d4c8]],
        vanos: [['ventana', 28.4, 1.5, 1.35, 0x3f3a36, 6.2], ['ventana', 28.4, 1.6, 1.35, 0x3f3a36, 3.4], ['puerta', 27.0, 1.0, 2.3, 0x5a4438, .1], ['cortina', 29.7, 2.0, 2.4, 0x8d8a82, .1]],
      }),
      norte(31.5, 55, 3.8, 0xd2b384, {
        tejado: { tipo: 'teja', sube: 2.0, vuelo: .55, color: 0xcc9a86 }, zoc: [.7, 0x9a6a5a], moldura: 0xe6d3a8, bajantes: [[36.8, .3, 3.6, 0x6a4a3e], [48.0, .3, 3.6, 0x6a4a3e]],
        pinta: [[43.3, 55, .7, 3.8, 0xd9cdb6]], pilastras: [[31.7, .3, 0xe6d3a8, .1], [43.3, .3, 0xe6d3a8, .1], [54.8, .3, 0xe6d3a8, .1]], bandas: [[3.45, .14, 0xe6d3a8, .14]],
        vanos: [['puerta', 33.6, 1.2, 2.6, roble, .1, { mont: .5, dintel: true, sube: .1 }], ['balconera', 36.0, 1.1, 2.2, roble, .45, { dintel: true, sube: .1 }], ['puerta', 38.8, 1.2, 2.6, roble, .1, { mont: .5, dintel: true, sube: .1 }], ['balconera', 41.4, 1.1, 2.2, roble, .45, { dintel: true, sube: .1 }],
          ['reja', 45.4, 1.1, 1.5, roble, 1.1], ['puerta', 47.0, 1.1, 2.3, 0x5a3a30, .1], ['cortina', 50.0, 2.2, 2.4, 0x7d7a74, .1], ['reja', 53.2, 1.1, 1.5, roble, 1.1]],
      }),
      norte(55, 62, 6.6, 0xd6d1c5, { remate: 'pretil', remateColor: 0xb3aea2, zoc: [.5, 0xa59c8c], vanos: [['ventana', 58.5, 1.1, 1.7, 0x3f3a36, 4.2], ['puerta', 57.0, 1.1, 2.3, 0x5a4438, .1], ['cortina', 59.9, 2.2, 2.4, 0x8d8a82, .1]] }),
      norte(62, 83, 5.7, 0xc79c5c, {
        tejado: { tipo: 'chapa', sube: 1.1, vuelo: .4, color: 0xb9bcba, fascia: [.16, 0xe4d9bd] }, zoc: [.6, 0x9a5a4a], bajantes: [[62.4, .3, 5.4, 0xe4d9bd], [71.0, .3, 5.4, 0xe4d9bd], [82.7, .3, 5.4, 0xe4d9bd]],
        vanos: [64.4, 67.9, 72.6, 76.2, 80.2].flatMap((s, i) => [['ventana', s, .9, 1.15, 0x4a3028, 3.85, { marco: 0xf1ecde, ancho: .1, poyo: 0xf1ecde }],
          i % 2 ? ['puerta', s, 1.05, 2.35, 0x6a3a30, .1, { marco: 0xf1ecde, ancho: .2 }] : ['reja', s, .95, 1.75, 0x4a3028, .85, { marco: 0xf1ecde, ancho: .16, poyo: 0xf1ecde }]]),
      }),
      norte(83, 93.89, 4.6, 0xb4564a, {
        nivelar: [-1211.16, 1086.87], remate: 'pretil', remateColor: 0x5a4038, zoc: [.45, 0x8a6a60], pinta: [[90.2, 93.89, .45, 4.5, 0xb9502f]], manchas: [[91.9, 2.95, 1.8, .4, 0xb5786a]],
        vanos: [['reja', 85.2, 1.0, 1.15, 0x2f8f80, 1.35], ['puerta', 87.2, .8, 2.0, 0x2a201c, .1], ['reja', 88.9, 1.15, 1.2, 0x2f8f80, 1.35, { poyo: 0xe6ddd0 }], ['cortina', 91.9, 2.5, 2.45, 0x54453c, .1]],
      }),
    ], { aparcar: [], postes: [6.6, 32, 58, 87.9], arboles: [] }),
  ),
]
