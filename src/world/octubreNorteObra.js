import { cal, gris, hierro, rojo, lados } from './octubreNortePiezas'

const hormigon = 0xb8ac98,
  tablon = 0xb48452,
  ladrillo = 0xaf533a

function cierreDeObra(g, detalle) {
  const { W, r, box, panel } = g,
    n = Math.round(W / 1.681),
    b = W / n
  for (let j = 0; j < n; j++) {
    const a = (j + 0.5) * b,
      h = 3.368 + r() * 0.319,
      d = 0.184 + 0.021 * (j % 2)
    const c = [0x924339, 0xb65d47, 0x64837a, 0xa15c49, 0x935044][j % 5]
    if (!detalle) {
      panel(a, 1.441, d, b + 0.013, 2.707, c, 'metal')
      panel(a, 0.526, d + 0.014, b + 0.014, 0.816, 0x497464, 'metal')
      panel(
        a,
        (h + 2.685) / 2,
        d + 0.028,
        b + 0.022,
        h - 2.685,
        j % 3 ? 0xadaea6 : 0x8a9594,
        'cortinaMetal',
      )
      box(a + b / 2 - 0.083, 1.7, 0.127, 0.062, 3.354, 0.081, tablon)
    } else {
      for (let k = 0; k < 3; k++) {
        const x = a + (r() - 0.5) * b * 0.677
        panel(
          x,
          1.027 + 0.564 * k + 0.097 * r(),
          d + 0.029 + k * 0.006,
          0.371 + r() * 0.362,
          0.43 + 0.222 * r(),
          0xc0b4a9,
          'afiches',
        )
      }
      for (let k = 0; k < 12; k++)
        panel(a + b * ((k + 0.5) / 12 - 0.5), 1.42, d + 0.059, 0.019, 2.613, gris)
      if (j % 2 === 0) panel(a - 0.124, h - 0.135, d + 0.066, 0.185, 0.13, 0x875342)
    }
  }
}

function puntales(g, y, x1, x2, d, n) {
  const { box, r } = g
  box((x1 + x2) / 2, y - 0.382, d, x2 - x1, 0.121, 0.154, tablon)
  box((x1 + x2) / 2, y + 0.077, d - 0.08, x2 - x1, 0.378, 0.207, 0x9e7952)
  box((x1 + x2) / 2, y - 1.761, d - 0.038, x2 - x1, 0.058, 0.092, 0x956b45)
  for (let j = 0; j < n; j++) {
    const x = x1 + 0.097 + ((x2 - x1 - 0.194) * j) / (n - 1)
    const c = [tablon, 0xa58868, 0xd6c1a3, 0x845e37][j % 4]
    box(x, y - 1.715, d, 0.068, 3.273, 0.073, c)
    box(x, y - 0.316, d - 0.123, 0.117, 0.105, 0.537, c)
    box(x, y + 0.061, d + 0.103, 0.068, 0.667 + 0.241 * r(), 0.063, c)
    if (j % 4 === 1 && j < n - 2) g.line(x, y - 3.281, x + 1.002, y - 0.407, d + 0.051, 0.051, c)
  }
}

function varillas(g, x, d, h, caja, azul) {
  const { box } = g
  const alto = azul ? 1.613 : 1.157
  box(x, h + alto / 2, d, 0.425, alto, 0.438, azul ? 0x407cbe : caja ? tablon : hormigon)
  for (const s of lados)
    for (const t of lados)
      box(x + s * 0.166, h + alto + 0.494, d + t * 0.156, 0.025, 1.167, 0.025, hierro)
  for (const y of [0.122, 0.363, 0.659]) box(x, h + alto + y, d, 0.373, 0.021, 0.344, 0x68604e)
  if (caja)
    for (let j = 0; j < 4; j++) box(x, h + 0.161 + 0.301 * j, d, 0.628, 0.071, 0.586, 0x966f42)
}

// Sobre Oblitas se ve el extremo de las mismas cuatro losas. Se construye
// una sola vez el esqueleto, de fondo hasta la medianera, desde 6 de Octubre.
export function obraOblitas(g, detalle) {
  const { W, H, box, panel, round, quad } = g
  cierreDeObra(g, detalle)
  if (g.p.calle !== '6 DE OCTUBRE') return
  const fondo = 14.213,
    a = W * 0.276,
    b = W * 0.714
  const paño = g.plano(0.154, 0, 0.154, -fondo)
  const columna = [0.218, a, b, W - 0.259]
  if (!detalle) {
    box(W * 0.5, 0.149, -fondo / 2, W, 0.217, fondo, gris)
    box(W * 0.5, (H - 0.28) / 2, -fondo + 0.173, W, H - 0.281, 0.318, ladrillo)
    box(0.134, (H - 0.28) / 2, -fondo / 2, 0.278, H - 0.28, fondo, ladrillo)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const y = 1.946 + i * 3.443
        panel((W * (j + 0.5)) / 4, y, -fondo + 0.348, W / 4, 3.548, 0xe6a28e, 'ladrillo')
        paño.panel((fondo * (j + 0.5)) / 4, y, 0.148, fondo / 4, 3.548, 0xd2a88c, 'ladrillo')
      }
    for (const x of columna) {
      const d = x === W - 0.259 ? -3.295 : -0.184
      if (x === b) round(x, 0.133, H, d, 0.265, hormigon, 0.265, 12)
      else box(x, H / 2, d, 0.46, H, 0.467, hormigon)
      for (const d of [-6.452, -10.941, -fondo + 0.378]) box(x, H / 2, d, 0.481, H, 0.472, 0xaa9d89)
    }
    for (let j = 0; j < 4; j++) {
      const y = H - (3 - j) * 3.394
      const vuelo = j === 0 ? -0.142 : j === 1 ? 0.703 : 1.018
      const m = W + (j > 0 ? 0.743 : 0.012)
      box(m / 2, y, (vuelo - fondo) / 2, m, 0.217, fondo + vuelo, 0xcfc6b7)
      box(m * 0.5, y - 0.1, vuelo - 0.105, m, 0.451, 0.212, hormigon)
      box(m - 0.095, y - 0.112, (vuelo - fondo) / 2, 0.225, 0.444, fondo + vuelo, hormigon)
      for (const x of columna)
        box(x, y - 0.233, (vuelo - fondo) / 2, 0.423, 0.303, fondo + vuelo, hormigon)
      for (const d of [-3.295, -6.452, -10.941]) box(W / 2, y - 0.199, d, W, 0.355, 0.455, 0xa79983)
      // Encuentro escalonado de las losas en el pilar redondo.
      if (j > 0) box(b / 2, y - 0.123, vuelo + 0.237, b, 0.314, 0.544, hormigon)
      if (j === 0) box(a * 0.5, y - 0.102, -0.142, a, 0.432, 0.311, hormigon)
      for (let k = 0; k < 14; k++)
        box(
          (m * (k + 0.5)) / 14,
          y - 0.135,
          (vuelo - 6.61) / 2,
          0.081,
          0.088,
          6.61 + vuelo,
          0x958d7b,
        )
      for (let k = 0; k < 12; k++)
        box(W - 0.7, y - 0.136, vuelo - 0.257 - k * 0.541, 2.902, 0.082, 0.072, 0x978773)
    }
    for (const x of [0.218, a, b]) varillas(g, x, -0.178, H, x < a, x === b)
    varillas(g, W - 0.246, -3.26, H, true, false)
  } else {
    puntales(g, H, 0, b, 1.515, 14)
    puntales(g, H, b + 0.147, W + 0.602, 0.973, 8)
    puntales(g, H - 3.394, b + 0.805, W + 0.628, 0.977, 6)
    puntales(g.plano(W, 0, W, -fondo), H, -0.975, fondo - 0.074, 0.663, 21)
    for (let i = 0; i < 7; i++) {
      const x = b + ((W - b) * i) / 8,
        d = 0.505,
        h = 8.681 + 0.116 * Math.sin(i)
      g.line(x, h, x + 0.443, h + 0.045, d, 0.016, hierro)
      quad(
        [x, h, d],
        [x + 0.26, h + 0.027, d],
        [x + 0.158, h - 0.26, d + 0.094],
        [x + 0.158, h - 0.26, d + 0.094],
        i === 3 ? cal : rojo,
      )
    }
  }
}
