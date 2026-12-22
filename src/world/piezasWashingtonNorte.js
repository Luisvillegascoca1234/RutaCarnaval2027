import { rejas } from './edificiosPagador'
import { casaMierO, tinte, lados } from './mierPetotPiezas'
import { banderaBolivia, colgante } from './piezasBolivarEste'

// Piezas de Washington entre Junín y Caro, el flanco oeste del mercado
// Fermín López: marquesinas de chapa de las tiendas de electrodomésticos,
// miradores facetados, ventanales pintados y murales de botica y veterinaria.
// Coordenadas de alzado.js: a de izquierda a derecha mirando desde la acera,
// y sobre la acera, d positivo hacia la calle.
export const azulMarca = 0x1b7dbd, blanco = 0xf2f2ee, marino = 0x1f2f66, sombra = 0x2b2725
// Lo que vuela más de 0,6 m deja paso libre por debajo.
const libre = (y, sale) => (sale > .6 ? Math.max(y, 2.42) : y)

export function caja(g, a0, a1, y0, y1, d0, d1, c) {
  g.box((a0 + a1) / 2, (y0 + y1) / 2, (d0 + d1) / 2, a1 - a0, y1 - y0, d1 - d0, c)
}

// Mancha de contorno irregular alrededor de (x, y): revoque caído o parche.
function mancha({ quad }, r, x, y, b, h, c, d, n = 12) {
  const p = Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n, k = .34 + r() * .2; return [x + Math.cos(t) * b * k, y + Math.sin(t) * h * k, d] })
  for (let i = 0; i < n; i += 2) quad([x, y, d], p[i], p[i + 1], p[(i + 2) % n], c)
}
// Desconchones menudos, agrupados como caen de verdad.
function calichera(g, a0, a1, y0, y1, n, c, d = .012) {
  const { r } = g, focos = Array.from({ length: Math.max(2, Math.round(n / 9)) }, () => [a0 + r() * (a1 - a0), y0 + r() * (y1 - y0)])
  for (let i = 0; i < n; i++) {
    const [u, v] = focos[i % focos.length], k = r() * r(), t = r() * 6.28
    const x = u + Math.cos(t) * k * 1.7, y = v + Math.sin(t) * k * (y1 - y0) * .5, b = .07 + r() * .26, h = .05 + r() * .19
    if (x - b / 2 > a0 && x + b / 2 < a1 && y > y0 && y < y1) mancha(g, r, x, y, b, h, c, d, 6)
  }
}

// Ventana por sus bordes, con el vidrio teñido y recerco pintado opcional.
export function ventanal(g, detalle, a0, a1, y0, y1, marco, o = {}) {
  const { panel, box } = g, x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  const { d = .016, tile = 'visillo', tono = 0xffffff, hojas = Math.max(1, Math.round(b / .85)), filas = [.72], recerco, ancho = .13, poyo, reja, liso } = o
  if (!detalle) {
    if (recerco != null) panel(x, y, d, b + 2 * ancho, h + 2 * ancho, recerco)
    panel(x, y, d + .009, b + .05, h + .05, marco)
    if (liso) {
      // Vidrio reflectante: el tono pleno y una franja más clara de cielo.
      panel(x, y, d + .018, b - .07, h - .07, tono)
      panel(x, y0 + h * .74, d + .021, b - .07, h * .4, tinte(tono, 1.13))
    } else panel(x, y, d + .018, b - .07, h - .07, tono, tile)
    if (poyo != null) box(x, y0 - .07, d + .07, b + .26, .11, .17, poyo)
    return
  }
  for (let i = 1; i < hojas; i++) panel(a0 + b * i / hojas, y, d + .027, .05, h, marco)
  for (const f of filas) panel(x, y0 + h * f, d + .028, b, .045, marco)
  if (reja != null) rejas(g, x, y, d + .11, b, h, reja)
}

// Televisor, lavadora y nevera en línea blanca: el pie de las marquesinas.
function iconos({ frame, ring, panel }, x, y, d, k, c = blanco) {
  frame(x - .42 * k, y, d, .62 * k, .4 * k, c, .035 * k, .012)
  panel(x - .42 * k, y - .27 * k, d, .3 * k, .03 * k, c)
  frame(x + .16 * k, y, d, .3 * k, .44 * k, c, .035 * k, .012)
  ring(x + .16 * k, y - .03 * k, d, .08 * k, .08 * k, .035 * k, c, 10)
  frame(x + .56 * k, y, d, .22 * k, .5 * k, c, .035 * k, .012)
}

// Marquesina de chapa con canto pintado: frente, dos costados rotulados y
// faldón que baja de la pared. foto: tramo del frente con pantallas impresas.
export function capota(g, detalle, a0, a1, y0, y1, sale, o = {}) {
  const { quad, panel, label } = g
  const { c = azulMarca, techo = 0xe6ebec, sube = .35, lineas = [], lado, foto, iconosEn, orla, bajo = 0xcfd6d8 } = o
  y0 = libre(y0, sale)
  const x = (a0 + a1) / 2, b = a1 - a0
  if (!detalle) {
    quad([a0, y0, sale], [a1, y0, sale], [a1, y1, sale], [a0, y1, sale], c)
    quad([a0, y1, sale], [a1, y1, sale], [a1, y1 + sube, .02], [a0, y1 + sube, .02], techo)
    quad([a0, y0, .02], [a1, y0, .02], [a1, y0, sale], [a0, y0, sale], bajo)
    for (const a of [a0, a1]) quad([a, y0, .02], [a, y0, sale], [a, y1, sale], [a, y1 + sube, .02], tinte(c, .92))
    if (orla != null) for (const y of [y0 + .04, y1 - .04]) panel(x, y, sale + .008, b, .08, orla)
    if (foto && foto[2]) {
      // Aparatos impresos sobre el fondo oscuro de la chapa.
      const n = Math.round(b / .55), h = y1 - y0
      for (let i = 0; i < n; i++) {
        const u = a0 + (i + .5) * b / n
        panel(u, y0 + h * .68, sale + .008, .42, h * .3, i % 3 ? 0x8f9498 : 0xc9cdd0)
        panel(u, y0 + h * .68, sale + .014, .34, h * .2, [0x3c86a8, 0x2b2b30, 0x55606a][i % 3])
      }
    } else if (foto) {
      const f0 = a0 + b * foto[0], f1 = a0 + b * foto[1], m = (f0 + f1) / 2, h = y1 - y0
      panel(m, (y0 + y1) / 2, sale + .008, f1 - f0, h, 0xe9ecea)
      for (const [u, v, w, t] of [[-.28, .16, .36, 0x35607a], [.2, .2, .3, 0x7b5a43], [-.1, -.22, .42, 0x3f7a86]]) {
        panel(m + u * (f1 - f0), (y0 + y1) / 2 + v * h, sale + .014, w * (f1 - f0), h * .3, 0x23282c)
        panel(m + u * (f1 - f0), (y0 + y1) / 2 + v * h, sale + .02, w * (f1 - f0) - .08, h * .3 - .07, t)
      }
    }
    return
  }
  const y = (y0 + y1) / 2
  for (const [t, alto, col, dy = 0, dx = 0, ancho = b * .92] of lineas) label(t, x + dx, y + dy, sale + .022, ancho, alto, col)
  if (iconosEn != null) iconos(g, a0 + b * iconosEn, y - (y1 - y0) * .22, sale + .02, .62)
  if (lado) for (const s of lados) label(lado[0], (s < 0 ? a0 : a1) + s * .014, y, sale / 2, sale * .86, lado[1], lado[2] ?? blanco, -s * Math.PI / 2)
}

// Toldo de lona: cae de la pared al canto y remata en faldón recto.
export function toldo(g, detalle, a0, a1, y0, y1, sale, o = {}) {
  const { quad, label, panel } = g
  const { c = azulMarca, c2, faldon = .3, lineas = [], ondas } = o
  y0 = libre(y0, sale)
  const n = c2 != null ? Math.max(2, Math.round((a1 - a0) / .42)) : 1, q = (a1 - a0) / n, yf = y0 + faldon
  if (!detalle) {
    for (let i = 0; i < n; i++) {
      const u = a0 + i * q, col = i % 2 ? c2 : c
      quad([u, yf, sale], [u + q, yf, sale], [u + q, y1, .03], [u, y1, .03], col)
      quad([u, y0, sale], [u + q, y0, sale], [u + q, yf, sale], [u, yf, sale], tinte(col, .93))
    }
    for (const a of [a0, a1]) quad([a, y0, sale], [a, yf, sale], [a, y1, .03], [a, y1, .03], tinte(c, .85))
    return
  }
  for (const [t, alto, col, dy = 0, dx = 0] of lineas) label(t, (a0 + a1) / 2 + dx, (y0 + yf) / 2 + dy, sale + .014, (a1 - a0) * .92, alto, col)
  if (ondas) for (let a = a0 + .12; a < a1; a += .24) panel(a, y0 - .05, sale, .15, .1, ondas)
}

// Banderines colgados de un cordel sobre la puerta.
export function tiras(g, a0, a1, y, colores, d = .5) {
  const n = Math.max(2, Math.round((a1 - a0) / .26)), q = (a1 - a0) / n
  for (let i = 0; i < n; i++) {
    const a = a0 + i * q, t = y - .1 * Math.sin(Math.PI * (i + .5) / n)
    g.quad([a + .02, t, d], [a + q - .02, t, d], [a + q / 2, t - .3, d], [a + q / 2, t - .3, d], colores[i % colores.length])
  }
}

// Tienda de línea blanca abierta a la calle: cajas apiladas a los dos lados,
// una lavadora o una cocina delante y el fondo en sombra.
const embalajes = [0xe4e7e8, 0x2f6fae, 0xb58a5c, 0xdfe3e4, 0x394148, 0xb5342f, 0xc49a6c, 0x4f86b8]
export function electro(g, detalle, x, b, h, c, y0) {
  const { panel, ring, frame, r } = g, a0 = x - b / 2
  if (!detalle) panel(x, y0 + h / 2, .016, b + .06, h + .04, 0x1b1917)
  for (const s of lados) {
    const w = Math.min(.62, b * .3), u = x + s * (b / 2 - w / 2 - .03)
    for (let y = y0 + .02; y < y0 + h - .4;) {
      const k = .26 + r() * .3, t = embalajes[Math.floor(r() * 8)]
      if (!detalle) panel(u, y + k / 2, .022, w, k - .025, t)
      else { panel(u, y + k * .62, .027, w * .62, k * .2, tinte(t, t > 0x900000 ? .72 : 1.5)); panel(u - w * .2, y + k * .28, .027, w * .3, k * .14, 0x2a3a4c) }
      y += k
    }
  }
  if (b > 1.4) for (const s of b > 2.1 ? lados : [1]) {
    const u = x + s * b * .13
    if (!detalle) { panel(u, y0 + .45, .024, .56, .86, 0xe9ebeb); panel(u, y0 + 1.22, .024, .62, .42, 0x25292d); panel(u, y0 + 1.22, .028, .54, .34, 0x3f7f98) }
    else { ring(u, y0 + .42, .03, .13, .13, .05, 0x767d82, 14); ring(u, y0 + .42, .03, 0, 0, .13, 0x2c3338, 12); panel(u, y0 + .8, .03, .46, .08, 0xb9bfc2) }
  }
  if (detalle) frame(x, y0 + h / 2, .07, b, h, c, .07, .08)
  else panel(a0 + b / 2, y0 + h - .09, .03, b, .2, 0x7f8688)
}

// Cuerpo facetado en planta: puntos [a, d] de izquierda a derecha. bandas:
// tramos acristalados [y0, y1, marco, opciones] en cada cara, o sólo en las
// caras de `solo`; rotulos, en la cara que se indique. tras: profundidad del
// muro al que se cierran el piso y el techo del cuerpo.
export function mirador(g, detalle, pts, y0, y1, c, o = {}) {
  const { quad } = g, { bandas = [], cinta, rotulos = [], base = tinte(c, .7), techo = tinte(c, .9), tile, tras = 0 } = o
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, d] = pts[i], [b, e] = pts[i + 1], q = g.plano(a, d, b, e)
    if (!detalle) {
      q.panel(q.W / 2, (y0 + y1) / 2, 0, q.W, y1 - y0, c, tile)
      for (const y of [y0, y1]) quad([a, y, tras], [a, y, d], [b, y, e], [b, y, tras], y === y0 ? base : techo)
      for (const [y, h, col, sale = .06] of cinta || []) q.box(q.W / 2, y + h / 2, sale / 2, q.W + sale, h, sale, col)
    }
    for (const [v0, v1, marco, w = {}] of bandas) if (w.solo ? w.solo.includes(i) : q.W > (w.minimo ?? .35)) {
      const m = w.margen ?? .07
      ventanal(q, detalle, m, q.W - m, v0, v1, marco, w)
    }
    if (detalle) for (const [cara, t, y, alto, col, dx = 0] of rotulos) if (cara === i) q.label(t, q.W / 2 + dx, y, .03, q.W * .9, alto, col)
  }
}

// Cornisa con dentículos bajo el vuelo: [a0, a1, y, alto, vuelo, color].
export function dentellon(g, detalle, a0, a1, y, h, sale, c, paso = .24) {
  if (!detalle) {
    caja(g, a0, a1, y + h * .55, y + h, 0, sale, c)
    caja(g, a0, a1, y, y + h * .22, 0, sale * .45, tinte(c, .92))
    return
  }
  for (let a = a0 + paso / 2; a < a1; a += paso) g.box(a, y + h * .38, sale * .34, paso * .5, h * .32, sale * .68, tinte(c, .86))
}

export function baranda(g, detalle, a0, a1, y, d, h, c, ornamento = false) {
  if (!detalle) {
    for (const s of [a0, a1]) for (const t of [.06, h]) caja(g, s - .025, s + .025, y + t - .025, y + t + .025, 0, d, c)
    return
  }
  g.railing((a0 + a1) / 2, y, d, a1 - a0, h, c, ornamento)
  for (const s of [a0, a1]) for (let k = .15; k < d; k += .17) g.box(s, y + h / 2, k, .025, h, .025, c)
}

// ---------------------------------------------------------------------
// Murales y emblemas: [nombre, a, y, escala]
// ---------------------------------------------------------------------
const murales = {
  // Dinosaurio azul de la farmacia San Pedro, de perfil y con cresta.
  dinosaurio({ ring, line, quad }, x, y, k) {
    const d = .034, c = 0x3f74ab, o = 0x2b5585
    ring(x + .1 * k, y - .42 * k, d, 0, 0, .52 * k, c, 18)
    ring(x + .1 * k, y - .3 * k, d + .002, 0, 0, .42 * k, c, 18)
    line(x - .1 * k, y - .1 * k, x - .42 * k, y + .72 * k, d + .003, .3 * k, c)
    ring(x - .5 * k, y + .78 * k, d + .004, .1 * k, .02 * k, .17 * k, c, 14)
    line(x - .5 * k, y + .72 * k, x - .84 * k, y + .66 * k, d + .005, .2 * k, c)
    line(x + .45 * k, y - .62 * k, x + 1.02 * k, y - .8 * k, d + .003, .22 * k, c)
    line(x + .95 * k, y - .8 * k, x + 1.22 * k, y - .52 * k, d + .004, .13 * k, c)
    for (const s of [-.14, .32]) line(x + s * k, y - .7 * k, x + (s - .02) * k, y - 1.12 * k, d + .005, .24 * k, o)
    for (let i = 0; i < 6; i++) {
      const a = x + (-.24 + i * .17) * k, b = y + (.66 - i * .19) * k
      quad([a - .02 * k, b - .1 * k, d + .001], [a + .1 * k, b - .22 * k, d + .001], [a + .17 * k, b + .03 * k, d + .001], [a + .17 * k, b + .03 * k, d + .001], 0xd9822b)
    }
    ring(x - .5 * k, y + .84 * k, d + .01, 0, 0, .05 * k, 0xf4f2e8, 8)
    ring(x - .51 * k, y + .84 * k, d + .013, 0, 0, .024 * k, 0x1c1c22, 6)
    ring(x + .06 * k, y - .5 * k, d + .008, 0, .06 * k, .24 * k, 0x9cc3dc, 14)
  },
  // Doctor de bigote y bata blanca.
  doctor({ ring, panel, line }, x, y, k) {
    const d = .034, piel = 0xe2b48c, pelo = 0x3a2a22
    panel(x, y - .62 * k, d, .92 * k, .8 * k, blanco)
    line(x - .4 * k, y - .3 * k, x - .62 * k, y - .86 * k, d + .002, .2 * k, blanco)
    line(x + .4 * k, y - .3 * k, x + .66 * k, y + .02 * k, d + .002, .2 * k, blanco)
    ring(x + .7 * k, y + .1 * k, d + .004, 0, 0, .11 * k, piel, 10)
    panel(x, y - .36 * k, d + .004, .16 * k, .4 * k, 0x3f6fa8)
    ring(x, y + .2 * k, d + .004, .02, .06 * k, .32 * k, piel, 16)
    ring(x, y + .42 * k, d + .003, .06 * k, .03 * k, .26 * k, pelo, 14)
    for (const s of lados) {
      line(x, y + .08 * k, x + s * .22 * k, y + .02 * k, d + .01, .09 * k, pelo)
      ring(x + s * .12 * k, y + .27 * k, d + .01, .05 * k, .05 * k, .02 * k, pelo, 10)
    }
    line(x - .05 * k, y - .2 * k, x + .2 * k, y - .62 * k, d + .008, .04 * k, 0x4a4a50)
  },
  // Medallón claro con un perro o un pez.
  mascota({ ring, line, panel }, x, y, k) {
    const d = .034
    ring(x, y, d, 0, 0, .5 * k, 0xe9e1cb, 20)
    ring(x, y, d + .004, .5 * k, .5 * k, .04 * k, 0x7b6a55, 20)
    ring(x + .02 * k, y - .12 * k, d + .006, .06 * k, 0, .2 * k, 0x9a7350, 14)
    ring(x - .16 * k, y + .14 * k, d + .008, .02, 0, .15 * k, 0xb0855c, 12)
    line(x - .24 * k, y + .26 * k, x - .3 * k, y + .06 * k, d + .01, .08 * k, 0x5d4232)
    panel(x - .18 * k, y + .17 * k, d + .012, .035 * k, .035 * k, 0x201a18)
  },
  pez({ ring, quad }, x, y, k) {
    const d = .034
    ring(x, y, d, 0, 0, .5 * k, 0x8fc0cf, 20)
    ring(x - .04 * k, y, d + .006, .1 * k, 0, .17 * k, 0xe08a32, 14)
    quad([x + .18 * k, y, d + .006], [x + .4 * k, y - .16 * k, d + .006], [x + .4 * k, y + .16 * k, d + .006], [x + .4 * k, y + .16 * k, d + .006], 0xe08a32)
    ring(x - .17 * k, y + .05 * k, d + .01, 0, 0, .03 * k, 0x1c1c22, 6)
  },
  // Elefante del Banco Fortaleza.
  elefante({ ring, line, panel }, x, y, k) {
    const d = .13, c = 0xe58a2c
    ring(x, y, d, .1 * k, 0, .2 * k, c, 14)
    ring(x - .28 * k, y + .08 * k, d, 0, 0, .15 * k, c, 12)
    line(x - .4 * k, y + .08 * k, x - .46 * k, y - .2 * k, d, .07 * k, c)
    for (const s of [-.14, .16]) panel(x + s * k, y - .22 * k, d, .1 * k, .2 * k, c)
  },
  muela({ ring, line, quad }, x, y, k) {
    const d = .034
    ring(x - .1 * k, y + .14 * k, d, 0, 0, .19 * k, blanco, 12)
    ring(x + .1 * k, y + .14 * k, d, 0, 0, .19 * k, blanco, 12)
    quad([x - .28 * k, y + .14 * k, d], [x + .28 * k, y + .14 * k, d], [x + .18 * k, y - .16 * k, d], [x - .18 * k, y - .16 * k, d], blanco)
    for (const s of lados) line(x + s * .13 * k, y - .1 * k, x + s * .15 * k, y - .36 * k, d, .12 * k, blanco)
  },
  // Disco de Coca-Cola: rojo con la onda blanca.
  discoRojo({ ring, label, line }, x, y, k) {
    ring(x, y, .034, 0, 0, .36 * k, 0xc2262c, 20)
    label('Coca-Cola', x, y + .04 * k, .045, .62 * k, .16 * k, blanco)
    line(x - .26 * k, y - .14 * k, x + .26 * k, y - .1 * k, .044, .04 * k, blanco)
  },
}

// ---------------------------------------------------------------------
// Casa descrita por sus datos. Añade a casaMierO (vanos, zócalos, textos,
// tejado…) los cuerpos volados, letreros, toldos y barandas. Las posiciones
// llegan en fracción del frente, de izquierda a derecha (washingtonNorte.js).
// ---------------------------------------------------------------------
export function casaWashN(g, detalle) {
  const { W, p, box, label } = g
  if (!detalle) for (const [f0, f1, y0, y1, d0, d1, c] of p.cuerpos || []) caja(g, f0 * W, f1 * W, y0, y1, d0, d1, c)
  casaMierO(g, detalle)
  if (!detalle) for (const [f, y, b, h, c] of p.parches || []) mancha(g, g.r, f * W, y, b, h, c, .0095)
  else for (const [f0, f1, y0, y1, n, c] of p.caliches || []) calichera(g, f0 * W, f1 * W, y0, y1, n, c)
  for (const [pts, y0, y1, c, o] of p.miradores || []) mirador(g, detalle, pts.map(([f, d]) => [f * W, d]), y0, y1, c, o)
  for (const [f0, f1, y0, y1, marco, o] of p.vent || []) ventanal(g, detalle, f0 * W, f1 * W, y0, y1, marco, o)
  for (const [f, b, h, c, y0 = .06] of p.electros || []) electro(g, detalle, f * W, b, h, c, y0)
  for (const [f0, f1, y0, y1, fondo, lineas, { d = .1, d0 = 0, canto } = {}] of p.letreros || []) {
    if (!detalle) {
      caja(g, f0 * W, f1 * W, y0, y1, d0, d, fondo)
      if (canto != null) g.panel((f0 + f1) / 2 * W, (y0 + y1) / 2, d0 - .012, (f1 - f0) * W + .12, y1 - y0 + .12, canto)
    } else for (const [t, alto, col, dy = 0, dx = 0, ancho = (f1 - f0) * W * .93] of lineas) label(t, (f0 + f1) / 2 * W + dx, (y0 + y1) / 2 + dy, d + .012, ancho, alto, col)
  }
  for (const [f0, f1, y0, y1, sale, o] of p.capotas || []) capota(g, detalle, f0 * W, f1 * W, y0, y1, sale, o)
  for (const [f0, f1, y0, y1, sale, o] of p.toldos || []) toldo(g, detalle, f0 * W, f1 * W, y0, y1, sale, o)
  for (const [f0, f1, y, h, sale, c, paso] of p.dentellones || []) dentellon(g, detalle, f0 * W, f1 * W, y, h, sale, c, paso)
  for (const [f0, f1, y, d, h, c, orn] of p.barandas || []) baranda(g, detalle, f0 * W, f1 * W, y, d, h, c, orn)
  for (const [f, y0, y1, d0, d1, fondo, lineas, o] of p.colgantes || []) colgante(g, detalle, f * W, y0, y1, d0, d1, fondo, lineas, o)
  // Medianeras que asoman sobre el vecino, con su valla pintada.
  for (const [cual, d0, d1, y0, y1, fondo, lineas = [], tile, sale = .03] of p.costados || []) {
    const q = cual === 'izq' ? g.plano(0, -d1, 0, -d0) : g.plano(W, -d0, W, -d1)
    if (!detalle) tile ? q.mosaico(q.W / 2, (y0 + y1) / 2, sale, q.W, y1 - y0, fondo, tile, 2.3, 1.2) : q.panel(q.W / 2, (y0 + y1) / 2, sale, q.W, y1 - y0, fondo)
    else for (const [t, alto, col, dy = 0] of lineas) q.label(t, q.W / 2, (y0 + y1) / 2 + dy, sale + .014, q.W * .9, alto, col)
  }
  if (!detalle) return
  for (const [f0, f1, y, colores, d] of p.tiras || []) tiras(g, f0 * W, f1 * W, y, colores, d)
  if (p.asta != null) banderaBolivia(g, true, p.asta * W, 3.9)
  for (const [n, f, y, k] of p.murales || []) murales[n](g, f * W, y, k)
}
