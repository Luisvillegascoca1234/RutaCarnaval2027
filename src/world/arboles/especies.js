import { HOJA } from './atlas'
import { cruz, mezcla, Modelo, punto, resta, rumbo, suma, unidad } from './esqueleto'

const { sin, cos, PI, hypot, min, max, sqrt } = Math
const TAU = 2 * PI, AUREO = 2.39996
// Parte de los ramilletes de cada masa: de cerca, cada uno de más se paga caro.
const TUPIDO = 0.9

// Distancia desde o hasta la envolvente elíptica de la copa en la dirección d.
function hasta(o, d, c, radios) {
  const p = resta(o, c).map((v, i) => v / radios[i]), q = d.map((v, i) => v / radios[i])
  const a = punto(q, q), b = punto(p, q), e = punto(p, p) - 1
  return (-b + sqrt(max(0, b * b - a * e))) / a
}

// Nube de hojas sobre un elipsoide. La luz de cada ramillete depende de lo
// afuera y lo arriba que quede: masa oscura por dentro y borde claro.
function masa(m, c, radios, n, talla, { teselas, tono, copa, piso = -0.55, luz = 1, salida = 0.5, dentro = 0.62, prioridad = 0, claros = 0.12, escama = 0 }) {
  const giro = m.r() * TAU
  n = Math.round(n * m.calidad * TUPIDO)
  for (let i = 0; i < n; i++) {
    const y = piso + (1 - piso) * ((i + 0.5) / n), a = giro + i * AUREO + m.r() * 0.6, q = sqrt(max(0, 1 - y * y))
    const d = [q * cos(a), y, q * sin(a)], k = dentro + (1 - dentro) * sqrt(m.r())
    const p = [c[0] + d[0] * radios[0] * k, c[1] + d[1] * radios[1] * k, c[2] + d[2] * radios[2] * k]
    const fuera = unidad([d[0] / radios[0], d[1] / radios[1], d[2] / radios[2]])
    const global = unidad(resta(p, copa))
    const t = talla * m.entre(0.76, 1.2)
    let eje, ancho
    if (m.r() < escama) {
      // Tendido sobre la copa como una teja, con la punta algo levantada.
      const cara = unidad(suma(fuera, m.azar(), 0.55)), tira = suma(suma(m.azar(), [0, 1, 0], 0.7), global, 0.3)
      eje = unidad(suma(unidad(suma(tira, cara, -punto(tira, cara))), cara, 0.3))
      ancho = unidad(cruz(eje, cara))
    } else {
      // Asoma hacia fuera, girado al azar.
      eje = unidad(suma(suma(suma(fuera, m.azar(), 0.75), [0, 1, 0], 0.25), global, 0.3 * salida))
      ancho = unidad(cruz(eje, unidad(m.azar())))
    }
    const normal = unidad(suma(suma(mezcla(fuera, global, 0.45), [0, 1, 0], 0.35), m.azar(), 0.16))
    const brillo = luz * (0.42 + 0.4 * ((k - dentro) / (1 - dentro)) + 0.26 * max(0, d[1]) + 0.16 * max(0, global[1])) * m.entre(0.86, 1.14)
    m.hoja(p, ancho.map((v) => v * t * 0.5), eje.map((v) => v * t * 0.5), teselas[Math.floor(m.r() * teselas.length)],
      normal, m.r() < claros ? tono[1] : tono[0], brillo, prioridad + (1 - prioridad) * m.prioridad())
  }
}

// ——— Olmo desmochado ———
// El árbol de las aceras de Oruro: fuste grueso y brazos cortos con cabezas
// nudosas de tantas podas. En verano las varas se cargan de hoja y la copa se
// cierra; corte enseña los muñones recién podados, ya con su brote.
function olmo(m, o = {}) {
  const { alto = 6.6, fuste = 2.2, radio = 0.185, brazos = 4, largo = 1.15, abre = 0.8, ancho = 2.6, corte = 0, porte = 0, tono = [0x93ab58, 0xb4bf68] } = o
  const madera = 0xc6bbae
  const giro = m.r() * TAU, lean = rumbo(m.r() * TAU, 0), inclina = m.entre(0.08, 0.46)
  const eje = (t) => [lean[0] * inclina * t * t + 0.05 * sin(t * 5 + giro), -0.22 + (fuste + 0.22) * t, lean[2] * inclina * t * t + 0.05 * cos(t * 4 + giro)]
  // El brazo central continúa el fuste, así no queda corte en la cruz.
  const guia = m.arco(eje(1), suma([0, 1, 0], m.azar(), 0.24), largo * m.entre(0.65, 1), { n: 4, sube: 0.4 })
  const tronco = [...[0, 0.09, 0.2, 0.36, 0.54, 0.74, 0.9].map(eje), ...guia]
  const cruce = 0.72
  m.tubo(tronco, (t) => radio * (t < cruce ? 1.14 - 0.2 * min(1, t * 2.4) + 0.12 * max(0, t - 0.5) : 1.02 - 0.6 * min(1, (t - cruce) / 0.24) + 0.14 * max(0, t - 0.88) / 0.12), { lados: 11, tono: madera, raiz: 0.42, tapa: 0x9a8a76 })
  const punta = eje(1), centro = [punta[0] * 0.8, alto * 0.63, punta[2] * 0.8], radios = [ancho, alto * 0.37, ancho * 0.96]
  const cabezas = [[guia[4], guia.fin, radio * 0.5]], laterales = porte ? [[guia[1], rumbo(giro, 0.5)], [guia[2], rumbo(giro + 2.4, 0.5)], [guia[3], rumbo(giro + 4.4, 0.6)]] : []
  const nudo = (pts, r0, r1, dir) => {
    const punta = pts[pts.length - 1]
    if (corte) {
      // Muñón: la cicatriz de muchas podas engorda y se cierra redonda.
      const largo = pts.reduce((l, p, i) => l + (i && hypot(...resta(p, pts[i - 1]))), 1.9 * r1)
      m.tubo([...pts, ...[0.5, 1, 1.5, 1.9].map((k) => suma(punta, pts.fin, k * r1))], (t) => {
        const d = ((1 - t) * largo) / r1, bulto = 1.5 * sqrt(max(0.02, 1 - ((d - 1.1) / 1.25) ** 2))
        return max(r1 * (d < 1.1 ? 0 : 1) * (1 + (r0 / r1 - 1) * (1 - t)), r1 * bulto * (1 + 0.1 * sin(t * 90 + r0 * 99)))
      }, { lados: 9, tono: madera, tapa: 0x8a7762 })
      cabezas.push([suma(punta, pts.fin, r1), dir])
      return
    }
    m.tubo(pts, (t) => (t < 0.8 ? r0 + (r1 - r0) * (t / 0.8) : r1 * (1.8 - t)), { lados: 8, tono: madera })
    cabezas.push([punta, dir, r1 * 0.8])
  }
  for (let i = 0; i < brazos; i++) {
    const a = giro + (i * TAU) / brazos + m.entre(-0.3, 0.3), alza = PI / 2 - abre * m.entre(0.72, 1.24)
    const desde = suma(eje(m.entre(0.9, 0.985)), rumbo(a, 0), radio * 0.3)
    const l = largo * m.entre(0.76, 1.24), pts = m.arco(desde, rumbo(a, alza), l, { n: 5, sube: 0.62 + porte, tuerce: 0.13 })
    nudo(pts, radio * 0.66, radio * 0.47, pts.fin)
    // En el olmo alto las varas nacen también a lo largo de los brazos.
    if (porte) for (const k of [2, 3, 4]) laterales.push([pts[k], unidad(suma(suma(resta(pts[k], pts[k - 1]), rumbo(m.r() * TAU, 0.2), 0.5), rumbo(a, 0), 0.25))])
    if (m.r() < 0.72) {
      const b = a + (m.r() < 0.5 ? -1 : 1) * m.entre(0.55, 1.05), q = pts[2]
      const otro = m.arco(q, rumbo(b, alza * 0.8), l * m.entre(0.46, 0.8), { n: 4, sube: 0.7 + porte, tuerce: 0.14 })
      nudo(otro, radio * 0.46, radio * 0.36, otro.fin)
    }
  }

  // Racimos por toda la copa: uno oscuro por dentro y otro mayor, claro, encima.
  if (!corte) {
    const n = porte ? 19 : 16
    for (let i = 0; i < n; i++) {
      const y = -0.62 + (1.52 * (i + 0.5)) / n, a = giro + i * AUREO, q = sqrt(1 - y * y) * m.entre(0.6, 0.76), g = ancho * m.entre(0.34, 0.45)
      const c = suma(centro, [cos(a) * q * radios[0], y * 0.74 * radios[1], sin(a) * q * radios[2]])
      masa(m, c, [g * 0.7, g * 0.56, g * 0.7], 6, 0.84, { teselas: HOJA.menuda, tono, copa: centro, piso: -0.8, dentro: 0.2, luz: 0.72, claros: 0.05 })
      masa(m, c, [g, g * 0.8, g], 30, 0.64, { escama: 0.3, teselas: HOJA.menuda, tono, copa: centro, piso: -0.8, dentro: 0.46, luz: 0.97, salida: 1, claros: 0.2 })
    }
  }

  for (const [k, [p, dir, grueso]] of [...cabezas, ...laterales].entries()) {
    const lateral = k >= cabezas.length ? 0.42 : 1
    if (corte) {
      // De cada cabeza podada sale en unas semanas un penacho de brotes tiernos.
      for (let i = 0; i < 9 * m.calidad; i++) {
        const d = unidad(suma(suma(dir, m.azar(), 1.1), [0, 1, 0], 0.4)), l = 0.3 + 0.75 * m.r()
        m.tubo(m.arco(suma(p, d, radio * 0.4), d, l, { n: 3, sube: 0.5, tuerce: 0.13 }), [0.012, 0.009, 0.003], { lados: 3, tono: 0x8d8a5c, prioridad: m.prioridad(0.1), sombra: 0.8 })
      }
      const g = m.entre(0.5, 0.68), c = suma(suma(p, dir, 0.3), [0, 0.22, 0])
      masa(m, c, [g, g * 0.86, g], 34, 0.52, { escama: 0.15, teselas: HOJA.menuda, tono, copa: suma(centro, [0, -0.6, 0]), piso: -0.6, dentro: 0.25, luz: 1, salida: 1, claros: 0.3 })
      continue
    }
    // El brazo no acaba en un corte: sigue en una rama que se pierde en la
    // copa. Más allá de unos treinta metros no se distingue y se retira.
    if (grueso) {
      const d = unidad(suma(suma(dir, m.azar(), 0.24), [0, 1, 0], 0.14)), l = max(0.8, min(2.6, hasta(p, d, centro, radios) * 0.8))
      m.tubo(m.arco(suma(p, dir, -0.05), d, l, { n: 4, sube: 0.3, tuerce: 0.16 }), [grueso, grueso * 0.62, grueso * 0.3, 0.008], { lados: 5, tono: madera, prioridad: 0.32, sombra: 0.94 })
    }
    const tubos = Math.round(3 * lateral * m.calidad)
    for (let i = 0; i < tubos; i++) {
      const d = unidad(suma(suma(dir, m.azar(), 1.08), [0, 1, 0], 0.26 + 0.34 * porte))
      if (d[1] < -0.16) d[1] = -0.05
      const l = max(0.7, min(3, hasta(p, d, centro, radios)) * m.entre(0.6, 0.86)), u = unidad(d)
      m.tubo(m.arco(suma(p, u, 0.04), u, l * 0.94, { n: 4, sube: 0.34, tuerce: 0.07 }), [0.03, 0.02, 0.006], { lados: 3, tono: 0x9a8d78, prioridad: m.prioridad(0.45), sombra: 0.86 })
    }
  }
}

// ——— Varas desde el pie ———
// Pies múltiples sin desmochar, de copa alta y ligera con huecos de cielo.
function varal(m) {
  const pies = 3 + Math.floor(m.r() * 2), giro = m.r() * TAU, centro = [0, 4.5, 0], radios = [1.85, 2.75, 1.8], tono = [0xa0b36c, 0xc2c97c]
  for (let i = 0; i < pies; i++) {
    const a = giro + (i * TAU) / pies + m.entre(-0.3, 0.3), pts = m.arco([cos(a) * 0.09, -0.2, sin(a) * 0.09], rumbo(a, m.entre(1.16, 1.36)), m.entre(4.6, 5.8), { n: 8, sube: 0.24, tuerce: 0.06 })
    m.tubo(pts, [0.1, 0.082, 0.06, 0.038, 0.012], { lados: 7, tono: 0xb5a99a, raiz: 0.3 })
    for (let k = 2; k <= 8; k++) for (let j = 0; j < (k > 6 ? 1 : 2); j++) {
      const p = pts[k], b = a + k * 2.1 + j * 2.7 + m.r(), d = rumbo(b, m.entre(0.55, 1.05)), l = min(2.2, hasta(p, d, centro, radios)) * m.entre(0.6, 0.9)
      if (l < 0.3) continue
      const r = m.arco(p, d, l, { n: 4, sube: 0.3, tuerce: 0.1 }), g = m.entre(0.46, 0.66)
      m.tubo(r, [0.03 - k * 0.0022, 0.016, 0.004], { lados: 4, tono: 0xa89a84, prioridad: m.prioridad(0.3) })
      masa(m, r[4], [g, g * 0.92, g], 14, 0.56, { escama: 0.15, teselas: HOJA.menuda, tono, copa: centro, piso: -0.8, dentro: 0.25, luz: 0.95, salida: 1, claros: 0.25 })
      if (l > 1) masa(m, r[2], [g * 0.7, g * 0.6, g * 0.7], 5, 0.54, { teselas: HOJA.menuda, tono, copa: centro, dentro: 0.2, luz: 0.8 })
    }
  }
}

// ——— Pino ———
// Tronco alto con verticilos irregulares y almohadas de aguja separadas por
// huecos de cielo. Los viejos de la avenida La Paz (vieja) alzan la copa, la
// ensanchan y la cierran: dan sombra a media calzada.
function pino(m, { alto = 10.6, ancho = 2.8, desde = 0.24, ralo = 0, vieja = 0 } = {}) {
  const giro = m.r() * TAU, lean = rumbo(m.r() * TAU, 0), inclina = m.entre(0.1, 0.5)
  const eje = (t) => [lean[0] * inclina * t * t + 0.09 * sin(t * 4.2 + giro), -0.25 + (alto + 0.05) * t, lean[2] * inclina * t * t + 0.09 * cos(t * 3.6 + giro)]
  const tronco = Array.from({ length: 13 }, (_, i) => eje(i < 3 ? i * 0.035 : 0.07 + (0.9 * (i - 2)) / 10))
  m.tubo(tronco, (t) => (vieja ? 0.29 : 0.215) * (1.02 - t) ** 0.82 + 0.012, { lados: 11, tono: 0xb7a596, corteza: 1, raiz: 0.36 })
  const copa = [eje(0.6)[0], alto * 0.56, eje(0.6)[2]], tono = [0x7b9160, 0xa0a562]
  const pisos = vieja ? 9 : 10
  for (let i = 0; i < pisos; i++) {
    const t = desde + (0.95 - desde) * ((i + 0.3 * m.r()) / (pisos - 1)), n = i > 7 ? 4 : 5
    // Más ancho hacia un tercio de la copa y con algún brazo que se escapa.
    const s = (t - desde) / (0.955 - desde), perfil = vieja ? sin(min(1, 0.5 + s * 1.7) * PI * 0.5) * (1 - s ** 2.3 * 0.62) : sin(min(1, 0.3 + s * 1.5) * PI * 0.5) * (1 - s ** 2 * 0.82)
    for (let j = 0; j < n; j++) {
      if (m.r() < 0.1 + ralo) continue
      const a = giro + i * 2.1 + (j * TAU) / n + m.entre(-0.3, 0.3), l = ancho * perfil * m.entre(0.62, 1.18)
      const p = eje(t + m.entre(-0.008, 0.008)), r = m.arco(p, rumbo(a, m.entre(-0.14, 0.12) + s * 0.42), l, { n: 5, sube: 0.26, tuerce: 0.06 })
      m.tubo(r, [0.056 * (1.15 - s), 0.036 * (1.1 - s), 0.01], { lados: 5, tono: 0x8d7868, corteza: 1, prioridad: i % 2 || s > 0.6 ? m.prioridad(0.22) : 0.06, sombra: 0.78 })
      if (vieja) {
        // Almohadas anchas y aplastadas que se tocan unas con otras.
        const g = m.entre(0.86, 1.2) * (0.72 + 0.3 * perfil)
        masa(m, suma(r[5], [0, 0.1, 0]), [g, g * 0.5, g], 10, 1.02, { teselas: HOJA.aguja, tono, copa, piso: -0.6, dentro: 0.25, luz: 0.92, salida: 1, claros: 0.16 })
        if (l > 1.5) masa(m, suma(r[3], [0, 0.16, 0]), [g * 0.9, g * 0.44, g * 0.9], 4, 0.98, { teselas: HOJA.aguja, tono, copa, piso: -0.5, dentro: 0.25, luz: 0.76, claros: 0.08 })
        continue
      }
      // Ramillas sólo en la mitad de fuera: el arranque queda desnudo.
      const k0 = l > 1.4 ? 2 : 1
      for (let k = k0; k <= 5; k++) for (const lado of k === 5 ? [-1, 0, 1, 0] : [-1, 1, m.r() < 0.5 ? 0 : 1]) {
        const o = r[k], e = unidad(suma(suma(rumbo(a + lado * m.entre(0.5, 1.15), m.entre(-0.1, 0.4)), m.azar(), 0.22), [0, 1, 0], 0.18))
        const g = m.entre(0.62, 0.98) * (0.78 + 0.3 * perfil), c = suma(o, e, g * 0.42)
        const plano = unidad(suma([0, 1, 0], m.azar(), 0.75)), w = unidad(cruz(e, plano)), sol = unidad(suma(suma(unidad(resta(c, copa)), [0, 1, 0], 0.75), m.azar(), 0.2))
        m.hoja(c, w.map((v) => v * g * 0.46), e.map((v) => v * g * 0.5), HOJA.aguja[Math.floor(m.r() * 2)], sol, m.r() < 0.12 ? tono[1] : tono[0], (0.52 + 0.075 * k + 0.12 * s) * m.entre(0.82, 1.16))
      }
    }
  }
  masa(m, eje(0.955), vieja ? [1.15, 0.7, 1.15] : [0.34, 0.6, 0.34], vieja ? 18 : 8, 0.9, { teselas: HOJA.aguja, tono, copa, piso: -0.8, dentro: 0.2, luz: 0.95 })
  // Tocones secos bajo la copa.
  for (let i = 0; i < 5; i++) {
    const p = eje(m.entre(0.2, desde + 0.08)), a = m.r() * TAU
    m.tubo(m.arco(p, rumbo(a, m.entre(-0.25, 0.3)), m.entre(0.25, 0.75), { n: 3, sube: 0.35, tuerce: 0.22 }), [0.028, 0.016, 0.005], { lados: 4, tono: 0x8b7f73, prioridad: m.prioridad(0.5) })
  }
}

// ——— Ciprés viejo ———
// Tronco corto que se reparte en brazos ascendentes, y ramaje plumoso
// tendido en pisos anchos. Es el árbol grande de la plaza y los colegios.
function cipres(m, { alto = 10, ancho = 3.6, brazos = 7 } = {}) {
  const giro = m.r() * TAU, base = 1.5, tono = [0x8b9c60, 0xaaa964]
  const pie = [[0, -0.25, 0], [0.01, 0.1, 0.01], [0.03, 0.5, 0.02], [0.03, 1, 0], [0.02, base, 0.02], [0.02, base + 0.5, 0.03]]
  m.tubo(pie, [0.36, 0.34, 0.31, 0.31, 0.3, 0.2], { lados: 13, tono: 0xb39c8a, corteza: 1, raiz: 0.5 })
  const copa = [0, alto * 0.56, 0], radios = [ancho, alto * 0.45, ancho]
  for (let i = 0; i < brazos; i++) {
    const guia = i === 0, a = giro + i * AUREO, alza = guia ? 1.5 : m.entre(0.92, 1.24)
    const o = [cos(a) * 0.12, base - 0.25 + 0.5 * m.r(), sin(a) * 0.12], d = rumbo(a, alza)
    const l = hasta(o, d, copa, radios) * (guia ? 0.86 : m.entre(0.74, 0.97)), r = m.arco(o, d, l, { n: 8, sube: 0.16, tuerce: 0.05 })
    m.tubo(r, [guia ? 0.2 : 0.155, 0.115, 0.075, 0.018], { lados: 8, tono: 0xab9482, corteza: 1 })
    for (let k = 2; k <= 8; k++) for (let j = 0; j < (k > 6 ? 1 : 2); j++) {
      const p = r[k], b = a + (j ? -1 : 1) * m.entre(0.3, 1.7) + (guia ? k * 2.1 : 0), e = rumbo(b, m.entre(0.02, 0.5))
      const s = min(1.75, hasta(p, e, copa, radios) * 0.8) * m.entre(0.66, 1.08)
      if (s < 0.25) continue
      const q = m.arco(p, e, s, { n: 3, sube: 0.16, tuerce: 0.08 })
      m.tubo(q, [0.045, 0.03, 0.01], { lados: 4, tono: 0x8c7664, corteza: 1, prioridad: m.prioridad(0.24), sombra: 0.8 })
      const g = 0.46 + 0.24 * s
      masa(m, suma(q[3], [0, 0.06, 0]), [g * 1.12, g * 0.5, g * 1.12], 6, 1.02, { teselas: HOJA.cipres, tono, copa, piso: -0.45, dentro: 0.3, luz: 0.86, salida: 1, claros: 0.2 })
      if (s > 0.9) masa(m, suma(q[1], [0, 0.1, 0]), [g * 0.8, g * 0.4, g * 0.8], 2, 0.9, { teselas: HOJA.cipres, tono, copa, dentro: 0.3, luz: 0.66 })
    }
    // La punta va vestida: pelada, la última ramilla parece un plumero.
    for (const [k, g] of guia ? [[5.7, 0.62], [6.5, 0.56], [7.3, 0.46], [8, 0.32]] : [[6.4, 0.5], [7.3, 0.42], [8, 0.3]]) {
      const p = mezcla(r[Math.floor(k)], r[Math.ceil(k)], k % 1)
      masa(m, p, [g, 0.42, g], 4, 0.92, { teselas: HOJA.cipres, tono, copa, piso: -0.7, dentro: 0.15, luz: 0.92, salida: 1, claros: 0.2 })
    }
  }
}

// Ciprés recortado en cono, de los que bordean Sargento Flores.
function cono(m, { alto = 3.2, ancho = 0.82 } = {}) {
  const tono = [0x88a052, 0xa9ae55]
  m.tubo([[0, -0.15, 0], [0.01, 0.12, 0], [0, 0.5, 0.01], [0, alto * 0.7, 0]], [0.09, 0.07, 0.058, 0.02], { lados: 7, tono: 0x8a6f5a, corteza: 1, raiz: 0.3 })
  // Un alma oscura cierra el hueco: el cono recortado no deja ver el cielo.
  const perfil = (t) => ancho * (1 - t) ** 0.86 * min(1, 0.55 + t * 5)
  m.tubo([0, 0.12, 0.35, 0.65, 0.97].map((t) => [0, 0.36 + (alto - 0.42) * t, 0]), (t) => perfil(t) * 0.8 + 0.01, { lados: 9, tono: 0x53653a, sombra: 0.55 })
  const n = Math.round(170 * m.calidad)
  for (let i = 0; i < n; i++) {
    const t = 1 - sqrt(1 - (i + 0.5) / n), a = i * AUREO + m.r() * 0.4, q = perfil(t) * m.entre(0.86, 1.02)
    const p = [cos(a) * q, 0.4 + (alto - 0.5) * t, sin(a) * q], fuera = unidad([cos(a), 0.36, sin(a)])
    const eje = unidad(suma(suma(fuera, [0, 1, 0], 0.62), m.azar(), 0.42)), talla = 0.5 * m.entre(0.8, 1.15) * (1 - 0.3 * t)
    m.hoja(p, unidad(cruz(eje, suma(fuera, m.azar(), 0.4))).map((v) => v * talla * 0.5), eje.map((v) => v * talla * 0.5), HOJA.cipres[i % 2],
      unidad(suma(fuera, m.azar(), 0.14)), m.r() < 0.2 ? tono[1] : tono[0], (0.6 + 0.36 * t) * m.entre(0.82, 1.12))
  }
}

// ——— Kiswara ———
// Ramas retorcidas desde muy abajo y copa en sombrilla, abierta por debajo.
function kiswara(m, { alto = 4.7, ancho = 2.5, fuste = 0.85 } = {}) {
  const tono = [0xa3b06c, 0xc8ca80], corteza = 0xcabdab, radio = 0.15, techo = 0.3
  const giro = m.r() * TAU, lean = rumbo(m.r() * TAU, 0)
  const eje = (t) => [lean[0] * 0.2 * t * t, -0.2 + (fuste + 0.2) * t, lean[2] * 0.2 * t * t]
  m.tubo([0, 0.16, 0.34, 0.58, 0.82, 1].map(eje), [radio * 1.2, radio * 1.02, radio * 0.94, radio * 0.98, radio * 1.06], { lados: 10, tono: corteza, raiz: 0.45 })
  const punta = eje(1), copa = [punta[0] * 0.5, alto * (0.98 - techo), punta[2] * 0.5], radios = [ancho, alto * techo, ancho * 0.94]
  const brazos = 5
  for (let i = 0; i < brazos; i++) {
    const a = giro + (i * TAU) / (brazos - 1) + m.entre(-0.3, 0.3), o = suma(punta, [cos(a) * radio * 0.3, -0.12, sin(a) * radio * 0.3])
    const d = rumbo(a, i === brazos - 1 ? 1.42 : m.entre(0.62, 0.98)), l = hasta(o, d, copa, radios) * 0.74, r = m.arco(o, d, l, { n: 6, sube: 0.22, tuerce: 0.2 })
    m.tubo(r, [radio * 0.62, radio * 0.42, radio * 0.26], { lados: 7, tono: corteza })
    for (let k = 2; k <= 6; k++) for (let j = 0; j < (k === 6 ? 2 : 1 + (k % 2)); j++) {
      const p = r[k], b = a + (j ? -1 : 1) * m.entre(0.35, 1.5), e = rumbo(b, m.entre(0.35, 0.9)), s = hasta(p, e, copa, radios) * m.entre(0.62, 0.86)
      if (s < 0.2) continue
      const q = m.arco(p, e, s, { n: 3, sube: 0.12, tuerce: 0.16 })
      m.tubo(q, [radio * 0.25, radio * 0.17, 0.008], { lados: 4, tono: corteza, prioridad: m.prioridad(0.2), sombra: 0.86 })
      const g = m.entre(0.52, 0.74) * (ancho / 2.5)
      masa(m, q[3], [g, g * 0.62, g], 24, 0.54, { escama: 0.5, teselas: HOJA.ancha, tono, copa, piso: -0.45, dentro: 0.42, luz: 0.92, claros: 0.24 })
    }
  }
}

// ——— Árbol en hoja ———
// Olmo o fresno con toda la copa: racimos grandes alrededor de las ramas.
function frondoso(m, { alto = 8, ancho = 2.9, fuste = 2.1, radio = 0.19, tono = [0x87a254, 0xabb760], racimos = 15, luz = 0.92 } = {}) {
  const giro = m.r() * TAU, lean = rumbo(m.r() * TAU, 0)
  const eje = (t) => [lean[0] * 0.34 * t * t + 0.05 * sin(t * 5 + giro), -0.22 + (alto * 0.8) * t, lean[2] * 0.34 * t * t]
  const corte = (fuste + 0.22) / (alto * 0.8)
  m.tubo([0, 0.04, 0.1, 0.2, corte, 0.5, 0.72, 1].map(eje), (t) => radio * (1.12 - t * 0.98), { lados: 11, tono: 0xbfb2a3, raiz: 0.4 })
  const copa = [eje(0.7)[0], fuste + (alto - fuste) * 0.52, eje(0.7)[2]], radios = [ancho, (alto - fuste) * 0.52, ancho * 0.95]
  for (let i = 0; i < racimos; i++) {
    const s = (i + 0.5) / racimos, a = giro + i * AUREO, y = -0.72 + 1.62 * s, q = sqrt(max(0.05, 1 - y * y)), k = m.entre(0.58, 0.76)
    const c = [copa[0] + cos(a) * q * radios[0] * k, copa[1] + y * radios[1] * k, copa[2] + sin(a) * q * radios[2] * k]
    const t = min(0.95, corte * 0.82 + (0.94 - corte) * (s * 0.8)), p = eje(t), d = resta(c, p), l = hypot(...d)
    const r = m.arco(p, suma(unidad(d), [0, -0.12, 0]), l * 0.98, { n: 4, sube: 0.3, tuerce: 0.1 })
    m.tubo(r, [radio * 0.44 * (1.1 - s * 0.6), radio * 0.26, 0.014], { lados: 6, tono: 0xab9d8c, prioridad: i % 2 ? 0.1 : 0.02, sombra: 0.86 })
    const g = ancho * m.entre(0.36, 0.47)
    masa(m, r[4], [g * 0.7, g * 0.55, g * 0.7], 9, 0.8, { teselas: HOJA.menuda, tono, copa, piso: -0.8, dentro: 0.2, luz: luz * 0.78, claros: 0.05 })
    masa(m, r[4], [g, g * 0.78, g], 37, 0.62, { escama: 0.3, teselas: HOJA.menuda, tono, copa, piso: -0.75, dentro: 0.5, luz, salida: 1, claros: 0.16 })
  }
}

// Árbol joven podado en bola, con el fuste derecho y encalado.
function bola(m, { alto = 3.6, radio = 1.02 } = {}) {
  const tono = [0x86a052, 0xaab95e], c = [0.02, alto - radio * 0.98, 0]
  m.tubo([[0, -0.15, 0], [0.01, 0.14, 0], [0.03, alto * 0.24, 0.01], [0.01, alto * 0.42, 0.02], [0.02, alto - radio * 0.8, 0]], [0.085, 0.066, 0.058, 0.052, 0.04], { lados: 8, tono: 0xb5a797, raiz: 0.34 })
  for (let i = 0; i < 6; i++) {
    const r = m.arco([0.02, c[1] - radio * 0.72, 0], rumbo(i * 1.05 + m.r() * 0.4, 0.7), radio * 0.9, { n: 3, sube: 0.4 })
    m.tubo(r, [0.026, 0.016, 0.006], { lados: 4, tono: 0x85735f, prioridad: m.prioridad(0.3) })
  }
  m.tubo([-0.62, -0.3, 0.1, 0.45, 0.7].map((y) => [c[0], c[1] + y * radio, c[2]]), (t) => radio * 0.79 * sin(0.5 + t * 2.2), { lados: 10, tono: 0x758a4a, sombra: 0.72 })
  for (const [n, escama, dentro, luz] of [[230, 1, 0.88, 0.86], [190, 0.35, 0.92, 0.98]])
    masa(m, c, [radio, radio * 0.94, radio], n, 0.46, { escama, teselas: HOJA.menuda, tono, copa: c, piso: -0.9, dentro, luz, claros: 0.2 })
}

// Fuste de la palmera de la plaza con su falda de hojas secas.
function palmera(m) {
  const alto = 3, tip = [0, alto, 0]
  m.tubo([0, 0.1, 0.3, 0.55, 0.8, 1].map((t) => [0.03 * sin(t * 5), -0.1 + (alto + 0.1) * t, 0.02 * sin(t * 4)]), (t) => 0.155 - 0.055 * t, { lados: 11, tono: 0xb59a6c, raiz: 0.22, corteza: 1 })
  for (let k = 0; k < 22; k++) {
    const p = suma(tip, rumbo(k * AUREO, 0), 0.07), r = [suma(p, [0, -m.r() * 0.2, 0])]
    r.push(suma(r[0], rumbo(k * AUREO, -0.7), 0.2 + m.r() * 0.16), suma(r[0], rumbo(k * AUREO, -1.25), 0.5 + m.r() * 0.5))
    m.tubo(r, [0.04, 0.028, 0.004], { lados: 3, tono: k % 3 ? 0xb08a50 : 0x8f6d3d, prioridad: m.prioridad(0.2) })
  }
}

// Palma de jardín: penacho de abanicos y falda de hojas secas que cuelga.
function palma(m) {
  const alto = 2.5, tip = [0.03, alto, 0]
  m.tubo([[0, -0.1, 0], [0.04, alto * 0.5, 0.02], tip], [0.21, 0.17, 0.16], { lados: 10, tono: 0xa08a68, raiz: 0.12, corteza: 1, tapa: 0x8a7a52 })
  const n = 46
  for (let k = 0; k < n; k++) {
    const t = k / n, alza = 1.25 - 2.35 * t, dir = rumbo(k * AUREO, alza), seca = t > 0.68, largo = (seca ? 0.66 : 1.12) * m.entre(0.88, 1.1)
    const c = suma(tip, dir, largo * 0.6), lado = unidad(cruz(dir, [0, 1, 0])), n0 = unidad(cruz(lado, dir))
    m.hoja(c, lado.map((v) => v * largo * 0.46), dir.map((v) => v * largo * 0.62), HOJA.aguja[k % 2], unidad(suma(n0, dir, 0.5)), seca ? 0xd8c08a : k % 3 ? 0xb4bd7c : 0x9caa68, seca ? 0.8 : 1, k % 2 ? 0 : m.prioridad(0.3))
  }
}

// alto: medida del modelo. pies: semillas de los ejemplares distintos.
export const ESPECIES = {
  olmo: { pies: [31, 49, 77], hacer: (m, i) => olmo(m, [{ ancho: 2.7 }, { fuste: 2.45, largo: 1, ancho: 2.5, brazos: 5 }, { fuste: 2, radio: 0.2, largo: 1.05, ancho: 2.9, brazos: 5 }][i]) },
  olmoAlto: { pies: [7, 19], hacer: (m, i) => olmo(m, { alto: 8.8, fuste: [2.4, 2.8][i], radio: 0.2, brazos: [4, 5][i], largo: 2.2, abre: 0.62, ancho: 2.75, porte: 0.5, tono: [0x8aa556, 0xacba62] }) },
  mocho: { pies: [13, 37], hacer: (m, i) => olmo(m, { alto: 5.6, fuste: [2.1, 2.4][i], radio: 0.2, brazos: 4, largo: 1.4, ancho: 2.1, corte: 1, tono: [0xa3b95e, 0xc3cc70] }) },
  varal: { pies: [5, 23], hacer: varal },
  pino: { pies: [3, 31], hacer: (m, i) => pino(m, [{}, { ancho: 2.3, desde: 0.28 }][i]) },
  pinoAncho: { pies: [43, 71], hacer: (m, i) => pino(m, { alto: [10.4, 11][i], ancho: [3.9, 3.6][i], desde: [0.36, 0.32][i], vieja: 1 }) },
  // Pinos viejos de copa alzada: el fuste pasa de los toldos y de los cables.
  pinoAlto: { pies: [51, 87], hacer: (m, i) => pino(m, { alto: 13, ancho: [3.1, 2.7][i], desde: [0.4, 0.44][i], ralo: 0.04 }) },
  cipres: { pies: [9, 61], hacer: (m, i) => cipres(m, [{}, { ancho: 4.3, brazos: 8 }, { alto: 10.6, ancho: 3.3, brazos: 6 }][i]) },
  cono: { pies: [15, 33], hacer: (m) => cono(m) },
  kiswara: { pies: [21, 57], hacer: (m, i) => kiswara(m, [{}, { fuste: 1.15, ancho: 2.3 }, { fuste: 0.7, ancho: 2.7, alto: 4.4 }][i]) },
  frondoso: { pies: [25, 65], hacer: (m, i) => frondoso(m, [{}, { ancho: 3.2, racimos: 16 }, { alto: 8.6, ancho: 2.6, fuste: 2.5 }][i]) },
  bola: { pies: [35, 73], hacer: (m, i) => bola(m, [{}, { radio: 1.14 }, { alto: 3.8, radio: 0.96 }][i]) },
  palmera: { pies: [45], hacer: palmera },
  palma: { pies: [53], hacer: palma },
}

const modelos = new Map()
export function modelo(especie, i, calidad = 1) {
  const clave = especie + i
  if (!modelos.has(clave)) {
    const { pies, hacer } = ESPECIES[especie], m = new Modelo(pies[i] * 7919 + i, calidad)
    hacer(m, i)
    modelos.set(clave, m.terminar(clave))
  }
  return modelos.get(clave)
}
export function soltarModelos() {
  for (const m of modelos.values()) for (const g of m.niveles) g.dispose()
  modelos.clear()
}
