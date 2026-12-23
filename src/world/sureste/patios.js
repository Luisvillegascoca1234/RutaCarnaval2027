// Patios de manzana y plazuela que el mapa marca como área verde: canchas de
// colegio, playas de maniobra, un solar edificado, el patio de la nave deportiva
// y la plazuela de Herrera. Contornos, colores y cubiertas del satélite de 2026;
// alturas estimadas por las sombras. La plazuela, además, de la foto de 2015.
import { random } from '../path'
import { tinte } from '../piezasBolivarEste'

const { cos, sin, hypot, atan2, max, round, PI } = Math
const hormigon = 0xb9b2a2, metal = 0x5f666a

// Todo se anota en coordenadas del mapa (x al este, z al sur) y se pasa al
// marco del conjunto, que nace en la celda de su origen.
function marco(x0, z0, giro) {
  const c = cos(giro), s = sin(giro), L = (x, z) => [(x - x0) * c + (z - z0) * s, (z - z0) * c - (x - x0) * s]
  return { L, dibujo: ({ caja, tubo, globo, paño, viga, verde }) => {
    const p = ([x, z, y]) => { const [a, d] = L(x, z); return [a, y, d] }
    // Cuadrilátero que siempre mira al cielo, con una cota por vértice o común.
    const alza = (q, col, y) => {
      const v = q.map((k) => p([k[0], k[1], k[2] ?? y])), area = v.reduce((t, a, i) => { const b = v[(i + 1) % 4]; return t + a[0] * b[2] - b[0] * a[2] }, 0)
      if (area > 0) v.reverse()
      paño(...v, col)
    }
    const cara = (a, b, d, e, col) => { const v = [a, b, d, e].map(p); paño(...v, col); paño(...v.reverse(), col) }
    const bloque = (x, z, y, l, h, f, col, rumbo = giro) => { const [a, d] = L(x, z); caja(a, y, d, l, h, f, col, giro - rumbo) }
    return {
      alza, cara, bloque,
      poste: (x, z, y, r, h, col) => { const [a, d] = L(x, z); tubo(a, y, d, r, h, col) },
      planta: (que, x, z, y, ...op) => { const [a, d] = L(x, z); verde[que](a, y, d, ...op) },
      lecho: (q, y, op) => verde.parche(q.map(([x, z]) => p([x, z, y])), op),
      bola: (x, z, y, r, col, ry = r) => { const [a, d] = L(x, z); globo(a, y, d, r, col, ry) },
      barra: (a, b, g, col) => viga(p(a), p(b), g, col),
      muro: (x, z, u, v, y0, y1, col, g = .16) => bloque((x + u) / 2, (z + v) / 2, (y0 + y1) / 2, hypot(u - x, v - z), y1 - y0, g, col, atan2(v - z, u - x)),
      // Sector de círculo pintado en el suelo, entre dos rumbos del plano.
      sector: (x, z, r, a0, a1, y, col) => { const n = max(3, round((a1 - a0) / .3)); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; alza([[x, z], [x + r * cos(a), z + r * sin(a)], [x + r * cos((a + b) / 2), z + r * sin((a + b) / 2)], [x + r * cos(b), z + r * sin(b)]], col, y) } },
    }
  } }
}
const entre = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

// Nave a dos aguas por sus esquinas de alero y los extremos de la cumbrera.
function nave({ alza, cara, muro }, [a0, a1, b0, b1, c0, c1], alero, cumbre, techos, pared, tramos = 6) {
  for (let i = 0; i < tramos; i++) {
    const t = i / tramos, u = (i + 1) / tramos, k = [1, .95, 1.04, .98][i % 4]
    alza([[...entre(a0, a1, t), alero], [...entre(a0, a1, u), alero], [...entre(b0, b1, u), cumbre], [...entre(b0, b1, t), cumbre]], tinte(techos[0], k))
    alza([[...entre(c0, c1, t), alero], [...entre(c0, c1, u), alero], [...entre(b0, b1, u), cumbre], [...entre(b0, b1, t), cumbre]], tinte(techos[1], k))
  }
  muro(...a0, ...a1, 0, alero - .05, pared); muro(...c0, ...c1, 0, alero - .05, pared)
  for (const [a, b, c] of [[a0, b0, c0], [a1, b1, c1]]) { cara([...a, 0], [...b, 0], [...b, cumbre - .05], [...a, alero - .05], pared); cara([...b, 0], [...c, 0], [...c, alero - .05], [...b, cumbre - .05], pared) }
}
// Cobertizo de un agua: cuatro esquinas con su cota.
function cobertizo({ alza, muro }, q, col, pared) {
  alza(q, col)
  q.forEach((a, i) => { const b = q[(i + 1) % 4]; muro(a[0], a[1], b[0], b[1], 0, Math.min(a[2], b[2]) - .06, pared) })
}
// Tablero de baloncesto con arco de fútbol de salón al pie.
function arco({ poste, bloque, barra }, x, z, rumbo, col = metal) {
  const u = cos(rumbo), v = sin(rumbo)
  for (const q of [-1.5, 1.5]) poste(x - v * q, z + u * q, 1.05, .05, 2.1, 0xd9d9d2)
  barra([x - v * -1.5, z + u * -1.5, 2.08], [x - v * 1.5, z + u * 1.5, 2.08], .09, 0xd9d9d2)
  poste(x - u * .9, z - v * .9, 1.75, .08, 3.5, col); barra([x - u * .9, z - v * .9, 3.3], [x + u * .5, z + v * .5, 3.4], .1, col)
  bloque(x + u * .55, z + v * .55, 3.35, .06, 1.05, 1.7, 0xe6e4dc, rumbo); bloque(x + u * .85, z + v * .85, 3, .45, .04, .45, 0xb8502f, rumbo)
}
// Reflector alto de cancha.
function reflector({ poste, bloque }, x, z, rumbo, h = 8.5) { poste(x, z, h / 2, .09, h, metal); bloque(x + cos(rumbo) * .3, z + sin(rumbo) * .3, h, .35, .4, 1.3, 0xd6d4cb, rumbo) }

// Cancha del colegio de San Felipe con su gradería rosada.
function colegioSanFelipe(conjunto) {
  const O = [-405, 1892, .27], m = marco(...O), eje = O[2] + PI / 2
  conjunto(...O, (bloqueo) => {
    for (let s = 0; s <= 16; s += 1.6) bloqueo(...m.L(-408.3 - s * .267, 1890 + s * .963), .9)
    for (let s = 0; s <= 20; s += .8) bloqueo(...m.L(-391.5 - s * .28, 1896 + s * .96), .45)
    return (t) => {
      const g = m.dibujo(t), { alza, bloque, sector, poste, barra, muro } = g
      // Muro de la calle: zócalo de piedra, paño azul y remate amarillo.
      muro(-391.5, 1896, -397.1, 1915.2, 0, .8, 0x7d6c54, .5); muro(-391.5, 1896, -396.5, 1913.2, .8, 2.45, 0x2f6a94, .26); muro(-396.5, 1913.2, -397.1, 1915.2, .8, 2.2, 0xc9a04a, .26)
      alza([[-406.6, 1889.5], [-393.8, 1893], [-398.6, 1911.2], [-411.4, 1907.6]], 0xaaa8ac, .135)
      alza([[-405, 1891.6], [-395.8, 1894.1], [-399.4, 1907.8], [-408.6, 1905.3]], 0x7c7f9e, .145)
      for (const [a, b] of [[[-405, 1891.6], [-408.6, 1905.3]], [[-395.8, 1894.1], [-399.4, 1907.8]], [[-405, 1891.6], [-395.8, 1894.1]], [[-408.6, 1905.3], [-399.4, 1907.8]]]) barra([...a, .15], [...b, .15], .09, 0xd8d6d0)
      sector(-402.2, 1899.7, 3, 0, PI * 2, .155, 0xc9905f)
      for (let k = 0; k < 3; k++) bloque(-410.4 - k * .55, 1897.8 - k * .15, .24 + k * .2, 16.4, .4 + k * .4, .58, [0xc98f7f, 0xd29a8a, 0xbf8575][k], eje)
      arco(g, -400.6, 1892.6, eje); arco(g, -404, 1906.8, eje + PI)
      reflector(g, -394.6, 1890, PI * .8); reflector(g, -411.2, 1888.5, .3)
      // Columpios de armazón azul al fondo del patio.
      for (const q of [0, 3.6]) for (const p of [-1, 1]) barra([-408.6 + q * .96 + p * .25, 1880.4 + q * .27 - p * .9, 0], [-408.6 + q * .96, 1880.4 + q * .27, 2.3], .08, 0x3f6fae)
      barra([-408.6, 1880.4, 2.3], [-405.15, 1881.4, 2.3], .08, 0x3f6fae)
      for (const q of [1, 2.5]) { for (const p of [-.25, .25]) barra([-408.6 + (q + p) * .96, 1880.4 + (q + p) * .27, 2.3], [-408.6 + (q + p) * .96, 1880.4 + (q + p) * .27, .6], .02, 0x4a4a4a); bloque(-408.6 + q * .96, 1880.4 + q * .27, .58, .55, .05, .25, 0xb8433f) }
      poste(-397.2, 1884, .45, .3, .8, 0x4a6a52)
    }
  })
}
// Patio del colegio al norte de Ayacucho: losa con círculo y pabellón rojo.
function colegioAyacucho(conjunto) {
  const O = [-378, 1232, .274], m = marco(...O), eje = O[2] + PI / 2
  conjunto(...O, () => (t) => {
    const g = m.dibujo(t), { alza, sector, muro, bloque, barra } = g
    alza([[-384.6, 1226], [-367.2, 1230.9], [-372.9, 1250.6], [-391, 1245.5]], 0xbdb6a5, .135)
    for (let k = 1; k < 5; k++) { barra([...entre([-384.6, 1226], [-391, 1245.5], k / 5), .13], [...entre([-367.2, 1230.9], [-372.9, 1250.6], k / 5), .13], .04, 0xa39c8c); barra([...entre([-384.6, 1226], [-367.2, 1230.9], k / 5), .13], [...entre([-391, 1245.5], [-372.9, 1250.6], k / 5), .13], .04, 0xa39c8c) }
    sector(-379.1, 1239.4, 2.4, 0, PI * 2, .15, 0xd2c264)
    sector(-375.6, 1228.7, 3.2, O[2], O[2] + PI, .145, 0xc0a08c); sector(-382, 1248.1, 3.2, O[2] + PI, O[2] + PI * 2, .145, 0xc29a86)
    arco(g, -375.7, 1229.4, eje); arco(g, -381.9, 1247.2, eje + PI)
    // Pabellón de aulas: el faldón sur asoma sobre el patio.
    const N = [[-383.4, 1209.8], [-355, 1217.8]], C = [[-384.2, 1213], [-355.9, 1221]], S = [[-386, 1220.4], [-357.8, 1228.4]]
    nave(g, [...N, ...C, ...S], 5.4, 7.2, [0xa9584a, 0x8f3d34], 0xd6cbb2, 7)
    for (let k = 0; k < 7; k++) {
      const p = entre(S[0], S[1], (k + .5) / 7)
      bloque(p[0] - .02, p[1] + .1, 3.9, 2.3, 1.15, .1, 0x5f7078); bloque(p[0] - .02, p[1] + .1, 1.55, k % 3 === 1 ? 1.1 : 2.3, k % 3 === 1 ? 2.3 : 1.1, .1, k % 3 === 1 ? 0x6b4636 : 0x5f7078)
    }
    muro(...S[0], ...S[1], 2.7, 2.95, 0xb5a88f, .5)
  })
}
// Playa de maniobra, gran nave gris y cancha de la manzana entre Montesinos y Caro.
function manzanaMontesinos(conjunto) {
  let m = marco(-326, 918, .25)
  conjunto(-326, 918, .25, (bloqueo) => {
    bloqueo(...m.L(-331.7, 898.7), 1.6)
    return (t) => {
      const g = m.dibujo(t), { alza, bloque, barra } = g
      alza([[-334.6, 896.2], [-328.6, 897.8], [-336.4, 927.4], [-342.4, 925.8]], 0xaba191, .135)
      for (let k = 0; k < 5; k++) barra([-340.6 + k * 1.3, 921 - k * 5, .14], [-337.4 + k * 1.3, 921.9 - k * 5, .14], .07, 0xc9c2b2)
      const A = [[-328.9, 903.2], [-335.9, 930.6]], B = [[-317.1, 906], [-324.2, 933.8]], C = [[-306, 909.2], [-313.4, 937]]
      nave(g, [...A, ...B, ...C], 7, 9.4, [0x92999a, 0xbab9b5], 0xb3ada1, 7)
      // Claraboyas del faldón de poniente y ventanas altas del costado.
      for (let k = 0; k < 4; k++) { const p = entre(A[0], B[0], .3), q = entre(A[0], B[0], .84), w = [(A[1][0] - A[0][0]) * (.2 + k * .2), (A[1][1] - A[0][1]) * (.2 + k * .2)]; alza([[p[0] + w[0], p[1] + w[1], 7.77], [p[0] + w[0] - .4, p[1] + w[1] + 1.5, 7.77], [q[0] + w[0] - .4, q[1] + w[1] + 1.5, 9.07], [q[0] + w[0], q[1] + w[1], 9.07]], 0x9c9a7c) }
      for (let k = 0; k < 6; k++) { const p = entre(A[0], A[1], (k + .5) / 6); bloque(p[0] - .08, p[1] - .02, 5.6, 2.6, .9, .1, 0x5c6a70, .25 + PI / 2) }
      for (const k of [.22, .68]) { const p = entre(A[0], A[1], k); bloque(p[0] - .1, p[1] - .02, 2, 4, 3.8, .12, 0x566068, .25 + PI / 2) }
      // Camión blanco del fondo del patio.
      bloque(-332, 900.4, 1.75, 4.4, 2.2, 2.1, 0xe9e8e2, .25 + PI / 2); bloque(-331.1, 897, 1.3, 1.7, 1.7, 2, 0xe0e2e2, .25 + PI / 2); bloque(-330.95, 896.3, 1.65, .5, .7, 1.8, 0x39454d, .25 + PI / 2); bloque(-331.7, 899.3, .42, 5.6, .5, 1.7, 0x33312f, .25 + PI / 2)
    }
  })
  const giro = .271
  const c = marco(-292.5, 929, giro), eje = giro + PI / 2
  conjunto(-292.5, 929, giro, (_, arbol) => {
    for (const [x, z, h] of [[-281, 896.5, 8], [-277.4, 902, 7.4]]) arbol(...c.L(x, z), h, 'copa')
    return (t) => {
      const g = c.dibujo(t), { alza, barra, sector, muro } = g
      // Esquinas de la cancha: noroeste, noreste, sureste y suroeste.
      const q = [[-296, 910.4], [-278.2, 915.3], [-287.9, 950.4], [-305.7, 945.4]], P = (s, d) => entre(entre(q[0], q[1], s), entre(q[3], q[2], s), d)
      alza([[-305, 893.8], [-271.6, 902.8], [-285.2, 953.6], [-318.6, 944.6]], 0xa8987b, .17)
      alza([P(-.04, -.02), P(1.04, -.02), P(1.04, 1.02), P(-.04, 1.02)], 0xbcb5a8, .18)
      for (let k = 0; k < 4; k++) { const f = [0, .39, .6, .8, 1]; alza([P(0, f[k]), P(1, f[k]), P(1, f[k + 1]), P(0, f[k + 1])], k ? tinte(0xc2b876, [1, .97, 1.02, .98][k]) : 0x54567e, .19) }
      sector(...P(.5, .004), 7.6, giro, giro + PI, .198, 0xb5705f); sector(...P(.5, .996), 7, giro + PI, giro + PI * 2, .198, 0xb06a60)
      sector(...P(.5, .53), 2.7, 0, PI * 2, .2, 0x9c6a5c); sector(...P(.5, .53), 1.5, 0, PI * 2, .205, 0xe0dcd2); sector(...P(.5, .53), .8, 0, PI * 2, .21, 0x9c6a5c)
      for (const [a, b] of [[P(0, 0), P(1, 0)], [P(1, 0), P(1, 1)], [P(1, 1), P(0, 1)], [P(0, 1), P(0, 0)], [P(0, .53), P(1, .53)]]) barra([...a, .19], [...b, .19], .1, 0xe0dcd2)
      arco(g, ...P(.5, .02), eje); arco(g, ...P(.5, .98), eje + PI)
      for (const [a, b, r] of [[-.06, .25, 0], [-.06, .75, 0], [1.06, .25, PI], [1.06, .75, PI]]) reflector(g, ...P(a, b), giro + r)
      // Cobertizos largos al pie de la nave y caseta del patio de tierra.
      cobertizo(g, [[-307.4, 919.6, 3.6], [-302.8, 920.9, 2.9], [-305.8, 931.8, 2.9], [-310.4, 930.6, 3.6]], 0xe6e6e2, 0xc9c2b4)
      cobertizo(g, [[-310.5, 930.9, 3.5], [-305.9, 932.1, 2.8], [-308.9, 943.2, 2.8], [-313.6, 942, 3.5]], 0x9c9a94, 0xb9ae9c)
      cobertizo(g, [[-294.4, 902.9, 2.8], [-288.9, 904.4, 2.8], [-290, 908.2, 2.4], [-295.4, 906.8, 2.4]], 0x7d6a5a, 0xb09a7e)
      cobertizo(g, [[-284.2, 904.9, 2.7], [-281, 905.8, 2.7], [-282, 909.5, 2.3], [-285.2, 908.6, 2.3]], 0xc9d0d2, 0xb5a892)
      // Graderío techado de losa, con la pérgola de vigas en la cabecera norte.
      const L = [[-275.3, 932.6], [-267.6, 934.7], [-273, 954], [-281.6, 951.8]]
      alza(L, 0xb5ab99, 3.9)
      L.forEach((a, i) => { const b = L[(i + 1) % 4]; muro(...a, ...b, i === 3 ? 3.3 : 0, 4.15, 0xc2b8a4, .25) })
      for (let k = 0; k < 3; k++) { const a = [-277.4 + k * .8, 932.4 + k * .2], b = [-283 + k * .8, 951.2 + k * .2]; muro(...a, ...b, .1, .45 + k * .42, [0xb0a690, 0xbab09b, 0xa89e8a][k], .8) }
      for (let k = 0; k < 6; k++) { const a = entre(L[3], L[0], k / 5); muro(a[0] - .14, a[1], a[0] + .14, a[1] + .06, 0, 3.4, 0xb5ab99, .28) }
      for (let k = 0; k < 8; k++) { const a = entre([-273.2, 924.6], [-275.2, 932], k / 7), b = entre([-265.8, 926.4], [-267.6, 933.8], k / 7); barra([...a, 3.8], [...b, 3.8], .18, 0xc6bca8) }
      for (const p of [[-273.2, 924.6], [-265.8, 926.4]]) muro(p[0] - .15, p[1], p[0] + .15, p[1], 0, 3.7, 0xb5ab99, .3)
      barra([-273.2, 924.6, 3.6], [-275.2, 932, 3.6], .22, 0xb5ab99); barra([-265.8, 926.4, 3.6], [-267.6, 933.8, 3.6], .22, 0xb5ab99)
    }
  })
}
// Solar entre Bolívar y Sucre: galpón de teja roja, bloque de losa y cobertizos.
function solarBolivar(conjunto) {
  const m = marco(-257, 1526, .31)
  conjunto(-257, 1526, .31, () => (t) => {
    const g = m.dibujo(t), { alza, muro, bloque, poste } = g
    alza([[-268.4, 1512.6], [-239.8, 1521.8], [-245.2, 1539.6], [-274, 1530.4]], 0x9a9282, .135)
    // Faldón de levante del galpón rojo.
    alza([[-271.2, 1514.8, 6.2], [-265.4, 1519.3, 4.4], [-268.6, 1532.3, 4.4], [-274.2, 1530.4, 6.2]], 0xb04a3f)
    muro(-265.7, 1519.4, -268.7, 1532.1, 0, 4.35, 0xc4a98c); g.cara([-270.7, 1516.9, 0], [-265.5, 1519.4, 0], [-265.5, 1519.4, 4.35], [-270.7, 1516.9, 6], 0xc4a98c)
    bloque(-267, 1525.4, 1.6, 3.6, 3, .14, 0x5a4a40, .31 + PI / 2)
    cobertizo(g, [[-268.4, 1512.7, 3.8], [-260.6, 1515.2, 3.8], [-261.8, 1518.8, 3], [-269.4, 1516.4, 3]], 0xc6c39a, 0xb9a98c)
    cobertizo(g, [[-262, 1519, 3.2], [-244.6, 1524.2, 3.2], [-245.1, 1525.9, 2.8], [-262.5, 1520.7, 2.8]], 0x6f564a, 0xb39c80)
    cobertizo(g, [[-243.2, 1521.2, 3.2], [-239.8, 1522.3, 3.2], [-241, 1526.4, 2.8], [-244.3, 1525.3, 2.8]], 0xb5babb, 0xb5a58c)
    // Bloque de hormigón de frente quebrado, de dos plantas y azotea.
    const H = 6.6, F = [[-267.4, 1525.6], [-258.8, 1526.4], [-259.4, 1530.8], [-253.6, 1533.6], [-242.4, 1534.6]], S = [[-268.4, 1531.6], [-261.2, 1534.2], [-258, 1535.2], [-254.2, 1536.4], [-244.6, 1539.4]]
    for (let i = 0; i < 4; i++) { alza([F[i], F[i + 1], S[i + 1], S[i]], tinte(0xc9c0ae, [1, .97, 1.02, .98][i]), H); muro(...F[i], ...F[i + 1], 0, H + .5, 0xcbbfa6, .2) }
    muro(...F[4], ...S[4], 0, H + .5, 0xc2b69e, .2); muro(...S[0], ...S[4], 0, H + .5, 0xc2b69e, .2); muro(...F[0], ...S[0], 0, H + .5, 0xc2b69e, .2)
    for (const [i, n] of [[0, 3], [2, 2], [3, 4]]) for (let k = 0; k < n; k++) {
      const p = entre(F[i], F[i + 1], (k + .5) / n), a = atan2(F[i + 1][1] - F[i][1], F[i + 1][0] - F[i][0]), w = hypot(F[i + 1][0] - F[i][0], F[i + 1][1] - F[i][1]) / n * .56
      for (const y of [1.75, 4.9]) bloque(p[0] + sin(a) * .1, p[1] - cos(a) * .1, y, w, 1.3, .1, 0x55636a, a)
    }
    for (const [x, z] of [[-262.6, 1529.6], [-249.4, 1536.2]]) { poste(x, z, H + .75, .6, 1.4, 0x2f3133); poste(x, z, H + 1.5, .2, .15, 0x2f3133) }
    // Escombros y tablones junto al muro del fondo.
    const r = random(618); for (let k = 0; k < 14; k++) bloque(-258.6 + r() * 5, 1516.6 + r() * 2.2, .2 + r() * .15, .4 + r() * 1.3, .2 + r() * .3, .3 + r() * .5, [0x9c8a72, 0x8a7258, 0xb0a18a, 0x7d6a55][(r() * 4) | 0], r() * 3)
  })
}
// Plazuela de Herrera: sendas de hormigón, jardineras de cordón rosado, busto y
// faroles verdes de globo.
function plazuelaHerrera(conjunto) {
  const O = [-173, 822, .25], m = marco(...O)
  const pinos = [[-172.3, 824], [-172.9, 827], [-173.5, 829.6], [-174.1, 832.4], [-174.7, 835]], bolas = [[-175.4, 819.3], [-172.2, 821.4], [-174.8, 822.2], [-171.9, 818.8], [-174.6, 825.4], [-175.3, 828.2]]
  conjunto(...O, (bloqueo, arbol) => {
    for (const [x, z, h, f] of [[-179.6, 820.9, 7.4, 'copa'], [-175.5, 817.4, 6.2, 'bare'], [-172.2, 816.8, 7.2, 'copa'], [-168.7, 811.4, 7.6, 'bare'], [-181, 836.4, 5.8, 'bare'], [-176.6, 836.2, 6, 'copa'], ...pinos.map(([x, z], i) => [x, z, 5.2 + (i % 3) * .8, 'pine'])]) arbol(...m.L(x, z), h, f)
    bloqueo(...m.L(-178.5, 829.6), 1.2)
    for (const [x, z] of [[-176.4, 813.6], [-169.4, 826], [-180.4, 826.4]]) bloqueo(...m.L(x, z), .2)
    return (t) => {
      const g = m.dibujo(t), { muro, bloque, poste, bola, barra, planta, lecho } = g, r = random(574)
      const rosa = 0xc58f80
      // Losas de hormigón de las sendas.
      for (let k = 1; k < 12; k++) barra([...entre([-175.2, 806.4], [-182.84, 835], k / 12), .118], [...entre([-163.55, 809.5], [-170.9, 838.2], k / 12), .118], .035, 0x9c9584)
      const cuadro = (q, seco = .7) => { lecho(q, .33, { desgaste: .3 + .3 * r(), seco, maleza: .05, troncos: pinos.map(([x, z]) => [...m.L(x, z), 1]) }); q.forEach((a, i) => { const b = q[(i + 1) % 4]; muro(...a, ...b, .1, .42, rosa, .16) }) }
      cuadro([[-177, 815.4], [-169.4, 817.4], [-171, 823.2], [-176.6, 821.8]])
      cuadro([[-174.6, 823], [-171, 823.9], [-174.1, 836.4], [-176.6, 835.7]], .4)
      cuadro([[-172.6, 807.8], [-165, 809.9], [-166.2, 813.8], [-173.6, 811.8]])
      cuadro([[-182, 833.4], [-178.9, 834.2], [-179.5, 836], [-182.5, 835.2]])
      // Alcorque redondo del árbol grande.
      poste(-179.6, 820.9, .24, 1.5, .34, rosa); poste(-179.6, 820.9, .4, 1.32, .06, 0x7d6b52)
      for (const [x, z] of bolas) planta('recortado', x, z, .3, [.6 + r() * .12, 1.2 + r() * .15, .6], { pie: .16, giro: x })
      for (let k = 0; k < 90; k++) { const p = k % 2 ? entre(entre([-176.7, 816], [-169.9, 817.8], r()), entre([-176.2, 821.4], [-171.3, 822.7], r()), r()) : entre(entre([-174.3, 823.6], [-171.4, 824.3], r()), entre([-176.2, 835.2], [-174.3, 835.8], r()), r()); k % 9 ? planta('mata', p[0], p[1], .33, .16 + r() * .22, { hojas: 4, paja: k % 4 === 0 }) : planta('flores', p[0], p[1], .33, .2 + .1 * r(), .3, [0xd9b23f, 0xc4494a][k % 2]) }
      // Busto de bronce sobre pedestal blanco.
      const [x, z] = [-178.5, 829.6]
      bloque(x, z, .22, 2.2, .24, 2.2, 0xcfc9bc); bloque(x, z, .46, 1.5, .26, 1.5, 0xdedad0); bloque(x, z, 1.35, .8, 1.6, .8, 0xe9e6de); bloque(x, z, 2.2, 1, .14, 1, 0xd9d4c8)
      bloque(x, z, 2.5, .62, .46, .34, 0x4a4238); poste(x, z, 2.78, .1, .18, 0x4a4238); bola(x, z, 3, .19, 0x4a4238, .24)
      // Faroles y bancos.
      for (const [a, b] of [[-176.4, 813.6], [-169.4, 826], [-180.4, 826.4]]) { poste(a, b, .3, .16, .5, 0x2f5a43); poste(a, b, 1.75, .06, 3.1, 0x2f5a43); poste(a, b, 3.32, .15, .1, 0x2f5a43); bola(a, b, 3.58, .25, 0xf2efe4) }
      for (const [a, b, q] of [[-177.6, 823.2, .25], [-176, 823.8, .25], [-169.6, 829.6, .25 + PI / 2], [-168.2, 823.6, .25 + PI / 2], [-181.2, 830.4, .25 + PI / 2]]) { bloque(a, b, .5, 1.7, .08, .45, 0x6b4a34, q); bloque(a + sin(q) * .22, b - cos(q) * .22, .8, 1.7, .4, .06, 0x6b4a34, q); for (const e of [-.65, .65]) bloque(a + cos(q) * e, b + sin(q) * e, .28, .08, .4, .42, 0x3c4a42, q) }
    }
  })
}
// Patio de la nave deportiva de bóveda azul, entre Brasil y Tejerina.
function naveDeportiva(conjunto) {
  const O = [-168, 1812, .285], m = marco(...O)
  conjunto(...O, (bloqueo, arbol) => {
    for (const [x, z, h] of [[-167.4, 1797.4, 6.4], [-170.2, 1792.2, 6]]) arbol(...m.L(x, z), h, 'copa')
    return (t) => {
      const g = m.dibujo(t), { alza, cara, muro, bloque } = g
      alza([[-178, 1777.8], [-150.6, 1786], [-164.8, 1831.4], [-192.8, 1825.8]], 0xaaa190, .135)
      alza([[-166, 1792.8], [-152.6, 1796.8], [-155, 1804.8], [-168.6, 1800.8]], 0x4f6048, .145)
      // Bóveda: del alero de poniente al de levante, con franjas traslúcidas.
      const W = [[-172.6, 1801.8], [-182, 1831.4]], E = [[-151.6, 1808.2], [-161, 1837.6]], n = 8, alto = (u) => 7.4 + 3.4 * Math.sqrt(max(0, 1 - (u * 2 - 1) ** 2)), P = (u, v) => [...entre(entre(W[0], E[0], u), entre(W[1], E[1], u), v), alto(u)]
      const cortes = []; for (let k = 0; k < 5; k++) cortes.push([k / 5, k / 5 + .145, 0], [k / 5 + .145, (k + 1) / 5, 1])
      for (const [v0, v1, claro] of cortes) for (let i = 0; i < n; i++) {
        const u0 = (1 - cos(PI * i / n)) / 2, u1 = (1 - cos(PI * (i + 1) / n)) / 2, centro = i === 3 || i === 4
        alza([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], centro ? 0xb0aca4 : claro && i > 0 && i < n - 1 ? 0xc4b8ae : tinte(i < 4 ? 0x3f4f94 : 0x5a70ae, i % 2 ? 1 : .94))
      }
      g.barra([...P(.5, 0)], [...P(.5, 1)], .3, 0xe6e6e2)
      muro(...W[0], ...W[1], 0, 7.4, 0xcfc8ba); muro(...E[0], ...E[1], 0, 7.4, 0xcfc8ba)
      for (const v of [0, 1]) for (let i = 0; i < n; i++) { const a = P(i / n, v), b = P((i + 1) / n, v); cara([a[0], a[1], 0], [b[0], b[1], 0], b, a, i % 2 ? 0xc9c2b4 : 0xc4bdae) }
      for (let k = 0; k < 6; k++) { const p = entre(W[0], W[1], (k + .5) / 6); bloque(p[0] - .1, p[1], 5.8, 3, 1.1, .1, 0x5c6a70, O[2] + PI / 2) }
      { const p = entre(W[0], E[0], .42); bloque(p[0], p[1] - .1, 1.7, 3.4, 3.2, .12, 0x2f4a8a) }
      // Cobertizos de los bordes norte y poniente.
      const teja = [0x8f6a58, 0x7d5a4c, 0xa88470, 0x94705e]
      for (let k = 0; k < 4; k++) { const a = entre([-171.6, 1780.2], [-151.2, 1786.3], k / 4), b = entre([-171.6, 1780.2], [-151.2, 1786.3], (k + .96) / 4), h = [3.4, 3, 3.6, 3.1][k]; cobertizo(g, [[...a, h], [...b, h], [b[0] - 1.6, b[1] + 5.2, h - .7], [a[0] - 1.6, a[1] + 5.2, h - .7]], teja[k], 0xb59f82) }
      cobertizo(g, [[-178.6, 1782.4, 3.2], [-173.2, 1784, 2.7], [-178.2, 1800, 2.7], [-183.6, 1798.4, 3.2]], 0x6f554b, 0xb09a80)
      cobertizo(g, [[-184.2, 1799.4, 3.4], [-178.4, 1801.2, 2.9], [-181.2, 1810.4, 2.9], [-187, 1808.6, 3.4]], 0xdcdcd6, 0xc4b8a4)
      cobertizo(g, [[-187.6, 1819.4, 3.2], [-183.6, 1820.6, 2.8], [-187, 1829, 2.8], [-190.6, 1826.2, 3.2]], 0xc9ad98, 0xb59f86)
    }
  })
}

// Árboles podados de las veredas de San Felipe y de Herrera.
function arbolesSueltos(conjunto) {
  for (const [x, z, h] of [[-668.8, 1835.4, 7.2], [-646.3, 1842, 6.4], [-102.8, 790.8, 5.6], [-108.1, 789.3, 5], [-113.9, 787.7, 5.6]])
    conjunto(x, z, 0, (_, arbol) => { arbol(0, 0, h, 'bare'); return ({ caja }) => caja(0, .14, 0, 1, .05, 1, 0x7d6b52) })
}

export function patiosSureste(conjunto) {
  colegioSanFelipe(conjunto)
  colegioAyacucho(conjunto)
  manzanaMontesinos(conjunto)
  solarBolivar(conjunto)
  plazuelaHerrera(conjunto)
  naveDeportiva(conjunto)
  arbolesSueltos(conjunto)
}
