import { random } from './path'
import { con, tinte } from './piezasBolivarEste'
import { CHAPA, HIERRO, MADERA, PERSIANA, TELA, VIDRIO } from './materia'

// Relieve de puertas, portones, cortinas, toldos y paños caídos de la zona
// sur. Todo va delante del plano que ya dibuja la fachada lejana. «suerte» es
// la semilla del vano: decide el modelo y el gasto, y la comparten las dos
// pasadas para que de lejos y de cerca sea la misma pieza.
const { cos, sin, PI, max, min, round, floor } = Math, lados = [-1, 1]

// Recuadro hundido o saliente: cuatro cantos con su luz y su sombra.
function recuadro({ quad }, x0, x1, y0, y1, z, t, claro, oscuro) {
  quad([x0, y1 - t, z], [x1, y1 - t, z], [x1, y1, z], [x0, y1, z], oscuro); quad([x0, y0, z], [x0 + t, y0, z], [x0 + t, y1, z], [x0, y1, z], tinte(oscuro, 1.15))
  quad([x0, y0, z], [x1, y0, z], [x1, y0 + t, z], [x0, y0 + t, z], claro); quad([x1 - t, y0, z], [x1, y0, z], [x1, y1, z], [x1 - t, y1, z], tinte(claro, .92))
}
const liso = ({ quad }, x0, x1, y0, y1, z, c) => quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], c)

// Hoja de madera o de chapa. Cuatro modelos: tableros moldurados, tablas
// machihembradas, chapa con refuerzos y media hoja de vidrio enrejado.
export function hojaRelieve(g, x, y0, b, h, color, z, n, suerte, metal = false, herraje = false) {
  const { box } = g, r = random(suerte), modelo = metal ? 2 : [0, 0, 1, 3, 0, 2][suerte % 6], c = con(modelo === 2 ? CHAPA : MADERA, color), q = b / n, osc = tinte(c, .58), cla = tinte(c, 1.32)
  liso(g, x - b / 2, x + b / 2, y0, y0 + h, z, c)
  for (let i = 0; i < n; i++) {
    const a = x - b / 2 + i * q, e = min(.09, q * .13), l = a + e, d = a + q - e
    if (modelo === 0) for (const [t0, t1] of n > 1 || h > 2.4 ? [[.05, .3], [.34, .62], [.66, .95]] : [[.06, .42], [.48, .94]]) {
      const u = y0 + h * t0, v = y0 + h * t1; liso(g, l, d, u, v, z + .006, tinte(c, .84)); recuadro(g, l, d, u, v, z + .011, .022, cla, osc)
      if (d - l > .26) { liso(g, l + .055, d - .055, u + .055, v - .055, z + .016, tinte(c, 1.05)); recuadro(g, l + .055, d - .055, u + .055, v - .055, z + .02, .012, osc, cla) }
    } else if (modelo === 1) {
      const m = max(3, round(q / .12)); for (let k = 0; k < m; k++) { const s = a + k * q / m; liso(g, s + .006, s + q / m - .006, y0 + .02, y0 + h - .02, z + .006, tinte(c, .86 + .26 * r())); liso(g, s - .004, s + .006, y0, y0 + h, z + .005, tinte(c, .4)) }
      for (const t of [.12, .52, .88]) { liso(g, a + .03, a + q - .03, y0 + h * t - .055, y0 + h * t + .055, z + .014, tinte(c, .94)); liso(g, a + .03, a + q - .03, y0 + h * t - .062, y0 + h * t - .05, z + .018, osc) }
    } else if (modelo === 2) {
      recuadro(g, a + .012, a + q - .012, y0 + .02, y0 + h - .02, z + .008, .04, tinte(c, 1.12), tinte(c, .8)); for (const t of [.36, .7]) { liso(g, a + .03, a + q - .03, y0 + h * t - .02, y0 + h * t + .02, z + .012, tinte(c, 1.14)); liso(g, a + .03, a + q - .03, y0 + h * t - .028, y0 + h * t - .02, z + .013, osc) }
      for (let k = 0; k < 6; k++) { const v = y0 + h * .76 + k * h * .026; liso(g, l + .03, d - .03, v, v + h * .012, z + .01, tinte(c, .42)) }
      liso(g, a + .02, a + q - .02, y0 + .01, y0 + .1 + .04 * r(), z + .015, 0x5f4632)
    } else {
      liso(g, l, d, y0 + h * .06, y0 + h * .4, z + .006, tinte(c, .84)); recuadro(g, l, d, y0 + h * .06, y0 + h * .4, z + .011, .022, cla, osc)
      liso(g, l, d, y0 + h * .47, y0 + h * .94, z + .006, VIDRIO | 0x2c3a3e); recuadro(g, l, d, y0 + h * .47, y0 + h * .94, z + .013, .024, osc, cla)
      const m = max(2, round((d - l) / .1)); for (let k = 1; k < m; k++) liso(g, l + k * (d - l) / m - .007, l + k * (d - l) / m + .007, y0 + h * .47, y0 + h * .94, z + .022, tinte(c, .7)); for (const t of [.6, .8]) liso(g, l, d, y0 + h * t - .007, y0 + h * t + .007, z + .024, tinte(c, .7))
    }
    // Bisagras, y abajo la madera comida por el agua y los pies.
    for (const t of [.14, .82]) liso(g, i % 2 || (n === 1 && suerte % 2) ? a + q - .03 : a, i % 2 || (n === 1 && suerte % 2) ? a + q : a + .03, y0 + h * t, y0 + h * t + .09, z + .024, HIERRO | 0x6b6a64)
    if (modelo !== 2) for (let k = 0; k < 4; k++) { const s = a + k * q / 4, u = .03 + .07 * r(), v = .03 + .07 * r(); g.quad([s, y0, z + .019], [s + q / 4, y0, z + .019], [s + q / 4, y0 + v, z + .019], [s, y0 + u, z + .019], tinte(c, .5)) }
  }
  for (let i = 1; i < n; i++) { const s = x - b / 2 + i * q; liso(g, s - .008, s + .008, y0, y0 + h, z + .022, tinte(c, .3)); if (i % 2) liso(g, s + .012, s + .038, y0, y0 + h, z + .021, tinte(c, 1.15)) }
  if (herraje) return
  const m = n > 1 ? x + .075 : x + (suerte % 2 ? -1 : 1) * b * .4
  box(m, y0 + 1.02, z + .028, .05, .19, .014, 0x8f8464); box(m + (n > 1 ? .02 : 0), y0 + 1.06, z + .055, .1, .022, .022, 0xb9a878); liso(g, m - .008, m + .008, y0 + .955, y0 + .98, z + .037, 0x1b1a18)
}

// Portón de garaje: bastidor de ángulo y plancha plegada, con pasador y candado.
export function portonRelieve(g, x, y0, b, h, color, z, suerte, { cruz = false, reja = false } = {}) {
  const { quad, box, line } = g, c = con(CHAPA, color), r = random(suerte), n = max(2, round(b / 1.25)), q = b / n, modelo = reja ? 3 : suerte % 4, osc = tinte(c, .55), cla = tinte(c, 1.25)
  liso(g, x - b / 2, x + b / 2, y0, y0 + h, z, tinte(c, .9))
  for (let i = 0; i < n; i++) {
    const a = x - b / 2 + i * q, l = a + .05, d = a + q - .05
    if (modelo === 1) { const m = max(2, round(h / .34)); for (let k = 0; k < m; k++) { const u = y0 + .06 + k * (h - .12) / m, v = u + (h - .12) / m; liso(g, l, d, u + .02, v - .02, z + .008, tinte(c, .94 + .12 * r())); liso(g, l, d, v - .02, v - .004, z + .012, cla); liso(g, l, d, u + .002, u + .02, z + .012, osc) } }
    else { const m = max(4, round((q - .1) / .13)), t = (d - l) / m, alto = modelo === 3 ? h * .52 : h - .1; for (let k = 0; k < m; k++) { const s = l + k * t; quad([s, y0 + .05, z + .006], [s + t * .3, y0 + .05, z + .022], [s + t * .3, y0 + alto, z + .022], [s, y0 + alto, z + .006], tinte(c, .74)); quad([s + t * .3, y0 + .05, z + .022], [s + t * .62, y0 + .05, z + .022], [s + t * .62, y0 + alto, z + .022], [s + t * .3, y0 + alto, z + .022], tinte(c, 1.04)); quad([s + t * .62, y0 + .05, z + .022], [s + t * .92, y0 + .05, z + .006], [s + t * .92, y0 + alto, z + .006], [s + t * .62, y0 + alto, z + .022], tinte(c, 1.16)); if (modelo === 3) liso(g, s + t * .3, s + t * .55, y0 + alto, y0 + h - .06, z + .02, tinte(c, .8)) } }
    recuadro(g, a + .006, a + q - .006, y0 + .015, y0 + h - .015, z + .03, .05, cla, tinte(c, .8))
    for (const t of modelo === 1 ? [] : [.5]) { liso(g, l, d, y0 + h * t - .03, y0 + h * t + .03, z + .032, tinte(c, .98)); liso(g, l, d, y0 + h * t - .042, y0 + h * t - .03, z + .033, osc) }
    if (cruz) line(l, y0 + h * .06, d, y0 + h * .47, z + .034, .045, tinte(c, .96))
    // Óxido que sube desde el suelo, más donde se junta el agua.
    for (let k = 0, u = .05; k < 9; k++) { const s = a + k * q / 9, v = .025 + .09 * r() ** 2; quad([s, y0 + .005, z + .036], [s + q / 9, y0 + .005, z + .036], [s + q / 9, y0 + v, z + .036], [s, y0 + u, z + .036], tinte(c, .5)); quad([s, y0 + .005, z + .04], [s + q / 9, y0 + .005, z + .04], [s + q / 9, y0 + v * .55, z + .04], [s, y0 + u * .55, z + .04], 0x6a4a36); u = v }
  }
  const s = x - b / 2 + max(1, floor(n / 2)) * q; liso(g, s - .01, s + .01, y0, y0 + h, z + .038, 0x1c1a18)
  box(s, y0 + 1.05, z + .05, .3, .03, .025, 0x55585a); box(s, y0 + .98, z + .07, .065, .075, .03, 0xa08a4a); box(s, y0 + 1.035, z + .07, .045, .04, .012, 0x9a9d9c)
}

// Cortina enrollable: guías, zócalo de ángulo con sus dos candados y, según la
// suerte, restos de papeles pegados o una mano de pintura distinta abajo.
export function cortinaRelieve(g, x, y0, b, h, color, z, suerte) {
  const { box, quad } = g, r = random(suerte), c = con(CHAPA, color)
  // En una cortina oscura el óxido de la materia sale más claro que la chapa: ahí basta la muestra.
  if ((color >> 8 & 255) > 0x58) liso(g, x - b / 2, x + b / 2, y0, y0 + h, z + .008, con(PERSIANA, color))
  for (const s of lados) { liso(g, x + s * (b / 2 - .035) - .035, x + s * (b / 2 - .035) + .035, y0, y0 + h, z + .02, tinte(c, .62)); liso(g, x + s * (b / 2 - .07) - .006, x + s * (b / 2 - .07) + .006, y0, y0 + h, z + .024, tinte(c, 1.2)) }
  box(x, y0 + .05, z + .02, b - .15, .09, .035, tinte(c, .72)); liso(g, x - b / 2 + .08, x + b / 2 - .08, y0 + .09, y0 + .102, z + .04, tinte(c, 1.25)); liso(g, x - b / 2, x + b / 2, y0 + h - .09, y0 + h, z + .014, tinte(c, .42))
  for (const s of lados) { box(x + s * b * .3, y0 + .1, z + .045, .09, .05, .02, 0x6b6e6c); box(x + s * b * .3, y0 + .05, z + .06, .055, .065, .028, 0xa08a4a) }
  if (suerte % 3 === 0) for (let k = 0, n = 2 + floor(r() * 4); k < n; k++) { const s = x + (r() - .5) * b * .7, y = y0 + .9 + r() * .8, w = .06 + r() * .09, t = .08 + r() * .13, e = (r() - .5) * .04; quad([s - w, y - t, z + .012], [s + w * (.4 + r() * .6), y - t + e, z + .012], [s + w, y + t, z + .012], [s - w, y + t + e, z + .012], [0xd9d5c6, 0xcfc4a8, 0xe4e1d6, 0xb9c4c9][floor(r() * 4)]) }
}

// Toldo de tela sobre brazos: cae en curva, la cenefa va festoneada y el sol
// aclara el lomo. rayas = segundo color, o nulo si es liso.
export function toldoTela({ quad }, a0, a1, y, vuelo, cae, c, rayas, suerte = 1, z = .05) {
  c = con(TELA, c)
  if (rayas != null) rayas = con(TELA, rayas)
  const L = a1 - a0, n = rayas == null ? max(2, min(6, round(L / 1.1))) : max(3, min(12, round(L / .5))), gasto = .94 + .1 * ((suerte * 7) % 5) / 4
  const p = (i, v) => { const u = i / n; return [a0 + L * u, y - cae * (v * .75 + .25 * v * v) - .045 * sin(PI * v) - .03 * v * Math.abs(sin(PI * u * max(1, round(L / 2.2)))), z + (vuelo - z) * v] }
  for (let i = 0; i < n; i++) {
    const k = tinte(rayas != null && i % 2 ? rayas : c, gasto * (rayas != null ? 1 : i % 2 ? .97 : 1.02))
    for (const [v0, v1, t] of [[0, .5, 1.05], [.5, 1, .96]]) quad(p(i, v0), p(i, v1), p(i + 1, v1), p(i + 1, v0), tinte(k, t))
    const [x0, h0, d0] = p(i, 1), [x1, h1, d1] = p(i + 1, 1), m = (x0 + x1) / 2, s = tinte(k, .86)
    quad([x0, h0, d0], [x0, h0 - .15, d0 + .004], [m, h0 - .198, d0 + .01], [m, (h0 + h1) / 2, d0], s); quad([m, (h0 + h1) / 2, d1], [m, h0 - .198, d1 + .01], [x1, h1 - .15, d1 + .004], [x1, h1, d1], s)
  }
}
export function brazosToldo({ quad, box, line }, a0, a1, y, vuelo, cae) {
  const barra = HIERRO | 0x8d918f, tramo = (a, y0, z0, y1, z1, t = .028) => { quad([a - t / 2, y0, z0], [a + t / 2, y0, z0], [a + t / 2, y1, z1], [a - t / 2, y1, z1], barra); quad([a, y0 - t / 2, z0], [a, y0 + t / 2, z0], [a, y1 + t / 2, z1], [a, y1 - t / 2, z1], tinte(barra, .8)) }
  for (const a of [a0 + .06, a1 - .06]) { tramo(a, y - cae - .5, .03, y - cae - .035, vuelo - .02); tramo(a, y - .03, .05, y - cae - .03, vuelo - .02); box(a, y - cae - .5, .03, .06, .14, .03, 0x6f7371) }
  box((a0 + a1) / 2, y - cae - .03, vuelo - .02, a1 - a0 - .06, .026, .026, barra); void line
}

// Paño caído: dos o tres lóbulos de contorno roto que se montan, sin filo
// dibujado. Lo fino añade la sombra del canto por arriba y las hiladas.
export function desconche({ quad }, x, y, w, h, c, z, suerte, { hiladas = true, fino = true, tope = [-1e9, 1e9, -1e9, 1e9] } = {}) {
  const r = random(suerte), n = 14, lob = Array.from({ length: 3 }, (_, k) => {
    const a = k * 2.1 + r() * 2, R = Array.from({ length: n }, () => .7 + .45 * r()), rx = w * (k ? .16 + .16 * r() : .34), ry = h * (k ? .2 + .16 * r() : .36), cx = x + (k ? cos(a) * w * .24 : 0), cy = y + (k ? sin(a) * h * .22 : 0)
    return { cx, cy, rx, ry, p: (i, e = 0, sube = 0) => { const t = 2 * PI * i / n, q = R[i % n]; return [min(tope[1], max(tope[0], cx + rx * q * cos(t))), min(tope[3], max(tope[2], cy + ry * q * sin(t) + sube)), z + e] } }
  })
  if (!fino) { lob.forEach(({ cx, cy, p }, k) => { for (let i = 0; i < n; i += 2) quad([cx, cy, z + k * .004], p(i, k * .004), p(i + 1, k * .004), p(i + 2, k * .004), tinte(c, k ? .96 : 1)) }); return }
  // El canto sólo se ve por fuera: donde un lóbulo pisa a otro no hay filo que dibujar.
  const tapado = (k, i) => { const [u, v] = lob[k].p(i); return lob.some((o, j) => j !== k && ((u - o.cx) / o.rx) ** 2 + ((v - o.cy) / o.ry) ** 2 < .82) }
  for (const [k, { p }] of lob.entries()) for (let i = 0; i < n / 2; i++) if (!tapado(k, i) && !tapado(k, i + 1)) quad(p(i, .013, -.012), p(i + 1, .013, -.012), p(i + 1, .013), p(i, .013), tinte(c, .62))
  if (!hiladas) return
  for (const { cx, cy, rx, ry } of lob) for (let v = Math.ceil((cy - ry * .6) / .14) * .14; v < cy + ry * .6; v += .14) {
    const k = rx * .66 * Math.sqrt(max(0, 1 - ((v - cy) / ry) ** 2)), l = max(tope[0], cx - k), d = min(tope[1], cx + k); if (d - l < .1) continue
    quad([l, v, z + .014], [d, v, z + .014], [d, v + .012, z + .014], [l, v + .016, z + .014], tinte(c, .82))
    for (let s = Math.ceil(l / .32) * .32 + (round(v / .14) % 2) * .16; s < d - .02; s += .32) quad([s, v, z + .014], [s + .013, v, z + .014], [s + .013, v + .13, z + .014], [s, v + .13, z + .014], tinte(c, .85))
  }
}
