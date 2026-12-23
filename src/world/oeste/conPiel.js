import { cocidos, tonosPiedra } from './casas'
import { ADOBE, CALAMINA, ESTUCO, HORMIGON, LADRILLO, MORTERO, PIEDRA, TEJA, cara } from './materia'

// Piel cercana de los alzados singulares del oeste. El alzado se vuelve a recorrer
// con un contexto que no dibuja: cada paño grande que pasa por él deja una cara
// con su materia unos milímetros por delante. Así las medidas siguen en un solo sitio.
const { abs, floor, hypot, max, min, sin } = Math
const nada = () => {}
const azar = (n) => { const x = sin(n * 12.9898) * 43758.5453; return x - floor(x) }

function materiaDe(color, n, ancho, moderno) {
  const r = (color >> 16) & 255, g = (color >> 8) & 255, b = color & 255, alto = max(r, g, b), s = (alto - min(r, g, b)) / alto
  if (abs(n[1]) > .995) return HORMIGON
  if (n[1] > .09) return r - b > 45 && ancho > 2.5 ? TEJA : CALAMINA
  if (moderno || s > .4) return ESTUCO
  return s < .13 && alto < 200 ? MORTERO : ADOBE
}

function espia(g, moderno) {
  const numero = (c) => (typeof c === 'number' ? c : c.getHex()) & 0xffffff
  // Cara visible desde la calle, con su normal; lo menudo y lo que mira atrás no cuenta.
  const poner = (P, color, clase, salto, minimo) => {
    const q = P.map((v) => g.pt(...v)), [A, B, C, D] = q
    const u = [0, 1, 2].map((i) => C[i] - A[i]), v = [0, 1, 2].map((i) => D[i] - B[i])
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = hypot(...n)
    if (L / 2 < minimo) return
    for (let i = 0; i < 3; i++) n[i] /= L
    const o = g.pt(0, 0, 0), f = g.pt(0, 0, 1)
    if (n[1] < -.2 || n[0] * (f[0] - o[0]) + n[2] * (f[2] - o[2]) < -.6) return
    const k = clase ?? materiaDe(color, n, hypot(B[0] - A[0], B[2] - A[2]), moderno)
    const tono = k === LADRILLO ? cocidos[floor(azar(o[0] + o[2]) * 4)] : k === PIEDRA ? tonosPiedra[floor(azar(o[0] - o[2]) * 4)] : color
    cara(...q.map((p) => p.map((x, i) => x + n[i] * salto)), tono, k)
  }
  const plano = (a, y, d, b, h) => [[a - b / 2, y - h / 2, d], [a + b / 2, y - h / 2, d], [a + b / 2, y + h / 2, d], [a - b / 2, y + h / 2, d]]
  const e = {
    ...g, espia: true, paint: undefined, models: undefined,
    quad: (a, b, c, d, color) => poner([a, b, c, d], numero(color), undefined, .008, .9),
    panel: (a, y, d, b, h, color, tile) => { if (!tile && h > 1.6 && b > 1.6) poner(plano(a, y, d, b, h), numero(color), undefined, .006, 4) },
    mosaico: (a, y, d, b, h, color, tile) => {
      const clase = tile === 'ladrillo' ? LADRILLO : tile === 'piedra' ? PIEDRA : undefined
      poner(plano(a, y, d, b, h), numero(color), clase, .006, .3)
    },
    box: (a, y, d, b, h, f, color, giro = 0) => {
      if (giro || h < .5) return
      const l = a - b / 2, r = a + b / 2, t = y - h / 2, s = y + h / 2, D = d + f / 2, F = d - f / 2, c = numero(color)
      poner([[l, t, D], [r, t, D], [r, s, D], [l, s, D]], c, undefined, .006, 2)
      poner([[r, t, D], [r, t, F], [r, s, F], [r, s, D]], c, undefined, .006, 2)
      poner([[l, t, F], [l, t, D], [l, s, D], [l, s, F]], c, undefined, .006, 2)
    },
    plano: (...a) => espia(g.plano(...a), moderno),
  }
  for (const k of ['band', 'line', 'label', 'arch', 'round', 'ring', 'frame', 'railing', 'flag', 'lamp', 'grille']) e[k] = nada
  return e
}

// `modernos`: edificios de hormigón, sin adobe bajo el revoque.
export const conPiel = (grupo, modernos = '') => Object.fromEntries(Object.entries(grupo).map(([id, dibujar]) => [id, (g, detalle, ...resto) => {
  dibujar(g, detalle, ...resto)
  if (detalle) dibujar(espia(g, modernos.split(' ').includes(id)), false, ...resto)
}]))
