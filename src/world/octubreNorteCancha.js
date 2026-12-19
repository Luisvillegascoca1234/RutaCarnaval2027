import { cal, gris, hierro, lados } from './octubreNortePiezas'

// El terreno deportivo es un rectángulo separado de la acera. La
// proyección de las dos esquinas norte sobre el alzado conserva su giro
// propio y evita que cambie de posición al subdividir el frente comercial.
function lienzoCancha(g) {
  const [a, , b] = g.pt(0, 0, 0),
    [x, , z] = g.pt(1, 0, 0),
    [u, , v] = g.pt(0, 0, 1)
  const local = (i, j) => [
    (i - a) * (x - a) + (j - b) * (z - b),
    (i - a) * (u - a) + (j - b) * (v - b),
  ]
  return g.plano(...local(-552.19344, -316.56105), ...local(-488.94298, -313.19184))
}

function porteria(g, detalle, d, s) {
  const { W, box, quad } = g,
    x = W / 2
  const fondo = d - 1.847 * s,
    h = 0.229 + 2.44
  if (!detalle) {
    for (const k of lados) {
      box(x + k * 3.712, h / 2, d, 0.109, h, 0.11, cal)
      box(x + k * 3.712, 0.249, d - 0.916 * s, 0.071, 0.069, 1.891, cal)
      box(x + k * 3.712, 1.164, fondo, 0.071, 1.927, 0.071, cal)
    }
    box(x, h, d, 7.532, 0.117, 0.115, cal)
    box(x, 2.127, fondo, 7.417, 0.079, 0.078, cal)
    return
  }
  for (let j = 0; j <= 31; j++) {
    const a = x + 7.358 * (j / 31 - 0.5)
    g.panel(a, 1.159, fondo, 0.02, 1.855, cal)
    quad(
      [a - 0.011, h, d],
      [a + 0.011, h, d],
      [a + 0.011, 2.13, fondo],
      [a - 0.011, 2.13, fondo],
      cal,
    )
  }
  for (let j = 0; j <= 9; j++) {
    const y = 0.245 + j * 0.2045
    g.panel(x, y, fondo + 0.01, 7.32, 0.022, cal)
    for (const k of lados) box(x + k * 3.71, y, d - s * 0.919, 0.021, 0.021, 1.826, cal)
  }
}

// Líneas de cal sobre el césped sintético. Los arcos de áreas grandes
// se interrumpen en la línea de 16,50 m. Los pequeños cierran el córner.
export function canchaRoyal(g, detalle) {
  const t = lienzoCancha(g),
    { W, box, quad } = t,
    L = 103.201
  const x = W / 2,
    d = L / 2,
    nivel = 0.222
  const raya = (a, b, m, n) => box(a, nivel, b, m, 0.022, n, cal)
  const arco = (a, b, r, i, j, partes) => {
    const q = (k, u) => {
      const f = i + ((j - i) * k) / partes
      return [a + (r + u) * Math.cos(f), nivel + 0.012, b + (r + u) * Math.sin(f)]
    }
    for (let k = 0; k < partes; k++)
      quad(q(k, -0.054), q(k, 0.054), q(k + 1, 0.054), q(k + 1, -0.054), cal)
  }
  if (!detalle) {
    box(x, 0.153, d, W + 4.664, 0.072, L + 5.633, 0x4f7941)
    for (let i = 0; i < 13; i++)
      box(x, 0.192, ((i + 0.5) * L) / 13, W, 0.027, L / 13, i % 2 ? 0x628749 : 0x668749)
    for (const a of [0, W]) raya(a, d, 0.109, L)
    raya(x, d, W, 0.118)
    arco(x, d, 9.15, 0, Math.PI * 2, 54)
    raya(x, d, 0.322, 0.322)
  }
  for (const s of lados) {
    const a = s < 0 ? L : 0
    porteria(t, detalle, a, s)
    if (detalle) continue
    raya(x, a, W, 0.109)
    for (const [b, c] of [
      [40.32, 16.5],
      [18.32, 5.5],
    ]) {
      for (const k of lados) raya(x + (k * b) / 2, a + (s * c) / 2, 0.111, c)
      raya(x, a + s * c, b, 0.111)
    }
    raya(x, a + 11 * s, 0.229, 0.229)
    const ang = Math.acos(5.5 / 9.15)
    arco(x, a + 11 * s, 9.15, (s * Math.PI) / 2 - ang, (s * Math.PI) / 2 + ang, 17)
    for (const k of lados) {
      const i = (s * Math.PI) / 2
      arco(x + k * x, a, 1, i, i + (k * s * Math.PI) / 2, 6)
    }
  }
  // Perímetro con malla de alambre y remate tubular, más alto detrás
  // de las porterías. El lado este se ve por la entrada del parqueo.
  for (const s of lados) {
    const a = s < 0 ? -2.557 : W + 2.557,
      b = s < 0 ? -2.92 : L + 2.92
    for (const [c, h] of [
      [t.plano(a, -2.869, a, L + 2.869), 3.156],
      [t.plano(-2.55, b, W + 2.55, b), 4.329],
    ]) {
      const n = Math.ceil(c.W / 4.57)
      if (!detalle) {
        c.box(c.W / 2, 0.511, 0, c.W, 0.696, 0.141, gris)
        c.box(c.W / 2, h, 0, c.W, 0.076, 0.058, 0x6c473f)
        for (let j = 0; j <= n; j++) c.box((c.W * j) / n, h / 2, 0, 0.081, h, 0.078, 0x79493e)
      } else {
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * c.W) / n
          c.grille(x, h / 2 + 0.417, 0.01, c.W / n, h - 0.845, 0.928, hierro)
        }
      }
    }
  }
}
