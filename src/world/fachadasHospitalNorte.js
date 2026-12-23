import { laguna, parche } from './desconche'
import { dosAguas, volumen } from './colegiosPiezas'
import { caja, hoja, recuadro, tinte, vano } from './piezasBolivarEste'
import { garabato } from './potosiNorteCasas'
import { plancha } from './generoCalle'
import { sobreMuro } from './surtidoTiendas'
import { blanco, cercaMalla, cipresRedondo, chapaRoja, esquinaCurva, granate, hormigon, jardinera, lienzo, menta, nogal, ocre, silleria, sillar, sobre, solado, terreno, tramo, zocaloCuesta } from './piezasHospital'

// Hospital General San Juan de Dios, frente a San Felipe: dos alas en línea
// municipal y el cuerpo principal retirado tras el jardín. Las alturas son
// cotas absolutas (ver piezasHospital.js y fuentes-centro.md).
const cornisa = 7.0, remate = 11.7, alero = 12.0

// Ala este, junto a Tarija: planta baja de sillería y torreón de entrada.
// a=0 en la esquina redondeada, a=16 en el jardín.
function alaEsteHosS(g, detalle) {
  const { W, panel, label, line, quad, frame, box, ring, plano } = g, S = (x) => x * W / 16
  const t0 = S(6.85), t1 = S(8.95), x = (t0 + t1) / 2, d0 = -9.5
  if (!detalle) {
    volumen(g, 2.4, W, -.02, d0, 1, remate - .5, blanco); volumen(g, .3, 2.4, -2.4, d0, 1, remate - .5, ocre)
    lienzo(g, 2.4, W, remate, blanco, { y0: cornisa }); silleria(g, 2.4, W, cornisa)
    // El remate cae desde el torreón hacia el jardín.
    quad([t1, remate, .01], [W, remate - .1, .01], [W, remate + .1, .01], [t1, remate + .75, .01], blanco)
    esquinaCurva(g, 2.4, -1, (l) => {
      lienzo(l, 0, l.W, remate, ocre, { y0: cornisa, tile: 'estuco' }); silleria(l, 0, l.W, cornisa)
      caja(l, 0, l.W, cornisa - .08, cornisa + .12, 0, .14, 0xc9bda8); caja(l, 0, l.W, remate - .02, remate + .12, 0, .1, 0xb79a72)
    })
    caja(g, 2.4, W, cornisa - .08, cornisa + .12, 0, .16, 0xd3cabb); caja(g, 2.4, t0, remate, remate + .12, -.2, .1, 0xe3e0d8); caja(g, t1, W, remate + .06, remate + .16, -.2, .08, 0xe3e0d8)
    // Torreón y cubierta de chapa a dos aguas con el hastial al frente.
    caja(g, t0, t1, cornisa, 13.2, -2.6, .16, 0xefeee8); caja(g, t0 - .06, t1 + .06, 13.2, 13.32, -2.7, .24, 0xd9d6cd)
    dosAguas(g, .5, W - .1, -.4, d0, remate - .3, 1.9, chapaRoja, { paralela: false, vuelo: .1, hastial: 0xa06a55 })
    // Costado que mira al jardín.
    const c = plano(W, 0, W, d0)
    lienzo(c, 0, c.W, remate, 0xd9c49b, { y0: cornisa }); silleria(c, 0, c.W, cornisa, { c: tinte(sillar, .92) }); caja(c, 0, c.W, cornisa - .08, cornisa + .1, 0, .12, 0xcfc6b6)
    // Marquesina y rótulo.
    caja(g, t0 - .45, t1 + .45, 6.98, 7.14, 0, 1.25, 0xcfcbc2)
    panel(x, 6.42, .12, 2.1, .98, 0x223c57); box(x, 6.42, .06, 2.16, 1.04, .1, 0x2b2f35)
    caja(g, S(14.6), W + 1.5, terreno(g, W, 1) - .3, terreno(g, W, 1) + 2.05, .35, 1.6, 0x244f9a); caja(g, S(14.5), W + 1.6, terreno(g, W, 1) + 2.05, terreno(g, W, 1) + 2.15, .25, 1.8, 0x1f4486)
    // Tubo de ventilación.
    box(S(9.5), 6.45, .03, .34, .34, .06, 0x3b3733)
  } else {
    label('HOSPITAL GENERAL', x, 6.7, .13, 1.96, .24, 0xe8a52f); label('San Juan de Dios', x, 6.43, .13, 1.2, .15, 0xe9e4d2)
    label('ÁREA DE', x, 6.22, .13, .8, .14, 0xe8a52f); label('INFLUENCIA', x, 6.05, .13, 1.1, .14, 0xe8a52f)
    // Letrero de la esquina, pintadas y sus parches de cal.
    for (const [a, y, b, h] of [[6.25, 3.95, .95, .42], [5.95, 3.55, 1.1, .36], [6.6, 3.28, .8, .3]]) panel(S(a), y, .03, b, h, 0xdedad0)
    label('VIVA', S(5.2), 4.05, .032, .62, .26, 0x4a4648, 0, -.04); label('EL CARNAVAL', S(6.05), 3.62, .034, 1.35, .25, 0x4a4648, 0, .03)
    panel(S(5.8), 5.35, .035, .5, .24, 0x5d7a6e)
    garabato(g, S(10.2), S(11.2), 4.2, 0x6d6a66, .035)
    // Caseta azul de plancha nervada: dos hojas al frente, costados y techo.
    const pie = terreno(g, W, 1), k0 = S(14.6), k1 = W + 1.5, km = (k0 + k1) / 2, m = sobreMuro(g), azul = 0x2a55a2
    for (const [a, b] of [[[k0, 1.606], [km, 1.606]], [[km, 1.606], [k1, 1.606]], [[k0 - .006, .35], [k0 - .006, 1.6]], [[k1 + .006, 1.6], [k1 + .006, .35]]]) for (const [y0, y1] of [[.06, 1.16], [1.16, 2.05]]) plancha(m, a, b, pie + y0, pie + y1, azul, { paso: .15 })
    for (const y of [.55, 1.6]) m.caja(km, pie + y, 1.65, .3, .05, .03, 0x23262b)
    m.caja(km + .02, pie + 1.05, 1.655, .07, .09, .035, 0xb9a45a)
    line(2.5, 11.5, 2.5, 3, .1, .12, 0x9a6b52); line(2.4, 7.25, W, 7.3, .2, .03, 0x2c2c2c); line(2.4, 7.4, W, 7.18, .22, .025, 0x2c2c2c)
    ring(S(9.5), 6.45, .07, .13, .13, .04, 0x9d9a94, 12)
    for (const [a0, a1, y0, y1] of [[2.6, 3.4, 7.3, 8.2], [10.5, 11.2, 9.9, 10.6], [14.6, 15.6, 7.3, 7.9]]) laguna(g, g.r, (S(a0) + S(a1)) / 2, (y0 + y1) / 2, S(a1) - S(a0), y1 - y0, 0xd6cdbd, .012)
  }
  // Vanos: puerta vidriada en arco, ventana en arco, altas de nogal.
  arco(g, detalle, S(3.65), S(4.75), 3.0, 6.3, 0xe9e9e4, true); arco(g, detalle, S(11.75), S(13.05), 3.7, 6.2, 0xf1f1ec)
  for (const a of [4.2, 12.4]) { vano(g, detalle, S(a) - .52, S(a) + .52, 8.0, 10.05, nogal, { tile: 'cristal', hojas: 2, d: .03 }); recuadro(g, S(a) - .52, S(a) + .52, 8, 10.05, .1, 0xddd8cb, .07); if (!detalle) box(S(a), 7.93, .13, 1.4, .14, .28, 0xe3dfd4) }
  for (const a of [6.25, 9.55]) vano(g, detalle, S(a) - .17, S(a) + .17, 8.5, 9.05, 0x6b5a4c, { tile: 'cristal', hojas: 1, d: .03 })
  hoja(g, detalle, x - .5, x + .5, 5.8, granate, { y0: terreno(g, x) + .14, d: .05, hojas: 2 })
  // Vidriera del hueco de escalera.
  if (!detalle) { panel(x, 10, .17, 1, 4.7, 0x2d2a27); panel(x, 10, .18, .86, 4.55, 0xffffff, 'cristal') }
  else { for (let k = 1; k < 4; k++) panel(x - .43 + .86 * k / 4, 10, .2, .05, 4.55, 0xb9a98a); for (let k = 0; k <= 13; k++) panel(x, 7.73 + 4.55 * k / 13, .2, .9, .05, 0xb9a98a); frame(x, 10, .24, .9, 4.6, 0xcfc4ab, .07, .1) }
}

// Vano de arco rebajado con reja blanca entre a0 y a1.
function arco(g, detalle, a0, a1, y0, y1, c, puerta) {
  const { panel, arch, box } = g, x = (a0 + a1) / 2, r = (a1 - a0) / 2, ya = y1 - .32
  if (!detalle) {
    panel(x, (y0 + ya) / 2, .035, a1 - a0, ya - y0, 0xffffff, 'cristal'); arch(x, ya, .05, r, .32, .1, 0xa8987f, 0x3b4148, 10, .02)
    if (puerta) panel(x, y0 + .55, .05, a1 - a0, 1.1, 0xe9e9e4)
    box(x, y0 - .06, .1, a1 - a0 + .3, .14, .22, 0xc9bda8)
    return
  }
  const alto = puerta ? y0 + 2.15 : ya
  for (let k = 0; k <= 8; k++) panel(a0 + (a1 - a0) * k / 8, (y0 + (puerta ? 1.1 : 0) + alto) / 2, .09, .028, alto - y0 - (puerta ? 1.1 : 0), c)
  for (const f of puerta ? [.52, .75, 1] : [.05, .35, .65, 1]) panel(x, y0 + (alto - y0) * f, .092, a1 - a0, .05, c)
  for (const a of [a0, x, a1]) panel(a, (y0 + ya) / 2, .07, .06, ya - y0, c)
}

// Jardín y cuerpo principal en dos predios. t=0 junto al ala este.
const L = 65.3
const ventanas = [1.9, 5.4, 9.05, 12.7, 16.2, 19.5, 23.1, 26.7, 37.6, 40.9, 44, 47.1, 50.2, 53.1, 56, 59.1, 62.2]
const piso = 6.2, ramaIni = 13.2, ramaFin = 28.4
function cuerpoHosS(g, detalle) {
  const { s0, s1, S, dentro, corta } = tramo(g), { box, panel, label, quad, line, ring } = g, f = g.plano(0, -9.5, g.W, -9.5)
  const D = -9.5
  if (!detalle) {
    volumen(f, 0, f.W, -.02, -10.4, 1.5, alero - .1, blanco)
    lienzo(f, 0, f.W, alero, blanco, { y0: piso }); silleria(f, 0, f.W, piso - .1)
    caja(f, 0, f.W, piso - .12, piso + .02, 0, .1, 0xcfc8b9)
    // Alero rojo, gris en el paño de la entrada.
    for (const [a, b, c] of [[0, 25.2, 0xa5453a], [25.2, 36, 0xcfccc4], [36, L, 0xa5453a]]) { const [p, q] = corta(a, b); if (q > p) caja(f, p, q, alero, alero + .16, -.2, .32, c) }
    dosAguas(f, 0, f.W, .3, -10.4, alero + .1, 1.5, chapaRoja, { vuelo: .02, hastial: blanco })
  }
  for (const t of ventanas) if (dentro(t)) {
    const x = S(t), c = 0x7a3a32
    vano(f, detalle, x - .58, x + .58, 10.0, 11.35, c, { tile: 'cristal', hojas: 2 })
    vano(f, detalle, x - .56, x + .56, 7.25, 8.6, c, { tile: 'visillo', hojas: 2 })
    if (!detalle) for (const y of [10, 7.25]) f.box(x, y - .065, .12, 1.5, .14, .26, 0xe9e6dc)
    if (detalle) for (const u of [-.42, -.14, .14, .42]) for (const v of [.25, .68, 1.1]) f.ring(x + u, 7.25 + v, .14, .1, .18, .02, 0x8d4a40, 4)
    if (t < 17) arco(f, detalle, x - .55, x + .55, Math.max(3.55, terreno(f, x, .1) + .15), 5.75, t < 6 ? 0xf0f0ec : 0x8a3c37, t < 3)
  }
  if (detalle) for (const t of [29, 35.7, 64.3]) if (dentro(t)) f.line(S(t), alero, S(t), piso + .2, .1, .13, 0x9e3f35)
  if (detalle) for (const t of [10.6, 21.4, 39.3, 45.6, 57.6]) if (dentro(t)) f.line(S(t), 11.9, S(t), piso + .3, .012, .03, 0xd9d7cf)

  // Parqueo de hormigón al este, prado al pie del muro y sendas al oeste.
  if (!detalle) {
    const p = (a, b, d0, d1, h, c) => { const [u, v] = corta(a, b); if (v > u) solado(g, u, v, d0, d1, h, c) }
    p(0, 26, -.05, D, .16, 0xb8b3a7); p(26, L, -.05, D, .16, 0xbdb8ac)
    const [u, v] = corta(3.4, 12.4)
    if (v > u) { caja(g, u, v, 2.6, terreno(g, u, -8) + .42, D, -7.75, 0xcbc7bc); solado(g, u + .15, v - .15, -7.9, D, .5, 0x7f8f52) }
  }
  if (dentro(16)) rampa()
  if (dentro(31.5)) entrada()
  if (dentro(45)) jardin()

  // Rampa de vehículos con la lona «PARQUEO HOSPITAL» sobre el antepecho.
  function rampa() {
    const a = S(ramaIni), b = S(ramaFin), y0 = terreno(g, a, -7.4) + .2, k = (piso - y0) / (b - a), y = (x) => y0 + (x - a) * k, d = -7.4, giro = Math.atan(k)
    if (!detalle) {
      quad([a, y0, d], [b, piso, d], [b, piso, D], [a, y0, D], 0xa9a498)
      quad([a, y0 - 1.5, d], [b, y0 - 1.5, d], [b, piso + .15, d], [a, y0 + .15, d], 0xa39c8f)
      for (const e of [.02, -.2]) quad([a + 3, y(a + 3) - .05, d + e], [b, piso - .05, d + e], [b, piso + .95, d + e], [a + 3, y(a + 3) + .75, d + e], 0xf0f0ea)
      quad([a + 3, y(a + 3) + .75, d + .02], [b, piso + .95, d + .02], [b, piso + .95, d - .2], [a + 3, y(a + 3) + .75, d - .2], 0xdeddd5)
      return
    }
    const x = a + 3.4, m = (u) => y(x + u) + .5
    label('PARQUEO', x + 2.4, m(2.4), d + .05, 4.1, .52, 0x2f7d45, 0, giro); label('HOSPITAL', x + 7.2, m(7.2), d + .05, 4.4, .52, 0x2f7d45, 0, giro)
    garabato(sobre(g, m(6.2) - .5), x + 4.2, x + 8.4, 0, 0xb3554c, d + .05)
    ring(b - 1.15, y(b - 1.15) + .5, d + .05, .24, .26, .05, 0x34373a, 16); label('E', b - 1.15, y(b - 1.15) + .5, d + .055, .3, .34, 0x34373a, 0, giro)
  }

  // Escalinata central, balcón y portada.
  function entrada() {
    const x = S(31.5), a = S(28.4), b = S(35), d = -6.6, pie = -1.9, n = 14, y0 = terreno(g, x, pie), h = (piso - y0) / n, paso = (pie - d) / (n - 1), w = .95
    const gx = S(31.2)
    if (!detalle) {
      caja(g, a, b, 1.5, piso, D, d, 0xb8b2a4); silleria(g, a, gx - w - .1, piso, { d: d + .015 }); silleria(g, gx + w + .1, b, piso, { d: d + .015 })
      const c = g.plano(b, d, b, D); silleria(c, 0, c.W, piso)
      caja(g, a, b, piso, piso + .06, D, d, 0xcfcbbf)
      for (let i = 0; i < n - 1; i++) caja(g, gx - w, gx + w, y0 - 1, y0 + h * (i + 1), pie - paso * (i + 1), pie - paso * i, i % 2 ? 0xb9b4a8 : 0xc4bfb3)
      // Muretes escalonados con tapa encalada.
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const p = pie + .15 - (pie - d + .1) * i / 4, q = pie + .15 - (pie - d + .1) * (i + .86) / 4, y = y0 + (piso - y0) * (i + .9) / 4 + .5, e = gx + s * (w + .36)
        caja(g, e - .36, e + .36, y0 - 1, y - .42, q, p, 0xa8a193); caja(g, e - .42, e + .42, y - .42, y, q - .05, p + .05, 0xeceae3)
      }
      for (const [p, q, y] of [[gx + w + .8, b, .95], [a, gx - w - .8, .62]]) caja(g, p, q, piso, piso + y, d - .5, d, 0xeeece5)
      // Portada bajo el balcón de ménsulas inclinadas.
      f.box(x, 8.68, .62, 3.4, .16, 1.24, 0xeceae2)
      for (const s of [-1, 1]) for (const e of [0, .22]) f.quad([x + s * (1.24 + e), piso, .02], [x + s * (1.24 + e), piso, .2], [x + s * (1.62 + e * .3), 8.6, 1.15], [x + s * (1.62 + e * .3), 8.6, .02], 0xe2ded2)
      for (const s of [-1, 1]) f.quad([x + s * 1.24, piso, .2], [x + s * 1.46, piso, .2], [x + s * 1.7, 8.6, 1.15], [x + s * 1.46, 8.6, 1.15], 0xf0eee7)
      f.panel(x, 7.3, .03, 2.35, 2.2, 0x33261f); f.box(x, 9.72, 1.12, 3.2, .1, .16, 0xf4f3ee); f.box(x, 8.86, 1.12, 3.2, .1, .14, 0xf4f3ee)
      for (const s of [-1, 1]) { f.box(x + s * 1.55, 9.3, 1.12, .14, .9, .16, 0xf4f3ee); f.box(x + s * 1.55, 9.72, .56, .12, .1, 1.1, 0xf4f3ee) }
    } else {
      hoja(f, true, x - 1.05, x + 1.05, 8.3, 0x7a4e2e, { y0: piso + .08, d: .06, hojas: 2 }); f.panel(x + .52, 7.2, .1, .92, 2.1, 0x8b5a34); f.panel(x - .5, 7.2, .08, .9, 2.1, 0x40291c)
      for (let k = 0; k < 13; k++) { f.panel(x - 1.42 + 2.84 * k / 12, 9.29, 1.15, .13, .78, 0xfaf9f5); f.panel(x - 1.42 + 2.84 * k / 12, 9.29, 1.156, .04, .5, 0xcfccc2) }
      f.panel(S(28.9), 8.5, .04, .42, .5, 0xb9c3c6)
      for (let k = 0; k < 5; k++) panel(S(33.4) + g.r() * 1.2, 5.6 + g.r() * .5, d + .03, .3, .16, 0x7b8a4f)
    }
    vano(f, detalle, x - 1.35, x + 1.35, 9.95, 11.35, 0x7a3a32, { tile: 'visillo', hojas: 4 })
    if (detalle) for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) f.ring(x - 1.2 + i * .3, 10.12 + j * .35, .15, .11, .13, .022, 0x8a4a3e, 6)
    jardinera(g, detalle, S(25.4), S(28.6), -1.3, -5.6, .3)
    // Basurero azul de una telefónica y farol.
    const by = terreno(g, S(34.2), -.9)
    if (!detalle) { box(S(34.2), by + .72, -.95, .95, 1.44, .62, 0x2f6fa8); box(S(34.2), by + 1.5, -.95, 1.02, .14, .7, 0x24557f) }
    else { label('tigo', S(34.2), by + .95, -.62, .62, .3, 0xf4f6f8); panel(S(34.2), by + 1.2, -.63, .7, .14, 0x1c2733) }
    farol(S(33.6), -2.2)
  }

  function farol(a, d) {
    const y = terreno(g, a, d)
    if (!detalle) { g.round(a, y - .2, y + 4.6, d, .07, 0xb6a98c, .05, 7); g.round(a, y, y + .5, d, .12, 0xb6a98c, .1, 8); box(a, y + 4.66, d, .26, .06, .26, 0x8f8469); g.round(a, y + 4.7, y + 5.15, d, .15, 0xe9e3cc, .22, 4); g.round(a, y + 5.15, y + 5.42, d, .27, 0xa79a7c, .04, 4) }
  }

  // Parterres, bancos corridos y los dos grandes cipreses del lado oeste.
  function jardin() {
    jardinera(g, detalle, S(38.2), S(41.8), -1.2, -4.2, .42); jardinera(g, detalle, S(38.2), S(47.4), -5.6, -8.9, .62)
    jardinera(g, detalle, S(44), S(47.6), -1.2, -3.6, .5); jardinera(g, detalle, S(52.4), S(56.6), -1.2, -3.6, .5); jardinera(g, detalle, S(49), S(60.4), -5.8, -8.9, .72)
    if (!detalle) {
      for (const [p, q] of [[47.8, 49.9], [50.1, 52.2]]) { const y = terreno(g, S(p), -2); caja(g, S(p), S(q), y - .5, y + .5, -2.6, -2.05, 0xc7c4bc); caja(g, S(p), S(q), y + .4, y + .98, -2.74, -2.56, 0xcfccc4) }
      // Contenedores verdes de chapa arrimados al ala oeste y bastidor alto.
      const y = terreno(g, S(63), -4)
      for (const [d0, d1] of [[-2.6, -5.1], [-5.5, -8.4]]) { caja(g, S(63.3), S(L) - .25, y + .12, y + 1.95, d1, d0, 0x2c7a48); caja(g, S(63.2), S(L) - .15, y + 1.95, y + 2.05, d1 - .08, d0 + .08, 0x236339); for (let k = 0; k < 6; k++) caja(g, S(63.24), S(63.3), y + .2, y + 1.9, d1 + .15 + k * (d0 - d1 - .3) / 5 - .05, d1 + .15 + k * (d0 - d1 - .3) / 5 + .05, 0x236339) }
      for (const a of [57.4, 59.2, 61]) box(S(a), y + 1.2, -4.6, .06, 2.6, .06, 0x2a2c2d)
      box(S(59.2), y + 2.45, -4.6, 3.6, .05, .05, 0x2a2c2d)
    }
    farol(S(46.2), -4.6)
  }

  cercaMalla(g, detalle, 0, g.W, -.08, { portones: [[S(3.4), S(9.2)], [S(19.8), S(25.4)], [S(58), S(62)]] })
  if (!detalle) for (const [t, d, h, r] of [[14.6, -4.4, 7.4, 3.6], [21.6, -3.9, 7.0, 3.7], [40.5, -5, 7.8, 4.0], [50.2, -5.2, 7.6, 3.9]]) if (dentro(t)) {
    const x = S(t), y = terreno(g, x, d)
    cipresRedondo(sobre(g, y + (t > 30 ? .4 : .1)), x, d, h, r)
    if (t < 30) for (let k = 0; k < 12; k++) { const u = k * Math.PI / 6; box(x + 1.7 * Math.cos(u), y + .2, d + 1.7 * Math.sin(u), .5, .3, .5, 0xb1aca1) }
  }
}

// Ala oeste, en la esquina de 6 de Octubre. a=0 junto al jardín, a=17 en la
// esquina redondeada; cuatro cuerpos de altura distinta, verde menta.
function alaOesteHosS(g, detalle) {
  const { W, box, panel, quad, line, plano, label } = g, S = (x) => x * W / 17
  const cuerpos = [[0, 5.6, 11.9, 10.8], [5.6, 10.9, 14.2, 12.7], [10.9, 14.6, 12.6, 10.5]], d0 = -7.6
  const fino = 0xcfe5dd
  if (!detalle) {
    for (const [i, [a, b, h, c]] of cuerpos.entries()) {
      const e = i === 0 ? 0 : i === 1 ? .12 : .06, p = S(a), q = S(b)
      volumen(g, p, q, e - .02, i ? d0 : -9.6, 2, h - .4, menta); lienzo(g, p, q, h, fino, { d: e })
      caja(g, p, q, h - .02, h + .13, e - .24, e + .09, 0xdfeae4); caja(g, p, q, c, c + .11, e, e + .13, 0xe3eee8)
      zocaloCuesta(g, p, q, 0x9c8a7a, { alto: .42, d: e + .02 })
    }
    for (const [i, a] of [[1, 5.6], [1, 10.9], [2, 14.6]]) { const h = cuerpos[i][2], l = a === 5.6 ? plano(S(a), d0, S(a), .12) : plano(S(a), .12, S(a), d0); lienzo(l, 0, l.W, h, menta, { y0: 11 }) }
    // Costado encalado hacia el jardín, con la arista granate.
    const m = plano(0, -9.6, 0, 0); lienzo(m, 0, m.W, 11.85, 0xeeeae1, { tile: 'estuco' }); caja(m, 0, m.W, 10.8, 10.92, 0, .12, 0xe3dccd); caja(m, 0, m.W, 11.8, 11.94, -.1, .12, 0xe3dccd)
    caja(g, -.03, .5, 3.5, 11.9, -.4, .05, 0x74403a)
    quad([S(5.6), 13, .1], [S(10.9), 13, .1], [S(10.9), 12.4, d0], [S(5.6), 12.4, d0], chapaRoja); quad([0, 11.7, -.2], [S(5.6), 11.7, -.2], [S(5.6), 11.2, -9.6], [0, 11.2, -9.6], chapaRoja); quad([S(10.9), 11.9, -.2], [S(14.6), 11.9, -.2], [S(14.6), 11.4, d0], [S(10.9), 11.4, d0], chapaRoja)
    esquinaCurva(g, 2.4, 1, (l) => {
      lienzo(l, 0, l.W, 11.5, fino, { tile: 'estuco' }); caja(l, 0, l.W, 10.36, 10.5, 0, .12, 0xe3eee8); caja(l, 0, l.W, 11.46, 11.6, -.1, .1, 0xdfeae4)
    }, 8)
    volumen(g, S(14.6), W - 2.4, -.1, d0, 2, 11.2, menta); volumen(g, W - 2.4, W - .05, -2.4, d0, 2, 11.2, menta)
    quad([S(14.6), 11.2, -.1], [W - 2.4, 11.2, -.1], [W - 2.4, 11.2, d0], [S(14.6), 11.2, d0], chapaRoja); quad([W - 2.4, 11.2, -.1], [W - .8, 11.2, -.8], [W - .1, 11.2, -2.4], [W - 2.4, 11.2, -2.4], chapaRoja); quad([W - 2.4, 11.2, -2.4], [W - .1, 11.2, -2.4], [W - .1, 11.2, d0], [W - 2.4, 11.2, d0], chapaRoja)
    // Dos gradas de piedra hasta los umbrales.
    for (const a of [2.4, 8.5]) for (let k = 0; k < 4; k++) { const y = terreno(g, S(a), .8); caja(g, S(a) - 1.15 + .1 * k, S(a) + 1.0, y - .4, y + .19 * (k + 1), .1, 1.45 - .32 * k, k % 2 ? 0xa29a8d : 0xafa79a) }
  } else {
    for (const a of [5.6, 10.9, 14.55]) line(S(a), 11.5, S(a), 4.4, .14, .1, 0xd4e7e0)
    // Rosca de manguera colgada de la reja y pasquines del umbral.
    g.ring(S(12.5), 7.35, .3, .26, .28, .06, 0x3a4a55, 14); panel(S(8.15), 6.3, .22, .3, .42, 0xe9ecec)
    for (let k = 0; k < 7; k++) parche(g, .8 + g.r() * W * .75, 5.4 + g.r() * 4.6, .5 + g.r() * .8, .25 + g.r() * .4, tinte(fino, .92 + g.r() * .08), .135 + (k % 2) * .004, k + 1)
  }
  const y = (a) => terreno(g, S(a), .1) + .8
  const costado = plano(0, -9.6, 0, 0)
  for (const a of [3.4, 6.2]) vano(costado, detalle, a - .55, a + .55, 6.4, 8.6, 0x6b3f35, { tile: 'visillo', hojas: 2, reja: 0x5a3a33 })
  // La puerta central está abierta: una hoja batida hacia dentro.
  hoja(g, detalle, S(2.4) - .62, S(2.4) + .62, 8.0, granate, { y0: y(2.4), d: .05, hojas: 2 }); hoja(sobreD(g, .12), detalle, S(8.5) - .5, S(8.5) + .5, 7.85, granate, { y0: y(8.5), d: .05, hojas: 2 })
  if (!detalle) panel(S(8.72), (y(8.5) + 7.85) / 2, .2, .5, 7.7 - y(8.5), 0x241d1b)
  else for (const u of [-.31, .31]) panel(S(2.4) + u, 6.9, .075, .4, 1.3, 0x3e3f42)
  vano(g, detalle, S(2.7) - .72, S(2.7) + .72, 9.45, 10.55, 0x8a4334, { tile: 'visillo', hojas: 2, d: .05 })
  vano(sobreD(g, .12), detalle, S(8.4) - .64, S(8.4) + .64, 9.2, 11.55, 0xa58a66, { tile: 'madera', hojas: 2, d: .04 })
  vano(sobreD(g, .06), detalle, S(12.8) - .55, S(12.8) + .55, 9.05, 10.25, 0xd8d3bf, { tile: 'cristal', hojas: 4, d: .04 })
  vano(sobreD(g, .06), detalle, S(12.6) - .55, S(12.6) + .55, 6.35, 7.95, granate, { tile: 'cristal', hojas: 2, reja: 0x7a2f33, d: .04 })
}
const sobreD = (g, e) => ({ ...g, box: (a, y, d, ...r) => g.box(a, y, d + e, ...r), panel: (a, y, d, ...r) => g.panel(a, y, d + e, ...r), frame: (a, y, d, ...r) => g.frame(a, y, d + e, ...r), line: (a, y, b, t, d, ...r) => g.line(a, y, b, t, d + e, ...r) })

export const fachadasHospitalNorte = { alaEsteHosS, cuerpoHosS, alaOesteHosS }
