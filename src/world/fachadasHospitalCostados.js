import { cuatroAguas, dosAguas, volumen } from './colegiosPiezas'
import { caja, hoja, tinte, vano } from './piezasBolivarEste'
import { garabato } from './potosiNorteCasas'
import { blanco, chapaRoja, lienzo, menta, nogal, ocre, silleria, terreno, tramo, zocaloCuesta } from './piezasHospital'

// Hospital General San Juan de Dios: Tarija, 6 de Octubre y la vía de atrás.
// Alturas en cotas absolutas; s en metros sobre cada calle.
const cielo = 0x3f4a55

function bajante(g, detalle, a, y1, c, d = .1) {
  if (detalle) { g.line(a, y1, a, terreno(g, a, d) + .3, d, .1, c); g.box(a, y1 - .1, d, .2, .16, .16, tinte(c, .85)) }
}
// Calvas del revoque: hiladas de ladrillo de borde irregular entre un cerco
// de mortero claro.
function calva(g, a0, a1, y0, y1, c = 0xa87a62) {
  const m = (a0 + a1) / 2, r = (a1 - a0) / 2, n = Math.max(3, Math.round((y1 - y0) / .1)), h = (y1 - y0) / n
  let i = .8, d = .8
  for (let k = 0; k < n; k++) {
    const e = Math.sqrt(1 - Math.min(.92, Math.abs((k + .5) / n * 2 - 1)) ** 2.4)
    i = Math.max(.25, Math.min(1, i + (g.r() - .5) * .34)); d = Math.max(.25, Math.min(1, d + (g.r() - .5) * .34))
    const p = m - r * i * e, q = m + r * d * e, y = y0 + (k + .5) * h
    if (q - p < .12) continue
    g.panel((p + q) / 2, y, .014, q - p, h + .004, tinte(0xb9a58c, .92 + .14 * g.r()))
    for (let x = p + .05 + .12 * (k % 2); x < q - .1; x += .27) if (g.r() < .86) g.panel(Math.min(x + .125, q - .08), y, .017, Math.min(.25, q - x), h * .74, tinte(c, .84 + .34 * g.r()))
  }
}

// Tarija: s=0 en Arce y s=115,9 en San Felipe.
const altasOcre = [[65.8, 1], [70.3, 1], [72.3, .8], [76.6, 1], [81.2, 1], [83.6, 1.05], [86.6, .74, 1], [88, 1.05], [89.4, .74, 1], [91.5, 1.05], [93.5, 1], [96.8, 1.1], [101.5, 1], [104, 1], [107.5, 1]]
const bajasOcre = [[88.3, 1.05, 5.05, 6.05], [91.8, .9, 5.15, 6.2], [93.7, 1.05, 5, 6], [97, 1.05, 4.45, 6], [104, 1, 4.75, 6.05], [107.6, 1, 4.75, 6]]
const paresPabellon = [6.8, 8.7, 10.4, 12.4, 14.4, 17, 18.7, 21, 22.7, 24.8, 29.2, 30.9, 38.6, 40, 41.5, 43.1, 44.6]
function tarijaHosS(g, detalle) {
  const { s0, S, dentro, corta } = tramo(g), { panel, box, quad, line, frame } = g
  const paño = (a, b, hacer) => { const [p, q] = corta(a, b); if (q - p > .05) hacer(p, q) }
  if (!detalle) {
    // Muro de adobe y piedra que cierra el patio junto a la terraza.
    paño(0, 3.5, (p, q) => { volumen(g, p, q, -.02, -.5, 6, 15.6, 0x9d8a70); lienzo(g, p, q, 15.6, 0x9d8a70, { tile: 'estuco' }); silleria(g, p, q, 13.6, { c: 0x9b8871 }); caja(g, p, q, 15.6, 15.72, -.55, .06, 0x7d6b55) })
    // Pabellón moderno: losa, pilastras y dos filas de ventanas.
    for (const [a, b, h, c] of [[3.5, 37, 14.2, 7.6], [37, 45.7, 12.7, 6]]) paño(a, b, (p, q) => {
      volumen(g, p, q, -.02, -10.3, 3, h - .15, blanco); lienzo(g, p, q, h, 0xeeece5)
      zocaloCuesta(g, p, q, 0xbd9d86, { cota: c + .95, alto: .5 })
      caja(g, p, q, h, h + .24, -.3, .5, 0x8f9391); quad([p, h + .24, .5], [q, h + .24, .5], [q, h + 1.5, -5.2], [p, h + 1.5, -5.2], 0xcfd1cc); quad([q, h + .1, -10.5], [p, h + .1, -10.5], [p, h + 1.5, -5.2], [q, h + 1.5, -5.2], 0xbfc1bc)
      for (const x of [p, q]) quad([x, h, .3], [x, h, -10.3], [x, h + 1.5, -5.2], [x, h + 1.5, -5.2], blanco)
      caja(g, p, q, h - 3.05, h - 2.85, 0, .09, 0xe6e3da)
    })
    // Cuerpo antiguo, blanco y luego ocre, sobre el zócalo de sillares grises.
    for (const [a, b, h, c] of [[45.7, 63.9, 11.75, 0xe5e0d5], [63.9, 106.9, 11.6, ocre]]) paño(a, b, (p, q) => {
      volumen(g, p, q, -.02, -9.6, 1, h - .1, c); dosAguas(g, p, q, .3, -9.6, h, 1.7, 0x86584a, { vuelo: .02, hastial: tinte(c, .9) }); caja(g, p, q, h - .06, h + .1, -.2, .34, 0x6e4c42)
    })
    paño(45.7, 63.9, (p, q) => lienzo(g, p, q, 11.75, 0xe5e0d5, { y0: 7, tile: 'estuco' }))
    paño(63.9, 113.5, (p, q) => lienzo(g, p, q, 11.6, ocre, { y0: 7, tile: 'estuco' }))
    paño(106.9, 113.5, (p, q) => caja(g, p, q, 11.6, 11.76, -.2, .1, 0xb79a72))
    paño(45.7, 113.5, (p, q) => { lienzo(g, p, q, 7, 0x9f9d95, { d: .02 }); caja(g, p, q, 6.95, 7.1, 0, .1, 0xaaa597) })
  } else {
    paño(0, 3.5, (p) => { panel(S(1.6), 14.6, .04, 1.1, .7, 0x3f7d55); for (const y of [14.75, 14.6, 14.45]) panel(S(1.6), y, .045, .85, .06, 0xdbe5dc) })
    paño(45.7, 113.5, (p, q) => { for (let a = p; a < q - 1; a += 3.4) garabato(g, a + g.r(), a + 1.8 + g.r(), Math.min(6.3, terreno(g, a, 0) + 1.5), [0x4b4b4d, 0x5e5a58, 0x8a4a48][Math.floor(g.r() * 3)], .034) })
    // Manchas y juntas del zócalo de cemento.
    paño(45.7, 113.5, (p, q) => { for (let k = 0, n = (q - p) * 2.2; k < n; k++) { const x = p + .4 + g.r() * (q - p - .8), y = terreno(g, x, 0); panel(x, y + (7 - y) * g.r() * .92 + .1, .024 + k * .00004, .3 + .9 * g.r(), .1 + .5 * g.r() ** 2, tinte(0x9f9d95, .84 + .26 * g.r())) } for (let a = p + 1.6; a < q; a += 2.6 + g.r()) line(a, terreno(g, a, 0) + .1, a + (g.r() - .5) * .2, 6.9, .027, .02, 0x86847d); line(p, 5.9, q, 5.9, .027, .02, 0x8a8881) })
    for (const [a, b, y, k] of [[6, 7.6, 11.2, 0], [10, 11.6, 11.05, 0], [12.2, 13.6, 11.1, 0], [14.2, 15.6, 11.2, 0], [17, 18.2, 10.75, 0], [18.8, 20, 10.9, 0], [32, 36.4, 8.9, 1]]) if (dentro(a) && dentro(b)) garabato(g, S(a), S(b), y, 0x46464a, .03)
    for (const [a, b, y0, y1] of [[63.9, 65.6, 7.2, 8.2], [70.5, 73.5, 7.3, 8.1], [79, 80.8, 7.3, 9.6], [85.4, 87.2, 7.2, 9.8], [89.5, 91, 9.2, 10.2], [94.8, 96.4, 9.4, 11.3], [98.6, 100.4, 7.4, 9.7], [102.4, 103.6, 7.4, 10], [71, 73, 10.6, 11.2]]) paño(a, b, (p, q) => calva(g, p, q, y0, y1))
    for (const [a, b] of [[46, 48], [52.6, 54], [56, 57], [61.6, 63.8]]) paño(a, b, (p, q) => calva(g, p, q, 7.2, 8.4, 0xb6a78f))
    for (const [a, b] of [[27, 31], [33, 37], [38, 45.6], [3.6, 9]]) paño(a, b, (p, q) => { for (let k = 0; k < 16; k++) { const x = p + g.r() * (q - p); panel(x, terreno(g, x, 0) + .3 + g.r() * 1.3, .034, .3 + .5 * g.r(), .12 + .2 * g.r(), [0xd8d3c8, 0xa9907c, 0xc8b19c][k % 3]) } })
    // Chorretes de óxido bajo los canalones.
    for (const [a, y1, y0] of [[26.8, 12, 8.6], [45.6, 8.4, 6.4], [56, 8, 7]]) if (dentro(a)) line(S(a), y1, S(a) + .08, y0, .033, .15, 0xb8907a)
  }
  for (const s of paresPabellon) if (dentro(s)) {
    const alto = s < 37 ? 14.2 : 12.7, x = S(s), suelo = terreno(g, x, 0) + .45, b = s < 9 ? .8 : .68
    vano(g, detalle, x - b, x + b, alto - 2.6, alto - 1.1, nogal, { tile: 'visillo', hojas: 2, reja: 0x4c3a33 })
    if (!detalle) box(x, alto - 2.67, .14, 2 * b + .34, .15, .28, 0xece9df)
    const y0 = Math.max(suelo, alto - 5.3), y1 = alto - 3.8
    if (y1 - y0 > .4) { vano(g, detalle, x - b, x + b, y0, y1, nogal, { tile: 'cristal', hojas: 2, reja: 0x3c302b }); if (detalle) for (const u of [-.35, 0, .35]) g.ring(x + u * b * 1.6, (y0 + y1) / 2, .16, .12, .16, .018, 0x3c302b, 6) }
  }
  // Pilastras del pabellón y resalte con vidrio de bloque.
  if (!detalle) {
    for (const s of [3.7, 7.8, 9.5, 11.4, 13.4, 15.7, 17.9, 19.9, 21.9, 23.7, 25.9, 28.2, 30, 31.7, 33.6, 35.3, 36.9, 37.8, 39.3, 40.8, 42.3, 43.9, 45.5]) if (dentro(s)) { const h = s < 37 ? 14.2 : 12.7; caja(g, S(s) - .2, S(s) + .2, h - 5.3, h, 0, .16, 0xf6f5f0) }
    for (const s of [34.4, 36.1]) if (dentro(s)) { panel(S(s), 12.35, .03, 1.3, 1.5, cielo, 'cristal'); panel(S(s), 9.65, .03, 1.35, 1.5, 0xa9b8b6) }
  } else for (const s of [34.4, 36.1]) if (dentro(s)) { frame(S(s), 12.35, .08, 1.3, 1.5, nogal, .06, .08); for (let k = 0; k <= 7; k++) { panel(S(s) - .67 + 1.34 * k / 7, 9.65, .04, .02, 1.5, 0x7f8c8a); panel(S(s), 8.9 + 1.5 * k / 7, .041, 1.34, .02, 0x7f8c8a) } }
  for (const s of [48.6, 55, 59.3]) if (dentro(s)) vano(g, detalle, S(s) - .52, S(s) + .52, 8, 9.9, nogal, { tile: 'cristal', hojas: 2 })
  for (const [s, b, lama] of altasOcre) if (dentro(s)) {
    vano(g, detalle, S(s) - b / 2, S(s) + b / 2, 7.8, 9.5, nogal, { tile: lama ? 'espejo' : 'cristal', hojas: lama ? 1 : 2 })
    if (detalle && lama) for (let k = 1; k < 9; k++) panel(S(s), 7.8 + 1.7 * k / 9, .12, b, .05, 0x8c8f8c)
  }
  for (const [s, b, y0, y1] of bajasOcre) if (dentro(s)) {
    vano(g, detalle, S(s) - b / 2, S(s) + b / 2, y0, y1, 0xe9e8e0, { tile: s === 97 ? 'verde' : 'cristal', hojas: 2, reja: 0xf2f1ec })
  }
  for (const s of [50, 53.6, 60.7, 62.6, 64.8, 71.6, 73.8, 75.5, 80, 98.4, 100.2, 102.7]) if (dentro(s)) vano(g, detalle, S(s) - .2, S(s) + .2, 8.5, 9.1, 0x7d6b5b, { tile: 'cristal', hojas: 1 })
  for (const [s, c] of [[4, 0x9f9c92], [11.7, 0x9f9c92], [20.2, 0x9f9c92], [26.8, 0x9a5a45], [37.2, 0xa9aba6], [45.7, 0x9a5a45], [50.8, 0x8d8a82], [55.8, 0x8d8a82], [63.9, 0x54463e], [74.5, 0x54463e], [85.6, 0x6b5143], [94.7, 0x54463e], [99.8, 0xe7e5de], [102.2, 0xe7e5de]]) if (dentro(s)) bajante(g, detalle, Math.max(.1, S(s)), s < 37 ? 14.2 : s < 45 ? 12.7 : 11.6, c)
}

// 6 de Octubre: s=0 en San Felipe. El pabellón menta de tres ejes y el de
// Emergencias, medidos en oblicuo desde el cruce.
function octubreHosS(g, detalle) {
  const { W, panel, box, line } = g, r = 2.4
  if (!detalle) {
    volumen(g, r, W, -.02, -8, 2, 11.2, menta); volumen(g, r, 7.6, -.02, -2.4, 2, 11.2, menta)
    lienzo(g, r, W, 11.5, menta); zocaloCuesta(g, r, W, 0x6f3d32, { alto: .95 })
    g.quad([7.6, 11.2, -.2], [W, 11.2, -.2], [W, 10.9, -8], [7.6, 10.9, -8], chapaRoja)
    caja(g, r, W, 10.36, 10.5, 0, .1, 0xd9ebe5); caja(g, r, W, 11.46, 11.58, -.22, .08, 0xc9ddd6); caja(g, r, r + .28, 4, 11.5, 0, .05, 0xe9f2ee)
    for (const a of [8.85, 13, 14.7]) caja(g, a - .1, a + .1, 5, 10.36, 0, .06, tinte(menta, .93)); caja(g, W - .3, W, 5, 11.5, 0, .08, tinte(menta, .95))
  } else {
    line(13, 11.5, 13, 4.8, .12, .1, 0x8a7a70); calva(g, 14.9, 15.6, 8.2, 9.15); panel(4.9, 8.2, .02, .5, .24, 0xc8e0d8)
    for (let k = 0; k < 22; k++) panel(3 + g.r() * (W - 3.6), 5.8 + g.r() * 5, .012, .2 + g.r() * .6, .06 + .1 * g.r(), tinte(menta, .93 + .13 * g.r()))
    for (let k = 0; k < 12; k++) { const x = 3 + g.r() * (W - 3.6); panel(x, terreno(g, x, 0) + .2 + .6 * g.r(), .03, .3, .08, 0x9a6a5c) }
    line(r, 10.2, W, 10.05, .16, .03, 0x2b2c2e); line(r, 9.95, W, 9.9, .18, .025, 0x2b2c2e)
  }
  for (const [a, b, y0, y1, c] of [[6.4, 1.05, 8.95, 10.2, nogal], [12, .95, 9, 10.2, 0xcdb74a], [17.7, .9, 9, 10.2, 0xcdb74a]]) vano(g, detalle, a - b / 2, a + b / 2, y0, y1, c, { tile: 'visillo', hojas: 2, d: .035 })
  for (const [a, b, y0, y1] of [[6.4, 1.15, 5.85, 7.9], [12, 1, 6.35, 7.9], [17.7, .95, 6.1, 7.95]]) vano(g, detalle, a - b / 2, a + b / 2, y0, y1, nogal, { tile: 'cristal', hojas: 2, reja: 0x3f2d27, d: .035 })
}

function emergenciasHosS(g, detalle) {
  const { s0, s1, S, dentro } = tramo(g), { W, box, panel, plano, label, flag } = g, h = 12.0
  if (!detalle) {
    volumen(g, 0, W, -.02, -6.8, 2, h - .1, menta); lienzo(g, 0, W, h, menta); zocaloCuesta(g, 0, W, 0x6f3d32, { cota: 6.25, alto: .75 })
    caja(g, 0, W, h, h + .22, -.3, .55, 0x8c7f78); g.quad([0, h + .22, .55], [W, h + .22, .55], [W, h + 1.1, -6.9], [0, h + 1.1, -6.9], 0xdfe0dc)
    caja(g, 0, W, h - 3.2, h - 3.02, 0, .08, 0xd9ebe5)
    const f = plano(W, -6.8, 0, -6.8); lienzo(f, 0, f.W, h + 1.05, menta)
    if (s0 < 21) { caja(g, .1, .24, 5, h, .05, .18, 0x9a8d84) }
  }
  // Pares de ventanas entre pilastras, sobre el zócalo granate.
  for (let k = 0; k < 11; k++) {
    const e = 21 + k * 4.2
    for (const s of [e + 1, e + 2.75]) if (dentro(s) && s < 65.4) {
      const x = S(s), y0 = Math.max(6.4, terreno(g, x, 0) + .85)
      vano(g, detalle, x - .5, x + .5, 9.3, 10.8, nogal, { tile: 'cristal', hojas: 2, d: .035 })
      if (k || s > 22.5) vano(g, detalle, x - .5, x + .5, y0, 7.95, nogal, { tile: 'visillo', hojas: 2, reja: 0x3f2d27, d: .035 })
    }
    if (!detalle) for (const s of [e, e + 1.88]) if (dentro(s) && s > s0 + .3) caja(g, S(s) - .16, S(s) + .16, terreno(g, S(s), 0) + .6, h, 0, .18, 0xc3e2d9)
  }
  if (dentro(21.8)) {
    const x = S(21.9)
    hoja(g, detalle, x - .5, x + .5, 7.4, 0x4a2b27, { y0: terreno(g, x) + .14, d: .05, hojas: 2 })
    if (!detalle) { box(x + 1.6, 9.02, .6, .09, .09, 1.3, 0x5b5d5e); box(x + 1.6, 8.4, 1.3, .05, 1.05, 2.1, 0xf3f3ef); caja(g, x - .4, x + .5, 8.75, 8.86, .1, .2, 0xe9e6d2) }
    else {
      // Rótulo de dos caras sobre la acera y la tricolor bajo el alero.
      for (const [q, z] of [[1.57, -1], [1.63, 1]]) {
        const l = z < 0 ? plano(x + q, .25, x + q, 2.35) : plano(x + q, 2.35, x + q, .25)
        l.ring(1.05, 8.4, .012, .5, .34, .03, 0xc3c7c8, 18); l.label('EMERGENCIAS', 1.05, 8.4, .02, 1.95, .42, 0x20232a)
      }
      for (const [j, c] of [0xc22b32, 0xf2c230, 0x1e7d4b].entries()) for (let i = 0; i < 8; i++) {
        const y = (u, t) => 8.62 - .32 * (1 - Math.abs(2 * u - 1)) - t * 1.05, a = i / 8, b = (i + 1) / 8, p = (u) => .2 + .05 * Math.sin(u * 14)
        g.quad([x - .75 + 1.5 * a, y(a, (j + 1) / 3), p(a)], [x - .75 + 1.5 * b, y(b, (j + 1) / 3), p(b)], [x - .75 + 1.5 * b, y(b, j / 3), p(b)], [x - .75 + 1.5 * a, y(a, j / 3), p(a)], c)
      }
    }
  }
}

// Desde aquí no hay panorámicas: volúmenes y cubiertas del satélite, fachada
// sobria con los mismos zócalos y carpintería que los pabellones medidos.
function bloqueHosS(g, detalle) {
  const { W, quad } = g, { h, techo, sube = 1.4, fondo = 9, color = 0xe7e1d2, plantas = 2, zoc = 0x6f3d32, paso = 3.4, ancho = 1.2, forma = 'cuatro', recorte = 0, ciego, porton } = g.p.bloque
  const n = Math.max(1, Math.floor((W - 1) / paso)), e = (W - n * paso) / 2
  if (!detalle) {
    volumen(g, 0, W - recorte, -.02, -fondo, Math.min(terreno(g, 0, -fondo), terreno(g, W, -fondo), terreno(g, 0, 0), terreno(g, W, 0)) - .5, h - .05, color); lienzo(g, 0, W, h, color); zocaloCuesta(g, 0, W, zoc, { alto: .8 })
    caja(g, 0, W, h - .02, h + .16, -.2, .36, 0x9a958c)
    if (forma === 'cuatro') cuatroAguas(g, 0, W - recorte, 0, -fondo, h + .1, sube, techo)
    else if (forma === 'dos') dosAguas(g, 0, W - recorte, 0, -fondo, h + .1, sube, techo, { vuelo: .3, hastial: color })
    else quad([0, h + .14, .35], [W, h + .14, .35], [W - recorte, h + sube, -fondo], [0, h + sube, -fondo], techo)
    for (let i = 0; i <= n; i++) caja(g, Math.max(0, e + i * paso - .14), Math.min(W, e + i * paso + .14), terreno(g, e + i * paso, 0) + .5, h, 0, .12, tinte(color, 1.05))
  }
  for (let i = 0; i < n; i++) {
    const x = e + (i + .5) * paso, suelo = terreno(g, x, 0)
    if (porton === i) { hoja(g, detalle, x - 1.4, x + 1.4, suelo + 2.9, 0x5b6a62, { y0: suelo + .08, tile: 'cochera', hojas: 4 }); continue }
    for (let k = 0; k < plantas; k++) {
      const y1 = h - .85 - k * 2.9, y0 = Math.max(y1 - (ciego ? .75 : 1.4), suelo + .95)
      if (y1 - y0 > .5) vano(g, detalle, x - ancho / 2, x + ancho / 2, y0, y1, nogal, { tile: k ? 'visillo' : 'cristal', hojas: ciego ? 3 : 2, reja: k === plantas - 1 ? 0x3f2d27 : undefined })
    }
  }
  if (detalle) for (let k = 0; k < W; k++) { const x = .4 + g.r() * (W - .8); g.panel(x, terreno(g, x, 0) + 1 + g.r() * 2.2, .012, .3 + .5 * g.r(), .08 + .12 * g.r(), tinte(color, .9 + .16 * g.r())) }
}

// Muro del patio de ambulancias y muro alto sobre la terraza de Tarija.
function muroHosS(g, detalle) {
  const { W, panel } = g, { alto = 2.6, color = 0xe9e4d8, porton, piedra } = g.p.muro, n = Math.max(1, Math.round(W / 5.4))
  for (let i = 0; i < n; i++) {
    const a = W * i / n, b = W * (i + 1) / n, y = Math.max(terreno(g, a, 0), terreno(g, b, 0)) + alto, m = (a + b) / 2, s = terreno(g, m, 0)
    if (porton === i) {
      hoja(g, detalle, a + .5, b - .5, y - .35, 0x5b6a62, { y0: s + .06, tile: 'cochera', hojas: 6 })
      if (!detalle) for (const x of [a + .22, b - .22]) caja(g, x - .24, x + .24, s - .6, y + .15, -.3, .12, tinte(color, .94))
      continue
    }
    if (!detalle) {
      caja(g, a, b, s - 1.5, y, -.3, 0, color); lienzo(g, a, b, y, color, { d: .01, tile: 'estuco' }); if (piedra) silleria(g, a, b, y - 1.1, { d: .02, c: 0x9b8871 })
      caja(g, a, b, y, y + .12, -.36, .08, 0xb5a893); caja(g, a - .14, a + .14, s - .5, y + .22, -.34, .08, tinte(color, .95))
    } else if (g.r() < .6) garabato(g, a + .8, a + 2.6, s + 1.3, 0x55534f, .03)
  }
}

export const fachadasHospitalCostados = { tarijaHosS, octubreHosS, emergenciasHosS, bloqueHosS, muroHosS }
