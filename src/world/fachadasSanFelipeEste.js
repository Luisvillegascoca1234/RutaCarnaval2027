import { C, hacia, juntas, losaS, medido, pintada, punto, tinte, tono, trapecio, V, verja, vidriera } from './piezasSanFelipe'

// San Felipe entre Potosí y Pagador, con sus dos vueltas: la casa curva de
// ladrillo, la verde de miradores, el Centro de Convenciones Centenario de la
// Facultad de Ingeniería y su tapia. s=0 en Potosí.
const blanco = 0xf0eee8, hierro = 0x2f3032, bandera = [0xc22b32, 0xf2c230, 0x1e7d4b]

// ------------------------------------------- casa curva de ladrillo pintado
const ladC = 0x935650, cremaL = 0xdccfae, zocL = 0x8a5a55, HL = 7.05, radio = 4.2
// Cuerpo común: bajo blanco, planta de ladrillo volada un palmo y banda crema.
function pisosCurva(m, a, b) {
  m.pano(a, b, .85, 2.75, 0xdad8d3, .008); m.trama(a, b, .04, .9, tono(zocL, 'piedra'), 'piedra', 1.5, .95, .03); m.pano(a, b, 2.75, 2.92, 0xc9c4ba, .16); m.trama(a, b, 2.92, 6, tono(ladC, 'ladrillo'), 'ladrillo', 1.3, .95, .16); m.pano(a, b, 6, HL, cremaL, .16); m.fino(() => m.pano(a, b, 6, 6.05, tinte(cremaL, .75), .166))
}
// Quiebros de la curva: del frente de San Felipe al de Potosí en 5 paños.
function arcoCurva(e) {
  const { g } = e, A = [radio, 0], B = punto(g, ...hacia(V.potosiE, C.potosiEN, radio)), O = [radio, -radio], n = 5
  return Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI / 2 * i / n; return i === 0 ? B : i === n ? A : [O[0] - Math.cos(t) * radio, O[1] + Math.sin(t) * radio] })
}
const curvaLadrilloSfeS = medido(0, 20.1, (e) => {
  const { g } = e, P = arcoCurva(e), W = g.W, S = (a) => a / e.k
  e.base(() => { for (let i = 1; i < P.length; i++) { const [p, q] = [P[i - 1], P[i]]; g.quad([p[0], -.3, p[1]], [q[0], -.3, q[1]], [q[0], HL, q[1]], [p[0], HL, p[1]], cremaL) } g.quad([radio, -.3, 0], [W, -.3, 0], [W, HL, 0], [radio, HL, 0], cremaL); g.quad([W, -.3, 0], [W, -.3, -9], [W, HL, -9], [W, HL, 0], 0xb9a68a); g.quad([W, -.3, -9], [P[0][0], -.3, -9], [P[0][0], HL, -9], [W, HL, -9], 0xb9a68a) })
  for (let i = 1; i < P.length; i++) {
    const [p, q] = [P[i - 1], P[i]], L = Math.hypot(q[0] - p[0], q[1] - p[1])
    medido(0, L, (m) => { pisosCurva(m, 0, L); m.caja(-.03, L + .03, HL - .02, HL + .14, -.2, .3, 0x8f8a84); if (i === 2) { m.en(.16, (r) => r.ventana(.2, L - .2, 4.6, 6, 0x9a3f3a, { hojas: 2, cuadros: 2, tile: 'cortina' })); m.ventana(.25, L - .3, 1.15, 2.45, 0x5b4a40, { hojas: 2, reja: hierro }) } if (i === 4) { m.en(.16, (r) => r.ventana(.12, L - .12, 4.6, 6, 0x9a3f3a, { hojas: 2, cuadros: 2, tile: 'cortina' })); m.fino(() => { m.g.ring(m.X(L / 2), 2.05, .03, 0, 0, .26, 0x3b3f96, 18); m.texto('tigo', L / 2 - .2, L / 2 + .2, 2.05, .14, blanco, .036) }); pintada(m, .1, L - .1, 1.35, 0x4a5a66, 1) } })(g.plano(...p, ...q), e.detalle)
  }
  e.base(() => { const O = punto(g, ...V.potosiE); for (let i = 1; i < P.length; i++) g.quad([O[0], .17, O[1]], [O[0], .17, O[1]], [P[i][0], .17, P[i][1]], [P[i - 1][0], .17, P[i - 1][1]], losaS) })
  const s0 = S(radio); pisosCurva(e, s0, 20.1); e.caja(s0, 20.1, HL - .02, HL + .14, -.2, .3, 0x8f8a84); e.base(() => { e.cara([[s0, 2.75, 0], [20.1, 2.75, 0], [20.1, 2.75, .16], [s0, 2.75, .16]], 0xb5b0a6) })
  e.en(.16, (m) => { for (const [a, b] of [[5.3, 7.3], [9.6, 11.4], [14, 15.8], [17, 19.4]]) { m.ventana(a, b, 4.55, 6, 0x9a3f3a, { hojas: b - a > 2.2 ? 4 : 3, cuadros: 3, tile: 'cortina' }); m.caja(a - .08, b + .08, 4.42, 4.54, 0, .1, 0xc9bfa8) } })
  // Portón pardo bajo el rótulo de la peluquería.
  e.vano('porton', 5.6, 7.35, .12, 2.35, 0x4b2c26, { hojas: 2, cuart: 3 }); e.caja(5.2, 7.5, 2.75, 3.75, .1, .24, 0x37313a); e.fino(() => { e.texto('SALÓN DE PELUQUERÍA', 5.3, 7.4, 3.55, .19, 0xe5b53a, .25); e.texto('AMELI', 5.7, 7, 3.28, .2, 0xd8dbe2, .25); for (let i = 0; i < 6; i++) e.pano(5.3 + i * .36, 5.58 + i * .36, 2.83, 3.12, [0xc9a48a, 0x7a92b0, 0xb0564f][i % 3], .25) })
  for (const [a, b] of [[9.6, 10.95], [14.1, 15.6]]) { e.ventana(a, b, 1.15, 2.5, a > 12 ? 0x2f4f7c : 0x5b4a40, { hojas: 2, cuadros: a > 12 ? 2 : 3, tile: 'cortina', reja: a > 12 ? undefined : hierro }); e.caja(a - .08, b + .08, 1.02, 1.14, 0, .12, 0x9a8f86) }
  // Portón de barrotes anchos.
  e.pano(16.5, 19.3, .05, 2.8, 0x2f2a26, .034); e.base(() => { e.pano(16.5, 19.3, .05, 1.9, 0x8f8161, .04) }); e.fino(() => { for (let s = 16.55; s < 19.3; s += .17) e.caja(s, s + .09, .08, 2.75, .05, .1, 0xb8a981); for (const y of [.2, 1.85, 2.7]) e.pano(16.5, 19.3, y, y + .06, 0x8f8161, .11) })
  pintada(e, 8.2, 9.5, 1.3, 0x3f97b5, 2); pintada(e, 12.4, 13.9, 1.55, 0x3f97b5, 2); e.medidor(15.95, 1.9); e.medidor(15.95, 1.5); e.marco(15.35, 15.8, .2, .8, .04, 0x77726b, .05, true); e.caja(15.7, 20.1, 2.3, 2.42, 0, .02, 0xb9b3a7); e.tubo(19.95, .1, 6.9, 0xc7c9c8, .2)
  // Faldón de chapa de poca pendiente, recogido en la curva.
  const cima = [radio + 1.2, -radio - 1.2], y1 = HL + 1; e.base(() => { for (let i = 1; i < P.length; i++) g.quad([P[i - 1][0], HL + .1, P[i - 1][1]], [P[i][0], HL + .1, P[i][1]], [...[cima[0], y1], cima[1]], [cima[0], y1, cima[1]], 0x8f8a84); g.quad([radio, HL + .1, .3], [W, HL + .1, .3], [W, y1, cima[1]], [cima[0], y1, cima[1]], 0x8f8a84); g.quad([W, HL, -9], [P[0][0], HL, -9], [cima[0], y1, cima[1]], [W, y1, cima[1]], 0x7f7a75); g.quad([W - .02, HL, 0], [W - .02, HL, -9], [W - .02, y1, cima[1]], [W - .02, y1, cima[1]], 0xb9a68a) })
})
const curvaPotosiSfeS = medido(0, 5.9, (e) => {
  const { g } = e, fin = 5.9 - radio / e.k, W = g.W - radio
  e.base(() => { g.quad([0, -.3, 0], [W, -.3, 0], [W, HL, 0], [0, HL, 0], cremaL); g.quad([0, -.3, -8], [0, -.3, 0], [0, HL, 0], [0, HL, -8], 0xb9a68a); g.quad([0, HL + .1, .3], [W, HL + .1, .3], [W, HL + 1, -5.4], [0, HL + 1, -5.4], 0x8f8a84) })
  pisosCurva(e, 0, fin); e.caja(0, fin, HL - .02, HL + .14, -.2, .3, 0x8f8a84); e.en(.16, (m) => m.ventana(.3, 1.55, 4.6, 6, 0x9a3f3a, { hojas: 3, cuadros: 2, tile: 'cortina' })); e.ventana(.35, 1.5, 1.15, 2.4, 0x5b4a40, { hojas: 2, reja: hierro }); e.fino(() => { for (let i = 0; i < 6; i++) e.g.ring(e.X(.52 + (i % 3) * .38), 1.55 + (i >> 1) % 2 * .42, .16, 0, 0, .1, [0xc23c40, 0xe5b53a, 0x3f7fb5, 0xe9e4d2][i % 4], 10) })
})

// --------------------------------------------- casa verde de los miradores
// Dos cuerpos volados desiguales, el oriental con el canto en bisel, y el
// paño hundido de la puerta entre ambos. Cartuchos coral de esquinas mordidas.
const verdeM = 0x47806e, coral = 0xb9604f
const cartucho = (m, a, b, y0, y1) => { const q = .14, h = .13; m.base(() => { m.caja(a + q, b - q, y0, y1, 0, .025, coral); m.caja(a, b, y0 + h, y1 - h, 0, .025, coral) }); m.fino(() => { for (const [s, y] of [[a + q * .5, y0 + h * .5], [b - q * .5, y0 + h * .5], [a + q * .5, y1 - h * .5], [b - q * .5, y1 - h * .5]]) m.g.ring(m.X(s), y, .012, 0, 0, .06, coral, 8) }) }
const verdeMiradoresSfeS = medido(20.1, 29.4, (e) => {
  const v = .6, H = 6.1, roble = 0x8a6440, vent = (m, a, b, y0, y1, n) => { m.ventana(a, b, y0, y1, roble, { hojas: n, tile: 'visillo', poyo: 0xb39a80 }); m.caja(a - .08, b + .08, y0 - .14, y0 - .03, 0, .12, 0xa98f76) }
  e.base(() => {
    e.caja(20.1, 23, 2.85, H, 0, v, verdeM); e.caja(28.9, 29.4, 2.75, H, 0, .12, coral); e.cara([[20.1, 2.84, 0], [23, 2.84, 0], [23, 2.84, v], [20.1, 2.84, v]], tinte(verdeM, .7))
    // Cuerpo oriental: frente recto y bisel hacia la medianera.
    e.cara([[25, 2.85, 0], [25, 2.85, v], [25, H, v], [25, H, 0]], verdeM); e.cara([[25, 2.85, v], [28.1, 2.85, v], [28.1, H, v], [25, H, v]], verdeM); e.cara([[28.1, 2.85, v], [28.9, 2.85, .05], [28.9, H, .05], [28.1, H, v]], verdeM); e.cara([[25, 2.84, 0], [28.9, 2.84, 0], [28.1, 2.84, v], [25, 2.84, v]], tinte(verdeM, .7))
    e.caja(20.1, 29.4, H - .02, H + .06, -.3, v + .4, 0x7a3f35); e.caja(20.05, 29.45, H + .06, H + .26, v + .32, v + .42, 0xa3503f)
  })
  e.trama(20.1, 29.4, .2, 2.85, tono(verdeM, 'cemento'), 'cemento', 3, 3, .006); e.trama(23, 25, 2.85, H, tono(verdeM, 'cemento'), 'cemento', 3, 3, .006); e.zocalo(.22, 0x9a4a3a, 'baldosa', 22.6, 29.4, 0xc0776a)
  e.en(v, (m) => { m.trama(20.1, 23, 2.85, H, tono(verdeM, 'cemento'), 'cemento', 3, 3, .006); m.trama(25, 28.1, 2.85, H, tono(verdeM, 'cemento'), 'cemento', 3, 3, .006); vent(m, 20.65, 22.8, 4.25, 5.7, 4); cartucho(m, 20.8, 22.7, 3.2, 3.95); vent(m, 25.4, 27.95, 4.35, 5.7, 4); cartucho(m, 26.1, 27.7, 3.25, 3.95) })
  vent(e, 23.45, 24.1, 4.7, 5.45, 1); cartucho(e, 23.15, 24.9, 3.3, 4.4)
  e.persiana(20.35, 22.6, 2.2, 0x7b3a35); e.pano(20.35, 22.6, 2.2, 2.6, 0x8a4a42, .04); e.fino(() => { for (let s = 20.42; s < 22.6; s += .13) e.pano(s, s + .05, 2.2, 2.6, 0x5f2f2b, .046) }); e.marco(20.35, 22.6, .1, 2.6, .07, tinte(verdeM, .8), .05)
  e.pano(23.1, 23.5, .3, 2.55, 0x7f978c, .03); e.fino(() => { for (let y = .55; y < 2.5; y += .24) e.pano(23.1, 23.5, y, y + .03, 0x4f6a5f, .034); e.pano(23.29, 23.31, .3, 2.55, 0x4f6a5f, .034) }); e.vano('porton', 23.85, 24.8, .25, 2.4, 0xb98549, { hojas: 1, cuart: 5 }); e.caja(23.65, 25, 0, .24, 0, .35, 0xa39b8f); e.base(() => { e.cara([[23.45, 2.98, .05], [25.15, 2.98, .05], [25.15, 2.78, .75], [23.45, 2.78, .75]], 0x8a9a8c); e.caja(23.45, 25.15, 2.66, 2.8, .68, .76, 0xb98a78); e.caja(23.45, 25.15, 2.6, 2.7, 0, .68, 0x6f5a4e) })
  e.ventana(25.9, 28.2, .95, 2.45, roble, { hojas: 4, cuadros: 2, tile: 'cortina' }); e.marco(25.9, 28.2, .95, 2.45, .08, 0x24493f, .05, true); e.medidor(25.3, 1.65); e.marco(23.1, 23.5, .3, .8, .03, 0xb9b9b0, .05, true); e.fino(() => { e.pano(22.75, 23, 1.75, 2.15, 0xe9e7e0, .03); e.pano(22.8, 22.95, 1.95, 2.08, 0xc0393b, .034) })
  e.fino(() => { e.linea(24.55, 2.95, 24.95, 5.35, .04, 0xd9d4c8, .42); bandera.forEach((c, i) => { const q = i * .17; e.cara([[24.62 + q, 3.05 + q * .5, .44], [24.79 + q, 3.12 + q * .5, .5], [24.86 + q * .5, 5.15 - q, .46], [24.8 + q * .4, 5.25 - q, .43]], c) }) }); e.tubo(29.3, .1, 6.2, 0x8f4a3c, .1); e.derecha(29.39, 8, v, (m) => m.trama(0, 8 + v, 3, H, 0xb56a52, 'ladrillo', 1.6, 1.1))
})

// ------------------------------- Centro de Convenciones Centenario (FNI)
const cremaF = 0xd9c79f, vidF = 0x2f3a55, claroF = 0xe4e1da
const centenarioSfeS = medido(29.4, 46, (e) => {
  const ret = -3.4, y0 = 8.7, y1 = 13.6, fondo = 26, piedra = 0xcfc8ba
  // Cuerpo retirado con sus dos plantas en sombra, terraza y losas.
  e.base(() => { e.caja(29.9, 45.6, -.3, 3.3, -fondo, ret - 1.6, 0x5a544e); e.caja(29.9, 45.6, 3.3, 4.35, -fondo, ret + .5, claroF); e.caja(29.9, 45.6, 4.35, 6.6, -fondo, ret - 2.6, 0x4d443d); e.caja(29.9, 45.6, 6.45, 6.75, -fondo, ret + .2, cremaF); e.caja(29.9, 45.6, 6.75, y0, -fondo, ret - .8, 0xc7b48d); e.caja(29.4, 46, -.3, .1, ret - 1.7, -.2, 0xb0aaa0) })
  e.en(ret - 1.58, (m) => { vidriera(m, 30.6, 35.4, .4, 3.1, 4, [2.4], 0x4a4744, 0x4b545c); vidriera(m, 40.9, 45.2, .4, 3.1, 4, [2.4], 0x4a4744, 0x4b545c) }); e.en(ret - 2.58, (m) => { for (const [a, b] of [[30.8, 35.2], [41.2, 45]]) m.pano(a, b, 4.6, 6.2, 0x7a5a44, .01, 'cristal') }); e.fino(() => { for (const [a, b] of [[30.2, 35.3], [40.8, 45.4]]) e.caja(a, b, 4.75, 4.8, ret + .38, ret + .43, 0xa9a59b) })
  // Columnas y jabalcones que reciben el volumen volado.
  for (const s of [32.35, 35.55, 41, 44]) e.base(() => { e.caja(s - .24, s + .24, 0, 6.5, ret + .1, ret + .6, cremaF); e.cara([[s - .2, 6.3, ret + .6], [s + .2, 6.3, ret + .6], [s + .2, y0, -.1], [s - .2, y0, -.1]], tinte(cremaF, .92)); for (const t of [-.2, .2]) e.cara([[s + t, 6.3, ret + .2], [s + t, 6.3, ret + .6], [s + t, y0, -.1], [s + t, y0, -.6]], tinte(cremaF, .82)) })
  // Volumen de vidrio oscuro con flancos esviados y faja crema.
  const F = [[29.9, -3.1], [31, .25], [44.9, .25], [46, -3.1]]
  e.base(() => { for (let i = 1; i < 4; i++) { const [a, da] = F[i - 1], [b, db] = F[i]; e.cara([[a, y0, da], [b, y0, db], [b, y1, db], [a, y1, da]], cremaF) } e.cara([[29.9, y0, -3.1], [46, y0, -3.1], [44.9, y0, .25], [31, y0, .25]], 0xd3c39d); e.cara([[31, y1, .25], [44.9, y1, .25], [46, y1, -3.1], [29.9, y1, -3.1]], 0xb9b2a4); e.caja(29.9, 46, y0, y1, -fondo, -3.1, 0xd9d4c8) })
  for (let i = 1; i < 4; i++) { const [a, da] = F[i - 1], [b, db] = F[i], n = i === 2 ? 9 : 3; e.pliegue(a, da, b, db, (m) => { m.pano(a + .12, b - .12, y0 + .3, y1 - .35, vidF, .02, 'espejo'); m.pano(a + .12, b - .12, y0 + .3, y0 + .95, 0x232c40, .03); m.fino(() => { m.reticula(a + .12, b - .12, y0 + .95, y1 - .35, n, [y0 + 2.6], 0x1c2333, .036, .04) }); m.caja(a, b, y1 - .3, y1 + .1, -.2, .08, cremaF); m.caja(a, b, y0 - .02, y0 + .25, -.2, .06, tinte(cremaF, .95)) }) }
  // Cilindro de vidrio del acceso con el nombre en arco y el escudo.
  const cs = 38, r = 2.35, dc = ret + .7; e.curva(cs, dc, r, 0, 180, 12, .1, 8.35, (i) => [0x23262e, 0x2f333c, 0x474c55, 0x1f2229, 0x343841, 0x5a5f66, 0x262931, 0x3a3e47][(i * 3) % 8]); e.fino(() => { e.nervios(cs, dc, r + .01, 0, 180, 6, .1, 8.3, 0x20283a, .05); for (const y of [2.7, 5.3]) e.curva(cs, dc, r + .012, 0, 180, 12, y, y + .05, 0x20283a) }); e.curva(cs, dc, r + .12, 0, 180, 12, 8.3, 8.6, cremaF); e.curva(cs, dc, r + .1, 0, 180, 12, 0, .3, 0xa9a194); e.tapa(cs, dc, r + .1, 0, 180, 12, 8.6, cremaF)
  const rotula = (txt, y, h, grados) => { const n = txt.length; [...txt].forEach((l, i) => { const t = (90 + grados * (.5 - (i + .5) / n)) * Math.PI / 180, q = r + .05, s = cs + Math.cos(t) * q / e.k, d = dc + Math.sin(t) * q, u = .16; if (l !== ' ') e.pliegue(s - Math.sin(t) * u / e.k, d + Math.cos(t) * u, s + Math.sin(t) * u / e.k, d - Math.cos(t) * u, (m) => m.texto(l, m.s0, m.s1, y, h, 0xf2f2f0, .01)) }) }
  rotula('CENTRO DE CONVENCIONES', 7.6, .36, 148); rotula('CENTENARIO', 7.05, .4, 78); e.en(dc + r + .03, (m) => { m.fino(() => { const x = m.X(cs), esc = (u, d, c) => { m.g.quad([x - .38 * u, 6.2, d], [x + .38 * u, 6.2, d], [x + .38 * u, 6.2 + .36 * u, d], [x - .38 * u, 6.2 + .36 * u, d], c); m.g.quad([x, 6.2 - .58 * u, d], [x + .38 * u, 6.2, d], [x, 6.21, d], [x - .38 * u, 6.2, d], c) }; esc(1, 0, 0xe4e6ea); esc(.86, .006, 0x3a4f86); m.g.ring(x, 6.14, .012, 0, 0, .2, 0xe4e6ea, 12); m.texto('FNI', cs - .3, cs + .3, 6.42, .13, 0xf2f2f0, .014) }) })
  // Verja de la calle con los escudos de la facultad.
  e.base(() => { for (const s of [29.5, 35.3, 40.3, 45.9]) for (const t of [-.14, .14]) e.caja(s + t - .05, s + t + .05, 0, 2.7, -.2, -.1, 0xdedcd6); e.caja(29.4, 46, 0, .16, -.32, -.02, 0xb0aaa0); for (const y of [.35, 1.95, 2.4]) e.caja(29.5, 45.9, y, y + .06, -.18, -.12, hierro) })
  verja(e, 29.7, 45.8, .16, 2.45, hierro, -.14, .17); e.fino(() => { for (let s = 29.8; s < 45.7; s += .34) { e.linea(s, 1.95, s, 2.4, .02, hierro, -.11); e.linea(s, .4, s + .17, .9, .02, hierro, -.11) } })
  for (const s of [31.1, 33.9, 38, 42.1, 44.8]) { e.base(() => { const q = .27, D = -.06, f = (u) => [[s - q * u, 1.75, D], [s + q * u, 1.75, D], [s + q * u, 1.3, D], [s, 1.02 + .27 * (1 - u), D]]; e.cara([[s - q * 1.15, 1.8, D - .01], [s + q * 1.15, 1.8, D - .01], [s + q * 1.15, 1.26, D - .01], [s - q * 1.15, 1.26, D - .01]], 0xe6e8ea); e.cara([[s - q * 1.15, 1.27, D - .01], [s + q * 1.15, 1.27, D - .01], [s, .92, D - .01], [s, .92, D - .01]], 0xe6e8ea); e.cara(f(1), 0x2b62a8); e.cara([[s - q, 1.75, D], [s, 1.02, D], [s - q, 1.3, D], [s - q, 1.3, D]], 0x2b62a8) }); e.texto('FNI', s - .25, s + .25, 1.52, .22, blanco, -.05) }
  // Naves grises del fondo y costado blanco de ventanas cuadradas.
  e.base(() => { for (const [a, b, h] of [[30.2, 37.6, 12.2], [38.2, 45.6, 11.4]]) { const m = (a + b) / 2; e.cara([[a, h, -4], [m, h + 2.6, -4], [m, h + 2.6, -fondo], [a, h, -fondo]], 0x9ba0a2); e.cara([[m, h + 2.6, -4], [b, h, -4], [b, h, -fondo], [m, h + 2.6, -fondo]], 0x8b9092); e.cara([[a, h, -fondo], [b, h, -fondo], [m, h + 2.6, -fondo], [m, h + 2.6, -fondo]], 0xc9c4b8) } })
  e.derecha(46.01, fondo, -3.1, (m) => { m.pano(0, fondo - 3.1, .1, y1, 0xe3e1da, .01); for (const y of [6.7, 9]) for (const s of [6, 8.2, 10.4]) m.pano(s, s + 1.5, y, y + 1.6, 0x2d2f33, .02) }); e.izquierda(29.89, fondo, -3.1, (m) => m.trama(0, fondo - 3.1, 6, y1, 0xc9b9a0, 'cemento', 4, 4))
})

// Tapia de bloque con pilares crema y el portón de chapa.
const muroFniSfeS = medido(46, 85.2, (e) => {
  const blo = 0xa59d8e, cre = 0xd3c5a4, H = 3.75
  e.base(() => { e.caja(50.9, 85.2, .5, H, -.22, 0, blo); e.caja(50.9, 85.2, -.3, .52, -.26, .05, cre); e.caja(50.9, 85.2, H - .02, H + .14, -.28, .06, 0xb5ae9f); for (const s of [51, 54.8, 58.9, 63, 67.4, 71.3, 75.2, 80, 85]) e.caja(s - .16, s + .16, 0, H + .02, -.24, .07, cre) })
  // Bloque visto a soga, con piezas de distinto gris.
  e.fino(() => { const alto = .21, largo = .42, r = e.g.r; for (let y = .56, j = 0; y < H - .1; y += alto, j++) { e.pano(51, 85.1, y - .012, y, 0x857c6e, .012); for (let s = 51 + (j % 2) * largo / 2; s < 85; s += largo) { e.pano(s - .007, s + .007, y, Math.min(H, y + alto - .012), 0x857c6e, .012); if (r() < .16) e.pano(s + .007, Math.min(85.1, s + largo - .007), y, Math.min(H, y + alto - .012), tinte(blo, .86 + .26 * r()), .01) } } })
  // Portón rojo con peto de barrotes y pintada sin lectura.
  e.caja(46.7, 50.9, .08, 3, -.1, -.02, 0x8c2b32); for (const s of [46.75, 48.8, 50.85]) e.caja(s - .07, s + .07, 0, 3.7, -.14, .02, 0x6a2a2c); e.fino(() => { for (let s = 46.9; s < 50.8; s += .17) e.pano(s, s + .05, .12, 2.95, 0x752329, -.012); for (let s = 46.9; s < 50.8; s += .16) e.pano(s, s + .025, 3, 3.6, 0x6a2a2c, -.04); e.pano(46.8, 50.8, 3.56, 3.62, 0x6a2a2c, -.036) }); pintada(e, 47.4, 49.6, 1.1, 0xc9c2bc, 2); e.caja(46, 46.7, 0, 3, -.3, 0, cre)
  pintada(e, 60, 62.2, 1.5, 0x5f5a54, 1); pintada(e, 77, 79, 1.35, 0x6a4a50, 1)
})

// ----------------------------------- edificio crema de los arcos granates
const cremaA = 0xd4b784, granA = 0x7a2f42, HR = 5.05
function arcoGranate(e, a, b) {
  const y0 = 1.3, ya = 3.4, w = (b - a) * e.k / 2, f = Math.min(.72, .3 + w * .24), t = .32, n = 14, m = (a + b) / 2, arr = (i, q) => { const u = Math.PI * i / n; return [m - Math.cos(u) * (w + q) / e.k, ya + Math.sin(u) * (f + q * .95)] }
  e.base(() => { for (let i = 0; i < n; i++) { const p = arr(i, 0), q = arr(i + 1, 0), P = arr(i, t), Q = arr(i + 1, t); e.cara([[p[0], ya - .02, .014], [q[0], ya - .02, .014], [...q, .014], [...p, .014]], 0xe0c796); e.cara([[...p, .07], [...q, .07], [...Q, .07], [...P, .07]], granA); e.cara([[...p, .014], [...q, .014], [...q, .07], [...p, .07]], tinte(granA, .8)); e.cara([[...P, 0], [...Q, 0], [...Q, .07], [...P, .07]], tinte(granA, .9)) } for (const s of [a - t / e.k, b]) e.caja(s, s + t / e.k, y0 - .02, ya, 0, .07, granA) })
  e.pano(a, b, y0, ya, 0x3a2f28, .02, 'cristal'); e.fino(() => { for (let s = a + .1; s < b; s += .19) e.pano(s, s + .035, y0, ya, 0x6b5a48, .07); for (const y of [y0 + .1, y0 + .75, y0 + 1.45, ya - .1]) e.pano(a, b, y, y + .05, 0x5b4a3b, .074) })
}
const arcosGranateSfeS = medido(85.2, 112.6, (e) => {
  e.trama(85.2, 112.6, .55, HR, tono(cremaA, 'cemento'), 'cemento', 4, 4, .006); e.laja(85.2, 112.6, .04, .62, 0x9a8466, 0xb8a888, .022); for (const [a, b] of [[88.85, 91.45], [97.1, 100], [106.2, 109.7]]) arcoGranate(e, a, b)
  e.caja(111.9, 112.6, 0, HR + 1.1, 0, .16, granA); e.caja(85.2, 111.9, HR - .05, HR + .2, -.1, .42, 0x8f9696); e.fino(() => { for (let s = 85.4; s < 111.8; s += 2.1) e.caja(s, s + .06, HR - .06, HR + .22, .4, .45, 0x747b7b); for (const s of [87.2, 92.6, 94.4, 101.6, 105.1, 111.2]) e.caja(s, s + .15, HR - .22, HR - .05, .02, .35, 0x7a5a42) }); e.tubo(102.2, 4.3, 5, 0x7a4b3a, .16)
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .3, color: 0x8f9696, fondo: 9 }, HR + .16, 85.2, 111.9); e.base(() => { e.caja(86, 86.6, HR + .3, HR + 1.5, -1.6, -1, 0xa8705a); e.caja(85.9, 86.7, HR + 1.6, HR + 1.7, -1.7, -.9, 0x9a5a40) })
})
// Paño corto sobre Pagador: ventanal de arco entre pilastras.
const arcosPagadorSfeS = medido(0, 5.5, (e) => { e.trama(0, 5.5, .55, 6.2, tono(cremaA, 'cemento'), 'cemento', 4, 4, .006); e.laja(0, 5.5, .04, .62, 0x9a8466, 0xb8a888, .022); arcoGranate(e, 1.35, 4.15); for (const s of [0, 4.95]) e.caja(s, s + .55, 0, 6.2, 0, .16, granA); e.caja(-.05, 5.55, 6.15, 6.35, -.4, .22, granA); e.caja(.55, 4.95, 5.3, 5.42, 0, .08, granA) })

export const fachadasSanFelipeEste = { curvaLadrilloSfeS, curvaPotosiSfeS, verdeMiradoresSfeS, centenarioSfeS, muroFniSfeS, arcosGranateSfeS, arcosPagadorSfeS }
