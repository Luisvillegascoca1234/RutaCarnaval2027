import { seguirMuro } from './seguirMuro'

// Both corners of Bolívar beyond the turn onto Petot. The last camera on
// Bolívar looks along the adjacent block, outside the main route chainage.
// Use the plan coordinates so that lots on Petot at the same chainage keep
// their own doors and roofs. Local u runs from the viewer's left to right.
const returns = [
  [-1352.99, 1154.54, 'azul', 6.937, 0xebeae5],
  [-1364, 1151.23, 'vecina', 6.65, 0xe2e0d4],
  [-1375.01, 1147.93, 'obra', 15.7, 0xb85535],
  [-1386.03, 1144.62, 'patio', 7.23, 0xeee5c9],
  [-1397.04, 1141.32, 'zocalo', 5.325, 0xe4cfbf],
  [-1363.99, 1141.94, 'colegio', 6.362, 0xf1eddb],
  [-1376.41, 1138.22, 'arena', 13.683, 0xdebb85],
  [-1388.84, 1134.49, 'granate', 10.28, 0xcf836c],

  [-1353.71, 1174.05, 'vecina', 6.65, 0xe1e0d6],
  [-1357.86, 1185.96, 'patio', 7.23, 0xd5c29f],
].map(([x, z, ...l]) => [...seguirMuro([x, z]), ...l])
export function retorno(w) {
  if (w.dist > 60 || w.m < 2679 || w.m > 2686) return
  const [lot] = returns.map((l) => [l, Math.hypot(w.x - l[0], w.z - l[1])]).filter(([, d]) => d < 1).sort((a, b) => a[1] - b[1])[0] || []
  if (!lot) return
  return {
    study: lot[2],
    color: lot[4],
    h: lot[3],
    tile: 0,
    roof: 'flat',
    plainRoof: true,
    petotReturn: true,
  }
}
export function remate(
  w,
  p,
  { X, box, q, band, face, jamb, pane, stone, door, weather, pollard, rail, stencil },
) {
  const kind = p.study,
    H = p.h,
    L = w.width
  const slate = 0x4f6779,
    paper = 0xefece5,
    al = 0xbac3c0
  const dark = 0x414448
  // Metal casements with drops of pale fabric behind each pane.
  function mirador(a, b, y, h, d, n, tone = paper) {
    band(a - 0.005, b + 0.005, y - 0.038, h + 0.092, slate, d - 0.03, 0.097)
    for (let i = 0; i < n; i++) {
      const x = a + ((b - a) * i) / n,
        t = (b - a) / n
      face(x, x + t, y, h, [0x767d7e, 0x52616b, 0x697677, 0x63676f][i % 4], d + 0.024)
      for (let j = 0; j < (i % 3 === 0 ? 2 : 5); j++) {
        let pos = x + t * (j * 0.151 + 0.041)
        face(pos, pos + 0.11 * t, y + 0.03, h - 0.057, j % 2 ? 0x989491 : 0xb6b1a6, d + 0.032)
      }
      jamb(x, y, h, tone, d + 0.06, 0.053)
      if (i % 3 === 1) band(x, x + t, y + h * 0.72, 0.032, tone, d + 0.063, 0.046)
    }
    jamb(b, y, h, tone, d + 0.06, 0.053)
    band(a - 0.01, b + 0.01, y - 0.101, 0.104, al, d, 0.205)
    band(a - 0.01, b + 0.01, y + h, 0.103, tone, d, 0.171)
  }
  function guard(a, b, y, h) {
    pane(a, b, y, h, 2, true, 0x666663, 0.129)
    for (const k of [0.23, 0.54, 0.76]) band(a, b, y + h * k, 0.032, 0x747475, 0.313, 0.036)
  }
  function plinth(c) {
    band(0, 1, 0.131, 0.663, c, 0.093, 0.139)
    for (let j = 0; j <= 26; j++) jamb(j / 26, 0.148, 0.63, slate, 0.15, 0.018)
  }
  if (kind === 'azul' || kind === 'petotSouth' || kind === 'vecina') {
    plinth(0x8ca1ad)
    const corner = kind === 'azul' || kind === 'petotSouth'
    if (kind === 'petotSouth') {
      guard(0.044, 0.184, 1.09, 1.61)
      guard(0.217, 0.378, 1.09, 1.61)
      guard(0.46, 0.558, 1.09, 1.61)
      guard(0.608, 0.716, 1.09, 1.61)
      door(0.792, 0.947, 2.551, 0xe6ded6)
      band(0.776, 0.965, 2.749, 0.098, slate, 0.192, 0.185)
      for (const a of [0.777, 0.956]) jamb(a, 0.12, 2.719, slate, 0.189, 0.097)
      pollard(q, box, X(0.604), w.m)
    } else {
      if (corner) {
        band(0, 0.082, 0.14, 3.161, slate, 0.092, 0.15)
        door(0.105, 0.241, 2.633, 0x654d43)
        jamb(0.25, 0.139, 2.758, slate, 0.204, 0.104)
        jamb(0.091, 0.139, 2.758, slate, 0.204, 0.104)
        band(0.081, 0.26, 2.855, 0.127, slate, 0.213, 0.118)
        band(0.277, 0.343, 0.811, 2.18, 0x1b3548, 0.133, 0.089)
        for (let k = 0; k < 6; k++)
          band(
            0.28,
            0.34,
            0.823 + 0.132 * k,
            0.098,
            [0xbc3862, 0x148697, 0x4da384][k % 3],
            0.202,
            0.023,
          )
        stencil(q, 'COLOR', 0.683, 0.192, (x, y) => [X(0.309) + y, 2.15 + x, 0.226], paper)
        guard(0.427, 0.608, 1.13, 1.44)
        guard(0.662, 0.848, 1.13, 1.44)
        door(0.901, 0.986, 2.533, 0xd5d3cb)
      } else {
        for (const a of [0.02, 0.359, 0.537]) guard(a, a + 0.143, 1.04, 1.647)
        door(0.211, 0.312, 2.609, 0xdedacf)
        door(0.759, 0.973, 2.765, 0x4a5355)
      }
    }
    for (const [a, b] of [
      [0, 0.348],
      [0.383, 0.672],
      [0.71, 1],
    ]) {
      band(a, b, 3.271, H - 3.249, 0xe1e4dc, 0.328, 0.754)
      band(a, a + 0.031, 3.123, H - 3.051, slate, 0.398, 0.856)
      band(b - 0.021, b, 3.123, H - 3.051, slate, 0.393, 0.85)
      mirador(a + 0.039, b - 0.035, 4.264, 1.624, 0.733, 6)
      band(a + 0.026, b - 0.021, 6.036, 0.092, 0x738796, 0.743, 0.172)
      band(a + 0.033, b - 0.025, 3.248, 0.119, slate, 0.394, 0.781)
      for (const s of [a + 0.054, b - 0.054]) box(X(s), 3.092, 0.31, 0.135, 0.291, 0.57, slate)
    }
    band(0, 1, H - 0.121, 0.168, 0xc6c6b7, 0.235, 0.957)
    weather(0.026, 0.853, 2.952, 0.131, 0xbeb6a5, 0.155)
    return
  }
  if (kind === 'gallery') {
    // Fine dark steel, pale translucent curtains, occasional patched panes.
    stone(0, 1, 0.13, 1.182, 0.258, false, 0.129)
    for (const [a, b] of [
      [0.018, 0.177],
      [0.289, 0.481],
      [0.625, 0.703],
      [0.769, 0.974],
    ]) {
      pane(a, b, 1.306, 1.153, 3, false, 0x726c64, 0.135)
      for (let j = 0; j < 8; j++) {
        const u = a + ((b - a) * j) / 8,
          v = a + ((b - a) * (j + 1)) / 8
        const strip = (left, right) =>
          q(
            [X(left), 1.302, 0.239],
            [X(right), 2.456, 0.239],
            [X(right) - 0.016, 2.456, 0.239],
            [X(left) - 0.016, 1.302, 0.239],
            0x392c27,
          )
        strip(u, v)
        strip(v, u)
      }
    }
    door(0.531, 0.602, 2.61, 0x626865)
    band(0, 1, 3.116, 3.037, 0xe2ded4, 0.217, 0.427)
    band(0, 1, 6.102, 0.131, 0x764035, 0.339, 0.944)
    for (let j = 0; j < 20; j++) {
      const u = 0.008 + j * 0.0493,
        v = u + 0.0492,
        d = 0.449
      face(
        u,
        v,
        4.182,
        1.921,
        [0xa4a29b, 0x999795, 0x8a8e91, 0x999694, 0x828588, 0xa39d92][(j * 7) % 6],
        d,
      )
      const h = j % 2 ? 4.512 : 4.967
      face(
        u + 0.002,
        v - 0.001,
        h,
        0.487,
        [0x817f79, 0x838383, 0x6d6b67, 0xb1aca4][j % 4],
        d + 0.012,
      )
      for (const y of [h, h + 0.488]) band(u, v, y, 0.027, 0x49423b, d + 0.018, 0.026)
      jamb(u, 4.113, 1.994, 0x4f4840, d + 0.036, j % 5 ? 0.031 : 0.081)
    }
    band(0.004, 1, 4.11, 0.074, 0x645b52, 0.464, 0.135)
    band(0.004, 1, 6.041, 0.068, 0x48382f, 0.464, 0.14)
    weather(0.161, 0.799, 3.325, 0.672, 0xaba69d, 0.438)
    for (let i = 0; i < 4; i++) {
      const x = 0.295 + i * 0.042
      band(x, x + 0.018, 3.46 + 0.07 * Math.sin(i * 3), 0.365, 0xa49f95, 0.446, 0.024)
    }
    return
  }
  if (kind === 'obra') {
    for (let i = 0; i < 5; i++) {
      const y = 0.12 + i * 3.09
      band(0, 1, y, 2.952, 0x975537, 0.071, 0.201)
      for (let k = 0; k < 4; k++) {
        const a = 0.009 + k * 0.246
        band(a, a + 0.22, y + 0.878, 1.814, 0x362f2a, 0.204, 0.084)
        if (i < 3) mirador(a + 0.009, a + 0.211, y + 0.904, 1.686, 0.241, 4, 0x979a96)
        jamb(a, y, 3.048, 0xbab3a6, 0.181, 0.271)
      }
      band(0, 1, y + 2.933, 0.222, 0xbeb3a8, 0.182, 0.656)
    }
    band(0, 1, 15.37, 0.172, 0x316954, 0.308, 1.854)
    for (const a of [0.123, 0.413, 0.864]) jamb(a, 15.49, 0.949, 0x693b31, 0.208, 0.022)
    return
  }
  const tall = H > 9
  band(0, 1, 0.125, 1.068, kind === 'colegio' ? 0x657368 : 0x97634a, 0.112, 0.142)
  for (let j = 0; j < Math.floor((H + 0.253) / 3.1); j++)
    for (let k = 0; k < 4; k++) {
      const a = 0.038 + 0.245 * k
      if (!j && k == 1) door(a, a + 0.176, 2.681, 0x66473a)
      else if (j > 0) mirador(a, a + 0.166, 1.196 + j * 3.1, 1.552, 0.19, 4, tall ? dark : al)
      else guard(a, a + 0.166, 1.289, 1.293)
      if (j > 0 && tall && k === 3) rail(a - 0.022, a + 0.213, 1.014 + j * 3.084, 0.637)
    }
  band(0, 1, H - 0.181, 0.19, paper, 0.291, 0.849)
}
