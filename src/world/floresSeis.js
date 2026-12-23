import { random } from './path'
import { isPhone } from './gpuMemory'
import { MADERA, TABLA } from './materia'
import { tinte } from './piezasBolivarEste'
import { alFrente } from './tiendasAvenida'

// Fondo de los puestos de flores de la 6 de Agosto. En lugar de la estampa van
// las tablas y dos gradas de baldes; en cada balde una sola flor, como se vende.
const { cos, sin, PI, floor, max, round } = Math, fino = !isPhone()
const una = (r, l) => l[floor(r() * l.length)]
const BALDES = [0x2f7d4a, 0x2d5f9f, 0xd9d6cc, 0x9c3a34, 0x3a3c40, 0x4aa0a8]
const especies = [
  ['rosa', [0xb3202f, 0xd8486a, 0xf0dfd2, 0xe3b23c, 0xc22b44, 0xe88a7a]],
  ['clavel', [0xd6335a, 0xf1ece4, 0xe9839e, 0xc9252c, 0xf0c9d2]],
  ['gladiolo', [0xe2603f, 0xf0e6d8, 0xc7365e, 0xeab54a, 0x8a4a92]],
  ['margarita', [0xf4f1e6, 0xf2d24a]],
  ['cartucho', [0xf5f2e6]],
  ['ilusion', [0xeef0ea]],
]

// Corola abierta hacia la calle: pétalos por fuera y botón por dentro.
function flor({ paño }, s, y, d, R, c, centro, n = 4, giro = 0) {
  const p = (i, k, e) => [s + k * cos(giro + (2 * PI * i) / n), y + k * 0.86 * sin(giro + (2 * PI * i) / n), d + e]
  if (n === 4) paño(p(0, R, 0), p(1, R, 0.006), p(2, R, 0), p(3, R, -0.004), c)
  else for (let i = 0; i < n; i++) paño([s, y, d + 0.012], p(i - 0.42, R, 0), p(i, R * 1.12, 0.004), p(i + 0.42, R, 0), tinte(c, i % 2 ? 0.9 : 1.04))
  if (centro) paño(p(0.5, R * 0.52, 0.016), p(0.5 + n / 4, R * 0.52, 0.016), p(0.5 + n / 2, R * 0.52, 0.016), p(0.5 + (3 * n) / 4, R * 0.52, 0.016), centro)
}

function ramo(g, r, s, y, d, [tipo, gama]) {
  const c = una(r, gama), balde = una(r, BALDES), R = 0.09, h = 0.19, { paño } = g
  const b = (i, k, t) => [s + k * sin(-1.3 + (2.6 * i) / 3), y + t, d + k * cos(-1.3 + (2.6 * i) / 3)]
  for (let i = 0; i < 3; i++) {
    paño(b(i, R * 0.78, 0), b(i + 1, R * 0.78, 0), b(i + 1, R, h), b(i, R, h), tinte(balde, [0.8, 1.04, 0.72][i]))
    if (fino) paño(b(i, R * 1.09, h - 0.022), b(i + 1, R * 1.09, h - 0.022), b(i + 1, R * 1.09, h), b(i, R * 1.09, h), tinte(balde, 1.15))
  }
  const alto = tipo === 'gladiolo' ? 0.3 : 0.17, hojas = fino ? 7 : 3
  for (let i = 0; i < hojas; i++) {
    const a = -1 + (2 * i) / (hojas - 1), w = fino ? 0.018 : 0.035, t = alto * (0.7 + r() * 0.35)
    paño([s + a * 0.05 - w, y + h * 0.9, d + 0.03], [s + a * 0.05 + w, y + h * 0.9, d + 0.03], [s + a * 0.13 + w * 0.5, y + h + t, d + 0.05 + r() * 0.03], [s + a * 0.13 - w * 0.5, y + h + t, d + 0.05], una(r, [0x3f6b34, 0x55803c, 0x2f5530, 0x6a8f4a]))
  }
  const pie = y + h
  if (tipo === 'gladiolo') {
    for (let i = 0, n = fino ? 4 : 2; i < n; i++) {
      const a = (i + 0.5) / n - 0.5, x = s + a * 0.22
      for (let k = 0, m = fino ? 6 : 3; k < m; k++) flor(g, x + a * 0.012 * k + (k % 2 ? 0.014 : -0.014), pie + 0.09 + (k * 0.27) / m, d + 0.07, 0.04 * (1 - k * 0.09) * (fino ? 1 : 1.5), k === m - 1 ? 0x8fae5a : tinte(c, 0.88 + r() * 0.2), k < 3 && fino && tinte(c, 1.35), 4, 0.4 * k)
    }
    return
  }
  const n = { rosa: 11, clavel: 12, margarita: 10, cartucho: 6, ilusion: 22 }[tipo], total = fino ? n : Math.ceil(n * 0.4), bulto = fino ? 1.3 : 1.8
  for (let i = 0; i < total; i++) {
    // Los tallos se abren en abanico y los de atrás asoman por encima.
    const a = i * 2.4, k = Math.sqrt((i + 0.4) / total) * 0.15, x = s + k * cos(a), v = pie + 0.12 + k * sin(a) * 0.72 + r() * 0.02, e = d + 0.1 - k * 0.35 - sin(a) * 0.03, tono = tinte(c, 0.84 + r() * 0.28)
    if (tipo === 'rosa') flor(g, x, v, e, 0.036 * bulto, tono, tinte(c, 0.62), 4, i)
    else if (tipo === 'clavel') flor(g, x, v, e, 0.035 * bulto, tono, tinte(c, 1.22), fino ? 5 : 4, i)
    else if (tipo === 'margarita') flor(g, x, v, e, 0.038 * bulto, tono, 0xd9a02c, fino ? 6 : 4, i)
    else if (tipo === 'ilusion') flor(g, x, v + 0.02, e, 0.014 * bulto * 1.2, tono, 0, 4, i)
    else {
      // Cartucho: la hoja blanca enrollada con el pistilo amarillo.
      paño([x - 0.012, v - 0.07, e], [x + 0.012, v - 0.07, e], [x + 0.036, v + 0.03, e + 0.02], [x - 0.036, v + 0.012, e + 0.02], tinte(c, 0.9))
      paño([x - 0.036, v + 0.012, e + 0.02], [x + 0.036, v + 0.03, e + 0.02], [x + 0.006, v + 0.062, e], [x - 0.02, v + 0.045, e], c)
      if (fino) paño([x - 0.005, v - 0.012, e + 0.022], [x + 0.005, v - 0.012, e + 0.022], [x + 0.004, v + 0.034, e + 0.026], [x - 0.004, v + 0.034, e + 0.026], 0xe0a92c)
    }
  }
}

export function floresSeis(w, lote) {
  const W = w.width, n = max(1, round(W / 3.58)), L = W / n, r = random(w.seed + 401)
  // Bajo el toldo entra menos luz cuanto más adentro y más arriba.
  const g = alFrente(w, lote, (c, y) => tinte(c, 0.96 - 0.12 * max(0, y - 1)))
  for (let j = 0; j < n; j++) {
    const x = -W / 2 + (j + 0.5) * L, a = x - L / 2 + 0.06, b = x + L / 2 - 0.06, tabla = una(r, [0x5d4a3a, 0x4f4a44, 0x6a5743])
    const m = fino ? 12 : 1
    for (let i = 0; i < m; i++) {
      const p = a + ((b - a) * i) / m, q = a + ((b - a) * (i + 1)) / m - (fino ? 0.008 : 0)
      g.paño([p, 0.13, 0.03], [q, 0.13, 0.03], [q, 2.2, 0.03], [p, 2.2, 0.03], TABLA | tinte(tabla, 0.86 + r() * 0.22))
    }
    if (fino) g.paño([a, 0.13, 0.022], [b, 0.13, 0.022], [b, 2.2, 0.022], [a, 2.2, 0.022], 0x17130f)
    for (const [k, [y, d]] of [[0.98, 0.25], [1.52, 0.13]].entries()) {
      g.caja(x, y - 0.018, d, b - a, 0.036, 0.22, MADERA | 0x86694a)
      const total = floor((b - a) / (fino ? 0.29 : 0.42)), l = (b - a) / total
      let especie = una(r, especies)
      for (let i = 0; i < total; i++) {
        if (r() < 0.7) especie = una(r, especies)
        if (r() < 0.06) continue
        ramo(g, r, a + (i + 0.5) * l + (r() - 0.5) * 0.03, y, d + 0.01 * k, especie)
      }
    }
  }
}
