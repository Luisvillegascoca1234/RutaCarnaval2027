import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, blanco, gris, pino, lados, puertaVieja, revestir, kiosco } from './octubreNortePiezas'

const verde = 0x296338,
  mostaza = 0xd59639
const { sin, cos, PI } = Math

// Letras de palo seco del rótulo pintado. Las coordenadas de cada trazo
// se apoyan en la tangente del arco elíptico del colegio agronómico.
const trazos = {
  A: ['002440', '1232'],
  C: ['441403011040'],
  E: ['44040040', '0232'],
  G: ['441403011030413222'],
  I: ['2024'],
  L: ['040040'],
  M: ['0004224440'],
  N: ['00044044'],
  O: ['143443413010010314'],
  P: ['00043443423202'],
  R: ['00043443423202', '2240'],
  T: ['0444', '2420'],
  U: ['040110304144'],
  X: ['0044', '0440'],
}

function curva(g, x, y, b) {
  const texto = 'CENTRO EXPERIMENTAL AGROPECUARIO'
  const ancho = b * 0.466
  for (let j = 0; j < texto.length; j++) {
    const c = texto[j]
    if (c === ' ') continue
    const a = 2.517 * (j / (texto.length - 1) - 0.5)
    const t = Math.atan2(ancho * 0.732 * sin(a), ancho * cos(a))
    const punto = (s, h) => {
      const dx = (s - 2) * 0.024,
        dy = (h - 2) * 0.043
      return [
        x + ancho * sin(a) + dx * cos(t) + dy * sin(t),
        y + ancho * 0.732 * cos(a) - dx * sin(t) + dy * cos(t),
      ]
    }
    for (const serie of trazos[c])
      for (let i = 2; i < serie.length; i += 2)
        g.line(
          ...punto(serie[i - 2], serie[i - 1]),
          ...punto(serie[i], serie[i + 1]),
          0.112,
          0.031,
          0x33312b,
        )
  }
}

function sellos(g, x, y, b) {
  const { label, ring, line, quad, panel } = g
  const q = x + b * 1.109
  curva(g, x, y - 0.788, b)
  for (const [d, c] of [
    [0.124, mostaza],
    [0.137, verde],
  ]) {
    label(
      'CONDORIRI',
      x - (d - 0.132) * 3.2,
      y - 0.769 + (d - 0.129) * 2.76,
      d,
      b * 0.894,
      0.451,
      c,
    )
  }
  label('UTO', x - 0.41 * b, y + 0.999, 0.107, 0.57, 0.24, verde)
  label('FCAP', x + 0.396 * b, y + 0.996, 0.108, 0.641, 0.241, verde)
  ring(x, y + 0.237, 0.109, 0.381, 0.373, 0.089, verde, 24)
  ring(x, y + 0.237, 0.112, 0.321, 0.317, 0.023, mostaza, 20)
  for (let j = 0; j < 16; j++) {
    const a = (j * PI) / 8
    if (j % 2 === 0)
      line(
        x + cos(a) * 0.427,
        y + 0.237 + sin(a) * 0.433,
        x + cos(a) * 0.503,
        y + 0.237 + sin(a) * 0.491,
        0.118,
        0.057,
        verde,
      )
    line(
      x,
      y + 0.2,
      x + cos(a) * 0.312,
      y + 0.237 + sin(a) * 0.312,
      0.129,
      0.021,
      j < 8 ? mostaza : verde,
    )
  }
  for (let j = 0; j < 3; j++) {
    const a = x + (j - 1) * 0.092
    line(a, y + 0.167, a + 0.082 * (j - 1), y + 0.441, 0.136, 0.018, mostaza)
  }
  for (const r of [0.753, 0.902]) ring(q, y + 0.473, 0.121, r, r, 0.034, 0x943c36, 36)
  for (let i = 0; i < 24; i++) {
    const a = (i * PI) / 12
    line(
      q + 0.769 * cos(a),
      y + 0.473 + 0.769 * sin(a),
      q + 0.856 * cos(a + 0.142),
      y + 0.473 + 0.856 * sin(a + 0.142),
      0.139,
      0.041,
      0x98463f,
    )
  }
  panel(q, y + 0.498, 0.155, 0.963, 0.91, 0x415779)
  for (const s of lados)
    for (const t of lados) {
      const a = q + s * 0.245,
        h = y + 0.489 + t * 0.219
      panel(a, h, 0.169, 0.428, 0.401, t === 1 ? 0x638b9d : 0xe0be77)
      quad(
        [a - 0.192, h - 0.096, 0.185],
        [a - 0.026, h + 0.082, 0.185],
        [a + 0.194, h - 0.106, 0.185],
        [a + 0.036, h - 0.164, 0.185],
        s === 1 ? verde : 0x785648,
      )
    }
  label('TÉCNICA', q, y + 1.064, 0.181, 0.769, 0.137, 0x2c4764)
  label('BOLIVIA', q, y - 0.081, 0.175, 0.808, 0.123, 0x3e5173)
  label('FACULTAD DE CIENCIAS AGRÍCOLAS', q, y - 0.54, 0.132, b * 0.753, 0.158, verde)
  label('Y PECUARIAS', q, y - 0.833, 0.125, b * 0.612, 0.173, verde)
  label('DIRECCIÓN DE POSTGRADO', q, y - 1.139, 0.137, b * 0.741, 0.161, verde)
}

function condoriri(g, detalle) {
  const { W, H, box, band, panel, line } = g
  const a = W * 0.323,
    b = W * 0.37,
    y = H - 1.522
  if (!detalle) {
    revestir(g, 0.781, 0x9a7865, 'piedra')
    panel(W / 2, H - 1.623, 0.016, W, 3.047, 0xcfae7c, 'cemento')
    panel(a, y, 0.071, b, 2.811, 0xf2e6c8, 'estuco')
    panel(a + b * 1.109, y, 0.072, b * 0.856, 2.826, blanco, 'estuco')
    band(H - 0.061, 0.114, 0.147, 0xe0ceac)
    band(H - 3.043, 0.128, 0.127, blanco)
    panel(W * 0.385, 1.914, 0.047, W * 0.159, 2.839, 0xd3d4cb, 'cortinaMetal')
    box(W * 0.385, 0.298, 0.111, W * 0.169, 0.386, 0.292, 0x958571)
    panel(W * 0.629, 1.826, 0.046, 1.138, 2.971, 0x524a43, 'cristal')
    box(W * 0.629, 0.231, 0.149, 1.213, 0.302, 0.389, gris)
    for (const x of [0.786, 0.925]) {
      panel(x * W, 2.756, 0.061, W * 0.122, 0.733, 0xb0947d, 'cristal')
      box(x * W, 2.335, 0.086, W * 0.131, 0.098, 0.164, 0x968573)
    }
  } else {
    sellos(g, a, y, b)
    for (const x of [0.786, 0.925]) rejas(g, x * W, 2.756, 0.167, W * 0.122, 0.697, 0x594d42)
    for (const i of [0, 1, 2]) {
      const color = [0xab463e, 0xb95a43, 0x54483b][i]
      for (let j = 0; j < 8; j++) {
        const x = W * [0.181, 0.517, 0.791][i] + 0.124 * j
        line(
          x,
          1.467 + 0.231 * sin(j * 2),
          x + 0.28,
          1.336 + 0.167 * cos(3 * j),
          0.105,
          0.033,
          color,
        )
      }
    }
    g.ring(W * 0.933, 1.472, 0.105, 0.342, 0.238, 0.048, 0x815b4c, 18)
  }
  puertaVieja(g, detalle, W * 0.089, 1.38, 3.035, 0x70452e, 0.073, 2)
}

function vivaAromaNorte(g, detalle) {
  const { W, H, p, box, band, label, line, panel } = g
  const frente = p.calle === '6 DE OCTUBRE' && !p.ochava
  if (!detalle) {
    revestir(g, 0.764, 0xbfb49d)
    band(H - 0.693, 0.106, 0.18, cal)
    panel(W / 2, H - 0.267, 0.055, W, 0.452, 0xbfc5a2)
    for (let i = 0; i < 12; i++) {
      const a = (W * i) / 12,
        b = (W * (i + 1)) / 12,
        h = (j) => H - 1.28 + 0.231 * sin(0.58 * j)
      g.quad(
        [a, h(i), 0.049],
        [b, h(i + 1), 0.049],
        [b, H - 0.088, 0.049],
        [a, H - 0.088, 0.049],
        0xd1c9ad,
      )
    }
  }
  if (p.ochava) {
    puertaVieja(g, detalle, W * 0.464, 1.531, 2.784, pino, 0.051, 3)
    if (!detalle) {
      box(W * 0.464, 3.239, 0.082, 1.969, 0.097, 0.192, 0x809f4f)
      for (let i = 0; i < 2; i++)
        box(W * 0.464, 0.15 + i * 0.139, 0.209 - i * 0.158, 1.697, 0.148, 0.248, 0xa66941)
    } else {
      panel(W * 0.495, 4.503, 0.076, 0.705, 0.394, cal, 'afiches')
      g.lamp(W - 0.394, 3.483, 0.3)
    }
  } else {
    const n = frente ? 1 : Math.max(2, Math.round(W / 3.48))
    for (let i = 0; i < n; i++) {
      const a = frente ? W * 0.746 : (W * (i + 0.5)) / n
      if (!frente && i === 0) puertaVieja(g, detalle, a, 1.386, 2.868, 0x6a4935, 0.043)
      else {
        ventana(g, detalle, a, 1.939, 1.216, 1.786, 0x794c3e, 'cortina', 0.061)
        if (detalle) rejas(g, a, 1.939, 0.156, 1.214, 1.793, 0x3e593b)
      }
    }
    if (detalle && frente) {
      label('viva', W * 0.654, 3.411, 0.161, W * 0.613, 0.457, 0x726d61)
      label('viva', W * 0.641, 3.464, 0.177, W * 0.613, 0.454, cal)
      line(0.433, 2.931, 0.85, 2.929, 0.119, 0.128, mostaza)
    }
    if (frente) kiosco(g, detalle, W * 0.262, 0.419, 0x914535, 0x9b4943)
  }
}
export const condoririNorte = { condoriri, vivaAromaNorte }
