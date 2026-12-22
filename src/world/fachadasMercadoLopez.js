import {
  ala, blanco, calaminaTrasera, crema, esquinaCurva, granate, granito, lados, medallon, naranja, ocre, ojiva, portada,
  rejaPlegable, trazos, vanoMercado, ventanaPerfil, volumenPoligonal,
} from './mercadoLopezPiezas'
import { caja, hoja, tablero, tinte, zocalo } from './piezasBolivarEste'

// Mercado Fermín López y casas de su manzana (Washington, Ayacucho, Montes y
// Cochabamba). Vanos, pilastras y rótulos medidos en metros sobre los alzados
// rectificados; a=0 queda a la izquierda mirando desde la calle.
const { round, max } = Math

// ---------------------------------------------------------------------
// Washington (cara oeste)
// ---------------------------------------------------------------------
const yWash = { zoc: 1.05, arq: 3.38, fr0: 3.6, fr1: 4.2, cor0: 4.25, cor1: 4.72, dado: 5.92 }
const infantil = { toldo: 0xe7a9b4, rayas: 0xf4ead9, tile: 'ropa' }

function alaNorteWashMLop(g, detalle) {
  // s real 5,6–38,5: rejas, dos puertas de tablero, la cristalería y la tienda de cajas.
  ala(g, detalle, {
    L: 32.9, y: yWash, friso: true,
    vanos: [
      ['reja', .6, 2.5], ['puerta', 5.4, 6.9], ['reja', 10.4, 12.3], ['puerta', 15.4, 17, .06, 3.3, { rotulo: ['CRISTALERÍA LIRANA', 0x2c5c96, 0xf2f0e6, 3.32, .5] }],
      ['tienda', 20.4, 22.4, .06, 3.3, { tile: 'ferreteria' }], ['reja', 25.6, 27.1], ['reja', 30.4, 32],
    ],
    pilas: [[2.6, 3.9], [7.4, 8.6], [8.8, 10], [12.5, 13.6], [13.9, 15.1], [17.3, 18.4], [18.8, 19.9], [23.1, 24.1], [24.4, 25.4], [27.5, 28.6], [28.9, 29.9]],
    medallones: [3.2, 8, 9.4, 13, 14.5, 17.9, 19.3, 23.6, 24.9, 28, 29.4],
    lisas: [4.7, 20, 22.8],
  })
  // Armario de contadores junto a la segunda puerta.
  if (!detalle) { caja(g, 3.75, 4.55, .1, 1.35, 0, .3, 0xdcdcd6); return }
  g.panel(4.15, .95, .306, .4, .5, 0x8fb6cc)
}

function portadaWashMLop(g, detalle) {
  portada(g, detalle, {
    L: 11.1, pilones: [[0, 3.5], [8.2, 11.1]], vano: [4.1, 7.7],
    y: { zoc: 1.1, imp: 2.75, clave: 4.75, cor0: 5.65, cor1: 6.85, pil: 8.3, par: 7.65, dent: 5.95 },
    lona: 0xe4e2da, fondo: 'ropa', zaguan: ['ropa', 'telas', 'ropa', 'zapatos'], rollo: 9.7, lampara: true,
  })
}

function alaSurWashMLop(g, detalle) {
  ala(g, detalle, {
    L: 37.4, y: yWash, friso: true,
    vanos: [
      ['reja', 1.7, 3.1], ['reja', 6.6, 8.1], ['tienda', 11.6, 13.4, .06, 3.3, { ...infantil, toldo: 0xd98ba6 }], ['puerta', 16.6, 18.1],
      ['reja', 21.7, 23.2], ['tienda', 25.9, 29.1, .06, 3.3, { ...infantil, mont: .5 }], ['cortina', 32.2, 33.9, .06, 3, { c: 0x8f8f89 }],
    ],
    pilas: [[3.7, 4.8], [5.1, 6.2], [8.6, 9.7], [10, 11.1], [13.6, 14.8], [15.1, 16.1], [18.4, 19.6], [19.9, 21.1], [23.4, 24.5], [24.8, 25.6], [30.4, 31.7], [35.2, 37.4, 6.7]],
    medallones: [4.2, 5.6, 9.1, 10.5, 14.2, 15.6, 19, 20.5, 24, 31, 36.3],
    lisas: [.5, 29.9, 34.6],
  })
}

// Esquina curva de Washington y Cochabamba: puerta al centro, entre dos
// machones ocres con medallón. Dobla las dos calles; el primer predio de
// Cochabamba sólo cierra el encuentro.
function esquinaNOMLop(g, detalle) {
  const { W, H, box } = g, R = Math.min(4.2, W - 1.1), c = esquinaCurva(g, R), y = yWash
  const puerta = [32, 58], machones = [[10, 27], [63, 80]]
  if (!detalle) {
    for (const [t0, t1] of [[0, puerta[0]], [puerta[1], 90]]) { c.pared(t0, t1, 0, H, 0, crema); c.pared(t0, t1, 0, y.zoc, .06, granito) }
    c.pared(...puerta, 3.3, H, 0, crema)
    c.anillo(0, 90, y.arq, y.fr0, 0, .13, blanco)
    c.pared(0, 90, y.fr0, y.fr1, .05, ocre)
    c.anillo(0, 90, y.cor0, y.cor0 + .2, 0, .22, blanco)
    c.anillo(0, 90, y.cor0 + .2, y.cor1, 0, .4, blanco)
    c.anillo(0, 90, H - .1, H, -.3, .05, blanco)
    for (const [t0, t1] of machones) {
      c.pared(t0, t1, y.zoc, y.arq, .08, ocre)
      c.anillo(t0, t1, y.cor1, y.dado, -.35, .09, ocre)
      c.anillo(t0 - 1.5, t1 + 1.5, y.dado, y.dado + .14, -.45, .2, blanco)
    }
    // Medias columnas blancas a los lados de los machones.
    for (const t of [6, 29.5, 60.5, 84]) { const [a, , d] = c.p(t, 0, .04); g.round(a, 1.05, 3.38, d, .15, blanco, .13, 8) }
    for (const t of [6, 29.5, 60.5, 84]) { const [a, , d] = c.p(t, 0, .04); g.round(a, .02, 1.05, d, .22, granito, .2, 8) }
    // Tramo recto hasta el primer vano de Washington.
    const q = (p, r, y0, y1, d, col) => g.quad([p, y0, d], [r, y0, d], [r, y1, d], [p, y1, d], col)
    q(R, W, 0, H, 0, crema); q(R, W, 0, y.zoc, .05, granito)
    caja(g, R + .15, W - .1, y.zoc, y.arq, 0, .07, ocre)
    caja(g, R, W, y.arq, y.fr0, 0, .13, blanco); caja(g, R, W, y.fr0, y.fr1, 0, .05, ocre)
    caja(g, R, W, y.cor0, y.cor0 + .2, 0, .2, blanco); caja(g, R, W, y.cor0 + .2, y.cor1, 0, .38, blanco); caja(g, R, W, H - .1, H, -.3, .05, blanco)
    // Cubierta tras el pretil, en abanico desde el patio.
    const eje = [W, H - .8, -8.5]
    for (let t = 0; t < 90; t += 15) g.quad(eje, c.p(t, H - .42, -.25), c.p(t + 15, H - .42, -.25), eje, 0x9c8270)
    g.quad(eje, [W, H - .42, -.25], c.p(0, H - .42, -.25), eje, 0x9c8270)
    // Grada de granito de la puerta y su umbral.
    c.anillo(puerta[0] - 4, puerta[1] + 4, .1, .3, 0, .45, 0x8f8d86)
  }
  for (const [t0, t1] of machones) { const m = c.cuerda((t0 + t1) / 2 - 6, (t0 + t1) / 2 + 6, .06); medallon(m, detalle, m.W / 2, 3.9, .6) }
  const v = c.cuerda(...puerta)
  vanoMercado(v, detalle, ['reja', .06, v.W - .06, .28, 3.3])
  if (detalle) box(R + .3, 4.6, .3, .02, .02, .02, blanco)
}
function esquinaNOCochaMLop() {}

// ---------------------------------------------------------------------
// Ayacucho (cara sur)
// ---------------------------------------------------------------------
const yAya = { zoc: .92, arq: 4.28, fr0: 4.56, fr1: 5.18, cor0: 5.2, cor1: 5.8, dado: 6.62 }

function alaOesteAyaMLop(g, detalle) {
  ala(g, detalle, {
    L: 22, y: yAya, friso: true, tono: naranja,
    vanos: [
      ['cortina', 2.5, 5.3, .06, 4.2, { c: 0x6b5f59 }], ['tienda', 6.5, 8.9, .06, 4.2, { mont: 1.2, tile: 'telas', c: 0x5b3a2a }],
      ['alta', 10.1, 12.5, 2.1, 3.9], ['reja', 13.6, 16.2, .06, 4.2, { mont: 1.1 }], ['reja', 17.8, 20.3, .06, 4.2, { mont: 1.1 }],
    ],
    pilas: [[0, 1.6, 7.05], [5.4, 6.4], [9, 10], [12.6, 13.5], [16.4, 17.6], [20.5, 21.6]],
    medallones: [.8, 5.9, 9.5, 13.05, 17, 21.05],
  })
}

function portadaAyaMLop(g, detalle) {
  portada(g, detalle, {
    L: 10.2, tono: naranja, pilones: [[0, 3], [7.6, 10.2]], vano: [3.4, 7.3],
    y: { zoc: 1, imp: 3.8, clave: 5.65, cor0: 6.05, cor1: 7.25, pil: 8.85, par: 8.2, dent: 6.4 },
    lona: 0xcfcabd, fondo: 'abarrotes', zaguan: ['telas', 'ropa', 'abarrotes', 'telas'], rollo: 1.6,
  })
  // Número de la puerta y rótulo en bandera de la parada de taxis.
  const x = g.W * .06
  if (!detalle) {
    g.box(x, 5.35, .95, .1, 1.1, 1.5, 0xe9e6da)
    g.box(x, 5.95, .6, .05, .06, 1.2, 0x55504a)
    return
  }
  for (const s of lados) for (const [t, y, h, c] of [['SINDICATO DE TAXISTAS', 5.72, .13, 0x27448a], ['ORURO', 5.46, .2, 0xb3272d], ['PARADA F. LÓPEZ', 5.16, .16, 0x27448a]])
    g.label(t, x + s * .062, y, .95, 1.38, h, c, -s * Math.PI / 2)
  g.panel(g.W * .28, 2.3, .312, .34, .2, 0xe9e6da)
  g.label('658', g.W * .28, 2.3, .32, .28, .13, 0x27448a)
}

function alaEsteAyaMLop(g, detalle) {
  ala(g, detalle, {
    L: 30, y: yAya, friso: true, tono: naranja,
    vanos: [
      ['reja', 1.4, 3.4, .06, 4.2, { mont: 1.1 }], ['chapa', 3.9, 5.3, .06, 4.2, { c: 0x5b2f30 }], ['reja', 6.3, 8.5, .06, 4.2, { mont: 1.25, lona: 0xe7e6e0 }],
      ['tienda', 9.5, 11.8, .06, 4.2, { mont: 1.25, lona: 0xcf4f77, tile: 'ropa' }], ['reja', 13.5, 15.8, .06, 4.2, { mont: 1.9, lona: 0xf1f0ea }],
      ['tienda', 18, 20.2, .06, 4.2, { mont: 1.1, tile: 'celulares' }], ['tienda', 23.5, 26, .06, 4.2, { mont: 1.6, lona: 0x2d63a8, tile: 'gastronomia' }],
    ],
    pilas: [[0, 1.1], [5.4, 6.2], [8.6, 9.4], [11.9, 13.3], [16, 17.8], [20.4, 21.6], [22, 23.2], [27.5, 30, 7.05]],
    medallones: [.55, 5.8, 9, 12.6, 16.9, 21, 22.6, 28.7],
  })
  const k = g.W / 30
  if (!detalle) return
  // Lonas sobre las puertas. Sólo se copian las palabras legibles.
  const x = 14.65 * k
  for (const [t, y, h, c] of [['COMERCIAL OMEGA', 3.95, .24, 0xb3272d], ['VIEWSONIC  EPSON  LG', 3.5, .2, 0x9c2b33], ['CANON  SAMSUNG  GENIUS', 3.12, .18, 0x24408c], ['SUCURSAL', 2.68, .2, 0xb3272d]]) g.label(t, x, y, .05, 2.15 * k, h, c)
  g.panel(24.75 * k, 3.22, .04, 2.6 * k, .75, 0xb3312f)
  g.label('FERMÍN LÓPEZ', 24.75 * k, 3.35, .05, 2.2 * k, .3, 0xf6f1df)
  // Ramos de flores de tela junto a la entrada del snack.
  for (let i = 0; i < 12; i++) g.box((23.2 + (i % 3) * .2) * k, 1 + Math.floor(i / 3) * .3, .2, .2, .2, .2, [0xd06aa0, 0xe9e3ee, 0xb55bbf, 0xe35a6d][i % 4], i)
}

// Callejón entre el mercado y el edificio blanco: caseta de chapa verde,
// reja de tijera y puestos verdes con aleros de calamina.
const verde = 0x3a9a58
function callejonAyaMLop(g, detalle) {
  const { W, box, panel, quad } = g, k = W / 5
  if (!detalle) {
    quad([0, .16, .05], [W, .16, .05], [W, .16, -16], [0, .16, -16], 0x8a8279)
    caja(g, .1, 1.35 * k, .1, 3, -1.9, -.1, verde)
    panel(.72 * k, 1.35, -.085, 1.05 * k, 2.4, 0x46a964, 'cortinaMetal')
    for (let i = 0; i < 4; i++) {
      const d = -1.2 - i * 3.1
      caja(g, W - 1.2 * k, W - .05, .1, 1.05, d - 1.3, d + 1.3, verde)
      caja(g, W - .12, W - .05, 1.05, 3.1, d - 1.45, d + 1.45, tinte(verde, .8))
      quad([W - 2.3 * k, 2.75, d + 1.5], [W, 3.35, d + 1.5], [W, 3.35, d - 1.5], [W - 2.3 * k, 2.75, d - 1.5], [0xaaa69c, 0x9c8a78][i % 2])
      if (i) { caja(g, .05, 1.1 * k, .1, 1, d - 1.2, d + 1.2, [0x4c6f94, 0x7d5b41, 0x8b4a45][i - 1]); quad([0, 3.2, d + 1.4], [1.9 * k, 2.7, d + 1.4], [1.9 * k, 2.7, d - 1.4], [0, 3.2, d - 1.4], [0xe2ded2, 0xc8783c, 0xe2ded2][i - 1]) }
    }
    // Casa amarilla que cierra la vista, con sus ventanas apaisadas.
    caja(g, -1.2, W + 1.5, 0, 6.4, -17, -16.4, 0xd9a95c)
    for (const y of [1.9, 4.6]) panel(W / 2, y, -16.38, W * .72, 1.35, 0xffffff, 'cristal')
    box(W / 2, 6.45, -16.6, W + 3, .14, 1.4, 0x9b5140)
    return
  }
  rejaPlegable(g, true, 1.4 * k, 2.35 * k, .15, 2.55, -.25)
  rejaPlegable(g, true, 3.6 * k, W - .1, .15, 2.55, -.25)
  box(W * .64, 2.62, -.25, W * .72, .08, .08, granate)
  for (let i = 0; i < 14; i++) box(W - (.35 + (i % 3) * .3) * k, 1.2 + (i % 2) * .16, -.6 - i * .72, .26, .3, .3, [0xe6d9b4, 0xb5483e, 0x3f73a8, 0xe7b13b, 0xf1efe8][i % 5])
}

// Edificio blanco de tres plantas: ventanas apaisadas de perfiles rojizos,
// alero volado, basamento de piedra y costado largo sobre el callejón.
function edificioBlancoMLop(g, detalle) {
  const { W, H, box, panel } = g, k = W / 10.1, cal = 0xe6e2d5, rojizo = 0x8a3a32
  const pts = [[.35, -17], [.35, -1.5], [1.75, 0], [W, 0], [W, -17]]
  const [lado, chaflan] = volumenPoligonal(g, detalle, pts, 0, H, [cal, cal, cal, tinte(cal, .82)], 0x9c8f82)
  const plantas = [[2, 3.6], [5.9, 7.3], [9.7, 11]]
  for (const [y0, y1] of plantas) {
    for (const [a0, a1] of [[2.5, 5.4], [6.2, 9.4]]) {
      if (y0 < 3 && a0 < 3) continue
      ventanaPerfil(g, detalle, a0 * k, a1 * k, y0, y1, rojizo, { filas: 3, paso: .62, alf: 0xcfcabc })
    }
    ventanaPerfil(chaflan, detalle, .3, chaflan.W - .3, y0 + (y0 < 3 ? .4 : 0), y1, rojizo, { filas: 3, alf: 0xcfcabc })
    for (let i = 0; i < 4; i++) ventanaPerfil(lado, detalle, 1 + i * 3.8, 3.3 + i * 3.8, y0 + (y0 < 3 ? 1.1 : 0), y1 + (y0 < 3 ? .9 : 0), rojizo, { filas: 2, paso: .75, alf: 0xcfcabc })
  }
  if (!detalle) {
    zocalo(g, 1.65, 0xb4aa98, 'piedra', .02, 1.75, W)
    zocalo(chaflan, 1.65, 0xb4aa98, 'piedra', .02)
    for (const [a, b, d, e] of [[1.2, W + .1, -.4, .55], [-.2, 1.2, -17, -.9]]) caja(g, a, b, H, H + .16, d, e, 0xb98f78)
    g.quad([1.2, H, .55], [1.2, H, -.9], [-.2, H, -.9], [-.2, H, -.9], 0xb98f78)
    panel(3.75 * k, 1.68, .03, 2.2 * k, 3.2, 0x6d3f36, 'cortinaMetal')
    box(3.75 * k, 3.36, .08, 2.4 * k, .14, .2, 0xcfcabc)
    for (const y of [4.7, 8.5]) box((1.75 + W) / 2, y, .02, W - 1.75, .06, .06, tinte(cal, .8))
    return
  }
  for (let i = 0; i <= 9; i++) panel((2.7 + i * .235) * k, 1.65, .14, .05, 3.1, 0x4a2b2a)
  for (const y of [.5, 1.7, 2.9]) panel(3.75 * k, y, .145, 2.2 * k, .06, 0x4a2b2a)
  trazos(g, 7.6 * k, 1.35, 2.7, .5, .035, 0x3a3836, 7311)
  trazos(chaflan, chaflan.W / 2, 1.3, 1.1, .35, .035, 0x4a4846, 3917)
  // Contadores de luz en el pilar junto a la reja.
  for (const [a, y] of [[5.25, 2.5], [5.25, 3], [5.7, 2.75]]) box(a * k, y, .12, .32, .4, .18, 0xd9d8d0)
}

// ---------------------------------------------------------------------
// Torre de la iglesia de Santo Domingo, tras una verja baja. Sillería beige,
// tres cuerpos con cornisas, linterna de chapa y cúpula bulbosa.
// ---------------------------------------------------------------------
const sillar = 0xcdb489, sillarOscuro = 0xb39a70
function iglesiaDomingoMLop(g, detalle) {
  const { W, box, panel, ring, line, label, round: tubo, mosaico } = g
  const x = W * .47, B = 5.1, F = -2.1, vino = 0x7b2a2c
  const cara = (d, b, y0, y1) => mosaico(x, (y0 + y1) / 2, d + .012, b, y1 - y0, 0xdccaa2, 'piedra', 4.6, 3.1)
  if (!detalle) {
    g.quad([0, .16, 0], [W, .16, 0], [W, .16, -9], [0, .16, -9], 0x9a9184)
    // Medianeras y cuerpo bajo de la nave detrás de la torre.
    caja(g, 0, W, .02, 8.2, -9, F - B * .55, 0xc3ab80)
    const cuerpos = [[B, 0, 9.3], [B - .5, 9.7, 14.6], [B - .9, 15, 20.7]]
    for (const [b, y0, y1] of cuerpos) {
      const d = F - (B - b) / 2
      caja(g, x - b / 2, x + b / 2, y0, y1, d - b, d, sillar)
      cara(d, b, y0, y1)
      caja(g, x - b / 2 - .22, x + b / 2 + .22, y1, y1 + .4, d - b - .22, d + .22, sillarOscuro)
      caja(g, x - b / 2 - .1, x + b / 2 + .1, y1 - .28, y1, d - b - .1, d + .1, tinte(sillar, .94))
    }
    for (const s of lados) caja(g, x + s * (B / 2 - .3) - .3, x + s * (B / 2 - .3) + .3, 0, 9.3, F, F + .14, tinte(sillar, .95))
    // Puerta ojival, óculo de la cruz, ventana y vanos de campanas en las
    // cuatro caras que se ven desde las calles.
    ojiva(g, x, 2.95, 1.05, 1.6, .3, F + .17, sillarOscuro, 0x33241d)
    for (const s of lados) caja(g, x + s * 1.2 - .15, x + s * 1.2 + .15, .1, 2.95, F, F + .17, sillarOscuro)
    panel(x, 1.55, F + .05, 2.1, 2.9, 0x4a2f24)
    tablero(g, x - 1, x + 1, .1, 2.95, 0x5b3a2a, F + .06, { hojas: 2 })
    ring(x, 6.7, F + .06, .55, .55, .17, sillarOscuro, 16)
    ring(x, 6.7, F + .05, 0, 0, .56, 0x66777a, 16)
    const vanos = (L, w) => {
      ojiva(L, w / 2, 11.8, .62, 1.1, .2, .1, sillarOscuro, 0x2f2a28); L.panel(w / 2, 10.8, .03, 1.24, 2, 0x2f2a28)
      for (const s of lados) { ojiva(L, w / 2 + s * .82, 16.4, .44, .8, .16, -.08, sillarOscuro, 0x2b2725, 6); L.panel(w / 2 + s * .82, 15.85, -.15, .88, 1.1, 0x2b2725) }
      L.ring(w / 2, 18.6, -.12, .46, .46, .15, sillarOscuro, 14); L.ring(w / 2, 18.6, -.13, 0, 0, .47, 0x2b2725, 14)
    }
    const b2 = B - .5, d2 = F - .25, a0 = x - b2 / 2, a1 = x + b2 / 2
    vanos(g.plano(a0, d2, a1, d2), b2); vanos(g.plano(a1, d2, a1, d2 - b2), b2); vanos(g.plano(a0, d2 - b2, a0, d2), b2); vanos(g.plano(a1, d2 - b2, a0, d2 - b2), b2)
    // Linterna: faldón ochavado, tambor, cúpula de chapa y aguja rojiza.
    const c = F - B / 2, chapa = 0xc9c0ae, teja = 0x8d4a3a
    for (const [y0, y1, r0, r1, col] of [[21.3, 22.2, 2.15, 1.45, 0x9a7a62], [22.2, 23.5, 1.3, 1.3, chapa], [23.5, 23.85, 1.75, 1.6, teja], [23.85, 24.8, 1.6, 1.72, chapa], [24.8, 25.8, 1.72, 1.2, chapa], [25.8, 26.5, 1.2, .55, chapa], [26.5, 26.75, .72, .6, teja], [26.75, 28.4, .5, .05, teja]])
      tubo(x, y0, y1, c, r0, col, r1, 8)
    box(x, 29, c, .07, 1.3, .07, 0x2c2a2b); box(x, 29.2, c, .7, .07, .07, 0x2c2a2b)
    // Verja del atrio: pilares de ladrillo enlucido y murete.
    caja(g, 0, W, .05, .65, -.3, -.05, 0xb98a6d)
    for (const f of [.02, .33, .66, .98]) { caja(g, W * f - .2, W * f + .2, .05, 2.5, -.38, .02, 0xb5765c); caja(g, W * f - .26, W * f + .26, 2.5, 2.66, -.44, .08, 0xe6e0d2) }
    return
  }
  for (let i = 1, n = round(W / .17); i < n; i++) panel(W * i / n, 1.45, -.17, .03, 1.7, 0x2e2b2c)
  for (const y of [.9, 2.2]) panel(W / 2, y, -.165, W, .06, 0x2e2b2c)
  // Lápidas pintadas de los donantes, legibles en 2015, y el año.
  label('SILVANO PACHECO', x, 8.75, F + .04, 3.1, .27, vino)
  label('EULALIA P. DE PACHECO', x, 8.3, F + .04, 3.3, .24, vino)
  label('1918', x, 5.05, F + .04, 1.1, .34, vino)
  g.box(x, 5.5, F + .06, 3.4, .22, .06, 0xb23a3a)
  g.box(x, 6.7, F + .08, .27, 1.08, .04, 0x8a6b4d); g.box(x, 6.7, F + .085, 1.08, .27, .04, 0x8a6b4d)
  const b = B - .5
  for (const [p, d, q, e] of [[x - b / 2, F, x + b / 2, F], [x + b / 2, F, x + b / 2, F - b], [x - b / 2, F - b, x - b / 2, F]]) { const L = g.plano(p, d, q, e); L.railing(L.W / 2, 21.1, 0, L.W, .85, 0x3a3634) }
  line(x - .9, .2, x - .9, 2.9, F + .07, .03, 0x2f201a)
}

// BancoSol: dos plantas ocres, pretil que sube en escalones hacia la
// esquina, banda azul corrida y cajeros junto a la iglesia.
function bancoSolMLop(g, detalle) {
  const { W, H, box, band, panel, label } = g, k = W / 7.3, azul = 0x1f4f9e
  if (!detalle) {
    for (const [a, b, h] of [[2.6, 7.3, .45], [4.4, 7.3, .85]]) caja(g, a * k, b * k, H, H + h, -.4, .02, 0xdcab62)
    for (const [a, b, h] of [[0, 2.6, 0], [2.6, 4.4, .45], [4.4, 7.3, .85]]) caja(g, a * k, b * k, H + h - .06, H + h + .1, -.46, .14, 0xeed8a6)
    band(8.35, .22, .3, 0xeed8a6); band(8.05, .12, .16, 0xeed8a6); band(5.75, .16, .18, 0xeed8a6)
    band(4.95, 1.25, .16, azul)
    // Bajo la banda, el muro pintado del cajero: soles y franja «24 HRS.».
    panel(2.3 * k, 1.75, .03, 4.5 * k, 3.4, 0x27589f)
    caja(g, .05, 4.6 * k, 3.5, 4.05, 0, .12, azul)
    panel(3.9 * k, 1.5, .05, 1.1 * k, 2.7, 0x9fb2bd, 'cristal')
    for (const [a, y, r, c] of [[.6, 2.75, .3, 0xd98a2b], [1.75, 2.05, .32, 0xf0b23a], [2.75, 1.1, .3, 0x4f9f6a]]) {
      g.ring(a * k, y, .045, 0, 0, r, c, 12); g.ring(a * k, y, .05, r * .45, r * .45, r * .2, 0xb8372f, 12)
    }
    panel(5.9 * k, 1.75, .03, 1.5 * k, 2.5, 0x7d8d96, 'cristal')
    box(5.9 * k, 3.1, .08, 1.7 * k, .14, .16, 0xeed8a6)
    for (const [a0, a1] of [[1.1, 2.7], [4.6, 6.4]]) {
      box((a0 + a1) / 2 * k, 6.88, .04, (a1 - a0) * k + .36, 2.06, .08, 0xeed8a6)
      panel((a0 + a1) / 2 * k, 6.88, .09, (a1 - a0) * k, 1.72, 0xffffff, 'visillo')
      box((a0 + a1) / 2 * k, 5.95, .12, (a1 - a0) * k + .5, .12, .24, 0xeed8a6)
    }
    return
  }
  label('BancoSol', 3.3 * k, 4.95, .175, 4 * k, .66, 0xf6f4ec)
  g.ring(6.55 * k, 4.95, .175, 0, 0, .3, 0xe2602d, 14)
  for (const q of [0, 2.2]) {
    label('24', (.5 + q) * k, 3.86, .135, .4, .2, 0xf6f4ec); label('HRS.', (.5 + q) * k, 3.65, .135, .4, .11, 0xf6f4ec)
    label('BancoSol', (1.5 + q) * k, 3.74, .135, 1.1 * k, .19, 0xf6f4ec)
  }
  // Rayos de los soles del mural del cajero.
  for (const [a, y, r] of [[.6, 2.75, .3], [1.75, 2.05, .32]]) for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6
    g.line(a * k + Math.cos(t) * r, y + Math.sin(t) * r, a * k + Math.cos(t) * r * 1.45, y + Math.sin(t) * r * 1.45, .046, .07, i % 2 ? 0xb8372f : 0xf0b23a)
  }
  g.line(.1, .95, 1.9 * k, .55, .046, .07, 0xd9632f)
  for (const [a0, a1] of [[1.1, 2.7], [4.6, 6.4]]) for (const f of [0, .33, .67, 1]) panel((a0 + (a1 - a0) * f) * k, 6.88, .11, .08, 1.72, 0x6b4430)
  for (const [a0, a1] of [[1.1, 2.7], [4.6, 6.4]]) panel((a0 + a1) / 2 * k, 7.25, .112, (a1 - a0) * k, .06, 0x6b4430)
  for (const a of [3.4, 4.4]) panel(a * k, 1.5, .06, .06, 2.7, 0xd7dbdc)
  for (const a of [5.2, 5.9, 6.6]) panel(a * k, 1.75, .06, .06, 2.5, 0x6b4430)
}

// ---------------------------------------------------------------------
// Cochabamba (cara norte), a=0 al este
// ---------------------------------------------------------------------
const yCocha = { zoc: .95, cor0: 4.42, cor1: 5, dado: 6.72 }

function alaEsteCochaMLop(g, detalle) {
  // s real 22,4–47,9: chaflán con dado alto, hornacinas y dos puertas. Las
  // casetas de chapa de la acera las dibuja puestosMercado.js.
  ala(g, detalle, {
    L: 25.5, y: yCocha,
    vanos: [
      ['nicho', 4.1, 5.6, 2.7, 3.6], ['nicho', 7.6, 9.1, 2.7, 3.6], ['nicho', 10.9, 12.6, 2.7, 3.6], ['nicho', 14.3, 15.9, 2.7, 3.6], ['nicho', 17.6, 18.9, 2.7, 3.6],
      ['reja', 20.3, 21.8, .06, 3.6, { mont: .5 }], ['reja', 23.7, 25.1, .06, 3.6, { mont: .5 }],
    ],
    pilas: [[0, 1.7, 7.1], [2.7, 3.6], [6.2, 7.1], [9.6, 10.5], [13, 13.9], [16.3, 17.2], [19.3, 20.1], [22.5, 23.4]],
  })
}

function portadaCochaMLop(g, detalle) {
  portada(g, detalle, {
    L: 9.8, pilones: [[0, 3], [7.5, 9.8]], vano: [3.3, 6.8],
    y: { zoc: 1, imp: 3.05, clave: 5.1, cor0: 5.9, cor1: 7, pil: 9, par: 7.55 },
    fondo: 'abarrotes', zaguan: ['gastronomia', 'abarrotes', 'frutas', 'gastronomia'], rollo: 1.7,
    interior: ['MERCADO', 'FERMÍN LÓPEZ'],
    lonaColgada: { y0: 3.6, y1: 5, c: 0x4e2f7d, textos: [['BIENVENIDOS', .36, 0xf6f3ea, .3], ['SECTOR COMIDAS', .28, 0xf3c33a, -.22]] },
  })
}

function alaOesteCochaMLop(g, detalle) {
  // s real 57,7–75,4.
  ala(g, detalle, {
    L: 17.7, y: yCocha,
    vanos: [['alta', .4, 1.7, 2.7, 3.6], ['alta', 3.1, 4.4, 2.7, 3.6], ['alta', 6.4, 8.2, 2.7, 3.6], ['tienda', 9.9, 11.6, .06, 3.6, { mont: .5, tile: 'celulares' }], ['alta', 15.3, 16.4, 2.7, 3.6]],
    pilas: [[2, 2.9], [5.2, 6.1], [8.6, 9.5], [13, 14], [16.6, 17.5]],
  })
}

// Boca norte del callejón: reja con alero de calamina junto al mercado y
// puestos bajo toldos claros entre las dos medianeras.
function callejonCochaMLop(g, detalle) {
  const { W, quad, box } = g, k = W / 8.1
  if (!detalle) {
    quad([0, .16, .05], [W, .16, .05], [W, .16, -22], [0, .16, -22], 0x8a8279)
    quad([W - 2.9 * k, 2.6, .5], [W, 2.6, .5], [W, 3.05, -2.4], [W - 2.9 * k, 3.05, -2.4], 0xa9a59b)
    caja(g, W - .2, W - .08, .1, 2.7, -2.3, 0, 0x7f5a3c)
    const telas = [0xe9e6db, 0xd2dbe2, 0xe9e6db, 0xe0893a, 0xe9e6db, 0x4e78ad]
    for (let i = 0; i < 6; i++) {
      const d = -1.6 - i * 3.3
      for (const s of lados) {
        const a = s < 0 ? .1 : W - .1, e = a - s * 1.35, b = a - s * 2.7
        if (s > 0 && !i) continue
        caja(g, Math.min(a, e), max(a, e), .1, .95, d - 1.35, d + 1.35, [0x8a5a3a, 0x436a8c, 0x5c7a4e][(i + (s > 0 ? 1 : 0)) % 3])
        const [p, q] = s < 0 ? [a, b] : [b, a], [h0, h1] = s < 0 ? [2.95, 2.45] : [2.45, 2.95]
        quad([p, h0, d + 1.5], [q, h1, d + 1.5], [q, h1, d - 1.5], [p, h0, d - 1.5], telas[(i + (s > 0 ? 2 : 0)) % 6])
        for (const t of [-1.4, 1.4]) box(b, 1.2, d + t, .05, 2.45, .05, 0x7c7a76)
      }
    }
    return
  }
  rejaPlegable(g, true, W - 2.8 * k, W - 1.9 * k, .15, 2.5, -.1)
  rejaPlegable(g, true, W - .9 * k, W - .2, .15, 2.5, -.1)
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1, a = s < 0 ? .5 + (i % 3) * .3 : W - .5 - (i % 3) * .3
    if (s > 0 && i < 8) continue
    box(a, 1.1 + (i % 4) * .05, -.6 - i * .62, .28, .3, .34, [0xe7b13b, 0xb5483e, 0x5f9a55, 0xe6d9b4, 0x3f73a8, 0xd9772f][i % 6])
  }
}

// Casa beige de dos plantas y esquina ochavada hacia el callejón. Bajos de
// revoque áspero, tiendas de barrio y carpintería metálica rojiza.
function casaBeigeMLop(g, detalle) {
  const { W, H, box, panel, label, ring } = g, k = W / 14.7, rojizo = 0x8d4034, gris = 0x9d978c
  const pts = [[0, 0], [W - 1.7, 0], [W, -1.6], [W, -9]]
  const [frente, chaflan, lado] = volumenPoligonal(g, detalle, pts, 0, H, [g.p.color, g.p.color, tinte(g.p.color, .9)], 0x9a8272)
  for (const [a0, a1] of [[.6, 2.9], [4.2, 6.6], [7.4, 9.9], [10.7, 12.4]]) ventanaPerfil(g, detalle, a0 * k, a1 * k, 4.15, 5.2, rojizo, { filas: 2, paso: .6, alf: 0xc4b798 })
  ventanaPerfil(chaflan, detalle, .3, chaflan.W - .3, 4.15, 5.3, rojizo, { filas: 2, paso: .5, alf: 0xc4b798, reja: 0x6e4036 })
  for (const a of [1, 4.4]) ventanaPerfil(lado, detalle, a, a + 1.9, 4.15, 5.2, rojizo, { alf: 0xc4b798 })
  const vanos = [
    ['reja', .5, 2.2, .06, 2.95, { mont: .6 }], ['tienda', 3.1, 4.7, .06, 2.95, { mont: .55, tile: 'abarrotes' }], ['cortina', 5.3, 6.1, .06, 2.6, { c: 0xa8a8a3 }],
    ['tienda', 7.6, 9.3, .06, 2.95, { mont: .6, tile: 'abarrotes' }], ['reja', 11.2, 12.5, .06, 2.95, { mont: .6 }],
  ]
  if (!detalle) {
    for (const L of [frente, chaflan]) { L.panel(L.W / 2, 1.62, .012, L.W, 3.1, gris, 'cemento'); L.box(L.W / 2, 3.24, .05, L.W, .1, .12, 0xb9ab8d); L.box(L.W / 2, H - .06, .12, L.W + .1, .14, .42, 0x9c7a63) }
    lado.box(lado.W / 2, H - .06, .06, lado.W, .14, .3, 0x9c7a63)
    for (const [a, c] of [[2.6, 0xb9b8b2], [7, 0x8d4a3c], [10.4, 0x9f9d97]]) box(a * k, H / 2, .11, .1, H - .2, .1, c)
    caja(g, 9.9 * k, 10.9 * k, .06, 2.35, 0, .05, 0x6a4a30)
    box(W * .5, 3.42, 1.15, .1, .1, .1, gris)
  } else hoja(g, false, 9.98 * k, 10.82 * k, 2.3, 0xa56a34, { d: .06, hojas: 1 })
  for (const v of vanos) vanoMercado(g, detalle, [v[0], v[1] * k, v[2] * k, ...v.slice(3)])
  vanoMercado(chaflan, detalle, ['tienda', .35, chaflan.W - .35, .06, 2.9, { mont: .5, tile: 'celulares' }])
  // Avisos redondos de recarga telefónica.
  if (!detalle) { box(6.9 * k, 2.35, .06, .02, .02, .1, 0x1d3f8f); ring(6.55 * k, 2.35, .07, 0, 0, .27, 0x1d3f8f, 16); chaflan.ring(chaflan.W * .5, 2.72, .09, 0, 0, .24, 0x1d3f8f, 16); return }
  label('tigo', 6.55 * k, 2.32, .085, .42, .2, blanco)
  chaflan.label('tigo', chaflan.W * .5, 2.7, .105, .38, .18, blanco)
  for (let i = 0; i < 8; i++) box((7.35 - (i % 2) * .34) * k, .3 + Math.floor(i / 2) * .3, .22, .3, .28, .3, [0xe9e7df, 0xc9a26b][i % 2])
  panel(12.9 * k, 1.55, .03, .5, .7, 0xe8e6dc)
}

// Casa republicana de la esquina de Montes: balcones de hierro blanco,
// cornisa de ménsulas y puertas granates sobre zócalo oscuro.
function casaRepublicanaMLop(g, detalle) {
  const { W, H, box, band, panel, frame, railing } = g, k = W / 8.6, n = 3
  if (!detalle) {
    band(.45, .85, .06, 0x6f665e)
    band(3.72, .22, .2, blanco); band(H - .62, .14, .14, blanco); band(H - .16, .32, .46, blanco)
    for (let i = 0; i < 12; i++) box((i + .5) * W / 12, H - .46, .16, .16, .34, .3, blanco)
    for (const f of [.02, .345, .655, .98]) caja(g, W * f - .16, W * f + .16, .9, H - .7, 0, .08, 0xf0e8d3)
  }
  for (let i = 0; i < n; i++) {
    const x = (1.6 + i * 2.7) * k
    if (!detalle) {
      tablero(g, x - .55, x + .55, .08, 2.55, 0x5e2a2c, .03, { hojas: 2 })
      panel(x, 2.9, .03, 1.1, .6, 0x5b6468, 'cristal')
      for (const s of lados) box(x + s * .66, 1.62, .05, .2, 3.1, .1, blanco)
      box(x, 3.3, .08, 1.7, .2, .18, blanco)
      panel(x, 5.25, .02, 1.14, 2.5, 0x3a3432); tablero(g, x - .5, x + .5, 4, 6.4, blanco, .035, { hojas: 2, paneles: 0xaebcc0 })
      for (const s of lados) box(x + s * .7, 5.25, .06, .2, 2.6, .12, blanco)
      box(x, 6.68, .1, 1.8, .18, .26, blanco); box(x, 3.92, .4, 1.9, .14, .8, blanco)
      for (const s of lados) box(x + s * .7, 3.72, .24, .14, .3, .42, blanco)
    } else {
      railing(x, 4, .74, 1.86, .92, 0xeceae2, true)
      for (const s of lados) for (const d of [.2, .47]) box(x + s * .93, 4.46, d, .03, .92, .03, 0xeceae2)
      for (const s of lados) box(x + s * .93, 4.92, .4, .04, .05, .7, 0xeceae2)
      frame(x, 1.55, .08, 1.12, 2.9, 0x3f1d1f, .05, .06)
    }
  }
}

export const fachadasMercadoLopez = {
  esquinaNOMLop, alaNorteWashMLop, portadaWashMLop, alaSurWashMLop,
  alaOesteAyaMLop, portadaAyaMLop, alaEsteAyaMLop, callejonAyaMLop, edificioBlancoMLop, iglesiaDomingoMLop, bancoSolMLop,
  esquinaNOCochaMLop, alaOesteCochaMLop, portadaCochaMLop, alaEsteCochaMLop, callejonCochaMLop, casaBeigeMLop, casaRepublicanaMLop,
}
