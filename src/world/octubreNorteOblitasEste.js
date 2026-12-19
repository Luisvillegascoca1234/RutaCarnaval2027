import { ventana, balcon } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import {
  cal,
  blanco,
  gris,
  vino,
  pino,
  hierro,
  piedra,
  rojo,
  lados,
  revestir,
  puertaVieja,
  vidrios,
  cajero,
  kiosco,
} from './octubreNortePiezas'

const tabique = 0xc88e78,
  verde = 0x2d7e63,
  celeste = 0x4b9fbd,
  mostaza = 0xf0c951

// Silueta de la muela recortada del consultorio y el pequeño mural de
// implantes a ambos lados de la puerta plegable de la ochava.
function molar(g, x, y, d, radio) {
  g.ring(x - radio * 0.44, y, d, 0, 0.001, radio * 0.715, blanco, 16)
  g.ring(x + radio * 0.44, y, d, 0.001, 0.001, radio * 0.715, blanco, 16)
  for (const s of lados) {
    const a = x + radio * 0.978 * s
    g.quad(
      [x - 0.04 * s, y, d],
      [a, y, d],
      [x + 0.493 * s * radio, y - 1.537 * radio, d],
      [x + 0.176 * s * radio, y - 1.049 * radio, d],
      blanco,
    )
    g.ring(x + 0.52 * s * radio, y - radio * 1.228, d, 0.001, 0.001, 0.303 * radio, blanco)
  }
}

function dentalOblitas(g, detalle) {
  const { W, H, p, box, panel, band, label } = g
  const frente = p.calle === '6 DE OCTUBRE' && !p.ochava
  if (!detalle) {
    revestir(g, 0.797, 0xbba68a)
    band(0.834, 0.079, 0.061, 0x73503c)
    band(H - 0.227, 0.227, 0.281, 0x7c5842)
    box(W / 2, H - 0.211, 0.344, W, 0.062, 1.012, 0xa29174, -0.178)
    if (!p.ochava) revestir(g, H - 0.34, 0xf2cfc4, 'ladrillo', 0.886, 0.019, 3.471)
  }
  if (p.ochava) {
    const ancho = Math.min(W * 0.357, 1.345)
    if (!detalle) {
      panel(W / 2, 2.467, 0.073, W, 3.32, 0xf2eee2, 'estuco')
      panel(W / 2, 1.609, 0.091, ancho, 2.948, 0x713c31, 'porton')
      g.frame(W / 2, 1.606, 0.209, ancho + 0.047, 3.008, cal, 0.177, 0.15)
    } else {
      rejas(g, W / 2, 1.531, 0.225, ancho, 2.787, vino)
      g.grille(W / 2, 1.482, 0.24, ancho, 2.878, 0.374, vino)
      for (let j = 0; j < 3; j++) {
        const a = W * 0.162 + 0.197 * (j - 1)
        g.ring(a, 2.382, 0.105, 0.005, 0.005, 0.119, blanco)
        g.line(a, 2.31, a, 1.919, 0.114, 0.066, 0xb09862)
      }
      g.ring(W * 0.162, 2.177, 0.146, 0.389, 0.531, 0.025, celeste, 18)
      label('RAYOS X', W * 0.155, 1.333, 0.143, 0.774, 0.164, verde)
      molar(g, W * 0.83, 2.466, 0.097, 0.317)
      g.line(W * 0.752, 2.647, W * 0.916, 2.519, 0.12, 0.063, rojo)
      for (const s of lados)
        g.ring(W * 0.821 + s * 0.077, 2.429, 0.131, 0.003, 0.002, 0.023, hierro)
      label('DENTAL', W * 0.837, 1.713, 0.131, 0.682, 0.142, verde)
      label('ESPERANZA', W * 0.837, 1.498, 0.133, 0.857, 0.124, verde)
    }
  } else if (frente) {
    for (const a of [0.593, 0.869]) {
      const x = W * a
      puertaVieja(g, detalle, x, 1.381, 2.731, a > 0.75 ? pino : 0x743d34, 0.107)
      if (!detalle) g.frame(x, 1.674, 0.207, 1.439, 2.965, 0xe2cbb4, 0.134, 0.211)
    }
    if (detalle) {
      const a = 0.143
      box(a, 3.578, 0.616, 0.048, 0.054, 1.252, gris)
      for (const s of lados) {
        const t = g.plano(a + s * 0.056, 0.724 + s * 0.497, a + s * 0.056, 0.724 - s * 0.497)
        molar(t, 0.497, 3.343, 0.082, 0.446)
        t.label('CENTRO', 0.486, 3.523, 0.118, 0.629, 0.127, rojo)
        t.label('ODONTOLÓGICO', 0.494, 3.377, 0.12, 0.852, 0.112, 0x327797)
        t.label('ESPERANZA', 0.498, 3.218, 0.122, 0.71, 0.119, hierro)
      }
      panel(W * 0.335, 2.113, 0.048, 0.917, 0.233, 0xbe705a, 'afiches')
      box(W * 0.722, 2.444, 0.126, 0.249, 0.33, 0.157, 0x756656)
    }
    kiosco(g, detalle, W * 0.141, 0.417, 0x2a4c78, 0x495a76)
  } else if (detalle) {
    for (let x = 1.083; x < W; x += 2.639) panel(x, 2.992, 0.055, 0.592, 0.219, 0xe6c0a3, 'afiches')
    for (let i = 0; i < 21; i++)
      box((W * i) / 21, H - 0.202, 0.346, 0.057, 0.029, 1.01, 0x826c57, -0.178)
  }
}

function dosBalconesOblitas(g, detalle) {
  const { W, H, panel, box, band } = g
  if (!detalle) {
    revestir(g, 1.025, 0xb5a694)
    band(4.505, 0.207, 0.151, cal)
    band(H - 0.258, 0.172, 0.322, cal)
    band(H - 0.086, 0.13, 0.693, 0x70513b)
    panel(W * 0.138, 1.493, 0.047, 1.006, 2.717, 0xe0daca, 'metal')
    g.frame(W * 0.138, 1.477, 0.132, 1.061, 2.746, cal, 0.106)
    panel(W * 0.694, 1.601, 0.054, 2.046, 2.945, 0xacc792, 'cortinaMetal')
    g.frame(W * 0.694, 1.632, 0.135, 2.149, 3.065, 0xc6d8b1, 0.224)
  } else {
    banderola(g, W * 0.782, 4.022, 'VIVA', 'viva', false, 1.042)
    for (let j = 1; j < 11; j++) box((W * j) / 11, H - 0.318, 0.33, 0.091, 0.125, 0.683, 0x835b42)
    panel(W * 0.678, 0.422, 0.068, 1.926, 0.49, 0x435b79)
  }
  for (const a of [0.171, 0.637]) {
    const x = W * a
    ventana(g, detalle, x, 6.095, 0.968, 2.121, 0x856c59, 'visillo', 0.058)
    if (!detalle) g.frame(x, 6.116, 0.171, 1.082, 2.277, cal, 0.114, 0.129)
    balcon(g, detalle, x, 4.971, 1.643, cal, true, 0.56)
  }
}

function copiasOblitas(g, detalle) {
  const { W, H, band, panel, box, label } = g
  if (!detalle) {
    revestir(g, 0.911, 0xa89677)
    band(H - 0.849, 0.113, 0.169, 0xdecaa7)
    band(H - 0.115, 0.146, 0.234, blanco)
    panel(W * 0.485, 1.604, 0.052, 1.194, 2.963, 0xae9d91, 'libros')
    panel(W * 0.483, 1.468, 0.073, 1.055, 2.69, 0x3e382d)
    panel(W * 0.486, 0.815, 0.081, 0.942, 1.087, 0x92897c, 'abarrotes')
    panel(W * 0.188, 2.132, 0.059, 1.654, 1.297, cal, 'abarrotes')
    panel(W * 0.766, 1.558, 0.049, 1.312, 2.87, 0x744439, 'porton')
    for (const f of [0.616, 0.667]) box(W * f, 2.367, 0.117, 0.241, 0.332, 0.17, aluminio)
  } else {
    rejas(g, W * 0.188, 2.124, 0.164, 1.628, 1.273, 0x7a5744)
    panel(W * 0.374, 1.932, 0.096, 0.262, 1.968, 0x95b4be)
    for (const [j, s] of [...'FOTOCOPIAS'].entries())
      label(s, W * 0.374, 2.744 - j * 0.179, 0.109, 0.169, 0.154, 0x274764)
    g.ring(W * 0.585, 2.72, 0.16, 0.007, 0.004, 0.19, 0x335e9a)
    label('tigo', W * 0.586, 2.72, 0.171, 0.31, 0.141, blanco)
  }
}

const aluminio = 0x918d83
function tapiaOblitasSeis(g, detalle) {
  const { W, H, p, box, panel } = g
  const muro = (a, b, h) => {
    if (!detalle) {
      box((a + b) / 2, h / 2, -0.275, b - a, h, 0.554, p.color)
      box((a + b) / 2, 0.296, -0.158, b - a, 0.385, 0.369, 0x979b90)
      const n = Math.ceil((b - a) / 3.81)
      for (let j = 0; j < n; j++)
        panel(
          a + ((j + 0.5) * (b - a)) / n,
          (h + 0.478) / 2,
          0.019,
          (b - a) / n,
          h - 0.478,
          p.color,
          'estuco',
        )
    }
  }
  muro(0, 3.059, 4.167)
  muro(8.263, W, H)
  if (!detalle) {
    box(W / 2, 0.053, -6.28, W, 0.184, 12.536, 0x988775)
    box(W * 0.443, 1.764, -10.169, W * 0.766, 3.529, 3.18, 0x987663)
    box(W * 0.443, 3.693, -9.523, W * 0.79, 0.175, 3.28, 0x999490, -0.176)
    box(W * 0.666, 2.571, -12.68, W * 0.223, 5.141, 4.006, 0xbc956e)
    for (let x = 0; x < 2; x++)
      panel(W * 0.666 + (x - 0.5) * 1.686, 3.916, -10.64, 1.104, 1.378, 0xb1754e, 'cristal')
    box(5.666, 1.309, -0.139, 5.218, 2.298, 0.151, 0x91353f)
    for (const a of [9.115, 9.969]) box(a, H / 2, 0.041, 0.084, H, 0.103, 0xb14e5b)
    for (const [x, h, y] of [
      [W * 0.561, 1.321, 1.932],
      [W * 0.631, 2.223, 1.36],
      [W * 0.924, 1.331, 1.944],
    ]) {
      panel(x, y, 0.046, 1.22, h, 0xcdc6bf, 'cortinaMetal')
      g.frame(x, y, 0.137, 1.214, h, 0x59342d, 0.093, 0.139)
    }
    box(W * 0.711, 1.99, 0.128, 0.236, 0.377, 0.196, 0x524d48)
  } else {
    rejas(g, 5.66, 2.612, -0.047, 5.174, 1.346, 0x652d2d)
    for (let i = 0; i < 22; i++) panel(3.148 + 0.235 * i, 1.275, -0.047, 0.033, 2.172, 0x782e39)
    panel(W * 0.711, 2.951, 0.09, 0.037, 1.558, hierro)
    g.ring(W * 0.711, 3.594, 0.12, 0.094, 0.086, 0.019, hierro)
    for (const x of [1.092, 4.17, 11.84, 13.492]) {
      for (let j = 0; j < 5; j++)
        g.line(
          x + j * 0.269,
          0.912 + 0.144 * Math.cos(j),
          x + j * 0.318,
          1.196 + 0.104 * Math.sin(j),
          0.083,
          0.039,
          0x74343d,
        )
    }
  }
}

function solOblitas(g, detalle) {
  const { W, H, box, panel, label } = g
  const banco = W - 1.036,
    d = -2.952,
    x = W * 0.546,
    tono = 0x204885
  if (!detalle) {
    box(W / 2, 0.076, -1.671, W, 0.156, 3.321, 0xada592)
    box(x, 1.943, d - 3.014, W * 0.67, 3.878, 6.044, 0xe5cfa8)
    box(x, H - 0.016, d - 1.259, W * 0.699, 0.177, 4.398, 0xa76553, -0.246)
    box(x, 4.372, d - 4.811, W * 0.701, 0.157, 3.614, 0xb66e59, 0.244)
    box(W * 0.126, 1.298, -0.183, W * 0.249, 2.448, 0.089, 0x79413c)
    for (const f of [0.383, 0.638, 0.806]) {
      panel(W * f, 2.146, d + 0.056, 1.577, 1.372, 0xad8c73, 'visillo')
      g.frame(W * f, 2.154, d + 0.154, 1.655, 1.445, 0x674738)
    }
    box(W * 0.539, 0.607, -0.117, W * 0.571, 0.976, 0.234, 0xddc6b4)
    for (let i = 0; i < 6; i++) {
      const a = W * (0.252 + i * 0.119)
      box(a, 1.439, -0.069, 0.292, 2.617, 0.364, 0xbfae97)
      box(a, 2.725, -0.051, 0.464, 0.112, 0.506, 0x714b42)
    }
    panel(x, 1.463, 0.032, 1.146, 2.619, 0x895439, 'porton')
    box(banco, 1.684, -0.411, 1.761, 3.178, 1.068, tono)
    panel(banco, 1.449, 0.139, 1.296, 2.641, 0x6f8281, 'oficina')
    box(banco, 2.982, 0.177, 1.721, 0.591, 0.248, tono)
  } else {
    rejas(g, W * 0.126, 2.643, -0.117, W * 0.249, 0.989, nogal)
    rejas(g, W * 0.541, 1.793, 0.007, W * 0.563, 1.547, nogal)
    rejas(g, W * 0.542, 2.3, 0.073, 1.196, 0.796, nogal)
    cajero(g, banco, 1.231, 0.789, 0.155, 0xd6692e)
    label('BancoSol', banco, 2.965, 0.336, 1.461, 0.22, cal)
    g.ring(banco + 0.126, 3.138, 0.327, 0.004, 0.003, 0.153, 0xec6931)
    for (let j = 0; j < 10; j++) {
      const t = (j * Math.PI) / 5
      g.line(
        banco + 0.741,
        0.696,
        banco + 0.741 + 0.238 * Math.cos(t),
        0.696 + 0.227 * Math.sin(t),
        0.176,
        0.041,
        mostaza,
      )
    }
  }
}
const nogal = 0x64492e

function magnateNorte(g, detalle) {
  const { W, H, box, panel, label, band } = g
  if (!detalle) {
    revestir(g, 4.16, 0xece9df, 'azulejos')
    band(0.783, 1.23, 0.049, 0x403b38)
    band(1.429, 0.136, 0.071, vino)
    for (const f of [0.247, 0.745]) {
      panel(W * f, 4.827, 0.041, W * 0.443, 1.346, 0x7e7172, 'cristal')
      box(W * f, 5.527, 0.077, W * 0.449, 0.204, 0.176, nogal)
    }
    for (const y of [5.732, 8.986, H - 0.627]) {
      box(W / 2, y, 0.522, W, 0.251, 1.122, cal)
      box(W / 2, y + 0.228, 0.492, W - 0.058, 0.198, 1.088, 0xc48c78)
    }
    for (const s of lados) box(W * (0.5 + s * 0.451), 9.197, 0.433, W * 0.1, 6.777, 0.987, 0xb46c69)
    box(W / 2, H + 0.036, 0.868, W, 0.121, 0.288, blanco)
  } else {
    for (const [d, c] of [
      [0.08, 0x594431],
      [0.105, 0xcbac73],
    ]) {
      label('EL MAGNATE', W * 0.736 - d, 3.84, d, W * 0.393, 0.379, c)
    }
    for (let j = 0; j < 22; j++) {
      const x = (W * (j + 0.5)) / 22
      g.round(x, H - 0.488, H - 0.013, 0.874, 0.092, cal, 0.055, 7)
      box(x, H - 0.119, 0.869, 0.152, 0.057, 0.146, blanco)
    }
  }
  for (const [x, b] of [
    [W * 0.162, W * 0.267],
    [W * 0.396, W * 0.117],
    [W * 0.741, W * 0.312],
  ]) {
    if (!detalle) {
      panel(x, 1.778, 0.081, b, 3.253, blanco)
      panel(x, 3.156, 0.109, b - 0.043, 0.428, 0x3a3330)
      g.frame(x, 1.786, 0.134, b + 0.021, 3.239, cal, 0.088, 0.128)
    } else {
      const n = x > W * 0.6 ? 7 : 3
      for (let j = 0; j < n; j++)
        for (let i = 0; i < 4; i++) {
          const a = x - b / 2 + (b * (j + 0.5)) / n,
            y = 0.783 + i * 0.529
          if (n === 7) panel(a, y, 0.133, b / n - 0.057, 0.456, 0x665e57, 'cristal')
          else g.frame(a, y, 0.149, b / n - 0.104, 0.467, 0xc9c2af, 0.029, 0.054)
        }
    }
  }
  for (const [y, h] of [
    [7.531, 1.963],
    [10.705, 1.667],
  ]) {
    vidrios(g, detalle, W / 2, y, W * 0.804, h, 0.834, 0x8c6951, true, 9, nogal)
    if (!detalle) {
      box(W / 2, y - h / 2 - 0.286, 0.467, W * 0.817, 0.53, 1.018, blanco)
      g.frame(W / 2, y, 0.937, W * 0.815, h + 0.149, cal, 0.127, 0.139)
    }
  }
}

function organicaNorte(g, detalle) {
  const { W, H, box, panel, label, plano } = g
  const entrada = W * 0.402
  if (!detalle) {
    revestir(g, 3.343, 0xac4b51, 'azulejos')
    g.band(1.509, 0.075, 0.039, cal)
    panel(entrada, 1.62, 0.073, W * 0.282, 2.938, 0x688d77, 'espejo')
    panel(entrada - 0.256, 1.529, 0.085, W * 0.173, 2.721, 0x275b50)
    panel(entrada, 2.952, 0.139, W * 0.297, 0.465, 0xd7cfc5, 'cortinaMetal')
    box(entrada, 3.538, 0.186, W * 0.479, 0.671, 0.123, cal)
    panel(W * 0.846, 0.844, 0.085, W * 0.149, 1.38, blanco)
    box(W / 2, 6.724, 0.416, W, 0.264, 0.869, piedra)
    box(W * 0.497, (H + 6.723) / 2, 0.474, W * 0.213, H - 6.672, 0.925, 0x5b748b)
  } else {
    g.ring(entrada - 0.927, 3.538, 0.259, 0.001, 0.001, 0.262, 0x479897, 16)
    label('Orgánica', entrada + 0.128, 3.538, 0.276, W * 0.368, 0.314, 0x42767c)
    g.frame(entrada, 1.616, 0.154, W * 0.301, 2.942, 0x46725e, 0.069, 0.111)
    panel(W * 0.69, 0.834, 0.068, 0.567, 0.765, blanco, 'afiches')
  }
  for (const f of [0.111, 0.642, 0.849]) {
    const x = W * f
    if (!detalle) panel(x, 2.239, 0.086, W * 0.13, 1.287, 0xbdae90, 'cristal')
    else {
      g.frame(x, 2.24, 0.172, W * 0.137, 1.39, cal, 0.057, 0.069)
      for (let j = -1; j <= 1; j++)
        for (let k = -2; k <= 2; k++)
          g.ring(x + j * 0.254, 2.241 + k * 0.257, 0.151, 0.101, 0.119, 0.021, blanco)
    }
  }
  for (let j = 0; j < 6; j++) {
    const a = (W * j) / 6,
      b = (W * (j + 1)) / 6
    const t = plano(a, j % 2 ? 0.924 : 0.071, b, j % 2 ? 0.071 : 0.924)
    vidrios(t, detalle, t.W / 2, 5.26, t.W, 2.643, 0.042, 0xc4a578, true, 2, 0x6e5844)
    if (!detalle) t.band(4.095, 0.379, 0.081, 0x93664d)
    else t.railing(t.W / 2, 4.462, 0.071, t.W, 0.64, 0x3a342b)
  }
  for (const s of lados) {
    const a = W * (0.5 + s * 0.297),
      b = W * 0.386,
      angulo = s === 1 ? 0.976 : 0.144
    const iz = plano(a - b / 2, s === -1 ? 0.144 : 0.884, a - b * 0.237, 0.934)
    const de = plano(a + b * 0.237, 0.934, a + b / 2, s === -1 ? 0.884 : 0.144)
    const frente = plano(a - b * 0.237, 0.934, a + b * 0.237, 0.934)
    for (const t of [iz, frente, de]) {
      for (let i = 0; i < 3; i++) {
        const h = (H - 6.718) / 3,
          y = 6.718 + h * i
        if (!detalle) {
          t.panel(t.W * 0.5, y + 0.51, 0.064, t.W, 1.042, 0xeab297, 'ladrillo')
          t.band(y + 0.933, 0.124, 0.127, cal)
        }
        vidrios(
          t,
          detalle,
          t.W * 0.5,
          y + h * 0.658,
          t.W,
          h * 0.637,
          0.068,
          0xd1bdab,
          true,
          2,
          0x8e795d,
        )
      }
    }
    if (!detalle) {
      const x = W * (0.5 + s * 0.042)
      panel(x, 11.013, 0.953, W * 0.066, H - 6.725, 0xaebfd0, 'espejo')
      if (s === 1) box(W * 0.499, 10.976, 0.96, 0.09, H - 6.727, 0.098, tabique)
      box(W * (0.5 + s * 0.092), 10.979, 0.968, 0.095, H - 6.731, 0.115, tabique)
      box(a, H - 0.092, 0.521, b, 0.198, angulo, tabique)
    }
  }
  if (detalle) g.railing(W / 2, H + 0.146, 0.607, W - 0.193, 0.768, hierro)
}

function farmaciaBelzu(g, detalle) {
  const { p, W, H, panel, label, box, arch } = g
  const seis = p.calle === '6 DE OCTUBRE' && !p.ochava
  const base = 3.459
  if (!detalle) {
    revestir(g, base, 0xcac392, 'azulejos')
    g.band(base, 0.164, 0.471, 0xeadab6)
    g.band(base + 0.129, 0.123, 0.359, verde)
    g.band(3.154, 0.172, 0.129, 0x266e53)
  }
  if (p.ochava) {
    if (!detalle) {
      panel(W / 2, 1.552, 0.076, W * 0.539, 2.832, 0xdbd4c6, 'botica')
      panel(W / 2, 2.884, 0.131, W * 0.574, 0.279, 0xbbb7ac, 'metal')
      for (const s of lados) box(W * (0.5 + s * 0.331), 1.417, 0.129, 0.249, 2.539, 0.237, 0x857768)
      box(W * 0.5, 3.637, 0.422, W * 0.977, 0.78, 0.258, 0x297553)
      box(W * 0.658, 4.243, 0.381, 0.768, 0.381, 0.114, rojo)
      const ancho = W * 0.674
      panel(W * 0.5, (base + H - 1.014) / 2, 0.076, ancho, H - base - 1.017, 0x498490, 'espejo')
      arch(W * 0.5, H - 1.009, 0.265, ancho / 2, 0.784, 0.141, verde, 0x357673, 18, 0.165)
      for (const s of lados)
        box(
          W * 0.5 + s * (ancho / 2 + 0.062),
          (H + base - 1.006) * 0.5,
          0.131,
          0.145,
          H - base - 1.01,
          0.269,
          verde,
        )
    } else {
      label('FARMACIA', W * 0.5, 3.748, 0.567, W * 0.921, 0.413, mostaza)
      label('Virgen de Lourdes', W * 0.5, 3.394, 0.572, W * 0.704, 0.136, cal)
      label('TURNO', W * 0.658, 4.241, 0.459, 0.667, 0.187, blanco)
      panel(W / 2, 3.132, 0.166, 0.488, 0.247, cal)
      label('381', W / 2, 3.133, 0.18, 0.374, 0.152, hierro)
      for (let j = 1; j <= 5; j++) panel((W * j) / 6, 8.165, 0.11, 0.024, 8.736, 0x637a70)
      for (let j = 1; j <= 6; j++) panel(W / 2, base + j * 1.326, 0.116, W * 0.658, 0.029, 0x535861)
    }
    return
  }
  const n = seis ? 3 : Math.max(2, Math.round(W / 2.745))
  for (let i = 0; i < n; i++) {
    const paso = W / n,
      x = (i + 0.5) * paso,
      b = paso * 0.733
    if (!detalle) {
      for (const s of lados) box(x + (s * b) / 2, 8.019, 0.138, 0.127, 8.923, 0.281, verde)
      arch(x, H - 0.998, 0.269, b / 2 - 0.057, 0.829, 0.139, verde, p.color, 16, 0.189)
    }
    const alto = (H - base - 1.071) / 3
    for (let j = 0; j < 3; j++) {
      const y = base + alto * (j + 0.589)
      vidrios(g, detalle, x, y, b - 0.147, alto * 0.715, 0.061, 0xc3a17c, true, 2, 0x715e47)
      if (!detalle) box(x, y - alto * 0.363, 0.131, b, 0.096, 0.244, verde)
    }
  }
  const cantidad = seis ? 2 : Math.max(2, Math.round(W / 3.569))
  for (let i = 0; i < cantidad; i++) {
    const b = W / cantidad,
      x = (i + 0.5) * b
    if (!detalle) {
      panel(x, 1.578, 0.062, b * 0.796, 2.817, 0xb9b5a8, 'cortinaMetal')
      if (seis && i === 1) panel(x, 1.349, 0.089, b * 0.743, 1.616, cal, 'afiches')
    }
  }
  if (detalle && seis) banderola(g, W - 0.167, 2.016, 'FARMACIA', 'verde', true)
}

export const oblitasOriente = {
  dentalOblitas,
  dosBalconesOblitas,
  copiasOblitas,
  tapiaOblitasSeis,
  solOblitas,
  magnateNorte,
  organicaNorte,
  farmaciaBelzu,
}
