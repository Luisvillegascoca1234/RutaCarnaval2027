// Último repaso del contorno de las aceras, cuando ya se han medido los anchos y
// cortado las ochavas. Un bordillo de verdad no acaba en punta de cuchillo: donde
// dos calles se juntan en cuña la acera termina en media luna, y en las demás esquinas
// el bordillo y su cuneta doblan en curva en vez de quebrarse. Tampoco se cruza
// consigo mismo, que es lo que pasa cuando un desplazamiento sobrepasa un rincón.
const RADIO = 0.85, AGUDO = Math.cos((62 * Math.PI) / 180), LAZO = 14
// Esquinas corrientes: a partir de qué giro se redondean y con qué radio.
const ESQUINA = Math.cos((143 * Math.PI) / 180), VUELTA = 2.2
// La recova apoya sus pilares en la esquina misma de la acera.
const EN_PICO = new Set(['-1154.89,1208.51'])

const area = (r) => r.reduce((s, [x, z], i) => {
  const [a, b] = r[(i + 1) % r.length]
  return s + x * b - a * z
}, 0)

function corte([a, b], [c, d], [e, f], [g, h]) {
  const den = (c - a) * (h - f) - (d - b) * (g - e)
  if (Math.abs(den) < 1e-9) return null
  const t = ((e - a) * (h - f) - (f - b) * (g - e)) / den, u = ((e - a) * (d - b) - (f - b) * (c - a)) / den
  return t > 1e-4 && t < 1 - 1e-4 && u > 1e-4 && u < 1 - 1e-4 ? [a + (c - a) * t, b + (d - b) * t] : null
}

// Vértices sueltos que quedaron desencajados de la acera o del parque vecino al medir
// los anchos: por vértice de la fuente, su sitio definitivo.
const sueltos = new Map([
  // Lengüeta de acera de un metro sobre la calzada.
  ['-818.33,1793.9', [-816.48, 1794.41]],
  // Esquina abierta entre dos aceras que en el mapa comparten vértice.
  ['-890.05,1981.19', [-888.86, 1981.35]],
  ['-889.76,1978.92', [-888.62, 1979.36]],
  // Cuñas de asfalto entre la acera y la plazoleta de 6 de Octubre e Ingavi.
  ['-881.84,1646.95', [-880.6, 1647.1]],
  ['-898.73,1696.17', [-897.3, 1695.4]],
  ['-866.06,1649.23', [-866, 1650.1]],
  // Subida de Washington: la medición mandaba dos vértices veinte metros al sur y la
  // tapia se quedaba sin acera.
  ['-978.902,673.273', [-978.62, 673.39]],
  ['-972.563,658.726', [-972.33, 658.95]],
  // Cuello de la manzana de la avenida del Minero: se cruzaba veinte centímetros y al
  // triangularla la baldosa tapaba la calzada.
  ['-1486,615', [-1486, 615.1]],
])

function encajar(ring, fuente) {
  return [ring.map((p, i) => sueltos.get(fuente[i].join()) || p), fuente]
}

// Suprime los lazos pequeños: el tramo que se cruza se sustituye por el cruce.
function sinLazos(ring, fuente) {
  for (let vuelta = 0; vuelta < 6; vuelta++) {
    const n = ring.length
    let hecho = false
    for (let i = 0; i < n && !hecho; i++) {
      let largo = 0
      for (let k = 2; k < n - 1; k++) {
        const j = (i + k) % n, a = ring[(j + n - 1) % n], b = ring[j]
        largo += Math.hypot(b[0] - a[0], b[1] - a[1])
        if (largo > LAZO) break
        const x = corte(ring[i], ring[(i + 1) % n], ring[j], ring[(j + 1) % n])
        if (!x) continue
        const quitar = new Set(Array.from({ length: k }, (_, q) => (i + 1 + q) % n))
        const nuevo = [], base = []
        ring.forEach((p, q) => {
          if (q === (i + 1) % n) nuevo.push(x), base.push(fuente[q])
          else if (!quitar.has(q)) nuevo.push(p), base.push(fuente[q])
        })
        ring = nuevo
        fuente = base
        hecho = true
        break
      }
    }
    if (!hecho) break
  }
  return [ring, fuente]
}

function redondear(ring, fuente, muros) {
  const n = ring.length, giro = Math.sign(area(ring))
  const puntos = [], base = [], desde = EN_PICO.has(fuente[0].join()) ? AGUDO : ESQUINA
  ring.forEach((p, i) => {
    const antes = ring[(i + n - 1) % n], luego = ring[(i + 1) % n]
    const A = Math.hypot(antes[0] - p[0], antes[1] - p[1]), B = Math.hypot(luego[0] - p[0], luego[1] - p[1])
    const u = [(antes[0] - p[0]) / A, (antes[1] - p[1]) / A], v = [(luego[0] - p[0]) / B, (luego[1] - p[1]) / B]
    const cos = u[0] * v[0] + u[1] * v[1], convexo = (v[0] * u[1] - v[1] * u[0]) * giro > 0
    if (A > 0.3 && B > 0.3 && convexo && cos > desde && !sueltos.has(fuente[i].join())) {
      const medio = Math.acos(Math.min(1, cos)) / 2, tan = Math.tan(medio)
      const eje = [u[0] + v[0], u[1] + v[1]], E = Math.hypot(...eje)
      for (let radio = Math.min(cos > AGUDO ? RADIO : VUELTA, 0.45 * Math.min(A, B) * tan); radio > 0.12; radio /= 2) {
        const lejos = radio / Math.sin(medio), c = [p[0] + (eje[0] / E) * lejos, p[1] + (eje[1] / E) * lejos]
        // La nariz no puede comerse la acera que rodea la esquina de una casa.
        if (muros.some(([x, z]) => {
          const s = ((x - p[0]) * eje[0] + (z - p[1]) * eje[1]) / E
          return s > 0 && s < lejos + 0.5 && Math.hypot(x - c[0], z - c[1]) > radio - 0.5 && Math.hypot(x - p[0], z - p[1]) < lejos + 0.5
        })) continue
        const t = radio / tan, a = [p[0] + u[0] * t, p[1] + u[1] * t], b = [p[0] + v[0] * t, p[1] + v[1] * t]
        const ini = Math.atan2(a[1] - c[1], a[0] - c[0])
        let arco = Math.atan2(b[1] - c[1], b[0] - c[0]) - ini
        while (arco > Math.PI) arco -= 2 * Math.PI
        while (arco < -Math.PI) arco += 2 * Math.PI
        const pasos = cos > AGUDO ? 5 : Math.max(2, Math.round(Math.abs(arco) / 0.42))
        for (let k = 0; k <= pasos; k++) {
          puntos.push([c[0] + radio * Math.cos(ini + (arco * k) / pasos), c[1] + radio * Math.sin(ini + (arco * k) / pasos)])
          base.push(fuente[i])
        }
        return
      }
    }
    puntos.push(p)
    base.push(fuente[i])
  })
  return [puntos, base]
}

export function rematar(ring, fuente, muros) {
  const [limpio, base] = sinLazos(...encajar(ring, fuente))
  return redondear(limpio, base, muros)
}
