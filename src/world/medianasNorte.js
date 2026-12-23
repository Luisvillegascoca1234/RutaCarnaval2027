// Medianas y equipamiento central de las avenidas anchas del norte:
// Av. La Paz (tramo norte, z -243 a -530), Av. Sargento Flores (La Paz a Parque Achával),
// Potosí norte y la franja ferroviaria de Av. Héroes del Chaco.
const { sin, cos, PI, hypot, atan2, max, min, round, ceil } = Math
const lados = [-1, 1]

const rojo = 0x9b453a
const rojosMuro = [0x9a463b, 0x8f3f35, 0xa24e42, 0x893d34]
const tapa = 0xb37467
const tapaAlt = 0xa96b5e
const zocalo = 0x8d857b
const claro = 0xdad4c9
const juntaOsc = 0x9e978b
const pasto = 0x5c7238
const paletaCesped = [0x3f5425, 0x4b612b, 0x576b32, 0x667439, 0x777644, 0x86745b, 0x74624c]
const acero = 0x9a9d9c
const blanco = 0xf2f1e8
const verdeSenal = 0x147558
const oro = 0xe3ab4c
const tinta = 0x2c2e2a
const ocre = 0xa8763c
const oscuro = 0x35271f
const pardo = 0x6b432a
const crema = 0xd2b27c

const ruido = (n) => Math.abs(sin(n * 12.9898 + 78.233) * 43758.5453) % 1

// Superficie orgánica subdividida con vértices irregulares, suave micro-relieve
// y normal siempre hacia arriba (+Y), evitando cuadrículas rectas, bordes duros
// de polígonos superpuestos y rayas de sombra por caras invertidas.
function terreno(paño, s0, s1, d0Fn, d1Fn, yFn, colorFn, semilla, pasoS = 0.6, nD = 4, ampY = 0.028, soloPositivo = false) {
  const len = max(0.3, s1 - s0)
  const nS = max(2, round(len / pasoS))
  const ds = len / nS
  const grid = []
  for (let i = 0; i <= nS; i++) {
    const u = i / nS
    const sBase = s0 + len * u
    const dA = d0Fn(u)
    const dB = d1Fn(u)
    const dLow = min(dA, dB)
    const dHigh = max(dA, dB)
    const dd = (dHigh - dLow) / nD
    const fila = []
    for (let j = 0; j <= nD; j++) {
      const v = j / nD
      const interior = i > 0 && i < nS && j > 0 && j < nD
      const js = interior ? (ruido(semilla + i * 13.7 + j * 31.3) - 0.5) * ds * 0.54 : 0
      const jd = interior ? (ruido(semilla + i * 23.1 + j * 17.9 + 5.1) - 0.5) * dd * 0.52 : 0
      const s = sBase + js
      const d = dLow + (dHigh - dLow) * v + jd
      const rY = ruido(semilla + i * 41.3 + j * 11.7 + 9.4)
      const dy = interior ? (soloPositivo ? rY * ampY : (rY - 0.5) * ampY) : 0
      fila.push([s, yFn(s, d, u, v) + dy, d])
    }
    grid.push(fila)
  }
  for (let i = 0; i < nS; i++) {
    for (let j = 0; j < nD; j++) {
      const a = grid[i][j]
      const b = grid[i][j + 1]
      const c = grid[i + 1][j + 1]
      const d = grid[i + 1][j]
      const sm = (a[0] + b[0] + c[0] + d[0]) * 0.25
      const dm = (a[2] + b[2] + c[2] + d[2]) * 0.25
      const col = colorFn(sm, dm, i, j)
      // a=(s0,dLow), b=(s0,dHigh), c=(s1,dHigh), d=(s1,dLow) -> (b-a)x(c-a) apunta en +Y
      paño(a, b, c, d, col)
    }
  }
}

// Color de suelo con césped irregular y claros orgánicos de tierra pisada junto a troncos y pasos.
function tonoJardin(sm, dm, pies, semilla, sesgoTierra = 0) {
  let desgaste = sesgoTierra
  for (const [ps, pd, rad] of pies) {
    const dist = hypot((sm - ps) * 0.85, dm - pd)
    if (dist < rad) {
      const k = (1 - dist / rad) ** 0.8
      if (k > desgaste) desgaste = k
    }
  }
  const onda =
    0.46 +
    0.27 * sin(sm * 0.39 + dm * 1.35 + semilla) +
    0.21 * cos(sm * 0.83 - dm * 1.95 + semilla * 1.7) +
    0.16 * (ruido(sm * 3.1 + dm * 6.7 + semilla) - 0.5)
  const valor = max(0, min(0.999, onda * 0.56 + desgaste * 0.88))
  return paletaCesped[Math.floor(valor * paletaCesped.length)]
}

// Luminaria doble alta de avenida, mástil rojo hasta media altura.
function mastilDoble({ caja, tubo, viga }, s, d, alto = 9.2) {
  tubo(s, alto * 0.24, d, 0.1, alto * 0.48, 0xb3242c)
  tubo(s, alto * 0.72, d, 0.07, alto * 0.52, acero)
  for (const k of lados) {
    viga([s, alto - 0.16, d], [s, alto + 0.12, d + k * 1.45], 0.06, acero)
    caja(s, alto + 0.11, d + k * 1.65, 0.32, 0.13, 0.75, 0xdadbd6)
    caja(s, alto + 0.04, d + k * 1.68, 0.26, 0.05, 0.54, 0xf6f0d2)
  }
}

// Jardinera de Av. La Paz: murete rojizo gastado más alto en el borde oeste (-d,
// lado del muro camuflado) que en el este (+d, lado FCEFA), juntas blancas finas
// cada ~1,35 m, suelo inclinado con césped irregular, tierra pisada junto a los
// troncos y arbolado denso de pinos y árboles podados.
function tramoLaPaz(a, b, ancho, plantas, luces, { remateIni = true, remateFin = true } = {}) {
  const L = hypot(b[0] - a[0], b[1] - a[1])
  const hw = ancho * 0.5
  const hOeste = 0.58
  const hEste = 0.36
  return (bloqueo, plantar) => {
    for (let s = 0.6; s < L - 0.3; s += 0.9) bloqueo(s, 0, hw + 0.08)
    for (const [s, h, forma] of plantas) plantar(s, 0, h, forma)
    return ({ caja, tubo, viga, paño }) => {
      // Solera gris de hormigón contra el asfalto
      caja(L * 0.5, 0.05, 0, L + 0.18, 0.1, ancho + 0.22, zocalo)
      const s0 = remateIni ? 1.45 : 0.25
      const s1 = remateFin ? L - 1.45 : L - 0.25
      const len = max(0.5, s1 - s0)

      // Lecho orgánico inclinado de césped altiplánico y tierra pisada junto a los troncos
      const iw = hw - 0.17
      const yW = hOeste - 0.06
      const yE = hEste - 0.06
      const yEn = (d) => yW + ((d + iw) / (2 * iw)) * (yE - yW)
      const pies = [
        ...plantas.map(([p]) => [p, 0, 1.5]),
        ...luces.map((p) => [p, 0, 1.05]),
      ]
      const sem = a[0] * 0.17 + a[1] * 0.29
      terreno(
        paño,
        s0,
        s1,
        () => -iw,
        () => iw,
        (_s, d) => yEn(d),
        (sm, dm) => tonoJardin(sm, dm, pies, sem, 0.05),
        sem,
        0.58,
        4,
        0.014,
      )

      // Muretes laterales: oeste (-d) más alto (0,58 m) y este (+d) más bajo (0,36 m),
      // paños rojizos gastados con juntas blancas finas cada ~1,35 m y remate terroso gastado.
      const nPanos = max(2, round(len / 1.35))
      const pasoM = len / nPanos
      for (const k of lados) {
        const d = k * (hw - 0.11)
        const hLado = k < 0 ? hOeste : hEste
        for (let j = 0; j < nPanos; j++) {
          const sx = s0 + (j + 0.5) * pasoM
          const colR = rojosMuro[(j + (k > 0 ? 1 : 0)) % rojosMuro.length]
          const colT = j % 2 ? tapa : tapaAlt
          caja(sx, hLado * 0.5, d, pasoM - 0.04, hLado, 0.22, colR)
          caja(sx, hLado + 0.018, d, pasoM - 0.02, 0.036, 0.232, colT)
          // Junta vertical blanca fina cada ~1,35 m
          const sj = s0 + j * pasoM
          caja(sj, hLado * 0.51, d, 0.044, hLado + 0.038, 0.234, j % 3 === 0 ? 0xcac3b7 : claro)
        }
        caja(s1, hLado * 0.51, d, 0.044, hLado + 0.038, 0.234, claro)
      }

      // Remates ochavados elevados en los extremos (observados en SV 2019–2022)
      const punta = (cx, dir) => {
        const hp = 0.72
        const r = hw * 0.92
        const pts = [
          [cx - dir * 0.35, -r],
          [cx + dir * 0.45, -r],
          [cx + dir * 0.95, -r * 0.5],
          [cx + dir * 0.95, r * 0.5],
          [cx + dir * 0.45, r],
          [cx - dir * 0.35, r],
        ]
        for (let i = 0; i < pts.length; i++) {
          const [p0, q0] = pts[i]
          const [p1, q1] = pts[(i + 1) % pts.length]
          const l = hypot(p1 - p0, q1 - q0)
          const g = atan2(-(q1 - q0), p1 - p0)
          caja((p0 + p1) * 0.5, hp * 0.5, (q0 + q1) * 0.5, l + 0.05, hp, 0.21, rojosMuro[i % rojosMuro.length], g)
          caja((p0 + p1) * 0.5, hp + 0.02, (q0 + q1) * 0.5, l + 0.06, 0.042, 0.232, tapa, g)
          caja(p0, hp * 0.51, q0, 0.065, hp + 0.04, 0.228, claro, g)
        }
        caja(cx + dir * 0.25, hp - 0.08, 0, 1.15, 0.08, r * 1.5, 0x62523f)
        for (let k = 0; k < 8; k++) {
          const ang = (k * 2 * PI) / 8
          viga([cx + dir * 0.25, hp - 0.02, 0], [cx + dir * 0.25 + 0.46 * cos(ang), hp + 0.46, 0.46 * sin(ang)], 0.048, k % 2 ? 0x4b6e37 : 0x5d7d43)
        }
      }
      if (remateIni) punta(0.95, -1)
      else caja(0.15, hOeste * 0.5, 0, 0.28, hOeste, ancho, rojo)
      if (remateFin) punta(L - 0.95, 1)
      else caja(L - 0.15, hOeste * 0.5, 0, 0.28, hOeste, ancho, rojo)
      // Luminarias altas rojas de doble brazo
      for (const s of luces) mastilDoble({ caja, tubo, viga }, s, 0, 9.3)
    }
  }
}

// Pórtico señalizador verde sobre Av. La Paz al llegar a Sargento Flores
// (observado en las vistas de 2015–2022, frente al muro camuflado del regimiento).
// Eje local: +s apunta al norte (-z) y +d apunta al este (+x).
function porticoLaPaz(conjunto) {
  const X = -747.3
  const Z = -243.5
  const ang = atan2(-137, -12.93)
  const W = 15.2 // ancho entre apoyos exteriores (aceras oeste y este)
  const y = 6.2
  conjunto(
    X,
    Z,
    ang,
    (bloqueo) => {
      bloqueo(0, -W * 0.5, 0.22)
      bloqueo(0, W * 0.5, 0.22)
      return ({ caja, tubo }) => {
        // Tres pilares metálicos: acera oeste, mediana y acera este
        for (const d of [-W * 0.5, 0, W * 0.5]) {
          tubo(0, 3.55, d, 0.13, 7.1, 0xb8b6ab)
          tubo(0, 0.42, d, 0.17, 0.84, 0x86827a)
        }
        // Celosía horizontal
        for (const k of lados) caja(0, y + k * 0.44, 0, 0.12, 0.07, W + 0.3, 0xb8b6ab)
        for (let i = -7; i <= 7; i++) caja(0, y, i * (W / 15), 0.05, 0.9, 0.05, 0xb8b6ab)
        // Cara sur (-s, tráfico que sube hacia el norte por la calzada este, d > 0):
        // señal amarilla 3.5 m + cartel verde CIUDADELAS
        caja(-0.12, y, 0.65, 0.08, 1.05, 1.05, tinta)
        caja(-0.15, y, 0.65, 0.04, 0.96, 0.96, oro)
        caja(-0.1, y, 3.35, 0.08, 1.15, 4.1, blanco)
        caja(-0.14, y, 3.35, 0.04, 1.05, 3.98, verdeSenal)
        // Cara norte (+s, tráfico que baja hacia el sur por la calzada oeste, d < 0):
        // carteles verdes TERMINAL/AEROPUERTO, RANCHERIA, C. SAN JOSE
        caja(0.1, y, -3.55, 0.08, 1.28, 6.4, blanco)
        caja(0.14, y, -3.55, 0.04, 1.18, 6.28, verdeSenal)
      }
    },
    {
      inscripciones: (escribir) => {
        // Mirando al norte (cara -s, izquierda=-d, derecha=+d)
        escribir('3.5 m', 0.72, 0.26, tinta, (u, v) => [-0.19, y + v, 0.65 + u])
        escribir('CIUDADELAS', 2.4, 0.28, blanco, (u, v) => [-0.19, y + 0.12 + v, 3.35 + u])
        // Mirando al sur (cara +s, izquierda=+d, derecha=-d)
        escribir('TERMINAL', 1.65, 0.24, blanco, (u, v) => [0.19, y + 0.24 + v, -1.45 - u])
        escribir('AEROPUERTO', 1.85, 0.24, blanco, (u, v) => [0.19, y - 0.16 + v, -1.45 - u])
        escribir('CENTRO', 1.5, 0.25, blanco, (u, v) => [0.19, y + 0.24 + v, -3.55 - u])
        escribir('RANCHERIA', 1.75, 0.24, blanco, (u, v) => [0.19, y - 0.16 + v, -3.55 - u])
        escribir('C. SAN JOSE', 1.75, 0.25, blanco, (u, v) => [0.19, y + v, -5.65 - u])
      },
    },
  )
}

// Garita camuflada al final norte de la mediana de La Paz (conservada de recintos.js).
function garitaNorteLaPaz(conjunto) {
  conjunto(-770.8, -531.6, PI * 0.5, (bloqueo) => {
    bloqueo(0, 0, 1.1)
    return ({ caja, tubo }) => {
      caja(0, 1.15, 0, 1.7, 2.3, 1.7, ocre)
      // Franjas de camuflaje discretas
      for (const k of lados) {
        caja(k * 0.86, 0.65, 0.2, 0.03, 0.6, 0.7, oscuro)
        caja(k * 0.86, 1.45, -0.3, 0.03, 0.55, 0.65, pardo)
        caja(0.25, 0.8, k * 0.86, 0.65, 0.55, 0.03, crema)
        caja(-0.3, 1.5, k * 0.86, 0.6, 0.5, 0.03, oscuro)
      }
      caja(0, 2.36, 0, 1.9, 0.14, 1.9, 0x4a3a2c)
      caja(0.2, 2.8, 0, 1.3, 0.7, 0.1, 0xc8b030)
      for (const s of [-0.3, 0.7]) tubo(s, 1.4, 0, 0.04, 2.8, acero)
    }
  })
}

function medianaLaPazNorte(conjunto) {
  // 5 tramos continuos desde el semáforo de Sargento Flores (z -244) hasta la garita (z -528),
  // respetando los cortes reales: hueco en z -345, cruce de Sotomayor (-381..-395),
  // hueco en z -432 y paso frente al pórtico del regimiento (-485..-501).
  const tramos = [
    [
      [-747.33, -244.0],
      [-756.01, -336.0],
      2.45,
      [
        [8.0, 9.2, 'pine'],
        [13.5, 9.8, 'pine'],
        [18.5, 6.8, 'pruned'],
        [24.0, 10.8, 'pine'],
        [30.0, 7.6, 'pruned'],
        [36.5, 10.4, 'pine'],
        [42.0, 7.2, 'pruned'],
        [47.5, 11.2, 'pine'],
        [53.0, 6.6, 'pruned'],
        [58.5, 10.2, 'pine'],
        [64.0, 7.8, 'bare'],
        [69.5, 11.0, 'pine'],
        [74.5, 6.8, 'pruned'],
        [79.5, 10.0, 'pine'],
        [84.0, 7.0, 'pruned'],
        [88.5, 9.6, 'pine'],
      ],
      [21, 51, 81],
    ],
    [
      [-757.15, -348.0],
      [-760.26, -381.0],
      2.65,
      [
        [4.5, 7.4, 'pruned'],
        [9.5, 10.2, 'pine'],
        [14.5, 6.8, 'pruned'],
        [19.5, 9.8, 'pine'],
        [24.5, 6.5, 'bare'],
        [29.0, 8.8, 'pine'],
      ],
      [16.5],
    ],
    [
      [-758.92, -395.0],
      [-761.69, -426.0],
      2.85,
      [
        [4.5, 9.4, 'pine'],
        [9.5, 6.8, 'pruned'],
        [14.5, 9.2, 'pine'],
        [19.5, 6.6, 'pruned'],
        [24.0, 8.8, 'pine'],
        [27.5, 5.6, 'bare'],
      ],
      [16],
    ],
    [
      [-762.68, -437.0],
      [-766.97, -485.0],
      2.95,
      [
        [4.5, 7.2, 'bare'],
        [9.5, 9.8, 'pine'],
        [14.5, 6.4, 'pruned'],
        [19.5, 9.4, 'pine'],
        [24.5, 7.0, 'bare'],
        [29.5, 6.4, 'pruned'],
        [34.5, 9.2, 'pine'],
        [39.5, 7.0, 'pruned'],
        [44.0, 9.6, 'pine'],
      ],
      [18, 42],
    ],
    [
      [-769.15, -501.0],
      [-771.55, -528.0],
      2.95,
      [
        [4.5, 6.2, 'bare'],
        [9.5, 10.2, 'pine'],
        [14.5, 11.4, 'pine'],
        [19.5, 7.4, 'pruned'],
        [23.5, 9.4, 'pine'],
      ],
      [17],
    ],
  ]
  for (const [a, b, ancho, plantas, luces] of tramos) {
    conjunto(...a, atan2(b[1] - a[1], b[0] - a[0]), tramoLaPaz(a, b, ancho, plantas, luces))
  }
  porticoLaPaz(conjunto)
  garitaNorteLaPaz(conjunto)
}

// Alameda verde con reja de hierro de Av. Sargento Flores (La Paz a Parque Achával).
function alamedaFlores(L, divisiones, arboles, luces, arbustos, puntas = [-1, 1]) {
  return (obstaculo, arbol) => {
    const tramos = []
    let a = 0.4
    for (const e of [...divisiones, L + 1.25]) {
      const b = e - 1.45
      tramos.push([a, b])
      for (let s = a + 0.15; s < b; s += 0.55) obstaculo(s, 0, 1.15)
      a = e + 1.45
    }
    for (const x of arboles) arbol(x, 0, 6.8 + 0.9 * sin(x * 0.31), 'bare')
    return ({ caja, tubo, globo, viga, paño }) => {
      const bord = 0xbcb19d
      const losa = 0xc9bdab
      const reja = 0x4b6444
      const metal = 0xb7b4a4
      caja(L * 0.5, 0.088, 0, L, 0.146, 2.5, losa)
      // Remates redondeados en los extremos de cruce
      for (const k of puntas) {
        const s = k < 0 ? 0 : L
        const n = 8
        const p = Array.from({ length: n + 1 }, (_, i) => [s + k * 1.55 * sin((i * PI) / n), -1.25 * cos((i * PI) / n)])
        for (let i = 0; i < n; i++) {
          const [p0, q0] = p[i]
          const [p1, q1] = p[i + 1]
          paño([s, 0.161, 0], [s, 0.161, 0], [p0, 0.161, q0], [p1, 0.161, q1], losa)
          caja((p0 + p1) * 0.5, 0.08, (q0 + q1) * 0.5, hypot(p1 - p0, q1 - q0) + 0.03, 0.16, 0.11, bord, atan2(-(q1 - q0), p1 - p0))
        }
      }
      for (const [t0, t1] of tramos) {
        const c = (t0 + t1) * 0.5
        const f = t1 - t0
        // Suelo orgánico subdividido con césped altiplánico variado y tierra pisada
        const pies = [
          [t0 + 0.65, 0, 1.2],
          [t1 - 0.65, 0, 1.2],
          ...arboles.filter((p) => p > t0 && p < t1).map((p) => [p, 0, 1.4]),
          ...luces.filter((p) => p > t0 && p < t1).map((p) => [p, 0, 0.95]),
          ...arbustos.filter((p) => p > t0 && p < t1).map((p) => [p, 0, 0.95]),
        ]
        const sem = L * 0.31 + t0 * 0.53
        terreno(
          paño,
          t0 + 0.04,
          t1 - 0.04,
          () => -0.98,
          () => 0.98,
          () => 0.218,
          (sm, dm) => tonoJardin(sm, dm, pies, sem, 0.06),
          sem,
          0.62,
          4,
          0.012,
        )
        // Juntas de losa sobre el borde de hormigón
        for (let sJ = t0 + 2.2; sJ < t1 - 0.8; sJ += 2.2) {
          caja(sJ, 0.165, 0, 0.04, 0.01, 2.48, juntaOsc)
        }
        for (const k of lados) {
          const d = k * 1.03
          caja(c, 0.225, d, f, 0.175, 0.11, bord)
          for (const h of [0.39, 0.82]) caja(c, h, d, f, 0.025, 0.03, reja)
          const n = max(1, ceil(f / 0.78))
          for (let j = 0; j <= n; j++) caja(t0 + (j * f) / n, 0.58, d, 0.032, 0.76, 0.03, reja)
          caja(c + k * f * 0.5, 0.215, 0, 0.13, 0.165, 2.04, bord)
        }
      }
      for (const [i, x] of arbustos.entries()) {
        const d = i % 2 ? 0.15 : -0.15
        const alto = i % 3 ? 0.86 : 1.02
        tubo(x, 0.5, d, 0.055, 0.62, 0x6c5840)
        globo(x, alto, d, 0.34, 0x455f27, 0.32)
        for (const k of lados) {
          globo(x + k * 0.24, alto - 0.05, d - k * 0.13, 0.27, k === 1 ? 0x526b2f : 0x3e5623, 0.25)
          globo(x - k * 0.11, alto + 0.19, d + k * 0.15, 0.22, 0x617836, 0.21)
        }
      }
      for (const x of luces) {
        tubo(x, 4.5, 0, 0.088, 8.84, 0xa6322c)
        tubo(x, 0.72, 0, 0.132, 1.27, 0x8d2d2e)
        for (const k of lados) {
          viga([x, 8.74, 0], [x, 9.03, k * 0.62], 0.08, 0x9b4835)
          caja(x, 9.01, k * 0.73, 0.35, 0.14, 0.57, metal)
          caja(x, 8.93, k * 0.79, 0.31, 0.07, 0.4, blanco)
        }
      }
    }
  }
}

function medianasFlores(conjunto) {
  // Eje recto común de Sargento Flores de La Paz a Potosí (z = -176.94 + (x + 436.93) * 0.12564)
  const zSF = (x) => -176.94 + (x + 436.93) * 0.12564
  const angSF = atan2(0.12564, 1)

  // Tramo 1: La Paz (-733.5) a Vásquez (-591.0), tres pasos transversales
  conjunto(
    -733.5,
    zSF(-733.5),
    angSF,
    alamedaFlores(
      143.6,
      [36.0, 72.0, 108.0],
      [8.0, 19.5, 29.0, 48.0, 61.5, 81.5, 95.0, 118.0, 132.0],
      [14.0, 55.0, 90.0, 127.0],
      [24.0, 42.5, 86.5, 122.0],
      [-1, 1],
    ),
  )

  // Tramo 2: Vásquez (-578.0) a 6 de Octubre (-461.5), captura 17
  conjunto(
    -578.0,
    zSF(-578.0),
    angSF,
    alamedaFlores(
      117.4,
      [34.0, 79.0],
      [10.5, 23.0, 41.5, 53.5, 67.0, 86.5, 101.0],
      [6.0, 39.0, 72.5, 106.0],
      [17.5, 29.0, 47.5, 60.5, 92.5, 111.0],
      [-1, 1],
    ),
  )

  // Tramo 3: 6 de Octubre (-437.0) a Potosí (-364.9), sobre la isleta central
  conjunto(
    -437.0,
    zSF(-437.0),
    angSF,
    alamedaFlores(
      72.7,
      [34.2],
      [7.0, 20.6, 51.8, 64.8],
      [4.0, 36.5, 67.8],
      [12.1, 26.7, 42.0, 55.4, 69.6],
      [-1, 1],
    ),
  )

  // Tramo 4: Potosí (-345.7) hasta el cruce hacia Parque Achával (-296.0)
  conjunto(
    -345.7,
    -165.43,
    0.1378,
    alamedaFlores(
      50.2,
      [],
      [7.0, 17.8, 30.5, 41.2],
      [4.7, 27.0, 45.5],
      [12.0, 24.0, 35.8, 44.0],
      [-1, 1],
    ),
  )
}

// Jardinera escalonada de Potosí norte (Barrientos a Facultad Técnica): murete rojo
// con tapa blanca, cuerpo central elevado, arbustos bajos, pinos y luminarias dobles.
function tramoPotosi(L, bahias, pinos = []) {
  const paso = L / bahias
  return (obstaculo, arbol) => {
    for (let s = 0.2; s < L - 0.1; s += 0.65) obstaculo(s, 0, 0.92)
    for (const s of pinos) arbol(s, 0, 6.8 + (s % 2.4), 'pine')
    return ({ caja, tubo, globo, viga }) => {
      const hw = 0.76
      const h = 0.44
      const hAlto = 0.74
      for (let i = 0; i < bahias; i++) {
        const a = paso * i
        const b = a + paso
        const c = (a + b) * 0.5
        const len = paso - 1.15
        // Solera baja
        caja(c, 0.05, 0, len + 0.2, 0.1, hw * 2 + 0.22, 0xc4bcb0)
        // Base roja y césped del cuerpo bajo (césped ligeramente por encima de la base para evitar z-fighting)
        caja(c, h * 0.5, 0, len, h, hw * 2, rojo)
        caja(c, h - 0.005, 0, len - 0.34, 0.06, hw * 2 - 0.34, pasto)
        for (const k of lados) {
          caja(c, h + 0.035, k * (hw - 0.08), len + 0.06, 0.07, 0.2, claro)
        }
        for (const sEnd of [a + 0.58, b - 0.58]) {
          caja(sEnd, h + 0.035, 0, 0.22, 0.07, hw * 2 + 0.06, claro)
        }
        // Cuerpo central escalonado con doble ribete blanco (observado en fotos 2018–2024)
        const lenUp = Math.min(5.6, len * 0.28)
        caja(c, hAlto * 0.5, 0, lenUp, hAlto, hw * 1.88, rojo)
        caja(c, hAlto - 0.005, 0, lenUp - 0.3, 0.06, hw * 1.88 - 0.3, pasto)
        for (const k of lados) {
          caja(c, hAlto + 0.04, k * (hw * 0.94 - 0.08), lenUp + 0.08, 0.08, 0.2, claro)
        }
        for (const sUp of [c - lenUp * 0.5, c + lenUp * 0.5]) {
          caja(sUp, hAlto * 0.5, 0, 0.18, hAlto + 0.06, hw * 1.94, claro)
        }
        // Arbustos bajos ordenados (sin dodecaedros gigantes)
        for (let j = 0; j < 6; j++) {
          const s = a + 2.1 + j * ((paso - 4.2) / 5)
          if (pinos.some((p) => Math.abs(p - s) < 1.5)) continue
          const enAlto = Math.abs(s - c) < lenUp * 0.48
          const y0 = enAlto ? hAlto : h
          tubo(s, y0 + 0.22, 0, 0.04, 0.44, 0x6b523e)
          globo(s, y0 + 0.54, 0, 0.34, j % 2 ? 0x4b6a2c : 0x587634, 0.36)
          globo(s + 0.16, y0 + 0.68, 0.1, 0.24, 0x6a833c, 0.26)
          globo(s - 0.15, y0 + 0.64, -0.1, 0.22, 0x455f27, 0.24)
        }
        // Luminaria roja de doble brazo en cada bahía
        mastilDoble({ caja, tubo, viga }, a + paso * 0.26, 0, 8.5)
      }
    }
  }
}

function medianasPotosiNorte(conjunto) {
  // 1. Barrientos a Sotomayor: centrado exactamente entre los bordillos (114 y 206)
  const p1a = [-328.5, -277.6]
  const p1b = [-316.2, -321.0]
  conjunto(...p1a, atan2(p1b[1] - p1a[1], p1b[0] - p1a[0]), tramoPotosi(hypot(p1b[0] - p1a[0], p1b[1] - p1a[1]), 2, []))

  // 2. Sotomayor a Santa Cruz: centrado en la calzada ensanchada (18,6 m entre bordillos)
  const p2a = [-312.39, -335.53]
  const p2b = [-284.56, -448.13]
  conjunto(
    ...p2a,
    atan2(p2b[1] - p2a[1], p2b[0] - p2a[0]),
    tramoPotosi(hypot(p2b[0] - p2a[0], p2b[1] - p2a[1]), 5, [5.5, 8.5, 57.5, 60.5]),
  )

  // 3. Santa Cruz a Facultad Técnica: centrado en la calzada ensanchada (19,7 m entre bordillos)
  const p3a = [-279.95, -465.28]
  const p3b = [-253.64, -582.38]
  conjunto(...p3a, atan2(p3b[1] - p3a[1], p3b[0] - p3a[0]), tramoPotosi(hypot(p3b[0] - p3a[0], p3b[1] - p3a[1]), 5, [14, 48, 86]))
}

// Franja de tierra, balasto y bordillo en el costado oeste de Av. Héroes del Chaco
// (z -318 a +154, deteniéndose antes del empalme de Villarroel). La vía con su
// textura de balasto, rieles pulidos y durmientes a 0,62 m se dibuja con railway.js
// en bridges.js; aquí se aporta la explanada de balasto/tierra variada, el bordillo y la luz.
function medianaHeroesDelChaco(conjunto) {
  // Pares [bordeOeste(junto a 549), bordeEste(límite calzada de ~8,4 m), tipo]
  // tipo: 'alta' (bordillo 0,145 m y balasto elevado), 'cruce' (paso a nivel), 'rampa' (bajada a z -72,72), 'baja' (rasante junto al depósito)
  const nodos = [
    [[77.0, -318.0], [83.6, -316.2], 'alta'],
    [[61.6, -255.0], [67.0, -253.5], 'alta'],
    [[45.3, -188.0], [50.4, -186.6], 'cruce'],
    [[42.8, -176.0], [47.3, -174.8], 'alta'],
    [[32.1, -124.0], [35.6, -123.0], 'alta'],
    [[18.1, -87.0], [21.8, -86.0], 'rampa'],
    [[13.4, -72.72], [16.2, -72.0], 'baja'],
    [[7.6, -50.0], [9.5, -49.5], 'baja'],
    [[-6.2, -2.0], [-3.6, -1.3], 'baja'],
    [[-15.2, 30.0], [-11.5, 31.0], 'baja'],
    [[-31.8, 90.0], [-27.4, 91.2], 'baja'],
    [[-49.6, 154.0], [-44.6, 155.3], 'baja'],
  ]
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const paletaVia = [0x7b7268, 0x877d72, 0x93887b, 0x9e8f7b, 0xa8977f, 0xb1a089, 0x988974]
  const gravas = [0x6e6760, 0x867e75, 0x9a8f80, 0x797168]
  const bordillo = 0xc2bab0
  const bordilloAlt = 0xb7afa4

  let distLuz = 14
  for (let idx = 0; idx + 1 < nodos.length; idx++) {
    const [w0, e0, tipo] = nodos[idx]
    const [w1, e1] = nodos[idx + 1]
    const segLen = hypot((e1[0] + w1[0] - e0[0] - w0[0]) * 0.5, (e1[1] + w1[1] - e0[1] - w0[1]) * 0.5)
    const subs = max(1, ceil(segLen / 22))
    for (let k = 0; k < subs; k++) {
      const t0 = k / subs
      const t1 = (k + 1) / subs
      const wa = lerp(w0, w1, t0)
      const wb = lerp(w0, w1, t1)
      const ea = lerp(e0, e1, t0)
      const eb = lerp(e0, e1, t1)
      const ca = lerp(wa, ea, 0.5)
      const cb = lerp(wb, eb, 0.5)
      const L = hypot(cb[0] - ca[0], cb[1] - ca[1])
      const ang = atan2(cb[1] - ca[1], cb[0] - ca[0])
      const cs = cos(ang)
      const sn = sin(ang)
      const loc = ([x, z]) => {
        const dx = x - ca[0]
        const dz = z - ca[1]
        return [dx * cs + dz * sn, -dx * sn + dz * cs]
      }
      const lwa = loc(wa)
      const lwb = loc(wb)
      const lea = loc(ea)
      const leb = loc(eb)
      const eLen = hypot(leb[0] - lea[0], leb[1] - lea[1])
      const eGiro = atan2(-(leb[1] - lea[1]), leb[0] - lea[0])
      const ponerLuz = tipo === 'alta' && distLuz >= 34
      if (ponerLuz) distLuz = 0
      else distLuz += L

      conjunto(
        ca[0],
        ca[1],
        ang,
        (bloqueo) => {
          if (ponerLuz) {
            const mx = (lea[0] + leb[0]) * 0.5
            const mz = (lea[1] + leb[1]) * 0.5 + 0.35
            bloqueo(mx, mz, 0.14)
          }
          return ({ caja, tubo, viga, paño }) => {
            if (tipo !== 'cruce') {
              // Cota siempre por encima del asfalto (0) y debajo de railway.js (0,064 norte / 0,009 sur)
              const yA = tipo === 'alta' ? 0.046 : tipo === 'rampa' ? 0.046 * (1 - t0) + 0.004 * t0 : 0.004
              const yB = tipo === 'alta' ? 0.046 : tipo === 'rampa' ? 0.046 * (1 - t1) + 0.004 * t1 : 0.004
              const amp = tipo === 'alta' ? 0.005 : 0.002
              const sem = idx * 31.7 + k * 13.3
              terreno(
                paño,
                0,
                L,
                (u) => lea[1] + (leb[1] - lea[1]) * u,
                (u) => lwa[1] + (lwb[1] - lwa[1]) * u,
                (_s, _d, u) => yA + (yB - yA) * u,
                (sm, dm) => {
                  const onda =
                    0.5 +
                    0.28 * sin(sm * 0.45 + dm * 1.15 + sem) +
                    0.2 * cos(sm * 0.92 - dm * 1.8 + sem * 1.4) +
                    0.18 * (ruido(sm * 2.9 + dm * 5.3 + sem) - 0.5)
                  return paletaVia[Math.floor(max(0, min(0.999, onda)) * paletaVia.length)]
                },
                sem,
                0.82,
                4,
                amp,
                true,
              )
              // Grava suelta y pequeñas piedras de balasto junto al bordillo y muros
              const nG = max(8, round(L * 0.8))
              for (let j = 0; j < nG; j++) {
                const u = (j + 0.5) / nG
                const h2 = ruido(sem + j * 11.7 + 1.7)
                const yU = yA + (yB - yA) * u
                const pW = lerp(lwa, lwb, u)
                const pE = lerp(lea, leb, u)
                for (let g = 0; g < 2; g++) {
                  const hg = ruido(j * 13.7 + g * 29.1 + sem)
                  const q = lerp(pW, pE, 0.06 + 0.88 * hg)
                  const sz = 0.036 + 0.034 * h2
                  caja(q[0] + (hg - 0.5) * 0.7, yU + 0.008, q[1], sz, 0.011, sz * 0.78, gravas[(j + g) % gravas.length], hg * PI)
                }
              }
              // Bordillo de hormigón segmentado en el límite este (con juntas cada ~2 m)
              const hBord = tipo === 'alta' ? 0.145 : tipo === 'rampa' ? 0.12 : 0.088
              const nB = max(2, round(eLen / 2.0))
              for (let j = 0; j < nB; j++) {
                const f = (j + 0.5) / nB
                const bx = lea[0] + (leb[0] - lea[0]) * f
                const bz = lea[1] + (leb[1] - lea[1]) * f
                caja(bx, hBord * 0.5, bz, eLen / nB - 0.035, hBord, 0.24, j % 2 ? bordillo : bordilloAlt, eGiro)
              }
            }
            // Luminaria roja de brazo simple hacia la calzada este (d < 0 apunta al este cuando +s va al sur)
            if (ponerLuz) {
              const lx = (lea[0] + leb[0]) * 0.5
              const lz = (lea[1] + leb[1]) * 0.5 + 0.35
              tubo(lx, 4.25, lz, 0.085, 8.5, 0xb3242c)
              tubo(lx, 0.6, lz, 0.12, 1.2, 0x8d2d2e)
              viga([lx, 8.3, lz], [lx, 8.65, lz - 1.65], 0.06, 0xb3242c)
              caja(lx, 8.64, lz - 1.85, 0.32, 0.13, 0.72, 0xdadbd6)
              caja(lx, 8.57, lz - 1.88, 0.26, 0.05, 0.5, 0xf6f0d2)
            }
          }
        },
        { entero: true },
      )
    }
  }
}

export function medianasNorte(conjunto) {
  medianaLaPazNorte(conjunto)
  medianasFlores(conjunto)
  medianasPotosiNorte(conjunto)
  medianaHeroesDelChaco(conjunto)
}
