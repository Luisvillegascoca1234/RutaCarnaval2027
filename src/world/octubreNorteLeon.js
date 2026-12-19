import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  oscuro,
  vino,
  pino,
  hierro,
  piedra,
  rojo,
  lados,
  revestir,
  puertaVieja,
  rombo,
  vidrieraGemela,
  arcoRejado,
  cajero,
} from './octubreNortePiezas'

// La casa blanca de la esquina sur de Rodríguez tiene las persianas
// bajas y barrotes blancos que contrastan con los marcos verdes.
function blancaRodriguez(g, detalle) {
  const { W, H, p, panel, box, band, frame, label } = g
  const esqu = p.ochava,
    verde = 0x32716a
  const n = esqu ? 1 : p.calle === '6 DE OCTUBRE' ? 2 : 3
  if (!detalle) {
    revestir(g, 0.853, 0xc1bcb0)
    if (!esqu) band(0.898, 0.091, 0.089, gris)
    band(H - 0.082, 0.172, 0.142, 0xccc5bb)
  }
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.5)) / n
    const puerta = esqu || (n === 3 && i === 1)
    const b = Math.min(1.681, (W / n) * 0.62),
      y = puerta ? 1.424 : 1.829,
      h = puerta ? 2.536 : 1.372
    ventana(g, detalle, x, 5.236, b, 1.49, verde, 'cortina', 0.022, 2)
    if (!detalle) panel(x, y, 0.058, b, h, 0xe6e3e3, puerta && !esqu ? 'cochera' : 'cortinaMetal')
    else {
      frame(x, y, 0.133, b, h, verde, 0.059, 0.125)
      rejas(g, x, 5.216, 0.163, b, 1.536, blanco)
      if (!puerta) box(x, y - h / 2 - 0.075, 0.119, b + 0.177, 0.136, 0.266, piedra)
    }
  }
  if (detalle && esqu) {
    box(W / 2, 3.756, 0.162, W - 0.187, 0.588, 0.157, 0xf1eadb)
    label('6 DE OCTUBRE', W / 2, 3.793, 0.253, W - 0.632, 0.23, 0xb7a481)
    panel(W * 0.077, 3.747, 0.266, 0.102, 0.52, 0xb07f67)
  }
}

function casaJuguetes(g, detalle) {
  const { W, H, panel, box, band, label } = g
  const pintura = 0xad5f47
  if (!detalle) {
    band(0.431, 0.621, 0.05, pintura)
    band(H - 0.143, 0.197, 0.257, pintura)
    for (let y = 1.24; y < 3.619; y += 0.61) panel(W / 2, y, 0.018, W, 0.031, cal)
  }
  for (let i = 0; i < 4; i++) {
    const x = (W * (i + 0.5)) / 4,
      b = i === 0 ? 2.526 : 1.53
    if (!detalle) {
      panel(x, 4.765, 0.019, i === 0 ? 0.685 : 1.028, 2.061, cal)
      box(x, 4.816, 0.102, b - 0.257, 0.174, 0.251, pintura)
      for (const s of lados) panel(x + s * b * 0.573, 1.939, 0.025, 0.091, 3.542, cal)
    }
    if (i === 0 || i === 2) puertaVieja(g, detalle, x, b, 3.325, 0x9e4f40)
    else {
      if (!detalle) panel(x, 1.822, 0.062, b + 0.303, 3.316, 0xd3c6ae, 'abarrotes')
      if (detalle) {
        g.frame(x, 1.805, 0.14, b + 0.267, 3.258, vino, 0.088, 0.112)
        panel(x, 3.277, 0.149, b + 0.182, 0.273, 0x494038)
        for (const s of lados) panel(x + s * 0.817, 1.667, 0.146, 0.209, 2.852, 0xf9e9df, 'afiches')
        if (i === 1) {
          g.ring(x + 0.944, 2.546, 0.19, 0.334, 0.334, 0.315, 0x22549a)
          label('tigo', x + 0.944, 2.56, 0.209, 0.424, 0.172, cal)
        }
      }
    }
  }
}

// Antiguo edificio de Illimani. La caja de escalera central y sus
// ventanas laterales alternan franjas verdes y antepechos de mosaico.
function illimaniNorte(g, detalle) {
  const { W, H, panel, box, band, label, frame } = g
  const verde = 0x90aa80,
    azul = 0x327ca4,
    osc = 0x4f534b
  const x = W / 2,
    h = (H - 3.561) / 4
  const z = W * 0.15
  if (!detalle) {
    box(x, (H + 3.569) / 2, 0.129, W, H - 3.56, 0.262, blanco)
    band(H - 0.108, 0.224, 0.574, cal)
    band(3.599, 0.532, 0.546, verde)
    panel(x, (H + 3.33) / 2, 0.297, z * 2, H - 3.689, 0x344858)
  }
  for (let j = 0; j < 4; j++) {
    const y = 3.57 + h * j
    if (!detalle) {
      for (let i = -1; i <= 1; i++) {
        panel(
          x + i * z * 0.655,
          y + h * 0.46,
          0.322,
          z * 0.647,
          h - 0.073,
          0x807777,
          i === 0 ? 'oficina' : 'espejo',
        )
      }
    } else {
      for (let i = -1; i <= 1; i++)
        panel(x + i * z * 0.655, y + h * 0.67, 0.343, z * 0.658, 0.045, 0x272c32)
    }
    for (const s of lados) {
      const a = x + s * W * 0.323
      const b = W * 0.308
      if (!detalle) {
        box(a, y + 0.254, 0.303, b + 0.101, 0.444, 0.126, verde)
        for (const k of lados)
          panel(a + k * b * 0.25, y + 0.644, 0.31, b * 0.5, 0.365, 0xd4c3ac, 'piedra')
      }
      ventana(
        g,
        detalle,
        a,
        y + h * 0.548,
        b,
        h * 0.523,
        osc,
        j % 3 ? 'oficina' : 'cortina',
        0.32,
        4,
      )
      if (detalle) {
        panel(a, y + h * 0.794, 0.414, b, 0.39, 0xb4c4c8, 'espejo')
        for (const s of lados)
          panel(a + s * b * 0.462, y + h * 0.548, 0.409, 0.211, h * 0.531, 0x8297ae, 'espejo')
      }
    }
  }
  if (!detalle) {
    revestir(g, 3.38, 0xe1d8c9, 'azulejos')
    panel(W * 0.149, 1.539, 0.051, W * 0.216, 2.837, 0x6c6556, 'malla')
    panel(x, 1.729, 0.044, W * 0.328, 3.257, 0x3e3536, 'abarrotes')
    panel(W * 0.786, 1.462, 0.04, W * 0.123, 2.685, 0xbfc0b3, 'azulejos')
    panel(W * 0.94, 1.722, 0.049, W * 0.114, 3.208, 0xd76853, 'porton')
    box(W * 0.149, 3.675, 0.517, W * 0.239, 1.241, 0.274, 0xe4dfd1)
    box(x, 4.017, 0.465, W * 0.295, 0.887, 0.241, 0x92272a)
    box(x, 3.121, 0.224, W * 0.356, 0.576, 0.237, azul)
    box(W * 0.788, 3.034, 0.121, W * 0.183, 0.635, 0.18, 0x287e52)
    return
  }
  g.grille(W * 0.149, 1.522, 0.138, W * 0.212, 2.794, 0.342, 0xe0cd92)
  g.ring(W * 0.149, 3.712, 0.661, W * 0.084, 0.345, 0.051, azul)
  label('ILLIMANI', W * 0.149, 3.729, 0.672, W * 0.173, 0.231, 0xbb443a)
  label('CENTRO DE ENTREGA', W * 0.149, 3.169, 0.669, W * 0.218, 0.114, azul)
  label('CONFORT', x, 4.058, 0.608, W * 0.231, 0.288, cal)
  frame(x, 1.441, 0.117, W * 0.325, 2.585, osc, 0.074, 0.102)
  panel(W * 0.419, 1.712, 0.112, 0.586, 2.071, 0x599f76, 'afiches')
  cajero(g, W * 0.786, 1.074, W * 0.11, 0.218, 0x228452)
  label('Mercantil Santa Cruz', W * 0.788, 3.041, 0.234, W * 0.17, 0.13, blanco)
  banderola(g, W * 0.85, 4.621, 'Mercantil Santa Cruz', 'verde', false, 2.79)
  label('624', W * 0.712, 2.348, 0.067, 0.46, 0.19, 0x99743a)
}

// Juguetes de monedas en la entrada. Las llantas se ven desde las dos
// aproximaciones y conservan el paso libre a lo largo de los alcorques.
export function autito(g, x, d, color) {
  const { box, panel, ring, quad } = g
  box(x, 0.244, d, 1.343, 0.164, 0.513, gris)
  box(x, 0.465, d, 1.437, 0.291, 0.619, color)
  box(x + 0.481, 0.643, d, 0.522, 0.173, 0.593, color)
  box(x - 0.478, 0.677, d, 0.364, 0.286, 0.616, color)
  box(x - 0.272, 0.734, d, 0.184, 0.263, 0.446, 0x526138, -0.28)
  box(x, 0.587, d, 0.465, 0.085, 0.419, oscuro)
  for (const s of lados) {
    const a = x + s * 0.491
    ring(a, 0.468, d + 0.338, 0.001, 0.001, 0.217, hierro)
    ring(a, 0.468, d + 0.352, 0.05, 0.05, 0.066, 0xb4b9b9)
    for (let i = 0; i < 6; i++) {
      const f = (2 * Math.PI * i) / 6
      g.line(a, 0.468, a + Math.cos(f) * 0.147, 0.468 + Math.sin(f) * 0.147, d + 0.361, 0.02, gris)
    }
    box(x + 0.732, 0.609, d + s * 0.2, 0.046, 0.082, 0.103, cal)
  }
  panel(x, 0.545, d + 0.317, 0.215, 0.12, 0xb74538)
  quad(
    [x + 0.071, 0.594, d - 0.051],
    [x + 0.148, 0.594, d - 0.051],
    [x + 0.286, 0.861, d - 0.051],
    [x + 0.218, 0.858, d - 0.051],
    oscuro,
  )
  g.ring(x + 0.232, 0.884, d, 0.117, 0.068, 0.021, oscuro)
}

function juegosNorte(g, detalle) {
  const { W, H, panel, box, band, label } = g
  if (!detalle) {
    band(0.356, 0.504, 0.132, 0x729887)
    panel(W * 0.5, 5.463, 0.017, W, 3.92, blanco, 'estuco')
    band(H - 0.187, 0.323, 0.392, blanco)
    box(W * 0.486, 5.423, 0.389, W * 0.464, 2.131, 0.794, 0xe8e2cc)
    box(W * 0.486, 4.341, 0.377, W * 0.475, 0.212, 0.876, cal)
  }
  for (const [x, b, sal] of [
    [0.105, 0.155, 0],
    [0.379, 0.156, 0.793],
    [0.562, 0.181, 0.793],
    [0.815, 0.19, 0],
  ]) {
    ventana(g, detalle, W * x, 5.381, b * W, 1.442, 0x705439, 'visillo', 0.038 + sal, 4)
  }
  puertaVieja(g, detalle, W * 0.106, 2.801, 2.943, vino)
  puertaVieja(g, detalle, W * 0.258, 1.301, 2.631, vino)
  for (const a of [0.365, 0.558]) {
    const x = W * a
    ventana(g, detalle, x, 1.9, 1.36, 1.773, gris, 'cristal')
    if (detalle) {
      rejas(g, x, 1.911, 0.159, 1.389, 1.833, cal)
      for (const t of lados)
        for (let j = 0; j < 2; j++)
          g.line(x + 0.7 * t, 1.524 + j * 0.562, x, 2.115 + j * 0.562, 0.161, 0.047, cal)
    }
  }
  const x = W * 0.874
  if (!detalle) {
    panel(x, 1.577, 0.03, W * 0.23, 2.968, 0x2a2a2a)
    panel(x, 1.396, 0.034, W * 0.171, 2.537, 0x79736a, 'abarrotes')
  } else {
    autito(g, W * 0.69, 0.593, 0xf1ca31)
    autito(g, W * 0.927, 0.579, 0xea4f37)
    const letras = 'CINE'
    for (let i = 0; i < letras.length; i++)
      label(
        letras[i],
        x - 1.449,
        1.357 - 0.241 * i,
        0.077,
        0.19,
        0.203,
        [rojo, cal, 0x40a4bc, 0xe6c13a][i],
      )
  }
}

// Construcción que se ve en julio de 2015. Las losas cambian de vuelo a
// ambos lados del pilar asimétrico. Las medianeras cierran el fondo sin
// obturar la luz del entramado desde la calle.
function obraOctubreNorte(g, detalle) {
  const { W, H, panel, box, r } = g
  const cemento = 0xb8afa1,
    viga = 0xad9d89,
    ladrillo = 0xb16040,
    profundidad = 13.02
  const x = W * 0.372
  if (!detalle) {
    box(W / 2, H / 2, -profundidad, W, H, 0.266, ladrillo)
    panel(W / 2, H / 2, -profundidad + 0.157, W, H, 0x645248)
    for (const lado of lados) {
      const a = lado < 0 ? 0.123 : W - 0.123
      box(a, H / 2, -profundidad / 2 - 0.031, 0.232, H, profundidad, ladrillo)
      const tabique = g.plano(a, 0, a, -profundidad)
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 6; j++) {
          const p = (profundidad * (i + 0.5)) / 5,
            y = (H * (j + 0.5)) / 6
          tabique.panel(p, y, 0.133, profundidad / 5, H / 6, 0xe0b595, 'ladrillo')
          tabique.panel(p, y, -0.133, profundidad / 5, H / 6, 0x865b45, 'ladrillo')
        }
        tabique.box((profundidad * i) / 5, H / 2, 0, 0.22, H, 0.286, cemento)
      }
    }
    for (const a of [0.181, x, W - 0.181]) {
      box(a, H / 2, 0.017, 0.365, H, 0.419, cemento)
      for (const d of [-5.97, -10.317]) box(a, H / 2, d, 0.376, H, 0.392, viga)
    }
    for (let j = 0; j < 6; j++) {
      const y = H - (5 - j) * 3.171
      box(W / 2, y, -profundidad / 2, W + 0.09, 0.308, profundidad + 0.389, cemento)
      box(x / 2, y - 0.036, 0.147, x, 0.442, 0.317, cemento)
      if (j >= 2) box((W + x) / 2, y - 0.052, 0.606, W - x, 0.506, 1.276, cemento)
      box(x, y - 0.276, -profundidad / 2, 0.376, 0.332, profundidad, gris)
      if (j < 2) continue
      for (let i = 0; i < 8; i++)
        box(
          ((i + 0.5) * W) / 8,
          y - 0.177,
          -profundidad * 0.23,
          0.049,
          0.053,
          profundidad * 0.45,
          gris,
        )
    }
  }
  for (let i = 0; i < 12; i++) {
    if (i > 3 && i < 9) continue
    const a = ((i + 0.5) * W) / 12,
      b = W / 12 + 0.018
    const h = 2.725 + r() * 0.692,
      d = 0.309 + (i % 3) * 0.018
    if (!detalle) panel(a, 0.115 + h / 2, d, b, h, i % 3 === 0 ? 0x9e735d : 0x9ca3a0, 'metal')
    else {
      for (let j = 0; j < 2; j++)
        panel(
          a + 0.102 * r(),
          1.198 + j * 0.683 + 0.24 * (r() - 0.5),
          d + 0.049,
          b * (0.478 + r() * 0.353),
          0.46 + 0.219 * r(),
          0xc8b899,
          'afiches',
        )
      panel(a, h + 0.111, d + 0.013, b, 0.053, 0x705043)
    }
  }
  if (!detalle) return
  for (let i = 0; i < 18; i++) {
    const a = (W * (i + 0.5)) / 18
    const d = a < x ? 0.29 : 1.219
    box(a, H - 1.55, d, 0.063, 3.104, 0.069, i % 3 ? cal : 0x966646)
    box(a, H - 0.367, d, 0.098, 0.123, 0.357, 0x937156)
    box(a, H + 0.365, d - 0.077, 0.029, 0.753, 0.029, hierro)
  }
  for (const a of [0, 1, 2]) {
    const radio = 0.513 + a * 0.161
    for (let j = 0; j < 9; j++) {
      const vert = (i) => [
        a === 0
          ? W * 0.438 + Math.cos(i * 0.69813) * radio
          : W * 0.703 + Math.cos(i * 0.69813) * radio,
        0.141,
        0.972 + Math.sin(i * 0.69813) * radio,
      ]
      const p = a === 0 ? [W * 0.372, 1.01, 0.774] : [W * 0.738, 1.268, 0.737]
      g.quad(vert(j), vert(j + 1), p, p, [0x997b61, 0x8a867f, 0x81736a][a])
    }
  }
  mezcladora(g, W * 0.577, 0.81)
}

function mezcladora(g, x, d) {
  const { box, quad, ring } = g,
    amarillo = 0xc99749
  box(x, 0.416, d, 1.317, 0.107, 0.79, gris)
  for (const s of lados) {
    box(x + s * 0.447, 0.537, d, 0.055, 0.674, 0.143, amarillo)
    ring(x + s * 0.411, 0.328, d + 0.416, 0.063, 0.063, 0.159, hierro)
  }
  box(x + 0.688, 0.729, d, 0.354, 0.697, 0.673, amarillo)
  // El eje del tambor apunta hacia arriba y hacia la calle.
  const p = (i, a, r) => {
    const f = (Math.PI * i) / 8,
      b = Math.sin(f) * r
    return [x + Math.cos(f) * r, 1.013 + a * 0.537 + b * 0.843, d + a * 0.843 - b * 0.537]
  }
  const perfil = [
    [-0.554, 0.208],
    [-0.389, 0.416],
    [0.139, 0.456],
    [0.497, 0.32],
    [0.545, 0.32],
    [0.534, 0.282],
    [-0.233, 0.276],
  ]
  for (let i = 0; i < 16; i++) {
    for (let j = 1; j < perfil.length; j++) {
      const a = perfil[j - 1],
        b = perfil[j]
      quad(
        p(i, ...a),
        p(i + 1, ...a),
        p(i + 1, ...b),
        p(i, ...b),
        j === 6 ? 0x615349 : j === 3 ? amarillo : j === 5 ? gris : 0xd3b376,
      )
    }
    quad(p(i, -0.224, 0.278), p(i + 1, -0.224, 0.278), p(i, -0.224, 0), p(i, -0.224, 0), oscuro)
  }
}

function farmaciaFrontones(g, detalle) {
  const { W, H, panel, box, quad, line, label, band } = g
  const madera = 0x7a4b32,
    rojo = 0xb06552,
    hueso = 0xe7dfd0
  if (!detalle) {
    revestir(g, 1.514, 0xddd0b7, 'baldosa')
    band(H - 0.152, 0.252, 0.543, 0xc2a181)
    band(H - 0.029, 0.132, 0.619, rojo)
    band(3.901, 0.482, 0.173, 0xcbbead)
    box(W * 0.678, 4.997, 0.212, W * 0.632, 0.138, 0.472, blanco)
    for (const lado of lados)
      panel(W * 0.736 + lado * W * 0.231, 5.269, 0.017, 0.071, H - 0.07, gris)
  }
  for (const f of [0.454, 0.857]) {
    const x = W * f,
      b = W * 0.227,
      esp = 3.936
    const y = H + 0.082,
      h = 2.252
    if (!detalle) {
      quad(
        [x - b * 0.5, y - 0.122, 0.309],
        [x + b * 0.5, y - 0.122, 0.309],
        [x, y + h, 0.309],
        [x, y + h, 0.309],
        hueso,
      )
      quad(
        [x - b * 0.406, y, 0.327],
        [x + b * 0.406, y, 0.327],
        [x, y + h * 0.799, 0.327],
        [x, y + h * 0.799, 0.327],
        0x4a392f,
      )
      box(x, y - 0.086, 0.158, b + 0.156, 0.148, 0.546, madera)
      for (const s of lados) {
        const borde = x + s * b * 0.568
        const a = x + s * b * 0.498,
          d = 0.763
        quad(
          [x, y + h, d],
          [borde, y - 0.306, d],
          [borde, y - 0.306, -esp],
          [x, y + h, -esp],
          0xb8b2a7,
        )
        line(borde, y - 0.306, x, y + h, d + 0.016, 0.142, cal)
        line(a, y, x, y + h * 0.945, 0.344, 0.16, madera)
        box(x + s * b * 0.55, H / 2, 0.159, 0.084, H - 0.199, 0.092, 0xb25f46)
      }
    } else {
      panel(x, y + h * 0.409, 0.361, 0.117, h * 0.828, pino)
      panel(x, y + h * 0.339, 0.369, b * 0.492, 0.078, pino)
      for (const s of lados) panel(x + s * b * 0.219, y + h * 0.181, 0.373, 0.08, h * 0.394, pino)
    }
  }
  for (const f of [0.169, 0.454, 0.857]) {
    for (const y of [5.608, 8.826]) vidrieraGemela(g, detalle, W * f, y, W * 0.155, 1.557, madera)
  }
  for (const y of [5.821, 8.807])
    ventana(g, detalle, W * 0.674, y, W * 0.053, 2.152, 0xb3ada2, 'visillo')
  for (const f of [0.374, 0.727]) arcoRejado(g, detalle, W * f, 1.272, 1.893, 1.863, 0x512f29)
  if (!detalle) {
    for (const [f, w] of [
      [0.148, 0.247],
      [0.907, 0.114],
    ]) {
      const x = f * W,
        b = w * W
      panel(x, 1.607, 0.073, b, 2.955, 0xb55245, 'cochera')
      for (let i = 1; i < 23; i++) {
        const y = 0.119 + i * 0.147
        for (const s of lados) {
          const l = Math.min(0.93, y - 0.119)
          if (y < 3.016) line(x + s * b * 0.452, y - l, x, y, 0.093, 0.019, 0x9c4738)
        }
      }
    }
    panel(W * 0.526, 1.607, 0.062, W * 0.108, 2.954, 0xbbb6ac, 'botica')
    box(W * 0.321, 3.735, 0.24, W * 0.569, 1.032, 0.307, 0x404e7f)
    box(W * 0.32, 3.289, 0.417, W * 0.571, 0.116, 0.059, 0x2c796c)
    return
  }
  g.frame(W * 0.526, 1.607, 0.119, W * 0.108, 2.973, vino, 0.061)
  label('FARMACIA', W * 0.321, 3.852, 0.421, W * 0.534, 0.655, 0xf5e5b2)
  label('CUIDANDO SU SALUD Y ECONOMÍA', W * 0.425, 3.396, 0.447, W * 0.332, 0.097, cal)
  banderola(g, W * 0.588, 4.141, 'FARMACIA', 'marino', false, 1.902)
}

function listonesVerdes(g, detalle) {
  const { W, H, panel, box, band, label, frame } = g
  const hojas = 0x81c4b4
  if (!detalle) {
    revestir(g, 3.553, 0x3d5863, 'azulejos')
    box(W * 0.5, 5.219, 0.061, W - 0.11, 2.946, 0.326, 0x463d38)
    band(3.446, 0.213, 0.429, cal)
    band(6.756, 0.304, 1.217, cal)
    box(W * 0.504, 11.031, 0.46, W * 0.98, 8.55, 0.936, blanco)
    for (let i = 0; i < 3; i++) {
      const y = 8.419 + 2.843 * i
      panel(W * 0.871, y, 0.966, W * 0.22, 1.966, 0x544737, 'cristal')
      box(W * 0.819, y - 0.768, 1.172, W * 0.23, 0.361, 0.519, blanco)
      for (const f of [0.795, 0.912]) box(W * f, y - 0.501, 1.387, W * 0.097, 0.216, 0.386, blanco)
    }
    for (let i = -1; i <= 1; i++)
      box(W * 0.527 + i * 0.412, 11.043, 1.169, 0.188, 8.709, 0.671, hojas)
    box(W * 0.527, H + 0.167, 1.127, 1.324, 1.598, 0.614, hojas)
    panel(W * 0.527, H + 0.167, 1.441, 1.094, 1.342, blanco)
    band(H - 0.108, 0.207, 1.181, cal)
  } else {
    label('LG', W * 0.527, H + 0.211, 1.475, 0.898, 0.531, 0x476a61)
    for (let i = 0; i < 16; i++) panel(((i + 0.5) * W) / 16, H - 0.399, 1.013, 0.055, 0.623, gris)
    for (let j = 0; j < 3; j++)
      for (let i = -1; i <= 1; i++)
        box(W * 0.527 + i * 0.412, 7.036 + 2.821 * j, 1.391, 0.211, 0.108, 0.272, cal)
  }
  puertaVieja(g, detalle, W * 0.286, W * 0.338, 2.991, pino)
  puertaVieja(g, detalle, W * 0.92, W * 0.125, 2.949, pino)
  ventana(g, detalle, W * 0.581, 1.872, W * 0.187, 1.787, gris, 'cristal')
  if (detalle) g.grille(W * 0.581, 1.872, 0.186, W * 0.187, 1.856, 0.291, gris)
  ventana(g, detalle, W * 0.5, 5.221, W * 0.916, 2.097, 0x684c39, 'oficina', 0.265, 7)
  for (let i = 0; i < 3; i++) {
    ventana(
      g,
      detalle,
      W * 0.391,
      8.374 + 2.834 * i,
      W * 0.695,
      1.504,
      0x806961,
      i === 0 ? 'cortina' : 'oficina',
      0.968,
      6,
    )
    if (detalle) frame(W * 0.869, 8.412 + i * 2.842, 0.996, W * 0.222, 1.928, blanco, 0.073, 0.093)
  }
}

function tucan(g, detalle) {
  const { W, H, panel, band, label } = g
  if (!detalle) {
    band(3.466, 0.282, 1.107, cal)
    band(H - 0.041, 0.097, 0.952, 0x9f5f36)
    panel(W * 0.133, 1.589, 0.063, W * 0.159, 2.917, 0xc26759, 'porton')
    panel(W * 0.612, 1.648, 0.033, W * 0.728, 3.012, 0x453332, 'cristal')
    panel(W * 0.319, 0.607, 0.107, W * 0.198, 0.968, cal)
  } else {
    g.grille(W * 0.612, 1.648, 0.182, W * 0.724, 3.019, 0.377, 0xd3a85e)
    banderola(g, W * 0.484, 4.703, 'EL TUCÁN', 'amarillo', false, 2.073)
    label('TUCÁN', W * 0.62, 2.723, 0.195, 1.484, 0.253, 0xf6daa6)
  }
  // Los dos miradores se quiebran en tres paños; el de la izquierda
  // es estrecho y deja visible la puerta lateral rojiza.
  for (const [f, b] of [
    [0.176, 0.336],
    [0.676, 0.628],
  ]) {
    const x = f * W,
      a = (b * W) / 2
    for (const [u, d, v, e, centro] of [
      [-a, 0.057, -a + 0.489, 0.82, false],
      [-a + 0.489, 0.82, a - 0.49, 0.82, true],
      [a - 0.49, 0.82, a, 0.057, false],
    ]) {
      const lienzo = g.plano(x + u, d, x + v, e),
        mid = lienzo.W * 0.5
      if (!detalle) {
        lienzo.panel(mid, (H + 3.62) / 2, 0, lienzo.W, H - 3.62, 0xefd5b3, 'estuco')
        for (const y of [3.945, 6.961, 9.967]) lienzo.band(y - 0.291, 0.111, 0.119, vino)
      }
      for (let j = 0; j < 3; j++) {
        const y = 3.936 + 3.004 * j
        ventana(
          lienzo,
          detalle,
          mid,
          y + 1.548,
          lienzo.W - 0.131,
          2.097,
          0x5a3932,
          'oficina',
          0.042,
          centro ? 3 : 1,
        )
        if (detalle && centro) {
          const n = Math.floor(b * 6) + 1
          for (let i = 0; i < n; i++)
            rombo(lienzo, ((i + 0.5) * lienzo.W) / n, y, 0.332, 0.212, 0.127, 0xae604b)
        }
      }
    }
  }
}

function fubode(g, detalle) {
  const { W, H, box, band, panel, label, line, quad, railing } = g
  const y = H - 0.128,
    a = W * 0.354
  if (!detalle) {
    revestir(g, 1.882, 0xece6de, 'azulejos')
    box(W / 2, 7.155, 0.397, W, 6.885, 0.835, blanco)
    band(3.871, 0.254, 0.934, blanco)
    band(10.489, 0.32, 1.418, blanco)
    for (const b of [0, W]) {
      quad([b, y, 0.181], [a, y, 0.181], [a, y + 0.209, 0.181], [b, y + 0.829, 0.181], blanco)
      quad(
        [a, y + 0.197, 0.69],
        [b, y + 0.821, 0.69],
        [b, y + 0.821, -9.523],
        [a, y + 0.197, -9.523],
        0xbba89a,
      )
      line(a, y + 0.194, b, y + 0.835, 0.696, 0.183, cal)
    }
    const azul = 0x2a3d64
    for (const f of [0.206, 0.594]) {
      const x = f * W,
        w = W * 0.388
      box(x, 4.641, 0.931, w, 1.177, 0.158, azul)
      for (let i = 0; i < 12; i++) {
        const punto = (t) => [x + 0.471 * w * Math.cos(t), 4.186 + 0.984 * Math.sin(t), 1.016]
        quad(
          [x, 4.186, 1.016],
          punto((Math.PI * i) / 12),
          punto((Math.PI * (i + 1)) / 12),
          [x, 4.186, 1.016],
          0xbd4741,
        )
      }
    }
  } else {
    for (const f of [0.206, 0.594]) {
      label('fubode', f * W, 4.724, 1.036, W * 0.174, 0.397, blanco)
      label('IFD', f * W, 4.345, 1.036, 0.52, 0.142, cal)
    }
    railing(W * 0.5, 10.628, 1.358, W - 0.09, 0.779, gris)
  }
  for (let i = 0; i < 3; i++) {
    const x = (W * (i + 0.5)) / 3
    ventana(g, detalle, x, 5.947, W * 0.251, 1.734, 0xd7cdba, 'cristal', 0.849, 5)
    ventana(g, detalle, x, 8.931, W * 0.245, 1.722, 0xd7cdba, 'visillo', 0.849, 5)
    ventana(g, detalle, x, 11.857, W * 0.186, 1.421, cal, 'visillo', 0.04, 3)
    const b = W * (i === 1 ? 0.193 : 0.254)
    if (!detalle) panel(x, 1.842, 0.035, b, 3.369, 0xc1b4a7, i === 1 ? 'malla' : 'cortinaMetal')
    else g.grille(x, 1.842, 0.142, b, 3.371, 0.401, 0x8b795a)
  }
}

// La terraza de la tienda continúa sobre León y rodea la ochava.
export function tiendaLeonNorte(g, detalle) {
  const { W, H, p, box, band, panel, label, railing } = g
  const esquina = p.ochava,
    lateral = p.calle !== '6 DE OCTUBRE'
  if (!detalle) {
    revestir(g, 0.813, 0xb9a88e, 'azulejos')
    panel(W / 2, 2.239, 0.014, W, 2.817, 0xe2b04a, 'estuco')
    for (const y of [3.946, 4.524, 4.958]) band(y, 0.045, 0.103, cal)
    band(3.687, 0.214, 0.388, cal)
    band(7.54, 0.186, 0.439, 0xd49c76)
    band(H - 0.131, 0.212, 0.686, 0xbc674f)
    if (esquina) {
      panel(W / 2, 8.958, 0.016, W, 2.738, 0xb07d48)
      box(W / 2, 3.455, 0.174, W - 0.249, 0.866, 0.206, 0xc02423)
      panel(W / 2, 1.632, 0.048, W * 0.602, 2.871, 0xbb876d, 'porton')
      for (const s of lados)
        panel(W * (0.5 + s * 0.377), 1.772, 0.077, W * 0.185, 2.63, 0xead9cf, 'afiches')
    } else {
      panel(
        W * (lateral ? 0.335 : 0.782),
        1.932,
        0.066,
        W * (lateral ? 0.612 : 0.41),
        2.49,
        0xe6d5be,
        'abarrotes',
      )
      box(
        W * (lateral ? 0.276 : 0.795),
        2.965,
        0.153,
        W * (lateral ? 0.483 : 0.367),
        0.535,
        0.155,
        0x537b48,
      )
    }
  } else {
    railing(W * 0.5, 7.675, 0.343, W - 0.048, 0.822, 0x664333, true)
    label(
      esquina ? 'Colgate' : lateral ? 'ALMACÉN' : 'tigo',
      W * (esquina ? 0.5 : lateral ? 0.276 : 0.795),
      esquina ? 3.469 : 2.984,
      esquina ? 0.289 : 0.248,
      W * (esquina ? 0.731 : 0.32),
      esquina ? 0.29 : 0.178,
      cal,
    )
  }
  const n = lateral ? Math.max(1, Math.floor(W / 4.142)) : 1
  for (let i = 0; i < n; i++) {
    ventana(
      g,
      detalle,
      (W * (i + 0.5)) / n,
      6.123,
      W / n - 0.187,
      1.946,
      0x714630,
      'visillo',
      0.074,
      Math.ceil(W / n / 0.823),
    )
    if (!esquina)
      ventana(
        g,
        detalle,
        (W * (i + 0.5)) / n,
        9.062,
        Math.min(2.267, W / n - 0.384),
        1.92,
        0x875737,
        'visillo',
      )
  }
  if (!esquina) puertaVieja(g, detalle, W * (lateral ? 0.835 : 0.303), 1.429, 3.116, 0x63452e)
}

export const leonOriente = {
  blancaRodriguez,
  casaJuguetes,
  illimaniNorte,
  juegosNorte,
  obraOctubreNorte,
  farmaciaFrontones,
  listonesVerdes,
  tucan,
  fubode,
  tiendaLeonNorte,
}
