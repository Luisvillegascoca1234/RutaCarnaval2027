import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { casaMierO, cornisaVano, lados, tejado, tinte, tiza } from './mierPetotPiezas'
import { balaustrada, caja, colgante, letrero } from './piezasBolivarEste'
import { casaJunM, eje, plato } from './piezasJuninMercado'

// Estilos singulares de Junín entre Camacho y La Plata. Medidas en metros
// tomadas de las panorámicas de agosto de 2015; eje() las pasa al alzado.
const naranja = 0xe07f1e, marfil = 0xe6d9bd, marino = 0x1d2f63, cola = 0xc4202b

// ---------------------------------------------------------------------
// Colegio Nacional Mariscal Sucre, costado de Junín: hastial ciego con
// bandas diagonales, hueco de la rampa sobre el portón y ocho crujías de
// aulas en tres plantas bajo una losa volada.
// ---------------------------------------------------------------------
const pilares = [18.1, 21.8, 25.7, 29.4, 33.3, 37.2, 41.1, 45.0, 48.7]
const azulSucre = 0x2166c6, celeste = 0xb4c2ca, pilar = 0x54687f, pardo = 0x5a3d31, blancoSucre = 0xeceae4, arena = 0xa59a86
function sucreJunM(g, detalle) {
  const { quad, panel, label, line, frame } = g, X = eje(g), fondo = 8, curva = 2.9
  // El suelo baja hacia el este y el edificio no: en cada crujía el zócalo
  // parte de una cota distinta, que la nivelación del predio estira.
  const zoc = (s) => 0.62 - 0.27 * Math.min(1, Math.max(0, (s - 20) / 28))
  if (!detalle) {
    // Hastial del ala de Washington: coronación horizontal y subida en
    // diagonal hasta el cuerpo de la rampa. Los primeros metros son una
    // lámina sobre el costado de torreSucreWashN, que levanta la esquina y
    // su cara de Washington.
    const [b, c, d] = [curva, X(11.4), X(14.4)]
    caja(g, b, d, 0, 9, -fondo, 0.03, 0xb9c0c8)
    caja(g, 0, b, 0, 9, -0.12, 0.03, 0xc6cacb)
    quad([c, 9, 0.03], [d, 9, 0.03], [d, 11.45, 0.03], [c, 9, 0.03], 0x7f8fa6)
    quad([d, 9, -fondo], [c, 9, -fondo], [c, 9, -fondo], [d, 11.45, -fondo], 0x7f8fa6)
    quad([c, 9.02, 0.1], [d, 11.47, 0.1], [d, 11.47, -fondo], [c, 9.02, -fondo], 0xc9c8c2)
    quad([c, 8.9, 0.1], [d, 11.35, 0.1], [d, 11.47, 0.1], [c, 9.02, 0.1], 0xd9d8d2)
    caja(g, b, c, 9, 9.12, -fondo, 0.1, 0xd9d8d2)
    const m = X(12)
    // Bandas: horizontales hasta s=12 y ascendentes después.
    for (const [l0, l1, r0, r1] of [[4.95, 5.65, 6.15, 6.85], [6.75, 9, 8, 9]]) {
      quad([b, l0, 0.042], [m, l0, 0.042], [m, l1, 0.042], [b, l1, 0.042], 0x7f8fa6)
      quad([m, l0, 0.042], [d, r0, 0.042], [d, r1, 0.042], [m, l1, 0.042], 0x7f8fa6)
    }
    panel(d / 2, 2.77, 0.046, d, 4.36, azulSucre)
    panel(d / 2, 0.32, 0.05, d, 0.6, arena)
    // Hueco de la rampa: fondo en sombra, antepechos y losas.
    const e = X(18.1), q = (d + e) / 2, L = e - d
    caja(g, d, e, 0, 10.9, -fondo, -2.2, 0x6f7b86)
    caja(g, d, e, 10.9, 11.42, -fondo, 0.3, 0xdcdad3)
    for (const [y0, y1, col] of [[3.3, 5.6, 0xc6cacb], [6.8, 9.4, 0xc6cacb]]) caja(g, d, e, y0, y1, -0.22, 0, col)
    for (const y of [3.3, 6.6]) caja(g, d, e, y - 0.12, y + 0.1, -2.2, -0.02, 0x9aa1a5)
    quad([d, 4.2, -1.9], [e, 6.8, -1.9], [e, 7.0, -1.9], [d, 4.4, -1.9], 0xaeb3b4)
    quad([d, 7.6, -1.9], [e, 10.1, -1.9], [e, 10.3, -1.9], [d, 7.8, -1.9], 0xaeb3b4)
    panel(q, 1.9, -0.05, L, 3, 0x8f9498)
    panel(q, 0.3, 0, L, 0.5, arena)
    caja(g, d - 0.02, d + 0.34, 3, 11.4, 0, 0.16, pilar)
    panel(X(15.62), 4.1, 0.03, 1.02, 1.08, marino)
    for (const [s, w, h] of [[16.55, 0.5, 0.5], [17.25, 0.42, 0.46]]) panel(X(s), 4.0, 0.03, w, h, 0x6f6a55)
    // Aulas.
    const z = X(48.9)
    caja(g, e, z, 0, 11.5, -fondo, 0, blancoSucre)
    caja(g, e - 0.1, z + 0.12, 11.5, 12.08, -fondo - 0.4, 0.75, 0xd6d4cc)
    // Cubierta de chapa y cara del patio, con las mismas tres hiladas de vanos.
    caja(g, e, z, 12.08, 12.16, -fondo - 0.3, 0.6, 0x96938b)
    for (const [y, h, col] of [[1.1, 2.0, azulSucre], [4.0, 1.3, celeste], [7.6, 1.3, celeste], [2.5, 0.8, 0x4a4441], [5.5, 1.55, 0x4a4441], [9, 1.25, 0x4a4441]]) caja(g, e + 0.2, z - 0.2, y - h / 2, y + h / 2, -fondo - 0.05, -fondo, col)
    for (const [y0, y1] of [[3.3, 4.6], [6.9, 8.2]]) caja(g, e, z, y0, y1, 0, 0.09, celeste)
    for (let i = 0; i < 8; i++) {
      const s0 = pilares[i], s1 = pilares[i + 1], x = (X(s0) + X(s1)) / 2, w = X(s1) - X(s0), k = zoc((s0 + s1) / 2)
      panel(x, (k + 1.98) / 2, 0.012, w, 1.98 - k, azulSucre)
      panel(x, k / 2 + 0.03, 0.014, w, k, arena, 'cemento')
    }
    for (const s of pilares) {
      const x = Math.min(X(s), z - 0.16)
      caja(g, x - 0.16, x + 0.16, 2.0, 10.7, 0, 0.26, pilar)
      caja(g, x - 0.1, x + 0.1, 0.1, 2.0, 0, 0.14, 0x8f8a7c)
      // Ménsula bajo la losa del alero.
      for (const k of lados) quad([x + k * 0.16, 10.2, 0.26], [x + k * 0.16, 11.5, 0.7], [x + k * 0.16, 11.5, 0], [x + k * 0.16, 10.2, 0], pilar)
      quad([x - 0.16, 10.2, 0.26], [x + 0.16, 10.2, 0.26], [x + 0.16, 11.5, 0.7], [x - 0.16, 11.5, 0.7], pilar)
    }
    caja(g, X(18.55), X(20.85), 3.2, 4.4, 0.09, 0.13, 0x26282b)
  } else {
    label('U.E. MARISCAL', X(16.2), 5.28, 0.06, 2.9, 0.36, 0x8fb4e6)
    label('SUCRE', X(16.5), 4.86, 0.06, 1.5, 0.34, 0x8fb4e6)
    for (const [t, y, h, c] of [['UNIDAD EDUCATIVA', 4.5, 0.13, 0xe8d25a], ['VICENTE ASCARRUNZ', 4.29, 0.1, 0xe8d25a], ['NOCTURNO', 4.14, 0.1, 0xe8d25a], ['FUNDADO 4 DE SEPTIEMBRE', 3.95, 0.07, 0xe8d25a], ['DE 1924', 3.85, 0.07, 0xe8d25a], ['NUNCA ES TARDE PARA ESTUDIAR', 3.68, 0.07, 0xd05048]]) label(t, X(15.62), y, 0.042, 0.94, h, c)
    const p0 = X(14.75), p1 = X(17.95), b = (p1 - p0) / 4
    for (let i = 0; i < 4; i++) {
      const x = p0 + (i + 0.5) * b
      panel(x, 1.95, 0.0, b - 0.05, 2.7, 0xb7bcc0, 'metal')
      frame(x, 1.95, 0.06, b - 0.1, 2.66, 0x9ea4a8, 0.05, 0.06)
      panel(x, 1.95, 0.02, b, 0.07, 0x9ea4a8)
    }
    label('ESCUELA NACIONAL DEL FOLKLORE', X(19.7), 4.18, 0.145, 2.1, 0.15, 0xe6c63c)
    for (const [t, y] of [['PRE INSCRIPCIONES', 3.92], ['TURNO NOCHE', 3.7]]) label(t, X(19.7), y, 0.145, 1.7, 0.11, 0xe9e6dc)
    for (const [i, c] of [0xc0392f, 0x2f7d4a, 0xe0b23a, 0x356fae].entries()) panel(X(19.05 + i * 0.44), 3.42, 0.14, 0.34, 0.24, c)
    // Banderines recortados tras los vidrios altos y trazos de grafiti.
    for (const s of [27.0, 28.0]) panel(X(s), 9.45, 0.07, 0.5, 0.28, 0xb9d6dc)
    panel(X(34.8), 5.05, 0.07, 0.5, 0.5, 0x7fae5a)
    for (const [s, y] of [[13.3, 1.05], [35.2, 1.5], [22.6, 1.35]]) for (let k = 0; k < 6; k++) line(X(s) + k * 0.16, y + 0.24 * (k % 2), X(s) + k * 0.16 + 0.14, y + 0.24 * ((k + 1) % 2), 0.03, 0.025, 0x123f80)
  }
  for (let i = 0; i < 8; i++) {
    const x = (X(pilares[i]) + X(pilares[i + 1])) / 2, b = X(pilares[i + 1]) - X(pilares[i]) - 0.42
    ventana(g, detalle, x, 8.98, b, 1.3, pardo, 'cristal', 0.03, 4)
    ventana(g, detalle, x, 5.52, b, 1.62, pardo, 'cristal', 0.03, 4)
    ventana(g, detalle, x, 2.5, b, 0.86, pardo, 'oficina', 0.03, 4)
    if (detalle) g.grille(x, 2.5, 0.13, b, 0.84, 0.42, 0x8b8f8c)
  }
}

// ---------------------------------------------------------------------
// Supermercado Global: base de franjas naranjas y crema, letrero corrido
// y paño alto naranja recortado entre las ventanas.
// ---------------------------------------------------------------------
const altasGlobal = [[70.8, 72], [74.2, 74.98], [75.12, 75.8], [79.1, 80.2], [83.5, 84.2], [84.8, 85.5]]
function globalJunM(g, detalle) {
  const { W, H, box, band, panel, label, line, ring } = g, X = eje(g)
  if (!detalle) {
    panel(W / 2, 0.5, 0.012, W, 0.85, naranja)
    for (let k = 0; k < 6; k++) {
      const y = 0.92 + k * 0.615
      panel(W / 2, y + 0.3075, 0.012, W, 0.6, k % 2 ? naranja : marfil)
      panel(W / 2, y, 0.016, W, 0.05, 0x3e3a34)
    }
    band(4.7, 0.13, 0.12, 0xcfc4ab)
    // Paño naranja: corrido arriba y almenado entre los recercados.
    panel(W / 2, 9.25, 0.012, W, 0.75, naranja)
    let a = 0
    for (const [s0, s1] of [[70.55, 72.25], [73.95, 76.05], [78.85, 80.45], [83.25, 85.75], [90, 90]]) {
      const b = Math.min(W, X(s0))
      if (b - a > 0.2) {
        const y = a === 0 ? 7.4 : 7.85
        panel((a + b) / 2, (y + 8.88) / 2, 0.012, b - a, 8.88 - y, naranja)
        box((a + b) / 2, y - 0.04, 0.05, b - a, 0.09, 0.1, tinte(naranja, 0.86))
      }
      a = X(s1)
    }
    band(9.66, 0.1, 0.08, tinte(naranja, 0.86))
    band(H - 0.16, 0.34, 0.5, naranja, -0.04)
    band(H - 0.42, 0.16, 0.26, 0xc9b99a)
    letrero(g, false, X(72.1), X(83.8), 4.95, 6.2, 0xe3a59b, [], 0.14)
    for (const s of [72.7, 83.2]) for (let k = 0; k < 9; k++) ring(X(s) + 0.24 * (k % 3) - 0.24, 5.25 + 0.3 * Math.floor(k / 3), 0.146, 0, 0, 0.07, 0xf0d5cf, 8)
    panel(X(77.95), 5.57, 0.146, 2.25, 1.2, 0xdc6a4a)
  }
  for (const [s0, s1] of altasGlobal) {
    const x = (X(s0) + X(s1)) / 2, b = X(s1) - X(s0)
    if (!detalle) {
      box(x, 8.4, 0.05, b + 0.5, 0.14, 0.1, marfil)
      panel(x, 6.9, 0.03, b, 2.8, 0x2b6f93)
      panel(x, 7.75, 0.036, b - 0.12, 0.95, 0xffffff, 'cristal')
      panel(x, 6.55, 0.036, b - 0.12, 1.35, 0xdde6e8)
    } else {
      g.frame(x, 6.9, 0.09, b, 2.8, 0x235c7c, 0.05, 0.07)
      panel(x, 7.25, 0.05, b, 0.05, 0x235c7c)
      // Botella dibujada en la lámina del paño fijo.
      panel(x, 6.42, 0.044, 0.18, 0.62, 0x5a2430)
      panel(x, 6.88, 0.044, 0.07, 0.32, 0x5a2430)
      panel(x, 6.4, 0.05, 0.16, 0.2, 0xe9dfc6)
    }
  }
  casaMierO(g, detalle)
  if (!detalle) {
    // Lucernarios translúcidos de la nave, vistos en el satélite.
    for (const f of [0.2, 0.5, 0.78]) caja(g, W * f - 1, W * f + 1, H + 0.2, H + 0.6, -11, -3, 0xd9c04a)
    // Vitrinas de Coca-Cola y entrada con cabezal rotulado.
    for (const [s0, s1] of [[74.6, 76.3], [83.5, 84.9]]) {
      panel((X(s0) + X(s1)) / 2, 2.0, 0.03, X(s1) - X(s0), 2.2, 0xa52a2e)
      box((X(s0) + X(s1)) / 2, 0.86, 0.08, X(s1) - X(s0) + 0.16, 0.09, 0.16, 0xd8cdb4)
    }
    const x = X(79.85), b = X(80.7) - X(79)
    panel(x, 1.5, 0.02, b + 0.12, 2.9, 0x2a1d1a)
    panel(x, 1.42, 0.026, b - 0.24, 2.6, 0xffffff, 'abarrotes')
    for (const s of lados) box(x + s * (b / 2 - 0.05), 1.45, 0.05, 0.16, 2.7, 0.1, 0xb52d30)
    box(x, 3.12, 0.12, b + 0.55, 0.56, 0.24, 0xe39a92)
  } else {
    label('SUPERMERCADO', X(74.65), 5.55, 0.16, 4.1, 0.5, 0x1f2f5c)
    label('GLOBAL', X(77.95), 5.62, 0.16, 1.9, 0.44, 0x1f2f5c)
    label('SUPERMERCADO', X(81.45), 5.55, 0.16, 4.3, 0.5, 0x1f2f5c)
    g.ring(X(77.95), 5.58, 0.152, 0.78, 0.5, 0.05, 0xf0c9a8, 20)
    for (const [s0, s1] of [[74.6, 76.3], [83.5, 84.9]]) {
      const x = (X(s0) + X(s1)) / 2, b = X(s1) - X(s0)
      label('COCA-COLA', x, 2.82, 0.045, b * 0.78, 0.2, tiza)
      for (const [u, c] of [[-0.24, 0x5b3a2c], [0.2, 0x3a6d52]]) {
        panel(x + b * u, 1.45, 0.04, b * 0.34, 0.7, c)
        ring(x + b * u, 1.98, 0.042, 0, 0, 0.17, 0xc79a78, 12)
      }
      g.frame(x, 2, 0.08, b, 2.2, 0xe9e2d0, 0.05, 0.08)
    }
    label('GLOBAL', X(79.55), 3.14, 0.25, 1.0, 0.26, marino)
    ring(X(80.55), 3.12, 0.25, 0, 0, 0.22, cola, 14)
    for (const s of [78.3, 86.0]) line(X(s), 8.6, X(s) + 0.5, 7.3, 0.2, 0.04, 0x3a3836)
    box(X(78.3), 8.65, 0.24, 0.3, 0.26, 0.2, 0x26282a)
  }
}

// ---------------------------------------------------------------------
// Casona de la esquina de La Plata (Banco Unión y agencia Pil): sillería,
// alero de un metro y la valla roja sobre la cubierta.
// ---------------------------------------------------------------------
function unionJunM(g, detalle) {
  const { W, H, box, band, panel, label, line, railing } = g, X = eje(g)
  casaMierO(g, detalle)
  if (!detalle) {
    panel(W / 2, 0.55, 0.014, W, 0.95, naranja)
    for (const [y, h] of [[1.95, 0.5], [2.9, 0.42]]) panel(W / 2, y, 0.014, W, h, naranja)
    for (const y of [1.06, 1.68, 2.22, 2.68, 3.13]) panel(W / 2, y, 0.018, W, 0.045, 0x4a4038)
    band(3.32, 0.16, 0.14, 0xe4dccd)
    // Friso y cielo claro del alero.
    band(H - 0.55, 0.14, 0.16, 0xe4dccd)
    band(H - 0.2, 0.4, 0.3, 0xe4dccd)
    band(H + 0.02, 0.08, 1.02, 0xe9e1cf)
    // Valla de lona sobre el borde de la cubierta.
    box(W / 2 + 0.44, H + 0.86, 0.94, W + 0.92, 1.62, 0.08, cola)
    box(W + 0.86, H + 0.86, -0.7, 0.08, 1.62, 3.3, cola)
    // Cielo del alero por el costado de La Plata, hasta la medianera.
    box(W + 0.44, H + 0.02, -2.6, 0.92, 0.08, 7.2, 0xe9e1cf)
    for (let a = 0.6; a < W; a += 2.2) line(a, H + 0.2, a, H + 1.6, 0.86, 0.06, 0x6c6863)
    // Balcón de losa moldurada.
    const x = (X(86.9) + X(89.5)) / 2, b = X(89.5) - X(86.9)
    box(x, 3.62, 0.42, b, 0.16, 0.84, 0xefe9dc)
    box(x, 3.46, 0.34, b - 0.2, 0.18, 0.66, 0xe4dccd)
    box(x, 3.32, 0.24, b - 0.45, 0.14, 0.46, 0xe4dccd)
    for (const s of lados) box(X(88.5) + s * 0.92, 4.95, 0.05, 0.3, 2.5, 0.1, 0xefece4)
    cornisaVano(g, X(88.5), 6.0, 1.9, 0xefece4)
    letrero(g, false, X(87.1), X(89.7), 2.28, 2.8, 0x23285c, [], 0.14)
    panel((X(87.1) + X(89.7)) / 2, 2.32, 0.145, X(89.7) - X(87.1), 0.09, 0xc23a34)
  } else {
    // Junta de los sillares.
    for (let y = 3.75, k = 0; y < H - 0.7; y += 0.47, k++) {
      panel(W / 2, y, 0.012, W, 0.022, 0x9d9184)
      for (let a = 0.35 + (k % 2) * 0.5; a < W; a += 1.02) panel(a, y + 0.235, 0.012, 0.022, 0.47, 0x9d9184)
    }
    const x = (X(86.9) + X(89.5)) / 2, b = X(89.5) - X(86.9)
    railing(x, 3.7, 0.78, b, 0.95, 0xf1f0ea, true)
    for (const s of lados) for (let k = 0.08; k < 0.78; k += 0.16) box(x + (s * b) / 2, 4.18, k, 0.03, 0.95, 0.03, 0xf1f0ea)
    label('BANCO UNION S.A.', (X(87.1) + X(89.7)) / 2, 2.57, 0.156, 2.3, 0.27, 0xf0d23a)
    label('COCA-COLA', W * 0.36, H + 0.98, 0.99, 3.6, 0.72, tiza)
    label('GLOBAL', W * 0.86, H + 1.18, 0.99, 1.7, 0.42, 0x2b3f7a)
    label('SUPERMERCADO', W * 0.86, H + 0.78, 0.99, 1.7, 0.2, tiza)
  }
  colgante(g, detalle, X(91.6), 4.0, 5.75, 0.25, 1.15, 0x2b3074, [['BANCO', 0.24, 0xf0d23a, 0.22], ['UNION', 0.24, 0xf0d23a, -0.08], ['S.A.', 0.12, tiza, -0.36]], { marco: 0xc9502f })
  if (!detalle) return
  // Agencia Pil, que en la calle ocupa el chaflán (n.º 710).
  label('AGENCIA', X(93), 3.36, 0.17, 1.3, 0.2, marino)
  g.ring(X(93), 1.75, 0.075, 0, 0, 0.5, 0xe9e7e0, 20)
  g.ring(X(93), 1.75, 0.08, 0.42, 0.42, 0.06, cola, 20)
  label('PIL', X(93), 1.75, 0.09, 0.72, 0.4, marino)
}

// ---------------------------------------------------------------------
// Muro de ladrillo del solar contiguo al colegio, con el portón de tubos
// bajo un arco de hierro y jambas a franjas amarillas y negras.
// ---------------------------------------------------------------------
function muroJunM(g, detalle) {
  const { box, panel, quad, line, frame, arch } = g, X = eje(g)
  casaMierO(g, detalle)
  const x = (X(58.4) + X(61.8)) / 2, b = X(61.8) - X(58.4), y1 = 2.9
  if (!detalle) {
    panel(x, 1.75, 0.012, b + 0.5, 3.4, 0x5d4a44)
    panel(x, 1.5, 0.024, b, 2.8, 0x4a3240)
    for (const s of [58.15, 61.98]) {
      const a = X(s)
      box(a, 1.75, 0.06, 0.3, 3.4, 0.16, 0xd8a92e)
      for (let y = 0.2; y < 3.3; y += 0.46) quad([a - 0.15, y, 0.146], [a + 0.15, y + 0.2, 0.146], [a + 0.15, y + 0.42, 0.146], [a - 0.15, y + 0.22, 0.146], 0x26241f)
    }
    arch(x, y1, 0.06, b / 2, 0.42, 0.07, 0x4b3540, null, 14, 0)
    return
  }
  for (let k = 0, n = 22; k <= n; k++) {
    const a = x - b / 2 + (k * b) / n
    panel(a, 1.62, 0.05, 0.045, 3.05 + 0.32 * Math.sin((Math.PI * k) / n), 0x5f4353)
  }
  for (const y of [0.35, 1.5, 2.85]) panel(x, y, 0.058, b, 0.08, 0x4b3540)
  for (const s of lados) frame(x + (s * b) / 4, 1.55, 0.08, b / 2 - 0.06, 2.6, 0x4b3540, 0.05, 0.05)
  line(x, 0.2, x, 3.25, 0.07, 0.07, 0x3a2832)
}

// ---------------------------------------------------------------------
// Casa salmón de El Hornito: horno de media naranja a la calle.
// ---------------------------------------------------------------------
function hornitoJunM(g, detalle) {
  const { box, panel, arch, ring, label, line, quad } = g, X = eje(g), x = X(17.6)
  casaJunM(g, detalle)
  if (!detalle) {
    // Tejadillo de la puerta de Bruxsha's.
    const a0 = X(9.9), a1 = X(11.7), m = (a0 + a1) / 2
    quad([a0 - 0.1, 2.75, 0.55], [m, 3.15, 0.55], [m, 3.15, 0.02], [a0 - 0.1, 2.75, 0.02], 0xd9d4c8)
    quad([m, 3.15, 0.55], [a1 + 0.1, 2.75, 0.55], [a1 + 0.1, 2.75, 0.02], [m, 3.15, 0.02], 0xcfcabd)
    quad([a0, 2.75, 0.54], [a1, 2.75, 0.54], [m, 3.12, 0.54], [m, 3.12, 0.54], 0xf0eee6)
    for (const s of lados) box(x + s * 1.06, 1.55, 0.04, 0.18, 2.95, 0.08, 0xf4f3ec)
    panel(x, 1.6, 0.02, 1.95, 2.95, 0xffffff, 'ladrillo')
    arch(x, 1.42, 0.09, 0.72, 0.86, 0.14, 0xc07048, 0x1d1512, 18, 0.06)
    panel(x, 0.66, 0.04, 1.9, 1.15, 0xc98270)
    box(x, 1.3, 0.12, 1.95, 0.08, 0.24, 0xd8cfc0)
    panel(x, 2.72, 0.05, 1.9, 0.3, 0xb9b7ae, 'cortinaMetal')
    // Cajón luminoso con el medallón que asoma por arriba.
    box(x, 3.28, 0.2, 3.1, 0.62, 0.4, cola)
    ring(x, 3.42, 0.405, 0, 0, 0.46, 0xe8dfae, 24)
    // Medallón ovalado de Bruxsha's, colgado de perfil sobre la acera.
    const a = X(11.45)
    for (const [h, w] of [[0.78, 0.7], [0.62, 1], [0.4, 1.24]]) box(a, 4.62, 0.85, 0.12, h, w, 0x4a2c22)
    for (const y of [4.98, 4.26]) box(a, y, 0.14, 0.05, 0.05, 0.28, 0x3a3836)
    return
  }
  for (let k = 1; k < 10; k++) {
    const t = (Math.PI * k) / 10
    line(x + 0.74 * Math.cos(t), 1.42 + 0.88 * Math.sin(t), x + 0.85 * Math.cos(t), 1.42 + 0.99 * Math.sin(t), 0.1, 0.02, 0x7d3f28)
  }
  for (const y of [0.4, 0.86]) panel(x, y, 0.046, 1.9, 0.02, 0xe6d6c8)
  for (const u of [-0.6, -0.2, 0.2, 0.6]) panel(x + u, 0.66, 0.046, 0.02, 1.15, 0xe6d6c8)
  for (const s of lados) label('COCA-COLA', x + s * 1.03, 3.26, 0.412, 0.95, 0.26, tiza)
  label('EL HORNITO', x, 3.2, 0.424, 0.76, 0.14, 0x9c2a22)
  ring(x, 3.55, 0.42, 0, 0, 0.22, 0x4a2a22, 16)
  for (let i = -2; i < 3; i++) panel(x + i * 0.07, 3.53, 0.43, 0.05, 0.16, 0xd9a24c)
  plato(g, X(14.9), 4.05, 0.38, 0.4)
  const a = X(11.45)
  for (const s of lados) {
    const giro = (-s * Math.PI) / 2
    label("BRUXSHA'S", a + s * 0.075, 4.62, 0.85, 1.05, 0.24, 0xd9a83a, giro)
  }
  line(a, 5.15, a + 0.02, 5.3, 0.1, 0.04, 0x3a3836)
}
// ---------------------------------------------------------------------
// Casona blanca de la galería volada de madera, entre dos parejas de
// balconcillos de balaustres.
// ---------------------------------------------------------------------
function galeriaJunM(g, detalle) {
  const { box, panel, quad, H } = g, X = eje(g)
  casaJunM(g, detalle)
  for (const s of [26.4, 29.1, 38.3, 40.9]) balaustrada(g, detalle, X(s) - 0.62, X(s) + 0.62, 4.62, 0xc5c0b4, 0.42, 0.62)
  const a0 = X(30.3), a1 = X(36.8), m = (a0 + a1) / 2, b = a1 - a0, v = 1.02, mad = 0x6f443c, mad2 = 0x8f6256
  const n = 8, q = b / n
  if (!detalle) {
    // Gola corrida del alero.
    g.band(H - 0.42, 0.2, 0.18, 0xe6e4dc)
    g.band(H - 0.2, 0.24, 0.34, 0xf1f0ea)
    caja(g, a0, a1, 4.2, 8.45, 0, v, mad)
    caja(g, a0 - 0.08, a1 + 0.08, 4.08, 4.24, 0, v + 0.08, tinte(mad, 0.8))
    caja(g, a0 - 0.06, a1 + 0.06, 5.72, 5.86, 0, v + 0.06, mad2)
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * q
      panel(x, 7.0, v + 0.012, q - 0.14, 2.05, 0xffffff, 'cristal')
      panel(x, 8.2, v + 0.012, q - 0.14, 0.24, 0xc9cfcb)
      panel(x, 5.0, v + 0.012, q - 0.16, 1.15, mad2)
    }
    // Costados acristalados y tejadillo de chapa.
    for (const s of lados) {
      const a = m + s * (b / 2 + 0.012)
      const [d0, d1] = s < 0 ? [0.08, v - 0.08] : [v - 0.08, 0.08]
      quad([a, 5.95, d0], [a, 5.95, d1], [a, 8.0, d1], [a, 8.0, d0], 0x6f7f86)
      quad([a, 4.45, d0], [a, 4.45, d1], [a, 5.6, d1], [a, 5.6, d0], mad2)
    }
    quad([a0 - 0.16, 8.45, v + 0.2], [a1 + 0.16, 8.45, v + 0.2], [a1 + 0.16, 8.85, 0], [a0 - 0.16, 8.85, 0], 0x8a6a58)
    box(m, 8.46, v + 0.16, b + 0.34, 0.12, 0.1, tinte(mad, 0.7))
    return
  }
  for (let i = 0; i <= n; i++) box(a0 + i * q, 6.35, v + 0.02, i % 2 ? 0.08 : 0.14, 4.1, 0.07, i % 2 ? mad2 : mad)
  for (const y of [6.55, 7.15, 7.75, 8.05]) panel(m, y, v + 0.03, b, 0.045, mad2)
  for (let i = 0; i < n * 2; i++) panel(a0 + (i + 0.5) * (q / 2), 5.0, v + 0.022, q / 2 - 0.12, 0.92, tinte(mad, 0.86))
  for (let i = 0; i < 9; i++) box(a0 + 0.3 + (i * (b - 0.6)) / 8, 3.98, v / 2, 0.12, 0.16, v, tinte(mad, 0.75))
  for (const s of lados) for (const d of [0.34, 0.68]) box(m + (s * b) / 2, 6.95, d, 0.05, 2.1, 0.05, mad2)
}

// ---------------------------------------------------------------------
// Casa de ladrillo y madera de la acera norte: galería acristalada sobre
// antepecho visto y balcón remetido bajo el alero blanco inclinado.
// ---------------------------------------------------------------------
const visto = 0xffffff, ladera = 0xb8735c
function ladrilloJunM(g, detalle) {
  const { W, H, box, panel, mosaico, quad, line, railing, frame } = g, X = eje(g)
  const c = X(34.1), y0 = 3.42, y1 = 7.05, fondo = 7
  casaMierO(g, detalle)
  if (!detalle) {
    caja(g, 0, W, 0, y0, -fondo, 0, 0xd9b48c)
    // Planta alta: cuerpo cerrado a la izquierda y balcón remetido.
    caja(g, 0, c, y0, y1, -fondo, 0, ladera)
    caja(g, c, W, y0, y1, -fondo, -1.25, ladera)
    caja(g, 0, W, 3.1, 3.42, -0.1, 0.32, 0x8e4a40)
    mosaico(c / 2, 4.0, 0.012, c, 1.12, visto, 'ladrillo', 2.1, 1.05)
    mosaico((c + W) / 2, 4.6, -1.236, W - c, 2.3, visto, 'ladrillo', 2.1, 1.05)
    quad([0, y0, 0], [0, y0, -fondo], [0, y1, -fondo], [0, y1, 0], ladera)
    // Paredes de canto, alero inclinado y fascia blancos.
    for (const a of [0.08, c]) caja(g, a - 0.09, a + 0.09, y0, y1 + 0.2, -0.02, 0.16, 0xeceae2)
    caja(g, W - 0.18, W, y0, y1 + 0.2, -1.25, 0.1, 0xe3e1d9)
    quad([0, y1, 0.1], [W, y1, 0.1], [W, H - 0.42, 1.05], [0, H - 0.42, 1.05], 0xdedcd4)
    quad([c, y1, -1.25], [W, y1, -1.25], [W, y1, 0.1], [c, y1, 0.1], 0xdedcd4)
    caja(g, -0.02, W + 0.02, H - 0.44, H - 0.02, 0.98, 1.1, 0xf0eee7)
    // Calamina: sube hacia la calle y vierte al patio.
    quad([0, H, 1.2], [W, H, 1.2], [W, y1 + 0.35, -fondo], [0, y1 + 0.35, -fondo], 0x8d7d72)
    for (const a of [0.01, W - 0.01]) quad([a, y1, 0.1], [a, H - 0.05, 1.05], [a, y1 + 0.33, -fondo], [a, y1, -fondo], 0xe3e1d9)
    // Suelo del balcón y puerta con su ventana.
    box((c + W) / 2, y0 + 0.02, -0.5, W - c, 0.1, 1.5, 0xa9a49a)
    panel((c + W) / 2 + 0.05, 5.55, -1.22, 3.0, 1.5, 0x46423d)
    panel((c + W) / 2 + 0.05, 5.55, -1.21, 2.9, 1.42, 0xffffff, 'cristal')
    panel((c + W) / 2 + 0.05, 4.75, -1.2, 0.86, 2.4, 0x8a5a3c)
    return
  }
  // Galería: parteluces de madera muy juntos, con cortinas claras.
  const a0 = 0.3, a1 = c - 0.16, m = (a0 + a1) / 2, b = a1 - a0
  panel(m, 5.82, 0.03, b, 2.35, 0xffffff, 'visillo')
  frame(m, 5.82, 0.12, b, 2.35, 0x6b4a38, 0.1, 0.12)
  for (let i = 1; i < 8; i++) box(a0 + (i * b) / 8, 5.82, 0.08, i === 2 ? 0.14 : 0.07, 2.35, 0.1, 0x6b4a38)
  for (const y of [5.25, 6.4]) panel(m, y, 0.11, b, 0.055, 0x6b4a38)
  const q = (c + W) / 2 + 0.05
  for (let i = 0; i <= 6; i++) panel(q - 1.45 + (i * 2.9) / 6, 5.55, -1.18, 0.07, 1.45, 0x6b4a38)
  for (const y of [4.84, 5.8, 6.26]) panel(q, y, -1.18, 2.9, 0.07, 0x6b4a38)
  frame(q, 4.75, -1.14, 0.86, 2.4, 0x5c3b2a, 0.07, 0.06)
  panel(q, 5.35, -1.17, 0.6, 0.9, 0x9aa5a6, 'cristal')
  railing((c + W) / 2, y0 + 0.06, 0.12, W - c, 0.9, 0x5a3a34)
  line(q, 7.0, q, 6.75, -0.5, 0.05, 0x3a3836)
  for (let a = 0.12; a < W; a += 0.24) box(a, H + 0.03, 1.16, 0.12, 0.07, 0.12, 0x6f5f54)
}

// ---------------------------------------------------------------------
// Casona de adobe de la esquina de Washington: pilastra estriada, cornisa
// de rombos y puerta con frontón y reja de hierro.
// ---------------------------------------------------------------------
function adobeJunM(g, detalle) {
  const { W, H, box, band, panel, quad, line } = g, X = eje(g), x = X(79.5)
  casaMierO(g, detalle)
  if (!detalle) {
    for (const [y, h, d, c] of [[H - 0.1, 0.18, 0.5, 0xd8ccb4], [H - 0.3, 0.2, 0.34, 0xe0d5be], [H - 0.52, 0.12, 0.22, 0xcbbd9f], [H - 1.12, 0.1, 0.16, 0xd8ccb4]]) band(y, h, d, c)
    band(H - 0.83, 0.5, 0.05, 0xd6c8a8)
    // Pilastra estriada junto a la medianera.
    box(0.42, (H - 1.1) / 2, 0.09, 0.62, H - 1.2, 0.18, 0xcdbfa6)
    box(0.42, H - 1.3, 0.12, 0.76, 0.2, 0.26, 0xd8ccb4)
    // Portada: jambas lisas, dintel y cornisa quebrada.
    for (const s of lados) box(x + s * 0.98, 1.7, 0.06, 0.36, 3.3, 0.14, 0xe2dccb)
    box(x, 3.42, 0.07, 2.35, 0.46, 0.16, 0xe2dccb)
    cornisaVano(g, x, 3.66, 2.3, 0xe2dccb)
    quad([x - 1.2, 3.92, 0.14], [x + 1.2, 3.92, 0.14], [x + 0.9, 4.16, 0.14], [x - 0.9, 4.16, 0.14], 0xd6c8a8)
    return
  }
  for (const k of [-0.2, -0.07, 0.07, 0.2]) panel(0.42 + k, (H - 1.1) / 2, 0.186, 0.045, H - 1.6, 0xa89a82)
  for (let a = 1; a < W; a += 1.35) for (const s of lados) {
    line(a - 0.13, H - 0.83, a, H - 0.83 + s * 0.13, 0.06, 0.03, 0xa89a82)
    line(a, H - 0.83 + s * 0.13, a + 0.13, H - 0.83, 0.06, 0.03, 0xa89a82)
  }
  // Reja de rombos menudos en la mitad baja de la puerta.
  g.grille(x, 1.25, 0.13, 1.5, 2.2, 0.22, 0x4a2f2a)
  rejas(g, x, 2.75, 0.13, 1.5, 0.7, 0x5a382f)
}

// Rincón de la esquina de Camacho, con la faja roja y la reja, y el muro
// azul de Tigo bajo un alero de calamina con tejado de teja detrás.
function tigoJunM(g, detalle) {
  const { panel, box, W } = g
  casaJunM(g, detalle)
  if (detalle) return
  tejado(g, false, { tipo: 'chapa', sube: 0.35, vuelo: 0.5, color: 0xd4d5d0, fondo: 1.4 })
  panel(W * 0.09, 0.8, 0.012, W * 0.18, 0.9, 0xb52c2c)
  for (const y of [0.98, 1.22]) panel(W * 0.09, y, 0.016, W * 0.18, 0.05, 0xe9e4d8)
  box(W / 2, 0.24, 0.05, W, 0.4, 0.08, 0x8f8574)
}

// Esquina de Nivea: carteles de marcas pintados bajo el toldo azul.
function niveaJunM(g, detalle) {
  const { ring, label, panel } = g, X = eje(g)
  casaJunM(g, detalle)
  if (detalle) {
    const x = X(8.55)
    label('NIVEA', x, 3.42, 0.545, 0.6, 0.2, tiza)
    label('ELCH', X(7.0), 3.22, 0.545, 0.62, 0.2, 0x2a4fa0)
  } else {
    ring(X(8.55), 3.42, 0.53, 0.0, 0.0, 0.34, marino, 20)
    panel(X(7.0), 3.22, 0.53, 0.8, 0.3, 0xe9ecec)
  }
}

export const fachadasJuninMercado = {
  casaJunM, sucreJunM, globalJunM, unionJunM, muroJunM, hornitoJunM,
  galeriaJunM, ladrilloJunM, adobeJunM, tigoJunM, niveaJunM,
}
