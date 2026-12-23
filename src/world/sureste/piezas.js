import { sillares } from '../aldanaPiedra'
import { tinte, lados } from '../mierPetotPiezas'
import { medianeras } from '../medianeras'
import { escalonar } from '../escalonar'

// Alzado por datos de la zona sureste. Cada predio trae sus piezas en una
// cadena de fichas separadas por espacios, en metros medidos desde el extremo
// izquierdo de la acera mirando desde la calle (ver notacion.js):
//   V12.4,1.4,1.3,4:532*3+2.6^2+2.9!as
//   tipo, eje, ancho, alto, base : color * repetición+paso ^ plantas+paso ! opciones
const sombra = 0x2b2623, hueso = 0xece7da, hierro = 0x34322f, hormigon = 0xa9a298, obra = 0xdcd8b2
const ficha = /^([A-Z=#~|/%])([-\d.,]+)(?::([\da-f]+))?(?:\*(\d+)\+(-?[\d.]+))?(?:\^(\d+)\+([\d.]+))?(?:!(\w+))?$/
const color = (t) => t == null ? undefined : parseInt(t.length === 3 ? t.replace(/./g, '$&$&') : t, 16)
const leidas = new WeakMap()

export function leer(p) {
  let r = leidas.get(p)
  if (r) return r
  r = []
  for (const t of p.v.split(/\s+/)) {
    if (!t) continue
    const m = ficha.exec(t)
    if (!m) throw new Error('Ficha de fachada ilegible: ' + t)
    const q = m[2].split(',').map(Number), n = +(m[4] ?? 1), k = +(m[6] ?? 1)
    const doble = '=#~|%LUW'.includes(m[1]), alza = doble ? (m[1] === '~' ? [2] : m[1] === '%' ? [] : m[1] === 'W' ? [2] : [2, 3]) : m[1] === '/' ? [1, 3] : [3]
    for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) {
      const v = q.slice(), dx = i * +(m[5] ?? 0), dy = j * +(m[7] ?? 0)
      v[0] += dx
      if (doble || m[1] === 'Y') v[1] += dx
      if (m[1] === '/') v[2] += dx
      if (dy) for (const e of m[1] === 'Y' ? [2, 3] : alza) v[e] = (v[e] ?? base(m[1])) + dy
      r.push([m[1], v, color(m[3]), m[8] || ''])
    }
  }
  leidas.set(p, r)
  return r
}
const base = (t) => t === 'V' || t === 'R' || t === 'F' ? 1.05 : t === 'B' ? .12 : .07

// ---------------------------------------------------------------------
// Vanos. x es el eje, y0 el pie, z el plano del muro (los cuerpos volados
// lo adelantan).
// ---------------------------------------------------------------------
const telas = { v: 'visillo', c: 'cortina', o: 'oficina', x: 'cristal', e: 'espejo' }
function tela(g, o, i) {
  for (const k in telas) if (o.includes(k)) return telas[k]
  return ['visillo', 'cortina', 'visillo', 'cristal', 'cortina'][(g.w.seed + i) % 5]
}
function vidriera(g, detalle, x, y0, b, h, c = 0x5b4a40, o, z, i, corrida) {
  const { panel, box, p } = g, y = y0 + h / 2, n = corrida ? Math.max(2, Math.round(b / .95)) : b > 2.1 ? 4 : b > 1.35 ? 3 : b > .75 ? 2 : 1
  if (!detalle) {
    if (o.includes('a')) panel(x, y, z + .02, b + .36, h + .36, p.mc ?? hueso)
    panel(x, y, z + .028, b + .12, h + .12, o.includes('a') ? tinte(c, .8) : sombra)
    if (o.includes('r')) panel(x, y, z + .036, b, h, 0x1d1a19)
    else panel(x, y, z + .036, b, h, 0xffffff, tela(g, o, i))
    if (o.includes('s')) box(x, y0 - .06, z + .09, b + .3, .1, .2, p.mc ?? hueso)
    return
  }
  for (const s of lados) panel(x + s * b / 2, y, z + .06, .07, h + .07, c)
  for (const s of lados) panel(x, y + s * h / 2, z + .061, b, .06, c)
  for (let k = 1; k < n; k++) panel(x - b / 2 + b * k / n, y, z + .066, .045, h, c)
  if (h > .9) panel(x, y0 + h * .7, z + .064, b, .045, c)
  if (o.includes('g')) reja(g, x, y0, b, h, z, p.rj ?? hierro)
}
function reja({ panel }, x, y0, b, h, z, c) {
  const n = Math.max(3, Math.round(b / .15))
  for (let j = 0; j <= n; j++) panel(x + (j / n - .5) * b, y0 + h / 2, z + .13, .024, h, c)
  for (const t of [.06, .5, .94]) panel(x, y0 + h * t, z + .134, b, .035, c)
}
function hoja(g, detalle, x, y0, b, h, c = 0x5b4032, o, z, n) {
  const { panel, box } = g, mont = o.includes('m') ? Math.min(.55, h * .2) : 0, alto = h - mont, y = y0 + alto / 2
  if (!detalle) {
    if (o.includes('a')) panel(x, y0 + h / 2 + .09, z + .018, b + .36, h + .18, g.p.mc ?? hueso)
    panel(x, y0 + h / 2, z + .024, b + .12, h + .06, tinte(c, .45))
    panel(x, y, z + .034, b, alto, c)
    if (mont) panel(x, y0 + h - mont / 2, z + .034, b, mont, 0xffffff, 'cristal')
    box(x, y0 - .02, z + .12, b + .2, .09, .24, 0xa39b8e)
    return
  }
  const q = b / n
  for (let i = 0; i < n; i++) {
    const a = x - b / 2 + (i + .5) * q
    for (const [t, k] of [[.24, .36], [.7, .44]]) { panel(a, y0 + alto * t, z + .042, q - .16, alto * k, tinte(c, .68)); panel(a, y0 + alto * t, z + .048, q - .26, alto * k - .12, tinte(c, 1.1)) }
  }
  if (n > 1) panel(x, y, z + .05, .03, alto, tinte(c, .4))
  box(x + (n > 1 ? .09 : b * .38), y0 + 1.02, z + .08, .035, .16, .05, 0xb9975a)
}
function portonChapa(g, detalle, x, y0, b, h, c = 0x5d6468, o, z) {
  const { panel, line } = g, y = y0 + h / 2
  if (!detalle) {
    panel(x, y, z + .02, b + .1, h + .05, sombra)
    panel(x, y, z + .03, b, h, c, o.includes('w') ? 'cochera' : undefined)
    return
  }
  const n = Math.max(2, Math.round(b / 1.05)), k = tinte(c, .7)
  for (let i = 0; i <= n; i++) panel(x - b / 2 + i * b / n, y, z + .044, i % 2 ? .04 : .07, h, k)
  for (const t of [.03, .46, .97]) panel(x, y0 + h * t, z + .046, b, .06, k)
  if (o.includes('d')) for (let i = 0; i < n; i++) { const a = x - b / 2 + i * b / n; line(a, y0 + h * .05, a + b / n, y0 + h * .45, z + .045, .04, k) }
  if (o.includes('i')) for (let i = 0; i < n * 5; i++) panel(x - b / 2 + (i + .5) * b / n / 5, y0 + h * .72, z + .043, .03, h * .44, k)
}
const generos = { t: 'telas', r: 'ropa', a: 'abarrotes', f: 'ferreteria', z: 'zapatos', c: 'celulares', b: 'botica', l: 'libros', p: 'repuestos', u: 'frutas', g: 'gastronomia', o: 'oficina', k: 'optica' }
const genero = (o) => generos[[...o].find((k) => k in generos)]

const vanos = {
  C(g, detalle, x, y0, b, h, c = 0x8f8f8a, o, z) {
    const { panel, box } = g, y = y0 + h / 2
    if (!detalle) {
      panel(x, y, z + .02, b + .1, h + .06, sombra)
      panel(x, y, z + .03, b, h, c, 'cortinaMetal')
      if (o.includes('j')) box(x, y0 + h + .16, z + .12, b + .1, .3, .24, tinte(c, .9))
      return
    }
    for (const s of lados) panel(x + s * (b / 2 - .03), y, z + .05, .07, h, tinte(c, .6))
    box(x, y0 + .06, z + .05, b - .1, .08, .05, tinte(c, .55))
    panel(x, y0 + h - .05, z + .042, b, .1, tinte(c, .5))
  },
  G: portonChapa,
  P: (g, detalle, x, y0, b, h, c, o, z) => hoja(g, detalle, x, y0, b, h, c, o, z, 1),
  D: (g, detalle, x, y0, b, h, c, o, z) => hoja(g, detalle, x, y0, b, h, c, o, z, b > 2 ? 4 : 2),
  T(g, detalle, x, y0, b, h, c = 0x6d675f, o, z) {
    const { panel, frame, box } = g
    if (!detalle) {
      panel(x, y0 + h / 2, z + .02, b + .08, h + .05, 0x1c1816)
      panel(x, y0 + h * .46, z + .03, b - .1, h * .88, 0xffffff, genero(o) || 'abarrotes')
      return
    }
    frame(x, y0 + h / 2, z + .08, b, h, c, .06, .08)
    if (o.includes('q')) box(x + b * .2, y0 + .45, z + .16, b * .55, .9, .3, tinte(c, 1.1))
  },
  M(g, detalle, x, y0, b, h, c = 0xb3b6b4, o, z) {
    const { panel } = g, y = y0 + h / 2, n = Math.max(1, Math.round(b / 1.1))
    if (!detalle) {
      panel(x, y, z + .02, b + .1, h + .06, sombra)
      panel(x, y, z + .03, b, h, 0xffffff, genero(o) || (o.includes('e') ? 'espejo' : 'cristal'))
      return
    }
    for (let k = 0; k <= n; k++) panel(x - b / 2 + k * b / n, y, z + .05, .055, h, c)
    for (const t of [.02, .78, .98]) panel(x, y0 + h * t, z + .052, b, .055, c)
  },
  Z(g, detalle, x, y0, b, h, c = 0x57483a, o, z) {
    const { panel, box } = g
    if (detalle) { for (const s of lados) box(x + s * b / 2, y0 + h / 2, z + .05, .08, h, .1, tinte(c, 1.2)); return }
    panel(x, y0 + h / 2, z + .02, b, h, 0x231e1b)
    panel(x, y0 + h * .42, z + .026, b * .6, h * .72, tinte(c, .8))
    panel(x + b * .04, y0 + h * .4, z + .032, b * .32, h * .56, 0x8d7a5c)
  },
  V: (g, detalle, x, y0, b, h, c, o, z, i) => vidriera(g, detalle, x, y0, b, h, c, o, z, i),
  R: (g, detalle, x, y0, b, h, c, o, z, i) => vidriera(g, detalle, x, y0, b, h, c, o + 'g', z, i),
  F: (g, detalle, x, y0, b, h, c, o, z, i) => vidriera(g, detalle, x, y0, b, h, c, o, z, i, true),
  B(g, detalle, x, y0, b, h, c, o, z, i) {
    const w = g.p.bv ?? .6, a = b + (o.includes('l') ? 1.6 : .7), k = g.p.bc ?? hueso
    vidriera(g, detalle, x, y0, b, h, c, o, z, i)
    if (!detalle) { g.box(x, y0 - .08, z + w / 2, a, .15, w, k); if (o.includes('p')) g.box(x, y0 + .42, z + w - .05, a, .84, .1, k); return }
    if (!o.includes('p')) g.railing(x, y0 + .02, z + w - .05, a - .06, .86, g.p.rj ?? hierro)
    for (const s of lados) g.box(x + s * (a / 2 - .03), y0 + .86, z + w / 2, .04, .04, w, g.p.rj ?? hierro)
  },
  H(g, detalle, x, y0, b, h, c = 0x3a322d, o, z) {
    if (detalle) return
    g.panel(x, y0 + h / 2, z + .02, b, h, c)
    g.panel(x, y0 + h * .86, z + .026, b, h * .28, tinte(c, .6))
    if (o.includes('l')) g.panel(x + b * .18, y0 + h * .4, z + .026, b * .3, h * .5, 0x9fb2bd)
  },
  E(g, detalle, x, y0, b, h, c = 0x7f9db0, o, z) {
    const { panel } = g, y = y0 + h / 2, n = Math.max(1, Math.round(b / 1.05)), m = Math.max(1, Math.round(h / 1.35))
    if (!detalle) {
      panel(x, y, z + .02, b + .08, h + .08, tinte(c, .4))
      for (let j = 0; j < Math.ceil(h / 4); j++) { const k = h / Math.ceil(h / 4); panel(x, y0 + (j + .5) * k, z + .03, b, k, c, 'espejo') }
      return
    }
    for (let k = 0; k <= n; k++) panel(x - b / 2 + k * b / n, y, z + .045, .05, h, tinte(c, .5))
    for (let k = 0; k <= m; k++) panel(x, y0 + k * h / m, z + .046, b, .05, tinte(c, .5))
  },
  J(g, detalle, x, y0, b, h, c = 0x3a3836, o, z) {
    if (!detalle) { g.panel(x, y0 + h / 2, z + .02, b + .08, h + .05, 0x211d1b); g.panel(x, y0 + h * .4, z + .026, b * .86, h * .74, 0x4c4038); return }
    reja(g, x, y0, b, h, z - .06, c)
  },
  K(g, detalle, x, y0, b, h, c = 0xa9c3c2, o, z) {
    const { panel } = g
    if (!detalle) return panel(x, y0 + h / 2, z + .02, b, h, c)
    for (let k = 1; k * .24 < h; k++) panel(x, y0 + k * .24, z + .03, b, .02, 0xe7ece8)
    for (let k = 1; k * .24 < b; k++) panel(x - b / 2 + k * .24, y0 + h / 2, z + .03, .02, h, 0xe7ece8)
  },
  // Vano de medio punto; h es el alto hasta la imposta.
  A(g, detalle, x, y0, b, h, c = 0x5b4a40, o, z) {
    if (!detalle) {
      g.panel(x, y0 + h / 2, z + .03, b, h, 0xffffff, o.includes('d') ? 'madera' : o.includes('t') ? 'telas' : 'visillo')
      g.arch(x, y0 + h, z + .06, b / 2, b / 2, .14, g.p.mc ?? hueso, 0x4a4541, 12, .04)
      for (const s of lados) g.panel(x + s * (b / 2 + .07), y0 + h / 2, z + .06, .14, h, g.p.mc ?? hueso)
      return
    }
    for (const s of [-1, 0, 1]) g.panel(x + s * b / 2, y0 + h / 2, z + .05, .06, h, c)
    g.panel(x, y0 + h, z + .05, b, .06, c)
    g.line(x, y0 + h, x, y0 + h + b / 2, z + .05, .05, c)
  },
  // Ojo de buey.
  O(g, detalle, x, y0, b, h, c = 0x5b4a40, o, z) {
    if (detalle) { g.panel(x, y0 + b / 2, z + .04, b, .05, c); g.panel(x, y0 + b / 2, z + .04, .05, b, c) } else { g.ring(x, y0 + b / 2, z + .02, 0, 0, b / 2, 0x3d4a52, 14); g.ring(x, y0 + b / 2, z + .03, b / 2, b / 2, .09, c, 14) }
  },
}

// ---------------------------------------------------------------------
// Obra vista: paño de ladrillo con su estructura de hormigón.
// ---------------------------------------------------------------------
function estructura(g, a0, a1, y0, y1, n, m, c, o, z) {
  const { box, mosaico } = g, L = a1 - a0, h = y1 - y0
  mosaico((a0 + a1) / 2, (y0 + y1) / 2, z + .008, L, h, c ?? obra, 'ladrillo', 1.9, 1.9)
  if (o.includes('n')) return
  for (let j = 0; j <= n; j++) if (y0 + j * h / n > .3) box((a0 + a1) / 2, y0 + j * h / n - .1, z + .03, L, .2, .06, hormigon)
  for (let i = 0; i <= m; i++) box(Math.min(a1 - .12, Math.max(a0 + .12, a0 + i * L / m)), y0 + h / 2, z + .025, .24, h, .05, hormigon)
}
// Esperas de hierro de la planta siguiente.
export function esperas({ line, box, r }, a0, a1, y, m, z = -.2) {
  for (let i = 0; i <= m; i++) {
    const a = Math.min(a1 - .15, Math.max(a0 + .15, a0 + i * (a1 - a0) / m)), d = z - (i % 2 ? 0 : 3.4)
    box(a, y + .15, d, .24, .3, .24, hormigon)
    for (const s of lados) line(a + s * .08, y, a + s * .08 + (r() - .5) * .16, y + 1 + r() * .3, d, .03, 0x6b4a3c)
  }
}

function toldo(g, detalle, a0, a1, y, vuelo, c = 0x3f6fae, o) {
  const { quad, line } = g, cae = o.includes('p') ? .12 : Math.min(.55, vuelo * .42), L = a1 - a0
  if (!detalle) {
    const n = o.includes('r') ? Math.max(3, Math.round(L / .45)) : 1
    for (let i = 0; i < n; i++) {
      const a = a0 + i * L / n, b = a + L / n, k = i % 2 ? 0xf1ece0 : c
      quad([a, y, .05], [a, y - cae, vuelo], [b, y - cae, vuelo], [b, y, .05], k)
      if (!o.includes('p')) quad([a, y - cae, vuelo], [a, y - cae - .22, vuelo], [b, y - cae - .22, vuelo], [b, y - cae, vuelo], tinte(k, .88))
    }
    return
  }
  // Los postes quedan junto al muro para no estorbar en la acera.
  for (const a of [a0 + .05, a1 - .05]) line(a, y - cae - .5, a, y - cae, .08, .04, 0x77736b)
}

// ---------------------------------------------------------------------
// Mercadería arrimada al muro: nada pasa de 0,6 m sobre la acera.
// ---------------------------------------------------------------------
const listas = [[0x3b78c4, 0xe9edf2], [0xb7323a, 0xf0e4d8], [0x2f8fa3, 0xe6f0f0], [0x4b57a5, 0xd8b24a], [0x7a3f7d, 0xe8dfe6]]
const mercancias = {
  // Colchones apoyados de canto, con sus listas.
  c(g, detalle, a0, a1, h) {
    const n = Math.max(1, Math.round((a1 - a0) / .95))
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + .5) * (a1 - a0) / n, b = (a1 - a0) / n * .94, [c, k] = listas[Math.floor(g.r() * 5)], t = h * (.86 + g.r() * .18)
      if (!detalle) g.quad([a - b / 2, .13, .52], [a + b / 2, .13, .52], [a + b / 2, t, .16], [a - b / 2, t, .16], c)
      else for (let j = 0; j < 4; j++) { const x = a - b / 2 + (j + .6) * b / 4; g.quad([x, .15, .535], [x + b * .09, .15, .535], [x + b * .09, t - .02, .175], [x, t - .02, .175], k) }
      if (!detalle) g.quad([a + b / 2, .13, .52], [a + b / 2, .13, .3], [a + b / 2, t, .02], [a + b / 2, t, .16], tinte(c, .7))
    }
  },
  // Mesas, catres, repisas y roperos.
  m({ box, r }, detalle, a0, a1, h) {
    for (let a = a0; a < a1 - .5;) {
      const b = Math.min(a1 - a, .8 + r() * .7), t = r(), c = [0xa8673c, 0xc08a56, 0x8a4a2f, 0xd9b98c, 0xefe6d6][Math.floor(r() * 5)], x = a + b / 2
      if (t < .4) {
        const k = Math.min(h, 1.2 + r() * .7)
        if (!detalle) { box(x, .13 + k / 2, .2, b - .1, k, .34, tinte(c, .55)); for (const s of lados) box(x + s * (b / 2 - .07), .13 + k / 2, .28, .05, k, .42, c) }
        else for (let j = 0; j <= 4; j++) box(x, .15 + j * k / 4, .3, b - .1, .04, .42, c)
      } else if (!detalle) {
        box(x, .13 + .72, .32, b - .1, .06, .5, c)
        for (const s of lados) for (const d of [.12, .52]) box(x + s * (b / 2 - .12), .13 + .35, d, .06, .7, .06, tinte(c, .85))
        if (t > .7) box(x, 1.15, .3, b * .7, .5, .36, tinte(c, .9))
      }
      a += b
    }
  },
  // Colgadores de ropa, mallas o plásticos.
  r({ box, panel, r }, detalle, a0, a1, h) {
    for (let a = a0; a < a1 - .4; a += .95) {
      const b = Math.min(.9, a1 - a), x = a + b / 2
      if (!detalle) panel(x, .3 + h / 2, .3, b, h - .1, [0x7d2f44, 0x2f4c78, 0xb9a27e, 0x406a58, 0x8a5a86][Math.floor(r() * 5)], 'ropa')
      else { box(x, .3 + h, .3, b, .04, .04, 0x8a8a86); for (const s of lados) box(x + s * b / 2, .13 + h / 2, .3, .035, h, .035, 0x8a8a86) }
    }
  },
  // Bultos, sacos y cajas.
  b({ box, r }, detalle, a0, a1, h) {
    if (detalle) return
    for (let a = a0; a < a1 - .3; a += .62) {
      const n = Math.max(1, Math.round(h / .45))
      for (let j = 0; j < n - (r() < .4 ? 1 : 0); j++) box(a + .31 + (r() - .5) * .08, .13 + .21 + j * .42, .3, .56, .4, .46, [0xb98d5c, 0xe3dccb, 0x9a6f45, 0x5f86a8, 0xd0b48b, 0x8b3a35][Math.floor(r() * 6)])
    }
  },
  // Puesto de fruta, verdura o comida: mesa y género.
  v({ box, panel, r }, detalle, a0, a1) {
    const x = (a0 + a1) / 2, b = a1 - a0
    if (!detalle) { box(x, .5, .3, b, .74, .5, 0x6f8aa0); panel(x, .5, .556, b, .74, [0xb7373a, 0x3b6fa8, 0xd2c8b4][Math.floor(r() * 3)]) } else for (let a = a0 + .2; a < a1 - .1; a += .36) box(a, .98, .3, .32, .2, .42, [0xd98a2b, 0xb23a2c, 0x7f9a3e, 0xe0c04a, 0xe8e0cf][Math.floor(r() * 5)])
  },
  // Llantas y repuestos.
  l({ ring, r }, detalle, a0, a1, h) {
    for (let a = a0 + .34; a < a1 - .2; a += .7) for (let j = 0; j * .66 + .6 < h + .2; j++) if (detalle) ring(a, .47 + j * .66, .34, .13, .13, .06, 0x9a9a98, 10); else if (r() > .12) ring(a, .47 + j * .66, .33, .17, .17, .17, 0x242424, 12)
  },
  // Quincalla y plásticos colgados de la puerta y arrimados al zócalo.
  x({ box, panel, round, r }, detalle, a0, a1, h) {
    const tono = () => [0xb8433f, 0x2d6f9f, 0xcf9a3a, 0x3d7d57, 0xd8d3c4, 0x4a4a52, 0xc06a35, 0x7f8f9a][Math.floor(r() * 8)]
    for (let a = a0; a < a1 - .25; a += .5) {
      const x = a + .25, t = r(), y = .13 + .2 + r() * .25
      if (!detalle) { if (t < .55) round(x, .13, y + .3, .32, .19, tono(), .22, 7); else box(x, y, .3, .42, y * 1.6, .4, tono()) }
      else if (h > 1.2) for (let k = 0; k < 3; k++) if (r() > .3) panel(x + (k - 1) * .16, h + .15 - r() * .35, .2 + .04 * k, .13, .3 + r() * .5, tono())
    }
  },
}

// Rótulo: ['TEXTO|SEGUNDA LÍNEA', s0, s1, y0, y1, fondo, tinta, {d, p}].
// Con fondo nulo va pintado en el muro. '>TEXTO' es una banderola vertical.
function rotulo(g, detalle, X, Z, [txt, s0, s1, y0, y1, fondo, tinta = 0xf6f3ea, o = {}]) {
  const { box, label, panel } = g, a0 = X(s0)
  if (txt[0] === '>') {
    const y = (s1 + y0) / 2, h = y0 - s1, z = Z(s0, y) + .42
    if (!detalle) { box(a0, y, z, .1, h, .62, y1); return }
    for (const s of lados) label(txt.slice(1), a0 + s * .058, y, z, h * .92, .36, fondo, -s * Math.PI / 2, Math.PI / 2)
    return
  }
  const a1 = X(s1), z = o.d ?? Z((s0 + s1) / 2, y0), m = (a0 + a1) / 2, L = Math.abs(a1 - a0), h = y1 - y0, grueso = o.g ?? .12
  if (!detalle) { if (fondo != null) grueso ? box(m, (y0 + y1) / 2, z + grueso / 2 + .02, L, h, grueso, fondo) : panel(m, (y0 + y1) / 2, z + .03, L, h, fondo); return }
  const lineas = txt.split('|'), pesos = o.p ?? lineas.map(() => 1), S = pesos.reduce((a, b) => a + b, 0), d = z + (fondo == null || !grueso ? .038 : grueso + .03)
  let y = y1 - h * .08
  lineas.forEach((t, i) => { const k = h * .84 * pesos[i] / S; if (t) label(t, m, y - k / 2, d, L * .92, k * .74, o.t?.[i] ?? tinta); y -= k })
}

export function casaSe(g, detalle) {
  const { W, p, box, panel, mosaico, quad, line, railing, r } = g, [s0, s1] = p.s, f = W / (s1 - s0), X = (s) => (s - s0) * f
  const piezas = leer(p), vuelos = piezas.filter((t) => t[0] === 'U')
  const Z = (s, y) => { let z = 0; for (const [, [a, b, y0, y1, d]] of vuelos) if (s > a - .05 && s < b + .05 && y > y0 - .06 && y < y1) z = Math.max(z, d); return z }
  // Un cerco de ladrillo sólo cuenta si lleva un paño encima; suelto queda en su sitio.
  const lleva = (q, i) => piezas.some(([u, e], k) => k > i && u === '#' && Math.min(q[1], e[1]) > Math.max(q[0], e[0]) && Math.min(q[3], e[3]) > Math.max(q[2], e[2]))
  const fondos = escalonar(piezas.map(([t, q], i) => (t === '#' || (t === 'L' && lleva(q, i)) ? q : null)), .012)
  let i = 0
  for (const [t, q, c, o] of piezas) {
    const hundido = Math.max(0, (t === 'L' ? .008 : .012) - fondos[i])
    i++
    if (vanos[t]) {
      const [s, b, h, y0 = base(t)] = q
      vanos[t](g, detalle, X(s), y0, b * Math.min(1.04, f), h, c, o, Z(s, y0 + h / 2), i)
      continue
    }
    const a = X(q[0]), b = X(q[1]), m = (a + b) / 2, L = b - a
    if (t === '=') { if (!detalle) { const [, , y0, y1, d = .06] = q, z = Z((q[0] + q[1]) / 2, (y0 + y1) / 2); box(m, (y0 + y1) / 2, z + d / 2, L, y1 - y0, d, c ?? hueso) } }
    else if (t === '#') pano(g, detalle, a, b, q[2], q[3], c, o, (q[4] ?? Z((q[0] + q[1]) / 2, (q[2] + q[3]) / 2)) - hundido)
    else if (t === 'U') {
      if (detalle) continue
      const [, , y0, y1, d] = q, k = c ?? p.color, y = (y0 + y1) / 2, h = y1 - y0
      // El volumen queda detrás de su revestimiento y éste, detrás de los paños: con milímetros parpadean de lejos.
      box(m, y, (d - .02) / 2, L, h, d - .02, k)
      if (o.includes('l')) mosaico(m, y, d - .006, L, h, obra, 'ladrillo', 1.9, 1.9)
      else panel(m, y, d - .006, L, h, k, 'cemento')
      if (!o.includes('s')) box(m, y0 + .06, d / 2 + .02, L + .04, .12, d + .04, tinte(k, .86))
    } else if (t === 'L') { if (!detalle) estructura(g, a, b, q[2], q[3], q[4] ?? 1, q[5] ?? 2, c, o, Z((q[0] + q[1]) / 2, (q[2] + q[3]) / 2) - hundido) }
    else if (t === 'X') { if (!detalle) esperas(g, a, b, q[2] ?? g.H, q[3] ?? 3) }
    else if (t === '~') toldo(g, detalle, a, b, q[2], q[3] ?? .9, c, o)
    else if (t === '|') { if (detalle) railing(m, q[2], q[4] ?? Z((q[0] + q[1]) / 2, q[2] + .3) + .05, L, q[3], c ?? hierro) }
    else if (t === '/') { if (!detalle) line(a, q[1], X(q[2]), q[3], Z(q[0], q[1]) + .05, q[4] ?? .1, c ?? hueso) }
    else if (t === 'Y') {
      if (detalle) continue
      const z = q[4] ?? .01, k = o.includes('i') ? a : o.includes('d') ? b : m
      quad([a, q[2], z], [b, q[2], z], [k, q[3], z], [k, q[3], z], c ?? p.color)
      // Un hastial que rebasa la casa lleva detrás sus dos aguas: solo, es un cartón en la cornisa.
      if (z > -.5 && q[2] > g.H - .5 && q[3] - g.H > .8) {
        const f = -medianeras(g.w).dz * (b - a < 4 ? .6 : 1), agua = tinte(c ?? p.color, .82)
        if (f < -1) {
          for (const e of [a, b]) quad([e, q[2], z], [e, q[2], f], [k, q[3], f], [k, q[3], z], agua)
          quad([b, q[2], f], [a, q[2], f], [k, q[3], f], [k, q[3], f], c ?? p.color)
        }
      }
    } else if (t === 'W') {
      // Cuerpo que asoma detrás: s0, s1, alto, profundidad inicial y final; con !v, ventanas en sus cuatro caras.
      if (detalle) continue
      // En una manzana estrecha acaba antes de la fachada que mira a la calle de atrás.
      const tope = 1.5 - (g.w.limites?.manzana ?? 99), [, , h, d0] = q, d1 = Math.max(q[4], tope), k = c ?? 0xb5714f
      if (d0 - d1 < 2) continue
      for (const [x0, e0, x1, e1] of [[a, d0, b, d0], [b, d0, b, d1], [b, d1, a, d1], [a, d1, a, d0]]) {
        const w = Math.hypot(x1 - x0, e1 - e0), l = g.plano(x0, e0, x1, e1)
        if (o.includes('l')) l.mosaico(w / 2, h / 2, 0, w, h, obra, 'ladrillo', 2.4, 2.4)
        else l.panel(w / 2, h / 2, 0, w, h, k)
        // Torres del fondo: ventanas en sus caras y una línea por planta.
        if (o.includes('v')) for (let n = Math.max(1, Math.round(w / 3.4)), y = 4.3; y < h - 1.6; y += 2.75) {
          l.panel(w / 2, y - .5, .04, w, .14, tinte(k, .86))
          for (let i = 0; i < n; i++) l.panel((i + .5) * w / n, y + .65, .05, Math.min(1.6, w / n * .5), 1.3, 0xb9c6cc, 'visillo')
        }
      }
      quad([a, h, d0], [b, h, d0], [b, h, d1], [a, h, d1], tinte(0xb5aca0, .95))
    } else if (t === 'Q') {
      if (!detalle) { const [, R = .55, h = 1.3, d = -2.4, y = g.H] = q; g.round(a, y + .2, y + .2 + h, d, R, c ?? 0x2e3033, R, 10); g.round(a, y + .2 + h, y + .36 + h, d, R, c ?? 0x2e3033, .16, 10); box(a, y + .1, d, R * 1.8, .2, R * 1.8, hormigon) }
    } else if (t === '%') mercancias[o[0]]?.(g, detalle, a, b, q[2] ?? 1.7)
  }
  for (const x of p.t || []) rotulo(g, detalle, X, Z, x)
  if (!detalle && p.lad && g.H > 4) panel(W / 2, g.H - .04, .004, W, .08, hormigon)
  void r
}

// Paños pintados o aplacados sobre el muro.
function pano(g, detalle, a, b, y0, y1, c, o, z) {
  const { panel, mosaico, quad, r } = g, m = (a + b) / 2, y = (y0 + y1) / 2, L = b - a, h = y1 - y0
  if (!detalle) {
    if (o.includes('l')) mosaico(m, y, z + .012, L, h, c ?? obra, 'ladrillo', 1.9, 1.9)
    else if (o.includes('p')) mosaico(m, y, z + .012, L, h, c ?? 0xb5a88f, 'piedra', 2.3, 1.15)
    // Mampostería de bloques desiguales.
    else if (o.includes('s')) sillares(g, a, b, y0, h, [.84, .93, 1, 1.06, 1.12].map((k) => tinte(c ?? 0xb5a88f, k)), z + .012, .43)
    else if (o.includes('d')) return
    else panel(m, y, z + .012, L, h, c ?? hueso, o.includes('a') ? 'azulejos' : undefined)
    return
  }
  const k = tinte(c ?? hueso, .72)
  if (o.includes('c') || o.includes('h')) for (let t = .45; t < h - .1; t += .45) panel(m, y0 + t, z + .018, L, .022, k)
  if (o.includes('c') || o.includes('v')) for (let t = .6; t < L - .1; t += .6) panel(a + t, y, z + .018, .022, h, k)
  if (o.includes('d')) for (let i = 0, n = Math.min(60, Math.round(L * h * 1.6)); i < n; i++) {
    const x = a + r() * L, t = y0 + r() * h, u = .1 + r() * .3, v = .06 + r() * .2, e = () => (r() - .5) * .14
    quad([Math.max(a, x - u + e()), Math.max(y0, t - v), z + .02], [Math.min(b, x + u + e()), Math.max(y0, t - v + e()), z + .02], [Math.min(b, x + u), Math.min(y1, t + v), z + .02], [Math.max(a, x - u), Math.min(y1, t + v + e()), z + .02], c ?? 0xa08b72)
  }
}

export const piezasSureste = { casaSe }
