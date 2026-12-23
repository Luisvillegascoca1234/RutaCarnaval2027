// Montaje de las tiendas de la calle Bolívar con las piezas de bolivarGeneros.
// Cada una tiene su vano remetido entre pilares de revoque, zócalo, dintel y
// uno o varios paños: vitrina con marco, interior abierto, persiana o puerta.
import { random } from './path'
import { celdas, afiches, LADO } from './bolivarGeneros'

export const PISO = 0.1, DINTEL = 2.5, CORNISA = 3.423
const fondo = 0.06, pilar = 0.15, cabezal = 0.262
const surtido = {
  phone: { doble: 'phoneIn', vitrinas: ['phoneA', 'phoneB', 'phoneC'] },
  shoes: { doble: 'shoeIn', vitrinas: ['shoeA', 'shoeB', 'shoeC'] },
  tops: { doble: 'clothIn', vitrinas: ['manB', 'railA', 'kids', 'bags', 'folded'] },
  racks: { doble: 'clothIn', vitrinas: ['railA', 'folded', 'telas', 'suits'] },
  mannequins: { vitrinas: ['manA', 'manB', 'suits', 'railA'] },
  pharmacy: { doble: 'pharmIn', vitrinas: ['pharmA'] },
  photo: { sala: ['deskIn'], vitrinas: ['photo', 'phoneA'] },
  optic: { sala: ['opticIn'], vitrinas: ['optic'] },
  snacks: { sala: ['dinerIn'], vitrinas: ['snacks'] },
  diner: { sala: ['dinerIn'], vitrinas: ['snacks'] },
  banco: { sala: ['deskIn'] },
  kidshoes: { doble: 'shoeIn', vitrinas: ['shoeB'] },
  desk: { sala: ['deskIn'], vitrinas: ['paper'] },
  paper: { vitrinas: ['paper'] },
  hogar: { vitrinas: ['hogar'] },
  bags: { vitrinas: ['bags'] },
  kids: { vitrinas: ['kids'] },
  telas: { vitrinas: ['telas'] },
  window: { vitrinas: ['bags', 'hogar', 'telas', 'kids', 'manB', 'folded'] },
  lobby: { sala: ['lobby', 'gallery'] },
  arch: { sala: ['gallery'] },
  half: { vitrinas: ['shoeB', 'folded', 'railA', 'shoeC'] },
}
const cerrados = { wood: 'doorWood', redDoor: 'doorWood', gate: 'garage', metal: 'garage', shut: 'shut' }
// Casas de sillería fingida: llaga cada 45 cm, sólo en los macizos.
const llagas = new Set([1985, 1896, 1901, -1896, 1999, 2004, -1999, 1763, 1829])
// Una puerta de madera no pasa de 1,9 m: lo que sobra del local es muro.
export function anchoVano(ancho, clase) {
  const b = ancho * 0.826
  if (clase === 'wood' || clase === 'redDoor') return Math.min(b, 1.86)
  return clase === 'gate' || clase === 'metal' ? Math.min(b, 3.1) : b
}
const oscuro = (c, k) => [((c >> 16) & 255) * k, ((c >> 8) & 255) * k, (c & 255) * k].reduce((a, v) => (a << 8) | Math.min(255, Math.round(v)), 0)

// Piezas fuera de los locales: rellenos tras una reja y el frente de un puesto.
const sueltas = {
  1884: [0, 1, 2, 3].flatMap((i) => [-1, 1].map((k) => [['photo', 'hogar', 'bags', 'telas', 'optic', 'paper', 'shoeA', 'hogar'][2 * i + (k > 0 ? 1 : 0)], (i + 0.5) / 4, k * 0.71, 0.5, 0.66, 1.42, 2.36])),
  '-1857': [['snacks', 0.941, 0, 0.135, 1.402, 1.57, 1.16, { u: [0.5, 1], v: [0.42, 0.93] }]],
}
export function montarSueltas(m, W, pon) {
  if (!sueltas[m]) return
  const { pano } = piezas(pon)
  for (const [s, t, dx, y, d, b, h, corte] of sueltas[m]) pano(s, W * (0.5 - t) - dx, y, d, b, h, 0xffffff, corte)
}

// pon(puntos, uv, color): cuatro esquinas en metros locales (x a la izquierda,
// y hacia arriba, d hacia la calle), en el orden abajo-izquierda y antihorario.
function piezas(pon) {
  function pano(s, x, y, d, b, h, tinte = 0xffffff, { u = [0, 1], v = [0, 1], espejo = false } = {}) {
    const [cx, cy, cw, ch] = celdas[s], q = 1.6
    let [a, c] = [cx + q + (cw - 2 * q) * u[0], cx + q + (cw - 2 * q) * u[1]]
    if (espejo) [a, c] = [c, a]
    const e = cy + ch - q - (ch - 2 * q) * v[0], f = cy + ch - q - (ch - 2 * q) * v[1]
    pon([[x + b / 2, y, d], [x - b / 2, y, d], [x - b / 2, y + h, d], [x + b / 2, y + h, d]], [a / LADO, e / LADO, c / LADO, f / LADO], tinte)
  }
  // Canto lateral en x, de d0 a d1. mira: +1 hacia la izquierda, -1 a la derecha.
  function canto(s, x, y, h, d0, d1, mira, tinte) {
    const [cx, cy, cw, ch] = celdas[s], uv = [(cx + 4) / LADO, (cy + ch - 4) / LADO, (cx + Math.min(cw - 4, 30)) / LADO, (cy + 4) / LADO]
    const [a, b] = mira > 0 ? [d0, d1] : [d1, d0]
    pon([[x, y, a], [x, y, b], [x, y + h, b], [x, y + h, a]], uv, tinte)
  }
  function plano(s, x, y, b, d0, d1, arriba, tinte) {
    const [cx, cy, cw, ch] = celdas[s], uv = [(cx + 4) / LADO, (cy + ch - 4) / LADO, (cx + cw - 4) / LADO, (cy + ch - 26) / LADO]
    const [p, q] = arriba ? [d1, d0] : [d0, d1]
    pon([[x + b / 2, y, p], [x - b / 2, y, p], [x - b / 2, y, q], [x + b / 2, y, q]], uv, tinte)
  }
  return { pano, canto, plano }
}
export function montarTiendas(lote, W, pon) {
  const [m, muro, ...locales] = lote
  const r = random(Math.abs(m) * 131 + (m < 0 ? 77 : 0) + 5)
  for (let i = 0; i < 5; i++) r()
  const { pano, canto, plano } = piezas(pon)
  function liston(s, x, y, b, h, d, tinte, base = fondo) {
    pano(s, x, y, d, b, h, tinte)
    if (h > b) for (const k of [-1, 1]) canto(s, x + (k * b) / 2, y, h, base, d, k, oscuro(tinte, 0.82))
    else plano(s, x, y + h, b, base, d, true, tinte), plano(s, x, y, b, base, d, false, oscuro(tinte, 0.6))
  }
  // Revoque a escala: el muro toma trozos distintos de la celda y la espeja.
  function revoque(x0, x1, y0, y1, d, tinte, viejo) {
    let x = x0, giro = r() > 0.5
    const s = viejo ? 'plasterB' : 'plasterA'
    while (x - x1 > 0.01) {
      const b = Math.min(1.5, x - x1), k = b / 1.6, a = r() * (1 - k)
      const bajo = y0 < 1
      pano(s, x - b / 2, y0, d, b, y1 - y0, tinte, { u: [a, a + k], v: bajo ? [0, (y1 - y0) / 2.42] : [0.42, 0.42 + (y1 - y0) / 2.4], espejo: giro })
      giro = !giro
      x -= b
    }
  }
  const X = (t) => W * (0.5 - t)
  const piedra = Math.abs(m) % 10 < 7, viejo = Math.abs(m) % 3 !== 1
  let t = 0
  const usados = []
  const elige = (a) => {
    const libres = a.filter((s) => !usados.includes(s)), l = libres.length ? libres : a.filter((s) => s !== usados[usados.length - 1])
    const s = (l.length ? l : a)[Math.floor(r() * (l.length || a.length))]
    usados.push(s)
    return s
  }
  locales.forEach(([f, titulo, clase, tono, propia], n) => {
    const x0 = X(t), x1 = X(t + f), c = (x0 + x1) / 2, luz = propia ?? anchoVano(W * f, clase), a = c + luz / 2, b = c - luz / 2
    t += f
    const compania = clase === 'phone' && titulo ? tono : 0
    const pinta = clase === 'redDoor' ? tono : compania && compania !== 0xeee9db ? compania : muro
    // Pilares con zócalo. El color del inquilino llega sólo hasta el dintel.
    for (const [p, q] of [[x0, a], [b, x1]]) {
      if (p - q < 0.02) continue
      revoque(p, q, PISO, DINTEL, pilar, pinta, viejo)
      const alto = piedra ? 0.52 : 0.4, s = piedra ? 'piedra' : 'azulejo', w = p - q, u = r() * Math.max(0, 1 - w / 2.4)
      pano(s, (p + q) / 2, PISO, pilar + 0.022, w, alto, piedra ? 0xf2ece2 : oscuro(tono === muro ? 0xc9b59a : tono, 1), { u: [u, u + w / (piedra ? 2.4 : 1.6)].map((v) => Math.min(1, v)), v: [0, alto / 0.8] })
      plano('liso', (p + q) / 2, PISO + alto, w, pilar, pilar + 0.022, true, 0xb9b1a4)
      if (llagas.has(m))
        for (let y = PISO + alto + 0.36; y < DINTEL - 0.1; y += 0.45) {
          pano('liso', (p + q) / 2, y, pilar + 0.003, w, 0.021, oscuro(pinta, 0.42))
          pano('liso', (p + q) / 2, y - 0.011, pilar + 0.003, w, 0.011, oscuro(pinta, 1.3))
        }
      // Afiches y avisos pegados, cada uno a su altura.
      if (w > 0.42 && !compania && r() < (m === 1985 ? 0.95 : 0.44)) {
        const k = w > 0.85 ? 2 : 1
        for (let j = 0; j < k; j++) {
          const e = 0.3 + r() * 0.08
          pano('afiche' + Math.floor(r() * afiches), (p + q) / 2 + (k > 1 ? (j - 0.5) * 0.4 : (r() - 0.5) * (w - e) * 0.6), 1.12 + r() * 0.42, pilar + 0.006 + j * 0.002, e, e * 1.45, 0xe9e4da)
        }
      }
    }
    // Jambas y cielo del vano.
    for (const [x, k] of [[a, -1], [b, 1]]) canto('plasterA', x, PISO, DINTEL - PISO, fondo, pilar, k, oscuro(pinta, 0.8))
    plano('liso', c, DINTEL, luz, fondo, pilar, false, oscuro(muro, 0.5))
    plano('liso', c, DINTEL, W * f, pilar, cabezal, false, oscuro(muro, 0.55))
    revoque(x0, x1, DINTEL, CORNISA, cabezal, titulo && clase !== 'wood' ? tono : clase === 'redDoor' ? tono : muro, false)
    const alto = DINTEL - PISO
    if (cerrados[clase]) {
      const cortina = clase === 'shut'
      const s = cortina ? elige(['shutA', 'shutB', 'shutC']) : cerrados[clase]
      const tinte = clase === 'redDoor' ? 0xc4483f : clase === 'wood' ? [0xffffff, 0xd8a27e, 0xa9684a, 0xf3e0c4][Math.floor(r() * 4)] : cortina ? oscuro(tono, 1.3) : clase === 'metal' ? 0xa9b0ae : oscuro(tono === 0x91887b ? 0xc4c6c2 : tono, 1.25)
      const k = cortina && luz > 2.35 ? 2 : 1, w = luz / k
      for (let i = 0; i < k; i++) pano(s, a - w * (i + 0.5), PISO, fondo, w, alto - (cortina ? 0.2 : 0), tinte, { espejo: cortina && (i % 2 === 1 || r() > 0.6) })
      if (cortina) {
        pano('rollo', c, DINTEL - 0.2, fondo + 0.07, luz, 0.2, tinte)
        plano('liso', c, DINTEL - 0.2, luz, fondo, fondo + 0.07, false, 0x3b3835)
      }
      if (k > 1) liston('metal', c, PISO, 0.09, alto, fondo + 0.05, 0x8b8880)
      return
    }
    const plan = surtido[clase] ?? surtido.window
    let paños = []
    if (plan.doble) {
      const mitad = { s: plan.doble, u: r() > 0.5 ? [0, 0.5] : [0.5, 1] }
      if (luz < 1.35) paños = [[luz, r() > 0.4 ? { s: elige(plan.vitrinas) } : mitad]]
      else if (luz < 2.5) {
        const v = [luz * 0.48, { s: elige(plan.vitrinas) }], q = [luz * 0.52, mitad]
        paños = r() > 0.5 ? [v, q] : [q, v]
      } else if (luz < 3.6 && !titulo && r() > 0.45) {
        const q = [luz * 0.42, mitad]
        paños = [[luz * 0.29, { s: elige(plan.vitrinas) }], q, [luz * 0.29, { s: elige(plan.vitrinas) }]]
      } else {
        const sobra = Math.max(0, luz - Math.min(3.5, luz > 3.7 ? luz * 0.62 : luz)), k = Math.round(sobra / 1.35)
        paños = [[luz - (k ? sobra : 0), { s: plan.doble }]]
        for (let i = 0; i < k; i++) (i % 2 ? paños.unshift([sobra / k, { s: elige(plan.vitrinas) }]) : paños.push([sobra / k, { s: elige(plan.vitrinas) }]))
      }
    } else {
      const k = Math.max(1, Math.round(luz / 1.55)), centro = plan.sala ? Math.floor(k / 2) : -1
      for (let i = 0; i < k; i++) {
        const abierto = plan.sala && (i === centro || !plan.vitrinas)
        paños.push([luz / k, { s: elige(abierto ? plan.sala : plan.vitrinas), sala: abierto }])
      }
    }
    // Marco: madera, aluminio o fierro pintado, igual en todo el local.
    const [perfil, marco] = [['metal', 0xd5d7d3], ['metal', 0x4b4a48], ['madera', 0xa8683f], ['metal', 0x8f3a30], ['metal', 0x3f6f8c]][Math.floor(r() * 5)]
    const persiana = clase === 'half' ? 0.72 + r() * 0.62 : 0
    let x = a
    paños.forEach(([w, { s, u, sala }], i) => {
      if (!u && !sala && w < 1.2 && !s.endsWith('In')) {
        const k = w / 1.6 + 0.08, q = r() * (1 - k)
        u = [q, q + k]
      }
      const e = x - w / 2, abierto = sala || s.endsWith('In') || s === 'lobby' || s === 'gallery'
      pano(s, e, PISO, fondo, w, alto - persiana, 0xffffff, { u, v: [0, 1 - persiana / alto], espejo: abierto ? (s === 'clothIn' || s === 'deskIn') && r() > 0.5 : /^(shoe|man|suits|hogar|bags|telas)/.test(s) && s !== 'shoeA' && s !== 'shoeC' && s !== 'bags' && s !== 'manA' && r() > 0.5 })
      if (!abierto) {
        liston(perfil, e, PISO, w, 0.085, fondo + 0.05, marco)
        if (!persiana) liston(perfil, e, 1.98, w, 0.05, fondo + 0.035, marco)
      }
      if (i) liston(perfil, x, PISO, 0.055, alto - persiana, fondo + 0.05, marco)
      x -= w
    })
    for (const k of [a - 0.02, b + 0.02]) liston(perfil, k, PISO, 0.05, alto, fondo + 0.045, marco)
    if (persiana) {
      const k = luz > 2.6 ? 2 : 1
      for (let i = 0; i < k; i++) pano('shutA', a - (luz / k) * (i + 0.5), DINTEL - persiana, fondo + 0.03, luz / k, persiana, oscuro(tono, 1.35), { v: [0, persiana / alto] })
      plano('liso', c, DINTEL - persiana, luz, fondo, fondo + 0.03, false, 0x2d2a28)
    } else {
      // Cortina recogida en su caja, a la vista como en las fotos.
      pano('rollo', c, DINTEL - 0.17, fondo + 0.06, luz, 0.17, [0xb9b2a6, 0x8a5a48, 0x9aa3a6, oscuro(tono, 1.2)][n % 4])
      plano('liso', c, DINTEL - 0.17, luz, fondo, fondo + 0.06, false, 0x2d2a28)
    }
  })
}
