import { CARTEL, CHAPA, HIERRO, MOLDURA, PERSIANA, PIEDRA, TABLA, VIDRIO } from './materia'
import { random } from './path'
import { seguirMuro } from './seguirMuro'
// Iglesia Matriz en la esquina opuesta al Banco Bisa. Coordenadas en metros.
// La catedral y el campanario se ven desde La Plata (92 y 93) y Mier (94–96).
const tau = Math.PI * 2,
  iron = HIERRO | 0x353433,
  chalk = 0xede5ce,
  red = 0x94412c,
  shadow = 0x212730,
  stone = 0xb3a082
export function cathedralPaint(id, { w, h, rect, text, c }) {
  const font = 'bold 100px Arial'
  if (id === 'fortaleza') {
    rect(0, 0, w, h, '#263d6d')
    rect(0, 0.01, w, 0.032, '#acb5bf')
    text('Banco Fortaleza', 2.215, 0.356, 0.496, '#ed6842', 3.381, font)
    for (let i = 0; i < 3; i++) rect(0.107 + 0.135 * i, 0.357, 0.107, 0.36, '#ebebde')
    rect(0.08, 0.71, 0.441, 0.098, '#ecebd9')
    return
  }
  if (id === 'optica') {
    rect(0, 0, w, h, '#eee5ca')
    text('ÓPTICA DE LA ROCHA', 1.52, 1.073, 0.343, '#383430', 2.928, font)
    text('Con clara visión del futuro', 1.5, 0.097, 0.204, '#524331', 2.91, 'italic 100px Georgia')
    c.fillStyle = '#22282c'
    c.beginPath()
    c.ellipse(1.49, 0.686, 0.535, 0.247, 0, 0, tau)
    c.fill()
    for (const [size, col] of [
      [0.302, '#ede6d0'],
      [0.151, '#181e20'],
      [0.061, 'white'],
    ]) {
      c.fillStyle = col
      c.beginPath()
      c.arc(1.493, 0.686, size, 0, tau)
      c.fill()
    }
  }
}

// El conjunto se midió con la esquina de La Plata en su sitio antiguo: catorce metros de
// verja hasta el lote siguiente y la calle abierta un metro hacia el fondo. Al alinearse
// La Plata la esquina avanza y el frente se acorta. Las gradas de la Catedral no se mueven,
// así que ceden el jardín y la casa parroquial, nunca el campanario; el banco va con La Plata.
export function linderosMatriz(w) {
  const falta = 14 - w.width,
    nudos = [
      [0, 0],
      [3.6, 3.6 - falta * 0.28],
      [9.3, 9.3 - falta * 0.28],
      [26.75, 26.75 - falta],
    ]
  const frente = (x) => {
    if (x <= 0) return x
    for (let i = 1; i < nudos.length; i++) {
      const [a, c] = nudos[i - 1],
        [d, e] = nudos[i]
      if (x <= d) return c + ((x - a) * (e - c)) / (d - a)
    }
    return x - falta
  }
  // Muro de La Plata a la altura del banco, en metros desde la esquina.
  const [sur, norte] = [
    [-936.31, 1160.22, 0.1],
    [-932.15, 1148.58, 0.03],
  ].map(([x, z, vuelo]) => {
    const [X, Z] = seguirMuro([x, z])
    return w.width / 2 - (X - w.x) * w.u - (Z - w.z) * w.v + vuelo
  })
  // La fachada del banco se cuenta desde Junín: su cuerpo avanza lo que se acorta la cuadra.
  const [[a, c], [d, e]] = [
    [-939.92, 1170.33],
    [-911.25, 1090.04],
  ].map((v) => seguirMuro(v))
  const avance = 85.98 - Math.hypot(d - a, e - c)
  let eje = frente,
    fondo = 0
  return {
    sur,
    norte,
    punto: (x, z) => [eje(x), z + fondo],
    pieza(x, z, size) {
      const l = eje(x - size / 2),
        r = eje(x + size / 2)
      return [(l + r) / 2, z + fondo, r - l]
    },
    banco() {
      eje = (x) => x + sur
      fondo = avance
    },
    calle() {
      eje = (x) => x
      fondo = 0
    },
  }
}

export function cathedral({ b, wire, quad, arch, surface, arbol, linderos }) {
  // El centro del campanario se retranquea para dejar el jardín en la esquina.
  const ox = 6.47,
    oz = -7.33
  const wall = (n, x, y, z) =>
    [
      [ox + x, y, oz + z],
      [ox - z, y, oz + x],
      [ox - x, y, oz - z],
      [ox + z, y, oz - x],
    ][n]
  const mass = (a, h, d, y, col) => b(ox, y, oz, a, h, d, col)
  const cap = (y, w, h, c) => mass(w, h, w, y, c)
  const section = (n, x, y, z, dx, dy, dz, c) => {
    const p = wall(n, x, y, z)
    b(...p, n % 2 ? dz : dx, dy, n % 2 ? dx : dz, c)
  }

  // Utilidad para construir muros, arcos, balcones y verjas sobre caras con cualquier ángulo.
  function makeFace(x0, z0, x1, z1) {
    const len = Math.hypot(x1 - x0, z1 - z0)
    const tx = (x1 - x0) / len,
      tz = (z1 - z0) / len
    const nx = -tz,
      nz = tx
    const wp = (u, y, d = 0) => [x0 + tx * u + nx * d, y, z0 + tz * u + nz * d]
    const fquad = (u0, y0, u1, y1, d, col) =>
      quad(wp(u0, y0, d), wp(u1, y0, d), wp(u1, y1, d), wp(u0, y1, d), col)
    const fbox = (u, y, d, w, h, depth, col) => {
      const u0 = u - w * 0.5,
        u1 = u + w * 0.5,
        y0 = y - h * 0.5,
        y1 = y + h * 0.5,
        d0 = d - depth * 0.5,
        d1 = d + depth * 0.5
      quad(wp(u0, y0, d1), wp(u1, y0, d1), wp(u1, y1, d1), wp(u0, y1, d1), col)
      quad(wp(u1, y0, d0), wp(u0, y0, d0), wp(u0, y1, d0), wp(u1, y1, d0), col)
      quad(wp(u0, y1, d1), wp(u1, y1, d1), wp(u1, y1, d0), wp(u0, y1, d0), col)
      quad(wp(u0, y0, d0), wp(u1, y0, d0), wp(u1, y0, d1), wp(u0, y0, d1), col)
      quad(wp(u1, y0, d1), wp(u1, y0, d0), wp(u1, y1, d0), wp(u1, y1, d1), col)
      quad(wp(u0, y0, d0), wp(u0, y0, d1), wp(u0, y1, d1), wp(u0, y1, d0), col)
    }
    const fwire = (u0, y0, d0, u1, y1, d1, t, col) => wire(wp(u0, y0, d0), wp(u1, y1, d1), t, col)
    return { len, tx, tz, nx, nz, wp, fquad, fbox, fwire }
  }

  // --- CAMPANARIO Y TORRE DEL RELOJ (Sillería de piedra labrada) ---
  cap(3.772, 5.22, 7.544, stone)
  for (const y of [0.65, 6.376, 7.42, 13.762, 19.731, 23.69]) {
    const w = y < 7 ? 5.45 : y < 14 ? 5.866 : y < 20 ? 5.38 : 4.86
    cap(y - 0.213, w - 0.17, 0.185, 0xccb998)
    cap(y - 0.062, w, 0.11, 0xb3a080)
    cap(y + 0.122, w + 0.163, 0.274, 0xe0ceaa)
    cap(y + 0.286, w + 0.257, 0.087, 0xac9274)
  }
  for (let n = 0; n < 4; n++) {
    // Sillares del zócalo con juntas y patina en hiladas inferiores.
    for (let j = 0; j < 14; j++) {
      for (let k = 0; k < 5; k++) {
        const darkBase = j < 5 ? [0x8f7f67, 0x9c8c73, 0x867761, 0x95856c] : [0xad9b82, 0xbca98a, 0xb2a187, 0xb6a287]
        section(
          n,
          (k - 2) * 1.043,
          0.39 + j * 0.484,
          2.613,
          1.028,
          0.468,
          0.036,
          darkBase[(j + k * n + k) % 4],
        )
      }
    }
    for (const [base, top, level, s, r, hasBell] of [
      [7.71, 13.56, 10.874, 2.596, 1.129, false],
      [14.09, 19.56, 17.38, 2.31, 0.85, true],
    ]) {
      const thick = 0.659
      for (const k of [-1, 1]) {
        section(
          n,
          k * (s + r) * 0.5,
          (base + top) * 0.5,
          s - thick * 0.5,
          s - r,
          top - base,
          thick,
          stone,
        )
        section(
          n,
          k * (s - 0.379),
          (base + top) * 0.5,
          s + 0.068,
          0.413,
          top - base,
          0.226,
          0xc5ae8c,
        )
        section(n, k * (s - 0.379), base + 0.144, s + 0.129, 0.592, 0.291, 0.307, 0xd9c19a)
        section(n, k * (s - 0.379), top - 0.122, s + 0.131, 0.655, 0.238, 0.314, 0xddc399)
        section(
          n,
          k * (r + 0.131),
          (level + base) * 0.5,
          s + 0.031,
          0.261,
          level - base,
          0.109,
          0xb29a78,
        )
      }
      const arc = (j, rad, d) =>
        wall(n, rad * Math.cos((j * tau) / 40), level + rad * Math.sin((j * tau) / 40), d)
      for (let j = 0; j < 20; j++) {
        const a = arc(j, r, s),
          d = arc(j + 1, r, s)
        const ceiling = (k) => wall(n, r * Math.cos((k * tau) / 40), top, s)
        quad(a, d, ceiling(j + 1), ceiling(j), stone)
        quad(a, d, arc(j + 1, r, s - thick), arc(j, r, s - thick), 0x99805d)
        quad(
          arc(j, r, s + 0.092),
          arc(j + 0.986, r, s + 0.092),
          arc(j + 0.986, r + 0.262, s + 0.092),
          arc(j, r + 0.262, s + 0.092),
          j % 2 ? 0xc6af90 : 0xcbb591,
        )
      }
      // Clave del arco
      section(n, 0, level + r + 0.14, s + 0.12, 0.26, 0.34, 0.14, 0xd8c39f)
      if (!hasBell) {
        // Primer cuerpo abierto con balaustrada de piedra (fotos 5 y 6).
        section(n, 0, base + 0.92, s + 0.037, r * 2, 0.134, 0.344, 0xdeccad)
        for (let i = -3; i <= 3; i++) {
          const x = i * 0.297
          section(n, x, base + 0.43, s, 0.107, 0.85, 0.156, 0xdbc69f)
          section(n, x, base + 0.32, s, 0.168, 0.267, 0.187, 0xc5b08c)
        }
      } else {
        // Segundo cuerpo: campanas de bronce oscuro colgadas de yugo.
        section(n, 0, level + 0.087, s - 0.59, 2 * r + 0.03, 0.191, 0.162, 0x45382d)
        const scale = 0.78
        const bronze = [0x584327, 0x675030, 0x4d3a22, 0x7c623d]
        const profile = [
          [0, 0.108],
          [0.226, 0.054],
          [0.373, -0.147],
          [0.41, -0.619],
          [0.487, -0.826],
          [0.596, -0.96],
          [0.584, -1.012],
          [0.46, -0.965],
          [0.245, -0.533],
          [0, -0.496],
        ]
        for (let i = 0; i < profile.length - 1; i++)
          for (let j = 0; j < 16; j++) {
            const p = (m, j) =>
              wall(
                n,
                Math.sin((tau * j) / 16) * profile[m][0] * scale,
                level + profile[m][1] * scale,
                s - 0.573 + Math.cos((tau * j) / 16) * profile[m][0] * scale,
              )
            quad(
              p(i, j),
              p(i + 1, j),
              p(i + 1, j + 1),
              p(i, j + 1),
              i > 5 ? 0x352817 : bronze[[1, 0, 1, 1, 3, 2][i]],
            )
          }
        section(n, 0, level - 0.924 * scale, s - 0.558, 0.076, 0.448, 0.074, iron)
        section(n, 0, level - 1.082 * scale, s - 0.558, 0.164, 0.149, 0.145, 0x392d20)
      }
      // Reflectores en esquinas de cornisa
      section(n, s - 0.05, top + 0.44, s + 0.08, 0.24, 0.16, 0.24, 0x26282a)
    }
  }
  // Cuerpo del reloj con baranda perimetral, frontones triangulares y cúpula metálica clara.
  cap(21.68, 4.511, 3.36, 0xc2ae8c)
  for (let n = 0; n < 4; n++) {
    const p = (a, r, d) => wall(n, Math.sin(a) * r, 21.68 + Math.cos(a) * r, d)
    for (let k = 0; k < 60; k++) {
      const a = (k * tau) / 60,
        g = ((k + 1) * tau) / 60
      quad(p(a, 0, 2.318), p(a, 1.08, 2.318), p(g, 1.08, 2.318), p(g, 0, 2.318), 0xf8f9f7)
      quad(p(a, 1.07, 2.353), p(a, 1.15, 2.353), p(g, 1.15, 2.353), p(g, 1.07, 2.353), iron)
      const r = k % 5 ? 0.94 : 0.84
      quad(
        p(a - 0.016, r, 2.331),
        p(a + 0.016, r, 2.331),
        p(a + 0.016, 1.01, 2.331),
        p(a - 0.016, 1.01, 2.331),
        iron,
      )
    }
    for (const [a, l] of [
      [1.025, 0.76],
      [-0.96, 0.52],
    ]) {
      quad(
        p(a - 1.571, 0.055, 2.363),
        p(a + 0.012, l, 2.363),
        p(a - 0.012, l, 2.363),
        p(a + 1.571, 0.055, 2.363),
        iron,
      )
      wire(p(a, 0, 2.374), p(a, l, 2.374), 0.032, iron)
    }
    for (const k of [-1, 1]) {
      section(n, k * 1.991, 21.73, 2.281, 0.219, 3.596, 0.177, 0xd6c3a3)
    }
    section(n, 2.48, 20.64, 2.48, 0.22, 0.16, 0.22, 0x26282a)
    // Barandilla metálica fina sobre la cornisa inferior del reloj (foto 6).
    for (const yr of [20.48, 20.86]) wire(wall(n, -2.56, yr, 2.56), wall(n, 2.56, yr, 2.56), 0.025, iron)
    for (let i = -5; i <= 5; i++) wire(wall(n, i * 0.51, 20.02, 2.56), wall(n, i * 0.51, 20.88, 2.56), 0.022, iron)
    // Frontón triangular sobre cada reloj (fotos 4 y 6).
    const gL = wall(n, -2.16, 23.98, 2.34),
      gR = wall(n, 2.16, 23.98, 2.34),
      gT = wall(n, 0, 24.78, 2.34)
    quad(gL, gR, gT, gT, 0xcab693)
    const gLo = wall(n, -2.26, 23.96, 2.41),
      gRo = wall(n, 2.26, 23.96, 2.41),
      gTo = wall(n, 0, 24.88, 2.41)
    quad(gLo, gTo, wall(n, 0, 24.76, 2.41), wall(n, -2.14, 23.96, 2.41), 0xe1cfa9)
    quad(gTo, gRo, wall(n, 2.14, 23.96, 2.41), wall(n, 0, 24.76, 2.41), 0xe1cfa9)
    // Cúpula cuadrada de cinc claro con nervios en aristas (foto 6).
    const hp = (j, k) => {
      const f = j / 10
      const rad = 2.24 * Math.cos(f * Math.PI * 0.5)
      const yy = 24.0 + 2.98 * Math.pow(Math.sin(f * Math.PI * 0.5), 0.9)
      return wall(n, k * rad, yy, rad)
    }
    for (let j = 0; j < 10; j++) {
      quad(hp(j, -1), hp(j, 1), hp(j + 1, 1), hp(j + 1, -1), j % 2 ? 0xd2d8dc : 0xc9d1d6)
      wire(hp(j, -1), hp(j + 1, -1), 0.058, 0x7c868d)
    }
  }
  cap(27.02, 0.34, 0.24, 0xa8afb4)
  cap(27.76, 0.082, 1.56, iron)
  mass(0.76, 0.082, 0.078, 28.12, iron)

  // --- EDIFICIO ANEXO DE LA TORRE (Casa Parroquial, 3 plantas con techo a aguas, chaflán y retorno) ---
  // Retranqueado ~4.25 m tras la verja y el jardín frontal (fotos 2, 4, 5 y 6).
  const stucco = 0xeee7da
  const brickA = MOLDURA | 0x8e4635,
    brickB = MOLDURA | 0x9b503d,
    brickC = MOLDURA | 0x7e3d2e
  const sillCol = MOLDURA | 0xa9a194,
    slabCol = 0xb5ada0,
    slabUnder = 0x948c7f
  const woodDark = TABLA | 0x693e24,
    woodMid = TABLA | 0x825130,
    curtain = 0xc9beac,
    glassDark = 0x26313a
  const roofA = CHAPA | 0x7e8a94,
    roofB = CHAPA | 0x89959e,
    rafterCol = TABLA | 0x543a28,
    plinthCol = PIEDRA | 0x7e7a72

  function drawArchOpening(f, u, yBase, ySpring, r, opts = {}) {
    const { spandrel = false, balconyDoor = false, ground = false, stoneArch = false, door = false } = opts
    const w = r * 2
    const rectH = ySpring - yBase
    const dGlass = 0.022
    const glassCol = door ? 0x8f5b2c : balconyDoor ? 0x5c646b : glassDark
    // Fondo del vano rectangular + semicircular por delante del plano de estuco (d = 0)
    f.fquad(u - r, yBase, u + r, ySpring, dGlass, glassCol)
    for (let k = 0; k < 14; k++) {
      const a0 = (k * Math.PI) / 14,
        a1 = ((k + 1) * Math.PI) / 14
      const p0 = f.wp(u + Math.cos(a0) * r, ySpring + Math.sin(a0) * r, dGlass)
      const p1 = f.wp(u + Math.cos(a1) * r, ySpring + Math.sin(a1) * r, dGlass)
      quad(f.wp(u, ySpring, dGlass), p0, p1, f.wp(u, ySpring, dGlass), door ? glassDark : balconyDoor ? 0x6b747a : glassDark)
    }
    // Cortinas claras tras puertas de balcón en 3er piso (foto 5)
    if (balconyDoor) {
      f.fquad(u - r + 0.08, yBase + 0.08, u + r - 0.08, ySpring - 0.06, dGlass + 0.012, curtain)
      f.fquad(u - r + 0.14, yBase + 0.1, u + r - 0.14, yBase + 0.72, dGlass + 0.02, 0x9b6b3a)
    }
    // Carpintería de madera (marco, parteluces y abanico semicircular)
    const fr = door ? 0x704320 : woodDark
    f.fbox(u - r + 0.045, yBase + rectH * 0.5, dGlass + 0.032, 0.085, rectH, 0.07, fr)
    f.fbox(u + r - 0.045, yBase + rectH * 0.5, dGlass + 0.032, 0.085, rectH, 0.07, fr)
    f.fbox(u, yBase + 0.04, dGlass + 0.032, w, 0.075, 0.07, fr)
    f.fbox(u, ySpring, dGlass + 0.042, w, 0.075, 0.08, fr)
    f.fbox(u, yBase + rectH * 0.5, dGlass + 0.038, 0.065, rectH, 0.07, fr)
    if (door) {
      // Puerta de madera entablerada en el retorno este hacia el atrio (foto 4)
      for (const s of [-1, 1]) {
        const px = u + s * r * 0.46
        f.fquad(px - r * 0.36, yBase + 0.12, px + r * 0.36, ySpring - 0.12, dGlass + 0.028, 0xa86f34)
        f.fbox(px, yBase + rectH * 0.5, dGlass + 0.042, r * 0.54, rectH * 0.34, 0.035, 0x865425)
      }
    } else {
      const rows = balconyDoor ? 3 : ground ? 3 : 2
      for (let i = 1; i < rows; i++) {
        f.fbox(u, yBase + (rectH * i) / rows, dGlass + 0.038, w - 0.08, 0.045, 0.06, woodMid)
      }
      if (r > 0.65) {
        for (const s of [-0.5, 0.5]) f.fbox(u + s * r, yBase + rectH * 0.5, dGlass + 0.035, 0.038, rectH, 0.05, woodMid)
      }
    }
    // Radios de carpintería en el medio punto superior
    for (let k = 1; k <= 5; k++) {
      const a = (k * Math.PI) / 6
      f.fwire(u, ySpring, dGlass + 0.045, u + Math.cos(a) * r, ySpring + Math.sin(a) * r, dGlass + 0.045, 0.032, fr)
    }
    // Jambas laterales en relieve que dan profundidad al derrame
    const jDepth = 0.115
    for (const s of [-1, 1]) {
      f.fbox(u + s * (r + 0.045), yBase + rectH * 0.5, jDepth * 0.5, 0.09, rectH, jDepth, stoneArch ? 0xd9d1c2 : 0xe3dccf)
    }
    // Rosca de ladrillo visto (o moldura de piedra en planta baja / puerta)
    const archThick = stoneArch ? 0.18 : 0.21
    const archProj = stoneArch ? 0.11 : 0.125
    const segs = 14
    for (let k = 0; k < segs; k++) {
      const a0 = (k * Math.PI) / segs,
        a1 = ((k + 1) * Math.PI) / segs
      const c = stoneArch ? (k % 2 ? 0xaba294 : 0xb7ae9f) : [brickA, brickB, brickC][k % 3]
      const i0 = f.wp(u + Math.cos(a0) * r, ySpring + Math.sin(a0) * r, archProj)
      const i1 = f.wp(u + Math.cos(a1) * r, ySpring + Math.sin(a1) * r, archProj)
      const o0 = f.wp(u + Math.cos(a0) * (r + archThick), ySpring + Math.sin(a0) * (r + archThick), archProj)
      const o1 = f.wp(u + Math.cos(a1) * (r + archThick), ySpring + Math.sin(a1) * (r + archThick), archProj)
      quad(i0, i1, o1, o0, c)
      // Intrados del arco
      quad(
        f.wp(u + Math.cos(a0) * r, ySpring + Math.sin(a0) * r, dGlass),
        f.wp(u + Math.cos(a1) * r, ySpring + Math.sin(a1) * r, dGlass),
        i1,
        i0,
        stoneArch ? 0x999083 : brickC,
      )
      // Borde exterior en relieve
      quad(
        o0,
        o1,
        f.wp(u + Math.cos(a1) * (r + archThick), ySpring + Math.sin(a1) * (r + archThick), 0.0),
        f.wp(u + Math.cos(a0) * (r + archThick), ySpring + Math.sin(a0) * (r + archThick), 0.0),
        stoneArch ? 0x9e9587 : brickC,
      )
    }
    // Alféizar de hormigón y paño rectangular de ladrillo visto en el antepecho (piso 2)
    if (spandrel) {
      f.fbox(u, yBase - 0.04, 0.085, w + 0.2, 0.11, 0.17, sillCol)
      const spH = 0.88,
        spY = yBase - 0.09 - spH * 0.5
      // Fondo de mortero claro + ladrillos trabados en aparejo visto (foto 5)
      f.fbox(u, spY, 0.04, w + 0.08, spH, 0.08, 0xb7a796)
      const rows = 9,
        cols = Math.max(4, Math.round((w + 0.06) / 0.24))
      const rowH = spH / rows,
        colW = (w + 0.04) / cols
      const uLeft = u - (w + 0.04) * 0.5
      for (let row = 0; row < rows; row++) {
        const y0 = yBase - 0.09 - (row + 1) * rowH + 0.012
        const y1 = yBase - 0.09 - row * rowH - 0.012
        const stagger = row % 2 ? 0.5 : 0
        for (let col = 0; col <= cols; col++) {
          const bx0 = Math.max(uLeft, uLeft + (col - stagger) * colW + 0.01)
          const bx1 = Math.min(uLeft + w + 0.04, uLeft + (col + 1 - stagger) * colW - 0.01)
          if (bx1 - bx0 < 0.03) continue
          const bc = [brickA, brickB, brickC, 0x944b38][(row * 3 + col) % 4]
          f.fquad(bx0, y0, bx1, y1, 0.084, bc)
        }
      }
      f.fbox(u, yBase - 0.09 - spH - 0.03, 0.06, w + 0.14, 0.065, 0.11, sillCol)
    } else if (!balconyDoor && !door) {
      f.fbox(u, yBase - 0.03, 0.065, w + 0.16, 0.08, 0.13, sillCol)
    }
  }

  function drawOculus(f, u, y, r) {
    const segs = 16,
      dGlass = 0.022,
      dRim = 0.115,
      rim = 0.15
    for (let k = 0; k < segs; k++) {
      const a0 = (k * tau) / segs,
        a1 = ((k + 1) * tau) / segs
      const p0 = f.wp(u + Math.cos(a0) * r, y + Math.sin(a0) * r, dGlass)
      const p1 = f.wp(u + Math.cos(a1) * r, y + Math.sin(a1) * r, dGlass)
      quad(f.wp(u, y, dGlass), p0, p1, f.wp(u, y, dGlass), glassDark)
      const i0 = f.wp(u + Math.cos(a0) * r, y + Math.sin(a0) * r, dRim)
      const i1 = f.wp(u + Math.cos(a1) * r, y + Math.sin(a1) * r, dRim)
      const o0 = f.wp(u + Math.cos(a0) * (r + rim), y + Math.sin(a0) * (r + rim), dRim)
      const o1 = f.wp(u + Math.cos(a1) * (r + rim), y + Math.sin(a1) * (r + rim), dRim)
      quad(i0, i1, o1, o0, [brickA, brickB, brickC][k % 3])
      quad(p0, p1, i1, i0, brickC)
      quad(
        o0,
        o1,
        f.wp(u + Math.cos(a1) * (r + rim), y + Math.sin(a1) * (r + rim), 0),
        f.wp(u + Math.cos(a0) * (r + rim), y + Math.sin(a0) * (r + rim), 0),
        brickC,
      )
    }
    f.fwire(u - r, y, dGlass + 0.032, u + r, y, dGlass + 0.032, 0.025, woodDark)
    f.fwire(u, y - r, dGlass + 0.032, u, y + r, dGlass + 0.032, 0.025, woodDark)
  }

  function drawBalcony(f, u, ySlab, w, depth) {
    // Losa en voladizo de hormigón con moldura inferior (fotos 5 y 6)
    f.fbox(u, ySlab, depth * 0.5, w, 0.2, depth, slabCol)
    f.fbox(u, ySlab - 0.12, depth * 0.45, w - 0.08, 0.08, depth * 0.9, slabUnder)
    const rTop = ySlab + 1.02,
      rBot = ySlab + 0.12,
      rLow = ySlab + 0.34,
      rHi = ySlab + 0.88
    const railCol = HIERRO | 0x2c2725
    const u0 = u - w * 0.5 + 0.04,
      u1 = u + w * 0.5 - 0.04,
      df = depth - 0.04
    // Pasamanos y barras horizontales al frente y ambos costados
    for (const yr of [rBot, rLow, rHi, rTop]) {
      f.fwire(u0, yr, df, u1, yr, df, yr === rTop ? 0.038 : 0.022, railCol)
      f.fwire(u0, yr, 0.02, u0, yr, df, yr === rTop ? 0.038 : 0.022, railCol)
      f.fwire(u1, yr, 0.02, u1, yr, df, yr === rTop ? 0.038 : 0.022, railCol)
    }
    const nFront = Math.max(8, Math.round((u1 - u0) / 0.145))
    for (let i = 0; i <= nFront; i++) {
      const uu = u0 + ((u1 - u0) * i) / nFront
      f.fwire(uu, rBot, df, uu, rTop, df, i === 0 || i === nFront ? 0.03 : 0.017, railCol)
      // Cenefa ornamental inferior en hierro forjado (foto 5)
      if (i < nFront && i % 2 === 0) {
        const un = u0 + ((u1 - u0) * (i + 1)) / nFront
        f.fwire(uu, rBot + 0.02, df, un, rLow - 0.02, df, 0.014, 0x5c4434)
        f.fwire(un, rBot + 0.02, df, uu, rLow - 0.02, df, 0.014, 0x5c4434)
      }
    }
    const nSide = Math.max(3, Math.round(df / 0.15))
    for (const us of [u0, u1]) {
      for (let i = 1; i < nSide; i++) {
        const dd = (df * i) / nSide
        f.fwire(us, rBot, dd, us, rTop, dd, 0.017, railCol)
      }
    }
  }

  // 1) Ala angosta de enlace junto al campanario (x ∈ [9.02, 12.25], retranqueada a z = -5.55)
  b(10.64, 5.32, -10.85, 3.24, 10.64, 10.6, stucco)
  b(10.64, 0.55, -5.55, 3.24, 1.1, 0.08, plinthCol)
  const linkFace = makeFace(9.02, -5.55, 12.25, -5.55)
  drawArchOpening(linkFace, 1.72, 0.9, 2.7, 0.68, { ground: true, stoneArch: true })
  drawArchOpening(linkFace, 1.72, 4.95, 6.08, 0.62, { spandrel: true })
  drawArchOpening(linkFace, 1.72, 7.62, 9.25, 0.62, { balconyDoor: true })
  drawBalcony(linkFace, 1.72, 7.52, 1.92, 0.68)
  // Alero y cubierta inclinada del ala de enlace (ligeramente más baja que el cuerpo principal)
  for (let i = 0; i < 6; i++) {
    const rx = 9.35 + i * 0.52
    b(rx, 10.52, -5.25, 0.085, 0.13, 0.62, rafterCol)
  }
  b(10.64, 10.62, -5.24, 3.3, 0.09, 0.66, 0xd8d2c6)
  quad([9.0, 10.64, -4.92], [12.3, 10.64, -4.92], [12.3, 12.18, -10.8], [9.0, 12.18, -10.8], roofA)
  quad([12.3, 10.64, -16.15], [9.0, 10.64, -16.15], [9.0, 12.18, -10.8], [12.3, 12.18, -10.8], roofB)
  // Volúmenes principales del anexo (cuerpo principal + chaflán SE + retorno este)
  const A0 = [12.25, -4.25],
    A1 = [26.9, -4.25],
    A2 = [30.36, -6.0],
    A3 = [30.52, -16.8],
    A4 = [12.25, -16.8]
  const annexH = 11.45
  const annexWalls = [
    [A0, A1],
    [A1, A2],
    [A2, A3],
    [A3, A4],
    [A4, A0],
  ]
  for (const [p0, p1] of annexWalls) {
    quad([p0[0], 0, p0[1]], [p1[0], 0, p1[1]], [p1[0], annexH, p1[1]], [p0[0], annexH, p0[1]], stucco)
  }
  // Cierre superior plano bajo cubierta para evitar filtraciones de luz
  quad([A0[0], annexH, A0[1]], [A1[0], annexH, A1[1]], [A3[0], annexH, A3[1]], [A4[0], annexH, A4[1]], stucco)
  quad([A1[0], annexH, A1[1]], [A2[0], annexH, A2[1]], [A3[0], annexH, A3[1]], [A1[0], annexH, A1[1]], stucco)

  // 2) Fachada sur principal del anexo (hacia Adolfo Mier, tras el jardín: 2 óculos + 2 pares de arcos geminados)
  const mainFace = makeFace(A0[0], A0[1], A1[0], A1[1])
  mainFace.fbox(mainFace.len * 0.5, 0.56, 0.03, mainFace.len, 1.12, 0.07, plinthCol)
  // Bajantes pluviales en extremos izquierdo y derecho de la fachada principal
  mainFace.fbox(0.18, annexH * 0.5, 0.08, 0.11, annexH, 0.11, 0x8e9396)
  mainFace.fbox(mainFace.len - 0.12, annexH * 0.5, 0.08, 0.11, annexH, 0.11, 0x8e9396)
  // Columna izquierda de óculos con rosca de ladrillo (foto 5)
  drawOculus(mainFace, 1.38, 5.75, 0.36)
  drawOculus(mainFace, 1.38, 9.45, 0.36)
  // Dos pares de arcos geminados con balcones independientes en el tercer piso (fotos 5 y 6)
  for (const pairCenter of [4.45, 9.75]) {
    for (const s of [-1, 1]) {
      const u = pairCenter + s * 0.94
      drawArchOpening(mainFace, u, 0.45, 2.75, 0.78, { ground: true, stoneArch: true })
      drawArchOpening(mainFace, u, 4.95, 6.22, 0.76, { spandrel: true })
      drawArchOpening(mainFace, u, 7.72, 9.55, 0.76, { balconyDoor: true })
    }
    drawBalcony(mainFace, pairCenter, 7.62, 4.02, 0.86)
  }

  // 3) Chaflán sureste del anexo (fotos 2, 4 y 5: 1 arco PB, 1 arco con ladrillo P2, 1 óculo P3)
  const chamFace = makeFace(A1[0], A1[1], A2[0], A2[1])
  chamFace.fbox(chamFace.len * 0.5, 0.56, 0.03, chamFace.len, 1.12, 0.07, plinthCol)
  const uCham = chamFace.len * 0.5
  drawArchOpening(chamFace, uCham, 0.45, 2.78, 0.86, { ground: true, brickArch: true })
  drawArchOpening(chamFace, uCham, 4.95, 6.22, 0.84, { spandrel: true })
  drawOculus(chamFace, uCham, 9.38, 0.43)
  // Bajante en la arista este del chaflán (foto 4)
  chamFace.fbox(chamFace.len - 0.06, annexH * 0.5, 0.08, 0.11, annexH, 0.11, 0x8d9295)

  // 4) Muro de retorno este del anexo hacia el atrio de la Catedral (foto 4)
  // Visible desde el vértice del chaflán (z = -6.0) hasta el encuentro con la Catedral (z = -10.16).
  const eastFace = makeFace(A2[0], A2[1], A3[0], A3[1])
  // Zócalo de piedra gris continuo con la Catedral, interrumpido limpiamente en la puerta (u = 0.80 .. 2.16)
  for (const [u0, u1] of [
    [0, 0.8],
    [2.16, 4.45],
  ]) {
    const um = (u0 + u1) * 0.5,
      uw = u1 - u0
    eastFace.fbox(um, 1.07, 0.03, uw, 2.14, 0.08, plinthCol)
    eastFace.fbox(um, 2.16, 0.055, uw, 0.11, 0.13, 0x938f86)
  }
  // Puerta en arco sobre el atrio elevado (y = 1.195 .. 4.35)
  drawArchOpening(eastFace, 1.48, 1.195, 3.68, 0.66, { door: true, stoneArch: true })
  // Ventanas angostas en arco + óculos hacia la Catedral en pisos 2 y 3 (foto 4)
  for (const [yBase, ySpr, yOc] of [
    [5.1, 6.08, 5.82],
    [8.45, 9.42, 9.15],
  ]) {
    drawArchOpening(eastFace, 1.24, yBase, ySpr, 0.44, { spandrel: false })
    drawOculus(eastFace, 2.68, yOc, 0.34)
  }

  // 5) Cubierta inclinada a varias aguas con alero generoso y canecillos de madera (fotos 2, 4, 5 y 6)
  const over = 0.62
  const E0 = [11.75, -3.63],
    E1 = [27.06, -3.63],
    E2 = [30.98, -5.62],
    E3 = [31.05, -17.35],
    E4 = [11.75, -17.35]
  const yEave = annexH - 0.1,
    yRidge = 13.75
  const Rw = [15.4, -10.4],
    Re = [26.4, -10.4]
  const roofEdges = [
    [A0, A1, E0, E1, true],
    [A1, A2, E1, E2, true],
    [A2, A3, E2, E3, true],
    [A3, A4, E3, E4, false],
    [A4, A0, E4, E0, false],
  ]
  for (const [p0, p1, e0, e1, withRafters] of roofEdges) {
    // Sofito inferior del alero
    quad([p0[0], annexH, p0[1]], [p1[0], annexH, p1[1]], [e1[0], yEave, e1[1]], [e0[0], yEave, e0[1]], 0xddd7cb)
    // Canaleta y borde frontal del alero
    const ef = makeFace(e0[0], e0[1], e1[0], e1[1])
    ef.fbox(ef.len * 0.5, yEave + 0.05, 0.02, ef.len + 0.06, 0.15, 0.09, 0x5c646a)
    if (withRafters) {
      const f = makeFace(p0[0], p0[1], p1[0], p1[1])
      const maxU = p1 === A3 ? 4.4 : f.len - 0.25
      const step = 0.46
      for (let u = 0.25; u <= maxU; u += step) {
        f.fbox(u, annexH - 0.09, over * 0.48, 0.085, 0.125, over * 0.96, rafterCol)
      }
    }
  }
  // Faldones de cubierta metálica gris-azulada con nervaduras de calamina
  const ridgeS = (t) => [Rw[0] + (Re[0] - Rw[0]) * t, yRidge, Rw[1] + (Re[1] - Rw[1]) * t]
  const eaveS = (e0, e1, t) => [e0[0] + (e1[0] - e0[0]) * t, yEave + 0.1, e0[1] + (e1[1] - e0[1]) * t]
  for (let i = 0; i < 16; i++) {
    const t0 = i / 16,
      t1 = (i + 1) / 16
    quad(eaveS(E0, E1, t0), eaveS(E0, E1, t1), ridgeS(t1), ridgeS(t0), i % 2 ? roofA : roofB)
    quad(eaveS(E3, E4, t0), eaveS(E3, E4, t1), ridgeS(1 - t1), ridgeS(1 - t0), i % 2 ? roofB : roofA)
  }
  // Faldones de chaflán, este y oeste
  const tipE = [Re[0], yRidge, Re[1]],
    tipW = [Rw[0], yRidge, Rw[1]]
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6,
      t1 = (i + 1) / 6
    quad(eaveS(E1, E2, t0), eaveS(E1, E2, t1), tipE, tipE, i % 2 ? roofA : roofB)
  }
  for (let i = 0; i < 10; i++) {
    const t0 = i / 10,
      t1 = (i + 1) / 10
    quad(eaveS(E2, E3, t0), eaveS(E2, E3, t1), tipE, tipE, i % 2 ? roofB : roofA)
    quad(eaveS(E4, E0, t0), eaveS(E4, E0, t1), tipW, tipW, i % 2 ? roofA : roofB)
  }
  // Cumbrera y limatesas
  wire(tipW, tipE, 0.08, 0x5c646c)
  for (const [e, tip] of [
    [E0, tipW],
    [E4, tipW],
    [E1, tipE],
    [E2, tipE],
    [E3, tipE],
  ])
    wire([e[0], yEave + 0.12, e[1]], tip, 0.055, 0x5f6870)

  // --- VERJA PERIMETRAL CON ZÓCALO CÓNCAVO ONDULADO Y REJA DE HIERRO (Fotos 2, 4, 5 y 6) ---
  // Recorre La Plata, la esquina, todo el frente del edificio anexo y gira junto a las gradas.
  const pierCol = MOLDURA | 0xc9c0b1,
    pierCap = MOLDURA | 0xe6e0d3,
    wallBase = PIEDRA | 0x9c9589,
    wallMid = 0xb5ada0,
    wallCoping = 0xdad3c6
  const fenceIron = HIERRO | 0x252729

  function drawPier(x, z, h = 2.58) {
    b(x, 0.18, z, 0.44, 0.36, 0.44, wallBase)
    b(x, h * 0.5, z, 0.38, h, 0.38, pierCol)
    b(x, h + 0.07, z, 0.5, 0.14, 0.5, pierCap)
  }

  function drawFenceBay(x0, z0, x1, z1, startPier = true, endPier = false) {
    if (startPier) drawPier(x0, z0)
    if (endPier) drawPier(x1, z1)
    const f = makeFace(x0, z0, x1, z1)
    const inset = 0.19
    const uA = inset,
      uB = f.len - inset
    if (uB <= uA + 0.15) return
    const segs = 12,
      halfT = 0.13,
      copT = 0.165
    const wallH = (t) => 0.86 + 0.38 * (2 * t - 1) * (2 * t - 1)
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs,
        t1 = (i + 1) / segs
      const u0 = uA + (uB - uA) * t0,
        u1 = uA + (uB - uA) * t1
      const h0 = wallH(t0),
        h1 = wallH(t1)
      // Base inferior más oscura
      quad(f.wp(u0, 0, halfT), f.wp(u1, 0, halfT), f.wp(u1, 0.34, halfT), f.wp(u0, 0.34, halfT), wallBase)
      quad(f.wp(u1, 0, -halfT), f.wp(u0, 0, -halfT), f.wp(u0, 0.34, -halfT), f.wp(u1, 0.34, -halfT), wallBase)
      // Paño curvo cóncavo (ambas caras)
      quad(f.wp(u0, 0.34, halfT), f.wp(u1, 0.34, halfT), f.wp(u1, h1, halfT), f.wp(u0, h0, halfT), wallMid)
      quad(f.wp(u1, 0.34, -halfT), f.wp(u0, 0.34, -halfT), f.wp(u0, h0, -halfT), f.wp(u1, h1, -halfT), wallMid)
      // Albardilla superior siguiendo la curva cóncava
      quad(f.wp(u0, h0, copT), f.wp(u1, h1, copT), f.wp(u1, h1, -copT), f.wp(u0, h0, -copT), wallCoping)
      quad(
        f.wp(u0, h0 - 0.07, copT),
        f.wp(u1, h1 - 0.07, copT),
        f.wp(u1, h1, copT),
        f.wp(u0, h0, copT),
        wallCoping,
      )
      quad(
        f.wp(u1, h1 - 0.07, -copT),
        f.wp(u0, h0 - 0.07, -copT),
        f.wp(u0, h0, -copT),
        f.wp(u1, h1, -copT),
        wallCoping,
      )
    }
    // Reja de hierro forjado negro sobre el muro curvo
    const yTop = 2.42,
      yRail1 = 2.26,
      yRail2 = 2.08,
      yRailLow = 1.28
    for (const yr of [yRailLow, yRail2, yRail1]) {
      f.fwire(uA, yr, 0, uB, yr, 0, 0.026, fenceIron)
    }
    const nBars = Math.max(6, Math.round((uB - uA) / 0.145))
    for (let i = 1; i < nBars; i++) {
      const t = i / nBars
      const u = uA + (uB - uA) * t
      const hb = wallH(t)
      const tip = i % 2 === 0 ? yTop + 0.07 : yTop - 0.03
      f.fwire(u, hb, 0, u, tip, 0, 0.017, fenceIron)
      // Adorno en la franja superior entre los dos travesaños
      if (i < nBars - 1 && i % 2 === 0) {
        const un = uA + ((uB - uA) * (i + 1)) / nBars
        f.fwire(u, yRail2 + 0.02, 0, un, yRail1 - 0.02, 0, 0.013, fenceIron)
        f.fwire(un, yRail2 + 0.02, 0, u, yRail1 - 0.02, 0, 0.013, fenceIron)
      }
    }
  }

  // Trazado completo de los pilares de la verja perimetral (giro continuo en el chaflán junto a las gradas)
  const fencePts = [
    [0.14, -12.15],
    [0.14, -9.15],
    [0.14, -6.15],
    [0.14, -3.15],
    [0.14, -0.58],
    [0.62, -0.14],
    [3.88, -0.14],
    [7.15, -0.14],
    [10.42, -0.14],
    [13.68, -0.14],
    [16.95, -0.14],
    [20.22, -0.14],
    [23.48, -0.14],
    [26.75, -0.14],
    [30.26, -2.35],
    [30.34, -5.95],
  ]
  for (let i = 0; i < fencePts.length - 1; i++) {
    const [x0, z0] = fencePts[i],
      [x1, z1] = fencePts[i + 1]
    drawFenceBay(x0, z0, x1, z1, true, i === fencePts.length - 2)
  }

  // Suelo del jardín interior (cubre la losa base del bloque para que no asome marrón crudo)
  const yGarden = 0.165,
    soilCol = 0x566041,
    pathCol = 0xa99f90
  quad([0.14, yGarden, -0.14], [26.85, yGarden, -0.14], [26.85, yGarden, -4.3], [0.14, yGarden, -4.3], soilCol)
  quad([0.14, yGarden, -4.3], [12.3, yGarden, -4.3], [12.3, yGarden, -12.15], [0.14, yGarden, -12.15], soilCol)
  quad([26.75, yGarden, -0.14], [30.26, yGarden, -2.4], [30.36, yGarden, -6.0], [26.75, yGarden, -4.3], soilCol)
  // Sendero perimetral de cemento dentro del jardín junto a la base del edificio anexo
  quad([9.05, yGarden + 0.015, -3.55], [26.8, yGarden + 0.015, -3.55], [26.8, yGarden + 0.015, -4.25], [9.05, yGarden + 0.015, -4.25], pathCol)

  // Cruz blanca en el jardín de la esquina (foto 6)
  b(3.121, 3.76, -2.04, 0.19, 7.448, 0.19, 0xd8e0dd)
  b(3.121, 6.249, -2.04, 3.137, 0.201, 0.194, 0xe1e7e5)

  // Vegetación del jardín.
  const r = random(438211)
  const leaf = [0x2f4324, 0x3b532c, 0x456032, 0x283b21, 0x4f6838, 0x344a29]
  function bush(x, y, z, radius, n) {
    for (let i = 0; i < n; i++) {
      const a = r() * tau,
        t = 0.12 + r() * 0.87,
        f = Math.sqrt(1 - t * t)
      const dx = radius * (0.21 + r() * 0.732),
        cx = x + Math.cos(a) * f * dx,
        cz = z + Math.sin(a) * f * dx,
        cy = y + radius * t * (0.34 + r() * 0.72)
      const petal = (a, h) => [
        cx + Math.cos(a) * h * radius,
        cy + (r() - 0.45) * radius * 0.381,
        cz + Math.sin(a) * h * radius,
      ]
      const tint = leaf[Math.floor(r() * leaf.length)]
      const top = [cx, cy + radius * 0.233, cz]
      for (let k = 0; k < 3; k++)
        quad(top, petal(a + k * 2, 0.214), petal(a + (k + 1) * 2, 0.201), top, tint)
    }
  }
  // Arbustos bajos tras las rejas en La Plata y a lo largo de Adolfo Mier
  for (let j = 0; j < 10; j++) bush(1.05, 0.55, -1.35 - j * 1.05, 0.72 + r() * 0.28, 28)
  for (let j = 0; j < 14; j++) bush(1.4 + j * 1.92, 0.55, -1.25 - (j > 11 ? (j - 11) * 0.5 : 0), 0.78 + r() * 0.32, 28)
  // Árbol frondoso en la esquina del campanario (foto 6) y cipreses frente al anexo (fotos 2, 4 y 5).
  for (const [x, z, h, especie, radio] of [
    [1.65, -7.8, 5.6, 'frondoso', 1.7],
    [2.65, -3.4, 6.9, 'frondoso', 2.1],
    [6.1, -2.0, 6.6, 'frondoso', 1.9],
    [13.6, -2.3, 3.4, 'cono', 0.98],
    [21.6, -2.2, 5.1, 'cipres', 1.38],
    [24.2, -2.1, 5.6, 'cipres', 1.48],
    [26.4, -2.4, 5, 'cipres', 1.4],
    [28.3, -3.3, 5.1, 'cipres', 1.35],
  ])
    arbol(x, z, h, especie, { radio })
  // Edificio sobre La Plata, al norte del jardín. La calle no corre paralela
  // a la nave: la cara oeste entra hasta la línea municipal, y su fachada es
  // fortalezaPlaM.
  linderos.banco()
  const hastial = linderos.norte - linderos.sur
  b(4.489, 4.144, -18.019, 7.077, 8.288, 12.342, 0xefe6d5)
  quad([hastial, 0, -24.19], [0, 0, -11.848], [0, 8.288, -11.848], [hastial, 8.288, -24.19], 0xefe6d5)
  quad([0.95, 0, -24.19], [hastial, 0, -24.19], [hastial, 8.288, -24.19], [0.95, 8.288, -24.19], 0xefe6d5)
  quad([0, 0, -11.848], [0.95, 0, -11.848], [0.95, 8.288, -11.848], [0, 8.288, -11.848], 0xefe6d5)
  quad([0, 8.288, -11.848], [0.95, 8.288, -11.848], [0.95, 8.288, -24.19], [hastial, 8.288, -24.19], 0xefe6d5)
  for (let j = 0; j < 2; j++) {
    const x = 2.123 + j * 3.759
    b(x, 5.964, -11.794, 1.965, 2.018, 0.164, 0x514d49)
    for (let i = -2; i <= 2; i++) b(x + i * 0.471, 5.953, -11.68, 0.069, 2.092, 0.092, 0xf6f5ec)
    for (const y of [4.925, 5.529, 6.388, 7.017]) b(x, y, -11.664, 2.055, 0.073, 0.128, 0xf8f2e9)
    b(x, 4.876, -11.54, 2.226, 0.17, 0.861, chalk)
    b(x, 5.656, -11.132, 2.14, 0.044, 0.06, 0xebede2)
    for (let i = -8; i <= 8; i++) b(x + i * 0.127, 5.229, -11.127, 0.026, 0.821, 0.031, chalk)
  }
  quad(
    [0, 8.197, -11.793],
    [8.042, 8.197, -11.793],
    [4.209, 9.748, -11.793],
    [4.031, 9.793, -11.793],
    chalk,
  )
  for (const k of [-1, 1]) {
    wire([4.122, 9.824, -11.763], [4.122 + k * 4.122, 8.226, -11.763], 0.089, 0x383c3e)
    wire([4.122, 9.376, -11.743], [4.122 + k * 3.358, 8.018, -11.743], 0.036, iron)
    wire([4.122 + k * 3.358, 8.018, -11.743], [4.122 + k * 3.358, 7.643, -11.743], 0.036, iron)
  }
  b(4.122, 7.642, -11.743, 6.728, 0.048, 0.029, iron)
  b(1.889, 1.602, -11.839, 2.709, 3.072, 0.179, shadow)
  b(1.897, 3.654, -11.692, 4.011, 1.296, 0.531, 0x293f66)
  surface('fortaleza', -0.097, 3.021, -11.401, 3.894, 4.271)
  // Red de cables tendidos desde el poste de la verja hacia ambas calles.
  linderos.calle()
  const pole = [0.689, 10.597, 0.43],
    dark = 0x463626
  wire([0.689, 9.96, 0.43], [-4.095, 10.663, -0.25], 0.073, 0x807968)
  b(-4.095, 10.592, -0.25, 0.746, 0.141, 0.338, 0x726d5d)
  b(-4.095, 10.501, -0.25, 0.602, 0.052, 0.27, 0xf5f1ce)
  b(0.689, 5.548, 0.43, 0.163, 11.106, 0.163, 0x664232)
  for (const [x, y, z] of [
    [-12.074, 8.474, -14.942],
    [-12.719, 9.097, -3.403],
    [3.19, 8.481, 10.412],
    [20.47, 10.914, -4.25],
    [linderos.sur, 8.188, -18.257],
  ]) {
    for (let i = 0; i < 4; i++) {
      const wirePoint = (t) => [
        pole[0] * (1 - t) + x * t,
        pole[1] * (1 - t) + y * t - 0.19 * i - (1.39 + i * 0.352) * t * (1 - t),
        pole[2] * (1 - t) + z * t + 0.091 * i * t,
      ]
      for (let j = 0; j < 6; j++) wire(wirePoint(j / 6), wirePoint((j + 1) / 6), 0.016, 0x322c29)
    }
  }
  // Semáforo con brazo curvado y luminaria de la calzada.
  const darkgreen = 0x204039
  b(-0.836, 2.312, -1.476, 0.098, 4.61, 0.096, darkgreen)
  for (const [x, y, z, dx, dy] of [
    [-0.84, 3.026, -1.211, 0.372, 1.089],
    [-4.684, 5.598, -1.458, 0.398, 1.113],
    [0.576, 2.675, 1.159, 0.32, 0.814],
  ]) {
    b(x, y, z, dx, dy, 0.297, 0x202a29)
    for (const sign of [-1, 1]) {
      const r = dy > 1 ? 3 : 2
      for (let j = 0; j < r; j++) {
        const yy = y + ((r - 1) / 2 - j) * 0.357
        for (let k = 0; k < 12; k++) {
          const p = (i, h) => [
            x + Math.cos((i * tau) / 12) * 0.139,
            yy + Math.sin((i * tau) / 12) * 0.139,
            z + sign * h,
          ]
          const center = [x, yy, z + sign * 0.167]
          quad(
            center,
            p(k, 0.167),
            p(k + 1, 0.167),
            center,
            r === 2 ? (j === 0 ? 0xf33a46 : 0x18322b) : [0x542a21, 0x554922, 0x29ee9e][j],
          )
          if (k < 6) quad(p(k, 0.167), p(k + 1, 0.167), p(k + 1, 0.337), p(k, 0.337), 0x272f2c)
        }
      }
    }
  }
  b(0.576, 1.186, 1.159, 0.073, 2.351, 0.071, darkgreen)
  for (let j = 0; j < 12; j++) {
    const a = (j) => [
      -2.374 + 1.544 * Math.cos((j * tau) / 48),
      4.6 + 1.546 * Math.sin((j * tau) / 48),
      -1.461,
    ]
    wire(a(j), a(j + 1), 0.084, darkgreen)
  }
  wire([-2.374, 6.146, -1.461], [-4.721, 6.146, -1.461], 0.081, darkgreen)
  b(-4.056, 5.806, -1.462, 0.786, 0.59, 0.196, 0x171f20)
  for (let i = 0; i < 7; i++)
    if (i !== 3 && i !== 4) {
      const [x, y] = [
        [0, 0.23],
        [0.105, 0.114],
        [0.105, -0.114],
        [0, -0.23],
        [-0.105, -0.114],
        [-0.105, 0.114],
        [0, 0],
      ][i]
      b(x - 3.862, y + 5.819, -1.344, i % 3 ? 0.025 : 0.214, i % 3 ? 0.204 : 0.03, 0.019, 0x57bf8a)
    }
  // Puesto con toldo en la esquina, entre el poste y el jardín.
  b(2.137, 1.635, 0.69, 1.63, 1.01, 0.204, 0x45442d)
  for (let k = 0; k < 5; k++) b(2.137, 1.173 + k * 0.209, 0.839, 1.633, 0.046, 0.328, 0x695741)
  b(2.137, 0.616, 0.561, 1.636, 1.111, 0.821, 0x2f4c42)
  for (let k = 0; k < 8; k++)
    for (let j = 0; j < 4; j++) {
      b(
        1.404 + k * 0.207,
        1.285 + j * 0.211,
        0.839,
        0.192,
        0.176,
        0.144,
        [0x994722, 0xc19228, 0xa9332e, 0x314960, 0x719259][(k + j * 3) % 5],
      )
    }
  for (const x of [1.359, 2.915]) b(x, 1.229, 0.654, 0.051, 2.372, 0.055, dark)
  for (let k = 0; k < 10; k++) {
    const p = (k) => [
      2.137 + 1.151 * Math.cos((k * tau) / 10),
      2.289,
      0.552 + 0.829 * Math.sin((k * tau) / 10),
    ]
    const tip = [2.137, 2.749, 0.552]
    quad(tip, p(k), p(k + 1), tip, k % 2 ? 0x45577e : 0x344573)
    wire(tip, p(k), 0.026, 0x9b9fc9)
  }
}
export function opticalStore({ b, surface, width, side }) {
  const pink = 0xb57a6e, MADERA_BLANCA = MOLDURA | chalk
  b(width / 2, 4.32, 0.083, width, 8.639, 0.206, 0xf7e4d7)
  for (const [y, h] of [
    [0.303, 0.387],
    [3.511, 0.444],
    [4.008, 0.223],
    [7.473, 0.296],
    [8.454, 0.183],
  ])
    b(width / 2, y, 0.19, width, h, 0.27, pink)
  for (let k = 0; k <= 3; k++) {
    b((k * width) / 3, 4.304, 0.196, 0.274, 8.749, 0.384, pink)
    if (k === 3) continue
    const x = ((k + 0.5) * width) / 3
    b(x, 5.624, 0.211, 2.389, 1.862, 0.184, pink)
    for (const j of [-1, 1]) b(x + j * 0.527, 5.623, 0.281, 0.972, 1.489, 0.133, VIDRIO | 0x344042)
    for (const y of [4.783, 5.996, 6.422]) b(x, y, 0.376, 2.15, 0.093, 0.117, MADERA_BLANCA)
    b(x, 5.483, 0.375, 0.082, 1.394, 0.108, MADERA_BLANCA)
    b(x, 1.812, 0.243, 2.569, 3.072, 0.142, PERSIANA | 0xc3bfb0)
    b(x, 3.29, 0.3, 2.569, 0.26, 0.26, CHAPA | 0xb9b4a4)
    b(x, 0.33, 0.33, 2.569, 0.11, 0.06, CHAPA | 0x8f8b7d)
    for (const j of [-1, 1]) b(x + j * 1.262, 1.812, 0.33, 0.06, 3.072, 0.09, CHAPA | 0xa5a192)
  }
  if (side) {
    b(width * 0.694, 3.681, 0.455, 4.595, 1.847, 0.563, TABLA | 0x664132)
    surface('optica', width * 0.694 - 2.28, 2.787, 0.748, width * 0.694 + 2.28, 4.606)
  }
}
