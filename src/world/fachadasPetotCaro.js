import { arcoEsquina } from './esquinaCircular'
import { almenas, arcoRomano, calvas, cartela, cegado, cerco, cubo, espigaAncha, juntas, letraTigo, medianera, medido, mitra, ola, papeles, paves, rejaLabrada, sillarejo, tinte, tono, trapecio, verja, vidriera, viva } from './piezasPetotMercado'

// Petot entre Caro y Cochabamba. En la acera este s=0 es la esquina de Caro;
// en la oeste, la de Cochabamba.
const blanco = 0xf1f0ea, horm = 0xa39b8f, lad = 0xb9694c

// --------------------------------------------------------------- acera este
// Local de Viva: la ola verde continúa la del chaflán y la de Caro.
const vivaPetM = medido(1.9, 8.1, (e) => {
  const verde = 0x9ccb88, claro = 0xeceef0
  e.pano(1.9, 8.1, .05, 6.8, claro); e.caja(1.9, 8.1, 6.84, 7.04, -.3, .12, 0xa89a80)
  ola(e, 1.9, 8.1, .05, (s) => s < 3.4 ? 2.95 - (s - 1.9) * .22 : 2.62 + Math.max(0, s - 4.2) ** 2 * .105, verde, .014, 16)
  viva(e, 2.95, 5.4, 5.6, 6.35, 0xa9d594, 0xdfe9d6); e.texto('estás vivo', 4.15, 5.55, 5.32, .24, 0x5f6876)
  e.base(() => { e.g.ring(e.X(3.6), 3.4, .03, 0, 0, .52, 0x4f74b8, 24); e.g.ring(e.X(4.05), 3.78, .034, 0, 0, .15, 0x4f74b8, 14) }); e.fino(() => { e.g.ring(e.X(4.05), 3.78, .038, .13, .13, .03, claro, 14); e.texto('PUNTO', 3.15, 4.05, 3.38, .22, blanco, .045) }); viva(e, 4.2, 5.15, 3.2, 3.55, 0x7cbf6a, null, .08)
  for (const [a, b, n] of [[2.9, 4.2, 3], [5.75, 7.6, 4]]) { e.ventana(a, b, 4.15, 5.1, 0x6a3f36, { hojas: n, cuadros: 2, tile: 'cristal' }); e.caja(a - .12, b + .12, 4, 4.12, 0, .16, 0xe6e6e2) }
  paves(e, 6.5, 7.25, 1, 2.15, 0xa99f9a, 0xdcd6cf); e.caja(1.95, 5.1, 0, .98, 0, .22, 0x8a6f66); e.caja(1.95, 5.1, .96, 1.06, 0, .26, 0x9c8178); e.fino(() => { e.linea(5.2, 1.65, 6.4, 2, .02, 0x6f9a63, .02); e.linea(7.2, 2.4, 7.9, 3.3, .02, 0x6f9a63, .02); for (let s = 2.3; s < 5; s += .62) e.pano(s, s + .02, .05, .95, 0x6d554d, .225) }); e.tubo(7.95, 2.7, 6.7, 0xd9d2c4, .06)
})

// Casa de ladrillo hueco sin revocar, con aletas de ladrillo entre ventanas.
const ladrilloAletasPetM = medido(8.1, 16.1, (e) => {
  const L = 0xb8644a, v = .5
  e.caja(8.1, 13.6, 2.95, 9.6, 0, v, L); e.en(v, (m) => m.trama(8.1, 13.6, 3.1, 9.6, tono(0xb5674f, 'ladrillo'), 'ladrillo', 1.5, 1.1, .006)); e.caja(8.1, 13.6, 2.85, 3.12, 0, v + .03, horm)
  e.trama(13.6, 16.1, 3, 10, 0xb0a393, 'cemento', 2.6, 2.6, .006); for (const y of [5.9, 8.9]) e.caja(8.1, 13.6, y, y + .24, v, v + .03, horm)
  for (const s of [8.25, 8.5, 10.55, 10.85, 12.95, 13.25]) { e.caja(s, s + .16, 3.15, 10.05, v, v + .24, tinte(L, 1.1)); e.fino(() => { for (let y = 3.3; y < 10; y += .3) e.pano(s, s + .16, y, y + .16, tinte(L, .72), v + .246) }) }
  e.en(v, (m) => { for (const [a, b] of [[8.75, 10.4], [11.1, 12.8]]) for (const y of [4, 6.95]) { m.ventana(a, b, y, y + 1.4, 0xa0443a, { hojas: 3, cuadros: 2, tile: 'visillo' }); m.pano(a + .1, b - .1, y + .1, y + 1.2, 0xe2ded4, .046, 'cortina'); m.caja(a - .08, b + .08, y - .1, y, 0, .08, horm) } })
  // Bajo de persianas crema.
  e.trama(8.1, 13.6, .04, 2.9, 0xa39a8c, 'cemento', 2.6, 2.6, .006); e.persiana(8.2, 9.2, 2.6, 0xc9bb93, .9); e.pano(8.2, 9.2, .1, .85, 0xa5563f, .02, 'ladrillo'); e.persiana(9.55, 11.2, 2.65, 0xc9bb93); e.persiana(11.45, 13.35, 2.65, 0xb9ad8d); e.medidor(9.38, 1.7)
  // Franja estrecha: pilar de hormigón, ventanas del recodo y puerta.
  e.caja(14.35, 14.62, 0, 10, 0, .12, 0xb9b1a3); e.ventana(13.75, 14.3, 4.3, 5.6, 0x8a8378, { hojas: 1, tile: 'cortina' }); e.trama(13.6, 16.1, 5.9, 6.6, tono(0xb5674f, 'ladrillo'), 'ladrillo', 1.5, 1.1, .014); e.ventana(14.75, 15.9, 4.25, 5.6, 0x7d766a, { hojas: 3, tile: 'cortina' }); e.ventana(14, 15.6, 7.6, 9.2, 0xc7c2b6, { hojas: 3, tile: 'cristal' }); e.persiana(13.7, 14.3, 2.6, 0xb9ad8d)
  e.puerta(14.8, 15.55, 2.5, 0x9a6236, { y0: .2, montante: .5, hojas: 1 }); e.trama(15.6, 16.1, .1, 2.9, tono(0xb0846e, 'ladrillo'), 'ladrillo', 1.3, .9, .014); e.medidor(15.85, 1.55); e.medidor(15.85, .75); e.tubo(8.35, 3, 9.3, 0xcfc9bb, v + .3); e.caja(8.1, 16.1, 9.95, 10.08, -.3, .06, horm)
})

// Edificio de miradores: marco rojo, fajas doradas y columna de vidrio.
const miradoresRojosPetM = medido(16.1, 26.8, (e) => {
  const rojo = 0xb93a42, claro = 0xece8de, oro = 0xc9a45c, H = 12.8, ret = -.9, fondo = 10, vid = 0x4a4640, niveles = [[4.4, 5.85], [7.45, 8.95], [10.4, 11.75]]
  e.caja(16.2, 26.7, -.3, H - .4, -fondo, ret, 0xb3a090); e.caja(16.1, 26.8, 3.1, H - .4, ret, 0, claro); e.izquierda(16.2, fondo, 0, (m) => m.trama(0, fondo, 9.5, H - .4, 0xb39c84, 'cemento', 3, 3)); e.derecha(26.7, fondo, 0, (m) => m.trama(0, fondo, 5, H - .4, 0xb09a80, 'cemento', 3, 3))
  for (const s of [16.1, 26.6]) e.caja(s, s + .2, 2.9, H, -.2, .3, rojo)
  // Los dos cuerpos en chaflán, con sus tres ventanales corridos.
  for (const lado of [0, 1]) {
    const F = (s) => lado ? 42.9 - s : s, P = [[16.3, .5], [18.9, .72], [19.75, .08]].map(([s, d]) => [F(s), d]), T = lado ? [...P].reverse() : P
    for (let i = 0; i < 2; i++) { const [a, da] = T[i], [b, db] = T[i + 1]; e.pliegue(a, da, b, db, (m) => {
      m.pano(a, b, 3.1, H, claro, 0); m.pano(a, b, 3.1, 3.52, rojo, .012); m.pano(a, b, 3.68, 3.76, oro, .012)
      niveles.forEach(([y0, y1], k) => { m.pano(a + .02, b - .02, y0, y1, vid, .012, k % 2 ? 'cortina' : 'espejo'); m.caja(a, b, y0 - .14, y0, -.02, .07, rojo); m.pano(a, b, y1, y1 + .3, rojo, .012); if (k < 2) m.pano(a, b, y1 + .85, y1 + .93, oro, .012); m.fino(() => m.reticula(a + .02, b - .02, y0, y1, b - a > 1.5 ? 4 : 1, [], 0xb9a584, .03, .05)) })
      m.pano(a, b, H - .28, H - .1, rojo, .012)
    }) }
    for (const [y, c] of [[3.1, 0xd9d6cc], [H, 0xb9b3a6]]) { const Q = [[T[0][0], y, 0], ...T.map(([s, d]) => [s, y, d]), [T[2][0], y, 0]]; for (const q of [Q.slice(0, 4), [Q[0], Q[3], Q[4], Q[4]]]) { e.cara(q, c); e.cara([...q].reverse(), c) } }
  }
  // Columna curva de vidrio entre lienzos de piedra con cuadros oscuros.
  e.pano(19.75, 23.15, 3.1, H, 0xa8977c, .02); e.fino(() => { for (const s of [19.8, 20.12, 22.55, 22.87]) for (let y = 3.3, j = 0; y < H - .4; y += .38, j++) if ((j + Math.round(s * 3)) % 2) e.pano(s, s + .24, y, y + .3, 0x3b3a38, .03); else e.pano(s, s + .24, y, y + .3, 0xb9a88c, .028) })
  e.curva(21.45, -.25, .95, 0, 180, 8, 3.1, H - .5, (i) => tinte(0x5a6a72, .85 + .12 * (i % 3))); e.fino(() => { e.nervios(21.45, -.25, .955, 0, 180, 8, 3.1, H - .5, 0x8a979c, .035); for (let y = 4.3; y < H - .6; y += 1.35) e.curva(21.45, -.25, .97, 0, 180, 8, y, y + .05, 0x8a979c) })
  e.curva(21.45, -.25, 1.05, 0, 180, 8, H - .5, H - .05, claro); e.curva(21.45, -.25, 1.07, 0, 180, 8, H - .12, H + .02, rojo); e.tapa(21.45, -.25, 1.05, 0, 180, 8, H - .5, 0xc9c4b8)
  e.caja(16.1, 26.8, H - .42, H - .3, -fondo, 0, 0xa8a095); e.cara([[26.8, 3.09, ret], [16.1, 3.09, ret], [16.1, 3.09, 0], [26.8, 3.09, 0]], 0xdedbd2)
  // Bajo retirado: portones en espiga entre machones rojos.
  e.caja(16.1, 26.8, -.3, .06, -1, 0, 0xb5b0a6); e.en(ret, (m) => { m.pano(16.3, 26.6, .04, 3.1, rojo, .006); m.pano(16.3, 26.6, 2.6, 3.1, claro, .01); for (const [a, b] of [[17, 19.3], [19.65, 21.8], [22.15, 23.35], [23.75, 24.7]]) espigaAncha(m, a, b, .1, 2.98, 0xc08a45, .5) }); e.derecha(16.3, 1, 0, (m) => m.pano(0, 1, 0, 3.1, rojo)); e.pliegue(24.95, ret, 26.6, -.02, (m) => { m.pano(24.95, 26.6, .04, 3.1, rojo, .01); m.garabato(25.6, 26.3, 1.4, 0x9fb7b5) })
  e.caja(23.42, 23.68, 1.6, 2.45, ret, ret + .16, 0x4a4a4a); e.fino(() => { for (const [s, y] of [[17.9, 9.1], [24.4, 9.05]]) for (let k = 0; k < 9; k++) e.linea(s, y + .25, s - .25 + .06 * k, y - .3 + .05 * (k % 3), .03, 0xa08a4f, .85) })
})

// Casa blanca y azul de cartelas: garaje azul y rejas labradas.
const cartelasAzulesPetM = medido(34.4, 44, (e) => {
  const azul = 0x33456f, claro = 0xd9dde2, placa = 0xc6cfdb
  e.trama(34.4, 44, .7, 6.5, claro, 'estuco', 1.6, 1.6, .006); e.pano(34.4, 44, .04, .72, 0x5f6f8f, .014); e.caja(34.4, 44, 6.45, 6.6, -.3, .32, 0x9fb0bf); e.caja(34.4, 44, 6.3, 6.45, 0, .14, 0xe2e4e6); e.fino(() => e.caja(34.4, 44, 6.52, 6.66, .3, .42, 0x7f95a8))
  for (const [a, b] of [[35.7, 37.7], [41.6, 43.6]]) { e.ventana(a, b, 4.1, 5.6, azul, { hojas: 4, tile: 'visillo' }); e.fino(() => { e.pano(a, b, 5.05, 5.12, azul, .13); e.pano(a + .5, b - .5, 4.75, 4.81, azul, .13) }); e.caja(a - .1, b + .1, 3.95, 4.07, 0, .16, 0xe3e6e8) }
  cartela(e, 35.7, 37.8, 2.9, 3.5, placa, .02); cartela(e, 41.2, 43.7, 2.9, 3.55, placa, .02); cartela(e, 39.4, 40.6, 3.1, 5.55, placa, .02)
  e.marco(35.7, 37.75, .95, 2.45, .06, 0xeceef0, .04, true); e.ventana(35.7, 37.75, .95, 2.45, azul, { hojas: 4, tile: 'cristal' }); rejaLabrada(e, 35.7, 37.75, .95, 2.45, 0x8d96b8, .16, .42)
  e.vano('porton', 41.4, 43.75, .1, 2.65, 0x2f4a86, { hojas: 4, cuart: 3, mont: .35 }); e.garaje(42.5, 2.05, .08, .46); e.garabato(34.7, 35.5, 1.35, 0x2a2b2e); e.garabato(38.2, 41, 1.75, 0xcdbb6a); e.tubo(34.5, .3, 6.3, 0x4a5f80, .08); e.tubo(43.9, 3, 6.3, 0xb9c2cc, .06)
})

// Edificio beige de miradores tras una verja blanca y bajo de baldosa granate.
const beigeVerjaPetM = medido(44, 52.7, (e) => {
  const beige = 0xd3c3b4, granate = 0x7e3a30, claro = 0xefece4, ret = -.95, fondo = 10, H = 12.4, vid = 0xb3a596
  e.caja(44.1, 52.6, -.3, 10.6, -fondo, ret, beige); e.caja(47.4, 52.6, 10.6, H, -fondo, ret, beige); e.caja(44, 47.3, 5.75, 10.6, ret, 0, beige); e.caja(47.4, 52.7, 3.5, H - .1, ret, -.2, beige)
  e.derecha(52.6, fondo, 0, (m) => medianera(m, fondo, 3.8, H - .1)); e.izquierda(44.1, fondo, 0, (m) => m.trama(0, fondo, 6.4, 10.6, 0xb79a86, 'cemento', 3, 3))
  // Cuerpo izquierdo: baldosa hasta la segunda planta y pieza blanca arriba.
  e.en(ret, (m) => { m.pano(44, 47.3, .04, 5.75, granate, .012); juntas(m, 44, 47.3, .04, 5.75, .55, .55, 0xb58a7c, .018); m.ventana(44.7, 46.4, 4.35, 5.55, 0xb9ada0, { hojas: 4, tile: 'cortina' }); m.pano(44, 47.3, 4, 4.1, blanco, .022); m.pano(44, 47.3, 2.75, 2.85, blanco, .022); m.pano(44.6, 46.3, 2.55, 3.05, 0x5d675f, .026, 'cristal'); m.fino(() => { for (let s = 44.6; s < 46.35; s += .24) m.pano(s, s + .03, 2.55, 3.05, 0xe0dccb, .035); m.pano(44.6, 46.3, 2.78, 2.82, 0xe0dccb, .035) }); m.persiana(44.5, 46.4, 2.1, 0xcfbf95) })
  e.pano(44, 47.3, 5.75, 10.6, beige, .008); e.fino(() => { const r = e.g.r; for (let i = 0; i < 44; i++) { const s = 44.1 + 3.1 * r(), y = 6 + 4.4 * r(); e.pano(s, s + .05, y, y + .16, 0xe9ddd0, .014) } }); e.ventana(44.8, 46.6, 7.5, 9, 0xd6cdbf, { hojas: 4, tile: 'cortina' }); e.caja(44.7, 46.7, 7.34, 7.46, 0, .16, 0xb3a597); e.pano(45.2, 46.2, 6.45, 7.3, claro, .02)
  e.cara([[44.5, 10.9, .03], [45.4, 9.45, .03], [46.4, 9.45, .03], [47.2, 10.9, .03]], claro); e.pano(45.4, 46.35, 10.4, 10.9, beige, .036); e.caja(44, 44.6, 10.6, 11.1, -.25, 0, beige); e.caja(47.1, 47.4, 10.6, 11.1, -.25, 0, beige); e.caja(44.5, 45.4, 10.6, 10.95, -.12, .02, claro); e.caja(46.35, 47.2, 10.6, 10.95, -.12, .02, claro)
  // Cuerpo derecho: lienzo plano y mirador trapecial de tres plantas.
  for (const [k, y] of [4.7, 7.35, 9.95].entries()) {
    e.en(-.2, (m) => { m.ventana(47.75, 48.95, y, y + 1.55, 0xd8cfc2, { hojas: 3, tile: 'cortina' }); m.caja(47.6, 49, y - .14, y - .02, 0, .14, 0xb3a597) })
    trapecio(e, 49.2, 52.65, .85, -.18, .55, k ? y - 1 : 3.5, y + 1.9, beige, (m, p, q, i) => { m.pano(p + .06, q - .04, y, y + 1.55, vid, .014, 'cortina'); m.caja(p, q, y - .14, y - .02, 0, .09, 0xb3a597); if (i !== 1) m.pano(p, q, y - .95, y - .2, claro, .012); m.fino(() => m.reticula(p + .06, q - .04, y, y + 1.55, i === 1 ? 3 : 2, [], 0xe3dccf, .025, .06)) })
  }
  e.caja(47.35, 47.5, 3.5, H, -.2, .02, 0xe0d5c8); e.tubo(47.33, .1, 9.8, 0xe6e2d8, .04)
  // Bajo retirado, persianas y pavés, y la verja en la línea.
  e.en(ret, (m) => { m.pano(47.3, 52.6, .04, 3.5, granate, .012); juntas(m, 47.3, 52.6, .04, 3.5, .55, .55, 0xb58a7c, .018); for (const [a, b] of [[47.7, 49.1], [49.6, 52.3]]) { m.persiana(a, b, 2.1, 0xcfbf95); m.pano(a, b, 2.6, 3.05, 0x5d675f, .026, 'cristal'); m.fino(() => { for (let s = a; s < b + .02; s += .24) m.pano(s, s + .03, 2.6, 3.05, 0xe0dccb, .035) }) } })
  e.caja(44, 52.7, -.3, .06, -1, 0, 0xb3aea4); const cv = 0xe9e4d2; for (const s of [44.08, 47.2, 49.7, 52.6]) e.caja(s - .09, s + .09, 0, 2.1, -.2, -.02, cv); verja(e, 44.15, 52.5, .1, 1.95, cv, -.06, .15); e.base(() => { for (const y of [.25, 1.6]) e.caja(44.1, 52.6, y, y + .06, -.1, -.04, cv) }); e.medidor(52.35, 1.9)
})

// Obra gris de seis plantas: placas lisas a la izquierda y columna curva.
const obraCurvaPetM = medido(73, 81.7, (e) => {
  const gris = 0xaaa498, H = 19.6, fondo = 11, ret = -.6, pisos = [3.7, 6.75, 9.45, 11.95, 14.4, 16.85], tonosC = [0x7d7c7a, 0x8f8d89, 0x6f6e6d, 0x9a9792]
  e.caja(73.9, 81.6, 3.5, H - .3, -fondo, 0, gris); e.izquierda(73.9, fondo, 0, (m) => m.trama(0, fondo, 4, H - .3, 0xb3a590, 'cemento', 3, 3)); e.caja(73.9, 81.6, H - .4, H - .28, -fondo, .1, 0x9a9387)
  e.pano(73.9, 77.7, 3.5, H, 0xbab09f, .012); e.caja(73.9, 77.7, H - .3, H, -.3, .02, 0xbab09f); juntas(e, 73.9, 77.7, 3.5, H, 1.25, .95, 0x857d70, .018, .025)
  pisos.forEach((y, k) => { const y0 = y + .75, y1 = y + 2.15; k < 2 ? cegado(e, 74.6, 77.2, y0, y1, 0xb3a9a0, .02) : (e.pano(74.6, 77.2, y0, y1, 0x5a5148, .02), e.pano(74.6, 77.2, y0 + .75, y1, 0xc9bda6, .024)); e.caja(74.5, 77.3, y0 - .1, y0, 0, .08, 0xb7ae9f) })
  // Columna curva con el hueco a la derecha.
  const m0 = 79.5, r = 2.6, d = -1.9; e.curva(m0, d, r, 38, 142, 9, 3.5, H + .1, (i) => tinte(gris, .93 + .03 * (i % 3))); e.tapa(m0, d, r, 38, 142, 9, 3.5, 0x6d675d); e.tapa(m0, d, r, 38, 142, 9, H + .1, 0x9a9387); e.caja(77.65, 77.8, 3.5, H + .1, -.5, .16, gris)
  pisos.forEach((y, k) => { const f = (t) => [m0 + Math.cos(t * Math.PI / 180) * (r + .03), d + Math.sin(t * Math.PI / 180) * (r + .03)], [a, da] = f(97), [b, db] = f(50); e.pliegue(a, da, b, db, (m) => k < 2 ? cegado(m, a + .05, b - .05, y + .8, y + 2.25, 0x9c958d, .03) : (m.pano(a + .05, b - .05, y + .8, y + 2.25, 0x4d463f, .03), m.pano(a + .05, b - .05, y + 1.6, y + 2.25, 0xb9ad98, .034))); if (k) e.curva(m0, d, r + .03, 38, 142, 9, y + .02, y + .1, tinte(gris, .8)) })
  // Bajo abierto entre pilares, con vidrieras en sombra, y el cerco.
  e.caja(73.9, 81.6, 3.3, 3.55, -1.2, .35, 0x9b9488); e.caja(74, 81.6, -.3, 3.4, -fondo, -2.6, 0x4c463f); for (const s of [74.05, 77.9, 81.3]) e.caja(s, s + .3, 0, 3.4, -.7, -.4, 0xb7b0a2); e.en(-2.55, (m) => { m.vano('tienda', 74.6, 77.5, .3, 2.9, 0x8d8a82, { tile: 'espejo' }); m.vano('tienda', 78.4, 81, .3, 2.7, 0x8d8a82, { tile: 'espejo' }) }); e.caja(73, 81.7, -.3, .04, -2.7, 0, 0x8f877b)
  cerco(e, 73, 81.7, 2.6, { tonos: tonosC, d: .06 }); papeles(e, 73.4, 81.4, .5, 1.6, 15, .13); e.fino(() => { e.texto('SÍ', 76.95, 77.35, 1.1, .3, 0x4a9aa8, .14) }); e.izquierda(73, 9, 0, (m) => m.trama(0, 9, 0, 5.6, 0xa58a70, 'estuco', 2, 2)); calvas(e, 73, 73.8, 2.7, 3.4, 4, 0x8d7c66, .1)
})

// Su gemela de ladrillo: huecos de cuatro cuadros abajo y vanos arriba.
const obraLadrilloPetM = medido(81.7, 86.8, (e) => {
  const H = 20.3, fondo = 11, pisos = [3.7, 6.75, 9.45, 11.95, 14.4, 16.95]
  e.caja(81.8, 86.7, 3.5, H, -fondo, 0, lad); e.trama(81.7, 86.8, 3.5, H, tono(0xc47f62, 'ladrillo'), 'ladrillo', 1.6, 1.1, .008); e.izquierda(81.8, fondo, 0, (m) => medianera(m, fondo, 3.5, H)); e.derecha(86.7, fondo, 0, (m) => medianera(m, fondo, 8.5, H)); e.caja(81.7, 86.8, 3.3, 3.55, -1.2, .1, 0x9b9488); e.caja(81.7, 86.8, H - .08, H + .08, -fondo, .08, horm)
  for (const [a, b] of [[81.7, 82.05], [86.4, 86.8]]) { e.caja(a, b, 3.5, H, 0, .35, tinte(lad, 1.08)); e.fino(() => { for (let y = 3.6; y < H; y += .3) e.pano(a, b, y, y + .15, tinte(lad, .72), .356) }) }
  pisos.forEach((y, k) => { if (k) e.pano(82.05, 86.4, y - .1, y + .14, horm, .02); if (k < 3) for (const [a, b] of [[82.9, 83.75], [83.95, 84.8]]) { cegado(e, a, b, y + .6, y + 1.35, 0xc3bcb1, .02); cegado(e, a, b, y + 1.5, y + 2.15, 0xc3bcb1, .02) } else { e.pano(82.7, 85.4, y + .7, y + 2.15, 0x5a5047, .02); e.pano(82.7, 85.4, y + 1.35, y + 2.15, 0xc3b69e, .024); e.caja(82.6, 85.5, y + .6, y + .7, 0, .1, horm) } })
  e.caja(81.8, 86.7, -.3, 3.4, -fondo, -2.6, 0x4c463f); e.en(-2.55, (m) => m.vano('tienda', 82.4, 86, .3, 2.8, 0x8d8a82, { tile: 'espejo' })); for (const s of [81.8, 86.4]) e.caja(s, s + .3, 0, 3.4, -.7, -.4, 0xb7b0a2); e.caja(81.7, 86.8, -.3, .04, -2.7, 0, 0x8f877b)
  // Puerta claveteada entre planchas.
  const p = 0x55302c; e.caja(81.75, 82.95, .05, 2.1, 0, .07, p); e.caja(81.75, 82.95, 2.1, 2.22, 0, .09, 0xb9b3a8); e.fino(() => { for (const s of [81.85, 82.4]) for (let y = .2; y < 1.9; y += .55) e.marco(s, s + .45, y, y + .45, .04, tinte(p, 1.5), .085, true) }); papeles(e, 81.8, 82.8, .8, 1.5, 3, .1); cerco(e, 82.95, 86.8, 2.65, { tonos: [0x6b6a69, 0x83827f, 0x9a9894], d: .06 })
})

// Costado del edificio de ladrillo de Pollos Criss: mismos forjados y vuelo.
const claroP = 0xf0c0a8, vueloP = .8
const pollosPetM = medido(86.8, 90.6, (e) => {
  const c = 0xbb7d66, losa = 0xb9aa98
  mitra(e, 86.8, 90.6, 2.95, 9.2, vueloP, c, 0, 1); e.en(vueloP, (m) => { m.trama(86.8, 90.9, 3, 9.2, claroP, 'ladrillo', 1.7, 1.2, .006); for (const y of [2.95, 5.62, 8.33]) m.caja(86.8, 90.9, y, y + .22, 0, .035, losa); for (const y of [3.85, 6.6]) { m.ventana(87.3, 89.7, y, y + 1.6, 0x3f322c, { hojas: 3, tile: 'cortina' }); m.caja(87.2, 89.8, y - .14, y - .02, 0, .08, 0xa35a42) } })
  e.pano(86.8, 90.6, .04, 2.95, 0x6d8a55, .01); cerco(e, 86.8, 90.2, 2.92, { tonos: [0x9ea2a2, 0xb0b3b2, 0x8f9393, 0xa89c94], d: .42 }); e.pano(90.2, 90.6, .1, 2.6, 0x26301f, .02); papeles(e, 87.4, 89.8, .9, 1.5, 3, .47); e.tubo(86.9, 2.9, 9.1, 0xcfc9bd, vueloP + .1)
})

// -------------------------------------------------------------- acera oeste
// Coliseum: tres órdenes de arcos y un ático de piedra con bustos. Un mismo
// tramo de fachada sirve para la calle y para los lienzos de la rotonda.
const naranja = 0xd98a48, piedraC = 0xb18c5e, cal2 = 0xeadfca, HC = 13
export function tramoColiseum(e, a, b, { ventana = true, bajo = 'piedra', arriba = 'espejo', columna = true } = {}) {
  const w = b - a, p = a + w * .2, q = b - w * .2
  e.pano(a, b, .04, 2.98, naranja, .006); e.pano(a, b, 4.2, 6.2, naranja, .006); e.pano(a, b, 7.35, 9.45, naranja, .006)
  // Fajas de piedra entre órdenes y ático.
  for (const [y0, y1, d] of [[3.05, 3.35, .1], [3.42, 4.12, .05], [6.42, 6.7, .1], [6.75, 7.28, .05], [9.65, 9.85, .1], [9.95, 12.85, .03]]) e.trama(a, b, y0, y1, tono(y0 > 9.9 ? 0xb09a7a : piedraC, 'piedra'), 'piedra', 1.3, 1.1, d + .006)
  arcoRomano(e, p, q, .12, 2.05, { vidrio: bajo === 'puerta' ? 0x24262a : 0x4a4c4f, n: 6 }); arcoRomano(e, p, q, 4.24, 5.2, { n: 6, vidrio: 0x4b555d }); arcoRomano(e, p, q, 7.4, 8.15, { n: 6, vidrio: 0x4b555d })
  e.fino(() => {
    if (bajo === 'puerta') { for (let s = p + .08; s < q; s += .15) e.pano(s, s + .025, .12, 2.6, 0x16171a, .06); for (let y = .4; y < 2; y += .5) { e.linea(p, y, q, y + .5, .025, 0x16171a, .062); e.linea(q, y, p, y + .5, .025, 0x16171a, .062) } } else juntas(e, p, q, .12, 2, .34, .3, 0x75726c, .026)
    for (const [y0, y1] of [[4.24, 5.75], [7.4, 8.6]]) { e.pano((p + q) / 2 - .02, (p + q) / 2 + .02, y0, y1, 0x5a4a3c, .03); e.pano(p, q, y0 + (y1 - y0) * .62, y0 + (y1 - y0) * .62 + .04, 0x5a4a3c, .03) }
    for (const f of [.2, .5, .8]) { const s = a + w * f; e.caja(s - .08, s + .08, 11.4, 11.6, 0, .12, tinte(cal2, .9)) }
    if (!ventana) { const s = (a + b) / 2; e.caja(s - .12, s + .12, 10.6, 10.72, 0, .12, cal2); e.pano(s - .22, s + .22, 9.98, 10.16, 0x3f3a34, .05) }
  })
  // Mensulillas y cabezas del ático.
  for (const f of [.2, .5, .8]) { const s = a + w * f; e.caja(s - .1, s + .1, 11.6, 11.95, 0, .24, cal2) }
  if (!ventana) e.base(() => e.g.ring(e.X((a + b) / 2), 10.85, .1, 0, 0, .16, cal2, 10))
  if (ventana) { e.pano((a + b) / 2 - .32, (a + b) / 2 + .32, 10.3, 11.3, 0x2d3a46, .05); e.fino(() => e.marco((a + b) / 2 - .32, (a + b) / 2 + .32, 10.3, 11.3, .05, 0x4a3c30, .06, true)) }
  // Medias columnas con basa y capitel, y pilastra del ático.
  if (columna) for (const [y0, y1, cap] of [[.05, 2.75, .2], [4.2, 5.95, .32], [7.35, 9.05, .34]]) { e.caja(a - .13, a + .13, y0, y1, 0, .2, tinte(naranja, 1.05)); e.caja(a - .18, a + .18, y1, y1 + cap, 0, .26, cal2); e.fino(() => { e.caja(a - .18, a + .18, y0, y0 + .12, 0, .25, cal2); if (cap > .25) for (const k of [-.12, .04]) e.caja(a + k, a + k + .08, y1 + .05, y1 + cap - .06, .24, .31, tinte(cal2, .9)) }) }
  if (columna) { e.caja(a - .11, a + .11, 9.95, 12.4, 0, .1, naranja); e.caja(a - .13, a + .13, 12.4, 12.85, 0, .36, cal2) }
}
export const cornisas = [[2.96, .08, .2], [3.34, .1, .3], [4.12, .1, .16], [6.3, .12, .22], [6.68, .09, .3], [7.27, .1, .16], [9.45, .1, .2], [9.56, .12, .34], [9.84, .1, .26], [12.85, .16, .42]]
const coliseumPetM = medido(4.6, 20.2, (e) => {
  const c = [4.92, 6.75, 8.6, 10.32, 12.03, 13.74, 15.45, 17.2, 19.15]
  for (let i = 0; i < 8; i++) tramoColiseum(e, c[i], c[i + 1], { ventana: i % 2 === 0 })
  e.pano(19.15, 20.2, .04, HC, 0x9f8b72, .008); e.caja(19.02, 19.28, 0, 9.4, 0, .2, tinte(naranja, 1.05)); for (const [y, h, d] of cornisas) e.caja(4.6, 19.4, y, y + h, 0, d, cal2)
  // Portón de chapa con montantes, sobre los dos últimos arcos del bajo.
  e.pano(15.6, 19, .05, 2.96, naranja, .13); for (const [a, b] of [[15.62, 17.95], [18.15, 19]]) { e.pano(a, b, .08, 2.85, 0x3f4348, .14); e.fino(() => { for (let s = a + .1; s < b; s += .2) e.pano(s, s + .035, .1, 2.83, 0x2a2d31, .15); e.caja(a, b, 2.1, 2.18, .13, .18, 0x33373b) }) }
  e.caja(19.35, 20.2, 0, 3.4, 0, .14, 0xa59a89); for (const y of [1.35, 1.95]) e.medidor(19.75, y, .2); e.derecha(20.2, 9, 0, (m) => m.trama(0, 9, 3, HC, 0x9f8f7c, 'cemento', 3, 3))
  e.fino(() => { for (let s = 5; s < 19.3; s += .85) e.caja(s, s + .4, 13, 13.14, 0, .12, cal2) })
})
const rotondaColiseumPetM = (g, detalle) => {
  const n = 4, L = 1.75, { punto } = arcoEsquina(g.W, g.p.curva, n), fina = arcoEsquina(g.W, g.p.curva, 8)
  const lienzo = (q, i, d) => g.plano(...q.punto(i, d), ...q.punto(i + 1, d))
  for (let i = 0; i < n; i++) medido(0, L, (e) => {
    tramoColiseum(e, 0, L, { ventana: i % 2 === 1, bajo: i ? 'puerta' : 'piedra' })
    if (i === 1) e.texto('SOUNDER', .1, L - .1, 3.77, .36, 0x5a4a38, .09); if (i === 2) { letraTigo(e, L / 2, 3.8, .62, .09) }
    if (i === 0) e.texto('COLI', .5, L, 7.02, .42, 0x4a3c30, .09); if (i === 1) e.texto('SEUM', 0, L - .4, 7.02, .42, 0x4a3c30, .09)
  })(lienzo({ punto }, i, .1), detalle)
  if (!detalle) for (let i = 0; i < 8; i++) for (const [y, h, d] of cornisas) { const m = lienzo(fina, i, .1 + d); m.panel(m.W / 2, y + h / 2, 0, m.W, h, cal2); m.quad([0, y + h, 0], [m.W, y + h, 0], [m.W, y + h, -d], [0, y + h, -d], tinte(cal2, 1.03)); if (d > .25) m.quad([m.W, y, 0], [0, y, 0], [0, y, -d], [m.W, y, -d], tinte(cal2, .7)) }
  // Barandilla de tubo en el borde de la vereda.
  if (detalle) for (let i = 1; i < 7; i++) { const m = lienzo(fina, i, 1.35); for (const y of [.45, .95]) m.box(m.W / 2, y, 0, m.W, .045, .045, 0x7d8285); if (i % 3 === 1) m.box(0, .5, 0, .05, 1, .05, 0x7d8285) }
}

// Esqueleto de hormigón de ocho losas, con los costados de ladrillo.
const esqueletoPetM = medido(20.2, 28.9, (e) => {
  const c = 0xa79a88, fondo = 9, losas = [4.05, 6.7, 9.15, 11.6, 14.05, 16.5, 18.95]
  e.caja(20.3, 28.8, -.3, 19, -fondo, -fondo + .3, 0x8f5a48); e.caja(20.3, 20.6, -.3, 19.6, -fondo, -.4, lad); e.izquierda(20.3, fondo, -.4, (m) => medianera(m, fondo - .4, 11, 19.6)); e.derecha(20.6, fondo, -.4, (m) => m.trama(0, fondo - .4, 0, 18.9, tono(0xb5674f, 'ladrillo'), 'ladrillo', 1.6, 1.2)); e.caja(28.5, 28.8, -.3, 14, -fondo, -.4, lad); e.izquierda(28.5, fondo, -.4, (m) => m.trama(0, fondo - .4, 0, 14, tono(0xb5674f, 'ladrillo'), 'ladrillo', 1.6, 1.2)); e.derecha(28.8, fondo, -.4, (m) => m.trama(0, fondo - .4, 12, 14, tono(0xb5674f, 'ladrillo'), 'ladrillo', 1.6, 1.2))
  e.caja(20.25, 28.85, -.3, .03, -fondo, 0, 0x8f877b)
  // Losas de borde quebrado con sus viguetas por debajo.
  for (const [k, y] of losas.entries()) {
    const P = [[20.6, -.2], [22, -.1 + .1 * (k % 2)], [24.7, .42], [28.4, .38], [28.5, -.3]], h = .3
    for (let i = 0; i < 4; i++) { const [a, da] = P[i], [b, db] = P[i + 1]; e.cara([[a, y, da], [b, y, db], [b, y + h, db], [a, y + h, da]], tinte(c, .92 + .06 * ((i + k) % 3))); e.cara([[b, y, -fondo], [b, y, db], [a, y, da], [a, y, -fondo]].reverse(), 0x7f7363); e.cara([[b, y, db], [a, y, da], [a, y, -fondo], [b, y, -fondo]], 0x8a7e6d); e.cara([[a, y + h, da], [b, y + h, db], [b, y + h, -fondo], [a, y + h, -fondo]], tinte(c, 1.05)) }
    e.fino(() => { for (let s = 20.9; s < 28.4; s += .5) e.caja(s, s + .12, y - .12, y, -fondo + .4, -.2, 0x6f6556) }); if (k) e.caja(25.2, 28.3, y + .3, y + .85, .16, .32, tinte(c, 1.04))
  }
  for (const [s, d] of [[21, -1], [24.55, -.05], [28.15, -.1]]) e.caja(s, s + .34, 0, 19, d - .34, d, c); for (const s of [21.4, 25, 28.1]) e.caja(s, s + .3, 0, 19, -5.3, -5, tinte(c, .85))
  // Pilastra de ladrillo hueco y torre blanca de la escalera.
  e.caja(20.25, 20.95, 4, 20, -.4, .3, tinte(lad, 1.05)); e.fino(() => { for (let y = 4.1; y < 19.9; y += .3) e.pano(20.25, 20.95, y, y + .15, tinte(lad, .74), .306) }); e.caja(26.4, 28.7, 14.4, 19.2, -6, -2.4, 0xe3e0d9); e.caja(26.3, 28.8, 19.2, 19.35, -6.1, -2.3, c)
  cerco(e, 20.2, 28.9, 3, { d: .08, ancho: .7 }); papeles(e, 22, 27.5, 1.1, 1.5, 13, .15, [0xeceae4, 0xe3e0d8]); e.fino(() => { for (const s of [20.45, 20.75]) e.linea(s, 3, s + .15, 4, .06, 0x8a7358, .1) })
})

// Obra gris con las lonas azul y naranja tendidas entre plantas.
const grisLonasPetM = medido(28.9, 36, (e) => {
  const c = 0x9f968a, H = 12.9, fondo = 10
  e.caja(29, 35.9, 3.7, H, -fondo, 0, c); e.trama(28.9, 36, 3.7, H, c, 'cemento', 3, 3, .006); e.izquierda(29, fondo, 0, (m) => m.trama(0, fondo, 3.7, H, 0x9d8f80, 'cemento', 3, 3)); e.caja(28.9, 31.4, 3.9, H - .9, 0, .45, c); e.caja(33.7, 36, 3.9, H - .9, 0, .45, c); e.en(.45, (m) => { m.trama(28.9, 31.4, 3.9, H - .9, c, 'cemento', 3, 3, .006); m.trama(33.7, 36, 3.9, H - .9, c, 'cemento', 3, 3, .006) })
  const hueco2 = (m, a, b) => { m.pano(a, b, 4.95, 6.6, 0x6a6660, .012, 'espejo'); m.pano(a, b, 4.95, 5.45, 0xdedbd4, .02); m.fino(() => m.reticula(a, b, 4.95, 6.6, 3, [5.45], 0xb9b2a5, .024, .05)) }
  e.en(.45, (m) => { hueco2(m, 29.3, 31); hueco2(m, 34, 35.6); for (const [a, b] of [[29.2, 31.1], [34, 35.7]]) { m.pano(a, b, 10, 11.5, 0x3f3a35, .012); m.pano(a, b, 10.8, 11.5, 0xb9ae9d, .016) } }); hueco2(e, 32, 33); e.pano(31.9, 33.2, 10, 11.6, 0x3f3a35, .012)
  for (const y of [3.75, 7, 9.3, 11.95]) e.caja(28.9, 36, y, y + .2, 0, .5, tinte(c, .93)); e.fino(() => { for (const s of [29.6, 32.6, 35.3]) e.caja(s - .06, s + .06, 11.9, 14.1, -.2, -.08, 0x5a6d80); e.caja(33.6, 34.6, 9.35, 9.45, .4, .7, 0x7a6550) })
  // Lonas con comba.
  const lonaCombada = (a, b, ya, yb, comba, d, col) => { for (let i = 0; i < 8; i++) { const f = (t) => [a + (b - a) * t, comba * Math.sin(Math.PI * t * 2.2) * .5 + comba * Math.sin(Math.PI * t)], [s, k] = f(i / 8), [q, j] = f((i + 1) / 8); e.cara([[s, yb - k, d], [q, yb - j, d], [q, ya, d - .25], [s, ya, d - .25]], tinte(col, i % 2 ? .94 : 1.03)); e.cara([[q, yb - j, d - .02], [s, yb - k, d - .02], [s, ya, d - .27], [q, ya, d - .27]], tinte(col, .7)) } }
  lonaCombada(28.95, 35.9, 8.65, 7.6, .12, .95, 0x7e8fa6); lonaCombada(30.6, 35.8, 7.75, 7.05, .3, 1.02, 0xc4714a)
  // Bajo tapado con ladrillo y planchas; puerta roja y cerco.
  e.caja(29, 35.9, -.3, 3.7, -fondo, -.5, 0x6d655a); e.en(-.48, (m) => { m.trama(29, 36, 2.6, 3.7, tono(lad, 'ladrillo'), 'ladrillo', 1.5, 1.1, .008) }); for (const [a, b, col] of [[29.1, 30.3, 0xa9a7a2], [31.1, 31.8, 0x55585a], [32, 32.8, 0x55585a], [33.6, 35.6, 0xb3b0aa]]) e.pano(a, b, 2.75, 3.65, col, -.44, 'cortinaMetal'); e.caja(28.9, 36, -.3, .03, -.6, 0, 0x8f877b)
  e.caja(30.35, 30.65, 0, 3.7, 0, .1, 0x9c3f38); e.caja(28.95, 30.3, 0, 3.6, -.05, .02, 0x9aa0a2); cerco(e, 30.7, 36, 2.8, { d: .08, ancho: .75 })
  e.fino(() => { const o = 0xcf8a3a; e.linea(31.3, .95, 35, .98, .08, o, .13); e.linea(34.5, 1.35, 35.05, .98, .08, o, .131); e.linea(34.5, .6, 35.05, .98, .08, o, .131); e.g.ring(e.X(32.4), 1.75, .13, .32, .38, .07, o, 14); e.linea(32.2, 1.75, 32.65, 1.75, .06, o, .132) })
})

// Edificio de vidrio verde nº 1162: panel rojo con tres ventanas de marco
// blanco, fajas blancas y bajo negro.
const vidrioRojoPetM = medido(36, 47.5, (e) => {
  const rojo = 0xc24048, claro = 0xecebe6, vid = 0x3f6a66, marcoV = 0x24302f, H = 14.9, h = 14.1, corte = 43.9, v = .55, k = 2.5
  e.caja(36.1, corte, 3.45, H, -10, .02, claro); e.caja(corte, 47.4, 3.45, h, -10, .02, claro); e.caja(36, corte, 3.45, H, 0, v, claro); e.izquierda(36.1, 10, 0, (m) => m.trama(0, 10, 12.5, H, 0xd9d6ce, 'cemento', 3, 3)); e.derecha(47.4, 10, 0, (m) => m.trama(0, 10, 8.5, h, 0xd9d6ce, 'cemento', 3, 3))
  e.en(v, (m) => {
    vidriera(m, 36.8, corte, 4.4, 6.5, 8, [5.2, 5.9], marcoV, vid, .02); m.pano(36, 40.2, 7.15, H, rojo, .012)
    for (let i = 0; i < 3; i++) {
      const y = 7.15 + i * k; m.marco(36.75, 39.4, y + .75, y + 2.15, .16, claro, .06, true); vidriera(m, 36.75, 39.4, y + .75, y + 2.15, 5, [y + 1.7], marcoV, 0x33424e, .02)
      vidriera(m, 40.2, corte, y + .25, y + 1.95, 5, [y + 1.45], marcoV, i < 2 ? 0x2f3340 : vid, .02); if (i < 2) m.pano(40.2, corte, y + 2.16, y + 2.22, 0xb5484c, .014)
    }
    m.pano(40.2, corte, H - .15, H, claro, .02)
  })
  e.caja(corte - .06, corte, 4.4, 6.5, 0, v, 0x35514f); e.caja(47.25, 47.5, 3.45, h, 0, .12, claro)
  for (const [y0, y1] of [[4.35, 6.05], [6.7, 8.6], [9.2, 11.1], [11.7, 13.3]]) vidriera(e, corte + .1, 47.2, y0, y1, 4, [y0 + (y1 - y0) * .7], marcoV, vid, .03); for (const y of [6.05, 8.6, 11.1]) e.caja(corte, 47.4, y + .08, y + .5, 0, .08, claro); e.caja(corte, 47.5, 13.4, h, -.3, .1, rojo)
  // Bajo de placas negras con junta blanca, persianas y portones en espiga.
  const negro = 0x2c2624; e.caja(36, 47.5, -.3, 3.45, -10, 0, negro); juntas(e, 36, 47.5, .04, 3.45, 11.5, 1.05, 0xd9d5cc, .012, .03)
  for (const [a, b] of [[36.7, 38.6], [44.6, 46.6]]) e.persiana(a, b, 3.35, 0xb9bcbd)
  for (const [a, b] of [[39.45, 41.5], [41.6, 43.6]]) { e.pano(a, b, .15, 3.3, 0xe3ded2, .02); e.pano(a + .05, b - .05, 2.75, 3.25, 0x4a4340, .026); e.fino(() => { for (let s = a + .1; s < b; s += .2) e.pano(s, s + .04, 2.75, 3.25, 0xe3ded2, .034); const m = (a + b) / 2; for (let i = 0; i < 8; i++) { const y = .3 + i * .3; e.linea(a + .1, y, m, Math.min(2.7, y + .55), .035, 0xb3ab9c, .03); e.linea(b - .1, y, m, Math.min(2.7, y + .55), .035, 0xb3ab9c, .03) } e.pano(m - .03, m + .03, .15, 2.7, 0xa89f8f, .034); e.marco(a, b, .15, 3.3, .06, 0xcfc8b8, .05, true) }) }
  e.fino(() => { e.garaje(42.2, 2.35, .07, .42); e.numero(44.1, 2.3, '1162', .05); e.pano(38.9, 39.2, 1.85, 2.1, 0xe6e4de, .03); e.garabato(45.9, 46.3, 1.4, 0xb5403a, .06); e.pano(43.95, 44.35, 1.55, 1.75, 0xe6e4de, .03) }); for (const [a, b] of [[36.6, 38.7], [39.4, 43.65], [44.5, 46.7]]) e.caja(a, b, 0, .12, 0, .35, 0xa9a59b)
})

// Castillo de sillarejo: almenas, cubos con saeteras y el torreón colgado.
const castilloPetM = medido(47.5, 71.3, (e) => {
  const c = 0x8f8069, A = 9, B = 6.3, fondo = 11, madera = 0xa8703a
  e.caja(47.6, 60.9, -.3, A, -fondo, 0, c); e.caja(60.9, 71.2, -.3, B, -fondo, 0, c); sillarejo(e, 47.5, 60.9, .04, A); sillarejo(e, 60.9, 71.3, .04, B)
  e.izquierda(47.6, fondo, 0, (m) => m.trama(0, fondo, 0, A, tono(c, 'piedra'), 'piedra', 1.7, 1.7)); e.derecha(60.9, fondo, 0, (m) => m.trama(0, fondo, B, A, tono(c, 'piedra'), 'piedra', 1.7, 1.7)); e.derecha(71.2, fondo, 0, (m) => m.trama(0, fondo, 5, B, tono(c, 'piedra'), 'piedra', 1.7, 1.7))
  almenas(e, 47.5, 58.4, A, .38, -.3, .03, c, 1.13); almenas(e, 60.9, 71.3, B, .34, -.3, .03, c, 1.05); e.caja(47.6, 60.9, A - .02, A + .06, -fondo, -.3, tinte(c, .9)); e.caja(60.9, 71.2, B - .02, B + .06, -fondo, -.3, tinte(c, .9))
  for (const [s, y0, y1] of [[49, 3.75, 6.95], [52, 3.75, 6.9], [54.9, 3.45, 6.7], [65.8, 3.2, 6.5], [69.4, 3.2, 6.6]]) cubo(e, s, .92, y0, y1, { saeteras: [130, 90, 50], v0: y0 + .9, v1: y0 + 2.35, c })
  cubo(e, 59.5, 1.15, 5.9, 9.35, { saeteras: [125, 70], v0: 7.05, v1: 8.35, c, almena: .45, n: 10 }); e.curva(59.5, 0, .7, 0, 180, 6, 5.35, 5.9, tinte(c, .8)); e.curva(59.5, 0, 1.28, 0, 180, 10, 9.1, 9.35, tinte(c, 1.08)); e.tapa(59.5, 0, 1.28, 0, 180, 10, 9.1, tinte(c, .6)); e.caja(60.75, 61.15, 7.9, 9.7, -.5, .35, tinte(c, 1.02))
  // Ventanitas de madera y la puerta con su montante emplomado.
  const ojival = (a, b, y0, y1) => { e.pano(a, b, y0, y1, 0x4a4030, .03, 'cristal'); e.marco(a, b, y0, y1, .1, madera, .06, true); e.fino(() => { const m = (a + b) / 2; e.pano(m - .05, m + .05, y0, y1, madera, .05); for (const [p, q] of [[a, m], [m, b]]) { e.linea(p, y1 - .3, (p + q) / 2, y1, .05, madera, .052); e.linea((p + q) / 2, y1, q, y1 - .3, .05, madera, .052) } }) }
  for (const s of [48.95, 51.9, 54.9]) ojival(s - .4, s + .4, 7.35, 8.2)
  e.caja(48.15, 49.65, 0, .14, 0, .3, 0x9b9184); e.puerta(48.3, 49.5, 2.6, 0xa06a38, { y0: .14, montante: .55, tile: 'cristal' }); e.pano(48.3, 49.5, 2.65, 3.15, 0x8a7a5a, .03, 'cristal'); e.marco(48.3, 49.5, .14, 3.15, .1, madera, .08); e.fino(() => { for (let s = 48.45; s < 49.5; s += .15) e.pano(s, s + .025, 2.65, 3.15, madera, .05); for (const y of [2.82, 2.98]) e.pano(48.3, 49.5, y, y + .025, madera, .05) })
  for (const [a, b, y] of [[51.2, 52.5, 2.95], [54.3, 55.55, 2.75], [67.9, 68.2, 2.55], [70.65, 71, 5.15]]) { e.pano(a, b, y, y + .36, 0x3a332c, .03); e.fino(() => { for (let s = a + .06; s < b; s += .14) e.pano(s, s + .03, y, y + .36, madera, .05); e.marco(a, b, y, y + .36, .04, madera, .05, true) }) }
  for (const [s, y] of [[51.2, A + .4], [57.6, A + .4], [67.4, B + .35]]) { e.caja(s - .02, s + .02, y, y + .9, -.2, -.16, 0x3b3a38); e.caja(s - .2, s + .2, y + .85, y + 1.05, -.1, .1, 0x33343a) }
})

// Seis niveles de ladrillo sobre bajo de azulejo verde.
const azulejoVerdePetM = medido(71.3, 77, (e) => {
  const L = 0xb8735c, verde = 0x1f5f4a, H = 15.9
  e.trama(71.3, 77, 3, H, tono(0xc0826a, 'ladrillo'), 'ladrillo', 1.7, 1.2, .006); for (const y of [5.35, 8.35, 10.65, 13.3]) e.caja(71.3, 77, y, y + .22, 0, .05, 0xa9917f); e.caja(71.3, 77, H - .4, H + .06, -.3, .04, 0xb0605a)
  e.pano(71.3, 77, .04, 3, verde, .012); juntas(e, 71.3, 77, .04, 3, .32, .3, 0x5f9a83, .018); e.persiana(72.1, 73.8, 2.55, 0x7a3a3f, .6); e.pano(72.1, 73.8, .1, .58, 0x7a3a3f, .02); e.puerta(75.15, 76.05, 2.6, 0x9a5f36, { y0: .12, tile: 'cristal' }); e.pano(75.15, 76.05, 2.2, 2.55, 0xd9d3c6, .09); e.pano(74.2, 74.6, 1.8, 2.1, 0xe3dfd4, .02); e.caja(75, 76.2, 0, .1, 0, .25, 0xa49c90)
  // Entresuelo acristalado bajo la losa.
  e.pano(71.4, 76.9, 3.65, 4.9, 0x9b9484, .02, 'cortina'); e.fino(() => e.reticula(71.4, 76.9, 3.65, 4.9, 7, [4.5], 0x7a6d5a, .04, .06)); e.pano(71.45, 71.95, 3.9, 4.75, 0xe6e3da, .045); e.pano(71.3, 77, 4.9, 5.35, 0xcfc4b0, .014); e.caja(74, 74.25, 3, 5.4, 0, .08, 0xa9917f); e.pano(74.3, 74.5, 3.05, 4.9, 0x8f7f6d, .03)
  for (const [a, b, y0, y1, t, n] of [[71.8, 73.6, 6.55, 7.95, 'cristal', 2], [74.5, 76.4, 6.55, 7.95, 'cristal', 2], [71.8, 73.6, 9.3, 10.2, 'cortina', 4], [74.5, 76.4, 9.3, 10.2, 'cortina', 4], [71.8, 76.4, 11.5, 13, 'cortina', 8], [71.8, 76.4, 13.95, 15.2, 'cortina', 8]]) { e.ventana(a, b, y0, y1, 0x5d4a3d, { hojas: n, tile: t }); e.caja(a - .08, b + .08, y0 - .1, y0, 0, .08, 0xa9917f) }
  e.derecha(77, 10, 0, (m) => medianera(m, 10, 5, H, { c: 0xc08870 })); e.izquierda(71.3, 10, 0, (m) => medianera(m, 10, 6.4, H, { c: 0xc08870 })); e.fino(() => { for (const s of [71.6, 74.7]) e.caja(s, s + .04, H, H + 1.3, -.3, -.26, 0xb9bcbe) })
})

// Chaflán crema de la esquina de Caro: portón pardo y placa colgada.
const ochavaDentalPetM = medido(0, 3.82, (e) => {
  const crema = 0xdcc79a, gr = 0x6b3835
  e.trama(0, 3.82, .75, 5.35, crema, 'estuco', 2.6, 2.6, .006); e.pano(0, 3.82, .04, .76, gr, .014); e.caja(0, 3.82, 3.82, 3.94, 0, .08, gr); e.caja(0, 3.82, 5.28, 5.44, -.3, .12, gr); e.pano(0, 3.82, 3.94, 5.28, 0xc7ae85, .01)
  e.vano('chapa', 1, 2.9, .15, 2.55, 0x4f2c28, { hojas: 4 }); e.banderola(3.2, 2.85, 3.6, .1, .75, 0x3f4a4c, [['iDent', .24, 0xe6ecec, .12], ['CLÍNICA ODONTOLÓGICA', .09, 0xc9d3d3, -.16]])
})

export const fachadasPetotCaro = {
  vivaPetM, ladrilloAletasPetM, miradoresRojosPetM, cartelasAzulesPetM, beigeVerjaPetM, obraCurvaPetM, obraLadrilloPetM, pollosPetM,
  coliseumPetM, rotondaColiseumPetM, esqueletoPetM, grisLonasPetM, vidrioRojoPetM, castilloPetM, azulejoVerdePetM, ochavaDentalPetM,
}
