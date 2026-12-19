import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, lados } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import { azul, cobre, cartel, corredor, pendon, rojo, tienda } from './octubreCentroPiezas'

function pequesSeis(g, detalle) {
  const { W, H, band, panel, box } = g,
    verde = 0x315e59
  if (!detalle) {
    band(H - 0.111, 0.163, 0.179, cal)
    band(H - 0.381, 0.149, 0.269, cal)
    band(H - 0.537, 0.081, 0.21, 0x9e9483)
    band(4.316, 0.102, 0.147, cal)
    band(0.378, 0.502, 0.033, 0x696457)
  }
  for (const f of [0.169, 0.508, 0.872])
    ventana(g, detalle, W * f, 5.886, 1.121, 2.052, verde, 'visillo')
  for (const u of [0.182, 0.862])
    tienda(g, detalle, W * u, W * 0.223, 2.792, 'cortinaMetal', 0x57836e, verde)
  puerta(g, detalle, W * 0.658, 1.02, 2.783, 0x56432e, nogal, 0.063)
  tienda(g, detalle, W * 0.436, W * 0.219, 2.915, 'oficina', 0x747057, hierro, verde)
  if (detalle) {
    for (const s of lados) box(W * 0.482, 3.692 + s * 0.272, 0.484, 0.044, 0.045, 0.964, hierro)
    pendon(g, W * 0.478, 3.693, 'F & P', 'negro', 1.797)
    for (let i = 0; i < 6; i++)
      panel(W * 0.779, 0.999 + i * 0.348, 0.178, 0.757, 0.283, 0xe0d9cb, 'afiches')
    medidor(g, W * 0.722)
  }
}

function metroArenaSeis(g, detalle) {
  const { W, H } = g,
    b = W / 5
  const t = corredor(g, detalle, b * 2.057, b * 2.939, 3.089, ['afiches', 'ropa'], 0x887d70)
  const { band, panel, box, label } = t
  const borde = 0xada99c
  if (!detalle) {
    band(3.591, 0.174, 0.834, borde)
    band(H - 0.11, 0.201, 0.842, cal)
    box(b * 1.5, (H + 3.478) / 2, 0.354, b * 3, H - 3.477, 0.716, 0xe6e2da)
    box(b * 4, (H + 3.478) / 2, 0.286, b * 2, H - 3.477, 0.574, 0xede9df)
  }
  for (let i = 0; i < 5; i++) {
    const x = b * (i + 0.5),
      d = i < 3 ? 0.729 : 0.589
    for (const y of [5.721, 8.566])
      ventana(t, detalle, x, y, b * 0.826, 1.696, 0x554e4a, 'visillo', d, 4)
    if (!detalle) {
      box(i * b + 0.029, 6.955, d + 0.013, 0.157, H - 3.518, 0.28, borde)
      if (i < 3) box(x, H + 0.027, 0.394, b, 0.407, 0.788, cal)
    } else
      for (let j = 0; j < 9; j++) {
        const u = x + b * ((j + 0.5) / 9 - 0.5)
        for (const y of [4.185, 7.123, H - 0.343]) panel(u, y, d + 0.013, 0.017, 0.853, borde)
      }
  }
  tienda(t, detalle, b * 0.464, b * 0.785, 2.763, 'gastronomia', 0xebc381, hierro)
  tienda(t, detalle, b * 1.49, b * 0.937, 2.614, 'libros', 0xa38768, hierro, 0x453d37)
  tienda(t, detalle, b * 3.515, b * 0.93, 2.922, 'afiches', 0x999896, hierro, hierro)
  tienda(t, detalle, b * 4.501, b * 0.877, 2.551, 'optica', 0xe2dce8, hierro, hierro)
  cartel(t, detalle, 'ÓPTICA', b * 4.504, 3.024, b * 0.877, 0.599, rojo, cal, 0.323)
  cartel(t, detalle, 'COQUITO', b * 1.498, 2.986, b * 0.953, 0.468, 0x302e2d, cal, 0.219)
  cartel(
    t,
    detalle,
    'CONSULTORÍA TRIBUTARIA',
    b * 2.493,
    4.125,
    b * 0.963,
    1.08,
    0x4b8ba5,
    cal,
    1.011,
    0.19,
  )
  cartel(t, detalle, 'DOPPLER', b * 3.508, 4.062, b * 0.914, 1.033, 0x487989, cal, 0.909, 0.32)
  for (const f of [2.044, 2.959]) {
    if (!detalle) box(b * f, 1.553, 0.181, 0.346, 2.83, 0.354, cal)
    else
      for (const [i, letra] of [...'METRO ARENA'].entries())
        label(letra, b * f, 2.785 - i * 0.226, 0.377, 0.218, 0.168, azul)
  }
  if (!detalle) {
    box(b * 0.491, 0.556, 0.524, 1.755, 0.865, 0.843, 0xc77536)
    box(b * 0.491, 1.009, 0.522, 1.809, 0.059, 0.879, cal)
  } else {
    label('5925', b * 2.494, 3.298, 0.124, 0.711, 0.184, cal)
    label('CINE', b * 2.152, 0.762, 0.385, 0.369, 0.161, rojo)
    label('5D', b * 2.153, 0.518, 0.386, 0.319, 0.126, cobre)
    for (let i = 0; i < 4; i++) {
      panel(b * 2.494, 3.789 + i * 0.054, 1.026, b * (i % 2 ? 0.61 : 0.778), 0.017, cal)
      panel(b * 3.494, 3.651 + i * 0.068, 0.931, b * (i % 2 ? 0.69 : 0.506), 0.022, cal)
    }
    t.panel(b * 0.49, 1.247, 0.936, 1.717, 0.391, 0x89b7c9, 'cristal')
    t.frame(b * 0.49, 1.249, 0.953, 1.729, 0.418, cal, 0.047, 0.056)
    for (let i = 0; i < 4; i++)
      box(b * 0.489 + (i - 1.5) * 0.351, 1.108, 0.735, 0.299, 0.117, 0.305, 0xf2dba6)
    t.lamp(W - 0.223, 3.47, 0.114)
    pendon(t, b * 4.87, 3.889, 'MULTILENS', 'rojo', 1.345)
  }
}

function vivaSeis(g, detalle) {
  const { W, H } = g,
    b = W / 3,
    x = W * 0.427
  const t = corredor(g, detalle, x - 1.567, x + 1.564, 3.131, ['celulares', 'ropa'], 0x89a171)
  const { band, box, label, panel } = t
  if (!detalle) {
    band(3.773, 0.234, 1.045, 0xe6e7df)
    band(H - 0.099, 0.196, 1.18, cal)
    band(4.882, 0.071, 0.114, 0xefeee5)
    band(8.469, 0.072, 0.112, 0xf7f1e7)
    for (let j = 1; j < 3; j++) box(b * j, 7.511, 0.112, 0.486, H - 3.794, 0.165, cal)
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++) {
      const a = b * (i + 0.5),
        y = 5.729 + 3.543 * j
      ventana(t, detalle, a, y, b * 0.884, 2.238, cal, i === 0 ? 'oficina' : 'cortina', 0.049, 9)
      if (detalle) {
        panel(a, y - 0.607, 0.154, b * 0.902, 0.048, cal)
        for (let k = 0; k < 3; k++)
          panel(a, y - 0.334 + 0.201 * k, 0.166, b * 0.886, 0.021, 0x958f7e)
      }
    }
  tienda(t, detalle, W * 0.145, W * 0.213, 2.66, 'celulares', 0xe9ecc4, 0x668a53)
  tienda(t, detalle, W * 0.634, W * 0.184, 2.929, 'ropa', 0xdddcc7, 0x526f57)
  tienda(t, detalle, W * 0.86, W * 0.191, 2.722, 'ropa', 0xdac9bf, 0x696360)
  cartel(t, detalle, 'VIVA', W * 0.144, 3.039, W * 0.228, 0.691, 0x88a33b, cal)
  cartel(t, detalle, 'JULYO’S', W * 0.857, 3.206, W * 0.231, 0.681, 0xa42823, cal)
  if (!detalle) {
    toldo(t, W * 0.143, 3.595, W * 0.266, 0xb0bd68, false, 1.594)
    const paño = t.plano(0, 1.586, W * 0.276, 1.586)
    paño.box(paño.W / 2, 2.908, 0.009, paño.W, 0.496, 0.054, 0x9ab350)
  } else {
    for (let j = 0; j < 3; j++)
      label('VIVA', W * (0.052 + 0.09 * j), 2.931, 1.636, 1.018, 0.187, cal)
    label('REPARACIÓN DE COMPUTADORAS', W * 0.142, 2.535, 0.274, W * 0.203, 0.118, 0xe4bf69)
    label('2 X 1', W * 0.861, 0.608, 0.261, 1.079, 0.24, cal)
    t.panel(W * 0.861, 0.61, 0.223, 1.304, 0.878, rojo)
    banderola(t, W * 0.049, 3.916, 'ÓPTICA', 'blanco', true)
    t.lamp(W - 0.243, 3.327, 0.198)
  }
}

export const metroOctubre = { metroArenaSeis, vivaSeis, pequesSeis }
