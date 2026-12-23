import { toldo } from './localesCentro'
import { caja, colgante, hoja, letrero, marquesina, medioPunto, pano, recuadro, tinte, vano } from './piezasBolivarEste'
import { garaje, numero, tejado, vano as vanoMier, zocalo as zocaloMier } from './mierPetotPiezas'
import { garabato } from './potosiNorteCasas'

// Piezas de las fachadas de Ayacucho entre Camacho y La Plata. Los estilos se
// escriben con las abscisas s de los alzados rectificados de agosto de 2015:
// metros desde el extremo izquierdo de la acera, mirando desde la calle. La
// proporción entre el ancho medido y el del lote la resuelve medido().
export { tinte }
export const cal = 0xf1efe8, sombra = 0x2b2725, nogal = 0x5a3a2a, acero = 0x9aa0a0, hierro = 0x353638

export const medido = (s0, s1, dibuja) => (g, detalle) => dibuja(equipo(g, detalle, s0, s1))

// Estuche de dibujo de un lienzo. Todo se da por sus bordes [s0, s1, y0, y1].
// Los paños y las cajas pertenecen a la pasada base; los que se declaran
// dentro de fino() sólo se construyen al acercarse a la cuadra.
function equipo(g, detalle, s0, s1) {
  const k = g.W / (s1 - s0), X = (s) => (s - s0) * k, medio = (a, b) => (X(a) + X(b)) / 2
  let pinta = !detalle
  // Los paños sin profundidad propia suben un escalón por cada uno que tapan: a la misma distancia parpadean.
  const puestos = []
  const capa = (a, b, y0, y1) => {
    const n = puestos.reduce((m, q) => (Math.min(b, q[1]) - Math.max(a, q[0]) > .02 && Math.min(y1, q[3]) - Math.max(y0, q[2]) > .02 ? Math.max(m, q[4] + 1) : m), 0)
    puestos.push([a, b, y0, y1, n])
    return .008 + .004 * Math.min(n, 2)
  }
  const e = {
    g, detalle, X, k, s0, s1, H: g.H,
    fino(dibuja) { if (detalle) { pinta = true; dibuja(); pinta = false } },
    base(dibuja) { if (!detalle) dibuja() },
    // Lienzo adelantado o retrasado d metros, con las mismas abscisas.
    en(d, dibuja) { dibuja(equipo(g.plano(0, d, g.W, d), detalle, s0, s1)) },
    // Paño oblicuo entre dos puntos de la planta, para muros cortina plegados.
    pliegue(a, da, b, db, dibuja) { dibuja(equipo(g.plano(X(a), da, X(b), db), detalle, a, b)) },
    // Medianeras vistas desde fuera; en ellas s es la distancia al fondo.
    izquierda(s, fondo, frente, dibuja) { dibuja(equipo(g.plano(X(s), -fondo, X(s), frente), detalle, 0, fondo + frente)) },
    derecha(s, fondo, frente, dibuja) { dibuja(equipo(g.plano(X(s), frente, X(s), -fondo), detalle, 0, fondo + frente)) },
    pano(a, b, y0, y1, c, d, tile) { if (pinta) pano(g, X(a), X(b), y0, y1, c, d ?? capa(a, b, y0, y1), tile) },
    trama(a, b, y0, y1, c, tile, sw, sh, d) { if (pinta) g.mosaico(medio(a, b), (y0 + y1) / 2, d ?? capa(a, b, y0, y1), X(b) - X(a), y1 - y0, c, tile, sw, sh) },
    caja(a, b, y0, y1, d0, d1, c) { if (pinta) caja(g, X(a), X(b), y0, y1, d0, d1, c) },
    linea(a, y, b, z, grosor, c, d = .03) { if (pinta) g.line(X(a), y, X(b), z, d, grosor, c) },
    cara(p, c) { if (pinta) g.quad(...p.map(([s, y, d]) => [X(s), y, d]), c) },
    ventana(a, b, y0, y1, marco, o = {}) {
      vano(g, detalle, X(a), X(b), y0, y1, marco, o)
      if (o.cuadros && detalle) for (let j = 1; j < o.cuadros; j++) g.panel(medio(a, b), y0 + (y1 - y0) * j / o.cuadros, (o.d ?? .04) + .075, X(b) - X(a), .035, marco)
    },
    puerta(a, b, y1, c, o) { hoja(g, detalle, X(a), X(b), y1, c, o) },
    vano(tipo, a, b, y0, y1, c, o) { vanoMier(g, detalle, [tipo, medio(a, b) / g.W, X(b) - X(a), y1 - y0, c, y0, o]) },
    persiana(a, b, y1, c = acero, y0 = .1, o) { e.vano('cortina', a, b, y0, y1, c, o) },
    tijera(a, b, y1, c, y0 = .1) { e.vano('tijera', a, b, y0, y1, c) },
    tienda(a, b, y1, marco = hierro, tile = 'abarrotes', y0 = .1) { e.vano('tienda', a, b, y0, y1, marco, { tile }) },
    arco(a, b, y0, y1, o) { medioPunto(g, detalle, X(a), X(b), y0, y1, o) },
    marco(a, b, y0, y1, t, c, d, cerrado) { if (pinta) recuadro(g, X(a), X(b), y0, y1, t, c, d, cerrado) },
    rotulo(a, b, y0, y1, fondo, lineas, d = .06) { letrero(g, detalle, X(a), X(b), y0, y1, fondo, lineas, d) },
    // Letras sueltas pintadas en el muro.
    texto(txt, a, b, y, alto, c, d = .03, giro = 0) { if (detalle) g.label(txt, medio(a, b), y, d, giro ? 12 : X(b) - X(a), alto, c, 0, giro) },
    vertical(txt, s, y0, y1, alto, c, d = .03) {
      if (detalle) [...txt].forEach((l, i) => g.label(l, X(s), y1 - (y1 - y0) * (i + .5) / txt.length, d, alto * 1.3, alto, c))
    },
    banderola(s, y0, y1, d0, d1, fondo, lineas, o) { colgante(g, detalle, X(s), y0, y1, d0, d1, fondo, lineas, o) },
    toldo(a, b, y, c, vuelo = 1, rayas = false) { if (pinta) toldo(g, medio(a, b), y, X(b) - X(a), c, rayas, vuelo) },
    marquesina(a, b, y0, y1, vuelo, c, canto) { if (pinta) marquesina(g, X(a), X(b), y0, y1, vuelo, c, canto) },
    zocalo(h, c, tipo = 'piedra', a = s0, b = s1, junta) { zocaloMier(g, detalle, X(a), X(b), h, c, tipo, junta) },
    tejado(t, y = g.H, a = s0, b = s1) { tejado(g, detalle, t, y, X(a), X(b)) },
    baranda(a, b, y, d, h, c, forja) { if (detalle) g.railing(medio(a, b), y, d, X(b) - X(a), h, c, forja) },
    garabato(a, b, y, c = 0x23262c, d = .034) { if (detalle) garabato(g, X(a), X(b), y, c, d) },
    garaje(s, y, d = .05, h = .5) { if (detalle) garaje(g, X(s), y, d, h) },
    numero(s, y, txt, d) { if (detalle) numero(g, X(s), y, txt, d) },
    medidor(s, y = 1.7, d = .1) { if (pinta) { caja(g, X(s) - .15, X(s) + .15, y - .2, y + .2, 0, d, 0xd8d6ce); g.panel(X(s), y + .04, d + .006, .18, .18, 0x3a3d3e) } },
    tubo(s, y0, y1, c, d = .1) { if (pinta) caja(g, X(s) - .05, X(s) + .05, y0, y1, d - .1, d, c) },
    // Celosía de ladrillo: fondo oscuro y tabique en damero.
    celosia(a, b, y0, y1, d, c = 0xb5432f) {
      if (!detalle) g.mosaico(medio(a, b), (y0 + y1) / 2, d, X(b) - X(a), y1 - y0, tinte(c, .72), 'ladrillo', 1.6, 1.1)
      else g.grille(medio(a, b), (y0 + y1) / 2, d + .02, X(b) - X(a), y1 - y0, .3, tinte(c, 1.1))
    },
    // Aplacado de laja irregular: losas de cantos torcidos sobre junta gris.
    laja(a, b, y0, y1, c, junta = 0xa39b8c, d = .016) {
      const l = X(a), L = X(b) - l, n = Math.max(1, Math.round(L / .62)), m = Math.max(1, Math.round((y1 - y0) / .5))
      if (!detalle) { g.panel(l + L / 2, (y0 + y1) / 2, d, L, y1 - y0, tinte(c, .96)); return }
      g.panel(l + L / 2, (y0 + y1) / 2, d + .004, L, y1 - y0, junta)
      const nudos = Array.from({ length: m + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => [
        l + L * (i + (i && i < n ? (g.r() - .5) * .75 : 0)) / n, y0 + (y1 - y0) * (j + (j && j < m ? (g.r() - .5) * .75 : 0)) / m]))
      for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
        const q = [nudos[j][i], nudos[j][i + 1], nudos[j + 1][i + 1], nudos[j + 1][i]], x = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, y = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4
        g.quad(...q.map(([s, z]) => [x + (s - x) * .95, y + (z - y) * .95, d + .01]), tinte(c, .9 + .16 * g.r()))
      }
    },
    // Frontón triangular con cornisa y tímpano.
    fronton(a, b, y, alto, c, fondo, d = .16) {
      if (!pinta) return
      const l = X(a), r = X(b), m = (l + r) / 2
      caja(g, l, r, y - .1, y, 0, d, c)
      g.quad([l, y, d * .5], [r, y, d * .5], [m, y + alto, d * .5], [m, y + alto, d * .5], fondo)
      for (const [p, q] of [[l, m], [m, r]]) {
        const z0 = p === l ? y : y + alto, z1 = p === l ? y + alto : y
        g.quad([p, z0 - .01, d], [q, z1 - .01, d], [q, z1 + .1, d], [p, z0 + .1, d], c)
        g.quad([p, z0 + .1, 0], [p, z0 + .1, d], [q, z1 + .1, d], [q, z1 + .1, 0], tinte(c, .92))
      }
    },
    // Superficie curva entre dos ángulos (0 = derecha, 90 = calle), dada por
    // su centro. Sirve para miradores cilíndricos y esquinas redondeadas.
    curva(centro, d, r, desde, hasta, n, y0, y1, c, escala = 1) {
      if (!pinta) return
      const p = (i) => { const t = (desde + (hasta - desde) * i / n) * Math.PI / 180; return [X(centro) + Math.cos(t) * r * escala, d + Math.sin(t) * r] }
      for (let i = 0; i < n; i++) {
        const [a0, d0] = p(i), [a1, d1] = p(i + 1), col = typeof c === 'function' ? c(i) : c
        if (col != null) g.quad([a1, y0, d1], [a0, y0, d0], [a0, y1, d0], [a1, y1, d1], col)
      }
    },
    // Montantes de una superficie curva.
    nervios(centro, d, r, desde, hasta, n, y0, y1, c, grosor = .06, escala = 1) {
      if (!pinta) return
      for (let i = 0; i <= n; i++) {
        const t = (desde + (hasta - desde) * i / n) * Math.PI / 180, a = X(centro) + Math.cos(t) * r * escala, q = d + Math.sin(t) * r
        g.box(a, (y0 + y1) / 2, q, grosor, y1 - y0, grosor, c)
      }
    },
    // Tapa horizontal de la misma superficie.
    tapa(centro, d, r, desde, hasta, n, y, c, escala = 1) {
      if (!pinta) return
      const p = (i) => { const t = (desde + (hasta - desde) * i / n) * Math.PI / 180; return [X(centro) + Math.cos(t) * r * escala, y, d + Math.sin(t) * r] }
      for (let i = 0; i < n; i++) for (const orden of [[p(i), p(i + 1)], [p(i + 1), p(i)]]) g.quad([X(centro), y, d], ...orden, [X(centro), y, d], c)
    },
    // Carpintería de una galería acristalada: n montantes y travesaños.
    reticula(a, b, y0, y1, n, travesanos, c, d, grosor = .06) {
      if (!pinta) return
      for (let i = 0; i <= n; i++) g.panel(X(a) + (X(b) - X(a)) * i / n, (y0 + y1) / 2, d, grosor, y1 - y0, c)
      for (const y of [y0, y1, ...travesanos]) g.panel(medio(a, b), y, d + .002, X(b) - X(a) + grosor, grosor, c)
    },
  }
  return e
}
