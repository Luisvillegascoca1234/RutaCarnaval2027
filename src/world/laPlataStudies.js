// Fachadas vistas desde el eje de Bolívar (78–85) y La Plata (86–93).
// Los números son los centros de las parcelas del modelo, no direcciones.
import { CARTEL, CHAPA, HIERRO, MADERA, PERSIANA, PIEDRA, PULIDO, TABLA, TELA, VIDRIO } from './materia'
import { random } from './path'
import { stencil } from './bolivar'
import { cockade, hood, lantern, parasol, wiring } from './bolivarAccesorios'
import { isPhone } from './gpuMemory'

const fino = !isPhone()
// Frentes cuyos vanos llena bolivarSoria.js con las piezas de la Bolívar.
const pintados = new Set(['planetario', 'vidriera', 'farmacia', 'defensoria', 'fortaleza', 'coteor'])// Aclara u oscurece un color sin materia.
const tono = (c, f) => [16, 8, 0].reduce((v, k) => v | (Math.min(255, Math.round(((c >> k) & 255) * f)) << k), 0)
const lots = [
  [2025.42, 'planetario', 9.74, 0xece1d8, 4],
  [2037.06, 'vidriera', 23.4, 0xe8ddd2, 3],
  [2048.7, 'farmacia', 8.34, 0xf1ede6, 4],
  [2060.34, 'defensoria', 8.34, 0xf1ede6, 4],
  [2071.98, 'fortaleza', 8.62, 0xece4d4, 2],
  [2083.62, 'palacio', 8.12, 0xeae1cf, 0],
  [2095.25, 'fotos', 8.12, 0xeae1cf, 0],
  [2101.27, 'fotosRetorno', 8.12, 0xeae1cf, 0],
  [2019.76, 'piedra', 9.74, 0xece1d8, 4],
  [2024.59, 'cristal', 15.48, 0x476583, 6],
  [2026.81, 'cristal', 15.48, 0x476583, 6],
  [2037.44, 'multicentro', 14.36, 0xece3d6, 6],
  [2042.66, 'entel', 14.36, 0xece3d6, 6],
  [2052.98, 'coteor', 12.76, 0xebeae5, 1],
  [2058.07, 'coteorLado', 12.76, 0xebeae5, 1],
  [2132.91, 'pasaje', 11.6, 0xf1d6b1, 4],
  [2150.71, 'pizzeria', 17.61, 0xe8d5ad, 5],
  [2156.23, 'asfi', 17.61, 0xeee8db, 5],
  [2167.54, 'gonzales', 18.31, 0xeae7e2, 6],
  [2178.86, 'cns', 15.42, 0xf5f3ed, 7],
]
export function plataProfile(w) {
  if (Math.abs(w.m - 2150.98) < 0.08 && w.side < 0 && w.u < -0.9 && w.dist > 18 && w.dist < 28)
    return {
      study: 'camaraComercio',
      h: 15.2,
      color: 0xede3cf,
      centerStudy: 5,
      roof: 'flat',
      plainRoof: true,
      entrance: true,
      trim: 0xf4ede0,
    }
  if (w.m < 2015 || w.m > 2185 || w.dist > 14 || w.width < 4) return
  const match = lots.find(([m]) => Math.abs(w.m - m) < 0.08)
  if (!match) return
  const [, study, h, color, centerStudy] = match
  return { study, h, color, centerStudy, roof: 'flat', plainRoof: true, entrance: true, trim: 0xf2eadb }
}

// Coordenadas de lectura de izquierda a derecha. Las superficies delgadas
// van en quads, reservando volumen a los retranqueos, pilastras y cornisas.
export function plataDetail({ w, profile: p, box, quad }) {
  const W = w.width,
    s = W / 2,
    H = p.h,
    id = p.study,
    r = random(w.seed)
  const white = 0xf5f1ea,
    iron = HIERRO | 0x383a3c,
    red = 0xba3039,
    ochre = 0xe8c595,
    green = 0x237357,
    blue = 0x134b8b
  const block = (x, y, b, h, c, z = 0.18, d = 0.093) => box(-x, y, z - d / 2, b, h, d, c)
  function pane(x, y, b, h, c, d = 0.26) {
    const l = -x + b / 2,
      u = -x - b / 2,
      t = y + h / 2,
      k = y - h / 2
    quad([l, k, d], [u, k, d], [u, t, d], [l, t, d], c)
  }
  const line = (x, y, X, Y, c, z, d = 0.021) =>
    quad([-x, y, z], [-X, Y, z], [-X + d, Y, z], [-x + d, y, z], c)
  const sign = (x, y, b, h, txt, c, ink = white, d = 0.39) => {
    block(x, y, b, h, CARTEL | c, d, 0.094)
    stencil(
      quad,
      txt,
      b * 0.893,
      Math.min(h * 0.585, b / (txt.length * 0.61)),
      (a, t) => [-x - a, y + t, d + 0.008],
      ink,
    )
  }
  // Bastidor de los letreros que pinta bolivarRotulos.js.
  const tablero = (x, y, b, h, d) => {
    block(x, y, b + 0.04, h + 0.04, HIERRO | 0x676056, d, 0.09)
    for (const k of [-1, 1]) block(x + k * b * 0.41, y, 0.06, h * 0.5, HIERRO | 0x57504a, d - 0.08, 0.16)
  }
  function bladesign(x, y, b, h, txt, c, ink) {
    block(x, y, 0.118, h, CARTEL | c, b + 0.18, b)
    for (const a of [-1, 1])
      stencil(
        quad,
        txt,
        b * 0.9,
        h * 0.54,
        (u, v) => [-x + 0.064 * a, y + v, 0.18 + b * 0.5 + a * u],
        ink,
      )
  }
  function window(x, y, b, h, n, frame = iron, tone = 0x535755, d = 0.223) {
    if (frame !== iron) frame |= TABLA
    block(x, y, b + 0.132, h + 0.148, frame, d, 0.132)
    for (let i = 0; i < n; i++) {
      const a = x + b * ((i + 0.5) / n - 0.5),
        k = b / n
      pane(a, y, k - 0.045, h, VIDRIO | (i % 2 ? tone : 0x4b4d4a), d + 0.009)
      if (r() > 0.17) {
        pane(a - k * 0.293, y, k * 0.284, h - 0.012, TELA | (r() > 0.52 ? 0x827d76 : 0x646865), d + 0.015)
        for (let j = 0; j < 4; j++)
          pane(a - k * (0.405 - j * 0.062), y, 0.015, h - 0.029, 0x524d48, d + 0.02)
      }
      pane(a, y + h * 0.317, k, 0.045, frame, d + 0.031)
    }
    block(x, y - h / 2 - 0.055, b + 0.193, 0.118, frame, d + 0.144, 0.284)
  }
  function shop(x, b, style = 'open', height = 2.78) {
    const y = height / 2 + 0.13
    block(x, y, b + 0.124, height + 0.131, iron, 0.249, 0.217)
    if (style === 'closed') {
      pane(x, y, b, height, PERSIANA | 0xb8b3a9, 0.26)
      return
    }
    if (style === 'timber') {
      pane(x, y, b, height, TABLA | 0x513426, 0.258)
      for (const a of [-1, 1])
        for (let j = 0; j < 3; j++) {
          pane(x + a * b * 0.246, 0.59 + j * 0.853, b * 0.431, 0.807, MADERA | 0x795343, 0.264)
          pane(x + a * b * 0.246, 0.59 + j * 0.853, b * 0.339, 0.704, MADERA | 0x523629, 0.271)
        }
      return
    }
    pane(x, y, b, height, VIDRIO | 0x282625, 0.261)
    if (style === 'glass') {
      pane(x, y, b - 0.06, height - 0.068, 0x444544, 0.268)
      for (let j = 0; j < 4; j++) {
        const a = x + b * ((j + 0.5) / 4 - 0.5)
        pane(a, y, b * 0.23, height - 0.07, VIDRIO | [0x414243, 0x373737, 0x403834, 0x55514c][j], 0.276)
        pane(a, y + 0.746, b * 0.23, 0.359, VIDRIO | (j % 2 ? 0x76716a : 0x625d57), 0.279)
        pane(a, y - 0.458, b * 0.23, 0.602, VIDRIO | 0x716659, 0.282)
        block(a - b * 0.125, y, 0.039, height, CHAPA | 0xb3b8b9, 0.33, 0.053)
      }
      for (const Y of [2.29, 0.423]) pane(x, Y, b, 0.059, 0xc8c1b8, 0.337)
      for (const a of [-0.092, 0.092]) block(x + a, 1.397, 0.028, 0.601, 0xc6c3be, 0.361, 0.045)
      pane(x, 1.344, b, 0.094, id === 'cristal' ? blue : 0xd5d4ce, 0.334)
      if (id === 'entel' || id === 'multicentro') {
        block(x, 0.343, b, 0.394, 0x195089, 0.571, 0.356)
        for (let i = 0; i < 20; i++) {
          const a = x + b * ((i + 0.5) / 20 - 0.5)
          pane(a, 0.659, b * 0.054, 0.153 + r() * 0.435, [0x5c6140, 0x576030, 0x434e37][i % 3], 0.514)
          for (const k of [-1, 1]) line(a, 0.311, a + k * 0.131, 0.819, 0xa7aba3, 0.616, 0.016)
        }
        block(x, 0.842, b, 0.042, 0xb7bcb0, 0.627, 0.052)
      }
    }
    if (style === 'open' && pintados.has(id)) {
      if (id === 'farmacia') {
        pane(x, 1.362, b, 0.096, CARTEL | green, 0.334)
        for (const a of [-0.098, 0.098]) block(x + a, 1.331, 0.027, 0.426, CHAPA | 0xa5a097, 0.366, 0.056)
      }
    } else if (style === 'open') {
      for (const dir of [-1, 1]) {
        for (let j = 0; j < 6; j++) {
          for (let k = 0; k < 4; k++)
            pane(
              x + dir * b * (0.221 + k * 0.069),
              0.48 + j * 0.282,
              b * 0.059,
              0.107 + r() * 0.15,
              [0xb46d4a, 0x76858b, 0xc2bfac, 0x937049, 0xb79067, 0x53616e][Math.floor(r() * 6)],
              0.279,
            )
          pane(x + dir * b * 0.33, 0.341 + j * 0.282, b * 0.329, 0.048, 0x83786e, 0.28)
        }
        block(x + dir * b * 0.184, y, 0.044, height, CHAPA | 0x92938e, 0.314, 0.053)
      }
      pane(x, y + 0.78, b, 0.073, 0xaaa494, 0.29)
    }
    if (style === 'grate') {
      for (let i = 0; i < Math.floor(b / 0.182); i++) {
        const a = x - b * 0.5 + i * 0.182
        for (let j = 0; j < 7; j++) {
          const Y = 0.147 + (j * height) / 7
          for (const k of [-1, 1])
            line(a + 0.09 * (1 - k), Y, a + 0.09 * (1 + k), Y + height / 7, HIERRO | (id === 'coteor' ? 0xb8954f : 0xbdb49c), 0.293, 0.023)
        }
      }
    }
    block(x, 0.123, b + 0.12, 0.138, PIEDRA | 0xafa294, 0.39, 0.37)
  }
  const stall = (x, y, b, c) => {
    box(-x, y, 0.612, b, 0.082, 1.131, TELA | c, -0.211)
    block(x, y - 0.19, b, 0.173, TELA | c, 1.182, 0.063)
  }
  // Lona tensa en dos caídas, con vuelo recortado y el nombre al borde.
  function toldo(x, y, b, vuelo, c, borde, txt, ink) {
    const p = (k, t, h = 0) => [-x - (k - 0.5) * b, y + 0.34 * (1 - t) ** 1.4 - h - 0.03 * Math.sin(Math.PI * k) * t, 0.2 + vuelo * t]
    const n = fino ? 8 : 4
    for (let i = 0; i < n; i++) {
      const [k, l] = [i / n, (i + 1) / n]
      for (const [t, u] of [[0, 0.5], [0.5, 1]]) quad(p(k, u), p(l, u), p(l, t), p(k, t), TELA | (i % 2 ? c : tono(c, 0.96)))
      quad(p(k, 1, 0.2 + 0.02 * (i % 2)), p(l, 1, 0.2 + 0.02 * ((i + 1) % 2)), p(l, 1), p(k, 1), TELA | borde)
    }
    for (const k of [0.02, 0.98]) {
      const [a, h, d] = p(k, 1, 0.02)
      quad([a - 0.014, h, d], [a + 0.014, h, d], [a + 0.014, y - 0.45, 0.2], [a - 0.014, y - 0.45, 0.2], HIERRO | 0x8d9190)
      quad(p(k, 0), p(k, 1), p(k, 1, 0.2), p(k, 0, 0.1), TELA | tono(c, 0.86))
    }
    if (txt) for (const k of [-0.3, 0, 0.3]) stencil(quad, txt, 0.34, 0.13, (a, t) => [-x - k * b - a, y - 0.125 + t, 0.21 + vuelo], ink)
  }
  // Toldo de media cúpula con el nombre siguiendo la curva del vuelo.
  function capota(x, y, r, c1, c2, borde, txt, ink, formas = {}, largo = 1.45) {
    hood(quad, -x, y, r, TELA | c1, TELA | c2, { ...formas, borde: borde === undefined ? undefined : TELA | borde })
    if (!txt) return
    const h = formas.falda * 0.56, z = Math.min(1.22, r) + 0.008
    stencil(quad, txt, Math.min(largo * r, h * txt.length * 0.62), h, (a, t) => [-x - r * Math.sin(a / r), y - formas.falda * 0.52 + t, 0.242 + z * Math.cos(a / r)], ink)
  }
  const tricolor = (y, d = 0.408) => {
    for (let j = 0; j < 3; j++) block(0, y + 0.213 * j, W, 0.216, TELA | [green, 0xfabe21, red][j], d, 0.24)
  }
  const cornice = (y, c) => {
    block(0, y, W, 0.164, c, 0.446, 0.413)
    block(0, y - 0.145, W, 0.127, c, 0.309, 0.31)
  }
  const lamp = { planetario: 4.97, farmacia: 5.54, fortaleza: -0.218, fotos: 2.931, entel: 3.11 }
  if (id in lamp) lantern(box, quad, lamp[id], 3.807, 1.013)
  if (['planetario', 'farmacia', 'defensoria', 'fortaleza', 'palacio', 'fotos'].includes(id)) {
    const service = {
      planetario: 2.091,
      farmacia: 5.314,
      defensoria: 1.835,
      fortaleza: -0.072,
      palacio: -0.143,
      fotos: 2.993,
    }
    wiring(box, quad, service[id], 4.276)
    for (let j = 0; j < 4; j++) {
      const at = (k, h) => [
        (k / 8 - 0.5) * W,
        4.438 + 0.041 * j - 0.166 * Math.sin((k * Math.PI) / 8) + h,
        0.485 + j * 0.019,
      ]
      for (let i = 0; i < 8; i++) quad(at(i, 0), at(i + 1, 0), at(i + 1, 0.021), at(i, 0.021), 0x2a2926)
    }
    // Losas cortas del coronamiento de cada local, con bajantes en las juntas.
    for (const k of [-1, 1]) block(k * (s - 0.076), H * 0.49, 0.071, H * 0.943, 0x958b7d, 0.263, 0.11)
  }
  block(0, H / 2, W, H, p.color, 0.092, 0.122)
  cornice(H - 0.076, p.color)
  if (id === 'pasaje' || id === 'coteorLado') {
    const ink = 0x315043,
      alley = id === 'pasaje' ? 8.61 : 9.21
    // Luminarias de tres globos de los dos pasajes peatonales.
    for (let l = 0; l < 3; l++) {
      const x = l * 7.64 - 2.416
      if (l !== 2) {
        const cx = x + 3.744,
          z = alley
        box(cx, 0.169, z, 2.72, 0.329, 1.608, 0xc3b9ab)
        box(cx, 0.359, z, 2.79, 0.092, 1.739, 0xddd5c1)
        box(cx, 0.405, z, 2.461, 0.068, 1.402, 0x645344)
        box(cx, 1.73, z, 0.145, 2.725, 0.157, 0x695143)
        for (let i = 0; i < 96; i++) {
          const a = i * 2.401,
            y = 2.568 + r() * 1.457
          const t = Math.sqrt(1 - (y - 3.3) ** 2)
          const x0 = cx + t * Math.sin(a) * r() * 1.338,
            z0 = z + t * Math.cos(a) * r() * 1.285
          const u = [0x546039, 0x6d7837, 0x677231, 0x82904b, 0x556432][i % 5]
          for (let j = 0; j < 7; j++) {
            const v = j * 0.898,
              h = y + r() * 0.475,
              dx = 0.179 * Math.cos(v),
              dz = 0.172 * Math.sin(v)
            quad(
              [x0 - dx, h - 0.109, z0 - dz],
              [x0 + dz, h - 0.076, z0 - dx],
              [x0 + dx, h + 0.079, z0 + dz],
              [x0 - dz, h + 0.131, z0 + dx],
              u,
            )
          }
        }
        for (let j = 0; j < 46; j++)
          box(
            cx + r() * 2.29 - 1.145,
            0.471,
            z + r() * 1.32 - 0.66,
            0.162,
            0.072 + r() * 0.185,
            0.161,
            j % 3 ? 0x6d743f : 0x9eaa51,
          )
      }
      box(x, 1.891, alley, 0.099, 3.748, 0.099, ink)
      for (const [y, b, h] of [
        [0.168, 0.288, 0.242],
        [0.394, 0.209, 0.289],
        [0.589, 0.154, 0.287],
        [2.39, 0.144, 0.097],
        [3.181, 0.181, 0.26],
      ])
        box(x, y, alley, b, h, b, ink)
      box(x, 3.167, alley, 0.099, 0.076, 1.238, ink)
      for (const dir of [-1, 0, 1]) {
        const y = dir === 0 ? 4.063 : 3.546,
          z = alley + dir * 0.559
        box(x, y - 0.297, z, 0.093, 0.184, 0.092, ink)
        box(x, y - 0.223, z, 0.213, 0.108, 0.211, ink)
        const pt = (i, j) => {
          const t = (Math.PI * i) / 5,
            k = (Math.PI * j) / 6
          return [
            x + 0.216 * Math.cos(t) * Math.sin(k),
            y + 0.216 * Math.cos(k),
            z + 0.216 * Math.sin(t) * Math.sin(k),
          ]
        }
        for (let i = 0; i < 10; i++)
          for (let j = 0; j < 6; j++)
            quad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), j < 3 ? 0xffffea : 0xd8ceb6)
      }
    }
  }
  if (id === 'planetario' || id === 'piedra') {
    block(0, 2.282, W, 4.56, 0x988c78, 0.124)
    for (let j = 0; j < 10; j++)
      for (let i = 0; i < 13; i++)
        pane(
          ((i - 6) * W) / 13,
          0.265 + j * 0.457,
          W / 13 - 0.023,
          0.435,
          PIEDRA | [0xc9b99d, 0xd5c6ab, 0xdbcbb0, 0xd0c4b1, 0xc6b29a, 0xdccdb8][Math.floor(r() * 6)],
          0.15,
        )
    // Cada sillar asoma con su canto alumbrado arriba y su sombra debajo.
    if (fino)
      for (let j = 0; j < 10; j++)
        for (let i = 0; i < 13; i++) {
          const x = ((i - 6) * W) / 13, y = 0.265 + j * 0.457, b = W / 13 - 0.023
          pane(x, y + 0.2, b, 0.034, PIEDRA | 0xeadfc9, 0.157)
          pane(x, y - 0.197, b, 0.04, PIEDRA | 0x9f917a, 0.157)
          pane(x - b / 2 + 0.017, y, 0.034, 0.435, PIEDRA | 0xb7a88e, 0.162)
        }
    cornice(4.59, white)
    for (let j = 0; j < 4; j++) {
      const x = ((j - 1.5) * W) / 4
      window(x, 6.527, 1.39, 2.345, 3, 0x9d886d)
      // Antepechos con esquinas redondeadas, remate de hierro y alfeizar.
      const edge = (i, h) => [
        -x + 0.871 * Math.sin(Math.PI * (i / 12 - 0.5)),
        h,
        0.128 + 0.499 * Math.sin((Math.PI * i) / 12),
      ]
      for (let k = 0; k < 12; k++) {
        for (const [y, h, c] of [
          [5.068, 0.591, p.color],
          [5.647, 0.059, 0xd9cbbb],
          [5.902, 0.041, iron],
        ]) {
          quad(edge(k, y), edge(k + 1, y), edge(k + 1, y + h), edge(k, y + h), c)
        }
        if (k % 2 === 1)
          quad(edge(k, 5.68), edge(k + 0.126, 5.68), edge(k + 0.126, 5.936), edge(k, 5.936), iron)
      }
      for (const t of [-1, 1]) block(x + 0.762 * t, 6.647, 0.079, 2.417, 0xc7baac, 0.287, 0.115)
    }
    for (let j = 0; j < 4; j++)
      shop(((j - 1.5) * W) / 4, j === 3 ? 1.57 : 2.203, j === 2 ? 'open' : 'closed', 3.043)
    if (id === 'planetario') {
      // Zócalo oscuro almohadillado, acceso azul y pendones Xiaomi / Samsung en 2022.
      block(0, 0.56, W, 1.12, 0x52575a, 0.14)
      for (const side of [-1, 1]) block(-s + 1.3 + side * 0.9, 1.85, 0.24, 3.1, 0x1877b8, 0.18)
      block(-s + 1.3, 3.22, 2.04, 0.34, 0x1877b8, 0.19)
      for (const [cx, bg, word] of [
        [-2.05, 0xe86b1a, 'XIAOMI'],
        [-2.72, 0x1e2124, 'SAMSUNG'],
      ]) {
        block(cx, 1.82, 0.54, 2.55, bg, 0.32, 0.08)
        for (let k = 0; k < word.length; k++)
          stencil(
            quad,
            word[k],
            word[k] === 'I' ? 0.075 : 0.28,
            0.24,
            (u, v) => [-cx - u, 2.86 - k * 0.32 + v, 0.34],
            white,
          )
      }
      // Las letras recortadas de la pizzería se ven desde el paseo.
      for (const d of [0.18, 0.246])
        stencil(quad, "BRAVO'S PIZZA", W * 0.849, 1.096, (a, t) => [-a + (d < 0.2 ? -0.064 : 0), 8.639 + t + (d < 0.2 ? -0.093 : 0), d], d < 0.2 ? 0x46382d : 0xb35242)
      sign(-3.632, 3.962, 4.026, 0.501, 'EL PLANETARIO', 0xb5aaa0, 0x495b65)
      sign(-4.177, 3.223, 2.819, 0.831, 'CASA EN VENTA', white, iron)
      tablero(1.4, 3.62, 3.3, 0.95, 0.385)
      tablero(1.55, 2.975, 1.7, 0.31, 0.285)
      tablero(5.367, 2.95, 0.42, 1.25, 0.37)
      shop(4.071, 1.5, 'closed', 2.5)
      bladesign(4.15, 4.25, 1.35, 0.52, 'TEO DISENOS', 0x2f3b44, 0xf2c94c)
      parasol(box, quad, 3.963, 1.237, 2.109, 0xd47782, 0xb55d6b)
      toldo(1.75, 2.5, 3.1, 1.15, 0xe9e7e0, 0xf4f3ee, 'tigo', 0x2350a8)
      capota(4.071, 2.69, 0.9, 0xd58c84, 0xe2a49b, 0xf1ece2, "Bravo's Pizza", 0xb5423c, { falda: 0.27 })
      for (const j of [2, 3]) {
        const a = ((j - 1.5) * W) / 4
        box(-a, 6.469, 0.552, 0.03, 2.028, 0.035, 0x64605b)
        for (let k = 0; k < 3; k++) {
          const p = (t, h) => [
            -a - 0.798 * t,
            7.33 - k * 0.253 - 0.549 * t + h,
            0.555 + 0.172 * Math.sin(5 * t),
          ]
          for (let i = 0; i < 6; i++)
            quad(
              p(i / 6, 0),
              p((i + 1) / 6, 0),
              p((i + 1) / 6, -0.26),
              p(i / 6, -0.26),
              j === 2 ? 0x8e2a34 : [red, 0xebb542, green][k],
            )
        }
      }
    }
    return
  }
  if (id === 'vidriera') {
    block(-s + 1.86, H / 2, 3.72, H, 0xbf5744, 0.122)
    // Columna azul almohadillada junto al acceso oeste de Soria Galvarro y letrero El Negrito.
    block(-s + 0.34, 2.2, 0.68, 4.2, 0x1877b8, 0.22, 0.16)
    for (let k = 0; k < 7; k++) block(-s + 0.14, 0.38 + k * 0.56, 0.28, 0.26, white, 0.26, 0.08)
    bladesign(-s + 2.85, 4.35, 1.35, 0.62, 'EL NEGRITO', 0x2e8555, 0xe84838)
    shop(-s + 1.83, 2.834)
    capota(-s + 1.85, 2.98, 1.62, 0xc9665c, 0x2f8a5c, 0x1f7a4a, 'El Negrito', 0xf3e3b4, { falda: 0.33, gajo: 2, alza: 0.46 }, 1.15)
    tablero(-s + 1.86, 4.659, 3.378, 1.345, 0.385)
    for (let j = 0; j < 4; j++) window(-s + 1.83, 6.62 + 4.317 * j, 2.58, 2.197, 4, 0x9c493d)
    const x = 1.86,
      b = W - 3.72
    // Vestíbulo alto: vidrio sin cortinas, perfilería y mostrador curvo.
    block(x, 3.326, b - 0.112, 6.328, 0x3c4b46, 0.206)
    for (let k = 0; k < 8; k++) {
      const a = x + ((k - 3.5) * b) / 8
      pane(a, 3.272, b / 8 - 0.016, 6.09, [0x485358, 0x435352, 0x3a4848, 0x3c4842][k % 4], 0.222)
      pane(a, 5.68, b / 8 - 0.027, 1.376, 0x637369, 0.226)
      block(a - b / 16, 3.22, 0.019, 6.165, 0x727a76, 0.251, 0.042)
    }
    for (const y of [1.181, 2.287, 3.528, 4.942, 5.54])
      pane(x, y, b - 0.107, y === 2.287 ? 0.084 : 0.027, 0xb3b7b5, 0.252)
    for (const dir of [-1, 1]) {
      const a = x + dir * b * 0.269
      pane(a, 3.161, 1.127, 1.211, 0xe0d8c9, 0.277)
      cockade(quad, -a, 3.251, 0.312, 0.417)
      for (let i = 0; i < 14; i++) {
        const p = (j, h) => [
          -a + 0.217 * Math.cos((j * Math.PI) / 7),
          h,
          0.458 + 0.217 * Math.sin((j * Math.PI) / 7),
        ]
        quad(
          p(i, 0.146),
          p(i + 1, 0.146),
          p(i + 1, 6.61),
          p(i, 6.61),
          PULIDO | [0x2b2d30, 0x33363a, 0x3f4347, 0x34373b, 0x27292c, 0x2e3033, 0x383b3f][i % 7],
        )
      }
    }
    for (let j = 0; j < 4; j++) {
      const h = 6.76 + j * 4.06
      block(x, h, b, 0.329, red, 0.81, 0.82)
      window(x, h + 1.914, b - 0.714, 2.823, 7, 0xa6a29e, 0x667579)
      for (let k = 0; k < 4; k++) pane(x, h + 1.357 + k * 0.127, b - 0.458, 0.041, 0xdbded2, 0.592)
    }
    block(x, 0.536, 2.32, 0.84, CHAPA | red, 0.784, 0.507)
    block(x, 1.07, 2.31, 0.342, 0xe7e3de, 0.673, 0.391)
    for (let j = 0; j < 3; j++) block(x, 1.006 + j * 0.107, 2.308, 0.031, 0xacaeaa, 0.739, 0.076)
    for (const a of [-0.892, 0.891]) block(x + a, 1.82, 0.031, 2.298, 0xbbc1c0, 0.655, 0.031)
    capota(x, 2.852, 1.093, 0xb52631, 0xd82f39)
    for (let k = -3; k <= 3; k++) block(x + k * 0.964, 6.594, 0.137, 0.021, 0xffefc2, 0.695, 0.109)
    return
  }
  if (['farmacia', 'defensoria', 'fortaleza', 'palacio', 'fotos', 'fotosRetorno'].includes(id)) {
    const old = ['farmacia', 'defensoria'].includes(id),
      foto = id.startsWith('fotos')
    const trim = old ? 0x706c62 : 0x715041
    block(0, 2.049, W, 4.08, old ? 0x565956 : 0xbeb09e, 0.139)
    cornice(4.117, old ? 0x75685d : 0xd4cdbd)
    const count = old ? 3 : foto ? 3 : id === 'fortaleza' ? 3 : 4
    for (let j = 0; j < count; j++) {
      const x = W * ((j + 0.5) / count - 0.5)
      const carved = old || (id === 'fortaleza' && j === 0)
      window(
        x,
        5.728,
        carved ? 1.238 : foto ? 2.564 : 1.714,
        carved ? 2.349 : 1.621,
        carved ? 2 : foto ? 5 : 3,
        carved ? 0x706c62 : trim,
        0x90847a,
      )
      if (carved) {
        block(x, 4.414, 1.759, 0.17, trim, 0.545, 0.582)
        for (let k = -4; k <= 4; k++) {
          block(x + 0.191 * k, 4.824, 0.074, 0.791, trim, 0.502, 0.101)
          pane(x + 0.191 * k, 4.88, 0.124, 0.35, trim, 0.514)
        }
        block(x, 5.226, 1.71, 0.084, trim, 0.563, 0.127)
        for (const a of [-0.711, 0.711]) block(x + a, 5.704, 0.122, 2.61, trim, 0.327, 0.128)
        for (let k = 0; k < 4; k++) pane(x, 5.271 + 0.357 * k, 1.204, 0.036, 0x594e47, 0.303)
      }
    }
    if (id === 'farmacia') {
      for (const x of [-3.22, 0, 3.22]) shop(x, 2.145)
      tablero(0, 3.429, 9.974, 0.989, 0.385)
      tablero(-1.61, 2.3, 0.36, 0.58, 0.185)
      bladesign(-2.4, 4.32, 1.48, 0.58, 'SANTA MARTA', 0x1e86c8, white)
      for (const a of [-3.22, 0, 3.22]) {
        // Rejas plegadas a los dos lados: tablillas en zigzag y sus tijeras.
        for (const k of [-1, 1]) {
          for (let i = 0; i < 7; i++) block(a + k * (1.1 + i * 0.047), 1.55, 0.03, 2.72, CHAPA | (i % 2 ? 0x6d7276 : 0x868c90), i % 2 ? 0.33 : 0.372, 0.05)
          if (fino) for (let i = 0; i < 9; i++) line(a + k * 1.09, 0.32 + i * 0.29, a + k * 1.39, 0.5 + i * 0.29, HIERRO | 0x565b5f, 0.379, 0.018)
        }
      }
      block(0, 5.726, 0.047, 2.927, 0x76553c, 0.672, 0.048)
      for (let i = 0; i < 3; i++)
        quad(
          [0.045 + i * 0.12, 6.962, 0.685],
          [0.165 + i * 0.12, 6.962, 0.685],
          [0.489 + i * 0.143, 5.079, 0.813],
          [0.346 + i * 0.143, 5.042, 0.813],
          [red, 0xe1bd43, green][i],
        )
    } else if (id === 'defensoria') {
      shop(-4.31, 2.31)
      // Reja plegable corrida sobre la vitrina, como en la foto.
      for (let i = 0; i < (fino ? 26 : 13); i++) {
        const a = -4.31 + ((i + 0.5) / (fino ? 26 : 13) - 0.5) * 2.24
        block(a, 1.5, 0.03, 2.62, CHAPA | (i % 2 ? 0x6d7276 : 0x868c90), i % 2 ? 0.335 : 0.372, 0.022)
      }
      for (const h of [0.5, 1.45, 2.4]) block(-4.31, h, 2.26, 0.035, CHAPA | 0x5b6064, 0.38, 0.02)
      shop(-0.345, 1.453, 'dark')
      shop(3.57, 2.957, 'glass')
      tablero(-0.332, 3.113, 2.242, 1.046, 0.377)
      // Escalera que sube en sombra, con su pasamanos.
      for (let j = 0; j < 12; j++) {
        const y = 0.17 + j * 0.155, b = 1.4 - j * 0.052
        pane(-0.345, y + 0.05, b, 0.1, PIEDRA | tono(0x8a8076, 1 - j * 0.06), 0.27 + j * 0.0005)
        pane(-0.345, y + 0.126, b, 0.05, PIEDRA | tono(0xb9ada0, 1 - j * 0.06), 0.27 + j * 0.0005)
      }
      line(0.33, 0.95, -0.02, 2.35, HIERRO | 0x8c6a3c, 0.29, 0.035)
      // Pendón morado junto a la puerta: franjas verdes, sin leyenda legible.
      block(-0.9, 1.22, 0.3, 1.86, TELA | 0x5b2f7a, 0.35, 0.02)
      for (let j = 0; j < 9; j++) pane(-0.9 + (j % 2 ? 0.02 : -0.03), 0.5 + j * 0.17, 0.2 - (j % 3) * 0.03, 0.05, TELA | (j % 4 === 3 ? 0xe9e4d8 : 0x3fae6a), 0.357)
      // Aviso blanco de orla azul con las manos de colores al pie.
      block(0.94, 1.5, 0.98, 0.68, CARTEL | 0x2b4fa0, 0.2, 0.05)
      pane(0.94, 1.5, 0.94, 0.64, CARTEL | 0xf3f2ec, 0.206)
      for (let k = 0; k < 5; k++) pane(0.72 + k * 0.11, 1.255, 0.085, 0.1, [0xc23a34, 0x2d6fb0, 0xf3f2ec, 0xc23a34, 0x2d6fb0][k], 0.212)
      for (let k = 0; k < 3; k++) pane(0.9, 1.62 - k * 0.07, 0.5 - k * 0.12, 0.018, 0x5a6a86, 0.212)
      tablero(3.938, 3.587, 3.764, 1.171, 0.385)
      bladesign(3.6, 4.48, 1.45, 0.72, 'Fortaleza', 0x1d58a8, white)
      bladesign(-2.84, 4.27, 0.948, 0.736, 'FARMACIA', white, red)
    } else if (id === 'fortaleza') {
      shop(-4.138, 2.064)
      shop(-1.437, 1.754, 'glass')
      sign(-3.107, 3.567, 5.297, 1.038, 'SEGUROS', 0x1b3980)
      block(-2.936, 2.021, 5.865, 4.011, 0x505655, 0.186)
      block(1.623, 1.967, 3.166, 3.935, 0x23467b, 0.178)
      shop(1.606, 1.384, 'timber')
      sign(1.611, 3.194, 1.514, 0.629, 'TIGO', blue)
      shop(4.244, 2.106, 'grate')
    } else if (id === 'palacio') {
      block(-1.511, 1.991, 3.22, 3.961, 0x2e4670, 0.182)
      shop(-4.36, 2.303)
      shop(-1.486, 1.411)
      shop(2.104, 2.565)
      shop(4.773, 1.548, 'closed')
      sign(-1.501, 2.934, 1.728, 0.489, 'PLASTIFICADO', white, red)
      bladesign(-2.139, 3.658, 1.041, 0.799, 'ZERMAT', red, white)
      sign(2.371, 3.61, 3.534, 0.691, 'ENTEL', white, blue)
      block(2.359, 2.978, 3.241, 0.525, white, 0.401)
      for (let i = 0; i < 10; i++)
        stencil(
          quad,
          'EL PALACIO'[i],
          0.234,
          0.353,
          (u, v) => [-0.962 - i * 0.311 - u, 2.989 + v, 0.409],
          [red, 0xe4782a, 0xe1ba2c, 0x40835c][i % 4],
        )
      for (const s of [-1, 1]) block(2.097 + s * 1.306, 1.437, 0.133, 2.566, red, 0.429, 0.071)
      for (let i = 0; i < 3; i++) block(2.097, 2.651 - i * 0.072, 2.62, 0.047, 0xcc4138, 0.423, 0.094)
      for (let j = 0; j < 33; j++)
        pane(
          (j % 2 ? -2.589 : -0.439) + r() * 0.34,
          0.532 + r() * 2.007,
          0.211,
          0.235,
          [0xe9ad46, 0x5298ac, 0xeccbbb, 0xcd4c52][j % 4],
          0.284,
        )
    } else {
      for (const x of [-4.173, -1.32, 1.541, 4.26]) shop(x, 2.219, x === -1.32 ? 'open' : 'closed')
      if (id === 'fotos') {
        block(-4.316, 3.102, 2.781, 0.59, white, 0.393)
        for (let i = 0; i < 7; i++)
          stencil(
            quad,
            'CELULAR'[i],
            0.269,
            0.377,
            (a, b) => [5.367 - i * 0.347 - a, 3.089 + b + 0.05 * Math.sin(i), 0.404],
            [red, 0xd78836, 0xf2b533, green, 0x255479][i % 5],
          )
        for (let k = -9; k <= 9; k++) {
          const b = Math.sqrt(1 - (k / 10) ** 2)
          pane(-4.173, 1.517 + k * 0.068, 1.479 * b, 0.061, k > 2 ? 0xdf6938 : 0xbb2f32, 0.279)
        }
        stencil(quad, 'MOVIL', 1.047, 0.268, (a, b) => [4.173 - a, 1.478 + b, 0.285], white)
        block(-1.307, 3.681, 3.542, 1.104, white, 0.447, 0.112)
        stencil(quad, 'FUJICOLOR', 2.693, 0.298, (u, v) => [1.073 - u, 3.959 + v, 0.459], red)
        for (let i = 0; i < 3; i++)
          pane(-2.557 + i * 0.956, 3.553, 0.366, 0.194, [red, 0xe3a23e, 0xa03526][i], 0.461)
        for (const y of [3.393, 3.737]) pane(-1.307, y, 3.529, 0.028, green, 0.463)
        stencil(
          quad,
          'REVELADO FOTOS AMPLIACIONES',
          3.151,
          0.116,
          (u, v) => [1.307 - u, 3.252 + v, 0.459],
          iron,
        )
        sign(-1.326, 2.958, 2.34, 0.329, 'FOTO EXPRESS', white, red)
        for (const s of [-1, 1])
          for (let j = 0; j < 4; j++) {
            const a = -1.32 + s * 0.846,
              h = 0.562 + j * 0.536
            pane(a, h, 0.592, 0.517, white, 0.372)
            pane(a, h, 0.524, 0.462, [0x937a6d, 0x936154, 0x60727c, 0x87768f][j], 0.384)
            pane(a, h + 0.047, 0.128, 0.167, 0xcca187, 0.389)
            pane(a, h - 0.102, 0.252, 0.157, j % 2 ? 0x354143 : 0xe0d4c6, 0.391)
          }
        sign(2.921, 3.336, 3.701, 0.752, 'FOTOGRAFIA', 0xe9c65a, iron)
      }
    }
    return
  }
  if (id === 'cristal') {
    for (let j = 0; j < 3; j++) {
      const x = ((j - 1) * W) / 3
      const d = 0.351 + 0.138 * (j % 2)
      block(x, 9.211, W / 3 - 0.07, 12.118, 0x122d45, d, 0.378)
      for (let k = 0; k < 6; k++) {
        pane(
          x,
          4.204 + k * 1.994,
          W / 3 - 0.123,
          1.949,
          [0x213645, 0x273b49, 0x1e3c51, 0x355f80, 0x436d8d, 0x4e738e][k],
          d + 0.005,
        )
        pane(x - W * 0.121, 4.2 + k * 1.994, W * 0.03, 1.947, k < 3 ? 0x365367 : 0x6a88a5, d + 0.012)
      }
      block(x - W / 6, 9.301, 0.129, 12.291, 0xa7b0a9, d + 0.038, 0.207)
    }
    shop(0, W * 0.79, 'glass')
    return
  }
  if (id === 'multicentro' || id === 'entel') {
    const turn = id === 'multicentro',
      silver = 0xb9b8b1
    const main = turn ? W : W - 2.414,
      X = turn ? 0 : 1.207
    block(0, 5.01, W, 9.891, 0x555a58, 0.15)
    for (let i = 0; i < 10; i++) {
      const a = X + main * ((i + 0.5) / 10 - 0.5)
      pane(a, 6.523, main / 10 - 0.037, 5.31, [0x686563, 0x796f63, 0x5d6566, 0x5b5450][i % 4], 0.167)
      for (let j = 0; j < 6; j++)
        pane(a + (main / 10) * ((j + 0.5) / 6 - 0.5), 6.49, 0.024, 5.387, 0x3d4040, 0.173)
      block(a - main / 20, 6.51, 0.047, 5.457, silver, 0.218, 0.107)
      for (const y of [4.843, 6.429, 8.077]) pane(a, y, main / 10, 0.038, silver, 0.227)
    }
    for (const x of [-1, 0, 1]) shop(X + x * main * 0.322, main * 0.296, 'glass', 3.239)
    if (!turn) {
      window(-s + 1.204, 4.711, 2.255, 9.077, 3, silver, 0x405061)
      shop(-s + 1.207, 1.956, 'dark', 3.36)
      const x = -s + 1.207
      block(x, 4.663, 2.095, 9.145, 0xe0dcd2, 0.334, 0.126)
      block(x, 1.437, 1.591, 2.583, 0x30574e, 0.359, 0.145)
      block(x, 1.242, 1.098, 2.207, 0x292e2d, 0.467, 0.173)
      sign(x, 2.653, 1.873, 0.419, 'MERCANTIL', 0x135342, white, 0.587)
      block(x, 1.258, 0.886, 1.581, 0x858887, 0.574, 0.221)
      pane(x, 1.631, 0.597, 0.402, 0x1e393c, 0.588)
      pane(x, 1.648, 0.456, 0.257, 0x76a399, 0.596)
      block(x, 1.257, 0.529, 0.079, iron, 0.671, 0.099)
      for (const h of [0.829, 0.931]) pane(x, h, 0.51, 0.061, 0x3a3941, 0.589)
      const door = x + 2.186
      window(door, 5.881, 2.039, 6.488, 3, silver, 0x425760, 0.414)
      for (const a of [-1, 1]) {
        window(door + a * 0.456, 1.786, 0.86, 3.042, 1, silver, 0x454744, 0.424)
        block(door + a * 0.096, 1.633, 0.036, 0.616, silver, 0.535, 0.063)
      }
      for (let j = 0; j < 3; j++)
        block(door, 0.139 + j * 0.061, 2.087, 0.091, silver, 0.863 - j * 0.134, 0.452)
      cockade(quad, -door, 2.543, 0.476, 0.116)
    }
    for (let j = 0; j < 3; j++)
      block(X, 3.499 + j * 0.256, main, 0.255, [green, 0xfac72b, red][j], 0.354, 0.235)
    // Franja tricolor superior en el remate de Multicentro y paño azul Entel en la esquina.
    for (let j = 0; j < 3; j++)
      block(0, 13.78 - j * 0.31, W, 0.3, [red, 0xfac72b, green][j], 1.18, 1.29)
    if (turn) {
      sign(0.751, 3.848, 5.163, 0.882, 'MULTICENTRO', white, 0x2386ae)
    } else {
      block(s - 1.35, 6.4, 2.7, 6.2, 0x0077c8, 0.25, 0.22)
      tablero(s - 1.35, 7.6, 2.3, 0.72, 0.357)
    }
    if (!turn) {
      const a = s - 0.948
      block(a, 0.731, 1.393, 1.235, 0xe6dfce, 0.978, 0.684)
      block(a, 1.649, 1.291, 0.776, 0x416076, 0.936, 0.631)
      for (const t of [-1, 1]) block(a + t * 0.626, 1.721, 0.058, 1.085, white, 1.043, 0.061)
      block(a, 2.213, 1.548, 0.109, white, 1.088, 0.857)
    }
    for (const y of [9.431, 13.945]) block(0, y, W, 0.41, p.color, 1.122, 1.269)
    window(0, 11.651, W - 0.453, 2.181, 12, p.color, 0x746963)
    for (let j = 0; j <= 12; j++)
      block((W - 0.338) * (j / 12 - 0.5), 11.69, 0.113, 3.955, p.color, 0.464, 0.366)
    if (!turn) {
      for (let j = 0; j < 3; j++) {
        const x = 1.32 + j * 0.771
        block(x, 3.632, 0.052, 7.118, 0x77726b, 0.729, 0.052)
        for (let k = 0; k < 8; k++) {
          const t = 6.98 - k * 0.265,
            z = 0.732 + 0.121 * Math.sin(k * 0.97 + j)
          for (let l = 0; l < 3; l++) {
            const xx = -x - 0.162 * l - 0.036 * k
            quad(
              [xx, t, z],
              [xx - 0.16, t, z],
              [xx - 0.195, t - 0.267, z + 0.074],
              [xx - 0.035, t - 0.267, z + 0.074],
              j === 1
                ? [red, 0xf0bc24, green][l]
                : j === 2
                  ? 0x952737
                  : [0xb43132, 0xd8903a, 0x455b8a, 0x63883f][(l + k) % 4],
            )
          }
        }
      }
    }
    return
  }
  if (id === 'coteor' || id === 'coteorLado') {
    const side = id === 'coteorLado'
    for (let j = 0; j < 3; j++) {
      const y = 4.875 + j * 2.754
      window(0, y, W - 0.228, 2.632, 10, 0x34536a, 0x494b52)
      for (let k = 0; k < 10; k++) {
        const x = ((k - 4.5) * (W - 0.228)) / 10
        pane(
          x,
          y + 0.03,
          (W - 0.228) / 10 - 0.036,
          2.585,
          [0x635549, 0x5e534b, 0x50483f, 0x49453f, 0x674e42][(k + j) % 5],
          0.255,
        )
        pane(x, y + 0.512, (W - 0.228) / 10, 0.031, 0x303139, 0.266)
        if (j === 0)
          pane(x, y + 0.302, (W - 0.228) / 10 - 0.047, 0.224, k < 5 ? 0x615957 : 0x72675d, 0.268)
      }
      block(0, y + 1.326, W, 0.146, 0x245b7d, 0.412, 0.4)
    }
    block(0, 11.822, W, 1.567, p.color, 0.334, 0.33)
    if (side) {
      for (const x of [-W * 0.31, -0.03, W * 0.295])
        block(x, 6.962, 0.516, 13.827, 0x1569b8, 0.731, 0.758)
      // Revestimiento azul eléctrico del pasaje Coteor en planta baja.
      block(0, 1.55, W, 3.1, 0x1468b4, 0.22, 0.16)
      shop(0, W * 0.713, 'dark')
      for (let i = 0; i < 3; i++) {
        for (let k = 0; k < 16; k++) {
          const point = (j, h) => [
            W * (j / 16 - 0.5),
            3.091 + 0.126 * i - 0.34 * Math.abs(Math.sin((j * Math.PI) / 8)) + h,
            0.705 + 0.092 * Math.abs(Math.sin((j * Math.PI) / 8)),
          ]
          quad(
            point(k, 0),
            point(k + 1, 0),
            point(k + 1, 0.132),
            point(k, 0.132),
            [green, 0xe9c53f, red][i],
          )
        }
      }
    } else {
      shop(-3.414, 2.792)
      shop(0.059, 3.222, 'grate')
      shop(3.389, 2.876, 'grate')
      tricolor(2.993)
      for (let k = 0; k < 10; k++) {
        const a = ((k - 4.5) * (W - 0.228)) / 10
        pane(a, 4.227, 0.968, 1.16, [0x72645a, 0x746951, 0x8e8270, 0x938c7f][k % 4], 0.282)
        pane(a, 4.11, 0.572, 0.789, k % 3 === 1 ? 0x3d3834 : 0x54443d, 0.287)
        pane(a, 4.641, 0.717, 0.041, 0x433f36, 0.291)
        pane(a, 5.637, 0.974, 1.348, k < 4 ? 0x39536a : 0x66605a, 0.279)
        pane(a, 4.95, 1.02, 0.036, 0x20343a, 0.292)
      }
      for (let j = 0; j < 2; j++) pane(0, 5.881 + j * 0.319, W, 0.056, 0x30566b, 0.299)
      bladesign(-s + 0.862, 8.792, 1.747, 1.027, 'COTEOR', 0x1c365c, white)
    }
    return
  }
  if (id === 'cns') {
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * W * 0.309
      block(x, 1.721, W * 0.262, 3.212, VIDRIO | 0x33312e, 0.203)
      pane(x, 2.903, W * 0.258, 0.494, VIDRIO | 0x484743, 0.215)
      const disk = (a, d) => [
        -x + d * Math.cos((a * Math.PI) / 12),
        2.207 + d * Math.sin((a * Math.PI) / 12),
        0.223,
      ]
      for (let i = 0; i < 24; i++)
        quad(disk(i, 0.387), disk(i + 1, 0.387), disk(i + 1, 0.366), disk(i, 0.366), 0xb49c6a)
      stencil(quad, 'CNS', 0.561, 0.287, (a, y) => [-x - a, 2.207 + y, 0.227], 0xb49c6a)
    }
    for (const y of [5.557, 8.956, 12.576]) {
      for (const x of [-3.327, 3.327]) window(x, y, 3.678, 1.77, 4, 0x245950, 0x405453)
      for (const x of [-0.615, 0.615]) window(x, y, 0.782, 1.767, 1, 0x285751)
      cornice(y - 1.547, 0xdfded2)
    }
    block(0, 4.42, W, 0.246, white, 0.899, 0.884)
    for (let j = 0; j < 36; j++) block(((j - 17.5) * W) / 36, 4.97, 0.028, 0.986, HIERRO | 0x1f504c, 0.873, 0.042)
    for (let i = 0; i < 3; i++) {
      const x = ((i - 1) * W) / 3
      block(x, 4.984, W / 3 - 0.026, 1.032, CARTEL | (i === 1 ? 0x733c69 : 0x8f4c77), 0.933, 0.032)
      for (const [txt, y, h] of [
        [i === 0 ? 'LEY 348' : i === 1 ? 'DENUNCIA' : 'NADA JUSTIFICA', 5.161, 0.317],
        [i === 0 ? 'LIBRES DE VIOLENCIA' : i === 1 ? 'FELCV' : 'LA VIOLENCIA', 4.78, 0.229],
      ])
        stencil(quad, txt, 2.938, h, (a, b) => [-x - a, y + b, 0.949], white)
    }
    return
  }
  if (id === 'gonzales') {
    const burgundy = 0x9e4345
    for (const x of [-3.938, -1.367, 1.267, 3.844]) {
      const viva = x > 0
      block(x, 2.331, 2.553, 4.553, PULIDO | 0x262324, 0.31)
      window(x, 3.71, 2.314, 1.631, 4, iron, 0x655849, 0.349)
      if (viva) {
        shop(x, 2.363, 'grate')
        sign(x, 3.701, 2.302, 1.107, 'VIVA', 0xebe9de, 0x85a837, 0.41)
        block(x, 1.443, 2.35, 2.531, PERSIANA | 0xabc079, 0.342, 0.056)
        for (let j = 0; j < 12; j++)
          for (let k = 0; k < 5; k++) {
            const a = x - 1.126 + j * 0.184,
              y = 0.222 + k * 0.497
            for (const t of [-1, 1])
              line(a + 0.092 * (1 - t), y, a + 0.092 * (1 + t), y + 0.497, HIERRO | 0xe9e7d8, 0.359, 0.027)
          }
      } else {
        for (let k = 0; k < 17; k++)
          pane(x + (k - 8) * 0.139, 1.438, 0.138, 2.591, CHAPA | (k % 2 ? 0xc4b2ab : 0x8e4349), 0.347)
        sign(
          x,
          1.459,
          x < -2 ? 1.713 : 1.055,
          x < -2 ? 1.124 : 0.618,
          x < -2 ? 'BISA' : 'SEGUROS',
          white,
          burgundy,
        )
      }
    }
    for (let j = 0; j < 4; j++) {
      const h = 4.837 + j * 3.261
      for (const dir of [-1, 1]) {
        const xp = dir * W * 0.251,
          d = dir > 0 ? 0.789 : 0.976
        block(xp, h, W * 0.501, 0.681, white, d, d + 0.03)
        for (const v of [-1, 1]) pane(xp, h + 0.31 * v, W * 0.5, 0.062, burgundy, d + 0.008)
        block(xp, h + 1.591, W * 0.491, 2.514, VIDRIO | 0x353a40, d - 0.138, d - 0.132)
        for (let k = 0; k < 33; k++) {
          const a = xp + (k - 16) * W * 0.0148
          pane(a, h + 1.623, 0.064, 2.454, VIDRIO | (k % 5 === 3 ? 0x494849 : 0x413e3e), d - 0.124)
        }
      }
    }
    stencil(quad, 'EDIF GONZALES', 4.584, 0.385, (a, b) => [2.812 - a, 4.847 + b, 0.998], 0x656060)
    return
  }
  if (id === 'asfi' || id === 'pizzeria') {
    const side = id === 'pizzeria'
    block(0, 1.906, W, 3.827, 0xbab3ab, 0.143)
    for (let j = 0; j < 6; j++) pane(0, 0.179 + j * 0.631, W, 0.014, 0x968e87, 0.152)
    for (let i = 0; i < 4; i++) {
      const y = 5.479 + i * 3.259
      for (let k = 0; k < 4; k++) {
        const x = (k - 1.5) * W * 0.247
        window(x, y, side ? 2.074 : 1.796, 1.634, 3, side ? 0x604b3d : 0x777877)
        if (side) block(x - W * 0.113, y, 0.316, 3.284, ochre, 0.41, 0.308)
      }
    }
    for (let k = 0; k < 4; k++) {
      const x = (k - 1.5) * W * 0.237
      shop(x, 1.78, side ? 'dark' : 'grate')
    }
    if (side) {
      sign(3.439, 3.357, 3.946, 0.884, 'PIZZERIA D SERGIOS', white, red)
      sign(3.438, 2.771, 1.61, 0.373, 'HUARI', 0x412c29, 0xd8bb68)
      block(4.876, 7.862, 0.042, 5.523, iron, 0.514, 0.062)
      for (let j = 0; j < 3; j++)
        block(4.211, 9.469 - j * 0.736, 1.361, 0.726, [red, 0xf1b42c, green][j], 0.569, 0.055)
    } else {
      bladesign(4.718, 4.588, 2.271, 0.993, 'HUARI', white, red)
      sign(0.476, 6.783, 5.832, 0.72, 'ASFI   SISTEMA FINANCIERO', 0xede6d8, 0x35474d)
    }
    return
  }
  if (id === 'camaraComercio') {
    // Edificio Cámara de Comercio de Oruro y agencia Credinform (Pasaje Guachalla).
    block(0, 2.1, W, 4.2, 0xbab2a3, 0.16)
    for (let j = 0; j < 6; j++) pane(0, 0.24 + j * 0.65, W, 0.018, 0x9b9387, 0.175)
    // Tienda / vitrina con reja a la izquierda, acceso principal al centro y agencia Credinform hacia la plaza.
    shop(-3.55, 2.35, 'grate', 2.68)
    shop(-0.3, 2.3, 'glass', 2.88)
    shop(3.45, 2.25, 'glass', 2.74)
    sign(-1.18, 3.68, 5.65, 0.58, 'CAMARA DE COMERCIO DE ORURO', 0xe1d8c6, 0x3b3732, 0.36)
    // Letrero institucional Credinform en el ángulo hacia el Monumento a la Mujer.
    sign(3.52, 3.62, 2.35, 0.68, 'CREDINFORM', 0x1b467a, white, 0.4)
    block(3.52, 3.24, 2.35, 0.09, 0xd8a832, 0.41, 0.08)
    cornice(4.32, 0xded5c4)
    for (let i = 0; i < 3; i++) {
      const y = 6.08 + i * 3.12
      for (let k = 0; k < 4; k++) {
        const x = (k - 1.5) * W * 0.238
        window(x, y, 1.84, 1.72, 3, 0xf0ece2, 0x5d6466)
      }
      for (let k = 0; k <= 4; k++) {
        const px = (k - 2) * W * 0.242
        block(px, y, 0.32, 3.1, 0xe7dec9, 0.32, 0.24)
      }
      cornice(y + 1.56, 0xede5d4)
    }
    return
  }
  // Ala de rejas en el pasaje, frente a la pizzería.
  block(0, 1.698, W, 3.336, 0xb6afa4, 0.214)
  for (let j = 0; j < 5; j++) {
    const x = ((j - 2) * W) / 5
    window(x, 6.322, 1.092, 5.272, 3, 0x395350)
    window(x, 9.931, 1.152, 1.219, 3, 0x59534c)
    if (j !== 1) window(x, 2.172, 1.156, 0.618, 3, 0x535651)
    else shop(x, 1.372, 'timber', 2.692)
  }
}
