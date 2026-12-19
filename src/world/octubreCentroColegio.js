import { ventana } from './carpinteria'
import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { puerta, sillar } from './octubreSurOficios'
import { azul, bronce, negro, rojo, sello } from './octubreCentroPiezas'

const arcilla = 0xaa684e,
  piedra = 0xa38a6a,
  lapiz = 0x435264
const marfil = 0xe4d9be,
  coral = 0xb2393c,
  azulNoche = 0x233f79

// El cerramiento provisional se completa con postes, la hilada de obra
// y el portón plegadizo con rombos de madera en el extremo meridional.
export function cierreTorre(g, detalle) {
  const { W, panel, box, band, line } = g
  if (!detalle) {
    band(2.071, 3.957, 0.032, 0x44372b)
    band(4.072, 0.309, 0.992, cal)
    for (let k = 0; k < 6; k++)
      box((W * (k + 0.5)) / 6, 2.072, 0.232, 0.519, 4.115, 0.773, 0x8d7c69)
    for (let k = 0; k < 9; k++) {
      const alto = 2.837 + 0.558 * Math.sin(1.394 * k)
      panel((W * (k + 0.5)) / 9, alto / 2 + 0.122, 0.404, W / 9, alto, arcilla, 'ladrillo')
    }
    for (let k = 0; k < 17; k++) {
      if (k > 0 && k < 5) continue
      const y = 2.735 + 0.098 * Math.sin(k * 3.213)
      panel((W * (k + 0.5)) / 17, y / 2 + 0.141, 0.661, W / 17, y, 0xa69a89, 'metal')
    }
    box((W * 3) / 17, 1.426, 0.578, (W * 4) / 17, 2.77, 0.134, 0x9f7147)
    return
  }
  const b = W / 17
  for (let i = 0; i < 17; i++) {
    const x = (i + 0.5) * b
    if (i < 1 || i >= 5) {
      if (i % 4 !== 0)
        panel(x, 1.129 + 0.079 * Math.cos(i * 4.539), 0.687, b - 0.023, 1.438, 0xd5cfba, 'afiches')
      if (i % 3 === 0) panel(x - 0.041, 2.249, 0.692, b * 0.58, 0.425, 0xc8d3cd, 'afiches')
    } else {
      for (const s of lados) {
        panel(x + s * b * 0.482, 1.494, 0.698, 0.051, 2.724, negro)
        for (const t of lados)
          line(x, 1.545 + 0.264 * s, x + b * 0.49 * t, 1.545, 0.701, 0.062, negro)
        line(x, 2.785, x + s * b * 0.49, 2.29, 0.702, 0.076, negro)
      }
      if (i % 2 === 1) {
        panel(x, 2.243, 0.691, 0.23, 0.311, cal)
        g.ring(x, 2.243, 0.724, 0.087, 0.087, 0.013, rojo)
        g.label('E', x, 2.243, 0.729, 0.103, 0.13, negro)
        line(x - 0.082, 2.321, x + 0.078, 2.161, 0.735, 0.018, rojo)
      }
    }
  }
}
// Por el sur de la torre también hay un paño curvo de vidrio verdoso.
// Se mantiene el giro acristalado del extremo norte sobre Sucre.
export function columnaTorre(g, detalle, miradorCurvo, j, y, h) {
  const { W, box, panel } = g
  miradorCurvo(g, detalle, 0, W * 0.231, y, h, 0.842, 0x4e8d99, 'espejo', 0.986)
  if (!detalle) {
    box(W * 0.622, y + h / 2, 0.287, W * 0.103, h, 0.769, 0x3d4f60)
    box(W * 0.235, y + h / 2, 0.397, 0.228, h, 0.869, cal)
    box(W * 0.384, y + h / 2, 0.264, W * 0.281, h, 0.606, 0xe6d9bd)
    box(W * 0.552, y + h / 2, 0.39, W * 0.065, h, 0.803, lapiz)
    box(W * 0.593, y + 1.803, 0.818, W * 0.11, 1.982, 0.133, 0x9bb3bb)
    box(W * 0.593, y + 0.673, 0.889, W * 0.126, 0.154, 0.367, 0xe7e1d3)
    panel(W * 0.592, y + 1.796, 0.901, W * 0.108, 1.928, 0x9cbfda, 'espejo')
  } else panel(W * 0.592, y + h * 0.508, 0.941, 0.048, 1.906, hierro)
  const bajo = j === 0
  for (let i = 0; i < 3; i++) {
    const b = W * (i === 0 ? 0.105 : 0.051)
    const x = W * (i === 0 ? 0.312 : 0.341 + i * 0.066)
    vidrios(
      g,
      detalle,
      x,
      y + h * 0.549,
      b,
      bajo && i ? 0.487 : h * 0.624,
      0.61,
      0xa9d3e1,
      false,
      bajo ? 1 : 2,
      lapiz,
    )
  }
}

function visor(g, x, b, c) {
  const { box, quad } = g
  const l = x - b / 2,
    r = x + b / 2
  quad([l, 2.675, 0.911], [r, 2.675, 0.911], [r, 3.025, 0.09], [l, 3.025, 0.09], c)
  box(x, 2.623, 0.901, b, 0.117, 0.048, c)
  for (const s of lados) {
    const lateral = g.plano(x + s * b * 0.496, 0.079, x + s * b * 0.496, 0.917)
    lateral.line(0, 3.017, 0.838, 2.651, 0, 0.046, hierro)
    lateral.line(0, 2.406, 0.838, 2.651, 0, 0.031, hierro)
  }
  for (let j = 0; j <= 5; j++) {
    const a = l + 0.04 + ((b - 0.08) * j) / 5
    quad(
      [a - 0.013, 2.679, 0.918],
      [a + 0.013, 2.679, 0.918],
      [a + 0.013, 3.03, 0.09],
      [a - 0.013, 3.03, 0.09],
      0xe2c6ae,
    )
    box(a, 2.625, 0.927, 0.026, 0.108, 0.015, 0xe2c6ae)
  }
}
function friso(g, detalle, n, base) {
  const { W, H, panel, band } = g
  if (!detalle) {
    band(H - 0.105, 0.142, 0.213, 0xdccdb3)
    band(6.764, 0.134, 0.237, 0xd0c2ac)
    band(6.536, 0.074, 0.153, 0x99846a)
  } else for (let j = 0; j < 10; j++) panel(W / 2, 4.817 + j * 0.177, 0.043, W, 0.019, 0xb1a081)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * W) / n,
      b = (W * 0.611) / n
    vidrios(g, detalle, x, 5.777, b, 1.129, 0.064, 0x7894a3, false, 3, 0xb7ac96)
    if (!detalle) g.box(x, 5.148, 0.076, b + 0.187, 0.087, 0.189, base)
  }
}
function chaguayaSeis(g, detalle) {
  const { W, box, label, panel } = g,
    ac = W * 0.5
  friso(g, detalle, 4, marfil)
  puerta(g, detalle, W * 0.104, W * 0.143, 2.863, 0xe8e5db, cal, 0.081)
  ventana(g, detalle, W * 0.335, 1.811, W * 0.183, 1.643, cal, 'optica', 0.049, 3)
  ventana(g, detalle, W * 0.834, 1.739, W * 0.214, 1.981, 0x802e27, 'botica', 0.079, 3)
  if (!detalle) {
    panel(W * 0.611, 1.531, 0.067, W * 0.146, 2.778, 0x896646, 'botica')
    g.frame(W * 0.611, 1.538, 0.126, W * 0.152, 2.814, coral, 0.077, 0.089)
    for (let k = 0; k < 3; k++)
      box(
        W * 0.611,
        0.173 + 0.094 * k,
        0.341 - 0.079 * k,
        W * 0.16,
        0.109,
        0.683 - 0.152 * k,
        0x949087,
      )
    for (let i = 0; i < 5; i++)
      panel(((i + 0.5) * ac) / 5, 0.491, 0.051, ac / 5 - 0.044, 0.682, 0x763d36)
    for (let i = 0; i < 6; i++) panel(W * 0.701, 0.523 + i * 0.368, 0.153, 0.415, 0.16, coral)
    box(ac * 0.526, 3.853, 0.197, ac * 0.934, 1.598, 0.335, azulNoche)
    box(ac * 1.495, 3.869, 0.166, ac * 0.968, 1.583, 0.254, 0xeee9dc)
    return
  }
  visor(g, W * 0.611, W * 0.157, 0xbb3738)
  visor(g, W * 0.834, W * 0.234, 0xbd3538)
  visor(g, W * 0.335, W * 0.19, azul)
  label('ÓPTICA', ac * 0.45, 4.267, 0.388, ac * 0.531, 0.434, cal)
  for (const [i, s] of ['VIRGEN DE', 'COPACABANA'].entries())
    label(s, ac * 0.453, 3.852 - i * 0.293, 0.387, ac * 0.612, 0.22, 0xec5341)
  const x = ac * 0.857
  g.ring(x, 3.89, 0.394, 0.397, 0.286, 0.059, 0xde532e)
  sello(g, x, 3.891, 0.413, 0.203, 0x3f829a)
  sello(g, x, 3.891, 0.423, 0.093, cal)
  for (const [i, s] of ['FARMACIAS', 'VIRGEN DE CHAGUAYA'].entries())
    label(s, ac * 1.495, 3.973 - i * 0.316, 0.327, i ? ac * 0.906 : ac * 0.547, 0.245, 0xb43433)
  label('Siempre más cerca de Usted', ac * 1.495, 3.327, 0.326, ac * 0.751, 0.141, azulNoche)
  const cx = ac * 1.5
  g.arch(cx, 4.463, 0.334, 0.267, -0.221, 0.031, rojo, rojo, 10, 0.003)
  g.line(cx - 0.094, 4.632, cx + 0.116, 4.398, 0.349, 0.054, azulNoche)
  panel(W * 0.507, 1.59, 0.211, 0.349, 1.724, cal)
  for (const [i, a] of [...'FARMACIA'].entries())
    label(a, W * 0.507, 2.297 - i * 0.201, 0.224, 0.155, 0.139, azulNoche)
}

export function quinuaTown(g, detalle) {
  const { W, H, box, label, panel, arch } = g
  const t = g.plano(0, 0, W * 0.7, 0)
  friso(t, detalle, 2, marfil)
  const x = W * 0.839
  puerta(g, detalle, x, W * 0.143, 2.797, 0xd5d0c6, cal, 0.062)
  puerta(g, detalle, W * 0.507, W * 0.169, 2.612, 0xad7c49, bronce, 0.067)
  ventana(g, detalle, W * 0.18, 1.671, W * 0.193, 1.695, bronce, 'cristal', 0.051, 3)
  if (!detalle) {
    revestir(g, 3.012, 0xd4cdbb, 'baldosa', 0.107, 0.027, 1.307)
    box(x, (H + 2.96) / 2, 0.036, W * 0.247, H - 2.91, 0.162, 0xd5cbbb)
    for (const s of lados)
      arch(x, 5.704, 0.176, 0.457, s * 0.455, 0.073, 0xb9ac94, 0x62554c, 16, 0.033)
    box(x, H + 0.034, 0.151, W * 0.301, 0.108, 0.378, marfil)
    return
  }
  for (let j = 0; j < 31; j++)
    if (Math.abs(3.076 + j * 0.146 - 5.704) > 0.587)
      panel(x, 3.076 + j * 0.146, 0.133, W * 0.241, 0.022, 0x91806b)
  for (const s of lados)
    box(x + s * W * 0.127, (H + 2.957) / 2, 0.112, 0.068, H - 2.975, 0.207, marfil)
  g.ring(x, 5.704, 0.212, 0.462, 0.455, 0.051, 0x84725e, 18)
  panel(x, 5.705, 0.221, 0.036, 0.856, hierro)
  panel(x, 5.705, 0.221, 0.857, 0.036, hierro)
  label('Quinua', W * 0.171, 3.761, 0.117, W * 0.241, 0.336, 0x81352c)
  label('Town', W * 0.247, 3.456, 0.121, W * 0.181, 0.297, 0xb78e46)
  label('Restaurant', W * 0.268, 3.218, 0.125, W * 0.189, 0.109, negro)
  for (const s of lados) g.line(W * 0.2, 3.909, W * 0.2 + s * 0.238, 4.267, 0.175, 0.042, 0xba9148)
  for (let j = 0; j < 4; j++)
    sello(g, W * 0.2 - 0.157 * Math.sin(j * 2), 4.189 + j * 0.089, 0.148, 0.043, 0x844631)
  sello(g, W * 0.414, 3.458, 0.244, 0.287, rojo)
  label('COLA', W * 0.414, 3.458, 0.258, 0.391, 0.105, cal)
  for (const s of lados) box(W * 0.507 + s * W * 0.083, 2.808, 0.393, 0.045, 0.044, 0.789, negro)
}

// El colegio conserva el acceso por la 6. La crujía de dos plantas
// termina antes de las dos portadas, y detrás del muro queda patio.
function alaColegioSeis(g, detalle) {
  const { W, H, box, panel, band, label } = g
  sillar(g, detalle, 0.887, 0x887f6f, 0xb3ab96, 1, 0.73)
  if (!detalle) {
    band(H - 0.214, 0.188, 0.384, marfil)
    band(H - 0.16, 0.126, 0.418, 0xb7573d)
    band(4.513, 0.083, 0.111, cal)
  }
  for (const u of [0.16, 0.473, 0.794]) {
    const x = W * u
    ventana(g, detalle, x, 6.197, W * 0.174, 2.036, 0x603b25, 'visillo', 0.057, 3)
    if (u > 0.7) puerta(g, detalle, x, W * 0.204, 3.527, 0x5c3628, marfil, 0.084)
    else {
      ventana(g, detalle, x, 2.208, W * 0.152, 2.314, 0x68452d, 'cristal', 0.042, 2)
      if (detalle)
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 13; j++)
            g.ring(
              x + (i - 2) * 0.179,
              1.197 + j * 0.162 + (i % 2) * 0.08,
              0.187,
              0.092,
              0.088,
              0.012,
              0x7a6952,
              6,
            )
    }
  }
  if (detalle) {
    box(W * 0.636, 2.352, 0.121, 0.995, 0.354, 0.102, 0x3d362b)
    label('COLEGIO ALEMÁN', W * 0.636, 2.348, 0.184, 0.898, 0.113, 0xcfab64)
    for (const u of [0.197, 0.494, 0.788]) panel(W * u, 5.146, 0.198, W * 0.16, 0.114, cal)
  }
}

export function entradaColegioSeis(g, detalle) {
  const { W, H, arch, panel, box, band, line, label } = g
  sillar(g, detalle, 0.822, 0x938368, 0x564636, 3, 0.469)
  if (!detalle) {
    band(H - 0.094, 0.138, 0.208, 0xcab998)
    for (const u of [0.641, 0.851]) box(W * u, (H + 0.83) / 2, 0.057, 0.281, H - 0.818, 0.139, cal)
  }
  for (const [x, r, base, alto, marco] of [
    [W * 0.072, 0.467, 1.932, 0.494, 0.219],
    [W * 0.276, 1.793, 2.657, 1.398, 0.346],
  ]) {
    if (!detalle) {
      arch(x, base, 0.19, r, alto, marco, piedra, 0x693c28, 16, 0.107)
      panel(x, (base + 0.111) / 2, 0.095, r * 2, base - 0.105, 0x723e2b, 'madera')
      for (const s of lados)
        box(x + s * (r + marco / 2), base / 2, 0.093, marco, base, 0.183, piedra)
      continue
    }
    const pasos = r < 1 ? 5 : 11
    for (let j = 0; j <= pasos; j++) {
      const a = (j * Math.PI) / pasos
      line(
        x + r * Math.cos(a),
        base + alto * Math.sin(a),
        x + (r + marco) * Math.cos(a),
        base + (alto + marco) * Math.sin(a),
        0.202,
        0.025,
        0x45392f,
      )
    }
    for (const s of lados)
      for (let y = base; y > 0.217; y -= 0.419)
        panel(x + s * (r + marco / 2), y, 0.204, marco, 0.023, 0x635542)
    for (let j = 0.162; j < 2 * r; j += 0.162) {
      const dx = j - r,
        h = base + alto * Math.sqrt(1 - (dx / r) ** 2)
      panel(x + dx, h / 2 + 0.078, 0.116, 0.017, h - 0.151, 0x402922)
    }
  }
  if (detalle) {
    panel(W * 0.272, 2.675, 0.157, 0.562, 0.711, cal)
    g.ring(W * 0.272, 2.676, 0.18, 0.216, 0.214, 0.031, rojo, 18)
    label('E', W * 0.272, 2.676, 0.197, 0.19, 0.294, negro)
    line(W * 0.272 - 0.153, 2.836, W * 0.272 + 0.161, 2.512, 0.223, 0.043, rojo)
    panel(W * 0.49, 2.425, 0.063, 0.741, 0.363, 0x4b4035)
    label('PORTERÍA', W * 0.49, 2.429, 0.077, 0.651, 0.137, 0xcdab67)
    g.lamp(W * 0.088, 3.869, 0.192)
    g.lamp(W * 0.484, 3.18, 0.156)
    for (let j = 0; j < 5; j++)
      box(W * 0.276, 0.218 + j * 0.282, 0.135, 0.069, 0.214, 0.103, 0x4c3826)
  }
}

export function mosaicoObispado(g, b) {
  const { panel, grille } = g
  for (let i = 0; i < 6; i++) {
    const x = b * (i + 0.5)
    for (let j = 0; j < 6; j++) {
      const y = 0.285 + j * 0.338
      panel(
        x + 0.229 * Math.cos((i + 1) * (j + 1)) * b,
        y,
        0.174,
        0.093,
        0.263,
        j % 2 ? 0xb08064 : 0x554539,
      )
    }
    grille(x + 0.319, 2.91, 0.191, b - 0.816, 1.585, 0.396, 0x622d23)
  }
}
export const fachadasColegioOctubre = { chaguayaSeis, alaColegioSeis }
