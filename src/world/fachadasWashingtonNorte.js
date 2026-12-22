import { casaWashN, ventanal, caja } from './piezasWashingtonNorte'
import { garaje, tinte } from './mierPetotPiezas'
import { fachadasColegioSucre } from './colegioSucre'

// Estilos singulares de Washington entre Junín y Caro. La mayoría parte de
// casaWashN, que levanta la casa con los datos de washingtonNorte.js, y añade
// lo que no se describe con vanos y cajas.
// Abscisas medidas en la acera, en metros, sobre el frente ajustado del lote.
const metros = ({ W, p }) => (s) => (s - p.desde) * W / p.ancho

export const fachadasWashingtonNorte = {
  casaWashN,

  // Modas Nancy: pretil que baja en onda sobre el escaparate y cenefa azul
  // con un zigzag blanco.
  nancyWashN(g, detalle) {
    casaWashN(g, detalle)
    const X = metros(g), { W, panel, quad, line } = g, azul = 0x3f6d88
    const borde = [[14.5, 5.8], [20.2, 5.8], [20.9, 5.64], [21.35, 5.34], [21.9, 5.22], [23, 5.22], [23.5, 5.34], [23.9, 5.64], [24.5, 5.8], [25.5, 5.8]]
    if (detalle) {
      for (let i = 0, n = Math.round(W / .42); i < n; i++) {
        const a = i * W / n, q = W / n / 2
        line(a, 4.24, a + q, 4.56, .03, .045, 0xeef0ea)
        line(a + q, 4.56, a + 2 * q, 4.24, .03, .045, 0xeef0ea)
      }
      return
    }
    panel(W / 2, 4.4, .014, W, .44, azul)
    for (let i = 0; i + 1 < borde.length; i++) {
      const [s, h] = borde[i], [t, k] = borde[i + 1], a = X(s), b = X(t)
      quad([a, 5.15, .01], [b, 5.15, .01], [b, k, .01], [a, h, .01], 0xd3d1c8)
      quad([a, h - .16, .05], [b, k - .16, .05], [b, k, .05], [a, h, .05], azul)
      quad([a, h, .05], [b, k, .05], [b, k, -.25], [a, h, -.25], 0x7d98a4)
      quad([a, 5.15, -.25], [b, 5.15, -.25], [b, k, -.25], [a, h, -.25], 0xb7b2a5)
    }
  },

  // Edificio de azulejo: alféizares en onda azul marino y cortina azul.
  azulejoWashN(g, detalle) {
    casaWashN(g, detalle)
    const X = metros(g), { panel, quad, line } = g
    if (!detalle) {
      for (const y of [4.14, 6.54, 8.94]) for (const [s, t, d] of [[39.6, 42.1, .1], [46, 50, .13], [50.1, 54.2, .56]]) {
        const n = 6, a = X(s), b = (X(t) - a) / n, o = (i) => y - .1 * Math.sin(i * Math.PI / 3)
        for (let i = 0; i < n; i++) quad([a + i * b, o(i) - .14, d], [a + (i + 1) * b, o(i + 1) - .14, d], [a + (i + 1) * b, o(i + 1), d], [a + i * b, o(i), d], 0x234a7a)
      }
      panel(X(47), 1.4, .024, 1.3, 2.6, 0x2f62ae)
      for (const k of [0, 1]) caja(g, X(43), X(45.8), 0, .16 - k * .07, .02, .3 + k * .25, 0xb7b2a8)
    } else {
      for (const k of [-.45, -.15, .15, .45]) panel(X(47) + k, 1.4, .03, .05, 2.6, 0x24508f)
      // Reja del garaje, con las barras en diagonal de la hoja izquierda.
      for (let k = 0; k < 6; k++) line(X(43.5), .3 + k * .36, X(44.4), 1 + k * .36, .19, .045, 0xd8c89c)
      garaje(g, X(44.75), 2.2, .2, .42)
    }
  },

  // Gnatus: el lazo naranja y rojo del rótulo.
  gnatusWashN(g, detalle) {
    casaWashN(g, detalle)
    if (!detalle) return
    const X = metros(g), x = X(30.68)
    g.ring(x, 3.82, .318, .2, .12, .055, 0xe8b23a, 16)
    g.ring(x + .04, 3.73, .322, .18, .09, .042, 0xc8402f, 16)
  },

  // Casa de vigas: armazón granate, tornapuntas, barandas de tres tubos y un
  // paño de ladrillos de colores en el centro.
  vigasWashN(g, detalle) {
    casaWashN(g, detalle)
    const X = metros(g), { W, line, panel, r } = g, viga = 0x7f3539
    if (!detalle) {
      for (const s of [48.95, 51.42, 53.25, 55.05]) caja(g, X(s) - .13, X(s) + .13, 0, 8.25, 0, .3, viga)
      for (const [y, h] of [[3.35, .24], [7.02, .2], [8.05, .22]]) caja(g, 0, W, y, y + h, 0, .3, viga)
      for (const [s, t] of [[49.08, 51.3], [53.38, 54.92]]) {
        ventanal(g, false, X(s), X(t), 4.75, 6.95, 0x5d2b2e, { tile: 'cristal', tono: 0x8b8fb8, hojas: 3, filas: [.5] })
        panel((X(s) + X(t)) / 2, 7.62, .03, X(t) - X(s), .78, 0xcdb98f)
      }
      line(X(49), 6.95, X(51.35), 4.85, .27, .24, viga)
      line(X(53.3), 5.7, X(55), 4.55, .27, .22, viga)
      return
    }
    for (const [s, t] of [[49.08, 51.3], [53.38, 54.92]]) {
      ventanal(g, true, X(s), X(t), 4.75, 6.95, 0x5d2b2e, { hojas: 3, filas: [.5] })
      for (const y of [3.95, 4.3, 4.65]) caja(g, X(s), X(t), y, y + .1, .2, .3, viga)
      for (const y of [7.36, 7.58, 7.8]) panel((X(s) + X(t)) / 2, y, .05, X(t) - X(s), .08, viga)
    }
    const tonos = [0xb98d7d, 0x9d6b62, 0xc9a595, 0x5a4a52, 0xa97f77, 0xb57a6a], n = 6, a = X(51.55), b = (X(53.12) - a) / n
    for (let j = 0; j < 15; j++) for (let i = 0; i < n; i++) panel(a + (i + .5) * b, 3.72 + j * .22, .04, b - .02, .2, tonos[Math.floor(r() * 6)])
  },

  // Comercial Henry: el muro sube en diagonal hacia el sur.
  henryWashN(g, detalle) {
    casaWashN(g, detalle)
    if (detalle) return
    const { W, H, quad, p } = g, y = 12
    quad([0, H, .01], [W, H, .01], [W, H + .02, .01], [0, y, .01], p.color)
    quad([0, H, .01], [0, H, -8], [0, y, -8], [0, y, .01], tinte(p.color, .86))
    quad([0, y, .28], [W, H, .28], [W, H, -8], [0, y, -8], 0x9b8d80)
    quad([0, y - .22, .28], [W, H - .22, .28], [W, H, .28], [0, y, .28], 0xeee8d4)
    quad([0, y - .22, 0], [W, H - .22, 0], [W, H - .22, .28], [0, y - .22, .28], 0xb9ad8c)
  },

  // Tejadillos a dos aguas sobre las ventanas altas.
  tejadillosWashN(g, detalle) {
    casaWashN(g, detalle)
    const X = metros(g), { quad } = g
    for (const [s, t] of [[4.3, 5.05], [5.6, 6.7], [7.8, 9]]) {
      const a = X(s), b = X(t), m = (a + b) / 2
      ventanal(g, detalle, a, b, 4.15, 5.05, 0x9a7b5a, { hojas: 3, filas: [.5], poyo: 0xc9a294 })
      if (detalle) continue
      caja(g, a - .22, a - .06, 4.05, 5.1, 0, .16, 0xc9a294)
      caja(g, b + .06, b + .22, 4.05, 5.1, 0, .16, 0xc9a294)
      quad([a - .35, 5.12, .42], [m, 5.5, .42], [m, 5.5, 0], [a - .35, 5.12, 0], 0xa88a78)
      quad([m, 5.5, .42], [b + .35, 5.12, .42], [b + .35, 5.12, 0], [m, 5.5, 0], 0x967a69)
      quad([a - .3, 5.1, .36], [b + .3, 5.1, .36], [m, 5.44, .36], [m, 5.44, .36], 0xded7c4)
    }
  },

  // Obra parada: forjados, pilares y antepechos de ladrillo sin cerrar, con
  // el cerco de calamina de franjas amarillas y negras.
  obraWashN(g, detalle) {
    const X = metros(g), { W, box, panel, line, mosaico } = g, losa = 0xb0a99c, ocre = 0xb9714f
    const w = X(27.7), F = 13, pisos = [3.5, 6.4, 9.1, 11.9, 14.5, 17]
    if (detalle) {
      for (let a = .1; a < W - .1; a += .22) panel(a, 1.02, a < w ? .072 : .012, .05, 2, a < w ? 0x8e989c : 0x7f8a8e)
      for (let k = 0; k < 11; k++) line(.35 + k * .47, 1, .75 + k * .47, 1.62, .084, .2, 0x2a2a2c)
      for (const s of [.8, 2.6, 4.4]) for (const y of pisos.slice(0, 5)) line(s, y + 1.1, s + .1, y + 2.5, -.5, .07, 0x9a7a4c)
      return
    }
    // Medianeras y testero ciegos, con la estructura vista.
    const lado = (a, x, y) => { const q = a ? g.plano(w, -.4, w, -F) : g.plano(0, -F, 0, -.4); q.mosaico(q.W / 2, 8.75, 0, q.W, 17.5, 0xe9cbb8, 'ladrillo', 2.3, 1.2); for (const p of pisos) q.panel(q.W / 2, p, .02, q.W, .28, losa); for (let k = 0; k < 4; k++) q.panel(.2 + k * (q.W - .4) / 3, 8.75, .025, .32, 17.5, losa) }
    lado(0); lado(1)
    box(w / 2, 9, -F, w, 18, .2, ocre)
    box(w / 2, 8.6, -5.2, w - .3, 17.2, .12, 0x4b3f38)
    for (const y of pisos) {
      box(w / 2, y, -.35, w, .3, .7, losa)
      box(w / 2, y, -.7 - (F - .7) / 2, w, .26, F - .7, 0x5b5148)
      if (y > 16) continue
      box(w / 2, y + .62, -.1, w, .95, .16, ocre)
      mosaico(w / 2, y + .62, -.012, w, .95, 0xf0ddd0, 'ladrillo', 2.3, 1.2)
    }
    for (const a of [.18, w / 2, w - .18]) for (const d of [-.25, -4.6]) box(a, 8.6, d, .32, 17.2, .32, losa)
    for (let a = .4; a < w; a += 1.1) box(a, 17.85, -.3, .04, 1.4, .04, 0x7a5a42)
    box(w * .3, 18.4, -8, 3.2, 2.6, 4, ocre)
    // Cerco de calamina y hueco vallado hasta la torre vecina.
    box(w / 2, 1.02, .04, w, 2, .06, 0xa3adb1)
    panel(w / 2, 1.32, .076, w - .1, .72, 0xd9b42e)
    box((w + W) / 2, 1.1, -.02, W - w, 2.2, .06, 0x8f9a9e)
  },

  // Costado de Washington del edificio de laja. La esquina curva y el fondo
  // los levanta lajaPortilloAyaM desde Ayacucho, a escuadra con su calle, que
  // se abre 2° respecto de ésta: el lienzo se gira lo mismo para quedar por
  // delante de su medianera, con sus mismas cotas.
  cementoWashN(g, detalle) {
    const giro = .0338, q = g.plano(0, .24, g.W, .24 + giro * g.W)
    if (!detalle) {
      const { W, H, p, mosaico } = q, X = metros(q), R = 3.2, F = 8, y2 = 6.45, laja = 0xcfc0a6, rosa = 0xb98a78
      caja(q, R, W, -.6, y2, -F, 0, laja)
      caja(q, R, W, y2, H, -F, .95, p.color)
      caja(q, X(11.2), W, H, 15.4, -6, -1, 0xb9714f)
      caja(q, X(11), W, 15.4, 15.6, -6.2, -.8, 0xb0a698)
      caja(q, R, W, H, H + .14, -F, 1.03, tinte(p.color, .95))
      for (const [y0, y1] of [[1.5, 3.72], [4.25, y2 - .12]]) mosaico((R + W) / 2, (y0 + y1) / 2, .006, W - R, y1 - y0, 0xe2d3b8, 'piedra', 3.4, 2.1)
      caja(q, R, W, -.6, 1.5, 0, .012, 0x9b968b)
      caja(q, R, W, 3.72, 4.25, 0, .05, 0xa39c8e)
      caja(q, R, W, y2 - .12, y2, 0, .97, tinte(p.color, .85))
      // Machones de piedra rosada a los lados de los dos ventanales.
      for (const s of [8.42, 10.52, 11.72, 13.62]) caja(q, X(s), X(s) + .28, 4.25, y2 - .12, 0, .06, rosa)
    }
    casaWashN(q, detalle)
  },

  ...fachadasColegioSucre,
}
