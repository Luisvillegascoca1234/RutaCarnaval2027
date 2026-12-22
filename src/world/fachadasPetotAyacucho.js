import { estirado } from './alzadoEstirado'
import { abierto, bloques, calvas, chapas, juntas, medianera, medido, ola, paves, rejaHorizontal, rejaLabrada, tigo, tinte, tono, trapecio, verja } from './piezasPetotMercado'

// Petot entre Cochabamba y Ayacucho. En la acera este s=0 es la esquina de
// Cochabamba; en la oeste, la de Ayacucho.
const blanco = 0xf1f0ea

// --------------------------------------------------------------- acera este
// Muro celeste del mural de telefonía, que da la vuelta desde Cochabamba.
const muralCelestePetM = medido(3.9, 9.4, (e) => {
  const azul = 0x7390bf
  e.trama(3.9, 9.4, .04, 5, azul, 'estuco', 2.6, 2.6, .006); e.caja(3.9, 9.4, 4.92, 5.26, -.3, .16, 0xdccfae); e.fino(() => { for (let s = 4; s < 9.4; s += .3) e.pano(s, s + .15, 4.96, 5.06, 0xb9a886, .165) })
  tigo(e, 7.75, 3, 1, { globos: -1, muro: azul }); e.pano(5.25, 5.85, 2.62, 3.05, 0x2f5b7a, .03); e.fino(() => { for (let y = 2.7; y < 2.95; y += .07) e.pano(5.32, 5.78, y, y + .025, 0xb9cbd6, .036) })
  e.caja(3.9, 9.4, .95, 1.03, 0, .04, tinte(azul, .92)); e.tubo(5, .2, 4.6, 0x8aa2c9, .06); calvas(e, 4, 9.3, .1, .9, 16, 0xa8987f, .02); for (const y of [1.6, 1.25, .75]) e.garabato(6.9, 8.6, y, 0x8d8a63); e.medidor(9.1, .7)
})

// Venta de plásticos: casa de tejas con persiana y reja de fundición.
const plasticosPetM = medido(9.4, 20, (e) => {
  const crema = 0xe3d6bb, zoc = 0x8f6253
  e.trama(9.4, 18.9, .6, 4.5, crema, 'estuco', 2.6, 2.6, .006); e.pano(18.9, 20, .04, 4.5, 0xb9c3cd, .008); e.tejado({ tipo: 'teja', sube: .75, vuelo: .42, color: 0xb59a86, fascia: [.22, 0xcfc4ad] }, 4.62)
  e.pano(9.4, 18.9, .04, .62, zoc, .014); calvas(e, 9.5, 18.8, .1, .6, 14, 0xa67a68, .02); e.fino(() => { for (let s = 10.2; s < 18.8; s += 1.1) e.pano(s, s + .02, .05, .6, tinte(zoc, .7), .02) })
  e.puerta(9.95, 10.8, 2.45, 0x4a3a34, { y0: .12, montante: .3 }); e.marco(12.4, 14.75, .1, 3, .16, 0xefece4, .05); e.persiana(12.4, 14.75, 3, 0x6b6e70)
  // Lona del cartel con su faldón de ondas.
  e.rotulo(11.55, 15.2, 3.55, 4.02, 0xddd8cf, [], .34); e.fino(() => { e.texto('VENTA', 11.75, 12.5, 3.8, .16, 0x3f6f74, .36); e.texto('PLÁSTICOS', 12.6, 14.2, 3.79, .27, 0x3f7f7c, .36); e.texto('VENTA POR MAYOR Y MENOR', 14.2, 15.1, 3.8, .09, 0x33363a, .36); for (let s = 11.55, i = 0; s < 15.15; s += .16, i++) e.pano(s, s + .15, 3.45, 3.56, i % 2 ? 0x2f62a8 : 0xd9743a, .35) })
  for (const s of [11.6, 15.15]) { e.caja(s - .02, s + .02, 2.75, 3.95, .02, .06, 0x5d5148); e.linea(s, 2.8, s, 3.5, .03, 0x5d5148, .3) }
  e.marco(15.95, 17.85, 1.2, 2.5, .1, 0xefece4, .05, true); e.ventana(15.95, 17.85, 1.2, 2.5, 0x4a3a36, { hojas: 3, tile: 'cristal' }); rejaLabrada(e, 15.95, 17.85, 1.2, 2.5, 0xb7b2aa, .16, .3)
  e.garabato(15.05, 15.8, 1.75, 0x2b2b2e); e.garabato(15.1, 16.3, 1.05, 0x2b2b2e); e.garabato(16.6, 18.1, .95, 0x4a4a4c); e.caja(18.85, 19, 0, 4.5, 0, .06, 0xcfc7b6)
  e.marco(19.2, 19.95, .1, 2.2, .1, 0xe6e4dc, .05); e.puerta(19.2, 19.95, 2.1, 0x8a7a80, { hojas: 1 }); e.medidor(11, .7); calvas(e, 19, 20, 2.4, 4.3, 5, 0xa7b1ba)
})

// Fachada de gravilla proyectada con manchas verticales de cal.
const gravillaPetM = medido(20, 24.8, (e) => {
  e.trama(20, 24.8, .9, 5, 0xc3b19d, 'piedra', .55, .55, .006); for (const [a, b] of [[20.6, 20.9], [21.4, 21.75], [22.5, 22.75], [23.1, 23.4], [24.1, 24.4]]) { e.pano(a, b, 2.9, 4.9, 0xdcd3c6, .014); e.fino(() => { for (let k = 0; k < 6; k++) e.pano(a - .05 * (k % 3), b + .06 * (k % 2), 3 + k * .32, 3.12 + k * .32, 0xdcd3c6, .016) }) }
  e.caja(20, 24.8, 4.94, 5.05, -.3, .08, 0xa8947c); e.pano(20, 24.8, .04, .92, 0xb9a893, .012); juntas(e, 20, 24.8, .04, .92, .7, .44, 0x8f8272, .02); e.caja(20.75, 21.15, 0, 1.05, 0, .1, 0xb3a28d)
  e.marco(21.35, 23.3, .1, 2.8, .16, 0xc9bba9, .05); e.persiana(21.35, 23.3, 2.8, 0x8f8078); e.fino(() => { e.linea(22.6, 4.6, 24.6, 4.35, .02, 0x2b2927, .05); e.linea(20, 4.5, 24.8, 4.7, .02, 0x2b2927, .05) })
})

// Edificio de vidrio azul y fajas crema del nº 1232: lienzo plano a la
// izquierda, mirador curvo en medio y mirador en pico a la derecha.
const vidrioAzulPetM = medido(24.8, 33, (e) => {
  const crema = 0xe8cf9a, azul = 0x24408f, H = 13.4, v = .1, ret = -1.25, fondo = 10, niveles = [[4.75, 6.4], [7.75, 9.35], [10.65, 12.2]]
  e.caja(24.9, 32.9, -.3, H - .3, -fondo, ret, 0xd9cdb8); e.caja(24.8, 33, 3.6, H - .3, ret, 0, crema)
  e.izquierda(24.9, fondo, 0, (m) => medianera(m, fondo, 5, H - .3)); e.derecha(32.9, fondo, 0, (m) => { m.pano(0, 1.4, 5, H - .3, 0xd9b26a); m.trama(1.4, fondo, 6, H - .3, tono(0xb8735c, 'ladrillo'), 'ladrillo', 2.1, 1.9) })
  // Fajas de mosaico con estrellas y antepechos: una por planta y la corona.
  const cinta4 = (m, p, q, y) => { m.pano(p, q, y, y + .22, 0x7d8783, .015); m.fino(() => { for (let s = p + .12; s < q - .05; s += .24) m.linea(s - .07, y + .11, s + .07, y + .11, .12, [0xc9b59a, 0xb8806a, 0xd6d2c4][Math.round(s * 4) % 3], .02) }) }
  const lienzo = (m, p, q, k) => { const [y0, y1] = niveles[k]; m.pano(p, q, y0, y1, azul, .02, 'espejo'); m.pano(p, q, y0, y1, tinte(azul, 1.05), .012); m.fino(() => { m.reticula(p, q, y0, y1, Math.max(1, Math.round((q - p) / .9)), [], 0x1a2c63, .03, .05); m.marco(p + .1, Math.min(q, p + .85), y0 + .15, y0 + .75, .035, 0x15224a, .035, true) }) }
  for (let k = 0; k < 3; k++) {
    const [y0, y1] = niveles[k], sube = k === 2 ? H : niveles[k + 1][0]
    // Lienzo plano y franja azul entre cuerpos.
    e.pano(24.8, 26.5, y0, y1, blanco, .008); e.en(0, (m) => lienzo(m, 25, 26.35, k)); e.pano(26.5, 27.1, y0, y1, azul, .02, 'espejo'); e.pano(29.55, 29.9, y0, y1, azul, .02, 'espejo')
    cinta4(e, 24.8, 26.5, y0 - .75)
    // Mirador curvo.
    const m0 = 28.3, r = 1.3, d = -.42
    e.curva(m0, d, r, 18, 162, 6, y0, y1, (i) => tinte(azul, .9 + .12 * (i % 3))); e.nervios(m0, d, r + .01, 18, 162, 3, y0, y1, 0x1a2c63, .05)
    e.curva(m0, d, r + .1, 18, 162, 6, y1, sube - (k === 2 ? .1 : 0), crema); e.tapa(m0, d, r + .1, 18, 162, 6, y1, tinte(crema, .78)); e.tapa(m0, d, r + .1, 18, 162, 6, y0, tinte(crema, 1.04)); if (!k) { e.curva(m0, d, r + .1, 18, 162, 6, 3.65, y0, crema); e.tapa(m0, d, r + .1, 18, 162, 6, 3.65, tinte(crema, .72)) }
    e.curva(m0, d, r + .115, 22, 158, 6, y0 - .75, y0 - .53, 0x7d8783)
    // Mirador en pico.
    const P = [[29.9, .02], [30.95, .85], [32.95, .3]]
    for (let i = 0; i < 2; i++) { const [a, da] = P[i], [b, db] = P[i + 1]; e.pliegue(a, da, b, db, (m) => { m.pano(a, b, y1, sube - (k === 2 ? .1 : 0), crema, 0); if (!k) m.pano(a, b, 3.65, y0, crema, 0); cinta4(m, a, b, y0 - .75); lienzo(m, a, b, k) }) }
    for (const [y, c] of [[y1, .76], [y0, 1.04], ...(k ? [] : [[3.65, .7]])]) { const T = [[29.9, y, .02], [30.95, y, .85], [32.95, y, .3], [32.95, y, .02]]; e.cara(T, tinte(crema, c)); e.cara([...T].reverse(), tinte(crema, c)) }
    e.pano(32.95, 33, 3.65, H - .3, crema, .012)
  }
  e.caja(24.7, 26.6, H - .3, H, -.5, .14, 0xf0e6cf); e.tapa(28.3, -.42, 1.42, 18, 162, 6, H - .1, 0xd9cba9); e.caja(24.9, 32.9, H - .35, H - .22, -fondo, -.1, 0xb9b0a0); for (const [a, b] of [[26.5, 27.3], [29.3, 29.9]]) e.caja(a, b, H - .3, H - .1, -.3, .06, crema)
  // Bajo retirado: puertas de madera tallada y rejas, tras la verja gris.
  e.en(ret, (m) => {
    m.pano(24.9, 32.9, .04, 3.6, 0xe3e3df, .006); m.puerta(25.45, 27.35, 2.55, 0x8a3322, { hojas: 2, paneles: 0x9d4430 }); m.pano(25.35, 27.45, 2.62, 3.4, 0x8a7a55, .02, 'cristal'); m.numero(26.4, 2.5, '1232'); m.fino(() => { for (let s = 25.4; s < 27.45; s += .16) m.pano(s, s + .025, 2.62, 3.4, 0x222326, .09) })
    m.pano(28, 30.2, .1, 3.4, 0x8a5a34, .02, 'cristal'); m.tijera(28, 30.2, 2.5, 0x2d2d30); verja(m, 28, 30.2, 2.6, 3.4, 0x2d2d30, .09, .16); m.trama(30.5, 32.9, .04, 3.5, 0xa9aaa4, 'cemento', 2, 2, .012)
  })
  e.caja(24.8, 33, -.3, .08, -1.4, 0, 0xb0aca2); for (const s of [24.85, 27, 32.85]) e.caja(s - .06, s + .06, 0, 1.95, -.12, 0, 0x9aa0a2); verja(e, 24.9, 26.9, .1, 1.85, 0x8d9396, -.05, .17); verja(e, 27.1, 32.8, .1, 1.85, 0x8d9396, -.05, .17); e.base(() => { for (const y of [.2, 1.55]) { e.caja(24.9, 26.9, y, y + .05, -.08, -.04, 0x8d9396); e.caja(27.1, 32.8, y, y + .05, -.08, -.04, 0x8d9396) } })
})

// Casa rosa de planta alta volada, con ventanales de carpintería crema.
const rosaVoladaPetM = medido(33, 41.6, (e) => {
  const rosa = 0xd3a3ad, oscuro = 0xb46a76, v = .62, crema = 0xe2dcc2
  e.trama(33, 41.6, .04, 2.6, oscuro, 'estuco', 2.4, 2.4, .006); calvas(e, 33.2, 41.4, .1, 2.3, 16, 0x9f4f58); e.caja(33, 41.6, 2.55, 6.15, 0, v, rosa); e.pano(33, 41.6, 2.55, 2.62, blanco, v + .008); calvas(e, 39.6, 41.2, 2.6, 2.8, 5, 0x5a4a46, v + .012)
  e.caja(33.4, 41.1, 6.15, 7.05, -1.2, -.5, 0xcf9aa6); e.caja(33.3, 41.2, 7, 7.12, -1.3, -.4, 0xe2c4c6); e.caja(33, 41.6, 6.1, 6.22, -.5, v + .06, 0xc48d99)
  e.en(v, (m) => { for (const [a, b, n] of [[33.4, 36.75, 6], [37.55, 41.05, 6]]) { m.marco(a, b, 4, 5.7, .1, crema, .05, true); m.pano(a, b, 4, 5.7, 0xbfcac2, .02, 'visillo'); m.reticula(a, b, 4, 5.7, n, [5.2], crema, .06, .08) } })
  for (const [a, b] of [[33.65, 34.45], [36, 37]]) e.vano('tablas', a, b, .1, 2.15, 0x4a2f2c); e.marco(38.3, 40.2, .85, 2.2, .07, 0xcdb9b4, .05, true); e.ventana(38.3, 40.2, .85, 2.2, 0x55413c, { hojas: 4, tile: 'visillo' }); rejaHorizontal(e, 38.35, 40.15, .9, 2.15, 0xc3c3c0, .18, .18)
  e.medidor(35.3, .55); e.pano(34.75, 35.45, 1.1, 1.75, 0xa3454a, .016); e.derecha(41.6, 6, v, (m) => m.pano(0, .6, 2.6, 6.1, tinte(rosa, .9)))
})

// Su vecina crema, con el mismo vuelo y tejado de calamina.
const cremaVoladaPetM = medido(41.6, 50.2, (e) => {
  const crema = 0xe9deb6, v = .62, gris = 0x6c6f68
  e.trama(41.6, 50.2, .04, 2.6, 0xe3d08e, 'estuco', 2.4, 2.4, .006); e.caja(41.6, 50.2, 2.55, 6, 0, v, crema); e.en(v, (m) => m.trama(41.6, 50.2, 2.6, 6, crema, 'estuco', 1.8, 1.8, .006)); e.tejado({ tipo: 'chapa', sube: .9, vuelo: v + .35, color: 0x8f877c, fascia: [.14, 0xe5e0d2] }, 6.15)
  e.en(v, (m) => { for (const [a, b, n] of [[42.3, 45.5, 5], [46.7, 49.3, 5]]) { m.ventana(a, b, 3.95, 5.35, gris, { hojas: n, tile: 'cristal' }); m.fino(() => m.reticula(a, b, 3.95, 5.35, n, [4.95], gris, .13, .07)); m.caja(a - .12, b + .12, 3.8, 3.94, 0, .16, 0x8b9186) } })
  for (const [a, b] of [[42.2, 44.3], [44.9, 46.9]]) { e.marco(a, b, .95, 2.15, .08, 0xefeade, .05, true); e.ventana(a, b, .95, 2.15, 0x4f3a30, { hojas: 4, tile: 'cristal', reja: 0x3a3330 }) }
  e.puerta(48.2, 49, 2.3, 0x3f2c28, { y0: .12, hojas: 1 }); e.caja(47.95, 48.1, 0, 2.55, 0, .06, 0xb7b8b0); e.caja(49.1, 49.25, 0, 2.55, 0, .06, 0xb7b8b0)
  e.pano(41.6, 50.2, .04, .62, 0xa7a59b, .014); e.fino(() => { for (let s = 42; s < 50; s += .62) if (s < 47.6 || s > 49.2) e.marco(s, s + .55, .08, .56, .035, 0xeeeade, .022, true) }); e.medidor(47.4, .85); e.tubo(41.75, 2.6, 5.9, 0x4a443c, v + .06)
})

// Tapias entre la casa blanca y el muro de las viguetas: bloque, portón
// granate con emblema borroso y la puerta tallada.
const tapiaBloquePetM = medido(53.5, 60.9, (e) => {
  const rojo = 0x7d2f34
  e.caja(53.5, 60.9, -.3, .04, -10, 0, 0x9c948a); e.caja(53.5, 55, 0, 2.85, -.2, 0, 0xb3ac9f); bloques(e, 53.5, 55, .05, 2.8, 0xb3ac9f, 0x958e82); e.caja(55, 55.25, 0, 3.05, -.2, .06, 0xa79f92); e.caja(57.05, 57.3, 0, 3.05, -.2, .06, 0xa79f92)
  chapas(e, 55.25, 57.05, 2.95, rojo, .02); e.fino(() => { e.g.ring(e.X(56.15), 1.75, .05, .27, .5, .06, 0xd9cdca, 18); e.g.ring(e.X(56.15), 1.75, .052, .12, .26, .05, 0xd9cdca, 14); e.pano(55.95, 56.35, 2.5, 2.6, 0xd9cdca, .05) })
  e.caja(57.3, 60.9, 0, 3.15, -.2, 0, 0xb5ab9a); e.trama(57.3, 60.9, .04, 3.15, 0xb8ad9b, 'cemento', 2.4, 2.4, .006); e.caja(57.3, 60.9, 3.12, 3.22, -.24, .06, 0x9d9484); e.garabato(57.7, 58.9, 1.8, 0x6f7a80); e.medidor(58.75, 1)
  e.caja(59.4, 59.55, 0, 2.75, 0, .08, 0x8d7a64); e.caja(60.65, 60.8, 0, 2.75, 0, .08, 0x8d7a64); e.puerta(59.55, 60.65, 2.6, 0x8a6a45, { hojas: 1, paneles: 0x9a7a55 }); e.fino(() => { for (let y = .5; y < 2.4; y += .38) e.linea(59.75, y, 60.4, y + .25, .03, 0x6f5335, .07) })
  // Fondo: el gran costado sin revocar del vecino.
  e.caja(53.5, 60.9, 0, 6.4, -10.4, -10, 0xa8927a); e.izquierda(53.5, 10, 0, (m) => { m.pano(0, 10, 0, 5.4, 0xe0dcd2) }); e.derecha(60.9, 10, 0, (m) => m.trama(0, 10, 0, 3.2, tono(0xb08a70, 'ladrillo'), 'ladrillo', 2, 1.6))
})

// Tapia del taller de viguetas con el anuncio pintado.
const viguetasPetM = medido(60.9, 69.6, (e) => {
  const c = 0xc4b0a2
  e.trama(60.9, 69.6, .3, 3.05, c, 'estuco', 2.6, 2.6, .006); e.caja(60.9, 69.6, 3, 3.12, -.3, .05, 0xa39487); e.caja(60.9, 69.6, 0, .32, 0, .14, 0xb5aa9d); calvas(e, 61, 69.4, .4, 1.3, 18, 0x9c948a, .02); calvas(e, 61, 69.4, 1.8, 2.9, 8, 0xb8a294)
  // Cobertizo de calamina algo más alto, detrás.
  e.cara([[62, 3.35, -.6], [69.5, 3.35, -.6], [69.5, 3.95, -5.5], [62, 3.95, -5.5]], 0xa9a9a6); e.cara([[62, 3, -.6], [69.5, 3, -.6], [69.5, 3.35, -.6], [62, 3.35, -.6]], 0x8f7a68)
  e.pano(62.15, 66.45, 2.7, 3, 0x39434a, .016); e.pano(64.05, 66.45, 1.15, 2.7, 0xc98048, .016); e.pano(62.25, 65, 1.45, 2.4, 0x5f97ab, .02); e.pano(62.15, 64.05, 2.4, 2.7, 0xcfc4b8, .015)
  e.fino(() => {
    e.texto('VIGUETAS PREFABRICADAS…', 62.25, 66.4, 2.85, .24, 0xe4e6e2, .026); for (const [s, t] of [[63.3, 62.4], [63.5, 63.1], [63.75, 63.75], [63.95, 64.6]]) e.linea(s, 2.35, t, 1.5, .11, 0xd6e2e2, .028); e.pano(62.25, 65, 2, 2.05, 0xa9c4cb, .03)
    e.texto('PREMOLDEADOS', 65.05, 66.4, 2.5, .13, 0x5a3a28, .026); e.texto('DE HORMIGÓN', 65.05, 66.4, 2.32, .13, 0x5a3a28, .026); for (let y = 1.35; y < 2.1; y += .13) e.pano(65.15, 66.3, y, y + .04, 0xe0b28a, .024); e.texto('ORURO', 65.3, 66.5, .92, .24, 0x2d2f33, .024)
  })
  e.garabato(62.5, 65.2, 1.75, 0x33363a, .034); e.garabato(66.1, 67.2, 1.5, 0x6a5f5a); e.garabato(66.75, 67.1, 2.35, 0x6fae9b); e.garabato(68.75, 69.4, 1.6, 0x7a9a80)
  e.pano(67.35, 68.45, .3, 2.6, 0x8b7766, .018); e.puerta(67.45, 68.35, 2.45, 0x5a4430, { y0: .32, hojas: 2, paneles: 0x6b523a }); e.base(() => e.g.ring(e.X(67.6), 2.75, .05, 0, 0, .09, 0x3a3a3c, 10))
  e.derecha(69.6, 8, 0, (m) => m.pano(0, 8, 0, 3, tinte(c, .92)))
})

// Obra gris de la esquina de Ayacucho sobre bajo de azulejo granate. Las
// cotas de los forjados son las de su otra cara (obraPetotAyuW).
const obraPetotPetM = medido(69.6, 86.3, (e) => {
  const horm = 0x9a958a, granate = 0x7f2a2f, lad = 0xb5694c, fondo = 10, pisos = [4.5, 7.6, 10.4, 13.1], azulejo = 0xb27b7c
  e.caja(69.6, 86.3, -.3, 4.5, -fondo, 0, granate); e.caja(69.6, 86.3, 4.5, 16, -fondo, 0, horm); e.caja(73.7, 86.3, 16, 18.6, -fondo, 0, lad); e.caja(69.6, 73.7, 16, 16.9, -fondo, 0, lad)
  e.trama(69.6, 86.3, 4.5, 16, horm, 'cemento', 3, 3, .006); e.en(0, (m) => m.trama(73.7, 86.3, 16, 18.6, tono(0xc47f62, 'ladrillo'), 'ladrillo', 1.6, 1.1, .008))
  e.izquierda(69.6, fondo, 0, (m) => { m.trama(0, fondo, 3, 16, 0xa7a398, 'cemento', 3, 3); for (const y of pisos) m.pano(0, fondo, y + 2.6, y + 2.75, tinte(horm, .84), .02) })
  // Cuerpos volados: mirador trapecial y el que dobla la esquina.
  for (const [k, y] of pisos.entries()) {
    const y1 = pisos[k + 1] ?? 16, h = y1 - y
    abierto(e, 70.8, 73, y + 1.1, y + h - .45, .015); e.caja(70.65, 73.15, y + .98, y + 1.1, 0, .12, 0xb1aca1); e.pano(69.6, 73.7, y1 - .06, y1 - .02, tinte(horm, .78), .014)
    trapecio(e, 73.9, 79.1, .8, .02, .72, y + .05, y1, horm, (m, p, q, i) => { m.trama(p, q, y + .05, y1, horm, 'cemento', 3, 3, .004); if (i === 1) { abierto(m, p + .1, q - .5, y + 1.15, y1 - .3, .012); m.caja(p, q - .4, y + 1.02, y + 1.15, 0, .12, 0xb7b2a7) } m.pano(p, q, y1 - .05, y1, tinte(horm, .78), .014) })
    abierto(e, 79.3, 80.7, y + 1.15, y1 - .5, .015); e.caja(79.2, 80.8, y + 1.03, y + 1.15, 0, .12, 0xb1aca1)
    e.caja(81, 86.3, y + .05, y1, 0, .5, horm); e.en(.5, (m) => { m.trama(81, 86.3, y + .05, y1, horm, 'cemento', 3, 3, .006); abierto(m, 81.35, 83.4, y + 1.2, y1 - .3, .012); m.caja(81.2, 83.55, y + 1.05, y + 1.2, 0, .12, 0xb7b2a7); m.pano(81, 86.3, y1 - .05, y1, tinte(horm, .78), .014) }); e.caja(80.98, 81, y, y1, 0, .5, tinte(horm, .9))
  }
  e.fino(() => { for (let s = 74.1; s < 86.2; s += .42) if (s < 79 || s > 81) e.caja(s, s + .16, 4.34, 4.5, .02, .44, 0x8d7750) })
  // Última planta de ladrillo: huecos sin cerrar y viguetas al aire.
  for (const [a, b] of [[74.6, 76.6], [79.3, 80.7], [81.6, 84]]) abierto(e, a, b, 16.5, 18.2, .02); for (let s = 73.9; s < 86.2; s += .62) e.caja(s, s + .09, 18.6, 18.76, -1.5, .55, 0x8d7d68); e.fino(() => { for (let s = 69.9; s < 73.6; s += .5) e.caja(s, s + .03, 16.9, 17.5, -.3, -.27, 0x6a5a4c) })
  // Bajo: portón, persianas, pavés y banda blanca, todo sobre el azulejo.
  juntas(e, 69.6, 86.3, .05, 4.45, .62, .42, azulejo, .012, .016); e.pano(69.6, 86.3, 2.95, 3.05, 0xe4ded4, .02)
  e.vano('chapa', 70.75, 74.05, .1, 3.35, 0x74343a, { hojas: 4 }); e.pano(70.75, 74.05, 2.95, 3.35, 0x241d1c, .05); e.fino(() => { for (let s = 70.8; s < 74; s += .4) { e.linea(s, 2.98, s + .4, 3.32, .025, 0x8a5a55, .056); e.linea(s, 3.32, s + .4, 2.98, .025, 0x8a5a55, .056) } })
  for (const [a, b] of [[74.95, 77.15], [81.1, 83.55]]) { e.persiana(a, b, 2.75, 0x7d3c42); paves(e, a, b, 3.35, 3.95, 0x7f9b95, 0xa9b9b2) }
  for (const [a, b, y0, y1] of [[77.75, 78.5, 1, 2.35], [78.75, 79.4, 1.15, 2.7]]) paves(e, a, b, y0, y1, 0xb3bfb2); e.puerta(79.75, 80.6, 2.6, 0x7a4a2e, { hojas: 2, montante: .4 }); e.banderola(75.75, 3, 4.05, .25, 1.05, 0xb5344a, [], { marco: 0x2f4a4a }); e.fino(() => { for (const k of [-1, 1]) for (let j = 0; j < 4; j++) { const y = 3.15 + j * .2; e.g.quad([e.X(75.75) + k * .08, y, .65 - k * .3], [e.X(75.75) + k * .08, y, .65 + k * .3], [e.X(75.75) + k * .08, y + .08, .65 + k * .3], [e.X(75.75) + k * .08, y + .08, .65 - k * .3], 0xe0c4c4) } })
  e.fino(() => { e.linea(82.5, 3.4, 86, 4.6, .03, 0xe6e6e0, .3); for (let i = 0; i < 12; i++) e.linea(82.6 + i * .28, 3.43 + i * .096, 82.68 + i * .28, 3.25 + i * .096, .09, i % 2 ? 0x3f7fb0 : 0xf0efe8, .305) }); calvas(e, 79.3, 82, 3.2, 4.3, 14, 0xb9a5a0, .02)
})

// -------------------------------------------------------------- acera oeste
// Casa verde y blanca de telefonía: siete ventanas por planta y zócalo de
// sillares. La esquina de Ayacucho sigue el mismo mural.
const verdeV = 0x97c971, blancoV = 0xeceae2, pardoV = 0x6b3a2a
// Cotas de su cara de Ayacucho (vivaLinM), puestas en el vértice.
const nivelesVerde = [[0, 0], [2.25, 2.35], [3.75, 3.95], [4.7, 5.05], [5.35, 6.1]]
const baseVerde = (e, a, b) => { e.trama(a, b, .9, 5.35, verdeV, 'estuco', 2.6, 2.6, .006); e.pano(a, b, .04, .92, 0xb59f7f, .014); juntas(e, a, b, .04, .92, .52, .3, 0x4f463c, .022, .026); e.caja(a, b, 5.3, 5.44, -.3, .34, 0xb3aba0); e.caja(a, b, 5.12, 5.3, 0, .1, 0xe1dccf); e.fino(() => e.caja(a, b, 5.36, 5.5, .3, .42, 0x8f8a82)) }
const altaVerde = (e, a, b, n) => { e.ventana(a, b, 3.75, 4.7, pardoV, { hojas: n, cuadros: 2, tile: 'visillo' }) }
const bajaVerde = (e, a, b) => { e.ventana(a, b, 1.25, 2.25, pardoV, { hojas: 4, tile: 'cristal' }); rejaHorizontal(e, a, b, 1.25, 2.25, 0xc3b8a6, .13, .17) }
const verdeVivaPetM = medido(-1, 15.9, (e) => {
  baseVerde(e, -1, 15.9)
  // Manchas blancas de borde curvo: abajo a la izquierda, arriba en el centro y abajo a la derecha.
  ola(e, -1, 1.6, .92, (s) => .95 + 1.95 * Math.sin(Math.min(1, (s + 1.35) / 2) * Math.PI / 2) * (s > 1 ? .97 : 1), blancoV, .012, 8); for (let i = 0; i < 12; i++) { const f = (s) => 5.12 - 2.05 * Math.sqrt(Math.max(0, 1 - ((s - 3.7) / 2.6) ** 2)), a = 1.7 + i * 4.6 / 12, b = a + 4.6 / 12; e.cara([[a, f(a), .012], [b, f(b), .012], [b, 5.12, .012], [a, 5.12, .012]], blancoV) }
  ola(e, 8.6, 15.9, .92, (s) => .95 + 2.15 * Math.sin(Math.min(1, (s - 8.4) / 5.6) * Math.PI / 2), blancoV, .012, 12)
  for (const [a, b, n] of [[-.65, 1.1, 4], [2.7, 4.4, 4], [5.7, 7.4, 4], [8.25, 10, 4], [10.9, 11.75, 2], [13, 14.8, 4]]) altaVerde(e, a, b, n)
  e.vano('tablas', -.65, 1.1, 1.25, 2.25, 0x8a3a30, { hojas: 4 }); for (const [a, b] of [[2.7, 4.4], [5.7, 7.4], [8.2, 10], [13, 14.8]]) bajaVerde(e, a, b)
  e.puerta(10.8, 11.75, 2.15, 0x5a2a24, { y0: .5, paneles: 0x6f382e }); e.caja(10.7, 11.85, 0, .48, 0, .3, 0x9c9184); for (const s of [1.72, 15.75]) e.tubo(s, .9, 5.3, 0x7d756a, .1)
  // Logotipo de trazo grueso con sombra oscura y la diana naranja.
  e.fino(() => { const P = [[5.85, 3.5], [6.5, 3.5], [7.35, 2.72], [7.9, 3.32], [8.35, 2.78], [8.75, 3.25], [9.05, 2.8], [9.55, 2.62]]; for (const [dx, dy, g, c, d] of [[.06, -.07, .36, 0x2f3138, .02], [0, 0, .34, 0x2f3138, .024], [0, 0, .25, 0xf0ede8, .028]]) for (let i = 0; i < 7; i++) e.linea(P[i][0] + dx, P[i][1] + dy, P[i + 1][0] + dx, P[i + 1][1] + dy, g, c, d + i * .0004); for (const [r, c, d] of [[.2, 0xe08a3a, .03], [.14, 0xf0ede8, .033], [.08, 0xe08a3a, .036]]) e.g.ring(e.X(7.75), 3.62, d, 0, 0, r, c, 16) })
  e.garabato(1.9, 2.5, 1.4, 0x3f8f7a); e.garabato(4.7, 5.3, 1.55, 0x2f3134); e.garabato(12, 12.7, 1.5, 0x2f8f6a); e.garabato(12.6, 13, 1.15, 0x2f8f6a); e.garabato(13.5, 14.1, 2.5, 0x2f3134)
  e.caja(-.95, -.55, 2.9, 3.25, 0, .04, 0x2f3034); e.caja(-.55, 0, 2.95, 3.2, 0, .04, 0xe3a63a); e.fino(() => { e.linea(-.45, 3.07, -.12, 3.07, .05, 0x23242a, .05); e.texto('PETOT', -.95, -.1, 2.72, .12, blanco, .05) }); e.caja(-1, -.05, 2.65, 2.8, 0, .035, 0x24447d)
})
const ochavaVerdePetM = medido(0, 2.83, (e) => {
  baseVerde(e, 0, 2.83); e.pano(0, 2.83, 3.4, 5.1, blancoV, .012); e.cara([[0, .92, .012], [1.1, .92, .012], [.5, 2.4, .012], [0, 2.9, .012]], blancoV); altaVerde(e, .75, 2.1, 3)
  e.vano('porton', .8, 2, .3, 2.6, 0x7a4a30, { hojas: 2, cuart: 5 }); e.caja(.7, 2.1, 0, .3, 0, .3, 0x9c9184); e.garabato(2.15, 2.7, 2.9, 0x4f9a5a); e.garabato(2.2, 2.75, 1.6, 0x3f8f7a)
})

// Edificio retirado tras la verja roja (nº 1278): cinco plantas de lienzos en
// zigzag, y un bajo con marquesina curva.
const europaPetM = medido(15.9, 22.2, (e) => {
  const crema = 0xe0d5c1, granate = 0x8a4038, ret = -1.7, fondo = 13, H = 16.2, a = 16, b = 22.1, vidrioE = 0x565a62
  e.caja(15.9, 22.2, -.3, .06, ret, 0, 0xa79d92); e.caja(a, b, -.3, H, -fondo, ret, crema)
  e.izquierda(a, fondo, ret, (m) => medianera(m, fondo + ret, 4.5, H, { c: 0xb9705a })); e.derecha(b, fondo, ret, (m) => { m.pano(0, fondo + ret, 3.8, H, 0xefeeea); for (const y of [4.9, 7.8, 10.7, 13.6, 15.9]) m.pano(0, fondo + ret, y, y + .16, 0xa8907f, .02) })
  // Planta en zigzag: cinco lienzos que entran y salen.
  const P = [[a, .32], [17.95, .5], [18.35, .15], [19.35, .15], [19.75, .55], [22, .4], [b, .1]]
  for (let k = 0; k < 4; k++) {
    const y = 4.15 + k * 2.95
    for (let i = 0; i < P.length - 1; i++) { const [p, dp] = P[i], [q, dq] = P[i + 1]; e.pliegue(p, ret + dp, q, ret + dq, (m) => {
      m.pano(p, q, y, y + 2.95, crema, 0); if (q - p > .6) { m.pano(p + .06, q - .06, y + 1.05, y + 2.6, vidrioE, .02, 'cortina'); m.fino(() => m.reticula(p + .06, q - .06, y + 1.05, y + 2.6, i === 3 ? 2 : Math.round((q - p) / .75), [], 0x4a3a34, .03, .06)) }
      m.pano(p, q, y + .92, y + 1.04, granate, .03); m.pano(p, q, y + .3, y + .36, granate, .014); m.pano(p, q, y + .46, y + .5, granate, .014); m.pano(p, q, y + 2.62, y + 2.7, granate, .02); m.fino(() => { for (let s = p + .1; s < q; s += .2) m.pano(s, s + .012, y, y + .92, tinte(crema, .84), .01) })
    }) }
  }
  e.caja(a, b, 4, 4.2, ret, ret + .55, tinte(crema, .9)); e.caja(a, b, H - .25, H, ret - .3, ret + .62, crema); e.caja(a, b, H - .05, H + .06, ret - .4, ret + .7, granate)
  e.en(ret, (m) => {
    m.pano(a, b, .04, 4, 0xe6ddcc, .006); m.puerta(16.25, 17.6, 3.05, 0x4a3a30, { tile: 'cristal' }); m.tijera(16.2, 17.65, 3.2, 0x7a4238); m.puerta(18.4, 20, 2.6, 0x3a2f2a, { tile: 'cristal' }); m.tijera(18.35, 20.1, 2.7, 0x7a4238); m.caja(17.75, 18.05, 0, 3.9, 0, .3, 0xb5604a)
    m.rotulo(18.3, 20.75, 2.85, 3.62, 0x1f5f96, [['EUROPA', .32, 0x8fd0e0, .12], ['VENTAS AL POR MAYOR Y MENOR', .11, 0xe9d46a, -.22]], .12); m.numero(20.4, 2.4, '1278')
  })
  // Marquesina curva de chapa.
  for (let i = 0; i < 5; i++) { const t = (k) => [3.95 - .55 * (1 - Math.cos(k * Math.PI / 10)), ret + .05 + 1.05 * Math.sin(k * Math.PI / 10)], [y, d] = t(i), [z, f] = t(i + 1); e.cara([[16, z, f], [20.3, z, f], [20.3, y, d], [16, y, d]], 0x9a948c); e.cara([[20.3, z - .02, f], [16, z - .02, f], [16, y - .02, d], [20.3, y - .02, d]], 0x6a645d) }
  const rojo = 0x9c3a36; verja(e, 15.95, 22.15, .1, 2.05, rojo, -.03, .16); e.base(() => { for (const y of [.25, 1.65]) e.caja(15.95, 22.15, y, y + .06, -.07, -.02, rojo); for (const s of [16, 18.3, 20.2, 22.1]) e.caja(s - .04, s + .04, 0, 2.1, -.09, 0, rojo) })
  e.caja(22, 22.2, 0, 4.3, -1.7, 0, 0x8d7a64)
})

// Casa ocre de teja: recercados crema de guardapolvo y puerta en espiga.
const ocreTejaPetM = medido(50.9, 63.9, (e) => {
  const ocre = 0xdba75a, crema = 0xeadcb8, zoc = 0x8f94a0
  e.trama(50.9, 63.9, 1.05, 4.2, ocre, 'estuco', 2.8, 2.8, .006); e.pano(50.9, 63.9, .04, 1.06, zoc, .014); calvas(e, 51, 63.8, .1, 1, 14, 0xa6a8ae, .02); e.caja(50.9, 63.9, 3.72, 3.8, 0, .06, crema); e.caja(50.9, 63.9, 3.95, 4.25, 0, .16, crema)
  e.tejado({ tipo: 'teja', sube: .85, vuelo: .4, color: 0xb89a80 }, 4.3)
  for (const [a, b, c] of [[55, 56.35, 0x55605f], [59.55, 60.9, 0x77807c]]) { e.marco(a, b, 1.6, 2.85, .24, crema, .05); e.caja(a - .4, b + .4, 3.05, 3.2, 0, .14, crema); e.caja(a - .3, b + .3, 1.42, 1.56, 0, .14, crema); e.ventana(a, b, 1.6, 2.85, c, { hojas: 4, tile: 'visillo', reja: c }) }
  e.marco(57.5, 58.65, .4, 2.9, .2, crema, .05); e.caja(57.1, 59.05, 3.08, 3.24, 0, .14, crema); e.vano('espiga', 57.5, 58.65, .4, 2.9, 0xb57c34); e.caja(57.4, 58.75, 0, .4, 0, .25, 0x9a958c); e.pano(57.35, 57.5, 2.3, 2.4, 0x3a3a3c, .07)
  e.garabato(51.2, 52.3, 1.75, 0x4f8fa6); e.garabato(52.6, 54.8, 1.6, 0x33343a); e.garabato(55.4, 56.7, 1.3, 0x33343a); e.garabato(62, 63, 1.35, 0x3a3634); e.garabato(62.4, 63.3, 1.75, 0x3a3634); e.medidor(59.05, .55); e.pano(63.75, 63.9, 3.1, 3.7, 0xa8382f, .02)
})

// Puerta roja en el chaflán de la casa verdegrís de Cochabamba.
const ochavaVerdegrisPetM = medido(0, 4.24, (e) => {
  e.trama(0, 4.24, 1.1, 5.7, 0xb7bfb2, 'piedra', .5, .5, .006); e.pano(0, 4.24, .04, 1.1, 0x8a9a90, .012); e.trama(0, 4.24, .04, 1.1, 0x8a9a90, 'piedra', .5, .5, .014); e.caja(0, 4.24, 1.08, 1.16, 0, .05, 0x9fada3); e.caja(0, 4.24, 5.62, 5.78, -.3, .1, 0xcfcabd)
  e.vano('porton', 1.05, 3.1, .3, 3, 0x9c3a30, { hojas: 2, cuart: 6 }); e.marco(1.05, 3.1, .3, 3, .1, 0x9aa79c, .05); e.caja(.95, 3.2, 0, .3, 0, .3, 0xa8a69c)
})

export const fachadasPetotAyacucho = {
  muralCelestePetM, plasticosPetM, gravillaPetM, vidrioAzulPetM, rosaVoladaPetM, cremaVoladaPetM, tapiaBloquePetM, viguetasPetM, obraPetotPetM,
  verdeVivaPetM: estirado(verdeVivaPetM, nivelesVerde), ochavaVerdePetM: estirado(ochavaVerdePetM, nivelesVerde), europaPetM, ocreTejaPetM, ochavaVerdegrisPetM,
}
