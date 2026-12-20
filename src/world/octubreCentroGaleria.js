import { ventana } from './carpinteria'
import { cal, hierro, lados, revestir } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import {
  azul,
  negro,
  cobre,
  bronce,
  cartel,
  corredor,
  pendon,
  rombos,
  sello,
  tienda,
} from './octubreCentroPiezas'

// Galería Central. Los dos carteles están uno encima del otro y el
// corredor de locales continúa la línea de los dos escaparates oblicuos.
function galeriaCentralSeis(g, detalle) {
  const { W, H } = g,
    a = W * 0.501
  const x = a - W * 0.173,
    r = a + W * 0.173
  const t = corredor(g, detalle, x, r, 2.977, ['ropa', 'zapatos'], 0xebe4d6, bronce)
  const { box, band, label, panel } = t
  if (!detalle) {
    band(4.298, 0.175, 0.974, cal)
    band(7.522, 0.129, 0.176, 0xe9dcc9)
    band(H - 0.318, 0.568, 1.13, cal)
    band(H - 0.029, 0.134, 1.21, 0xab5c45)
    for (const u of [0.057, 0.249, 0.754, 0.927]) box(W * u, 4.052, 0.364, 0.134, 0.376, 0.745, cal)
  }
  // Dos bandas distintas, de altura completa en la balconada y ventanas
  // apaisadas en el último piso bajo el voladizo.
  for (let i = 0; i < 5; i++) {
    const u = (W * (i + 0.5)) / 5
    ventana(t, detalle, u, 8.782, W * 0.178, 1.597, 0xb1a596, 'oficina', 0.032, 5)
  }
  for (const [f, b] of [
    [0.064, 0.058],
    [0.206, 0.171],
    [0.358, 0.091],
    [0.543, 0.201],
    [0.737, 0.113],
    [0.892, 0.142],
  ]) {
    const ancho = W * b,
      u = f * W,
      esPuerta = f < 0.1
    ventana(
      t,
      detalle,
      u,
      esPuerta ? 5.57 : 5.846,
      ancho,
      esPuerta ? 2.291 : 1.707,
      0x744b3b,
      esPuerta ? 'madera' : 'visillo',
      0.024,
      Math.round(ancho / 0.64),
    )
    if (detalle && !esPuerta) t.grille(u, 5.845, 0.148, ancho, 1.697, 0.472, 0x75483b)
  }
  if (detalle) {
    // Letrero circular azul marino MANHATTAN saliente sobre la acera este.
    box(W * 0.14, 3.65, 0.72, 0.08, 0.68, 0.68, 0x1b2c47)
    for (const s of [-1, 1])
      label('MANHATTAN', W * 0.14 + s * 0.055, 3.65, 0.72, 0.58, 0.13, cal, -s * Math.PI / 2)
    rombos(t, W / 2, 4.38, 0.913, W - 0.157, 0.933, 0x7c4937)
    for (let i = 0; i < 8; i++)
      box(0.073 + (i * (W - 0.146)) / 7, 4.879, 0.911, 0.053, 1.024, 0.071, 0x714134)
    for (const u of [0.082, W - 0.082]) box(u, 5.227, 0.456, 0.057, 0.042, 0.892, 0x764f40)
  }
  puerta(t, detalle, W * 0.049, W * 0.061, 2.749, nogal, 0xa99780, 0.092)
  tienda(t, detalle, W * 0.204, W * 0.209, 2.725, 'ropa', 0xcdb0a7, cobre, true)
  tienda(t, detalle, W * 0.889, W * 0.192, 2.762, 'ropa', 0xd4c2b6, cobre, true)
  cartel(t, detalle, 'MANHATTAN', W * 0.893, 3.234, W * 0.188, 0.789, negro, cal)
  for (const s of lados) {
    const x = a + s * W * 0.127
    const v = t.plano(x - W * 0.047, -0.467 * (s > 0), x + W * 0.047, -0.467 * (s < 0))
    tienda(v, detalle, v.W / 2, v.W - 0.033, 2.604, s < 0 ? 'ropa' : 'zapatos', 0xd2cec4, hierro)
    if (!detalle) {
      box(a + W * 0.2 * s, 1.492, 0.061, W * 0.057, 2.682, 0.139, 0x9b5747)
      box(a + W * 0.212 * s, 1.531, 0.128, W * 0.029, 2.697, 0.131, 0x774839)
    } else
      for (let j = -3; j <= 3; j++)
        panel(a + W * 0.188 * s + 0.071 * j, 1.495, 0.208, 0.019, 2.689, 0x693633)
  }
  cartel(t, detalle, 'GALERÍA CENTRAL', a, 3.803, W * 0.486, 0.67, 0xa23830, 0xe9deb9, 0.241, 0.446)
  cartel(
    t,
    detalle,
    'GALERÍA CENTRAL',
    a,
    3.143,
    W * 0.486,
    0.612,
    0x397988,
    0xf9eab9,
    0.259,
    0.434,
  )
  if (detalle) {
    label('5837', W * 0.05, 3.269, 0.076, 0.682, 0.251, negro)
    label('Polonesa', W * 0.185, 3.212, 0.086, 2.362, 0.34, cobre)
    pendon(t, W * 0.211, 3.674, 'Polonesa', 'rojo', 1.342)
    pendon(t, W * 0.61, 3.636, 'Banco FIE', 'fie', 2.002)
    pendon(t, W * 0.805, 5.071, 'SMART STEP', 'blanco', 1.76, 0.711)
    t.lamp(W * 0.765, 3.713, 0.121)
  }
}

function prodemSeis(g, detalle) {
  const { W, H, panel, box, band, label } = g,
    verde = 0x1e7653
  if (!detalle) {
    band(0.34, 0.462, 0.029, 0x486080)
    band(H - 0.056, 0.114, 0.127, 0xb6a06f)
    revestir(g, H - 0.168, 0xf4eddf, 'estuco', 0.591, 0.011, 3.5)
  }
  for (let i = 0; i < 4; i++)
    ventana(g, detalle, W * (0.168 + i * 0.245), 5.775, 1.17, 2.011, 0x84664a, 'visillo')
  puerta(g, detalle, 0.896, 1.271, 2.746, 0x995042, 0x887763, 0.056)
  puerta(g, detalle, W - 0.921, 1.149, 2.515, 0x6a4332, 0x766554, 0.072)
  tienda(g, detalle, W * 0.328, 2.035, 2.328, 'oficina', 0xccdcda, hierro)
  tienda(g, detalle, W * 0.691, 2.278, 2.786, 'verde', 0xe2e8de, 0x817968)
  if (!detalle) {
    box(W * 0.692, 3.481, 0.329, W * 0.188, 1.261, 0.652, verde)
    panel(W * 0.33, 2.457, 0.111, 2.09, 0.171, 0x265847)
  } else {
    for (let i = 0; i < 8; i++)
      panel(W * 0.695 + (i - 3.5) * 0.283, 2.426, 0.184, 0.037, 0.714, 0x706c5e)
    medidor(g, W * 0.835)
    g.lamp(W * 0.191, 3.793, 0.22)
    pendon(g, W * 0.451, 3.751, 'PRODEM', 'verde', 1.442)
    pendon(g, W - 0.47, 3.395, 'ACCTEC', 'blanco', 0.928)
  }
  const x = W * 0.69
  const nodos = [
    [x - 2.58, 0.067],
    [x - 1.275, 1.061],
    [x + 1.275, 1.061],
    [x + 2.58, 0.067],
  ]
  for (let i = 1; i < nodos.length; i++) {
    const t = g.plano(...nodos[i - 1], ...nodos[i]),
      b = t.W
    if (!detalle) {
      t.box(b / 2, 3.46, -0.041, b + 0.017, 1.32, 0.137, verde)
      t.box(b / 2, 4.149, -0.049, b + 0.055, 0.048, 0.181, 0xdda329)
      t.box(b / 2, 2.789, -0.042, b + 0.038, 0.062, 0.19, 0x6c6053)
      const [u, v] = nodos[i - 1],
        [a, f] = nodos[i]
      g.quad([u, 2.805, 0], [a, 2.805, 0], [a, 2.805, f], [u, 2.805, v], 0x70746f)
      g.quad([u, 4.109, 0], [u, 4.109, v], [a, 4.109, f], [a, 4.109, 0], 0x626860)
    } else {
      t.frame(b / 2, 3.449, 0.067, b * 0.886, 0.718, cal, 0.032, 0.037)
      t.panel(b * 0.189, 3.451, 0.073, b * 0.212, 0.683, azul)
      t.ring(b * 0.193, 3.441, 0.091, b * 0.079, 0.209, 0.034, cal, 12)
      t.label('prodem', b * 0.607, 3.463, 0.087, b * 0.53, 0.344, cal)
    }
  }
  cartel(g, detalle, 'WESTERN UNION', x - 2.261, 2.388, 1.273, 0.682, negro, 0xffcf4f, 0.531, 0.247)
  if (detalle) {
    label('BANCO', W * 0.549, 2.218, 0.113, 0.699, 0.09, verde)
    for (const s of lados) sello(g, W * 0.329 + s * 0.136, 1.629, 0.149, 0.082, 0x385248)
  }
}

export const galeriaOctubre = { galeriaCentralSeis, prodemSeis }
