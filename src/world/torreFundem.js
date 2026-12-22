import { bloque, cal, hueco, lados, lienzo, prisma, tono } from './piezasSucreMontes'

// Torre de la esquina noroeste de Sucre y Presidente Montes (FUNDEM-Bolivia,
// SICOP y La Prensa en 2015): planta baja comercial, entreplanta con
// antepecho estriado muy volado, seis plantas tipo, pretil estriado y
// pilastras que rebasan la coronación. Dos lotes, uno por calle; el de Sucre
// dibuja también el chaflán acristalado.
const hormigon = 0xd9cfbe, sombra = 0xb5a996, oscuro = 0x2b2e33
const PB = 3.05, ANT = 4.4, P1 = 6.15, PISO = 2.8, N = 6, TOP = P1 + N * PISO, H = TOP + 2, CIMA = H + 1.3
export const altoTorre = H
const CH = 2.3, FONDO = 13

function pilastra(g, x, y0 = PB - .1) {
  bloque(g, x - .2, x + .2, 0, .42, P1 + .9, TOP + .1, hormigon)
  bloque(g, x - .24, x + .24, 0, .86, y0, P1 + .9, hormigon)
  bloque(g, x - .17, x + .17, -.25, .5, TOP + .1, CIMA, hormigon)
}
function estriado(g, detalle, a0, a1) {
  if (!detalle) {
    g.quad([a0, PB, .22], [a1, PB, .22], [a1, PB + .42, .78], [a0, PB + .42, .78], sombra)
    bloque(g, a0, a1, 0, .78, PB + .42, ANT, hormigon)
    return
  }
  for (let a = a0 + .18; a < a1 - .05; a += .36) g.panel(a, (PB + ANT + .42) / 2, .785, .09, ANT - PB - .46, sombra)
}
// Planta tipo: hueco con antepecho de losa, o franja corrida de vidrio.
function huecos(g, detalle, lista) {
  const { panel, box } = g
  for (const [a0, a1, desde = 0] of lista) {
    const x = (a0 + a1) / 2, b = a1 - a0
    for (let k = desde; k < N; k++) {
      const y0 = P1 + k * PISO
      if (!detalle) {
        panel(x, y0 + .55 + (PISO - .6) / 2, .012, b, PISO - .6, tono(0x6d6460, 'visillo'), 'visillo')
        box(x, y0 + .24, .1, b, .56, .2, hormigon)
      } else {
        panel(x, y0 + .52 + (PISO - .6) / 2, .03, .05, PISO - .62, oscuro)
        panel(x, y0 + 1.25, .031, b, .05, oscuro)
      }
    }
  }
}
function franjas(g, detalle, lista, y0 = P1) {
  for (const [a0, a1] of lista) for (let k = 0; k < N; k++) {
    const x = (a0 + a1) / 2, y = P1 + k * PISO
    if (!detalle) g.panel(x, y + PISO / 2, .012, a1 - a0, PISO, tono(0x3d3f45, 'visillo'), 'visillo')
    else if (y >= y0) {
      g.panel(x, y + .04, .03, a1 - a0, .1, oscuro)
      g.panel(x, y + 1.25, .03, a1 - a0, .05, oscuro)
    }
  }
}
function coronacion(g, detalle, a0, a1) {
  if (!detalle) {
    bloque(g, a0, a1, 0, .3, TOP + .1, H, hormigon)
    bloque(g, a0, a1, 0, .42, H, H + .16, sombra)
    return
  }
  for (let a = a0 + .25; a < a1; a += .52) g.panel(a, TOP + 1.1, .31, .12, 1.7, sombra)
}
const vidrio = (g, a0, a1, y0, y1, d = .3) => {
  g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, 0xc8d4dc, 'espejo')
  g.panel((a0 + a1) / 2, y0 + (y1 - y0) * .2, d + .006, a1 - a0, (y1 - y0) * .34, 0x34383d)
}
// Medianera blanca con los ventanucos de servicio de cada planta.
function medianera(g, detalle, a, d0, d1, y0) {
  const m = g.plano(a, d0, a, d1)
  if (!detalle) lienzo(m, 0, m.W, y0, H, .012, 0xeeece6, 'cemento')
  for (let k = 0; k < N + 1; k++) for (const f of [.3, .62]) {
    const y = P1 - 1.2 + k * PISO
    if (y < y0 + .5) continue
    if (!detalle) m.panel(m.W * f, y, .025, 1.5, .55, 0x4a443f)
    else m.panel(m.W * f, y, .035, .05, .55, 0xcfcac0)
  }
}

// Sucre: abscisa real 71,2–85,0 comprimida al frente recto del lote.
function torreSucreSucM(g, detalle) {
  const { W, panel, label } = g, f = W - CH
  const en = s => (s - 71.2) * f / 13.8
  if (!detalle) {
    prisma(g, [[0, 0], [f, 0], [W, -CH], [W - .05, -FONDO], [0, -FONDO]], 0, H, hormigon, 0xa9a499)
    // Planta baja de placas de hormigón; el paño oeste queda bajo el vuelo.
    lienzo(g, 0, f, 0, PB, .006, 0xc9bda8, 'cemento')
    for (const y of [1.05, 2.05, 3.05, 4.15, 5.2]) panel(en(75.4), y, .012, en(79.3), .035, sombra)
    bloque(g, 0, en(79.4), 0, .62, P1 - .12, P1 + .12, hormigon)
    // Ingreso de la fundación con gradas.
    panel(en(72.4), 2.6, .014, 1.7, 4.9, 0x57534e)
    panel(en(72.4) - .42, 2.55, .02, .8, 3.9, 0x26211f)
    g.quad([en(72.4), .6, .022], [en(72.4) + .85, .6, .022], [en(72.4) + .85, 5.05, .022], [en(72.4), 4.5, .022], 0xb9ad99)
    for (let k = 0; k < 4; k++) bloque(g, en(72.4) - .75, en(72.4) + .75, 0, .5 - k * .12, k * .19, (k + 1) * .19, 0xaaa294)
    // Ventanal de doble altura y rejilla corrida.
    panel(en(76.9), 3.35, .02, 1.5, 3.5, 0x9c8a66, 'espejo')
    panel(en(77.7), .85, .02, 2.9, .5, 0x4c453d, 'malla')
    panel(en(79), 3.2, .02, .75, .55, 0x3a3c40)
    // Vitrina empapelada con el nombre del diario.
    panel(en(81.4), 1.55, .02, 2.5, 1.85, 0x2f86bd)
    vidrio(g, en(79.6), en(83.55), ANT, P1)
    vidrio(g, en(83.6), f, ANT, P1)
  } else {
    panel(en(74), 2.85, .03, 1.05, .95, 0x5fa0b8)
    label('FUNDEM-Bolivia', en(74), 3.08, .045, .95, .14, cal)
    label('FUNDACIÓN UNIDAD Y DEMOCRACIA', en(74), 2.84, .045, .95, .07, 0x1f3f55)
    label('MUNICIPAL PARA BOLIVIA', en(74), 2.72, .045, .8, .07, 0x1f3f55)
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++)
      label('Prensa', en(81.4) - .9 + i * .62, .85 + j * .36, .035, .5, .15, cal)
    label('KARLA + ALE', en(74.95), 1.75, .045, .85, .14, 0x3b3936)
    for (const x of [-.37, .37]) panel(en(76.9) + x, 3.35, .035, .05, 3.5, 0x2c2a28)
  }
  estriado(g, detalle, en(79.6), f)
  huecos(g, detalle, [[en(71.8), en(74.4)], [en(74.7), en(75.9)], [en(81.1), en(83.5)]])
  franjas(g, detalle, [[en(77.7), en(79.1)], [en(83.7), f - .1]])
  if (!detalle) {
    for (const s of [71.4, 77.5, 79.4, 83.6]) pilastra(g, en(s), s < 79 ? P1 - 1.1 : PB - .1)
    pilastra(g, f - .05)
  }
  coronacion(g, detalle, 0, f)
  medianera(g, detalle, 0, -FONDO, 0, 3)
  // Chaflán: cristal oscuro de arriba abajo, letreros y reja plegable verde.
  const c = g.plano(f, 0, W, -CH), C = c.W / 2
  if (!detalle) {
    lienzo(c, 0, c.W, 0, PB, .01, 0xc9bda8, 'cemento')
    c.panel(C, 1.5, .02, c.W - .9, 2.7, 0x2a332e)
    for (let k = 0; k < N; k++) c.panel(C, P1 + (k + .5) * PISO, .02, c.W - .3, PISO, tono(0x4a413d, 'visillo'), 'visillo')
    vidrio(c, .1, c.W - .1, ANT, P1)
    bloque(c, C - .95, C + .95, .8, .9, 3.35, 4.4, 0x35564d)
    bloque(c, C - .8, C + .8, .3, .38, 2.62, 3.05, 0xd9d2c0)
    for (const s of lados) bloque(c, C + s * (C - .12) - .16, C + s * (C - .12) + .16, 0, .4, P1, CIMA, hormigon)
  } else {
    for (let k = 0; k <= N; k++) c.panel(C, P1 + k * PISO, .035, c.W - .4, .08, oscuro)
    for (const x of [-.45, .45]) c.panel(C + x, (P1 + TOP) / 2, .034, .05, TOP - P1, oscuro)
    for (let i = 0; i < 13; i++) c.panel(C - 1.05 + i * .175, 1.4, .1, .04, 2.6, 0x3c8a63)
    for (let i = 0; i < 12; i++) for (const s of lados) c.line(C - 1.05 + i * .175, 1.4 + s * .7 - .35, C - .875 + i * .175, 1.4 + s * .7 + .35, .11, .022, 0x3c8a63)
    c.label('LA PRENSA', C, 2.9, .395, 1.4, .24, 0x2f3b36)
    c.label('PUBLICIDAD', C + .25, 2.7, .395, .75, .1, 0x2f3b36)
    // Letrero verde ilegible en todas las tomas: solo sus manchas de color.
    c.panel(C + .1, 3.95, .912, 1.55, .5, 0x8fa9a3)
    c.panel(C + .55, 3.98, .916, .5, .36, 0x4c5a58)
    c.panel(C - .35, 3.93, .916, .55, .06, 0x3f5450)
  }
  estriado(c, detalle, 0, c.W)
  coronacion(c, detalle, .1, c.W - .1)
}

// Presidente Montes: a=0 en la esquina (sur). Abscisa real −2,2–24,6.
function torreMontesSucM(g, detalle) {
  const { W, box, panel, label } = g
  const en = a => CH + (a + 2.2) * (W - CH) / 26.9
  if (!detalle) {
    prisma(g, [[CH + .1, -.02], [W, -.02], [W, -FONDO], [.12, -FONDO], [.12, -CH - .1]], 0, H, hormigon, 0xa9a499)
    lienzo(g, CH, W, 0, PB, .006, 0xcfc4b0, 'cemento')
    for (const [a0, a1] of [[-2, 3.6], [8.5, 17.8], [20.8, 24.4]]) vidrio(g, en(a0), en(a1), ANT, P1)
    // Paños sin antepecho: la entreplanta queda en sombra tras el pilar.
    for (const [a0, a1] of [[3.7, 8.4], [17.95, 20.7]]) {
      panel((en(a0) + en(a1)) / 2, 4.6, .014, en(a1) - en(a0), 3, 0x3b3c3e)
      panel((en(a0) + en(a1)) / 2, 4.5, .02, en(a1) - en(a0) - .5, 1.5, 0xa9b4ba, 'espejo')
      bloque(g, en(a0), en(a1), 0, .5, P1 - .15, P1 + .1, hormigon)
    }
  }
  for (const [a0, a1] of [[-2, 3.6], [8.5, 17.8], [20.8, 24.4]]) estriado(g, detalle, en(a0), en(a1))
  huecos(g, detalle, [[-.2, 1.9], [3.7, 7.4], [10.2, 12.4], [13.95, 16.1], [18, 20.6], [22.45, 24.2]].map(r => r.map(en)))
  franjas(g, detalle, [[-1.9, -.7], [2.2, 3.4], [7.8, 9.85], [12.6, 13.7], [16.4, 17.7], [20.95, 22.1]].map(r => r.map(en)))
  if (!detalle) for (const a of [-2.1, -.45, 2.05, 3.55, 7.6, 10, 12.5, 13.8, 16.25, 17.85, 20.75, 22.3, 24.4]) pilastra(g, en(a), a === 7.6 ? P1 - .8 : PB - .1)
  coronacion(g, detalle, CH, W)
  medianera(g, detalle, W, 0, -FONDO, 8.5)

  // Comercios de la planta baja.
  const rojo = 0xc03034, verde = 0x2f6d58
  const paleta = [0xd7453a, 0x3c6fb5, 0xeebf3a, 0xd76f9b, 0x55a06a, 0xf0ece2, 0x7a4ea0, 0x2f9fb8, 0xe07f2e]
  const tienda = (a0, a1, tile, o = {}) => hueco(g, detalle, ['t', en(a0) + .08, en(a1) - .08, .12, o.alto ?? 2.5, { tile, marco: o.marco ?? 0x55585a, tinte: 0xffffff }])
  // Juguetería: la mercadería cuelga por todo el vano.
  tienda(-.1, 2.7, 'abarrotes')
  if (!detalle) panel(en(1.3), 1.36, .031, en(2.7) - en(-.1) - .3, 2.3, 0x3a3236)
  if (!detalle) for (let i = 0; i < 110; i++) panel(en(-.1) + .2 + g.r() * (en(2.7) - en(-.1) - .4), .3 + g.r() * 2.15, .032 + i * .0006, .1 + g.r() * .16, .12 + g.r() * .18, paleta[Math.floor(g.r() * 9)])
  tienda(3.2, 6.5, 'abarrotes', { alto: 2.35, marco: verde })
  tienda(6.7, 8, 'gastronomia', { alto: 2.35, marco: verde })
  tienda(8.3, 10.7, 'ropa', { marco: verde })
  tienda(11.2, 13.4, 'oficina', { marco: verde })
  tienda(13.95, 16.85, 'celulares', { alto: 2.3, marco: verde })
  for (const [a0, a1] of [[17.6, 20.3], [20.45, 21.4], [21.6, 24.1]]) tienda(a0, a1, 'oficina', { marco: rojo })
  if (!detalle) {
    for (const [a0, a1, c, y0 = 2.55, y1 = 2.9] of [[3.2, 8, verde], [8.3, 10.7, verde], [11.2, 13.4, verde], [17.5, 21.45, rojo], [21.55, 24.15, rojo]])
      bloque(g, en(a0), en(a1), 0, .22, y0, y1, c)
    bloque(g, en(13.9), en(17), 0, .2, 2.36, 2.95, 0x2b4a76)
    bloque(g, en(13.4), en(18), .86, .98, 3.05, 3.95, 0x24538f)
    panel((en(13.4) + en(18)) / 2, 3.12, .986, en(18) - en(13.4) - .1, .14, 0xeef0f2)
    // Nevera del snack y peluches a la puerta de la juguetería.
    box(en(4.2), .55, .36, 1.25, 1, .42, 0xe9ecec)
    // Carteles perpendiculares: FUNDEM en alto y el snack sobre la marquesina.
    bloque(g, en(5.4) - .07, en(5.4) + .07, .9, 4.7, 6.6, 8, 0x3b9ab5)
    bloque(g, en(6.6) - .06, en(6.6) + .06, .9, 2.8, 3.35, 4.45, 0xe9ecef)
    bloque(g, en(17.25) - .06, en(17.25) + .06, .5, .95, 4.5, 7.4, 0x7ab4d8)
  } else {
    label('SICOP', en(15.1), 3.66, .995, 1.9, .42, cal)
    label('COMPUTADORAS', en(15.1), 3.31, .995, 1.8, .16, cal)
    for (const [i, m] of ['VAIO', 'lenovo', 'TOSHIBA', 'acer', 'DELL', 'hp'].entries()) label(m, en(13.95) + .1 + i * .52, 3.12, .998, .42, .09, i === 2 ? 0xc0392f : 0x2b3f66)
    label('SICOP', en(14.7), 2.72, .215, 1.2, .3, cal)
    label('VENTA Y REPARACIÓN', en(16.15), 2.78, .215, .95, .09, cal)
    label('CRÉDITOS', en(16.15), 2.46, .215, .7, .11, cal)
    label('INTERNET', en(13.65), 1.6, .04, 1.3, .16, cal, 0, Math.PI / 2)
    panel(en(13.65), 1.6, .03, .26, 1.8, 0x2b4a76)
    for (const s of lados) {
      const t = -s * Math.PI / 2
      label('FUNDEM - BOLIVIA', en(5.4) + s * .085, 7.55, 2.8, 3.4, .36, cal, t)
      label('FUNDACIÓN UNIDAD Y DEMOCRACIA', en(5.4) + s * .085, 7.12, 2.8, 3.2, .17, 0x173b52, t)
      label('MUNICIPAL PARA BOLIVIA', en(5.4) + s * .085, 6.86, 2.8, 2.4, .17, 0x173b52, t)
      label('SNACK', en(6.6) + s * .075, 4.24, 1.85, .7, .17, 0x24479a, t)
      label('SANTA TERESA', en(6.6) + s * .075, 3.95, 1.85, 1.7, .24, 0xc23a34, t)
      label('SALTEÑAS', en(6.6) + s * .075, 3.68, 1.85, 1.1, .17, 0xe08a2c, t)
      label('PUKAS', en(6.6) + s * .075, 3.47, 1.85, .7, .14, 0xc23a34, t)
    }
    for (const a of [-.1, 13.9]) for (let i = 0; i < 5; i++) panel(en(a) + .1 + i * .06, 1.35, .13, .025, 2.4, 0x2f7a5c)
    // Rejas rojas extensibles de los tres locales del norte.
    for (const [a0, a1] of [[17.6, 20.3], [21.6, 24.1]]) for (let a = en(a0) + .15; a < en(a1); a += .2) panel(a, 1.3, .115, .026, 2.35, rojo)
    for (let i = 0; i < 16; i++) box(en(.1) + (i % 8) * .27, .55 + Math.floor(i / 8) * 1.35, .2, .22, .3, .2, paleta[(i * 5) % 6])
  }
}

export const fachadasTorreFundem = { torreSucreSucM, torreMontesSucM }
