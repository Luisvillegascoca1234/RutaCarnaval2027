import { ventana } from './carpinteria'
import {
  lados, cal, hierro, tinte, pano, caja, zocalo, vano, hoja, recuadro, medioPunto, letrero, banderaBolivia, faldon,
} from './piezasBolivarEste'

// Fachadas de Washington (Bolívar–Adolfo Mier) y de Adolfo Mier
// (Washington–Presidente Montes), más la esquina de ladrillo de enfrente.
// Medidas sobre los alzados rectificados de las panorámicas de agosto de
// 2015: `a` va de izquierda a derecha mirando desde la calle. De la caminata
// filmada más reciente quedan la agencia BoA y su toldo, la cruz de la
// clínica, la planta baja azul del colegio y los paneles de Presidente Montes.
const verde = 0x7aa67c, cremaVerde = 0xe6d5a6, negro = 0x33363b
const madera = 0x8a5a34, granito = 0x3a3f44, morado = 0x6a4a4c

// Acera oeste ───────────────────────────────────────────────────────────

// Costado de Washington de la casona de las tres plantas: columnas blancas,
// impostas corridas, frontones en zigzag y el portón de garaje.
function naranjaWashington(g, detalle) {
  const { W, H, box, band, round } = g
  const marco = 0x5b2f2a
  if (!detalle) {
    pano(g, 0, W, 0.05, 1.05, 0xdd8848)
    zocalo(g, 0.32, 0xa79d8f, 'piedra', 0.03)
    for (const y of [3.15, 6.05]) {
      band(y, 0.12, 0.3, cal)
      band(y - 0.14, 0.18, 0.18, 0xe9e3d4)
    }
    caja(g, 0, W, H - 0.16, H + 0.1, 0, 0.8, 0x7f4a3e)
    caja(g, 0, W, H - 0.62, H - 0.16, 0, 0.28, 0xeae4d6)
    for (const x of [0.28, 3.1, 6.2, 9.7, 14.7, W - 0.2]) {
      round(x, 0.35, H - 0.6, 0.06, 0.17, cal, 0.15, 10)
      for (const y of [0.4, 2.79, 3.4, 5.69, 6.3]) box(x, y, 0.12, 0.46, 0.16, 0.36, cal)
    }
  }
  const zigzag = (x, m, y) => {
    g.line(x - m, y, x, y + 0.26, 0.16, 0.1, cal)
    g.line(x, y + 0.26, x + m, y, 0.16, 0.1, cal)
  }
  for (const x of [1.6, 4.65, 7.95, 11.2, 13.1, 16.6]) for (const [y0, y1] of [[1.18, 2.3], [3.95, 5.05], [6.95, 8.1]]) {
    if (x === 7.95 && y0 < 2) continue
    vano(g, detalle, x - 0.6, x + 0.6, y0, y1, marco, { tile: 'cortina', reja: y0 < 2 ? 0x3d2a26 : undefined, hojas: 3 })
    if (detalle) continue
    if (y0 < 6 || x > 4) recuadro(g, x - 0.6, x + 0.6, y0, y1, 0.16, cal, 0.13, true)
    if (y0 < 6) zigzag(x, 0.8, y1 + 0.2)
  }
  hoja(g, detalle, 6.8, 9.1, 2.35, 0x4c2f33, { marco: 0x3a2226, hojas: 2 })
  if (!detalle) {
    zigzag(7.95, 1.3, 2.5)
    g.ring(7.95, 1.55, 0.06, 0, 0, 0.26, 0xf1efe6, 16)
    g.ring(7.95, 1.55, 0.07, 0.2, 0.2, 0.06, 0xb8262a, 16)
  } else g.label('E', 7.95, 1.55, 0.09, 0.22, 0.24, 0x20242c)
}

// Ventana ojival de la nave y de la torre.
function ojiva(g, detalle, x, y0, y1, b, d, marco = 0x4c3834) {
  const { quad, line, panel } = g, r = b / 2, hombro = y1 - r * 1.75
  const curva = [[-r, hombro], [-r * 0.82, hombro + r * 0.85], [-r * 0.46, hombro + r * 1.4], [0, y1]]
  if (!detalle) {
    panel(x, (y0 + hombro) / 2, d, b, hombro - y0, 0x353c44)
    for (const s of lados) for (let i = 0; i < 3; i++) {
      const [[a, h], [c, k]] = [curva[i], curva[i + 1]]
      quad([x, hombro, d], [x + s * a, h, d], [x + s * c, k, d], [x, hombro, d], 0x353c44)
      line(x + s * a, h, x + s * c, k, d + 0.03, 0.09, marco)
    }
    for (const s of lados) line(x + s * r, y0, x + s * r, hombro, d + 0.03, 0.09, marco)
    g.box(x, y0 - 0.05, d + 0.08, b + 0.3, 0.12, 0.2, marco)
    return
  }
  for (const t of [-0.33, 0, 0.33]) line(x + t * b, y0, x + t * b, hombro + r * (t ? 1 : 1.7), d + 0.02, 0.035, marco)
  for (let y = y0 + 0.4; y < hombro + 0.2; y += 0.45) line(x - r, y, x + r, y, d + 0.02, 0.035, marco)
}

// Templo Evangélico del Cristo Resucitado: la nave retirada tras la verja,
// el pabellón de la portada de piedra y la torre junto al jardín.
function iglesiaWashington(g, detalle) {
  const { W, box, quad, panel, label, line } = g
  const muro = 0xf0ece1, techo = 0xa9584a, pardo = 0x503a38, sillar = 0xa39a8d
  const fondo = -2.6, t0 = 16.4, t1 = 20.5, tm = (t0 + t1) / 2
  if (!detalle) {
    // Nave.
    box((t0 + 0.4) / 2, 2.45, fondo - 4, t0 - 0.4, 4.9, 8, muro)
    quad([0, 4.85, fondo + 0.5], [t0 + 0.1, 4.85, fondo + 0.5], [t0 + 0.1, 8.2, fondo - 4], [0, 8.2, fondo - 4], techo)
    quad([0, 8.2, fondo - 4], [t0 + 0.1, 8.2, fondo - 4], [t0 + 0.1, 4.85, fondo - 8.4], [0, 4.85, fondo - 8.4], tinte(techo, 0.85))
    quad([0.4, 4.85, fondo], [0.4, 8.15, fondo - 4], [0.4, 4.85, fondo - 8], [0.4, 4.85, fondo], muro)
    caja(g, 0, t0, 4.72, 4.88, fondo + 0.4, fondo + 0.52, pardo)
    // Pabellón de ingreso, a ras de la acera.
    box(2.6, 1.7, -1.35, 4, 3.4, 2.7, muro)
    quad([0.6, 3.4, 0], [4.6, 3.4, 0], [2.6, 5, 0], [2.6, 5, 0], muro)
    for (const s of lados) quad([2.6, 5.08, 0.3], [2.6 + s * 2.4, 3.24, 0.3], [2.6 + s * 2.4, 3.24, -2.7], [2.6, 5.08, -2.7], pardo)
    caja(g, 0.5, 4.7, 3.3, 3.42, 0, 0.08, pardo)
    for (const x of [1.25, 3.95]) {
      panel(x, 2.05, 0.012, 0.36, 1.5, 0x39352f)
      box(x, 1.25, 0.05, 0.5, 0.1, 0.12, pardo)
    }
    for (const s of lados) for (let i = 0; i < 6; i++) box(2.6 + s * (0.58 + (i % 2) * 0.05), 0.25 + i * 0.32, 0.04, 0.3 + (i % 2) * 0.1, 0.3, 0.08, i % 2 ? 0xb4a88f : 0xc3b79e)
    panel(2.6, 1.0, 0.03, 0.86, 1.9, 0x55302a, 'madera')
    g.arch(2.6, 1.95, 0.08, 0.43, 0.43, 0.26, 0xb9ad94, 0x2f4a48, 14, 0.05)
    // Torre de tres cuerpos con impostas pardas y almenas en las esquinas.
    const cuerpos = [[0, 5.55, 0], [5.55, 10.3, 0.12], [10.3, 13.9, 0.24]]
    for (const [y0, y1, m] of cuerpos) {
      box(tm, (y0 + y1) / 2, -2 + 0, t1 - t0 - 2 * m, y1 - y0, 4 - 2 * m, muro)
      box(tm, y1, -2, t1 - t0 - 2 * m + 0.26, 0.2, 4.26 - 2 * m, pardo)
    }
    box(tm, 0.6, -1.98, t1 - t0 + 0.08, 1.2, 4.08, sillar)
    for (const s of lados) for (const d of [-0.5, -3.5]) box(tm + s * 1.6, 14.2, d, 0.4, 0.45, 0.4, pardo)
    box(tm, 14.35, -2, 3.1, 0.7, 3, muro)
    // Muro de piedra de la verja, con los machones.
    caja(g, 4.7, t0, 0, 0.95, -0.35, 0, 0x9b8f84)
    caja(g, 4.7, t0, 0.95, 1.05, -0.4, 0.05, 0xb3a89c)
    for (const x of [7.6, 11, 14]) caja(g, x - 0.22, x + 0.22, 0, 2, -0.4, 0.05, 0xb09e8c)
  } else {
    label('TEMPLO EVANGÉLICO', tm, 5.25, 0.03, 3.1, 0.27, pardo)
    label('DEL', tm, 4.98, 0.03, 0.55, 0.18, pardo)
    label('CRISTO RESUCITADO', tm, 4.7, 0.03, 3.1, 0.27, pardo)
    for (let y = 0.24; y < 0.95; y += 0.24) line(4.7, y, t0, y, 0.012, 0.025, 0x7f756c)
    for (let i = 0, x = 4.9; x < t0; x += 0.42, i++) line(x, (i % 3) * 0.24, x, (i % 3) * 0.24 + 0.24, 0.012, 0.025, 0x7f756c)
    for (const y of [1.25, 1.75]) line(4.7, y, t0, y, -0.15, 0.035, hierro)
    for (let x = 4.85; x < t0; x += 0.2) line(x, 1.05, x, 1.86, -0.15, 0.022, hierro)
    for (const x of [5.9, 9.2, 12.4]) for (let k = 0; k < 7; k++) {
      // Arbustos del antejardín.
      const y = 0.9 + ((k * 5) % 7) * 0.27, b = 0.5 + (k % 3) * 0.18
      g.round(x + (((k * 3) % 5) - 2) * 0.3, y, y + b, -1.4, b * 0.7, [0x4f6a3a, 0x5d7746, 0x42592f][k % 3], b * 0.35, 7)
    }
    box(tm + 0.95, 3.4, 0.35, 0.04, 1.5, 0.04, hierro)
    g.flag(tm + 0.95, 3.9, 0.38, 0.8, 0.6, [0xc22b32, 0xf2c230, 0x1e7d4b])
  }
  for (const x of [6.3, 8.9, 12.2, 15]) ojiva(g, detalle, x, 1.4, 3.7, 0.85, fondo + 0.012)
  ojiva(g, detalle, tm, 0.15, 4.5, 2, 0.012, 0x7a3a34)
  ojiva(g, detalle, tm, 6.5, 9.1, 1.1, -0.1)
  for (const s of lados) ojiva(g, detalle, tm + s * 0.36, 11.1, 12.9, 0.52, -0.22)
}

// Casa del fondo del jardín, entre el templo y el edificio institucional:
// verja y portón rojos, el molle y las buhardillas curvas.
function jardinWashington(g, detalle) {
  const { W, box, panel, round, ring, line } = g
  const rojo = 0x8c3f36
  if (!detalle) {
    box(W / 2, 3.1, -8, W, 6.2, 6, 0xb78d78)
    box(W / 2, 6.3, -8, W + 0.3, 0.22, 6.4, 0xd8c9ad)
    for (const x of [2.1, 4.4]) {
      box(x, 6.95, -5.4, 1.5, 1.1, 0.9, 0xd9c79c)
      g.arch(x, 7.25, -4.93, 0.5, 0.45, 0.24, 0xc9b27e, 0x3d4850, 12, 0)
    }
    medioPunto(g, false, 5.3, 6.6, 3.4, 5.6, { d: -4.9, marco: 0xd8c9ad })
    for (const x of [1.2, 3.4]) panel(x, 1.7, -4.98, 0.9, 2, 0x3d4850)
    caja(g, 0, 5.3, 0, 0.5, -0.3, 0, 0x9b8f84)
    for (const x of [0.2, 5.45, 7.3]) caja(g, x - 0.22, x + 0.22, 0, 2.5, -0.4, 0.05, 0xbcb3a0)
    // Molle.
    round(1.4, 0, 2.6, -1.8, 0.16, 0x5c4a3a, 0.12, 7)
    for (const [x, y, d, r, c] of [[1.5, 3.4, -1.8, 1.7, 0x6b7f45], [0.7, 4.7, -2, 1.4, 0x7a8d50], [2.6, 4.6, -1.9, 1.4, 0x5f743d], [1.7, 5.7, -1.9, 1.2, 0x74884c]]) {
      round(x, y - r * 0.6, y, d, r * 0.75, c, r, 9)
      round(x, y, y + r * 0.7, d, r, tinte(c, 1.1), r * 0.4, 9)
    }
  } else {
    for (let x = 0.5; x < 5.2; x += 0.17) line(x, 0.5, x, 1.95, -0.12, 0.022, rojo)
    for (const y of [0.7, 1.8]) line(0.4, y, 5.2, y, -0.1, 0.04, rojo)
    for (let x = 5.75; x < 7.1; x += 0.16) line(x, 0.95, x, 2.2, -0.12, 0.024, rojo)
    for (const x of [6.05, 6.7]) for (const y of [1.35, 1.85]) ring(x, y, -0.1, 0.2, 0.2, 0.03, rojo, 12)
  }
  if (!detalle) panel(6.38, 0.55, -0.13, 1.35, 0.85, rojo)
}

// Edificio institucional de dos cuerpos: el sur con dos calles de ventanas
// entre aletas crema y el norte con el paño morado, la losa y el portón.
function ladrilloWashington(g, detalle) {
  const { W, H, box, band, panel, line } = g
  const crema = 0xd2c5a5, aleta = 0xddd0ac, m = 7.8
  if (!detalle) {
    pano(g, 0, W, 0, 0.55, 0x8a7c72)
    caja(g, 0, m, H - 0.18, H + 0.05, -0.1, 0.1, crema)
    caja(g, m, W, H - 0.42, H - 0.2, -0.1, 0.16, crema)
    for (const [a0, a1] of [[1.3, 3.2], [5, 6.9]]) {
      pano(g, a0, a1, 0.9, 7.6, morado, 0.02)
      for (const a of [a0, (a0 + a1) / 2, a1]) box(a, 4.25, 0.12, 0.16, 6.8, 0.24, aleta)
      for (const y of [2.95, 4.2]) box((a0 + a1) / 2, y, 0.1, a1 - a0, 0.12, 0.2, aleta)
    }
    pano(g, m, W - 0.1, 2.95, 7, morado, 0.02)
    caja(g, m, m + 0.4, 2.9, H - 0.2, 0, 0.12, morado)
    for (const a of [8.5, 9.4, 10.55, 11.4, 12.25]) box(a, 5.1, 0.14, 0.16, 3.3, 0.28, aleta)
    caja(g, m - 0.2, W, 2.6, 2.85, 0, 0.6, crema)
    pano(g, m + 0.35, 10.7, 0.05, 2.35, 0xcfc3a8, 0.02)
    panel(9.1, 2.42, 0.03, 1.2, 0.2, 0x4c4438)
  } else {
    for (let a = 0.35; a < W; a += 0.38) line(a, 0.05, a, 0.55, 0.014, 0.02, 0x6f635b)
    banderaBolivia(g, true, 8.15, 5.4)
  }
  for (const [a0, a1] of [[1.38, 2.17], [2.33, 3.12], [5.08, 5.87], [6.03, 6.82]]) {
    vano(g, detalle, a0, a1, 1.2, 2.75, 0x40434a, { tile: 'oficina', reja: hierro, hojas: 1 })
    vano(g, detalle, a0, a1, 4.35, 5.95, 0x9aa0a4, { tile: 'cortina', hojas: 1 })
  }
  for (const [a0, a1] of [[8.6, 9.3], [9.5, 10.45], [11.5, 12.15]]) vano(g, detalle, a0, a1, 4.4, 6.4, 0xa3a8ac, { tile: 'cortina', hojas: 1 })
  hoja(g, detalle, 8.4, 10.1, 2.2, 0xa8743a, { marco: 0x6f4a24, hojas: 2 })
  vano(g, detalle, 11, 12.7, 1.15, 2.25, 0x40434a, { tile: 'oficina', reja: hierro, hojas: 3 })
}

// Clínica: garaje de una planta delante del cuerpo blanco de dos.
function clinicaWashington(g, detalle) {
  const { W, H, box, band, panel } = g
  const gris = 0x8f918d
  if (!detalle) {
    box(W / 2, 3.45, -5.2, W, 6.9, 5.6, 0xe4e3dc)
    box(W / 2, 6.95, -5.1, W + 0.3, 0.18, 6, 0x9aa09f)
    for (const x of [1.1, 3.6]) for (const y of [5.7, 3.95]) {
      panel(x, y, -2.38, 1.6, 1.1, gris)
      panel(x, y, -2.36, 1.3, 0.8, 0x9fb0bb, 'visillo')
    }
    band(H - 0.08, 0.18, 0.35, 0xb7b9b4)
    for (const a of [0.15, 1.2, W - 0.12]) caja(g, a - 0.13, a + 0.13, 0, H - 0.1, 0, 0.09, gris)
    pano(g, 1.35, W - 0.25, 2.25, 2.55, gris)
    // Cruz roja de la clínica.
    panel(0.68, 2.3, 0.03, 0.56, 0.17, 0xc92828)
    panel(0.68, 2.3, 0.032, 0.17, 0.56, 0xc92828)
  }
  hoja(g, detalle, 1.5, W - 0.4, 2.2, 0xd6d2c2, { marco: gris, hojas: 4, tile: 'cochera' })
}

// Casa baja de la esquina con Adolfo Mier: calamina clara, tramos gris,
// celeste y blanco, el locutorio y la agencia de viajes con su toldo.
function zincWashington(g, detalle) {
  const { W, H, box, panel, label, quad } = g
  const gris = 0xa8aca6
  if (!detalle) {
    pano(g, 0, 1.2, 0, H - 0.2, 0x4f8fc4)
    pano(g, 1.2, 9.1, 0, H - 0.2, gris)
    pano(g, 9.1, 16.3, 0, H - 0.2, 0xeceae3)
    pano(g, 16.3, W, 0, H - 0.2, gris)
    pano(g, 0, W, 0.05, 0.45, 0x8a8880, 0.014)
    recuadro(g, 2.3, 4.1, 0.55, 2.05, 0.28, 0x7f837f, 0.05, true)
    panel(3.2, 1.3, 0.02, 1.8, 1.5, 0xd9dad5, 'cortinaMetal')
    recuadro(g, 5, 6.5, 0.05, 2.1, 0.2, 0x7f837f, 0.05)
    panel(5.75, 1.05, 0.02, 1.5, 2.05, 0xffffff, 'abarrotes')
    box(6.75, 1.25, 0.2, 0.34, 1.5, 0.1, 0x2b8fb4)
    caja(g, 4.4, 8.6, 2.3, 2.9, 0, 0.12, 0x1b4e8f)
    panel(12.9, 2.85, 0.03, 0.4, 0.5, 0xc23a37)
    // Escaparate y toldo rojo junto a la esquina.
    panel(19.5, 1.25, 0.02, 2.6, 2.2, 0xffffff, 'cristal')
    quad([18, 2.65, 0.05], [21, 2.65, 0.05], [21, 2.2, 0.95], [18, 2.2, 0.95], 0xc92c29)
    faldon(g, 0, W, H, 1.3, 3.4, 0xcfd2d2, { vuelo: 0.4, canto: 0x9da2a2, limatesa: 'fin' })
  } else {
    label('BoA', 5.4, 2.6, 0.14, 1, 0.38, 0xf2c53d)
    label('AGENCIA DE VIAJES', 7.2, 2.6, 0.14, 2.3, 0.17, cal)
    label('INTERNET', 6.75, 1.25, 0.27, 1.2, 0.2, 0xf3efdf, 0, Math.PI / 2)
    for (let a = 0.4; a < W - 3.4; a += 0.42) g.line(a, H + 0.02, a, H + 1.3, 0.4, 0.001, 0xb4b8b8)
  }
  hoja(g, detalle, 11.3, 13, 2.25, 0x6b2f29, { marco: 0x4c201c, hojas: 2 })
  hoja(g, detalle, 22, 23, 2.1, 0xdcdad0, { marco: 0x8b8d88, hojas: 1 })
}

// Acera este ────────────────────────────────────────────────────────────

// Casona blanca de la esquina: zócalo de granito negro, almohadillado,
// ventanas de medio punto abajo, adinteladas arriba y mansarda de tejas
// planas con buhardillas redondas sobre el alto del muro. p.vanos son los ejes; p.portada, la
// puerta con el letrero verde.
function mentaWashington(g, detalle) {
  const { W, box, band, quad, line, arch, panel, p } = g
  const cor = g.H, H = cor + 2.15, muro = 0xefeee6, claro = 0xf7f6f0
  if (!detalle) {
    pano(g, 0, W, 0.05, 1.55, granito, 0.02)
    for (const y of [5.75, cor - 0.1]) {
      band(y, 0.2, 0.34, claro)
      band(y - 0.2, 0.2, 0.2, tinte(muro, 0.94))
    }
    band(cor - 0.62, 0.12, 0.12, tinte(muro, 0.9))
    // Mansarda parda con la hilera de tejas de cumbrera.
    quad([0, cor, 0.1], [W, cor, 0.1], [W, H, -1.1], [0, H, -1.1], 0x7a5c50)
    quad([0, H, -1.1], [W, H, -1.1], [W, H, -6], [0, H, -6], 0x8c8378)
    box(W / 2, H + 0.05, -1.1, W, 0.16, 0.3, 0xa85b45)
  } else {
    for (let i = 0; i * 0.52 < 1.4; i++) {
      line(0, 0.05 + i * 0.5, W, 0.05 + i * 0.5, 0.026, 0.018, 0x5b6166)
      for (let a = (i % 2) * 0.35; a < W; a += 0.7) line(a, 0.05 + i * 0.5, a, Math.min(1.55, 0.55 + i * 0.5), 0.026, 0.016, 0x5b6166)
    }
    // Juntas del almohadillado, interrumpidas en los vanos.
    const ejes = [...p.vanos].sort((a, b) => a - b)
    for (let y = 1.95; y < 5.4; y += 0.46) {
      let a = 0
      for (const x of [...ejes, W + 0.75]) {
        const b = x - 0.75
        if (b > a) line(a, y, Math.min(b, W), y, 0.012, 0.035, 0xb9b8b0)
        a = x + 0.75
      }
    }
    for (let y = cor + 0.35; y < H - 0.1; y += 0.3) line(0, y, W, y, 0.1 - (1.2 * (y - cor)) / (H - cor) + 0.02, 0.02, 0x5f463d)
  }
  for (const x of p.vanos) {
    const puerta = x === p.portada
    if (!puerta) {
      medioPunto(g, detalle, x - 0.55, x + 0.55, 1.75, 4.35, { marco: claro, rim: 0.16, fondo: 0x5a4632, tile: 'visillo', reja: null, d: 0.1 })
      if (detalle) {
        for (const a of [-0.5, 0, 0.5]) panel(x + a, 2.75, 0.05, 0.08, 2.1, madera)
        for (const y of [1.8, 2.5, 3.2, 3.8]) panel(x, y, 0.05, 1.08, 0.08, madera)
        for (let k = 1; k < 6; k++) { const t = (Math.PI * k) / 6; line(x, 3.8, x + Math.cos(t) * 0.52, 3.8 + Math.sin(t) * 0.52, 0.05, 0.04, madera) }
        for (const [s, u] of [[-1, 0.7], [1, 0.7], [-1, 0.3], [1, 0.3]]) line(x + s * u * 0.6, 4.62, x + s * u, 5.35, 0.014, 0.035, 0xb9b8b0)
      } else box(x, 1.68, 0.14, 1.5, 0.12, 0.3, claro)
    } else hoja(g, detalle, x - 0.65, x + 0.65, 3.4, madera, { marco: 0x5e3f24, hojas: 2, montante: 0.9 })
    ventana(g, detalle, x, 7.35, 1.05, 2, madera, 'visillo', 0.03, 2)
    if (!detalle) {
      recuadro(g, x - 0.55, x + 0.55, 6.35, 8.4, 0.16, claro, 0.09, true)
      box(x, 8.66, 0.12, 1.6, 0.12, 0.26, claro)
      // Buhardilla redonda delante del faldón.
      box(x, cor + 0.5, -0.45, 1.6, 0.9, 1.2, claro)
      arch(x, cor + 0.95, 0.16, 0.56, 0.62, 0.24, claro, madera, 14, 0.06)
      panel(x, cor + 0.58, 0.16, 1.1, 0.7, madera)
      for (let i = 0; i < 8; i++) {
        const q = (t) => [x + Math.cos(t) * 0.8, cor + 0.95 + Math.sin(t) * 0.86], a = q((Math.PI * i) / 8), b = q((Math.PI * (i + 1)) / 8)
        quad([...a, 0.16], [...b, 0.16], [...b, -1.05], [...a, -1.05], tinte(claro, 0.92))
      }
    } else panel(x, cor + 0.85, 0.175, 0.9, 0.85, 0x4b5660, 'visillo')
  }
  if (p.portada != null) {
    const x = p.portada
    letrero(g, detalle, x - 0.95, x + 0.95, 3.75, 5.35, 0x9cc0a8, [['ESTACIÓN', 0.2, 0x2f5a45, 0.5], ['ORURO', 0.16, 0x2f5a45, -0.55]], 0.08)
    if (detalle) g.ring(x, 4.55, 0.1, 0.3, 0.3, 0.06, 0xf0f2ea, 18)
    banderaBolivia(g, detalle, x - 0.9, 6.3)
  }
}

// Edificio blanco liso de tres plantas con el garaje granate.
function blancoWashington(g, detalle) {
  const { W, H, band } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.4, 0x9a9c98)
    band(H - 0.1, 0.24, 0.42, 0xb9bdbb)
    band(6.3, 0.05, 0.03, 0xcdd2d0)
    recuadro(g, 5.2, 7.6, 0.05, 2.65, 0.28, 0xe6e7e2, 0.08)
    for (const y of [1.1, 1.65]) pano(g, 0.3, 4.4, y - 0.12, y + 0.12, 0x4a4a4c, 0.012)
  }
  for (const [y0, y1] of [[5, 6.1], [8.1, 9.2]]) for (const x of [1.7, 4.4, 6.7]) {
    vano(g, detalle, x - 0.85, x + 0.85, y0, y1, 0x4a4f54, { tile: 'cristal', hojas: 3 })
    if (!detalle) caja(g, x - 1.05, x + 1.05, y0 - 0.16, y0 - 0.04, 0, 0.16, 0xe3e5e0)
  }
  hoja(g, detalle, 5.2, 7.6, 2.6, 0x9c5a58, { marco: 0x7d4442, hojas: 2 })
  if (detalle) g.label('E', 5.8, 1.9, 0.07, 0.2, 0.24, 0x20242c)
}

// Pabellón verde del Comando: muro grueso, ventanas bajas blancas con reja y
// las altas de madera.
function pabellonComando(g, detalle) {
  const { W, H, band, box } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.5, negro, 0.03)
    band(H - 0.06, 0.16, 0.16, 0xd9d6c2)
    for (const [x, b] of [[2.9, 2.3], [6.7, 2.3], [10.1, 1.8]]) box(x, 1.1, 0.12, b + 0.4, 0.14, 0.3, 0xe9e4d6)
    for (const x of [3, 7.4, 12]) box(x, 4.75, 0.12, 2, 0.13, 0.28, 0xe3dccb)
  }
  for (const [x, b] of [[2.9, 2.2], [6.7, 2.2], [10.1, 1.7]]) vano(g, detalle, x - b / 2, x + b / 2, 1.2, 2.5, 0xf1eee6, { tile: 'visillo', reja: 0xf1eee6, hojas: 4 })
  for (const [x, c] of [[3, 0x7d3f2c], [7.4, 0xe9e4da], [12, 0x9a6440]]) vano(g, detalle, x - 0.75, x + 0.75, 4.85, 6.25, c, { tile: 'cortina', hojas: 3 })
  hoja(g, detalle, 11.8, 12.9, 2.35, 0xeeebe2, { marco: 0xc9c5ba, hojas: 1 })
}

// Portón del patio: machones verdes de sillar y dintel de teja calada.
function portonComando(g, detalle) {
  const { W, box, panel, line } = g
  if (!detalle) {
    for (const [a0, a1] of [[0, 1], [W - 1.3, W]]) caja(g, a0, a1, 0, 3.45, -0.8, 0, verde)
    caja(g, -0.05, W + 0.05, 3.45, 3.62, -0.85, 0.1, 0x7f4a3a)
    caja(g, 0, W, 3.62, 4.02, -0.6, -0.1, 0xb5684e)
    caja(g, -0.05, W + 0.05, 4.02, 4.16, -0.9, 0.15, 0xa85a42)
    // Patio de maniobras con el pabellón del fondo.
    panel((W - 0.3) / 2 + 0.35, 1.5, -14, W + 6, 3.4, 0x8fae86)
    box(W / 2, 3.6, -16, 14, 7.2, 3, 0xd9d8b4)
    for (const y of [2.9, 5.5]) panel(W / 2, y, -14.4, 13, 1.1, 0x5f7a72, 'oficina')
    // Hojas metálicas abiertas hacia dentro.
    for (const [a, s] of [[1.05, 1], [W - 1.35, -1]]) g.quad([a, 0.1, -0.7], [a + s * 0.35, 0.1, -2.7], [a + s * 0.35, 3.1, -2.7], [a, 3.1, -0.7], 0x2b3338)
  } else {
    for (let a = 0.1; a < W; a += 0.46) {
      line(a, 3.64, a + 0.23, 4, -0.09, 0.07, 0x5e2f24)
      line(a + 0.23, 4, a + 0.46, 3.64, -0.09, 0.07, 0x5e2f24)
    }
    for (const [a0, a1] of [[0, 1], [W - 1.3, W]]) for (let y = 0.5; y < 3.4; y += 0.46) line(a0, y, a1, y, 0.01, 0.03, tinte(verde, 0.7))
  }
}

// Muro largo del Comando: verde liso, con dos cornisas crema bajo la teja.
function comandoWashington(g, detalle) {
  const { W, H, band } = g
  const cremas = [[H - 0.14, 0.32, 0.26], [H - 0.42, 0.2, 0.14], [4.52, 0.16, 0.16]]
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.45, negro, 0.03)
    pano(g, 0, W, 4.6, H - 0.5, tinte(verde, 0.72))
    for (const [y, h, d] of cremas) band(y, h, d, cremaVerde)
    faldon(g, 0, W, H + 0.02, 0.5, 1.4, 0xa8654c, { vuelo: 0.3, canto: 0x8c5340 })
    letrero(g, false, 35.6, 37.3, 2.55, 3.15, 0x4fa68e, [], 0.08)
  } else {
    for (let a = 0.12; a < W; a += 0.24) g.box(a, H + 0.05, 0.3, 0.17, 0.12, 0.1, a % 0.72 < 0.24 ? 0xb87358 : 0xa4604a)
    g.label('ESTACIÓN POLICIAL', 36.45, 2.95, 0.1, 1.5, 0.15, cal)
    g.label('INTEGRAL', 36.45, 2.72, 0.1, 0.9, 0.15, cal)
  }
  hoja(g, detalle, 25.4, 26.7, 2.15, 0xece6e0, { marco: 0xd9c4bd, hojas: 2, montante: 0.7 })
  vano(g, detalle, 34.4, 34.95, 1.1, 2.7, 0x6b3f33, { reja: 0x6b3f33, hojas: 1 })
  hoja(g, detalle, 35.5, 37.3, 2.4, 0xeae7df, { marco: 0xc9c5ba, hojas: 2 })
}

// Adolfo Mier, acera sur ────────────────────────────────────────────────

// Casona de los balcones: puertas de medio punto con abanico, balcón de
// hierro sobre cada una y alero de calamina muy volado. p.vanos: ejes;
// p.zocaloVerde pinta la planta baja desde ese punto.
function casonaMier(g, detalle) {
  const { W, H, box, band, panel, railing, line, p } = g
  const piedra = 0xe6e2d6
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.6, 0xa78a72)
    if (p.zocaloVerde != null) {
      pano(g, p.zocaloVerde, W, 0.9, 3.75, 0x5f8f6c, 0.012)
      pano(g, p.zocaloVerde, W, 0.05, 0.9, 0x4c7a5a, 0.014)
    }
    band(4.05, 0.14, 0.14, piedra)
    band(H - 0.75, 0.14, 0.18, piedra)
    band(H - 0.4, 0.2, 0.34, piedra)
    // Alero sobre canes, con el cielo de tabla.
    g.quad([0, H + 0.1, 0.05], [W, H + 0.1, 0.05], [W, H - 0.12, 1.15], [0, H - 0.12, 1.15], 0x8d8478)
    faldon(g, 0, W, H + 0.02, 1.4, 3.8, 0x77706a, { vuelo: 1.15, canto: 0x5f564f, limatesa: p.limatesa })
    for (const a of p.bajantes || []) caja(g, a - 0.07, a + 0.07, 0.3, H - 0.3, 0.02, 0.16, 0xaeb4b8)
  } else {
    for (let a = 0.3; a < W; a += 0.62) box(a, H - 0.16, 0.6, 0.1, 0.12, 1, 0x6b5d50)
  }
  for (const [x, tipo = 'arco'] of p.vanos) {
    // Planta baja: portal de dos hojas claras o puerta adintelada.
    if (tipo === 'arco') {
      medioPunto(g, detalle, x - 0.85, x + 0.85, 0.08, 3.15, { marco: piedra, rim: 0.24, fondo: 0x4b4a47, tile: 'visillo', reja: null, d: 0.16 })
      if (!detalle) {
        pano(g, x - 0.85, x + 0.85, 0.08, 2.3, 0xe3ddcc, 0.045, 'porton')
        for (const s of lados) box(x + s * 0.97, 2.3, 0.13, 0.42, 0.16, 0.28, piedra)
      } else {
        for (let k = 1; k < 7; k++) { const t = (Math.PI * k) / 7; line(x + Math.cos(t) * 0.2, 2.3 + Math.sin(t) * 0.2, x + Math.cos(t) * 0.82, 2.3 + Math.sin(t) * 0.82, 0.06, 0.05, piedra) }
        panel(x, 1.2, 0.07, 0.05, 2.2, 0x9b9282)
      }
    } else {
      hoja(g, detalle, x - 0.55, x + 0.55, 2.6, 0xe3ddcc, { marco: 0xa39a8a, hojas: 1, montante: 0.45 })
      if (!detalle) recuadro(g, x - 0.55, x + 0.55, 0.05, 2.6, 0.26, piedra, 0.12)
    }
    // Balcón y puerta de arco de la planta alta.
    medioPunto(g, detalle, x - 0.55, x + 0.55, 4.5, 7.25, { marco: piedra, rim: 0.2, fondo: 0x4b4a47, tile: 'visillo', reja: null, d: 0.14 })
    if (!detalle) {
      for (const s of lados) box(x + s * 0.72, 6.62, 0.14, 0.4, 0.14, 0.26, piedra)
      box(x, 4.38, 0.42, 2.7, 0.16, 0.84, piedra)
      box(x, 4.18, 0.3, 2.3, 0.24, 0.6, tinte(piedra, 0.93))
      pano(g, x - 0.52, x + 0.52, 4.5, 5.4, 0xe8e3d4, 0.05, 'madera')
    } else {
      railing(x, 4.46, 0.78, 2.6, 0.98, x === p.oxidado ? 0x8a5f3c : 0xdedacb, true)
      for (const s of lados) line(x + s * 1.29, 5.42, x + s * 1.29, 5.44, 0.78, 0.05, 0xdedacb)
      for (const a of [-0.52, 0, 0.52]) panel(x + a, 6, 0.06, 0.07, 1.3, 0xefeadd)
      for (let k = 1; k < 6; k++) { const t = (Math.PI * k) / 6; line(x, 6.7, x + Math.cos(t) * 0.53, 6.7 + Math.sin(t) * 0.53, 0.06, 0.04, 0xefeadd) }
      for (const y of [5.45, 6.05, 6.66]) panel(x, y, 0.06, 1.06, 0.06, 0xefeadd)
    }
  }
  for (const [a0, a1, y0, y1, fondo, lineas] of p.carteles || []) letrero(g, detalle, a0, a1, y0, y1, fondo, lineas, 0.07)
  if (p.mural) muralMontes(g, detalle)
}

// Paneles pintados junto a Presidente Montes (caminata reciente): la figura
// folclórica sobre azul y el panel de Reactiva TIC, entre las puertas.
function muralMontes(g, detalle) {
  const { quad, panel, label } = g
  if (!detalle) {
    panel(3.75, 2, 0.05, 2.7, 2.9, 0x2f68b5)
    quad([2.45, 0.6, 0.06], [3.9, 0.6, 0.06], [3.5, 3.1, 0.06], [2.45, 2.7, 0.06], 0xe8b62b)
    quad([3.4, 0.6, 0.065], [4.6, 0.6, 0.065], [4.3, 2.4, 0.065], [3.55, 2.2, 0.065], 0xd94b7a)
    quad([4.2, 1.4, 0.07], [5.05, 1.4, 0.07], [4.9, 2.9, 0.07], [4.35, 2.9, 0.07], 0xdf7c2e)
    panel(8.6, 2, 0.05, 2.3, 2.7, 0xf2eee6)
    quad([7.5, 0.7, 0.06], [9.7, 0.7, 0.06], [9.4, 1.4, 0.06], [7.5, 1.75, 0.06], 0x8e2c2e)
  } else {
    label('ORURO', 3.75, 0.8, 0.08, 1.8, 0.24, 0xf2d144)
    label('Reactiva TIC', 8.6, 2.6, 0.08, 1.9, 0.3, 0x70262b)
    label('PYMES - ORURO', 8.6, 2.1, 0.08, 1.7, 0.15, 0x8c3b2b)
  }
}

// Casa gris de revoque salpicado con balcón corrido de hierro granate.
function balconMier(g, detalle) {
  const { W, H, box, band, panel, railing } = g
  const granate = 0x7c2f33
  if (!detalle) {
    pano(g, 0, W, 0.05, 3.8, 0x9b9991)
    pano(g, 0, W, 0.05, 0.75, 0x857a6e, 0.014)
    pano(g, 0, W, 3.85, H - 0.9, 0xdeddd4)
    pano(g, 0, W, H - 0.9, H, 0x6f9c7c)
    band(H - 0.9, 0.18, 0.2, 0xe4e0d2)
    band(2.75, 0.14, 0.1, 0xcfccc1)
    caja(g, 0, W, 4.55, 4.85, 0, 0.95, 0xd8d4c8)
    caja(g, 0, W, 4.4, 4.55, 0, 0.7, 0xbdb8aa)
    faldon(g, 0, W, H, 1.3, 3.6, 0x7a4740, { vuelo: 0.8, canto: granate })
    recuadro(g, 0.75, 1.75, 0.05, 2.9, 0.2, 0xe6e2d6, 0.1)
    recuadro(g, 3.7, 4.8, 0.9, 2.15, 0.12, 0xe6e2d6, 0.05, true)
    panel(4.25, 1.5, 0.02, 1.1, 1.25, 0xeceae2)
    g.ring(4.25, 1.65, 0.03, 0, 0, 0.44, 0xb8262a, 18)
    letrero(g, false, 6.3, 8.6, 2.9, 3.55, 0xb8262a, [], 0.12)
  } else {
    railing(W / 2, 4.85, 0.88, W - 0.1, 1, granate, true)
    g.label('Plasmar', 4.25, 1.66, 0.045, 0.74, 0.2, cal)
    g.label('Plasmar', 7.45, 3.22, 0.135, 1.7, 0.34, cal)
    panel(3, 3.3, 0.5, 1.2, 0.5, 0x3d5f7c)
    g.label('ABOGADO', 3, 3.3, 0.52, 1.1, 0.24, cal)
  }
  for (const x of [1.4, 4.4, 7.2]) hoja(g, detalle, x - 0.55, x + 0.55, 7.05, 0x8a3f40, { y0: 4.9, marco: granate, hojas: 2, montante: 0.5 })
  hoja(g, detalle, 0.75, 1.75, 2.9, 0x7c2a30, { marco: 0x5a1f24, hojas: 2, montante: 0.55 })
  hoja(g, detalle, 6.6, 7.9, 2.5, 0x7c2a30, { marco: 0x5a1f24, hojas: 2 })
}

// Edificio comercial de cuatro plantas: caja de vidrio azul con remate de
// arco, marcos granates y cenefas de grecas andinas escalonadas.
function andinoMier(g, detalle) {
  const { W, H, box, band, panel, arch } = g
  const granate = 0x9a3f42, ocre = 0xc99a4c, c0 = 3.35, c1 = 5.85, cm = (c0 + c1) / 2
  if (!detalle) {
    caja(g, 0, W, 3.1, 3.3, 0, 0.3, granate)
    caja(g, 0, W, H - 0.2, H + 0.05, -0.1, 0.55, 0xd9d3c6)
    pano(g, c0, c1, 3.3, 10.6, 0x3c6f9c, 0.05, 'espejo')
    arch(cm, 10.6, 0.14, (c1 - c0) / 2, 0.95, 0.16, granate, 0x4a7ea8, 16, 0.08)
    for (const a of [c0 - 0.08, c1 + 0.08]) box(a, 6.95, 0.1, 0.16, 7.3, 0.2, granate)
    for (const a of [0.12, W - 0.12]) box(a, 7.3, 0.05, 0.24, 8, 0.1, 0xd9b27a)
  }
  for (const [m, s] of [[1.75, 1], [7.55, -1]]) for (const [y, esc] of [[3.95, 1], [6.55, 0], [9.2, 1]]) {
    vano(g, detalle, m - 0.9, m + 0.9, y + 0.55, y + 2, granate, { tile: 'espejo', hojas: 2 })
    if (!detalle) {
      recuadro(g, m - 0.9, m + 0.9, y + 0.55, y + 2, 0.14, granate, 0.1, true)
      caja(g, m - 1.15, m + 1.15, y + 0.28, y + 0.42, 0, 0.3, ocre)
      if (esc) for (let k = 0; k < 3; k++) {
        const a = m - s * (0.9 - k * 0.42)
        caja(g, Math.min(a, a + s * 0.42), Math.max(a, a + s * 0.42), y + 0.42, y + 1.35 - k * 0.32, 0.02, 0.17, [ocre, 0xd8c8a4, ocre][k])
      }
      pano(g, m - 1.15, m + 1.15, y - 0.15, y + 0.12, 0xb9ae98, 0.02)
    } else for (let a = m - 1.05; a < m + 1.1; a += 0.21) g.quad([a, y - 0.02, 0.03], [a + 0.09, y + 0.1, 0.03], [a + 0.18, y - 0.02, 0.03], [a + 0.09, y - 0.13, 0.03], 0x4f4a44)
  }
  if (!detalle) {
    for (const a of [0.1, 2.35, 3.35, 5.75, W - 0.1]) box(a, 1.55, 0.05, 0.2, 3.1, 0.1, granate)
    panel(1.25, 1.35, 0.02, 2, 2.6, 0x2b2f33, 'cristal')
    panel(4.6, 1.3, 0.02, 2.1, 2.5, 0xffffff, 'abarrotes')
    caja(g, 3.5, 5.7, 2.55, 3.05, 0, 0.16, 0xa9a294)
    pano(g, 5.95, W - 0.2, 0.05, 3.1, 0xcfc6b2)
    caja(g, 6.6, 8.5, 0.85, 1, 0, 0.2, ocre)
  } else {
    for (let y = 3.9; y < 10.6; y += 0.62) panel(cm, y, 0.06, c1 - c0, 0.03, 0x24486a)
    for (const a of [-0.62, 0, 0.62]) panel(cm + a, 6.95, 0.06, 0.03, 7.3, 0x24486a)
  }
  hoja(g, detalle, 2.45, 3.25, 2.75, 0x8a3d2a, { marco: 0x5e2a1e, hojas: 1 })
  vano(g, detalle, 6.75, 8.35, 1.1, 2.4, granate, { tile: 'cristal', reja: 0x6a5a50, hojas: 2 })
}

// Adolfo Mier, acera norte ──────────────────────────────────────────────

// Colegio Juana Azurduy: pórtico de rejas azules en la esquina, cuerpos
// volados y tres filas de ventanas blancas con vidrio azul. p.portico son los
// machones del pórtico; p.volados, los cuerpos; p.ejes, los de las ventanas.
function juanaAzurduy(g, detalle) {
  const { W, H, box, band, panel, arch, label, p } = g
  const azul = 0x2456a4, marino = 0x24407c, claro = 0xeee8cc, blanca = 0xf1efe4
  const { portico, volados, ejes, altas = [] } = p
  const p0 = portico[0], p1 = portico[portico.length - 1]
  const tramos = [[0, p0 - 0.3], [p1 + 0.3, W]].filter(([a0, a1]) => a1 - a0 > 0.5)
  if (!detalle) {
    for (const [a0, a1] of tramos) {
      pano(g, a0, a1, 0.05, 1.75, 0x2f66ad, 0.012)
      pano(g, a0, a1, 1.75, 3.5, 0xe5dcb8, 0.01)
      for (const y of [1.8, 3.5, 4.4, 6.75, 7.7]) pano(g, a0, a1, y - 0.045, y + 0.045, azul, 0.022)
    }
    for (const [a0, a1] of volados) caja(g, a0, a1, 3.55, H - 0.2, 0, 0.42, claro)
    caja(g, 0, W, H - 0.28, H, 0, 0.8, marino)
    for (const a of p.bajantes) box(a, H / 2, 0.14, 0.18, H, 0.2, marino)
    portico.forEach((a, i) => {
      caja(g, a - 0.28, a + 0.28, 0, 3.55, -0.2, 0.42, claro)
      if (i) pano(g, portico[i - 1] + 0.28, a - 0.28, 0.05, 3.5, 0x26303a, 0.012)
    })
  } else {
    portico.slice(1).forEach((a1, i) => {
      const a0 = portico[i] + 0.28
      for (let a = a0 + 0.1; a < a1 - 0.28; a += 0.17) panel(a, 1.75, 0.03, 0.03, 3.4, azul)
      for (let y = 0.35; y < 3.5; y += 0.55) panel((a0 + a1 - 0.28) / 2, y, 0.034, a1 - a0 - 0.28, 0.04, azul)
    })
    if (p.rotulo) {
      label('U.E. JUANA AZURDUY DE PADILLA', p.rotulo, 7.4, 0.45, 6.6, 0.36, azul)
      label('PRIMARIA - SECUNDARIA', p.rotulo, 6.98, 0.45, 3.6, 0.2, azul)
      banderaBolivia(g, true, p.rotulo + 0.2, 4.2)
    }
  }
  for (const x of ejes) {
    const d = volados.some(([a0, a1]) => x > a0 && x < a1) ? 0.45 : 0.04, b = 1.75
    for (const [y0, y1, arco] of [[4.7, 6.15, 0], [7.95, 9.05, 1]]) {
      if (!detalle) {
        panel(x, (y0 + y1) / 2, d, b, y1 - y0, 0x2a4f9a)
        if (arco) arch(x, y1, d + 0.03, b / 2, 0.32, 0.09, blanca, 0x2a4f9a, 12, 0.03)
        box(x, y0 - 0.08, d + 0.06, b + 0.3, 0.12, 0.2, azul)
        for (const s of lados) panel(x + s * (b / 2 - 0.05), (y0 + y1) / 2, d + 0.015, 0.1, y1 - y0, blanca)
      } else {
        for (const a of [-0.42, 0, 0.42]) panel(x + a, (y0 + y1) / 2 + (arco ? 0.12 : 0), d + 0.02, 0.06, y1 - y0 + (arco ? 0.25 : 0), blanca)
        for (const y of [y0 + 0.03, y0 + 0.85, y1 - 0.03]) panel(x, y, d + 0.022, b, 0.06, blanca)
      }
    }
    if ((x > p0 && x < p1) || Math.abs(x - (p.puerta ?? -9)) < 1.2) continue
    const y0 = altas.includes(x) ? 2.7 : 1.9, y1 = 3.35
    if (!detalle) {
      panel(x, (y0 + y1) / 2, 0.03, b, y1 - y0, altas.includes(x) ? marino : 0x6d9ad0)
      box(x, y0 - 0.07, 0.09, b + 0.25, 0.11, 0.18, azul)
    } else {
      for (let a = -b / 2; a <= b / 2 + 0.01; a += b / 9) panel(x + a, (y0 + y1) / 2, 0.06, 0.03, y1 - y0, azul)
      for (let y = y0; y <= y1; y += 0.28) panel(x, y, 0.062, b, 0.03, azul)
    }
  }
  if (p.puerta) hoja(g, detalle, p.puerta - 0.45, p.puerta + 0.45, 2.7, 0xe9e6da, { marco: 0xc9c5ba, hojas: 1, montante: 0.45 })
}

// Tapial de adobe en ruina que baja hacia el este, y la casa salmón estrecha.
function adobeMier(g, detalle) {
  const { quad, panel, box } = g, ancho = 3.1, W = g.W
  if (!detalle) {
    quad([0, 0, 0], [ancho, 0, 0], [ancho, 4.9, 0], [0, 3.6, 0], 0xa08a6c)
    quad([0, 3.6, 0], [ancho, 4.9, 0], [ancho, 4.9, -0.6], [0, 3.6, -0.6], 0x8d785c)
    caja(g, ancho, W, 0, 5.2, -4, 0, 0xcf9c88)
    caja(g, ancho, W, 5.1, 5.24, -4, 0.14, 0x8d5a4c)
    pano(g, ancho, W, 3.3, 5.1, 0xc4705c, 0.012)
  } else for (let y = 0.3; y < 4.4; y += 0.32) for (let a = (Math.round(y * 10) % 2) * 0.3; a < ancho - 0.4; a += 0.62) {
    if (y < 3.3 + a * 0.4) panel(a + 0.3, y, 0.01, 0.56, 0.26, [0xab9474, 0x937d60, 0xa58d70][Math.round(a * 7 + y * 5) % 3])
  }
  hoja(g, detalle, ancho + 0.45, ancho + 1.35, 2.6, 0x5a3a33, { marco: 0x3f2824, hojas: 1, montante: 0.45 })
}

// Cámara Departamental de Hotelería, naranja, con el arco enrejado, y la
// peluquería salmón de al lado.
function departamentalMier(g, detalle) {
  const { W, H, box, band, panel, label, line, arch, ring } = g
  const c = 7.2, azul = 0x2b5480
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.65, 0xb18a6c)
    pano(g, c, W, 0.65, H - 0.35, 0xcf6a58)
    band(H - 0.15, 0.16, 0.2, 0xb8674a)
    caja(g, c, W, H - 0.5, H - 0.36, 0, 0.16, 0xa8493c)
    caja(g, 2, 4.8, 0.05, 2.4, 0, 0.05, 0xd9d2c2)
    panel(3.55, 3.2, 0.02, 2, 1.3, 0x4a3a30)
    arch(3.55, 3.85, 0.09, 1, 0.75, 0.14, 0xdf9a5e, 0x4a3a30, 14, 0.07)
    letrero(g, false, 4.9, 7.1, 2.15, 3.15, 0xf1f0ea, [], 0.08)
    letrero(g, false, 8.5, 9.6, 2.8, 3.65, 0xeceae0, [], 0.05)
    // Mascota pintada junto a la puerta.
    ring(0.95, 1.75, 0.02, 0, 0, 0.42, 0xe8a03c, 14)
    panel(0.95, 0.95, 0.02, 0.62, 0.85, 0xc63a34)
    panel(1.55, 1.6, 0.02, 0.3, 0.9, 0xe2c24c)
  } else {
    label('CÁMARA DEPARTAMENTAL', 3.7, 5.55, 0.03, 6.2, 0.36, azul)
    label('DE HOTELERÍA ORURO', 3.7, 5.1, 0.03, 5, 0.34, azul)
    for (let k = -4; k <= 4; k++) panel(3.55 + k * 0.23, 3.45, 0.12, 0.035, 1.7, 0xf0eee6)
    for (const r of [0.45, 0.85]) for (const [a, b] of [[1, 0], [0, -1], [-1, 0], [0, 1]]) line(3.55 + a * r, 3.5 + b * r, 3.55 - b * r, 3.5 + a * r, 0.13, 0.05, 0xf0eee6)
    label('OSHIMA', 6.1, 2.78, 0.1, 1.5, 0.32, 0x2d2d33)
    label('Arte Producciones', 5.95, 2.4, 0.1, 1.5, 0.14, 0x4d6b46)
    for (const [t, y] of [['PELUQUERÍA', 3.42], ['ESTÉTICA', 3.2], ['DEMETRIA', 2.98]]) label(t, 9.05, y, 0.06, 0.95, 0.16, 0x3a4a44)
  }
  hoja(g, detalle, 2.25, 4.55, 2.15, 0x8f5a34, { marco: 0x5e3b22, hojas: 4 })
  hoja(g, detalle, 5.5, 6.7, 2.05, 0x6b2338, { marco: 0x4a1828, hojas: 2 })
  hoja(g, detalle, 8.4, 9.4, 2, 0x3a2f2c, { marco: 0xd9d2c2, hojas: 1 })
}

// Casa larga de adobe revocado con la franja superior de ladrillo y barro.
function franjaMier(g, detalle) {
  const { W, H, band } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.7, 0x9a8d80)
    pano(g, 0, W, 3.95, H, 0xb57462)
    band(3.95, 0.12, 0.16, 0x86604f)
    band(H - 0.05, 0.12, 0.14, 0x8c6a5a)
  } else for (const [a, y] of [[4.2, 2.9], [8.6, 3.2], [2.8, 1.4]]) g.panel(a, y, 0.012, 0.5, 0.34, 0xb9aa98)
  vano(g, detalle, 1, 2.6, 1.15, 2.1, 0x5e3a30, { reja: 0x4a3028, hojas: 3 })
  hoja(g, detalle, 5.7, 7.1, 2.2, 0x5a3834, { marco: 0x3e2624, hojas: 2 })
  vano(g, detalle, 8, 9.3, 1.05, 2.1, 0x6b4a3e, { reja: 0x5a3f36, hojas: 2 })
}

// Casa blanca del letrero amarillo de Hamacas.
function hamacasMier(g, detalle) {
  const { W, H, box, band, quad, label, panel } = g
  if (!detalle) {
    band(2.72, 0.12, 0.14, 0xb0533f)
    for (const y of [4.35, H - 0.1]) band(y, 0.09, 0.1, 0xd9d8cf)
    caja(g, 0, 4.9, 2.9, 4.55, 0, 0.14, 0xefc62d)
    for (const [y0, y1] of [[4.42, 4.55], [2.9, 3.03]]) caja(g, 0, 4.9, y0, y1, 0.13, 0.16, 0xc8322c)
    for (const x of [0.7, 1.7]) quad([x - 0.5, 3.1, 0.16], [x + 0.75, 3.1, 0.16], [x + 0.25, 3.9, 0.16], [x - 0.05, 4.3, 0.16], 0xd9702c)
    panel(2.4, 1.2, 0.02, 2.4, 2.3, 0xffffff, 'abarrotes')
    caja(g, 1.1, 3.7, 2.3, 2.62, 0, 0.12, 0x8f9496)
    box(1.75, 0.65, 0.6, 1.5, 1.15, 0.6, 0xe07a2e)
    panel(9.9, 1.25, 0.02, 1.7, 2.35, 0x8f9496, 'cortinaMetal')
  } else {
    label('HAMACAS', 3.7, 3.95, 0.17, 1.9, 0.36, 0xc22b26)
    label('El sabor que está en toda Bolivia', 2.6, 3.17, 0.17, 3.2, 0.13, 0x5a3a1c)
  }
  hoja(g, detalle, 5.7, 7, 2.4, 0x7a3330, { marco: 0x552321, hojas: 2 })
}

// Esquina noroeste ──────────────────────────────────────────────────────

// Edificio de la Farmacia San Francisco: dos plantas de local y mezanine y
// otras dos de ladrillo voladas. p.lado: 'mier' o 'washington'; p.torre deja
// asomar detrás la torre blanca de franjas coral.
function torreFranjas(g, detalle) {
  const { W, H, box, band, panel, line, p } = g
  const mier = p.lado === 'mier', ladrillo = 0xb5654d, v = 0.7
  if (!detalle) {
    pano(g, 0, W, 0.05, 2.95, 0xcf9a78, 0.01)
    pano(g, 0, W, 2.95, 5.6, 0x8d8273, 0.01)
    caja(g, 0, W, 5.55, 5.85, 0, v, 0xc9c3b4)
    caja(g, 0, W, 5.85, H, -0.1, v, ladrillo)
    for (const y of [8.75, H - 0.12]) caja(g, 0, W, y - 0.13, y + 0.13, v, v + 0.05, 0xb9b1a2)
    if (p.torre) {
      box(W * 0.45, H / 2 + 5, -9, 9.5, H + 10, 6.8, 0xf2f0eb)
      box(W * 0.45, H + 10.02, -9, 9.3, 0.06, 6.6, 0x9d978c)
      for (const y of [H + 1.4, H + 4.2, H + 7, H + 9.5]) box(W * 0.45, y, -9, 9.64, 0.85, 6.94, 0xd95f52)
    }
  } else for (let y = 5.95; y < H - 0.2; y += 0.24) line(0, y, W, y, v + 0.006, 0.014, 0x8f4d3a)
  const altas = mier ? [1.5, 4] : [4.4, 7.3]
  for (const x of altas.filter((a) => a < W - 0.6)) {
    for (const y of [6.7, 9.6]) vano(g, detalle, x - 0.75, x + 0.75, y, y + 1.35, 0x55595c, { tile: 'cortina', hojas: 3, d: v + 0.02 })
    vano(g, detalle, x - 0.7, x + 0.7, 3.75, 5.05, 0x4c5054, { tile: 'cortina', hojas: 3 })
  }
  if (mier) {
    if (!detalle) {
      panel(1.7, 1.3, 0.03, 1.5, 1.6, 0xffffff, 'cristal')
      panel(4.1, 1.3, 0.03, 1.7, 2.45, 0xffffff, 'botica')
      letrero(g, false, 3.1, 5.2, 2.62, 3.55, 0xf1efe8, [], 0.16)
    } else {
      g.label('FARMACIA', 4.15, 3.3, 0.175, 1.9, 0.36, 0xc22b26)
      g.label('SAN FRANCISCO', 4.15, 2.86, 0.175, 1.9, 0.28, 0xc22b26)
    }
  } else {
    // Aletas verticales de hormigón junto a la esquina, tienda y reja del
    // pasaje en el extremo norte.
    if (!detalle) {
      for (const a of [0.8, 1.5, 2.2, 2.9]) box(a, 8.7, v + 0.14, 0.14, 5.2, 0.3, 0xa89c8c)
      panel(1.6, 1.35, 0.03, 1.8, 2.45, 0xffffff, 'botica')
      panel(4.3, 1.5, 0.03, 1.4, 1.6, 0xffffff, 'cristal')
      panel(6, 1.35, 0.03, 1, 2.4, 0x7fb043)
      panel(W - 0.95, 1.3, 0.03, 1.6, 2.5, 0x2a2c30)
      letrero(g, false, 0.4, 2.7, 2.62, 3.55, 0xf1efe8, [], 0.16)
    } else {
      g.label('FARMACIA', 1.55, 3.3, 0.175, 2, 0.36, 0xc22b26)
      g.label('SAN FRANCISCO', 1.55, 2.86, 0.175, 2, 0.28, 0xc22b26)
      for (let a = W - 1.7; a < W - 0.15; a += 0.15) panel(a, 1.3, 0.07, 0.03, 2.5, 0x1f2124)
      g.ring(W - 0.95, 1.6, 0.075, 0.45, 0.45, 0.04, 0x1f2124, 18)
    }
  }
}

// Edificio racionalista contiguo: franjas de mosaico celeste entre filas de
// ventanas blancas apaisadas.
function celesteWashington(g, detalle) {
  const { W, H, box, band, panel } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.55, 0x9a917d)
    pano(g, 0, W, 0.55, 3.45, 0xc9bfa6)
    for (const [y, h] of [[4, 0.9], [7.05, 1.2], [H - 0.7, 1.15]]) {
      band(y, h, 0.14, 0x7698ad)
      for (const s of lados) band(y + (s * h) / 2, 0.07, 0.2, 0xc9c3ac)
    }
    for (const a of [0.15, W - 0.15]) box(a, H / 2, 0.06, 0.3, H, 0.12, 0xcfc6a6)
  }
  const b = (W - 0.9) / 4
  for (let i = 0; i < 4; i++) {
    const x = 0.45 + (i + 0.5) * b
    for (const y of [4.65, 7.85]) {
      vano(g, detalle, x - 0.8, x + 0.8, y, y + 1.35, 0xeeeadf, { tile: 'cristal', hojas: 4 })
      if (detalle) panel(x, y + 0.95, 0.115, 1.6, 0.05, 0xeeeadf)
      else if (i) box(x - b / 2, y + 0.7, 0.05, 0.32, 1.6, 0.1, 0xd8cfb4)
    }
  }
  for (const [x, w] of [[1.65, 1.5], [3.95, 1.5], [7.9, 1.4]]) vano(g, detalle, x - w / 2, x + w / 2, 1.35, 2.7, 0xb9b7a9, { tile: 'cristal', reja: 0xc9c7ba, hojas: 3 })
  hoja(g, detalle, 5.35, 6.35, 2.75, 0x4f7d9a, { marco: 0x3b6079, hojas: 1, tile: 'madera' })
}

// Casa neoclásica verde agua: pilastras acanaladas con capitel, cornisa y
// dos puertas de medio punto.
function aguaWashington(g, detalle) {
  const { W, H, box, band, line } = g
  const blanco = 0xd9dccb
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.55, 0x8f8878)
    band(H - 0.12, 0.24, 0.42, blanco)
    band(H - 0.4, 0.16, 0.26, blanco)
    band(H - 0.85, 0.1, 0.14, blanco)
    for (const a of [2.5, 6.9]) {
      box(a, 2.2, 0.08, 0.36, 3.6, 0.16, blanco)
      box(a, 4.05, 0.14, 0.56, 0.42, 0.28, tinte(blanco, 0.95))
      box(a, 0.45, 0.1, 0.5, 0.8, 0.2, tinte(blanco, 0.9))
    }
  } else {
    for (let y = 0.95; y < 4; y += 0.34) for (const [a0, a1] of [[0, 0.2], [1.75, 2.3], [2.7, 3.65], [5.75, 6.7], [7.1, W]]) line(a0, y, a1, y, 0.012, 0.03, 0x5fa58c)
    for (const a of [2.5, 6.9]) for (const s of [-0.1, 0, 0.1]) line(a + s, 0.95, a + s, 3.8, 0.17, 0.025, 0xb5bba8)
  }
  for (const x of [0.97, 4.7]) {
    medioPunto(g, detalle, x - 0.75, x + 0.75, 0.08, 3.1, { marco: blanco, rim: 0.2, fondo: 0x5b3c24, reja: null, d: 0.13 })
    if (!detalle) pano(g, x - 0.75, x + 0.75, 0.08, 2.35, 0x855a34, 0.045, 'porton')
    else for (let k = 1; k < 6; k++) { const t = (Math.PI * k) / 6; line(x, 2.35, x + Math.cos(t) * 0.72, 2.35 + Math.sin(t) * 0.72, 0.06, 0.045, 0x855a34) }
  }
}

// Casa celeste venida a menos, con cornisa de canecillos, un frontón curvo y
// la habitación de ladrillo añadida sobre el extremo izquierdo.
function celesteViejaWashington(g, detalle) {
  const { W, H, box, band, line, arch, panel } = g
  const piedra = 0xc9c1a8
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.6, 0x8b7f6d)
    band(H - 0.1, 0.2, 0.4, piedra)
    band(H - 0.36, 0.16, 0.22, tinte(piedra, 0.9))
    band(H - 1.35, 0.1, 0.12, piedra)
    box(2.4, H + 1.35, -2.4, 4.8, 2.7, 4.7, 0xa45a47)
    box(2.4, H + 2.75, -2.4, 5, 0.12, 4.9, 0x8d8a82)
    panel(2.6, H + 1.35, -0.03, 2, 1.35, 0x8c7a78, 'cortina')
    box(6.9, H + 0.35, 0, 3, 0.7, 0.3, 0xbcc3bb)
    arch(7.4, H + 0.7, 0.18, 0.55, 0.5, 0.16, piedra, 0xbcc3bb, 12, 0.1)
    for (const a of [1.2, 6.2, 8.6, 11.4, 14.2]) box(a, H - 0.85, 0.12, 0.3, 0.8, 0.24, piedra)
  } else {
    for (let a = 0.2; a < W; a += 0.36) box(a, H - 0.52, 0.12, 0.12, 0.18, 0.24, tinte(piedra, 0.8))
    for (let y = 0.9; y < H - 1.6; y += 0.4) for (const [a0, a1] of [[0, 3.2], [4.4, 4.9], [6.7, 9.2], [11.2, 12.2], [13.4, W]]) line(a0, y, a1, y, 0.012, 0.028, 0x7f9fae)
    for (const [a, y] of [[2, 1.1], [8, 0.8], [12.8, 1.2], [14.8, 3.2]]) panel(a, y, 0.014, 0.9, 0.45, 0xa89c86)
  }
  hoja(g, detalle, 3.3, 4.3, 2.75, 0xb0703c, { marco: 0x6f4a2c, hojas: 1, montante: 0.4 })
  hoja(g, detalle, 5, 6.6, 2.9, 0x8b8f8d, { marco: 0xb5ab95, hojas: 2, montante: 0.5 })
  hoja(g, detalle, 9.4, 11, 2.9, 0x93989a, { marco: 0xb5ab95, hojas: 2, montante: 0.5 })
  vano(g, detalle, 7.8, 9, 3.75, 4.45, 0x5a463c, { reja: 0x5a463c })
}

// Torre de muro cortina azul con marcos quebrados de bronce y la aguja
// blanca escalonada sobre la entrada de barrotes.
function espejoWashington(g, detalle) {
  const { W, H, box, band, panel, line, quad } = g
  const bronce = 0x7a5e54, claro = 0xdeddd4, m = 7.1
  const tira = (a, y, b, z, w, c, d = 0.2) => line(a, y, b, z, d, w, c)
  if (!detalle) {
    pano(g, 0, W, 0.05, 3.3, 0xd2cbbb)
    pano(g, 0.1, W - 0.1, 3.35, H - 0.3, 0x2f5580, 0.02, 'espejo')
    band(3.35, 0.25, 0.3, bronce)
    band(H - 0.15, 0.3, 0.35, bronce)
    for (const s of lados) {
      tira(m + s * 0.35, 10.2, m + s * 2.6, 9.7, 0.55, claro, 0.3)
      tira(m + s * 2.4, 9.95, m + s * 4.6, 6.6, 0.55, claro, 0.3)
      tira(m + s * 0.2, 9.4, m + s * 4.9, 4.3, 0.26, bronce, 0.24)
      tira(m + s * 0.6, 7.3, m + s * 2.6, 7, 0.24, bronce, 0.24)
      tira(m + s * 2.6, 7, m + s * 4.4, 3.5, 0.24, bronce, 0.24)
      tira(m + s * 2.9, H - 0.4, m + s * 4.6, H - 2.4, 0.26, bronce, 0.24)
      quad([m, 5, 0.34], [m + s * 0.65, 5, 0.34], [m + s * 1.7, 3.5, 0.34], [m, 3.5, 0.34], claro)
    }
    box(m, 7.4, 0.2, 1.35, 5, 0.34, claro)
    quad([m - 0.68, 9.9, 0.37], [m + 0.68, 9.9, 0.37], [m, 10.8, 0.37], [m, 10.8, 0.37], claro)
    for (const y of [7.6, 6.9, 6.2]) for (const s of lados) tira(m, y + 0.45, m + s * 0.75, y, 0.16, bronce, 0.39)
    panel(m, 1.55, 0.03, 4.3, 3, 0x24282c, 'cristal')
    for (const a of [m - 2.2, m - 1, m + 1, m + 2.2]) box(a, 1.6, 0.08, 0.14, 3.2, 0.16, claro)
    for (const x of [1.2, W - 1]) panel(x, 1.3, 0.03, 1.6, 2.4, 0x5f5044, 'metal')
    // Letrero en bandera con el pingüino.
    box(0.95, 5.1, 0.95, 0.16, 0.8, 1.5, 0x2c3f63)
    box(0.95, 6.1, 0.95, 0.14, 1.3, 1, 0x3d6b94)
    box(0.95, 2.4, 1.05, 0.1, 4.6, 0.1, 0x2f5f94)
  } else {
    for (let y = 4.2; y < H - 0.4; y += 0.95) line(0.1, y, W - 0.1, y, 0.035, 0.035, 0x1c3452)
    for (let a = 0.9; a < W; a += 0.95) line(a, 3.4, a, H - 0.3, 0.035, 0.035, 0x1c3452)
    for (let k = 0; k <= 10; k++) { const t = (Math.PI * k) / 10; line(m, 0.35, m + Math.cos(t) * 0.95, 0.5 + Math.sin(t) * 2.5, 0.08, 0.04, 0xd8c48c) }
    for (let a = 0.3; a < W; a += 0.5) if (Math.abs(a - m) > 2.4) line(a, 0.1, a, 3.2, 0.014, 0.02, 0xa79f8f)
  }
}

// Estrecho edificio en obra de cinco plantas, sin cerrar, tras una valla de
// calamina.
function obraWashington(g, detalle) {
  const { W, H, box, panel, line } = g
  if (!detalle) {
    box(W / 2, 1.3, -0.02, W, 2.6, 0.06, 0x9aa1a3)
    box(W / 2, H / 2, -4.6, W, H, 0.3, 0xb0705a)
    for (const a of [0.12, 1.35, W - 0.12]) box(a, H / 2, -0.12, 0.24, H, 0.24, 0xe8e6de)
    for (const a of [0.1, W - 0.1]) box(a, H / 2, -2.4, 0.18, H, 4.6, 0xe5e3db)
    for (let y = 2.9; y < H - 0.5; y += 2.35) {
      box(W / 2, y, -2.3, W, 0.2, 4.6, 0xb9b4a8)
      box(W / 2, y + 0.45, 0, W, 0.75, 0.14, 0xefede6)
      box(W / 2, y + 0.9, 0.02, W, 0.16, 0.26, 0xa3403c)
    }
    box(W / 2, H, -2.3, W + 0.2, 0.24, 4.9, 0xcfcabd)
    panel(1.9, 6.6, -0.2, 2.6, 1.1, 0x3b4650, 'cristal')
  } else for (let a = 0.1; a < W; a += 0.19) line(a, 0.05, a, 2.6, 0.016, 0.03, 0x7f878a)
}

// Casona blanca de una planta con portada de arco bajo un guardapolvo y
// ventanas de medio punto enrejadas.
function arcosWashington(g, detalle) {
  const { W, H, box, band, arch, panel } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 0.65, 0xa39c8d, 0.02, 'piedra')
    band(H - 0.12, 0.22, 0.3, 0xe5e0d2)
    band(H - 1.35, 0.12, 0.16, 0xe5e0d2)
    box(6.8, H + 0.3, -0.05, 3.2, 0.6, 0.3, 0xddd7c8)
    arch(6.8, H + 0.5, 0.14, 0.95, 0.5, 0.18, 0xe9e4d6, 0xddd7c8, 14, 0.08)
    g.quad([5.5, 3.5, 0.05], [8.1, 3.5, 0.05], [8.1, 3.3, 0.75], [5.5, 3.3, 0.75], 0x9a9184)
    box(6.8, 3.28, 0.72, 2.6, 0.08, 0.08, 0x6b5a4c)
  } else for (const [a, y] of [[4, 1.2], [9, 1], [13.6, 1.3]]) panel(a, y, 0.012, 1, 0.35, 0xb9b4aa)
  for (const x of [1.7, 4.3, 10.2, 13.4, 15.6]) medioPunto(g, detalle, x - 0.55, x + 0.55, 1.1, 2.95, { marco: 0xe5e0d2, rim: 0.12, reja: 0xe9e6dd, fondo: 0x4a3a34, d: 0.08 })
  medioPunto(g, detalle, 6.15, 7.45, 0.08, 2.9, { marco: 0xe5e0d2, rim: 0.16, reja: null, fondo: 0x5b3a26, d: 0.1 })
  if (!detalle) pano(g, 6.15, 7.45, 0.08, 2.25, 0x6f4429, 0.05, 'porton')
}

export const edificiosWashington = {
  naranjaWashington,
  iglesiaWashington,
  jardinWashington,
  ladrilloWashington,
  clinicaWashington,
  zincWashington,
  mentaWashington,
  blancoWashington,
  pabellonComando,
  portonComando,
  comandoWashington,
  casonaMier,
  balconMier,
  andinoMier,
  juanaAzurduy,
  adobeMier,
  departamentalMier,
  franjaMier,
  hamacasMier,
  torreFranjas,
  celesteWashington,
  aguaWashington,
  celesteViejaWashington,
  espejoWashington,
  obraWashington,
  arcosWashington,
}
