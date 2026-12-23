// Montaje de las tiendas de la calle Bolívar con las piezas de bolivarGeneros.
// Cada una tiene su vano remetido entre pilares de revoque, zócalo, dintel y
// uno o varios paños: vitrina con marco, interior abierto, persiana o puerta.
import { random } from './path'
import { celdas, afiches, franjas, LADO, ALTO } from './bolivarGeneros'

export const PISO = 0.1, DINTEL = 2.5, CORNISA = 3.423
const fondo = 0.06, pilar = 0.15, cabezal = 0.262
const surtido = {
  phone: { doble: ['phoneIn', 'phoneIn2'], angosto: 'phoneIn3', vitrinas: ['phoneA', 'phoneB', 'phoneC'] },
  shoes: { doble: ['shoeIn'], vitrinas: ['shoeA', 'shoeB', 'shoeC'] },
  tops: { doble: ['clothIn', 'clothIn2'], angosto: 'clothIn3', vitrinas: ['manB', 'railA', 'kids', 'bags', 'folded', 'railB'] },
  racks: { doble: ['clothIn', 'clothIn2'], angosto: 'clothIn3', vitrinas: ['railA', 'folded', 'telas', 'suits', 'railB', 'bags2'] },
  sport: { doble: ['shoeIn'], angosto: 'clothIn3', vitrinas: ['sport', 'shoeB'] },
  mannequins: { vitrinas: ['manA', 'manB', 'suits', 'railA', 'railB'] },
  pharmacy: { doble: ['pharmIn'], vitrinas: ['pharmA'] },
  photo: { sala: ['deskIn2', 'deskIn'], vitrinas: ['photo', 'phoneA'] },
  optic: { sala: ['opticIn'], vitrinas: ['optic'] },
  snacks: { sala: ['dinerIn'], vitrinas: ['snacks'] },
  diner: { sala: ['dinerIn'], vitrinas: ['snacks'] },
  banco: { sala: ['bankIn', 'deskIn', 'deskIn2'] },
  kidshoes: { doble: ['shoeIn'], vitrinas: ['shoeB'] },
  desk: { sala: ['deskIn', 'deskIn2'], vitrinas: ['paper', 'paper2'] },
  paper: { vitrinas: ['paper2', 'paper'] },
  hogar: { vitrinas: ['hogar', 'hogar2'] },
  audio: { vitrinas: ['audio'] },
  bags: { vitrinas: ['bags', 'bags2'] },
  kids: { vitrinas: ['kids'] },
  telas: { vitrinas: ['telas'] },
  window: { vitrinas: ['bags', 'hogar', 'telas', 'kids', 'manB', 'folded', 'bags2', 'hogar2', 'railB'] },
  lobby: { sala: ['lobby', 'gallery'] },
  arch: { sala: ['gallery'], vitrinas: ['telas', 'bags', 'manB', 'hogar', 'kids', 'railA'] },
  media: { vitrinas: ['phoneA', 'phoneC', 'phoneB'] },
  half: { vitrinas: ['shoeB', 'folded', 'railA', 'shoeC', 'bags2', 'sport'] },
}
// Vitrinas con letras o números más arriba del zócalo: no se espejan.
const escritas = new Set(['folded', 'sport', 'snacks', 'manA', 'bags2', 'phoneA', 'phoneB', 'phoneC', 'clothIn2'])
// Interiores sin letras: al repetirse se ven del otro lado.
const espejables = new Set(['clothIn', 'clothIn3', 'deskIn', 'deskIn2', 'bankIn', 'phoneIn2', 'phoneIn3', 'shoeIn', 'lobby', 'doorB', 'doorWood'])
// Tiendas del colegio: ventana sobre un antepecho pintado.
const antepechos = new Map([[-1963, 0x6b352f], [-1950, 0x6b352f]])
// Dónde se usó cada vano por última vez, para no repetirlo en la misma cuadra.
const puestos = new Map(), lado = new Map()
export const vaciarReparto = () => (puestos.clear(), lado.clear())
const gira = (s) => espejables.has(s) && lado.set(s, !lado.get(s)).get(s)
const lugar = (m) => (m < 0 ? -1e5 : 1e5) + (Math.abs(m) > 5000 ? 9000 + (Math.abs(m) - 5000) * 11 : Math.abs(m))
const lejos = (s, donde) => Math.min(...(puestos.get(s) || []).map((p) => Math.abs(p - donde)), 1e4)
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
  // Tablero de avisos delante del Miguel Arcángel.
  '-1752': [['afiche3', 0.087, 2.85, 1.53, 0.846, 0.3, 0.435], ['afiche8', 0.087, 2.5, 1.5, 0.847, 0.3, 0.435], ['afiche6', 0.087, 2.83, 0.97, 0.848, 0.3, 0.435], ['afiche5', 0.087, 2.49, 0.99, 0.846, 0.3, 0.435]],
  '-1857': [['snacks', 0.941, 0, 0.135, 1.402, 1.57, 1.16, { u: [0.5, 1], v: [0.42, 0.93] }]],
}
export function montarSueltas(m, W, pon) {
  if (!sueltas[m]) return
  const { pano } = piezas(pon)
  for (const [s, t, dx, y, d, b, h, corte] of sueltas[m]) pano(s, W * (0.5 - t) - dx, y, d, b, h, 0xffffff, corte)
}

// pon(puntos, uv, color): cuatro esquinas en metros locales (x a la izquierda,
// y hacia arriba, d hacia la calle), en el orden abajo-izquierda y antihorario.
export function piezas(pon) {
  function pano(s, x, y, d, b, h, tinte = 0xffffff, { u = [0, 1], v = [0, 1], espejo = false } = {}) {
    const [cx, cy, cw, ch] = celdas[s], q = 1.6
    let [a, c] = [cx + q + (cw - 2 * q) * u[0], cx + q + (cw - 2 * q) * u[1]]
    if (espejo) [a, c] = [c, a]
    const e = cy + ch - q - (ch - 2 * q) * v[0], f = cy + ch - q - (ch - 2 * q) * v[1]
    pon([[x + b / 2, y, d], [x - b / 2, y, d], [x - b / 2, y + h, d], [x + b / 2, y + h, d]], [a / LADO, e / ALTO, c / LADO, f / ALTO], tinte)
  }
  // Canto lateral en x, de d0 a d1. mira: +1 hacia la izquierda, -1 a la derecha.
  function canto(s, x, y, h, d0, d1, mira, tinte) {
    const [cx, cy, cw, ch] = celdas[s], uv = [(cx + 4) / LADO, (cy + ch - 4) / ALTO, (cx + Math.min(cw - 4, 30)) / LADO, (cy + 4) / ALTO]
    const [a, b] = mira > 0 ? [d0, d1] : [d1, d0]
    pon([[x, y, a], [x, y, b], [x, y + h, b], [x, y + h, a]], uv, tinte)
  }
  function plano(s, x, y, b, d0, d1, arriba, tinte) {
    const [cx, cy, cw, ch] = celdas[s], uv = [(cx + 4) / LADO, (cy + ch - 4) / ALTO, (cx + cw - 4) / LADO, (cy + ch - 26) / ALTO]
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
  const piedra = llagas.has(m) || Math.abs(m) % 10 < 7, viejo = Math.abs(m) % 3 !== 1
  let t = 0
  const donde = lugar(m), antepecho = antepechos.get(m)
  const apunta = (s) => { if (!puestos.has(s)) puestos.set(s, []); puestos.get(s).push(donde + t * 3) }
  const elige = (a) => {
    const d = a.map((s) => Math.min(45, lejos(s, donde))), alto = Math.max(...d), l = a.filter((s, i) => d[i] === alto)
    const s = l[Math.floor(r() * l.length)]
    apunta(s)
    return s
  }
  const vitrina = (a) => {
    const n = new Map(a.map((s) => [s, lejos(s, donde) < 45])), s = elige(a)
    return { s, otra: n.get(s) }
  }
  // Media tienda: un costado de un interior ancho, o uno angosto entero.
  const media = (plan) => {
    const l = plan.doble.flatMap((s) => [[s + '<', { s, u: [0, 0.5] }], [s + '>', { s, u: [0.5, 1] }]])
    if (plan.angosto) l.push([plan.angosto, { s: plan.angosto }])
    const d = l.map(([k, { s }]) => Math.min(45, lejos(k, donde), lejos(s, donde))), alto = Math.max(...d), o = l.filter((q, i) => d[i] === alto)
    const [k, q] = o[Math.floor(r() * o.length)]
    apunta(k)
    return q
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
      const alto = antepecho ? 0.72 : piedra ? 0.52 : 0.4, s = antepecho ? 'plasterB' : piedra ? 'piedra' : 'azulejo', w = p - q, u = r() * Math.max(0, 1 - w / 2.4)
      pano(s, (p + q) / 2, PISO, pilar + 0.022, w, alto, antepecho ?? (piedra ? 0xf2ece2 : oscuro(tono === muro ? 0xc9b59a : tono, 1)), { u: [u, u + w / (piedra ? 2.4 : 1.6)].map((v) => Math.min(1, v)), v: [0, alto / 0.8] })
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
      const s = elige(cortina ? ['shutA', 'shutB', 'shutC'] : clase === 'wood' ? ['doorWood', 'doorB'] : [cerrados[clase]])
      const tinte = clase === 'redDoor' ? 0xc4483f : clase === 'wood' ? [0xffffff, 0xd8a27e, 0xa9684a, 0xf3e0c4][Math.floor(r() * 4)] : cortina ? oscuro(tono, 1.3) : clase === 'metal' ? 0xa9b0ae : oscuro(tono === 0x91887b ? 0xc4c6c2 : tono, 1.25)
      const k = cortina && luz > 2.35 ? 2 : 1, w = luz / k
      for (let i = 0; i < k; i++) pano(s, a - w * (i + 0.5), PISO, fondo, w, alto - (cortina ? 0.2 : 0), tinte, { espejo: cortina ? i % 2 === 1 || r() > 0.6 : gira(s) })
      if (cortina) {
        pano('rollo', c, DINTEL - 0.2, fondo + 0.07, luz, 0.2, tinte)
        plano('liso', c, DINTEL - 0.2, luz, fondo, fondo + 0.07, false, 0x3b3835)
      }
      if (k > 1) liston('metal', c, PISO, 0.09, alto, fondo + 0.05, 0x8b8880)
      return
    }
    const plan = (clase === 'half' && /tigo|VIVA|entel/i.test(titulo) ? surtido.media : surtido[clase]) ?? surtido.window
    let paños = []
    if (plan.doble) {
      if (luz < 1.35) paños = [[luz, r() > 0.4 && !antepecho ? vitrina(plan.vitrinas) : media(plan)]]
      else if (luz < 2.5) {
        const v = [luz * 0.48, vitrina(plan.vitrinas)], q = [luz * 0.52, media(plan)]
        paños = r() > 0.5 ? [v, q] : [q, v]
      } else if (luz < 3.6 && !titulo && r() > 0.45) {
        const q = [luz * 0.42, media(plan)]
        paños = [[luz * 0.29, vitrina(plan.vitrinas)], q, [luz * 0.29, vitrina(plan.vitrinas)]]
      } else {
        const sobra = Math.max(0, luz - Math.min(3.5, luz > 3.7 ? luz * 0.62 : luz)), k = Math.round(sobra / 1.35)
        paños = [[luz - (k ? sobra : 0), vitrina(plan.doble)]]
        for (let i = 0; i < k; i++) (i % 2 ? paños.unshift([sobra / k, vitrina(plan.vitrinas)]) : paños.push([sobra / k, vitrina(plan.vitrinas)]))
      }
    } else {
      const k = Math.max(1, Math.round(luz / 1.55)), centro = plan.sala ? Math.floor(k / 2) : -1
      for (let i = 0; i < k; i++) {
        const abierto = plan.sala && (i === centro || !plan.vitrinas)
        paños.push([luz / k, { ...vitrina(abierto ? plan.sala : plan.vitrinas), sala: abierto }])
      }
    }
    // Marco: madera, aluminio o fierro pintado, igual en todo el local.
    const [perfil, marco] = [['metal', 0xd5d7d3], ['metal', 0x4b4a48], ['madera', 0xa8683f], ['metal', 0x8f3a30], ['metal', 0x3f6f8c]][Math.floor(r() * 5)]
    const persiana = clase === 'half' ? 0.72 + r() * 0.62 : 0
    let x = a
    paños.forEach(([w, { s, u, sala, otra: repetida }], i) => {
      if (!u && !sala && w < 1.2 && !s.endsWith('In')) {
        const k = w / 1.6 + 0.08, q = r() * (1 - k)
        u = [q, q + k]
      }
      const e = x - w / 2, abierto = sala || /In\d?$/.test(s) || s === 'lobby' || s === 'gallery'
      const otra = repetida && !abierto && s !== 'audio' && !escritas.has(s)
      const base = abierto ? 0 : antepecho ? 0.74 : otra ? 0.6 : 0
      const espejo = abierto ? gira(s) : otra
      if (s === 'audio') {
        const t = alto * 0.4
        for (const k of [0, 1])
          if ((i + k) % 2) for (const j of [-1, 1]) pano('parlantes', e - (j * w) / 4, PISO + t * k, fondo, w / 2, t, 0xffffff, { u: [0, 0.448], espejo: j > 0 })
          else pano('parlantes', e, PISO + t * k, fondo, w, t, 0xffffff, { u, espejo: k > 0 })
        pano('hogar2', e, PISO + 2 * t, fondo, w, alto - 2 * t, 0xffffff, { u, v: [0.765, 0.965] })
      } else pano(s, e, PISO + base, fondo, w, alto - persiana - base, 0xffffff, { u, v: [base / alto, 1 - persiana / alto], espejo })
      // La franja del fondo toma el color de la empresa.
      const f = franjas[s], empresa = compania === 0xeee9db ? 0x2c6fae : clase === 'banco' ? (tono === 0xeee9db ? 0xb3262b : tono) : compania
      if (f && (/^(phone|shoe)In$/.test(s) ? repetida : empresa)) {
        const [p, q] = u || [0, 1], j = Math.max(f[0], p), k = Math.min(f[1], q)
        let g0 = (j - p) / (q - p), g1 = (k - p) / (q - p)
        if (espejo) [g0, g1] = [1 - g1, 1 - g0]
        if (g1 > g0) pano('liso', e + w / 2 - (w * (g0 + g1)) / 2, PISO + alto * (1 - f[3]), fondo + 0.007, w * (g1 - g0), alto * (f[3] - f[2]), oscuro(empresa || [0xc24f2e, 0x2c7a6b, 0x6a4a86][n % 3], 0.86))
      }
      if (base) {
        const q = r() * 0.3
        pano(antepecho ? 'plasterB' : 'madera', e, PISO, fondo + 0.05, w, base, antepecho ?? [0xb98a62, 0x8a6a58, 0x9aa7a6, 0xc9b59a][Math.floor(r() * 4)], antepecho ? { u: [q, Math.min(1, q + w / 1.6)], v: [0, base / 2.4] } : {})
        plano('liso', e, PISO + base, w, fondo, fondo + 0.05, true, antepecho ? 0x9a8f86 : 0xd9cdbb)
      }
      if (!abierto) {
        liston(perfil, e, PISO + base, w, 0.085, fondo + 0.05, marco)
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
