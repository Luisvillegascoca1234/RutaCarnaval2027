import data from './trazaCentro'

// Ancho medido de la calle Bolívar de punta a punta (fuentes-anchos.md),
// excluyendo el frente de la Plaza 10 de Febrero (x: -1120..-950).
// Capa independiente de anchosMedidos.json; conserva el cruce de la Av. 6 de
// Agosto (29 m) al deslizar cada esquina sobre las calles transversales.
const DET_MIN = 0.12
const PLAZA_MIN = -1120
const PLAZA_MAX = -950

// Segmentos orientados oeste -> este del eje de la calle Bolívar en el plano.
const ejeBolivar = []
for (const [nombre, , pts] of data.roads) {
  if (!nombre || !/^bol[ií]var$/i.test(nombre.trim())) continue
  for (let i = 1; i < pts.length; i++) {
    let [a, b] = [pts[i - 1], pts[i]]
    if (a[0] > b[0]) [a, b] = [b, a]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.1) continue
    ejeBolivar.push({ x0: a[0], z0: a[1], L, dx: (b[0] - a[0]) / L, dz: (b[1] - a[1]) / L })
  }
}

// Cuadras corregidas: [xMin, xMax, muroN, muroS, bordeN, bordeS] desde el eje.
// Las cuadras sin entrada (Panamericana-Baptista, Petot-P. Montes, Plaza,
// La Plata-6 de Octubre) coinciden con la ortofoto y las panorámicas.
const TRAMOS = [
  [-1515, -1435, 5.75, 5.85, 3.7, 3.7], // Baptista - Linares (11,60 m / calz 7,40 m)
  [-1435, -1340, 5.6, 5.6, 3.5, 3.5], // Linares - Petot (11,20 m / calz 7,00 m)
  [-795, -700, 4.8, 4.8, 2.65, 2.75], // 6 de Octubre - Potosí (9,60 m / calz 5,40 m)
  [-700, -580, 5.05, 5.05, 2.9, 2.9], // Potosí - Pagador / Bata (10,10 m / calz 5,80 m)
  [-580, -495, 5.25, 5.75, 3.1, 3.7], // Pagador - Velasco Galvarro (11,00 m / calz 6,80 m)
  [-495, -390, 5.55, 5.45, 3.75, 3.65], // Velasco Galvarro - Av. 6 de Agosto (11,00 m / calz 7,40 m)
  [-385, -270, 5.8, 5.2, 3.85, 3.35], // Av. 6 de Agosto - Raika Bakovic (11,00 m / calz 7,20 m)
  [-270, -170, 6.0, 6.2, 4.0, 4.0], // Raika Bakovic - Av. Brasil (12,20 m / calz 8,00 m)
  [-170, -60, 6.1, 6.3, 4.0, 4.2], // Av. Brasil - Tejerina (12,40 m / calz 8,20 m)
  [-60, 45, 7.2, 7.1, 4.65, 4.75], // Tejerina - Tarapacá / Mercado Bolívar (14,30 m / calz 9,40 m)
  [45, 160, 7.25, 7.15, 4.75, 4.75], // Tarapacá - Este (14,40 m / calz 9,50 m)
]

// Registro de desplazamientos por vértice original para deshacer la capa en ejesCentro.
const desplazamientos = [new Map(), new Map()]
const clave = ([x, z]) => x + ',' + z

function enBanda(ring) {
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    if (x > -1540 && x < 180 && z > 1070 && z < 1630) return true
  }
  return false
}

function areaSigno(ring) {
  let s = 0
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    const [a, b] = ring[(i + 1) % ring.length]
    s += x * b - a * z
  }
  return Math.sign(s)
}

function distanciaAlEje(x, z) {
  let mejor = null
  let minD = Infinity
  for (let i = 0; i < ejeBolivar.length; i++) {
    const s = ejeBolivar[i]
    const t = Math.max(0, Math.min(s.L, (x - s.x0) * s.dx + (z - s.z0) * s.dz))
    const px = s.x0 + t * s.dx
    const pz = s.z0 + t * s.dz
    const d = Math.hypot(x - px, z - pz)
    if (d < minD) {
      minD = d
      // Normal al norte del eje (O->E): (dz, -dx); + norte, - sur.
      const signo = (x - px) * s.dz + (z - pz) * -s.dx
      mejor = { d, signo, s }
    }
  }
  return mejor
}

function metaTramo(mx, lado, tipo) {
  if (mx >= PLAZA_MIN && mx <= PLAZA_MAX) return null
  for (let i = 0; i < TRAMOS.length; i++) {
    const t = TRAMOS[i]
    if (mx >= t[0] && mx < t[1]) {
      if (tipo === 1) return lado > 0 ? t[2] : t[3]
      return lado > 0 ? t[4] : t[5]
    }
  }
  return null
}

export function desplazarBolivar(ring, fuente, tipo) {
  if ((tipo !== 0 && tipo !== 1) || ring.length < 3 || !enBanda(ring)) return ring
  const giro = areaSigno(ring)
  const n = ring.length
  const aristas = new Array(n)
  let tocado = false

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const [x0, z0] = ring[i]
    const [x1, z1] = ring[j]
    const L = Math.hypot(x1 - x0, z1 - z0)
    const ux = L > 1e-6 ? (x1 - x0) / L : 0
    const uz = L > 1e-6 ? (z1 - z0) / L : 0
    let px = x0
    let pz = z0
    let movida = false

    if (L >= 10) {
      const mx = (x0 + x1) * 0.5
      const mz = (z0 + z1) * 0.5
      const cerca = distanciaAlEje(mx, mz)
      if (cerca && cerca.d >= 1.5 && cerca.d <= 14.5) {
        const { s } = cerca
        if (Math.abs(ux * s.dx + uz * s.dz) > 0.92) {
          const lado = cerca.signo >= 0 ? 1 : -1
          const nx = lado * s.dz
          const nz = lado * -s.dx
          // Sólo desplaza frentes exteriores cuya normal interior apunta lejos de Bolívar.
          const inX = -uz * giro
          const inZ = ux * giro
          if (inX * nx + inZ * nz > 0.85) {
            const meta = metaTramo(mx, lado, tipo)
            if (meta != null) {
              const delta = meta - cerca.d
              if (Math.abs(delta) > 0.03) {
                px = x0 + inX * delta
                pz = z0 + inZ * delta
                movida = true
                tocado = true
              }
            }
          }
        }
      }
    }
    aristas[i] = { px, pz, ux, uz, L, movida }
  }

  if (!tocado) return ring

  const capa = desplazamientos[tipo]
  return ring.map((p, i) => {
    const prev = aristas[(i - 1 + n) % n]
    const cur = aristas[i]
    if (!prev.movida && !cur.movida) return p
    let q
    const det = prev.ux * cur.uz - prev.uz * cur.ux
    if (Math.abs(det) > DET_MIN) {
      const dx = cur.px - prev.px
      const dz = cur.pz - prev.pz
      const t = (dx * cur.uz - dz * cur.ux) / det
      q = [prev.px + t * prev.ux, prev.pz + t * prev.uz]
    } else {
      const ex = prev.px + prev.ux * prev.L
      const ez = prev.pz + prev.uz * prev.L
      q = [(ex + cur.px) * 0.5, (ez + cur.pz) * 0.5]
    }
    if (fuente?.[i]) capa.set(clave(fuente[i]), [q[0] - p[0], q[1] - p[1]])
    return q
  })
}

export const sinMedirBolivar = (p, fuente, tipo) => {
  const d = fuente && desplazamientos[tipo]?.get(clave(fuente))
  return d ? [p[0] - d[0], p[1] - d[1]] : p
}
