import { altitude } from './grade'

// Interior de la manzana del Hospital General San Juan de Dios, los puestos de
// su acera y la plazoleta de atrás. Plantas, cubiertas y arboleda salen de la
// imagen satelital; los pabellones en U del patio, de los que hoy sólo quedan
// los cimientos, se suponen de una planta con galería (ver fuentes-centro.md).
const { cos, sin, PI, max } = Math, lados = [-1, 1]

// Huella de la manzana, para no levantar dentro las viviendas de relleno.
const huella = [[-962.3, 1799.2], [-865.4, 1815.95], [-890, 1929.2], [-897.4, 1963.6], [-943, 1952.5], [-946.3, 1968.3], [-990.6, 1961.65], [-996.6, 1956.9], [-996.1, 1953.4], [-979.6, 1878.2]]
export function enHospital(x, z) {
  if (x < -997 || x > -865 || z < 1799 || z > 1969) return false
  let dentro = false
  for (let i = 0, j = huella.length - 1; i < huella.length; j = i++) {
    const [a, b] = huella[i], [c, d] = huella[j]
    if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) dentro = !dentro
  }
  return dentro
}

// Pabellón a nivel sobre la ladera: L a lo largo del eje, A de ancho.
function pabellon(conjunto, x, z, giro, L, A, { h = 4.4, techo, muro = 0xe6dfcf, forma = 'dos', sube = 1.5, vanos = 1, clara, galeria } = {}) {
  conjunto(x, z, giro, () => ({ caja, paño }) => {
    const pt = (s, d) => altitude(x + s * cos(giro) - d * sin(giro), z + s * sin(giro) + d * cos(giro))
    const esquinas = [pt(-L / 2, -A / 2), pt(L / 2, -A / 2), pt(-L / 2, A / 2), pt(L / 2, A / 2)], y0 = max(...esquinas), base = Math.min(...esquinas) - .4, y = y0 + h
    caja(0, (base + y) / 2, 0, L, y - base, A, muro)
    const v = .4, a = L / 2 + v, b = A / 2 + v, t = y + sube, c2 = clara ?? techo
    if (forma === 'dos') {
      paño([-a, y, b], [a, y, b], [a, t, 0], [-a, t, 0], techo); paño([a, y, -b], [-a, y, -b], [-a, t, 0], [a, t, 0], c2)
      for (const s of lados) paño([s * L / 2, y, -A / 2], [s * L / 2, y, A / 2], [s * L / 2, t - .1, 0], [s * L / 2, t - .1, 0], muro)
    } else if (forma === 'cuatro') {
      const largo = L >= A, m = largo ? L / 2 - A / 2 : 0, n = largo ? 0 : A / 2 - L / 2
      paño([-a, y, b], [a, y, b], [m, t, n], [-m, t, n], techo); paño([a, y, -b], [-a, y, -b], [-m, t, -n], [m, t, -n], techo)
      paño([a, y, b], [a, y, -b], [m, t, -n], [m, t, n], c2); paño([-a, y, -b], [-a, y, b], [-m, t, n], [-m, t, -n], c2)
    } else paño([-a, y + .1, b], [a, y + .1, b], [a, t, -b], [-a, t, -b], techo)
    // Frisos de ventanas y la galería de pies derechos hacia el patio.
    for (let k = 0; k < vanos; k++) for (const s of lados) for (let i = -L / 2 + 2.2; i < L / 2 - 1.4; i += 3.4) {
      caja(i, y - 1.6 - 3 * k, s * (A / 2 + .02), 1.3, 1.3, .05, 0x39424a); caja(i, y - 2.32 - 3 * k, s * (A / 2 + .06), 1.5, .1, .14, 0xcfc8b8)
    }
    if (galeria) {
      const g = galeria * (A / 2 + 1.9)
      paño([-L / 2, y - .15, galeria * A / 2], [L / 2, y - .15, galeria * A / 2], [L / 2, y - .7, g], [-L / 2, y - .7, g], techo)
      for (let i = -L / 2 + .3; i <= L / 2; i += 3) caja(i, (base + y - .8) / 2, g - galeria * .15, .16, y - .8 - base, .16, 0x7f8a72)
    }
  }, { cotaAbsoluta: true })
}

export function patiosHospital(conjunto) {
  const G = 1.785 // eje norte-sur de la manzana, paralelo a Tarija
  pabellon(conjunto, -952, 1854.8, G, 33, 15.5, { h: 5.4, techo: 0xa98576, clara: 0xb39184, sube: 1.6 })
  pabellon(conjunto, -950.3, 1878, G, 13, 8, { h: 4.6, techo: 0x9da1a1, forma: 'una', sube: .8 })
  pabellon(conjunto, -962.3, 1912.6, G, 36, 18, { h: 6, techo: 0x8c8078, clara: 0xb9bbb7, sube: 2.4 })
  pabellon(conjunto, -957.4, 1936.6, G, 9, 9.5, { h: 4.4, techo: 0x9a9d9e, forma: 'cuatro', sube: 1.2 })
  pabellon(conjunto, -935.5, 1902.7, G, 16.5, 20, { h: 6.4, techo: 0xd9a23c, clara: 0xc98f30, forma: 'cuatro', sube: 2.6, vanos: 2, muro: 0xeee3c4 })
  pabellon(conjunto, -935.5, 1924.6, G, 19.5, 17, { h: 5, techo: 0xb8493b, clara: 0xa13e33, sube: 2.3, muro: 0xe4d9c6 })
  pabellon(conjunto, -937.7, 1941.6, G, 11, 13, { h: 3.4, techo: 0xcdb05e, clara: 0xbd8b5a, forma: 'una', sube: .7 })
  pabellon(conjunto, -921.5, 1924.6, G, 48, 8.6, { h: 3.8, techo: 0x6f4c41, clara: 0x7c574a, sube: 1.5, muro: 0xcdbb9d })
  pabellon(conjunto, -899.3, 1912.6, G, 21, 7.6, { h: 3.6, techo: 0x93989b, clara: 0xa4a8a9, sube: 1.1 })
  pabellon(conjunto, -901.6, 1949.5, G, 14, 7.4, { h: 3.2, techo: 0x74594d, forma: 'cuatro', sube: 1.3 })
  pabellon(conjunto, -894.9, 1869.6, G, 28.5, 5.4, { h: 4, techo: 0xb9523f, clara: 0xa84836, sube: 1 })
  pabellon(conjunto, -951.4, 1946.6, G, 9, 13.5, { h: 3.8, techo: 0x9a9ea0, forma: 'una', sube: .6 })
  // Los tres cuerpos en U del patio de los cedros.
  pabellon(conjunto, -938.4, 1856.9, G, 28, 6.4, { h: 3.6, techo: 0x9d9187, clara: 0x8f8379, sube: 1.3, galeria: -1 })
  pabellon(conjunto, -921.8, 1875.4, .214, 40, 6.4, { h: 3.6, techo: 0x9d9187, clara: 0x8f8379, sube: 1.3, galeria: -1 })
  pabellon(conjunto, -902.6, 1861.2, G, 32, 6, { h: 3.6, techo: 0x9d9187, clara: 0x8f8379, sube: 1.3, galeria: 1 })

  // Cedros y pinos que asoman por encima del cuerpo principal.
  conjunto(-920, 1840, 0, (bloqueo, plantar) => {
    for (const [s, d, h, f] of [[34, -14, 15, 'pine'], [27, -8, 13, 'pine'], [18, -15, 16.5, 'pine'], [8, -13, 17, 'pine'], [-1, -16, 15.5, 'pine'], [-10, -13, 17.5, 'pine'], [-19, -15, 16, 'pine'], [-28, -12, 14, 'pine'],
      [14, -3, 15, 'pine'], [3, -2, 16, 'pine'], [-9, 0, 15, 'pine'], [-12, 12, 14, 'pine'], [2, 10, 13, 'copa'], [11, 13, 14.5, 'pine'], [-6, 22, 11, 'copa'], [8, 23, 12, 'copa'], [21, 48, 9, 'bare'], [12, 52, 10, 'pine'], [-3, 46, 9, 'copa'], [27, 32, 11, 'copa'], [-24, 20, 12, 'copa']]) plantar(s, d, h, f)
    return ({ paño }) => { for (let i = -5; i < 5; i++) for (let j = -2; j < 4; j++) paño([i * 6, .15, j * 6], [i * 6 + 6, .15, j * 6], [i * 6 + 6, .15, j * 6 + 6], [i * 6, .15, j * 6 + 6], (i + j) % 3 ? 0x7d8159 : 0x8b8463) }
  })
  // Tanque elevado de agua, de fuste y cuba verde claro.
  conjunto(-964.4, 1946.4, 0, () => ({ caja, paño }) => {
    const n = 20, p = (r, y, i) => [r * cos(2 * PI * i / n), y, r * sin(2 * PI * i / n)]
    for (let i = 0; i < n; i++) for (const [r, y, q, h, c] of [[1.6, 0, 1.5, 7.4, 0xdadfd0], [1.5, 7.4, 3.4, 8.6, 0xc3d6bd], [3.4, 8.6, 3.4, 11.4, 0xcfe0c8], [3.4, 11.4, .1, 12.5, 0xdbe8d5]]) paño(p(r, y, i), p(r, y, i + 1), p(q, h, i + 1), p(q, h, i), c)
    caja(1.62, 4.6, 0, .08, 8, .4, 0x6f746c)
  })
  // Vehículos en el callejón interior.
  for (const [x, z, c] of [[-912.2, 1909, 0xe9e9e6], [-913.2, 1915, 0x5a6b7c], [-914.6, 1921.4, 0xd8d9d8], [-917.5, 1935, 0x8c2f2c], [-906, 1956.5, 0xf1f1ee], [-926, 1956.6, 0xf1f1ee], [-931, 1955.4, 0x3e4a57]]) conjunto(x, z, G, () => ({ caja }) => {
    caja(0, .72, 0, 4.2, .62, 1.7, c); caja(-.2, 1.28, 0, 2.4, .56, 1.5, 0x2c3338); caja(-.2, 1.58, 0, 2.2, .06, 1.46, c)
    for (const s of lados) for (const d of lados) caja(s * 1.3, .36, d * .8, .62, .62, .2, 0x1f2021)
  })

  puestos(conjunto); plazoleta(conjunto)
}

// Puestos de la acera de San Felipe. s crece hacia 6 de Octubre y d hacia la
// calzada, desde la esquina de Tarija.
function puestos(conjunto) {
  const O = [-865.4, 1815.95], giro = Math.atan2(-16.75, -96.9), P = (s, d) => [O[0] + s * cos(giro) - d * sin(giro), O[1] + s * sin(giro) + d * cos(giro)]
  const puesto = (s, d, l, f, hacer) => conjunto(...P(s, d), giro, (bloqueo) => { for (let i = -l / 2; i <= l / 2; i += .35) bloqueo(i, 0, f / 2 + .1); return hacer })
  // Quiosco rojo de la esquina, antes del poste del semáforo.
  puesto(93.4, 1.35, 1.7, 1.3, ({ caja, paño }) => {
    caja(0, .62, 0, 1.7, 1.1, 1.3, 0xc3232b); for (const s of lados) for (const d of lados) caja(s * .8, 1.4, d * .6, .08, 1.7, .08, 0xb01d25)
    caja(0, 1.5, -.55, 1.6, .9, .06, 0x5b1a1c); caja(0, 1.2, .62, 1.7, .06, .5, 0xd8d3c8)
    const y = 2.2, a = 1.05, b = .95
    for (const [p, q] of [[[-a, b], [a, b]], [[a, b], [a, -b]], [[a, -b], [-a, -b]], [[-a, -b], [-a, b]]]) paño([p[0], y, p[1]], [q[0], y, q[1]], [0, y + .5, 0], [0, y + .5, 0], 0xcf2a30)
  })
  // Toldos verdes con golosinas y la mesa de desayunos.
  const golosinas = [0xd5342f, 0xeab32f, 0x2f7a45, 0x2f5f9c, 0xe07a2c, 0xf0ece0]
  for (const [s, l, c, e] of [[86.6, 2.1, 0x2f7d63, 0x2f74ab], [81.4, 2.4, 0x2f6d57, 0x2c7a48], [75.4, 2.2, 0x9b3540, 0x2c7a48]]) puesto(s, 1.05, l, .9, ({ caja, paño }) => {
    caja(l / 2 + .03, 1.05, -.05, .04, 1.9, 1, e); caja(-l / 2 - .03, 1.05, -.2, .04, 1.9, .6, e); caja(0, 1.2, -.46, l, 1.8, .03, e)
    for (let k = 0; k < 3; k++) { caja(0, .35 + k * .42, -.1 - k * .12, l - .2, .05, .5, 0x7c5b3f); for (let i = 0; i < 9; i++) caja(-l / 2 + .25 + i * (l - .5) / 8, .48 + k * .42, -.1 - k * .12, .16, .2, .3, golosinas[(i * 5 + k * 2) % 6]) }
    for (const i of lados) caja(i * l / 2, 1, .4, .05, 2, .05, 0x5a5f60), caja(i * l / 2, 1.05, -.42, .05, 2.1, .05, 0x5a5f60)
    paño([-l / 2 - .15, 1.95, .85], [l / 2 + .15, 1.95, .85], [l / 2 + .1, 2.2, -.5], [-l / 2 - .1, 2.2, -.5], c); paño([-l / 2 - .15, 1.78, .87], [l / 2 + .15, 1.78, .87], [l / 2 + .15, 1.95, .85], [-l / 2 - .15, 1.95, .85], c)
  })
  puesto(90.6, 1.25, 2.6, .8, ({ caja, paño }) => {
    caja(0, .74, 0, 2.6, .06, .8, 0xb58a5c); caja(0, .4, .38, 2.5, .62, .03, 0xc9b28c)
    for (let i = 0; i < 6; i++) caja(-1 + i * .4, .88, .05 * (i % 2), .16, .22, .16, [0xe9e4d8, 0xb9502e, 0xd8c06a][i % 3])
    for (const s of lados) caja(s * 1.35, 1.1, .45, .04, 2.1, .04, 0x9a9da0)
    paño([-1.5, 2.1, .7], [1.5, 2.1, .7], [1.5, 2.3, -1.1], [-1.5, 2.3, -1.1], 0xa9c6d3); caja(1.2, .4, .75, .9, .06, .26, 0x2f7d45)
  })
  // Señal de no tocar bocina.
  puesto(97, 1.7, .1, .1, ({ caja }) => { caja(0, 1.2, 0, .06, 2.4, .06, 0x6a6d6e); caja(0, 2.2, .04, .66, .95, .03, 0xf0f0ec); caja(0, 2.38, .06, .4, .2, .01, 0x202224); caja(0, 1.94, .06, .52, .08, .01, 0x202224) })
}

// Plazoleta entre el muro del patio y la vía de servicio: la jardinera en
// forma de ojo, el parterre alargado y el arbolado joven del satélite.
function plazoleta(conjunto) {
  const giro = .157, orilla = (g, s0, d0, rs, rd, c) => {
    const n = 26, p = (i, k) => [s0 + rs * k * cos(2 * PI * i / n), .5 - (k < 1 ? .05 : 0), d0 + rd * k * Math.sign(sin(2 * PI * i / n)) * Math.abs(sin(2 * PI * i / n)) ** 1.5]
    for (let i = 0; i < n; i++) {
      const [a, , b] = p(i, 1), [q, , r] = p(i + 1, 1)
      g.paño([a, 0, b], [q, 0, r], [q, .5, r], [a, .5, b], 0xc9c5bb); g.paño(p(i, 1), p(i + 1, 1), p(i + 1, .93), p(i, .93), 0xd6d2c8); g.paño(p(i, .93), p(i + 1, .93), [s0, .46, d0], [s0, .46, d0], c)
    }
  }
  conjunto(-921.5, 1964.4, giro, (bloqueo, plantar) => {
    for (const [s0, rs, rd] of [[-8.6, 6, 2.6], [6.4, 6.2, 1.9]]) for (let s = -rs; s <= rs; s += .5) bloqueo(s0 + s, 0, max(.3, rd * Math.abs(1 - (s / rs) ** 2) ** .75))
    for (const [s, d, h, f] of [[-8.6, 0, 4.6, 'pine'], [3.2, 0, 4, 'thin'], [6.4, 0, 4.4, 'copa'], [9.6, 0, 3.8, 'thin'], [15.5, 2.4, 5, 'pruned']]) plantar(s, d, h, f)
    return (g) => {
      orilla(g, -8.6, 0, 6, 2.6, 0x8a7f5e); orilla(g, 6.4, 0, 6.2, 1.9, 0x6f8a4b)
      for (let i = 0; i < 12; i++) g.caja(-8.6 + 1.5 * cos(i * PI / 6), .62, 1.5 * sin(i * PI / 6), .3, .3, .3, 0xb0a792)
      for (const s of [-.9, 14]) { g.caja(s, .42, -1.9, 1.7, .1, .45, 0xb9b4a8); for (const k of lados) g.caja(s + k * .6, .2, -1.9, .2, .4, .4, 0xa9a498) }
    }
  })
}
