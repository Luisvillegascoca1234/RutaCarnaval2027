// Medianas y equipamiento central de las avenidas anchas del norte:
// Av. La Paz (tramo norte, z -243 a -530) y Av. Sargento Flores (La Paz a Parque Achával).
// Absorbe las medianas viejas (medianaLaPaz de noreste/recintos.js y alamedasFlores
// de senalesFlores.js) para mantener continuidad real y evitar duplicados.
const { sin, cos, PI, hypot, atan2, max, round, ceil } = Math
const lados = [-1, 1]

const rojo = 0xa8463a
const tapa = 0xd29c8e
const claro = 0xe6e0d4
const pasto = 0x6b8444
const acero = 0x9a9d9c
const blanco = 0xf2f1e8
const verdeSenal = 0x147558
const oro = 0xe3ab4c
const tinta = 0x2c2e2a
const ocre = 0xa8763c
const oscuro = 0x35271f
const pardo = 0x6b432a
const crema = 0xd2b27c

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

// Jardinera de Av. La Paz: murete rojizo con juntas/pilastras blancas, tapa clara,
// remates ochavados en las puntas (más altos), césped, pinos, agaves y luminarias.
function tramoLaPaz(a, b, ancho, plantas, luces, { remateIni = true, remateFin = true } = {}) {
  const L = hypot(b[0] - a[0], b[1] - a[1])
  const hw = ancho * 0.5
  return (bloqueo, plantar) => {
    for (let s = 0.6; s < L - 0.3; s += 0.9) bloqueo(s, 0, hw + 0.08)
    for (const [s, h, forma] of plantas) plantar(s, 0, h, forma)
    return ({ caja, tubo, globo, viga, paño }) => {
      const h = 0.48
      // Solera baja perimetral
      caja(L * 0.5, 0.06, 0, L + 0.2, 0.12, ancho + 0.24, 0xbdb5a8)
      // Muretes laterales con tapa y juntas verticales blancas cada ~2,4 m
      const s0 = remateIni ? 1.4 : 0.25
      const s1 = remateFin ? L - 1.4 : L - 0.25
      const len = max(0.5, s1 - s0)
      const mid = (s0 + s1) * 0.5
      // Césped interior
      caja(mid, h - 0.06, 0, len, 0.08, ancho - 0.32, pasto)
      for (const k of lados) {
        const d = k * (hw - 0.12)
        caja(mid, h * 0.5, d, len, h, 0.24, rojo)
        caja(mid, h + 0.025, d, len + 0.06, 0.06, 0.31, tapa)
        const n = max(1, round(len / 2.4))
        for (let j = 0; j <= n; j++) {
          caja(s0 + (len * j) / n, h * 0.52, d, 0.12, h + 0.04, 0.32, claro)
        }
      }
      // Remates ochavados elevados en los extremos (observados en las fotos de 2019–2022)
      const punta = (cx, dir) => {
        const hp = 0.74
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
          caja((p0 + p1) * 0.5, hp * 0.5, (q0 + q1) * 0.5, l + 0.06, hp, 0.22, rojo, g)
          caja((p0 + p1) * 0.5, hp + 0.03, (q0 + q1) * 0.5, l + 0.08, 0.07, 0.28, claro, g)
          caja(p0, hp * 0.5, q0, 0.24, hp + 0.04, 0.24, claro, g)
        }
        caja(cx + dir * 0.25, hp - 0.08, 0, 1.15, 0.08, r * 1.5, 0x7b6a52)
        // Agave o mata ornamental en la cabecera
        for (let k = 0; k < 5; k++) {
          const ang = (k * 2 * PI) / 5
          viga([cx + dir * 0.25, hp - 0.02, 0], [cx + dir * 0.25 + 0.45 * cos(ang), hp + 0.48, 0.45 * sin(ang)], 0.06, 0x4f763a)
        }
      }
      if (remateIni) punta(0.95, -1)
      else caja(0.15, h * 0.5, 0, 0.28, h, ancho, rojo)
      if (remateFin) punta(L - 0.95, 1)
      else caja(L - 0.15, h * 0.5, 0, 0.28, h, ancho, rojo)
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
        [15, 10.2, 'pine'],
        [24, 10.8, 'pine'],
        [41, 10.5, 'pine'],
        [50, 7.2, 'pruned'],
        [59, 10.2, 'pine'],
        [67, 7.8, 'bare'],
        [75, 11.0, 'pine'],
        [83, 6.8, 'pruned'],
        [88, 9.4, 'pine'],
      ],
      [20, 51, 80],
    ],
    [
      [-757.15, -348.0],
      [-760.26, -381.0],
      2.65,
      [
        [6, 7.4, 'pruned'],
        [14, 9.8, 'pine'],
        [22, 6.5, 'bare'],
        [28, 8.6, 'pine'],
      ],
      [16],
    ],
    [
      [-758.92, -395.0],
      [-761.69, -426.0],
      2.85,
      [
        [5, 9.2, 'pine'],
        [13, 7.0, 'pruned'],
        [21, 8.8, 'pine'],
        [26, 5.2, 'bare'],
      ],
      [15],
    ],
    [
      [-762.68, -437.0],
      [-766.97, -485.0],
      2.95,
      [
        [5, 7.2, 'bare'],
        [11, 9.8, 'pine'],
        [17, 6.4, 'pruned'],
        [25, 7.0, 'bare'],
        [31, 6.2, 'pruned'],
        [38, 8.6, 'pine'],
        [43, 9.2, 'bare'],
      ],
      [18, 42],
    ],
    [
      [-769.15, -501.0],
      [-771.55, -528.0],
      2.95,
      [
        [6, 5.8, 'bare'],
        [14, 11.5, 'pine'],
        [21, 7.4, 'pruned'],
      ],
      [19],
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
        caja(c, 0.19, 0, f, 0.08, 2.08, 0x7b814a)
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
        const d = i % 2 ? 0.18 : -0.17
        const alto = i % 3 ? 1.12 : 1.4
        tubo(x, 0.62, d, 0.075, 0.84, 0x756248)
        for (const k of lados) {
          globo(x + k * 0.25, alto, d - k * 0.15, 0.74, k === 1 ? 0x4b642a : 0x586f31, 0.72)
          globo(x - 0.04, alto + 0.34, d + k * 0.17, 0.55, 0x637c37, 0.58)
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

// Franja de tierra y vía férrea en el costado oeste de Av. Héroes del Chaco
// (z -318 a +154, deteniéndose antes del empalme de Villarroel). Reduce el
// asfalto visible a los 8,4–8,6 m reales sin invadir la ruta del Carnaval.
function medianaHeroesDelChaco(conjunto) {
  // Pares [bordeOeste(junto a 549), bordeEste(límite calzada de ~8,4 m), tipo]
  // tipo: 'alta' (bordillo 0,14 m y tierra compactada), 'cruce' (paso a nivel), 'baja' (borde rasante junto al depósito)
  const nodos = [
    [[77.0, -318.0], [83.6, -316.2], 'alta'],
    [[61.6, -255.0], [67.0, -253.5], 'alta'],
    [[45.3, -188.0], [50.4, -186.6], 'cruce'],
    [[42.8, -176.0], [47.3, -174.8], 'alta'],
    [[32.1, -124.0], [35.6, -123.0], 'alta'],
    [[18.1, -87.0], [21.8, -86.0], 'alta'],
    [[7.6, -50.0], [9.5, -49.5], 'baja'],
    [[-6.2, -2.0], [-3.6, -1.3], 'baja'],
    [[-15.2, 30.0], [-11.5, 31.0], 'baja'],
    [[-31.8, 90.0], [-27.4, 91.2], 'baja'],
    [[-49.6, 154.0], [-44.6, 155.3], 'baja'],
  ]
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const tierra = 0xb9a68d
  const tierraSur = 0xc1ae94
  const grava = 0xa7947b
  const riel = 0x5c4a3f
  const durmiente = 0x826f5b
  const bordillo = 0xc6beb1

  let distLuz = 14
  for (let idx = 0; idx + 1 < nodos.length; idx++) {
    const [w0, e0, tipo] = nodos[idx]
    const [w1, e1] = nodos[idx + 1]
    const segLen = hypot((e1[0] + w1[0] - e0[0] - w0[0]) * 0.5, (e1[1] + w1[1] - e0[1] - w0[1]) * 0.5)
    const subs = max(1, ceil(segLen / 24))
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
      const anchoA = hypot(ea[0] - wa[0], ea[1] - wa[1])
      const anchoB = hypot(eb[0] - wb[0], eb[1] - wb[1])
      // La vía (trocha métrica 1,0 m) va centrada en la franja o a ~1,5 m del borde este.
      const offsetVia = (w) => Math.min(w * 0.5, 1.55)
      const va = [ea[0] + ((wa[0] - ea[0]) * offsetVia(anchoA)) / anchoA, ea[1] + ((wa[1] - ea[1]) * offsetVia(anchoA)) / anchoA]
      const vb = [eb[0] + ((wb[0] - eb[0]) * offsetVia(anchoB)) / anchoB, eb[1] + ((wb[1] - eb[1]) * offsetVia(anchoB)) / anchoB]
      const lva = loc(va)
      const lvb = loc(vb)
      const vLen = hypot(lvb[0] - lva[0], lvb[1] - lva[1])
      const vGiro = atan2(-(lvb[1] - lva[1]), lvb[0] - lva[0])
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
          // Sólo un disco pequeño para el mástil de luminaria dentro de la franja de tierra.
          if (ponerLuz) {
            const mx = (lea[0] + leb[0]) * 0.5
            const mz = (lea[1] + leb[1]) * 0.5 + 0.35
            bloqueo(mx, mz, 0.14)
          }
          return ({ caja, tubo, viga, paño }) => {
            const ySuelo = tipo === 'alta' ? 0.085 : 0.055
            const colSuelo = tipo === 'baja' ? tierraSur : tierra
            if (tipo !== 'cruce') {
              // Suelo de tierra apisonada que cubre de bordillo oeste a borde este
              paño([lwa[0], ySuelo, lwa[1]], [lwb[0], ySuelo, lwb[1]], [leb[0], ySuelo, leb[1]], [lea[0], ySuelo, lea[1]], colSuelo)
              // Franja de balasto/grava bajo los rieles
              const gx = (lva[0] + lvb[0]) * 0.5
              const gz = (lva[1] + lvb[1]) * 0.5
              caja(gx, ySuelo + 0.005, gz, vLen + 0.08, 0.02, 1.55, grava, vGiro)
              // Bordillo de hormigón en el límite este de la franja (separa del asfalto de 8,4 m)
              const hBord = tipo === 'alta' ? 0.145 : 0.095
              caja((lea[0] + leb[0]) * 0.5, hBord * 0.5, (lea[1] + leb[1]) * 0.5, eLen + 0.06, hBord, 0.24, bordillo, eGiro)
            }
            // Dos rieles metálicos de trocha métrica (1,0 m)
            const yRiel = tipo === 'cruce' ? 0.03 : ySuelo + 0.035
            const nxV = -(lvb[1] - lva[1]) / vLen
            const nzV = (lvb[0] - lva[0]) / vLen
            const rmx = (lva[0] + lvb[0]) * 0.5
            const rmz = (lva[1] + lvb[1]) * 0.5
            for (const sgn of lados) {
              caja(rmx + nxV * sgn * 0.5, yRiel, rmz + nzV * sgn * 0.5, vLen + 0.06, 0.065, 0.075, riel, vGiro)
            }
            // Durmientes a ras de la tierra en el tramo norte (al sur quedan cubiertos por arena)
            if (tipo === 'alta') {
              const nDur = max(1, round(vLen / 1.8))
              for (let j = 0; j < nDur; j++) {
                const f = (j + 0.5) / nDur
                const dx = lva[0] + (lvb[0] - lva[0]) * f
                const dz = lva[1] + (lvb[1] - lva[1]) * f
                caja(dx, ySuelo + 0.015, dz, 0.22, 0.03, 1.75, durmiente, vGiro)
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
