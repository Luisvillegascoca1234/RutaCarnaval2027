// Plazas del Barrio Jardín y de la Av. Héroes del Chaco, tal como se ven en las
// panorámicas de 2015: la cancha techada, la de básquet, la plazuela de la fuente,
// el parque longitudinal, el triángulo de juegos y la pasarela sobre la vía.
const { sin, cos, PI, hypot, atan2 } = Math
const lados = [-1, 1]
const rojo = 0xb5403a, azul = 0x2b5f9f, naranja = 0xd2603a, ladrillo = 0xb8625a, claro = 0xe6dccb, hierro = 0x3f4447, pasto = 0x7f8c4e

// Punto del mundo a coordenadas de un conjunto sin giro nacido en (X, Z).
const local = (X, Z) => (x, z) => [x - X, z - Z]

function lampara({ tubo, globo }, s, d, color = 0x33393b) {
  tubo(s, .3, d, .11, .5, color); tubo(s, 2, d, .05, 3.6, color); globo(s, 3.98, d, .24, 0xeeece2, .2)
}
function banca({ caja }, s, d, giro) {
  const c = cos(giro), n = sin(giro)
  for (const [q, y, h] of [[0, .46, .06], [-.22, .72, .3]]) caja(s - q * n, y, d + q * c, 1.7, h, y > .6 ? .06 : .42, 0x8a5a3a, -giro)
  for (const k of lados) caja(s + k * .7 * c, .24, d + k * .7 * n, .08, .42, .4, hierro, -giro)
}
// Bordillo rojo y blanco a tramos alternos sobre una poligonal.
function cordon({ caja }, pts, h, paso = 1.6, grosor = .22, base = .13) {
  let k = 0
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b), n = Math.max(1, Math.round(L / paso)), giro = atan2(-(e - b), c - a)
    for (let j = 0; j < n; j++) caja(a + (c - a) * (j + .5) / n, base + h / 2, b + (e - b) * (j + .5) / n, L / n, h, grosor, k++ % 2 ? claro : ladrillo, giro)
  }
}
const arco = (x, z, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => [x + r * cos(a + (b - a) * i / n), z + r * sin(a + (b - a) * i / n)])
const abanico = (g, pts, y, color) => { for (let i = 1; i + 1 < pts.length; i++) g.paño([pts[0][0], y, pts[0][1]], [pts[i + 1][0], y, pts[i + 1][1]], [pts[i][0], y, pts[i][1]], [pts[0][0], y, pts[0][1]], color) }
const cerco = (bloqueo, pts, r = .6) => {
  for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, e] = pts[i + 1], n = Math.max(1, Math.ceil(hypot(c - a, e - b) / (r * 1.7))); for (let j = 0; j <= n; j++) bloqueo(a + (c - a) * j / n, b + (e - b) * j / n, r) }
}

function canchaTechada(conjunto) {
  const L = 17, W = 11.2, w = 9.7
  conjunto(-13.15, -304.8, -1.334, (bloqueo) => {
    cerco(bloqueo, [[-L, -W], [L, -W], [L, W], [-L, W], [-L, -W]])
    return (g) => {
      const { caja, tubo, viga, paño } = g
      // Losa pintada, zócalo naranja y malla sobre postes azules.
      caja(0, .16, 0, 2 * L, .08, 2 * W, 0x6d6a78)
      for (const [r, c] of [[5.2, 0xd8c46a], [3.4, 0xb8574c]]) for (const k of lados) abanico(g, arco(k * (L - 1), 0, r, k > 0 ? PI / 2 : -PI / 2, k > 0 ? PI * 1.5 : PI / 2, 9), r > 4 ? .21 : .22, c)
      abanico(g, arco(0, 0, 2.6, 0, 2 * PI, 14), .21, 0xd8c46a)
      for (const k of lados) {
        caja(0, .5, k * W, 2 * L, .75, .25, naranja); caja(0, .9, k * W, 2 * L, .07, .3, 0xd8b860)
        caja(k * L, .5, 0, .25, .75, 2 * W, naranja)
        for (const y of [1.5, 2.1]) { viga([-L, y, k * W], [L, y, k * W], .025, 0x8b9296); viga([k * L, y, -W], [k * L, y, W], .025, 0x8b9296) }
        for (const s of [-L, L]) tubo(s, 2.9, k * W, .09, 5.4, azul)
        for (let j = 1; j < 6; j++) tubo(-L + j * 2 * L / 6, 1.55, k * W, .05, 2.6, azul)
        // Cubierta: faldón oeste gris y este blanco, con lucernas.
        paño([-L - .5, 5.55, k * (W + .4)], [L + .5, 5.55, k * (W + .4)], [L + .5, 8.1, 0], [-L - .5, 8.1, 0], k < 0 ? 0xb9bcc6 : 0xdcdcda)
        caja(0, 5.5, k * (W + .4), 2 * L + 1, .22, .1, azul)
        for (let j = 0; j < 6; j++) { const s = -L + (j + .5) * 2 * L / 6 + .9; paño([s, 6.02, k * 9.6], [s + .9, 6.02, k * 9.6], [s + .9, 7.96, k * .9], [s, 7.96, k * .9], 0xf4f4ee) }
      }
      // Siete pórticos de celosía roja.
      const alto = (d) => 8 - .228 * Math.abs(d), bajo = (d) => 7.25 - .26 * Math.abs(d) - .0065 * d * d
      for (let j = 0; j <= 6; j++) {
        const s = -L + .4 + j * (2 * L - .8) / 6, D = [0, 2.4, 4.9, 7.3, w]
        for (const k of lados) {
          viga([s, .9, k * w], [s, 5.7, k * w], .16, rojo); caja(s, .55, k * w, .5, .8, .5, naranja)
          viga([s, 3.2, k * w], [s, bajo(7.3), k * 7.3], .1, rojo)
          viga([s, alto(0), 0], [s, alto(W), k * W], .1, rojo)
          for (let i = 0; i < 4; i++) { viga([s, bajo(D[i]), k * D[i]], [s, bajo(D[i + 1]), k * D[i + 1]], .09, rojo); viga([s, alto(D[i]), k * D[i]], [s, bajo(D[i + 1]), k * D[i + 1]], .06, rojo) }
        }
      }
      for (const k of lados) for (const d of [3.5, 7]) viga([-L, alto(d) - .04, k * d], [L, alto(d) - .04, k * d], .07, 0x8d3a34)
    }
  })
  // Arenero con columpios y la jardinera redonda, al este de la cancha.
  conjunto(8, -312, 0, (bloqueo, plantar) => {
    const p = local(8, -312), hilera = [[21.5, -334], [19.8, -327.6], [18.2, -321.4], [16.6, -315.2], [15, -309], [13.4, -303], [11.8, -297]]
    for (const [i, [x, z]] of hilera.entries()) plantar(...p(x, z), 5.6 + i % 3 * .7, 'bare')
    for (const [x, z, h] of [[-12, -334, 6.8], [-27.4, -300.4, 9.4], [-30.6, -289.5, 8]]) plantar(...p(x, z), h, x < -20 ? 'pine' : 'bare')
    bloqueo(...p(7, -322), 3.2)
    for (const a of [-2, 0, 2]) bloqueo(...p(8 + a * .24, -304 - a * .97), .4)
    return (g) => {
      const { caja, tubo, viga } = g, [a, b] = p(7, -322), [s, d] = p(8, -304)
      const aro = arco(a, b, 3, 0, 2 * PI, 16)
      cordon(g, aro, .6, 3, .24); abanico(g, aro, .66, pasto)
      for (let i = 0; i < 16; i++) viga([aro[i][0], .75, aro[i][1]], [aro[i + 1][0], 1.25, aro[i + 1][1]], .025, 0xe6e4dc)
      for (const k of [-3, 0, 3]) for (const j of lados) viga([s + k * .24 + j * .9, .13, d - k * .97 + j * .22], [s + k * .24, 2.4, d - k * .97], .07, 0x5d6a72)
      viga([s - .72, 2.4, d + 2.9], [s + .72, 2.4, d - 2.9], .08, 0x5d6a72)
      for (const k of [-2, -1, 1, 2]) { caja(s + k * .24, .55, d - k * .97, .5, .05, .22, 0x2f3234, 1.3); tubo(s + k * .24, 1.48, d - k * .97, .015, 1.8, 0x8b9296) }
      banca(g, ...p(13, -315), 1.8); banca(g, ...p(9.4, -298), 1.8)
    }
  })
}

function canchaBasquet(conjunto) {
  // Losa cercada de Velasco Galvarro: murete, malla y tableros.
  const X = -80, Z = -307.5, p = local(X, Z), E = [[-97.4, -302.6], [-93.6, -316.6], [-66.4, -310.4], [-69.6, -297.2], [-90, -300], [-97.4, -302.6]].map((q) => p(...q))
  conjunto(X, Z, 0, (bloqueo) => {
    cerco(bloqueo, E)
    return (g) => {
      const { caja, tubo, viga } = g
      abanico(g, E.slice(0, 5), .17, 0xd3cfc4)
      abanico(g, arco(0, .5, 2, 0, 2 * PI, 12), .19, 0xc9897c)
      for (let i = 0; i + 1 < E.length; i++) {
        const [a, b] = E[i], [c, e] = E[i + 1], L = hypot(c - a, e - b), n = Math.max(1, Math.round(L / 3)), giro = atan2(-(e - b), c - a)
        caja((a + c) / 2, .38, (b + e) / 2, L, .5, .2, i === 1 ? 0xdfe2d8 : 0xb3aa9b, giro)
        if (i === 1) for (let j = 0; j < 5; j++) caja(a + (c - a) * (j * 2 + 1) / 10, .39, b + (e - b) * (j * 2 + 1) / 10, L / 10, .53, .23, 0x3f7a52, giro)
        for (let j = 0; j < n; j++) tubo(a + (c - a) * j / n, 1.5, b + (e - b) * j / n, .045, 2.6, 0x9d9a90)
        for (const y of [1.1, 1.9, 2.7]) viga([a, y, b], [c, y, e], .018, 0x9ba09c)
      }
      for (const [x, z, k] of [[-93, -306.6, 1], [-69, -303.4, -1]]) { const [s, d] = p(x, z); tubo(s, 1.6, d, .08, 3, 0x3f7a52); viga([s, 2.9, d], [s + k * 1.1, 3.2, d], .07, 0x3f7a52); caja(s + k * 1.1, 3.4, d, .06, 1, 1.7, 0xe9e7e0) }
    }
  })
}

function plazuela(conjunto) {
  // Fuente bajo un pabellón cuadrado, con dos aves blancas en la cubierta.
  const X = 51.5, Z = -351
  conjunto(X, Z, -.26, (bloqueo, plantar) => {
    for (const r of [2.5, 4.4]) for (let i = 0; i < 12; i++) bloqueo(r * cos(i * PI / 6), r * sin(i * PI / 6), 1.2)
    for (const [a, b] of [[.35, 1.25], [1.9, 2.8], [3.5, 4.4], [5.05, 5.95]]) for (const [s, d] of arco(0, 0, 7.7, a, b, 5)) bloqueo(s, d, 1.05)
    for (const [s, d, h, f] of [[-15.5, 7.6, 6.8, 'bare'], [-9, 8.6, 4, 'pruned'], [10, 9.2, 4.1, 'pruned'], [15, 5, 3.8, 'pruned'], [-17, -8, 6.4, 'bare'], [3, 10, 5.6, 'thin'], [16.6, -11, 6.6, 'bare'], [-13, -14, 6.2, 'bare']]) plantar(s, d, h, f)
    return (g) => {
      const { caja, tubo, globo, viga } = g
      const pila = arco(0, 0, 4.9, 0, 2 * PI, 20)
      cordon(g, pila, .42, 3, .26); abanico(g, pila, .42, 0x4f9f93)
      for (const s of lados) for (const d of lados) caja(s * 2.5, 1.75, d * 2.5, .8, 3.2, .8, 0x57554d)
      caja(0, 3.55, 0, 6.6, .5, 6.6, 0xd6cfbf); caja(0, 3.3, 0, 6.9, .14, 6.9, 0x9d978a); caja(0, 3.84, 0, 5.6, .1, 5.6, 0xb9b2a4)
      caja(0, .6, 0, 1.3, .7, 1.3, 0x8b8579); globo(0, 1.2, 0, .5, 0xe6e4dc, .7)
      for (const k of lados) {
        globo(k * .9, 4.35, 0, .46, 0xf0eee8, .32)
        viga([k * 1.2, 4.45, 0], [k * 1.75, 5.1, .1], .13, 0xf0eee8); viga([k * 1.75, 5.1, .1], [k * 1.45, 5.45, .1], .11, 0xf0eee8); viga([k * .6, 4.5, 0], [k * .1, 5.2, -.2], .14, 0xf0eee8)
      }
      // Parterres curvos con su verja baja.
      for (const [a, b] of [[.3, 1.3], [1.85, 2.85], [3.45, 4.45], [5, 6]]) {
        const f = arco(0, 0, 8.9, a, b, 6), c = arco(0, 0, 6.6, b, a, 6), borde = [...f, ...c, f[0]]
        cordon(g, borde, .4, 1.5, .24)
        for (let i = 0; i < 6; i++) g.paño([f[i][0], .5, f[i][1]], [f[i + 1][0], .5, f[i + 1][1]], [c[5 - i][0], .5, c[5 - i][1]], [c[6 - i][0], .5, c[6 - i][1]], pasto)
        for (let i = 0; i < 6; i++) viga([f[i][0], .92, f[i][1]], [f[i + 1][0], .92, f[i + 1][1]], .03, 0x6d5a3a)
      }
      for (const t of [[[-18, 4], [-11.6, 9.6], [-18, 10.4]], [[12, -10], [17.6, -7.4], [15.4, -14.6]], [[-14, -9.6], [-6.8, -15.6], [-15.6, -16]]]) { cordon(g, [...t, t[0]], .4, 1.6, .24); abanico(g, t, .5, pasto) }
      for (const [s, d] of [[-11, 3.4], [11, 3.4], [0, -11.4], [4.2, 11.6], [-7.6, 11.4]]) lampara(g, s, d)
      for (const a of [.2, 1.57, 3.2, 4.72]) banca(g, 10.4 * cos(a), 10.4 * sin(a), a - PI / 2)
      caja(9.6, .9, 9, .6, 1.5, .6, 0x33322f); globo(9.6, 1.95, 9, .26, 0x2b2a28, .34)
    }
  })
}

function parqueLongitudinal(conjunto) {
  // Eje norte-sur entre las manzanas 557 y 561; s crece hacia el norte.
  conjunto(-19.5, -416, -1.262, (bloqueo, plantar) => {
    for (const s of [-19, -12.5, -6, .5, 7, 13.5, 20]) for (const k of lados) if (k > 0 || s !== .5) plantar(s, k * 7.4, 5.4 + (s * s % 3) * .7, 'bare')
    for (const k of lados) cerco(bloqueo, [[-15, k * 4.7], [15, k * 4.7]], .8)
    cerco(bloqueo, [[-20, -3.6], [-20, -2.4]], .7)
    return (g) => {
      const { caja } = g
      for (const k of lados) {
        const o = [[-16, k * 5.7], [16, k * 5.7], [16, k * 3.9], [10, k * 3.4], [2, k * 4], [-6, k * 3.4], [-16, k * 3.9], [-16, k * 5.7]]
        cordon(g, o, .55, 2, .26)
        abanico(g, o.slice(0, 7), .6, 0x7d7a4c)
        for (let s = -14.5; s < 15; s += 3.2) g.globo(s, .85, k * 4.7, .42, [0x5d7a45, 0x748a4c, 0x55703f][Math.round(s + 20) % 3], .4)
        for (let s = -16; s < 15.5; s += 2) g.viga([s, .95, k * 5.7], [s + 2, .95, k * 5.7], .03, 0xd6cfc0)
      }
      // Gradas del extremo sur.
      for (let j = 0; j < 4; j++) caja(-17 - j * .42, .52 - j * .11, 0, .42, .16, 6.6 - j * .2, j % 2 ? 0xcfc4b8 : ladrillo)
      caja(0, .16, 0, 33, .07, 7.4, 0xd0cabd)
      for (const s of [-15, -5, 5, 15]) lampara(g, s, s % 10 ? 3 : -3, 0xb5605a)
      for (const [s, d] of [[-10, 2.6], [0, -2.6], [10, 2.6], [20, 5]]) banca(g, s, d, d > 0 ? PI : 0)
    }
  })
  // Rotonda con árboles al norte del parque y parterres de la mediana sur.
  conjunto(-16.2, -447, 0, (bloqueo, plantar) => {
    for (let i = 0; i < 8; i++) bloqueo(3.9 * cos(i * PI / 4), 3.9 * sin(i * PI / 4), 1.7)
    plantar(-1.6, .8, 7.4, 'bare'); plantar(1.8, -1.6, 6.6, 'bare'); plantar(.8, 2.4, 6, 'pruned')
    return (g) => { const r = arco(0, 0, 5.2, 0, 2 * PI, 18); cordon(g, r, .35, 1.8, .24); abanico(g, r, .42, 0x8d8a5a) }
  })
  conjunto(-3.4, -357.2, .279, (bloqueo, plantar) => {
    for (const s of [-19, -12, -3, 4, 12, 19]) plantar(s, 0, 5.6 + (s * s % 4) * .5, 'bare')
    return (g) => { for (const [a, b] of [[-23.5, -9], [-6, 7.5], [10, 23.5]]) { const o = [[a, 0], [a + 1.4, -2.4], [b - 1.4, -2.4], [b, 0], [b - 1.4, 2.4], [a + 1.4, 2.4], [a, 0]]; cordon(g, o, .3, 1.7, .22, .13); abanico(g, o.slice(0, 6), .36, 0x74893f) } }
  })
}

function trianguloDeJuegos(conjunto) {
  const X = 143, Z = -270, p = local(X, Z), borde = [[137.4, -289.6], [152.6, -254.6], [134.6, -254.6], [137.4, -289.6]].map((q) => p(...q))
  conjunto(X, Z, 0, (bloqueo, plantar) => {
    cerco(bloqueo, borde.slice(0, 3), .45); cerco(bloqueo, borde.slice(2), .45)
    for (const [x, z] of [[136.4, -262], [136.8, -271]]) plantar(...p(x, z), 5.4, 'bare')
    return (g) => {
      const { caja, tubo, viga } = g
      cordon(g, borde, .5, 1.5, .3)
      // Pila seca de piedra en el vértice, columpios, torres techadas y tobogán.
      const [a, b] = p(139, -283.4)
      cordon(g, arco(a, b, 1.8, 0, 2 * PI, 12), .75, 1, .3); caja(a, .8, b, 1.6, .9, 1.4, 0x8d867a, .5); caja(a, 1.4, b, .8, .6, .8, 0xa39c8e, .9)
      const colores = [0xb8453c, 0x4a8f9f, 0xd2a43a, 0x4f8f5a]
      for (const [k, [x, z]] of [[139.4, -262.6], [141.2, -266.4]].entries()) {
        const [s, d] = p(x, z)
        for (const i of lados) for (const j of lados) viga([s + i * .75, .13, d + j * .75], [s + i * .75, 2.9, d + j * .75], .08, colores[k])
        caja(s, 1.35, d, 1.6, .08, 1.6, 0xb5a58c)
        for (const i of lados) { g.paño([s + i * 1, 2.85, d - 1], [s + i * 1, 2.85, d + 1], [s, 3.6, d], [s, 3.6, d], colores[(k + 1) % 4]); g.paño([s - 1, 2.85, d + i], [s + 1, 2.85, d + i], [s, 3.6, d], [s, 3.6, d], 0xd2a43a) }
      }
      const [s, d] = p(145, -263)
      viga([s - 1.4, 2.3, d - .3], [s + 2.4, .35, d + .4], .5, 0xd2a43a); viga([s - 1.4, 2.42, d - .6], [s + 2.4, .47, d + .1], .1, 0xb8453c); viga([s - 1.4, 2.42, d], [s + 2.4, .47, d + .7], .1, 0xb8453c)
      for (const j of [-.55, 0]) viga([s - 2.2, .13, d + j - .1], [s - 1.4, 2.4, d + j - .05], .07, 0x4a8f9f)
      for (let j = 0; j < 5; j++) viga([s - 2.1 + j * .16, .45 + j * .42, d - .65], [s - 2.1 + j * .16, .45 + j * .42, d - .1], .05, 0x4a8f9f)
      const [u, v] = p(142, -275)
      for (const k of lados) for (const j of lados) viga([u + k * 1.8, .13, v + j * .8], [u + k * 1.8, 2.3, v], .07, colores[1])
      viga([u - 1.8, 2.3, v], [u + 1.8, 2.3, v], .08, colores[1])
      for (const k of [-.9, .9]) { tubo(u + k, 1.45, v, .015, 1.7, hierro); caja(u + k, .58, v, .46, .05, .22, 0x2f3234) }
      lampara(g, ...p(139.6, -274), 0xd2a43a)
    }
  })
  // Terreno de la futura plaza: tierra y arbolitos con tutores de madera.
  conjunto(106, -330, 0, (bloqueo, plantar) => {
    const p = local(106, -330), A = [[98, -352], [101, -345], [95, -340], [104, -337], [111, -343], [92, -331], [99, -329], [108, -329], [116, -334], [96, -320], [105, -319], [114, -321], [122, -325], [121, -315]]
    for (const [i, [x, z]] of A.entries()) plantar(...p(x, z), 2.6 + i % 3 * .5, 'thin')
    return (g) => {
      for (const [x, z] of A) { const [s, d] = p(x, z); for (const [i, j] of [[-.4, -.4], [.4, -.4], [.4, .4], [-.4, .4]]) g.tubo(s + i, .8, d + j, .035, 1.35, 0x9d8a68); for (const y of [.7, 1.3]) for (const k of lados) { g.caja(s, y, d + k * .4, .86, .05, .03, 0x9d8a68); g.caja(s + k * .4, y, d, .03, .05, .86, 0x9d8a68) } }
      for (const [x, z, r] of [[118, -311, 1.3], [112, -313, 1], [120, -313.6, .9], [90, -323, .8]]) { const [s, d] = p(x, z); g.globo(s, .1, d, r, 0x9d8d76, r * .45); g.caja(s + r, .3, d + .3, .7, .4, .5, 0xb58a72, r) }
    }
  })
}

function pasarela(conjunto) {
  // Paso elevado de hormigón con barandas y discos rojos, de la acera de la
  // plazuela a la de las Aldeas SOS, por encima de la vía del tren.
  const [X, Z] = [82.2, -368.2], [u, v] = [18.4, 1.5], L = hypot(u, v), H = 5.7
  conjunto(X, Z, atan2(v, u), (bloqueo) => {
    for (const s of [0, L]) { bloqueo(s, 0, .85); cerco(bloqueo, [[s - 1.6, 2], [s - 1.6, 9]], .75) }
    return ({ caja, viga, tubo, paño }) => {
      const disco = (s, y, d, eje) => { for (let i = 0; i < 6; i++) caja(s, y, d, eje ? .07 : .22 + .5 * sin((i + .5) * PI / 6), .15, eje ? .22 + .5 * sin((i + .5) * PI / 6) : .07, 0xb8262c), y += .15 }
      const baranda = (a, b) => { for (const h of [.3, .6, .9, 1.15]) viga([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], h > 1 ? .06 : .035, 0xa8323a) }
      caja(L / 2, H - .25, 0, L + 1.8, .5, 1.7, 0xd9d0bd); caja(L / 2, H - .62, 0, L, .3, .8, 0xcac1ae)
      for (const k of lados) {
        baranda([-.9, H, k * .8], [L + .9, H, k * .8])
        for (let j = 0; j <= 8; j++) disco(j * L / 8, H + .15, k * .84, false)
      }
      for (const s of [0, L]) {
        caja(s, (H - .5) / 2, 0, 1.5, H - .5, .7, 0x9d9a92); caja(s, H * .8, 0, 1.52, 1.4, .72, 0xc9c1b0)
        // Tramo alto hacia el norte, descanso y tramo bajo hacia el sur.
        const y1 = 3, n0 = -.8, n1 = -5.6, x1 = s - 1.6, fin = 4.6
        for (const [xa, ya, da, xb, yb, db] of [[s, H, n0, s, y1, n1], [x1, y1, n1, x1, .15, fin]]) {
          viga([xa, ya - .3, da], [xb, yb - .3, db], .34, 0xd9d0bd)
          const m = Math.round((ya - yb) / .19)
          for (let j = 0; j < m; j++) caja(xa, ya - (j + .5) * (ya - yb) / m, da + (j + .5) * (db - da) / m, 1.35, .19, Math.abs(db - da) / m + .05, 0xc9c1b0)
          for (const k of lados) baranda([xa + k * .66, ya, da], [xb + k * .66, yb, db])
        }
        caja(s - .8, y1 - .1, n1 - .7, 3, .22, 1.4, 0xd9d0bd)
        for (const x of [s + .68, x1 - .68]) disco(x, y1 + .1, n1 - .9, true)
        baranda([s + .68, y1, n1 - 1.36], [x1 - .68, y1, n1 - 1.36])
        caja(x1, 1.3, -2.6, .35, 2.4, .35, 0xcac1ae)
      }
    }
  })
}

export function plazasNoreste(conjunto) {
  for (const f of [canchaTechada, canchaBasquet, plazuela, parqueLongitudinal, trianguloDeJuegos, pasarela]) f(conjunto)
}
