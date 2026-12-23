import { HIERRO, LADRILLO, MOLDURA, PULIDO, VIDRIO } from './materia'

// Facultad de Economía en Potosí y Ayacucho, de Street View (2015 y 2025). La
// torre de la esquina vuela un metro sobre la planta baja: cristal azul, pico
// blanco en el canto, marcos salientes y una cornisa con ventana corrida. Al
// norte, los tres arcos del CPIC llegan hasta el Polifuncional. Las cotas salen
// de cuatro panorámicas de la esquina cruzadas entre sí.
const naranja = 0xb9674f, durazno = 0xdfba9b, crema = PULIDO | 0xf0dfa8, blanco = 0xefebe1, negro = 0x211f1f
const azul = 0x6d87b4, noche = 0x596f96, gris = 0x9ba3aa, hormigon = 0xa7a49b, oro = 0xd3bf86, junta = 0x3d5479
const lados = [-1, 1]

// Vuelo del cristal, ochava y lo que se corre la esquina exterior por metro de
// vuelo (la manzana cierra en 85,5 grados).
export const OCHAVA = 2.2
const VUELO = 1, INGLETE = 1.08, ESQUINA = OCHAVA + VUELO * INGLETE
const PISO = 3.4, CORNISA = 11.8, FONDO = 17

// Lienzo que se mide desde la esquina exterior (u) hacia un lado u otro.
const desdeEsquina = (g, k) => {
  const X = (u) => (k > 0 ? u - ESQUINA : g.W + ESQUINA - u), P = ([u, y, d]) => [X(u), y, d]
  return {
    X, largo: g.W + ESQUINA,
    panel: (u, ...r) => g.panel(X(u), ...r), box: (u, ...r) => g.box(X(u), ...r),
    quad: (a, b, c, d, col) => (k > 0 ? g.quad(P(a), P(b), P(c), P(d), col) : g.quad(P(b), P(a), P(d), P(c), col)),
  }
}
// Ventana de marco saliente: los cuatro lados color durazno y el canto naranja.
function marcoVolado(g, detalle, x, y, b, h, d, vuelo = .5, t = .22) {
  if (!detalle) {
    g.panel(x, y, d + vuelo - .1, b, h, noche, 'espejo')
    g.frame(x, y, d + vuelo, b, h, durazno, t, vuelo)
  } else {
    for (const s of lados) { g.panel(x + s * (b + t) / 2, y, d + vuelo + .012, t, h + 2 * t, naranja); g.panel(x, y + s * (h + t) / 2, d + vuelo + .012, b, t, naranja) }
  }
}
// Vidriera de la planta baja, entre pilares naranjas y con el poyo gris que se comba.
function escaparate(g, detalle, x, b) {
  const { box, panel, quad } = g, l = x - b / 2, r = x + b / 2
  if (!detalle) {
    panel(x, 2.2, .03, b, 2.3, 0x8d8577, 'espejo')
    for (const s of lados) box(x + s * (b / 2 + .16), PISO / 2, .12, .32, PISO, .3, naranja)
    box(x, .27, .1, b, .5, .2, naranja)
    quad([l, .5, .2], [r, .5, .2], [r, .72, .42], [l, .72, .42], gris)
    quad([l, .72, .42], [r, .72, .42], [r, .92, .4], [l, .92, .4], gris)
    quad([l, .92, .4], [r, .92, .4], [r, 1.08, .05], [l, 1.08, .05], 0xb4bbc0)
  } else {
    for (const y of [.73, .9]) panel(x, y, .428, b, .02, 0x6f777e)
    const n = Math.max(2, Math.round(b / 1.5))
    for (let i = 1; i < n; i++) panel(l + b * i / n, 2.2, .044, .05, 2.3, negro)
  }
}
// Puerta entre pilastras negras acanaladas, con sus tres gradas de baldosa clara.
function acceso(g, detalle, x, aviso) {
  const { box, panel, quad } = g
  if (!detalle) {
    panel(x, 1.85, .03, 1.5, 2.8, 0x6d675e, 'espejo')
    for (const s of lados) {
      box(x + s * .88, 1.85, .2, .26, 2.9, .36, negro)
      const a = [x + s * 1.02, .3], c = [x + s * 1.9, .38]
      quad(...(s > 0 ? [[a[0], 0, .1], [c[0], 0, .3], [c[0], PISO, .3], [a[0], PISO, .1]] : [[c[0], 0, .3], [a[0], 0, .1], [a[0], PISO, .1], [c[0], PISO, .3]]), crema)
    }
    for (let i = 0; i < 3; i++) box(x, .08 + i * .15, .62 - i * .17, 3.5 - i * .5, .15, 1.1 - i * .34, PULIDO | 0xc9c6be)
  } else {
    for (const s of lados) for (let i = -1; i < 2; i++) panel(x + s * .88 + i * .075, 1.85, .392, .022, 2.86, 0x4a4746)
    panel(x, 1.7, .044, .05, 2.5, negro)
    if (aviso) panel(x + .2, 2.75, .05, .42, .28, 0xe6e4de)
  }
}

// La torre, vista desde cada calle: k = 1 en Potosí y -1 en Ayacucho.
function torre(g, detalle, k, sitios) {
  const e = desdeEsquina(g, k), { X, largo, quad, panel } = e, fin = largo - .7
  const { boxB, tira, boxC } = sitios
  // Franja horizontal ingletada en la esquina, entre dos alturas y dos salientes.
  const franja = (y0, s0, y1, s1, col, a, b = fin) => quad([a ?? -s0 * INGLETE, y0, VUELO + s0], [b, y0, VUELO + s0], [b, y1, VUELO + s1], [a ?? -s1 * INGLETE, y1, VUELO + s1], col)
  if (!detalle) {
    // Cristal: el canto baja en V hasta la esquina, bajo la cornisa.
    const n = Math.round((fin - 1.8) / 2.4), paso = (fin - 1.8) / n
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) panel(1.8 + (i + .5) * paso, PISO + (j + .5) * 2.8, VUELO, paso, 2.8, [azul, 0x6680ad, 0x758fba][(i + j * 2) % 3], 'espejo')
    for (const [y, h] of [[PISO + 1.4, 2.8], [7.225, 2.05]]) panel(.9, y, VUELO, 1.8, h, azul, 'espejo')
    quad([0, 8.25, VUELO], [1.8, 8.25, VUELO], [1.8, 10.5, VUELO], [1.8, 10.5, VUELO], VIDRIO | 0x435b84)
    quad([0, PISO, 0], [largo, PISO, 0], [largo, PISO, VUELO], [0, PISO, VUELO], blanco)
    // Retorno del vuelo junto a la vecina.
    quad([fin, PISO, VUELO], [largo, PISO, 0], [largo, CORNISA, 0], [fin, CORNISA, VUELO], blanco)
    // Hueco de la V, con sus costados naranjas y el sofito blanco.
    quad([1.8, 8.2, VUELO - 1.8], [1.8, 8.2, VUELO], [1.8, CORNISA, VUELO], [1.8, CORNISA, VUELO - 1.8], 0xa65a44)
    if (k > 0) {
      quad([-.8, CORNISA, -.8], [1.8, CORNISA, -.8], [1.8, CORNISA, VUELO + .7], [-.8, CORNISA, VUELO + .7], durazno)
      // Cajón de luz que cuelga del sofito y murete blanco de dentro.
      const c = .55, f = VUELO - .45, y = CORNISA - .46
      for (const s of lados) { e.box(c + s * .78, CORNISA - .23, f, .24, .46, 1.8, 0xf0e2c4); e.box(c, CORNISA - .23, f + s * .78, 1.32, .46, .24, 0xf0e2c4) }
      quad([c - .7, y + .2, f - .7], [c + .7, y + .2, f - .7], [c + .7, y + .2, f + .7], [c - .7, y + .2, f + .7], 0xd8ceb2)
      e.box(1.1, 9.1, VUELO - 1.2, 1, 1.5, .9, blanco)
    }
    quad([0, 8.25, VUELO + .06], [1.8, 10.42, VUELO + .06], [1.8, 10.64, VUELO + .06], [0, 8.5, VUELO + .06], naranja)
    // Pico blanco de la esquina, ribeteado.
    const s = .14, q = -s * INGLETE, z = VUELO + s
    quad([q, PISO, z], [1.7, PISO, z], [1.7, 4.4, z], [q, 6, z], blanco)
    quad([1.7, PISO, z], [1.92, PISO, z], [1.92, 4.5, z], [1.7, 4.4, z], naranja)
    quad([q, 6, z], [1.7, 4.4, z], [1.92, 4.5, z], [q, 6.3, z], naranja)
    quad([1.92, PISO, z], [1.92, PISO, VUELO], [1.92, 4.5, VUELO], [1.92, 4.5, z], naranja)
    // Cornisa volada, ventana corrida y losa de remate.
    quad([1.8, CORNISA, VUELO], [fin, CORNISA, VUELO], [fin, CORNISA, VUELO + .7], [1.8, CORNISA, VUELO + .7], blanco)
    franja(CORNISA, .7, 13, .7, durazno); franja(13, .7, 13.5, .2, 0xcfae92)
    franja(13.5, .2, 14.6, .2, 0xd9b697)
    const w = tira[1] - .8
    panel(.8 + w / 2, 14.08, VUELO + .22, w, .98, 0x4c5f80, 'espejo')
    franja(14.6, .2, 14.6, .5, 0xb98e70); franja(14.6, .5, 15.1, .5, durazno); franja(15.1, .5, 15.25, .5, naranja)
    quad([fin, CORNISA, VUELO + .7], [fin, CORNISA, -.6], [fin, 15.25, -.6], [fin, 15.25, VUELO + .5], blanco)
    franja(15.25, .5, 15.25, -1.6, 0xa9a39a)
    // Doble marco vertical que baja de la cornisa.
    const m = (tira[0] + tira[1]) / 2, b = tira[1] - tira[0]
    for (const t of lados) e.box(m + t * (b / 2 - .16), 7.95, VUELO + .22, .32, 7.7, .46, durazno)
    e.box(m, 4.25, VUELO + .22, b, .3, .46, durazno)
  } else {
    const m = (tira[0] + tira[1]) / 2, b = tira[1] - tira[0]
    for (const t of lados) panel(m + t * (b / 2 - .16), 7.95, VUELO + .465, .32, 7.7, naranja)
    panel(m, 4.25, VUELO + .465, b, .3, naranja)
    // Junta de los vidrios y persianas verticales que se transparentan.
    for (let u = 3; u < fin; u += 1.2) panel(u, 7.6, VUELO + .016, .03, 8.4, junta)
    for (const y of [6.2, 9]) panel((1.8 + fin) / 2, y, VUELO + .02, fin - 1.8, .03, junta)
    for (let u = .8; u < tira[1]; u += 1.6) panel(u + .8, 14.07, VUELO + .236, .07, .86, durazno)
    if (k > 0) e.box(.55, CORNISA - .29, VUELO - .45, .9, .04, .06, negro)
  }
  marcoVolado(g, detalle, X(2.95), 10.9, 1.7, 1.35, VUELO, .66)
  marcoVolado(g, detalle, X(boxB), 7.15, 1.65, 1.6, VUELO)
  marcoVolado(g, detalle, X(boxC), 7.1, 1.7, 1.6, VUELO)
  marcoVolado(g, detalle, X(boxC + .4), 14.05, .85, .75, VUELO + .2, .3, .18)
}

function espejoPotosi(g, detalle) {
  torre(g, detalle, 1, { boxB: 7.1, tira: [10.3, 12.5], boxC: 15.5 })
  const { W } = g
  escaparate(g, detalle, 2.75, 2.7); escaparate(g, detalle, 6.1, 2.9); acceso(g, detalle, 9.7); escaparate(g, detalle, 13, 2.2)
  if (detalle) return
  g.panel(W / 2, PISO / 2, .012, W, PISO, crema)
  // Costado norte, sobre la cubierta del CPIC.
  const m = g.plano(W, 0, W, -FONDO)
  m.panel(FONDO / 2, 6, 0, FONDO, 12, blanco, 'cemento')
}

function espejoAyacucho(g, detalle) {
  torre(g, detalle, -1, { boxB: 7, tira: [10.6, 12.8], boxC: 16.1 })
  const { W, quad, panel, box } = g, x = (u) => W + ESQUINA - u
  escaparate(g, detalle, 10.2, 6.9); escaparate(g, detalle, 4.4, 4)
  // Reja plegable del acceso de servicio.
  if (!detalle) { panel(W / 2, PISO / 2, .012, W, PISO, crema); panel(1.15, 1.7, .03, 1.7, 3.2, 0x57534e, 'espejo'); box(1.15, 3.28, .08, 1.8, .18, .2, negro) } else g.grille(1.15, 1.65, .09, 1.7, 3.1, .3, HIERRO | negro)
  // Cuña clara del extremo, que se cierra contra el marco.
  const z = VUELO + .1, l = x(ESQUINA + W - .7), r = x(17.05)
  if (!detalle) {
    quad([l, 4.7, z], [r, 6.2, z], [r, 8.1, z], [l, 9.9, z], 0xe9d6c2)
    for (const [a, b] of [[4.7, 6.2], [9.9, 8.1]]) quad([l, a - .1, z + .012], [r, b - .1, z + .012], [r, b + .1, z + .012], [l, a + .1, z + .012], naranja)
  }
  // Medianera de ladrillo sobre el solar, con su cuadrícula de hormigón, y la
  // cubierta que baja hacia el fondo.
  const m = g.plano(0, -FONDO, 0, 0), techo = (s) => 11.9 + 3.3 * Math.min(1, s / (FONDO - 1.6))
  if (!detalle) {
    const c = FONDO - 1.6
    m.quad([0, 0, 0], [c, 0, 0], [c, techo(c), 0], [0, techo(0), 0], LADRILLO | 0xa9614b)
    m.quad([c, 0, 0], [FONDO, 0, 0], [FONDO, 14.6, 0], [c, techo(c), 0], LADRILLO | 0xa9614b)
    for (const s of [.2, 4.3, 8.4, 12.5, 15.4]) m.box(s, techo(s) / 2 - .1, .02, .3, techo(s) - .2, .08, hormigon)
    for (const y of [3, 5.7, 8.4, 11.1]) m.box(FONDO / 2, y, .025, FONDO, .34, .09, hormigon)
    m.quad([4, 13, .05], [c, techo(c) - .55, .05], [c, techo(c) - .25, .05], [4, techo(4) - .1, .05], hormigon)
    const y0 = 15.2
    quad([-.15, y0, -.5], [W + 2.4, y0, -.5], [W + 2.4, 11.95, -FONDO], [-.15, 11.95, -FONDO], 0x9d9a94)
    // Canto blanco del vuelo hacia el solar.
    const q = g.plano(0, 0, 0, VUELO)
    q.panel(VUELO / 2, 7.6, .02, VUELO, 8.4, blanco); q.panel(VUELO / 2 + .1, 13.5, .02, VUELO + .8, 3.5, durazno)
  } else m.box(FONDO - .12, 6.6, .1, .12, 13, .12, 0x7f8a94)
}

// Ingreso de la ochava, bajo el pico: luna negra entre pilastras acanaladas.
function ingresoCPIC(g, detalle) {
  const { W, box, panel, quad } = g, m = W / 2
  if (!detalle) {
    panel(m, 1.75, .02, W, 3.4, negro)
    panel(m, 1.6, .05, 1.9, 2.75, 0x6d675e, 'espejo')
    for (const s of lados) { box(m + s * 1.12, 1.7, .16, .3, 3.4, .32, negro); box(m + s * (W / 2 - .12), 1.7, .1, .24, 3.4, .26, naranja) }
    box(m, .08, .3, W - .5, .14, .6, PULIDO | 0xbab7af)
    quad([W, PISO, 0], [0, PISO, 0], [m, PISO, W * .55], [m, PISO, W * .55], blanco)
    quad([0, PISO, 0], [W, PISO, 0], [m, PISO, W * .55], [m, PISO, W * .55], blanco)
  } else {
    for (const s of lados) for (let i = -1; i < 2; i++) panel(m + s * 1.12 + i * .085, 1.7, .332, .025, 3.3, 0x4a4746)
    panel(m, 1.6, .062, .06, 2.7, negro); panel(m, 2.45, .064, 1.9, .06, negro)
    panel(m + .3, 2.72, .07, .5, .22, 0xe2e0da)
  }
}

// Los tres arcos del CPIC: medio octógono abocinado sobre el cristal, con las
// ventanas salientes entre uno y otro. El piso alto queda detrás, con sus lunas
// en octógono, y al norte un cuerpo cerrado sale hasta la línea de los arcos.
function arcosCPIC(g, detalle) {
  const { W, H, quad, panel, box, line, label } = g
  const n = 3, resto = 1, paso = (W - resto) / n, F = 1.3, V = .12, a = paso / 2 - 1.15, fin = W - resto
  const alto = [[a, 5.5], [a, 7.87], [a * .53, 9.67], [0, 9.67]], bajo = [[a * .82, 5.66], [a * .82, 7.53], [a * .45, 9], [0, 9]]
  const luna = [[-2.05, 8.6], [2.05, 8.6], [2.05, 9.9], [1.15, 11.1], [-1.15, 11.1], [-2.05, 9.9]], sube = .24, dentro = 0xe6cdb0
  // Pretil que asoma en dos tramos.
  const cuerpoAlto = n * paso - 1.75
  if (!detalle) {
    panel(W / 2, PISO / 2, .012, W, PISO, crema)
    for (let i = 0; i < n * 3; i++) panel((i + .5) * paso / 3, 6.2, V, paso / 3, 5.6, [azul, 0x6680ad, 0x758fba][i % 3], 'espejo')
    quad([0, PISO, 0], [fin, PISO, 0], [fin, PISO, V + .06], [0, PISO, V + .06], blanco)
    box(fin / 2, PISO + .04, V + .03, fin, .1, .08, 0x5f5a55)
    panel(cuerpoAlto / 2, (H + 7.9) / 2, V + .02, cuerpoAlto, H - 7.9, 0xe0c3a4)
    box(W * .3, H + .05, V, W * .6, .3, .4, durazno); box(W * .78, H - .05, V, W * .4, .3, .4, durazno)
    // Franja lisa junto al Polifuncional y cuerpo saliente de encima.
    box(W - resto / 2, (PISO + 7.9) / 2, F / 2, resto, 7.9 - PISO, F, 0xe2cfb2)
    box((cuerpoAlto + W) / 2, (H + 7.9) / 2, (F + .3) / 2, W - cuerpoAlto, H - 7.9, F + .3, 0xd39a7d)
  }
  for (let i = 0; i < n; i++) {
    const c = (i + .5) * paso
    acceso(g, detalle, c, i !== 1)
    if (detalle) continue
    for (const s of lados) {
      // El primer arco muere contra el costado de la torre, sin ventana.
      const muere = !i && s < 0
      const p = ([x, y], d) => [c + s * x, y, d], q = (A, B, C, D, col) => (s > 0 ? quad(A, B, C, D, col) : quad(B, A, D, C, col))
      const fuera = ([x, y], j) => [x + (j === 1 ? sube * .5 : j === 2 ? sube * .35 : 0), y + (j === 1 ? sube * .4 : sube)]
      for (let j = muere ? 1 : 0; j < 3; j++) q(p(bajo[j], V), p(alto[j], F), p(alto[j + 1], F), p(bajo[j + 1], V), j === 2 ? 0xd9bf9f : dentro)
      if (muere) {
        q(p([a * .82, 7.53], V), p([paso / 2, 7.1], V), p([paso / 2, 7.4], F), p([a, 7.87], F), 0xe3cbb0)
      } else {
        q(p([a * .82, 5], V), p([paso / 2, 5], V), p([paso / 2, 5.5], F), p([a, 5.5], F), 0xe3cbb0)
        q(p([a * .82, 5], V), p([a, 5.5], F), p([a, 5.5], F), p([a * .82, 5.66], V), dentro)
      }
      // Canto naranja y lomo del arco, de vuelta hasta el muro de atrás.
      for (const j of [1, 2]) {
        const A = fuera(alto[j], j), B = fuera(alto[j + 1], j + 1)
        q(p(alto[j], F), p(A, F), p(B, F), p(alto[j + 1], F), naranja)
        q(p(A, F), p(A, V), p(B, V), p(B, F), durazno)
      }
      // Paño bajo entre dos arcos, encima de la ventana.
      const x8 = a + sube * .5 - .4
      q(p([a, 7.87], F - .02), p([paso / 2, 7.87], F - .02), p([paso / 2, 8.5], F - .02), p([x8, 8.5], F - .02), 0xb98070)
      q(p([x8, 8.5], F - .02), p([paso / 2, 8.5], F - .02), p([paso / 2, 8.5], V), p([x8, 8.5], V), durazno)
    }
  }
  // Ventanas salientes y lunas de arriba, a eje con cada machón.
  for (let i = 0; i <= n; i++) {
    const x = i * paso, c = x, z = i === n ? F + .32 : V + .04, w = luna.map(([u, y]) => [x + (i ? u : Math.max(0, u)), y])
    if (!detalle) {
      if (i) {
        panel(c, 6.68, F + .06, 2, 2.05, noche, 'espejo')
        g.frame(c, 6.68, F + .14, 2, 2.05, naranja, .16, .4)
      }
      quad([...w[0], z], [...w[1], z], [...w[2], z], [...w[5], z], VIDRIO | 0x3c5073)
      quad([...w[5], z], [...w[2], z], [...w[3], z], [...w[4], z], VIDRIO | 0x465c80)
    } else if (i) {
      for (let k = 0; k < 6; k++) line(...w[k], ...w[(k + 1) % 6], z + .016, .1, naranja)
      panel(x, 9.8, z + .012, .05, 2.4, 0x263650); panel(x, 9.9, z + .012, i ? 4 : 2, .05, 0x263650); panel(x, 6.68, F + .075, .05, 2.05, 0x263650)
    }
    if (i && i < n) escaparate(g, detalle, c, 2.2)
  }
  escaparate(g, detalle, fin - 1, 1.5)
  if (detalle) {
    for (let x = .6; x < fin; x += .9) panel(x, 6.2, V + .024, .03, 5.4, junta)
    panel(fin / 2, 5.7, V + .028, fin, .03, junta)
    box(W - .08, 5.6, F + .06, .12, 11, .12, 0xb0735a)
    const c = 1.5 * paso
    for (const [t, y, b, h] of [['C P I C', 6.85, 3.7, .72], ['F C E F A', 6.12, 3.3, .4]]) {
      label(t, c + .04, y - .03, V + .06, b, h, 0x5d5233); label(t, c, y, V + .1, b, h, MOLDURA | oro)
    }
  }
}

export const economiaPotosi = { espejoPotosi, espejoAyacucho, ingresoCPIC, arcosCPIC }
