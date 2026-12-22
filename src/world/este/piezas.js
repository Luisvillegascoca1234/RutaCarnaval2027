// Edificios de la zona este que no caben en un predio plano: la esquina
// redonda del Hotel Oporto y el esqueleto de hormigón de Villarroel. Medidas y
// colores de las panorámicas de julio y agosto de 2015.

// Ejes del hotel: s hacia el este por 21 de Enero, d hacia el sur por el jardín.
export const centroOporto = [123.36, 410.5, .2806]
const blanco = 0xeceae3, canela = 0xcf9468, vidrio = 0x4a8590, vidrioOscuro = 0x2f5a63, plata = 0xcfd2d0

export function oporto() {
  return ({ caja, tubo }) => {
    const c = 1.7, r = 3.4
    // Planta baja con pilares, faja del rótulo y mirador bajo acristalado.
    tubo(c, 2.2, c, r - .7, 4.4, 0x3a3f40)
    for (const a of [-2.7, -1.95, -1.2]) tubo(c + Math.cos(a) * (r - .2), 1.7, c + Math.sin(a) * (r - .2), .24, 3.4, blanco)
    tubo(c, 4.1, c, r + .05, 1.4, blanco)
    tubo(c, 5.15, c, r + .12, .7, canela)
    tubo(c, 7, c, r - .05, 3, vidrioOscuro)
    tubo(c, 8.9, c, r + .15, .9, canela)
    // Cinco plantas de vidrio curvo entre petos blancos.
    for (let i = 0; i < 5; i++) {
      const y = 9.35 + i * 3.1
      tubo(c, y + 1.1, c, r - .1, 2.2, vidrio)
      tubo(c, y + 2.65, c, r, .9, blanco)
    }
    // Dos fustes plateados y la visera circular del remate.
    for (const [s, d] of [[5.7, .1], [-.42, 5.6]]) { tubo(s, 17.4, d, .36, 17, plata); caja(s, 9.2, d, 1.2, .8, 1.2, canela) }
    tubo(c, 25.4, c, r + .5, 1, blanco)
    tubo(c, 27, c, r + .1, 2.4, vidrio)
    tubo(c, 28.8, c, r + .7, 1.3, blanco)
    tubo(c, 29.55, c, r + 1.1, .4, canela)
    for (const a of [-2.8, -2.35, -1.9, -1.45]) tubo(c + Math.cos(a) * (r + .1), 10.4, c + Math.sin(a) * (r + .1), .03, 1, 0xb58a4c)
    
    // Balcones de la cara del jardín.
    caja(-.36, 19.4, 9.1, .4, 21.4, 4.2, blanco)
    // Cuerpo de la torre, detrás de las dos fachadas.
    caja(6.9, 15, 7.95, 9, 29.8, 13.1, 0xe3dfd4)
    for (let i = 0; i < 7; i++) {
      const y = 9.4 + i * 3.1
      caja(-.9, y, 9.1, 1, .16, 3.7, blanco)
      caja(-1.36, y + .5, 9.1, .08, .9, 3.7, i ? blanco : 0xb7b2a6)
      caja(-.56, y + 1.6, 9.1, .06, 2, 3.3, vidrioOscuro)
    }
  }
}
export function rotulosOporto(escribir) {
  const giro = -2.2, r = 3.52
  escribir('EL FOGÓN', 3, .62, 0xb5322b, (u, v) => [1.7 + r * Math.cos(giro - u / r), 4.12 + v, 1.7 + r * Math.sin(giro - u / r)])
}

// Esqueleto abandonado: s de oeste a este por Villarroel, d hacia la calle.
export const centroEsqueleto = [185.24, 225.29, .2386]
const hormigon = 0xb3aa98, techo = 0xb29a70
export function esqueleto() {
  return ({ caja }) => {
    const x = [5.8, 11, 16.2, 21.4, 26.6, 31.8], filas = [-.9, -6.6, -12.3, -18], pisos = [3, 6.6, 10.2, 13.8]
    for (const s of x) for (const d of filas) caja(s, 6.9, d, .5, 13.8, .55, hormigon)
    for (const s of [2.2, 35.6]) for (const d of filas) caja(s, 5.1, d, .5, 10.2, .55, hormigon)
    pisos.forEach((y, i) => {
      const [a, b] = i < 3 ? [1.9, 35.9] : [5.5, 32.1]
      caja((a + b) / 2, y - .12, -9.45, b - a, .22, 17.6, techo)
      for (const d of [-.62, -18.28]) caja((a + b) / 2, y, d, b - a, .5, .3, hormigon)
      for (const s of [a, b]) caja(s, y, -9.45, .3, .5, 17.6, hormigon)
      for (const s of x) caja(s, y - .32, -9.45, .3, .3, 17, 0x9c8a68)
      // El vuelo del tramo central.
      if (i) caja(18.8, y + .1, -.3, 5.6, .5, .5, hormigon)
    })
    // Tabiques de ladrillo del fondo.
    caja(33.6, 1.5, -.9, 3.6, 2.6, .2, 0xb0705a)
    caja(24, 4.7, -18, 4.6, 3, .2, 0xb0705a)
  }
}

// Jardineras de los medianos de Villarroel: bordillo rojo, césped y copas bajas.
export const jardineras = (largo, tramo, ancho = 1.1) => (obstaculo, arbol) => {
  const n = Math.floor(largo / tramo), centros = Array.from({ length: n }, (_, i) => (i + .5) * largo / n)
  centros.forEach((s, i) => arbol(s + (i % 2 ? 2.6 : -2.2), 0, 2.6 + (i * 7 % 5) * .32, 'copa'))
  return ({ caja, globo }) => centros.forEach((s, i) => {
    const l = largo / n - 3.4
    caja(s, .3, 0, l, .34, ancho * 2, 0xb0564a)
    caja(s, .31, 0, l - .3, .37, ancho * 2 - .3, 0x74904f)
    caja(s, .5, 0, l, .06, .12, 0x9c4a40)
    for (const k of [-.3, .12, .34]) globo(s + k * l, .72, (i % 2 ? .3 : -.3), .42, 0x5f7f45, .34)
  })
}
// Explanada de servicio al sur de Villarroel: pavimento abierto a la calle, topes
// rojos en media esfera y jardineras redondas. parterres: [abscisa, fondo, radio, árbol].
export const explanada = (largo, fondo, parterres) => (obstaculo, arbol) => {
  for (const [s, d, , h] of parterres) if (h) arbol(s, d, h, 'bare')
  return ({ paño, globo, caja }) => {
    const n = Math.ceil(largo / 9)
    for (let i = 0; i < n; i++) {
      const a = i * largo / n, b = (i + 1) * largo / n
      paño([a, .15, fondo], [b, .15, fondo], [b, .15, 0], [a, .15, 0], i % 2 ? 0xaaa49a : 0xb0aaa0)
      caja((a + b) / 2, .155, fondo * .36, b - a, .02, .5, 0xc9c4b8)
      if (!parterres.some(([s, d, r]) => Math.abs(s - b) < r + 1 && d < r + 2)) globo(b, .14, .9, .62, 0x9c4a42, .36)
    }
    for (const [s, d, r] of parterres) {
      const m = 18, p = (i, q, y) => [s + Math.cos(i * Math.PI * 2 / m) * q, y, d + Math.sin(i * Math.PI * 2 / m) * q]
      // El murete sube en arco por el lado de las casas.
      const alto = (i) => .46 + .42 * Math.max(0, Math.sin(i * Math.PI * 2 / m))
      for (let i = 0; i < m; i++) {
        const j = i + 1, a = alto(i), b = alto(j)
        paño(p(j, r, .1), p(i, r, .1), p(i, r, a), p(j, r, b), 0xb0564a)
        paño(p(i, r - .28, a), p(j, r - .28, b), p(j, r, b), p(i, r, a), 0xc26a5c)
        paño(p(i, r - .28, .4), p(j, r - .28, .4), p(j, r - .28, b), p(i, r - .28, a), 0x9c4a42)
        if (i % 2) paño([s, .44, d], p(i + 1, r - .28, .44), p(i, r - .28, .44), p(i - 1, r - .28, .44), 0x74904f)
      }
      for (const [u, v] of [[-.45, -.2], [.5, .1], [.1, -.55]]) globo(s + u * r, .68, d + v * r, .4, 0x5f7f45, .34)
    }
  }
}
// Bancos y faroles del paseo arbolado que baja de los talleres a Villarroel.
export const paseoEste = (banco, farol) => () => (g) => {
  for (const s of [7, 19, 31, 43]) { banco(g, s, -1.5, -1); banco(g, s + 5, 1.5, 1) }
  for (const s of [2.5, 13, 25, 37, 48]) farol(g, s, 0)
}
// Los dos depósitos verdes de la empresa de agua, que asoman tras el mercado.
export const depositos = [[174, 151, 7.3, 8], [134, 190, 7, 7.6]]
export const deposito = (r, h) => () => ({ tubo }) => {
  tubo(0, h / 2, 0, r, h, 0x3f7560)
  tubo(0, h + .1, 0, r + .15, .25, 0x356552)
}
