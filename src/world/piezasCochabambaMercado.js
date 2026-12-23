import { banderaBolivia, caja, colgante, letrero } from './piezasBolivarEste'
import { casaMierO, lados, sombra, tinte } from './mierPetotPiezas'
import { predio } from './predios'

// Piezas de las cuadras que rodean el Mercado Fermín López por el sur y el
// oeste: Cochabamba (Camacho–Montes), Presidente Montes (Caro–Cochabamba) y
// Caro (Washington–Montes). Todo se anota en metros sobre la acera, de
// izquierda a derecha mirando desde la calle, tal como se midió en las
// panorámicas rectificadas de agosto de 2015 (ver fuentes-centro.md).
// Coordenadas de alzado.js: a horizontal, y sobre la acera, d hacia la calle.
export const blanco = 0xf1f0ea, ladrillo = 0xa9674c, hormigon = 0x9d9a92, hierro = 0x2e2f31

// ---------------------------------------------------------------------
// De la cinta métrica al predio. k ajusta la cuadra real a la del juego.
// ---------------------------------------------------------------------
const puntuales = ['pilastras', 'bajantes', 'placas', 'tanques', 'chimeneas', 'medidores', 'manchas']
const corridos = ['pinta', 'garabatos', 'zocs', 'roturas', 'faldones', 'lineas', 'letreros', 'toldos', 'miradores', 'balcones', 'casetas', 'vallas', 'carteles', 'cuerpos', 'tijeras']
export const cinta = (k = 1) => (s0, s1, alto, color, datos = {}, estilo = 'casaCochaM') => {
  const w = s1 - s0, f = (s) => (s - s0) / w, d = { ...datos }
  if (d.v) d.vanos = d.v.map(([tipo, a, b, y0, y1, c, o]) => [tipo, f((a + b) / 2), (b - a) * k, y1 - y0, c, y0, o])
  delete d.v
  for (const n of puntuales) if (d[n]) d[n] = d[n].map(([s, ...resto]) => [f(s), ...resto])
  for (const n of corridos) if (d[n]) d[n] = d[n].map(([a, b, ...resto]) => [f(a), f(b), ...resto])
  if (d.colgantes) d.colgantes = d.colgantes.map(([s, ...resto]) => [f(s), ...resto])
  if (d.textos) d.textos = d.textos.map(([t, s, y, b, ...resto]) => [t, f(s), y, b * k, ...resto])
  if (d.faroles) d.faroles = d.faroles.map(f)
  if (d.asta) d.asta = [f(d.asta[0]), d.asta[1]]
  if (d.balcon) d.balcon = [f(d.balcon[0]), f(d.balcon[1]), d.balcon[2]]
  return predio(w, estilo, alto, color, [], {
    nivelar: true, sinBajante: true, sinPlaca: true, plainRoof: true, ...(d.tejado && { customRoof: true }), ...d,
  })
}
// En los estilos singulares: de la abscisa medida en la acera a la del
// alzado (el frente se reescala al ajustar la cuadra).
export const regla = (g, s0, s1) => (s) => ((s - s0) * g.W) / (s1 - s0)

// ---------------------------------------------------------------------
// Cuerpos salientes
// ---------------------------------------------------------------------
// Mirador acristalado: antepecho macizo, ventana corrida con montantes y
// losa de remate. Cierra también los costados.
export function mirador(g, detalle, a0, a1, y0, y1, sale, o = {}) {
  const { ante = 1, cAnte = blanco, marco = 0xd9d5c8, hojas = 4, tile = 'cristal', techo = cAnte, dintel = .16, losa = .06, travesano } = o
  const { panel, quad, box } = g, L = a1 - a0, m = (a0 + a1) / 2, v0 = y0 + ante, v1 = y1 - dintel
  if (!detalle) {
    caja(g, a0, a1, y0, v0, 0, sale, cAnte)
    caja(g, a0 - losa, a1 + losa, v1, y1, 0, sale + losa, techo)
    panel(m, (v0 + v1) / 2, sale - .03, L - .04, v1 - v0, 0xffffff, tile)
    for (const a of [a0 + .02, a1 - .02]) quad([a, v0, 0], [a, v0, sale - .03], [a, v1, sale - .03], [a, v1, 0], 0x3d464c)
    return
  }
  for (let i = 0; i <= hojas; i++) panel(a0 + .04 + (L - .08) * i / hojas, (v0 + v1) / 2, sale + .004, .07, v1 - v0, marco)
  for (const y of [v0 + .03, v1 - .03, ...(travesano ? [v0 + (v1 - v0) * travesano] : [])]) panel(m, y, sale + .006, L, .06, marco)
  for (const a of [a0, a1]) box(a, (v0 + v1) / 2, sale * .5, .05, v1 - v0, .05, marco)
}

// Losa de balcón con su baranda por tres caras.
export function balconada(g, detalle, a0, a1, y, vuelo, { losa = 0xd6d1c5, baranda = hierro, alto = .95, macizo } = {}) {
  const { box, railing } = g, m = (a0 + a1) / 2, b = a1 - a0
  if (!detalle) {
    box(m, y, vuelo / 2, b, .15, vuelo, losa)
    if (macizo != null) {
      caja(g, a0, a1, y, y + alto, vuelo - .1, vuelo, macizo)
      for (const a of [a0, a1 - .1]) caja(g, a, a + .1, y, y + alto, 0, vuelo, macizo)
    }
  } else if (macizo == null) {
    railing(m, y + .06, vuelo - .05, b - .06, alto, baranda)
    for (const a of [a0 + .03, a1 - .03]) {
      box(a, y + .06 + alto, vuelo / 2, .045, .045, vuelo, baranda)
      for (let k = .16; k < vuelo - .06; k += .16) box(a, y + alto / 2 + .06, k, .025, alto, .025, baranda)
    }
  }
}

// ---------------------------------------------------------------------
// Toldos fijos: lona inclinada, faldón y ondas alternas de dos colores.
// ---------------------------------------------------------------------
export function lona(g, detalle, a0, a1, yA, yB, vuelo, c, { faldon = .32, cFaldon = c, ondas, texto, sobre } = {}) {
  const { quad, box, label } = g, m = (a0 + a1) / 2, L = a1 - a0
  if (!detalle) {
    quad([a0, yB, vuelo], [a1, yB, vuelo], [a1, yA, .05], [a0, yA, .05], c)
    for (const a of [a0, a1]) quad([a, yB, vuelo], [a, yA, .05], [a, yB, .05], [a, yB, .05], tinte(c, .85))
    if (!ondas) quad([a0, yB - faldon, vuelo + .01], [a1, yB - faldon, vuelo + .01], [a1, yB, vuelo], [a0, yB, vuelo], cFaldon)
    else {
      const n = Math.max(3, 2 * Math.round(L / .34) + 1), b = L / n
      for (let i = 0; i < n; i++) {
        const a = a0 + i * b, col = i % 2 ? ondas : cFaldon
        quad([a, yB - faldon * .7, vuelo], [a + b, yB - faldon * .7, vuelo], [a + b, yB, vuelo], [a, yB, vuelo], col)
        quad([a + b * .22, yB - faldon, vuelo], [a + b * .78, yB - faldon, vuelo], [a + b, yB - faldon * .7, vuelo], [a, yB - faldon * .7, vuelo], col)
      }
    }
    return
  }
  box(m, yB, vuelo - .03, L, .04, .04, 0x8d8f8e)
  if (texto) for (const [t, alto, col, dy = 0] of texto) label(t, m, yB - faldon * .5 + dy, vuelo + .025, L * .9, alto, col)
  if (sobre) {
    // Rótulo pintado sobre la lona, tendido con su misma pendiente.
    const [t, alto, col, u = .5] = sobre
    label(t, m, yB + (yA - yB) * u, .05 + (vuelo - .05) * (1 - u) + .06, L * .86, alto, col)
  }
}

// ---------------------------------------------------------------------
// Muros sin fachada
// ---------------------------------------------------------------------
// Valla de calamina: paños nervados sobre postes de madera.
export function calamina(g, detalle, a0, a1, alto, c = 0xa3aaab, d = .05, base = 0) {
  const { panel, box } = g, n = Math.max(1, Math.round((a1 - a0) / 1.9)), b = (a1 - a0) / n
  if (!detalle) {
    for (let i = 0; i < n; i++) {
      const h = alto * [1, .975, 1.01, .985][i % 4]
      box(a0 + (i + .5) * b, base + h / 2, d - .02, b, h, .04, tinte(c, [1, .95, 1.03, .98][i % 4]))
    }
    return
  }
  for (let a = a0 + .1; a < a1 - .04; a += .2) panel(a, base + alto * .485, d + .008, .07, alto * .95, tinte(c, .8))
  for (const t of [.3, .8]) for (let i = 0; i <= n; i++) panel(a0 + .04 + (a1 - a0 - .08) * i / n, base + alto * t, d + .014, .07, .07, 0x5c5a55)
}

// Muro medianero de un solar, visto desde la calle: ladrillo con vigas y
// pilares de hormigón o, con liso, el revoque del vecino. d0 > d1.
export function medianera(g, detalle, a, d0, d1, y0, y1, { c = 0xa4b0b0, liso } = {}) {
  // Se ve desde el solar: la cara buena mira hacia dentro del terreno.
  const izq = a < g.W / 2, m = izq ? g.plano(a, d0, a, d1) : g.plano(a, d1, a, d0), L = d0 - d1, y = (y0 + y1) / 2, h = y1 - y0
  if (!detalle) return liso != null ? m.panel(L / 2, y, 0, L, h, liso) : m.mosaico(L / 2, y, 0, L, h, c, 'ladrillo', 1.8, 1.35)
  if (liso != null) return
  for (const d of [-.02, .02]) {
    for (let q = y0 + 2.7; q < y1 + .1; q += 2.7) m.panel(L / 2, q, d, L, .26, hormigon)
    for (let k = .14; k < L; k += 3.6) m.panel(izq ? k : L - k, y, d, .26, h, hormigon)
  }
}

// Fábrica de ladrillo aparejado sobre un paño, a la escala del ladrillo de
// seis huecos. El tono apaga el rojo de la muestra: aquí es pardo.
export function fabrica(g, a0, a1, y0, y1, c = 0xa4b0b0, d = .01) {
  g.mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, 'ladrillo', 1.35, 1)
}

// Laja irregular tomada con mortero claro: piezas de contorno torcido sobre
// una trama de paso variable.
const lajas = [0x9a8a70, 0x8a7a62, 0xa59478, 0x7e715e, 0x968a78, 0xa08468]
export function laja(g, detalle, a0, a1, y0, y1, d = .012, paso = .36) {
  const { quad, r } = g
  if (!detalle) return g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, 0xb0a48c)
  const n = Math.max(1, Math.round((a1 - a0) / paso)), m = Math.max(1, Math.round((y1 - y0) / (paso * .8)))
  const b = (a1 - a0) / n, h = (y1 - y0) / m, nudos = []
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++)
    nudos.push([a0 + i * b + (i && i < n ? (r() - .5) * b * .5 : 0), y0 + j * h + (j && j < m ? (r() - .5) * h * .5 : 0)])
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([u, v]) => nudos[u * (m + 1) + v])
    const x = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, y = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4
    quad(...q.map(([u, v]) => [x + (u - x) * .9, y + (v - y) * .88, d + .006]), lajas[Math.floor(r() * 6)])
  }
}

// Persiana metálica por sus bordes, con caja y guías.
export function persiana(g, detalle, a0, a1, y0, y1, c, d = .03) {
  const { panel, box } = g, m = (a0 + a1) / 2, b = a1 - a0
  if (!detalle) {
    panel(m, (y0 + y1) / 2, d - .012, b + .1, y1 - y0 + .06, sombra)
    panel(m, (y0 + y1) / 2, d, b, y1 - y0, c, 'cortinaMetal')
  } else {
    for (const a of [a0, a1]) panel(a, (y0 + y1) / 2, d + .02, .06, y1 - y0, tinte(c, .7))
    box(m, y1 - .08, d + .04, b + .06, .16, .1, tinte(c, .8))
  }
}

// Hueco abierto de tienda: interior en sombra y género al fondo.
export function comercio(g, detalle, a0, a1, y0, y1, tile = 'celulares', marco = 0x4a4440) {
  const { panel, frame } = g, m = (a0 + a1) / 2, b = a1 - a0, h = y1 - y0
  if (!detalle) {
    panel(m, (y0 + y1) / 2, .014, b, h, 0x1d1a18)
    panel(m, y0 + h * .44, .022, b * .9, h * .8, 0xe8e4dc, tile)
  } else frame(m, (y0 + y1) / 2, .08, b, h, marco, .06, .08)
}

// Verja extensible de tijera sobre un hueco.
export function tijera(g, detalle, a0, a1, y0, y1, c = hierro, d = .09) {
  if (!detalle) return
  const { panel, line } = g, n = Math.max(2, Math.round((a1 - a0) / .16)), b = (a1 - a0) / n, h = y1 - y0
  for (let i = 0; i <= n; i++) panel(a0 + i * b, (y0 + y1) / 2, d, .032, h, c)
  for (let i = 0; i < n; i++) for (const f of [.06, .36, .66]) {
    line(a0 + i * b, y0 + h * f, a0 + (i + 1) * b, y0 + h * (f + .22), d + .008, .018, c)
    line(a0 + i * b, y0 + h * (f + .22), a0 + (i + 1) * b, y0 + h * f, d + .008, .018, c)
  }
  for (const y of [y0 + .03, y1 - .03]) panel((a0 + a1) / 2, y, d + .01, a1 - a0, .05, c)
}

// ---------------------------------------------------------------------
// Casa corriente: la de mierPetotPiezas.js más los añadidos de este
// barrio de comercios: letreros, toldos, miradores, vallas y casetas.
// ---------------------------------------------------------------------
export function casaCochaM(g, detalle) {
  const { W, H, p } = g
  if (!detalle) {
    // Cuerpos de distinta altura sobre el pretil: [f0, f1, y1, color].
    for (const [f0, f1, y1, c, fondo = 6] of p.cuerpos || []) caja(g, f0 * W, f1 * W, H - .1, y1, -fondo, 0, c)
    for (const [f0, f1, d0, d1, alto, c, techo] of p.casetas || []) {
      caja(g, f0 * W, f1 * W, H, H + alto, -d1, -d0, c)
      caja(g, f0 * W - .15, f1 * W + .15, H + alto, H + alto + .1, -d1 - .15, -d0 + .2, techo ?? hormigon)
    }
  }
  casaMierO(g, detalle)
  for (const [f0, f1, y0, y1, sale, o] of p.miradores || []) mirador(g, detalle, f0 * W, f1 * W, y0, y1, sale, o)
  for (const [f0, f1, y, vuelo, o] of p.balcones || []) balconada(g, detalle, f0 * W, f1 * W, y, vuelo, o)
  for (const [f0, f1, alto, c, d, base] of p.vallas || []) calamina(g, detalle, f0 * W, f1 * W, alto, c, d, base)
  for (const [f0, f1, yA, yB, vuelo, c, o] of p.toldos || []) lona(g, detalle, f0 * W, f1 * W, yA, yB, vuelo, c, o)
  for (const [f0, f1, y0, y1, fondo, lineas, d] of p.letreros || []) letrero(g, detalle, f0 * W, f1 * W, y0, y1, fondo, lineas, d)
  for (const [f0, f1, y0, y1, c, d] of p.tijeras || []) tijera(g, detalle, f0 * W, f1 * W, y0, y1, c, d)
  if (p.asta) banderaBolivia(g, detalle, p.asta[0] * W, p.asta[1])
  for (const [f, y0, y1, d0, d1, fondo, lineas, o] of p.colgantes || []) colgante(g, detalle, f * W, y0, y1, d0, d1, fondo, lineas, o)
}
export { lados, tinte, caja, letrero, colgante }
