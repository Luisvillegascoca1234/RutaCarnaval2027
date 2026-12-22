import { random } from './path'
import { enSuSitio } from './oeste/esquinas'

// Puestos de la feria del mercado Fermín López en Washington (Junín–Caro),
// Ayacucho y Cochabamba (Camacho–Montes). Posición, densidad y color de los
// toldos según la imagen satelital reciente de un día de feria; casetas
// fijas, carritos y kioscos de las aceras según las panorámicas de 2015.
//
// Cada calle se mide desde una línea de fachada: s a lo largo (de norte a sur
// o de oeste a este) y d hacia la fachada de enfrente, a unos 10,6 m. Las
// aceras llegan hasta d=2,2. n indica hacia dónde queda la calzada.
const eje = (inicio, fin, signo) => {
  const a = enSuSitio(inicio), b = enSuSitio(fin)
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L
  const nx = -dz * signo, nz = dx * signo
  return { L, dx, dz, nx, nz, punto: (s, d) => [a[0] + dx * s + nx * d, a[1] + dz * s + nz * d] }
}
export const callesFeria = {
  washJunin: eje([-1078.78, 928.81], [-1105.68, 1011.29], -1),
  washAyacucho: eje([-1048.79, 836.87], [-1075.49, 918.73], -1),
  washCaro: eje([-1015.71, 741.28], [-1045.41, 826.83], -1),
  ayaCamacho: eje([-1146.06, 894.71], [-1075.49, 918.73], 1),
  ayaMontes: eje([-1065.49, 922.25], [-983.78, 952], 1),
  cochaCamacho: eje([-1114.66, 803.06], [-1045.41, 826.83], 1),
  cochaMontes: eje([-1035.38, 830.27], [-952.4, 858.75], 1),
}

const blancos = [0xf1efe8, 0xe9ebea, 0xf4f1e6, 0xe3e6e6, 0xf1efe8, 0xdfe5e8]
const mixtos = [0xf1efe8, 0xf0c53e, 0xdc8544, 0xdf9cab, 0xeceae2, 0x4d7bb0, 0xecc75a, 0x7c659c, 0xe3e6e6, 0xb9524b]
const claros = [0xf1efe8, 0xe9ebea, 0x5f8ab5, 0xf4f1e6, 0xdc8f50, 0xe3e6e6]

// [calle, d del centro, frente, desde, hasta, ocupación, toldos, géneros, huecos]
// frente 1 mira hacia d creciente. pasillo: comprobar los 2,2 m libres por
// delante contra postes y árboles de la acera, y dejar un hueco donde falten.
const vestir = ['ropa', 'ropa', 'zapatos', 'telas', 'ropa', 'plasticos', 'papeleria', 'juguetes', 'zapatos', 'celulares']
const comer = ['frutas', 'abarrotes', 'papas', 'frutas', 'verduras', 'abarrotes', 'comida', 'plasticos', 'hierbas', 'papas']
const mezcla = ['ropa', 'juguetes', 'abarrotes', 'ollas', 'frutas', 'telas', 'papeleria', 'plasticos', 'ropa', 'celulares']
const hileras = [
  // Doble hilera adosada en el centro de la calzada; a cada lado quedan 3,3 m.
  { calle: 'washJunin', d: 4.33, frente: -1, desde: 6.6, hasta: 82, llena: .95, tonos: blancos, venta: vestir, pasillo: true },
  { calle: 'washJunin', d: 6.27, frente: 1, desde: 5, hasta: 82, llena: .95, tonos: blancos, venta: mezcla, pasillo: true },
  // Dos hileras sobre los cordones y un corredor central de 2,5 m, como en
  // la fotografía de la feria de 2023. Se abre ante la portada del mercado.
  { calle: 'washAyacucho', d: 3.18, frente: 1, desde: 5.5, hasta: 82, llena: .94, tonos: mixtos, venta: mezcla },
  { calle: 'washAyacucho', d: 7.42, frente: -1, desde: 7.5, hasta: 82, llena: .94, tonos: mixtos, venta: comer, libre: [[41, 47.8]] },
  // Hacia Caro los toldos se van espaciando.
  { calle: 'washCaro', d: 4.33, frente: -1, desde: 44, hasta: 85, llena: .85, tonos: claros, venta: mezcla, pasillo: true },
  { calle: 'washCaro', d: 6.27, frente: 1, desde: 44, hasta: 85, llena: .8, tonos: claros, venta: vestir, pasillo: true },
  { calle: 'washCaro', d: 5.3, frente: 1, desde: 12, hasta: 42, llena: .45, tonos: claros, venta: mezcla, pasillo: true },
  // Ayacucho: una hilera junto a la acera sur, más densa hacia Washington. La
  // cuadra de Camacho mide 8,2 m; al norte de los toldos se pasa por 4 m.
  { calle: 'ayaCamacho', d: 5.02, frente: -1, desde: 9, hasta: 36, llena: .42, tonos: claros, venta: mezcla },
  { calle: 'ayaCamacho', d: 5.02, frente: -1, desde: 36, hasta: 70.5, llena: .95, tonos: claros, venta: vestir },
  { calle: 'ayaMontes', d: 7.42, frente: -1, desde: 4.5, hasta: 46, llena: .92, tonos: claros, venta: mezcla },
  { calle: 'ayaMontes', d: 7.42, frente: -1, desde: 46, hasta: 71, llena: .5, tonos: blancos, venta: comer },
  // Cochabamba: doble hilera sur junto al cruce, escasa hacia Camacho.
  { calle: 'cochaCamacho', d: 7.42, frente: 1, desde: 38, hasta: 69, llena: .95, tonos: mixtos, venta: comer, pasillo: true },
  { calle: 'cochaCamacho', d: 5.52, frente: -1, desde: 38, hasta: 64, llena: .9, tonos: mixtos, venta: mezcla },
  { calle: 'cochaCamacho', d: 7.42, frente: -1, desde: 9, hasta: 36, llena: .3, tonos: claros, venta: comer },
]

// Casetas fijas de chapa contra el muro del mercado, con el ancho de cada
// una. a: abierta (género a la vista), nada: cerrada con cortina metálica.
const ocreChapa = 0xbd9670, naranjaChapa = 0xc67c4c
const casetas = [
  [5, 7.5, ocreChapa], [7.6, 9.9, ocreChapa, 'celulares'],
  [12, 14, ocreChapa, 'juguetes', 0xc8402f], [14.1, 16.1, naranjaChapa, 'plasticos', 0xf0ece2], [16.2, 18, ocreChapa, 'juguetes'],
  [18.1, 20.3, naranjaChapa], [20.4, 22.4, naranjaChapa], [22.5, 24.2, naranjaChapa, 'frutas', 0xe9812d],
  [32.7, 34.9, ocreChapa], [37.5, 39.9, ocreChapa, 'abarrotes', 0xa79ac0], [40, 42.4, ocreChapa, 'abarrotes', 0xf0ece2],
  [42.5, 44.8, ocreChapa], [44.9, 47.2, ocreChapa], [47.3, 49.6, ocreChapa],
  // Artículos rituales. Las guías sitúan el «Mercado Tradicional» dentro del
  // recinto; su lugar exacto en esta hilera es una estimación.
  // La primera tiene menos fondo: delante de ella está el poste rojo.
  [49.7, 51.8, ocreChapa, 'ritual', undefined, 1.16], [51.9, 54, ocreChapa, 'ritual', 0x8a3f72],
]

// Piezas sueltas de las panorámicas: carritos con sombrilla, kioscos,
// vendedoras sentadas ante su manta y toldos en la boca del callejón.
const sueltos = [
  ['cochaMontes', 'carro', -2.4, 8.5, 1, { col: 0x3f8fc0, sombra: [0x8fa3ad, 0xa8b8bf], venta: 'frutas' }],
  ['washAyacucho', 'carro', 4.6, 8.9, -1, { col: 0xb8242b, sombra: [0x5f86a3, 0x6f94ae], venta: 'helados' }],
  ['washAyacucho', 'carro', 2.2, 1.2, 1, { col: 0xd8b13c, sombra: [0xf0c53e, 0xf4f1e6], venta: 'frutas' }],
  ['cochaMontes', 'carro', 84.4, 7.6, -1, { col: 0xd8b13c, sombra: [0xf0c53e, 0xe9b52e], venta: 'frutas' }],
  ['cochaMontes', 'carro', 10.9, 7.9, -1, { col: 0x3f77b8, sombra: [0x2f8a4c, 0xf0c53e, 0xc9333b, 0x2d4f93], venta: 'juguetes' }],
  ['cochaMontes', 'toldo', 58.4, 9.3, -1, { w: 2, f: 1.7, tono: 0xf1efe8, venta: 'frutas' }],
  ['cochaMontes', 'toldo', 64.2, 9.3, -1, { w: 2, f: 1.7, tono: 0xe9ebea, venta: 'comida' }],
  ['cochaMontes', 'manta', 68.6, 9.9, -1, { w: 1.5, f: .9, venta: 'juguetes' }],
  ['cochaMontes', 'manta', 75.5, 9.9, -1, { w: 1.4, f: .9, venta: 'frutas' }],
  ['ayaMontes', 'kiosco', 20.7, .72, 1, { w: 1.7, f: 1.15, col: 0x2b5fa6, venta: 'papeleria' }],
  ['ayaMontes', 'manta', 23.8, .62, 1, { w: 2.1, f: 1, venta: 'ropa' }],
  ['ayaMontes', 'kiosco', 33, .72, 1, { w: 1.9, f: 1.15, col: 0xc08a50, venta: 'comida', abierto: true }],
  ['ayaMontes', 'manta', 43, .6, 1, { w: 1.6, f: 1, venta: 'plasticos' }],
  ['ayaMontes', 'manta', 50.2, .6, 1, { w: 1.9, f: 1, venta: 'ropa' }],
  ['ayaMontes', 'manta', 69.6, .65, 1, { w: 1.5, f: 1, venta: 'jugos' }],
  ['ayaMontes', 'manta', 71.4, .65, 1, { w: 1.5, f: 1, venta: 'papas' }],
  ['washJunin', 'kiosco', 23.5, 9.85, -1, { w: 1.7, f: 1.15, col: 0x2f7fc1, venta: 'abarrotes', abierto: true }],
  ['washAyacucho', 'kiosco', 14.1, 9.95, -1, { w: 1.6, f: 1.15, col: 0xb3262c }],
  ['ayaMontes', 'carro', -2.6, 6.2, -1, { col: 0xf1efe8, sombra: [0xc9333b, 0xf1efe8], venta: 'frutas' }],
]

function armar() {
  const lista = []
  const poner = (calle, tipo, s, d, frente, w, f, datos) => {
    const c = callesFeria[calle], [x, z] = c.punto(s, d)
    lista.push({ calle, tipo, s, d, frente, w, f, x, z, dx: c.dx, dz: c.dz, nx: c.nx * frente, nz: c.nz * frente, seed: 1000 + lista.length * 97, ...datos })
  }
  for (const [n, h] of hileras.entries()) {
    const r = random(4177 + n * 613)
    for (let s = h.desde; s < h.hasta - 1.2;) {
      const w = 2.15 + Math.round(r() * 4) * .13, k = r(), t = r(), g = r()
      const centro = s + w / 2
      s += w + .09 + (r() < .07 ? .9 : 0)
      if (centro + w / 2 > h.hasta || k > h.llena || h.libre?.some(([a, b]) => centro + w / 2 > a && centro - w / 2 < b)) continue
      poner(h.calle, 'toldo', centro, h.d, h.frente, w, 1.86, {
        tono: h.tonos[Math.floor(t * h.tonos.length)], venta: h.venta[Math.floor(g * h.venta.length)], forma: Math.floor(r() * 3), pasillo: !!h.pasillo,
      })
    }
  }
  for (const [a, b, col, venta, lona, f = 1.76] of casetas) poner('cochaMontes', 'caseta', (a + b) / 2, 10.51 - f / 2, -1, b - a, f, { col, venta, lona })
  for (const [calle, tipo, s, d, frente, datos] of sueltos) poner(calle, tipo, s, d, frente, datos.w ?? 1.3, datos.f ?? .8, { forma: 0, ...datos })
  return lista
}
export const puestos = armar()

// Un coche estacionado debe quedar a más de 2,2 m de un puesto, para que el
// corredor de los peatones no se corte entre ambos.
export function tocaPuesto({ x, z, s, c, w, l }) {
  return puestos.some(p => {
    const a = x - p.x, b = z - p.z
    if (Math.abs(a) > 9 || Math.abs(b) > 9) return false
    const u = Math.abs(p.dx * s + p.dz * c), v = Math.abs(p.nx * s + p.nz * c)
    return Math.abs(a * p.dx + b * p.dz) < p.w / 2 + l * u + w * v + 2.2 && Math.abs(a * p.nx + b * p.nz) < p.f / 2 + l * v + w * u + 2.2
  })
}
