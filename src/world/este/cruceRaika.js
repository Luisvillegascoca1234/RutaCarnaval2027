// Esquinas redondeadas del cruce de Raika Bakovic con Villarroel, según las
// panorámicas de julio y agosto de 2015. Puntos en metros del mapa desde el
// centro de cada curva; los ángulos van de la x hacia la z.
const rad = Math.PI / 180
const hacia = (t, r) => [r * Math.cos(t * rad), r * Math.sin(t * rad)]
// Paño curvo entre dos ángulos, hecho de tablas tangentes.
const faja = ({ caja }, r, t0, t1, y0, y1, c, n = Math.max(1, Math.round(Math.abs(t1 - t0) / 11)), grueso = .3) => {
  const paso = (t1 - t0) / n, largo = 2 * r * Math.tan(Math.abs(paso) * rad / 2) + .01
  for (let i = 0; i < n; i++) {
    const t = t0 + (i + .5) * paso, [s, d] = hacia(t, r - grueso / 2)
    caja(s, (y0 + y1) / 2, d, largo, y1 - y0, grueso, c, (90 - t) * rad)
  }
}
// Pieza plana apoyada en la curva: vano, cartel o marco.
const placa = ({ caja }, r, t, y, a, h, c, sale = .1) => { const [s, d] = hacia(t, r + sale / 2); caja(s, y, d, a, h, sale, c, (90 - t) * rad) }

// Casa de las encomiendas: cuerpo curvo más alto que sus dos alas.
export const centroEncomiendas = [46.6, 228.5, 0]
export function esquinaEncomiendas(obstaculo) {
  obstaculo(0, 0, 2.6)
  return (g) => {
    const r = 2.65, crema = 0xddd5c2, teja = 0x8d4f40, madera = 0x6f3a30, luna = 0x39424a, a = -92, b = 28
    faja(g, r, a, b, 0, 8.5, crema)
    faja(g, r + .05, a, b, 0, 1, 0xa49883)
    for (const [y, h, sale] of [[3.05, .12, .06], [6.3, .22, .16], [8.5, .2, .12]]) faja(g, r + sale, a, b, y, y + h, y < 4 ? 0xc9b993 : teja)
    g.tubo(0, 8.1, 0, r - .2, .1, 0xa79d8f)
    for (const [t, w] of [[2, .6], [-19, 1.1], [-45, 1.1], [-68, .75]]) {
      placa(g, r, t, 5.05, w + .16, 1.46, madera, .05); placa(g, r, t, 5.05, w, 1.3, luna, .07); placa(g, r, t, 5.05, .07, 1.3, madera, .1); placa(g, r, t, 4.25, w + .3, .12, 0xb9a988, .16)
    }
    // Ventanilla de la agencia, su mostrador y la puerta.
    placa(g, r, -36, 1.95, 2, 1.1, 0x2b2725, .1); placa(g, r, -36, 1, 2.1, .85, 0x8a4a30, .2); placa(g, r, -36, 2.6, 2.1, .22, 0xc9c0a8, .14)
    placa(g, r, 2, 1.75, .6, 1.3, luna, .07); placa(g, r, -68, 1.15, .95, 2.1, 0x4c2a26, .09)
    placa(g, r, -36, 3.35, 3.1, 1.05, 0xa9c4cf, .32)
  }
}
export function rotulosEncomiendas(escribir) {
  const [s, d] = hacia(-36, 2.65 + .34), [u, v] = [Math.sin(-36 * rad), -Math.cos(-36 * rad)]
  for (const [t, a, h, y] of [['RECEPCIÓN Y ENTREGA', 2.7, .3, 3.62], ['DE ENCOMIENDAS', 2.2, .3, 3.3], ['LA PAZ · COCHABAMBA', 1.7, .17, 3]])
    escribir(t, a, h, 0x24406e, (p, q) => [s + u * p, y + q, d + v * p])
}

// Torre en obra: balcón blanco curvo y, encima, cuatro plantas abiertas.
export const centroObra = [59.3, 189.1, 0]
export const obraRaika = () => (g) => {
  const r = 2.15, a = -4, b = 124
  faja(g, r - .06, a, b, 3.6, 3.95, 0xd39a7c)
  faja(g, r, a, b, 3.95, 5.5, 0xeceae4)
  for (let i = 0; i < 5; i++) {
    const y = 4 + i * 3.08
    faja(g, r - .5, a, b, i ? y : 5.4, y + 3.08, 0x2c2826)
    if (i) { faja(g, r - .02, a, b, y - .2, y + .06, 0xb4aea3); faja(g, r - .05, a, b, y + .06, y + 1, 0xa9664f) }
    for (const t of [12, 60, 108]) { const [s, d] = hacia(t, r - .3); g.caja(s, y + 1.5, d, .26, 3.1, .26, 0xaea89d, (90 - t) * rad) }
  }
  faja(g, r - .02, a, b, 19.3, 20.5, 0xa9664f)
}
