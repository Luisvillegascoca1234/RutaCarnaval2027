import data from './startBlocks'

// Lo que cabe detrás de un frente sin salirse de su manzana. En las manzanas
// estrechas, y en las esquinas redondeadas con varias aristas cortas, el fondo
// corriente de una casa asomaría como un bloque ciego en la calle de atrás.
const PROFUNDO = 20

// Una manzana con pasaje interior son varios contornos: la casa que da al pasaje
// tiene detrás la calle, y al revés.
let manzanas = null
function contornos(ring) {
  if (!manzanas) {
    manzanas = new Map()
    for (const [tipo, ...rings] of data.blocks) if (tipo) for (const r of rings) manzanas.set(r, rings)
  }
  return manzanas.get(ring) || [ring]
}

// Tangente del recorte en el extremo i del frente. `paso` es el sentido en que se
// aleja el contorno: -1 desde el principio de la arista y 1 desde el final.
function recorte(ring, i, paso, u, v, alcance) {
  const n = ring.length, [x, z] = ring[(i + n) % n]
  let corte = 0, antes = 0
  for (let k = 1; k < n - 1; k++) {
    const [a, b] = ring[(i + n + paso * k) % n], dx = a - x, dz = b - z
    const h = dz * u - dx * v, s = -paso * (dx * u + dz * v)
    if (h < antes - 1e-6 || (k > 1 && antes >= alcance)) break
    if (h > 0.001) corte = Math.max(corte, s / h)
    antes = Math.max(antes, h)
  }
  return corte
}

// Distancia desde el tramo [desde, hasta] de la arista i hasta el contorno opuesto.
function detras(ring, i, x, z, u, v, desde, hasta) {
  const n = ring.length, m = Math.max(2, Math.ceil((hasta - desde) / 2))
  let libre = PROFUNDO
  for (let k = 0; k <= m; k++) {
    // De los costados, incluso en curva, se encarga el recorte.
    const t = desde + (hasta - desde) * (0.2 + (0.6 * k) / m), X = x + u * t, Z = z + v * t
    for (const otro of contornos(ring)) for (let j = 0, m = otro.length; j < m; j++) {
      if (otro === ring && (j === i || j === (i + 1) % n || j === (i + n - 1) % n)) continue
      const [a, b] = otro[j], [c, d] = otro[(j + 1) % m]
      if ((c - a) * u + (d - b) * v > -0.35 * Math.hypot(c - a, d - b)) continue
      const sa = (a - X) * u + (b - Z) * v, sc = (c - X) * u + (d - Z) * v
      if (sa > 0 === sc > 0) continue
      const f = sa / (sa - sc), h = (a + (c - a) * f - X) * -v + (b + (d - b) * f - Z) * u
      if (h > 0.4 && h < libre) libre = h
    }
  }
  return libre
}

// inicio y fin: recorte de cada medianera por metro de fondo. izq y der: metros de
// frente que hay hasta cada esquina. manzana: grueso de la manzana tras el lote.
// fondo: el mayor que deja sitio a la casa que mira a la calle de atrás.
export function limitesLote(ring, i, desde, hasta) {
  const n = ring.length, [x, z] = ring[i], [a, b] = ring[(i + 1) % n], d = Math.hypot(a - x, b - z)
  const u = (a - x) / d, v = (b - z) / d
  const manzana = detras(ring, i, x, z, u, v, desde, hasta), fondo = Math.max(manzana / 2, manzana - 4)
  const alcance = Math.min(fondo, 7.5)
  return {
    inicio: recorte(ring, i, -1, u, v, alcance), fin: recorte(ring, i + 1, 1, u, v, alcance),
    izq: Math.max(desde, 0), der: Math.max(d - hasta, 0), manzana, fondo,
  }
}
