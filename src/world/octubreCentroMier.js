import { ventana } from './carpinteria'
import { cal, gris, hierro, lados } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import { cobre, bronce, cartel, marfil, negro, pendon, sello, tienda } from './octubreCentroPiezas'

// La joyería, la tienda infantil y la óptica están bajo los mismos
// ventanales. Sobre la cornisa se ve ladrillo crudo y el rótulo sin lona.
function dayannaSeis(g, detalle) {
  const { W, H, band, box, panel, label, line } = g,
    b = W / 5
  if (!detalle) {
    band(3.572, 0.114, 0.143, 0xb89d78)
    band(5.639, 0.153, 0.185, 0xa78c69)
    band(7.403, 0.151, 0.163, 0xb19c7c)
    for (let i = 0; i < 6; i++) {
      const x = (W * (i + 0.5)) / 6
      panel(x, 4.572, 0.011, W / 6, 1.928, 0xe5ceab, 'baldosa')
      panel(x, 8.783, 0.019, W / 6, 2.562, 0xf3dbc6, 'ladrillo')
      box(x - W / 12, 8.79, 0.053, 0.171, 2.661, 0.169, 0x9d8a75)
      if (i % 2 === 0) panel(x, 8.958, 0.043, W / 6 - 0.442, 1.461, 0x443932)
    }
    band(H - 0.127, 0.285, 0.204, gris)
    panel(W * 0.134, 4.54, 0.043, W * 0.264, 1.794, 0x5795a0, 'estuco')
    panel(W * 0.342, 1.695, 0.034, W * 0.237, 3.093, 0x62a6c6)
    box(W * 0.734, 1.717, 0.025, W * 0.173, 3.086, 0.06, 0xda813e)
  } else {
    for (let i = 0; i <= 5; i++) {
      const x = 0.225 + ((W - 0.45) * i) / 5
      box(x, H + 0.869, 0.147, 0.042, 1.894, 0.046, cobre)
      if (i < 5) line(x, H + 0.047, x + (W - 0.45) / 5, H + 1.78, 0.141, 0.047, cobre)
    }
    for (let i = 1; i <= 2; i++) box(W / 2, H + i * 0.861, 0.146, W, 0.051, 0.043, cobre)
    g.ring(W * 0.138, 4.583, 0.073, 0.584, 0.398, 0.053, bronce)
    sello(g, W * 0.138, 4.576, 0.081, 0.133, negro)
    for (const s of lados)
      g.arch(W * 0.138, 4.537, 0.081, 1.04, s * 0.418, 0.037, bronce, null, 13, 0.019)
  }
  for (let j = 0; j < 5; j++)
    ventana(g, detalle, b * (j + 0.5), 6.541, b * 0.618, 1.317, bronce, 'cortina', 0.044, 3)
  tienda(g, detalle, W * 0.126, W * 0.14, 2.638, 'cortinaMetal', 0x923834, nogal, 0x794642)
  tienda(g, detalle, W * 0.342, W * 0.144, 2.811, 'cortinaMetal', 0xc86b8f, 0x8c4b5d, marfil)
  tienda(g, detalle, W * 0.549, W * 0.131, 2.897, 'cortinaMetal', 0xb3aaa0, hierro)
  tienda(g, detalle, W * 0.721, W * 0.132, 2.742, 'ropa', 0xd6a472, hierro, nogal)
  tienda(g, detalle, W * 0.901, W * 0.139, 2.758, 'optica', 0xf4eacd, negro)
  cartel(g, detalle, 'Joyas Dayanna', W * 0.125, 3.169, b * 0.837, 0.617, 0xe0bf6b, nogal)
  cartel(
    g,
    detalle,
    'MUNDO DISNEY',
    W * 0.342,
    3.314,
    b * 1.176,
    0.481,
    0x558ba6,
    0xffe9be,
    0.163,
    0.274,
  )
  cartel(g, detalle, 'ÓPTICA GAMMA', W * 0.903, 3.173, b * 0.837, 0.544, 0xe5cd95, negro)
  if (detalle) {
    for (let j = 0; j < 7; j++)
      label('JOYERÍA'[j], W * 0.218, 2.701 - j * 0.32, 0.149, 0.217, 0.237, cobre)
    // Pintura decorativa infantil de lunares, estrellas y flores.
    const colores = [0xf6d669, 0x7db568, 0x6ac4ca, 0xed7054, 0xffedb1]
    for (let j = 0; j < 5; j++) {
      const x = W * (0.289 + 0.026 * j)
      panel(x, 2.769, 0.236, W * 0.026, 0.312, colores[j])
      sello(g, x, 2.743, 0.247, 0.081, cal)
    }
    for (const s of lados)
      for (let j = 0; j < 3; j++) {
        const x = W * (0.34 + s * 0.097),
          y = 0.682 + 0.851 * j
        for (let i = 0; i < 6; i++)
          sello(
            g,
            x + 0.146 * Math.cos((i * Math.PI) / 3),
            y + 0.146 * Math.sin((i * Math.PI) / 3),
            0.092,
            0.095,
            colores[(j + s + 3) % 5],
          )
        sello(g, x, y, 0.114, 0.12, cal)
      }
    // La luz de la joyería se monta en la pilastra izquierda.
    box(W * 0.024, 3.731, 0.178, 0.114, 0.157, 0.426, 0x786757)
    g.lamp(W * 0.022, 3.778, 0.223)
    for (let j = 0; j < 9; j++)
      label('COMPROORO'[j], W * 0.204, 1.267 - j * 0.112, 0.154, 0.119, 0.096, nogal)
    const telon = W * 0.031
    panel(telon, 1.528, 0.061, 0.547, 2.218, 0xe1bf79)
    for (const [j, letra] of [...'JOYAS'].entries())
      label(letra, telon, 2.294 - j * 0.318, 0.077, 0.286, 0.255, bronce)
    pendon(g, W * 0.934, 3.739, 'ÓPTICA GAMMA', 'azul', 1.677)
    g.frame(W * 0.55, 0.623, 0.19, 0.487, 0.946, cobre, 0.042, 0.077)
    medidor(g, W * 0.637)
  }
}

function estiloPropioSeis(g, detalle) {
  const { W, H, band, panel, label } = g
  if (!detalle) {
    band(H - 0.194, 0.223, 0.232, 0xdfdfd8)
    band(H - 0.558, 0.081, 0.126, 0xe2dccd)
    band(0.329, 0.419, 0.034, 0xc4baae)
  }
  for (const u of [0.145, 0.356, 0.862])
    puerta(g, detalle, W * u, 1.25, 2.789, 0xe3ded6, 0xedede6, 0.127)
  ventana(g, detalle, W * 0.592, 1.945, 1.454, 1.492, cal, 'oficina', 0.047, 3)
  cartel(
    g,
    detalle,
    'ESTILO PROPIO',
    W * 0.706,
    3.719,
    W * 0.489,
    1.019,
    0xe5c058,
    0x362f29,
    0.35,
    0.342,
  )
  if (detalle) {
    panel(W * 0.706, 3.344, 0.359, W * 0.483, 0.312, 0xc58149)
    label('PELUQUERÍA', W * 0.706, 3.335, 0.377, 2.941, 0.21, negro)
    for (const s of lados) panel(W * 0.596, 1.951 + s * 0.279, 0.152, 1.384, 0.159, 0xaf8452)
    medidor(g, W * 0.239)
  }
}

function caprichosSeis(g, detalle) {
  const { W, H, band, panel, box } = g
  if (!detalle) {
    band(H - 0.188, 0.293, 0.216, 0xb9a783)
    band(5.118, 0.064, 0.102, 0xac9472)
    panel(W * 0.279, 1.856, 0.023, W * 0.554, 3.44, cal, 'estuco')
    panel(W * 0.792, 1.818, 0.036, W * 0.413, 3.446, 0xd48a77, 'estuco')
    box(W * 0.69, 4.032, 0.025, 1.293, 0.66, 0.014, 0xb89376)
  }
  for (let i = 0; i < 3; i++)
    ventana(g, detalle, (W * (i + 0.5)) / 3, 5.99, W * 0.268, 1.518, bronce, 'visillo', 0.031, 4)
  puerta(g, detalle, W * 0.116, W * 0.184, 3.061, 0x594c47, nogal, 0.051)
  for (const [u, fondo, c, n] of [
    [0.451, 0xd4cdbc, 0x769149, 'Caprichos'],
    [0.806, 0xd58450, 0x914b43, 'BLACKWOOD'],
  ]) {
    tienda(g, detalle, W * u, W * 0.233, 2.614, 'cortinaMetal', fondo, hierro)
    cartel(g, detalle, n, W * u, 3.097, W * 0.279, 0.609, c, cal)
  }
  if (detalle) {
    for (let j = 0; j < 3; j++)
      panel(W * 0.687, 3.811 + 0.133 * j, 0.065, 1.326 - 0.226 * j, 0.17, 0xd6ae83, 'ladrillo')
    g.lamp(W * 0.264, 3.517, 0.204)
  }
}

// Mantiene la altura y el material de la obra del proyecto original. Los
// planos interiores quedan por detrás de la retícula de hormigón.
export function encofradoSeis(g, detalle) {
  const { W, H, p, box, panel, plano } = g,
    d = p.retiro,
    b = W / 3,
    h = H / 5
  for (const s of lados) {
    const x = W / 2 + s * (W / 2 - 0.137)
    if (!detalle) {
      box(x, H / 2, d / 2, 0.257, H, d, 0x94523c)
      const t = plano(x - s * 0.159, s > 0 ? 0 : d, x - s * 0.159, s > 0 ? d : 0)
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 2; i++)
          t.panel((d * (i + 0.5)) / 2, h * (j + 0.5), 0.007, d / 2, h, 0xe6c5aa, 'ladrillo')
    }
  }
  if (!detalle) {
    for (let i = 0; i <= 3; i++) {
      const u = 0.161 + ((W - 0.322) * i) / 3
      box(u, H / 2, d - 0.227, 0.343, H, 0.472, 0xa0917d)
      box(u, H / 2, d * 0.431, 0.325, H, 0.336, 0x7e7161)
    }
    for (let j = 0; j < 5; j++) {
      box(W / 2, h * (j + 1) - 0.131, d / 2, W, 0.253, d + 0.169, 0xb5a48b)
      box(W / 2, h * (j + 1) - 0.294, d - 0.207, W, 0.351, 0.472, 0x9f907e)
      for (let i = 0; i < 3; i++) {
        const x = b * (i + 0.5)
        panel(
          x,
          h * (j + 0.5),
          0.013,
          b - 0.062,
          h - 0.187,
          0x635344,
          (i + j) % 3 ? 'ladrillo' : 'cemento',
        )
      }
      for (let i = 0; i < 15; i++)
        box((W * (i + 0.5)) / 15, h * (j + 1) - 0.246, d * 0.5, 0.098, 0.168, d, 0x867867)
    }
    for (let j = 0; j < 11; j++)
      box(W * 0.848, 0.171 + 0.159 * j, d * 0.705, 1.819, 0.156, 0.911, j % 2 ? 0xb39362 : 0x916b42)
    box(W * 0.223, 2.128, d + 0.022, W * 0.389, 4.117, 0.129, 0x287491)
    panel(W * 0.228, 2.596, d + 0.112, W * 0.231, 2.576, 0x473c2e)
    for (let i = 0; i < 5; i++)
      panel(
        W * (0.061 + 0.099 * i),
        1.47,
        d + 0.173,
        W * 0.103,
        2.691,
        i % 2 ? 0x8a7669 : 0x7e796c,
        'metal',
      )
  } else {
    for (let i = 0; i < 21; i++) {
      const u = (W * (i + 0.5)) / 21
      box(u, H + 0.497, d - 0.021, 0.079, 1.394, 0.083, 0x775332)
      box(u, H - 0.408, d + 0.304, 0.089, 1.929, 0.071, 0x8a5d39, 0.45)
      if (i < 15) box(u, H - 1.646, d + 0.148, 0.057, 2.892, 0.052, 0x856749)
    }
    box(W / 2, H + 0.579, d + 0.131, W, 0.146, 0.078, 0x785b39)
    for (let i = 0; i < 6; i++)
      panel(W * (0.06 + 0.078 * i), 1.637, d + 0.211, 0.636, 1.364, 0xaa9583, 'afiches')
    for (const s of lados)
      g.ring(W * (0.223 + s * 0.151), 3.508, d + 0.12, 0.288, 0.304, 0.13, 0x65a2b0, 12)
  }
}

export const mierOctubre = { dayannaSeis, estiloPropioSeis, caprichosSeis }
