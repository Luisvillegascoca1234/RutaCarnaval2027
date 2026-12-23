import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { CARTEL, CHAPA, MADERA, MOLDURA } from './materia'

// Piezas compartidas por las fachadas de Bolívar (Presidente Montes–Camacho),
// Washington (Bolívar–Sucre) y Camacho (Adolfo Mier–Bolívar). Los vanos se
// dan por sus bordes [a0, a1, y0, y1] en metros, tal como se midieron en los
// alzados rectificados de las panorámicas de agosto de 2015.
export const lados = [-1, 1]
export const cal = 0xf4f0e4, blanco = 0xf3f2ec, hierro = 0x333435, sombra = 0x2b2725, vidrio = 0x28313a
export const nogal = 0x5c3626
const tricolor = [0xc22b32, 0xf2c230, 0x1e7d4b]

// Oscurecer o aclarar un tono sin cambiar su matiz ni su materia (materia.js).
export function tinte(c, f) {
  let r = c & ~0xffffff
  for (const s of [16, 8, 0]) r |= Math.min(255, Math.round(((c >> s) & 255) * f)) << s
  return r
}

// Pone materia a un color que aún no la trae. La carpintería parda es de
// madera; la blanca, la gris o la de color, de chapa pintada.
export const con = (materia, c) => typeof c !== 'number' || c >>> 24 ? c : materia | c
export const carpinteria = (c) => con((c >> 16 & 255) > 1.3 * (c & 255) ? MADERA : CHAPA, c)

// Tablero pintado con sus cuarterones: hojas de ancho igual y tres recuadros
// por hoja. Conserva el color de la carpintería, que las muestras de madera
// oscurecen. paneles permite vidrios claros o traslúcidos.
export function tablero(g, a0, a1, y0, y1, color, d, { hojas = 1, paneles, filas = [0.3, 0.27, 0.27] } = {}) {
  const c = carpinteria(color)
  paneles ??= tinte(c, 0.8)
  const b = (a1 - a0) / hojas, h = y1 - y0, m = Math.min(0.12, b * 0.16)
  g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, h, c)
  for (let i = 0; i < hojas; i++) {
    let y = y0 + h * 0.045
    for (const f of filas) {
      g.panel(a0 + (i + 0.5) * b, y + (f * h) / 2, d + 0.006, b - 2 * m, f * h - 0.03, paneles)
      y += f * h + h * 0.035
    }
  }
}
const pintadas = new Set(['porton', 'madera', 'cochera'])

// Paño de color sobre el muro, de borde a borde.
export function pano(g, a0, a1, y0, y1, c, d = 0.008, tile) {
  if (pintadas.has(tile)) return tablero(g, a0, a1, y0, y1, c, d, { hojas: Math.max(1, Math.round((a1 - a0) / (tile === 'cochera' ? 0.5 : 0.75))) })
  g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, tile)
}

// Caja por sus bordes: a0..a1, y0..y1 y profundidad d0..d1.
export function caja(g, a0, a1, y0, y1, d0, d1, c) {
  g.box((a0 + a1) / 2, (y0 + y1) / 2, (d0 + d1) / 2, a1 - a0, y1 - y0, d1 - d0, c)
}

// Zócalo corrido con muestra de piedra o azulejo (null = liso).
export function zocalo(g, h, c, tile = 'piedra', d = 0.012, a0 = 0, a1 = g.W) {
  const n = Math.max(1, Math.ceil((a1 - a0) / 2.6)), paso = (a1 - a0) / n
  for (let i = 0; i < n; i++) g.panel(a0 + (i + 0.5) * paso, 0.05 + h / 2, d, paso, h, c, tile)
}

// Ventana medida por sus bordes, con reja opcional.
export function vano(g, detalle, a0, a1, y0, y1, marco, o = {}) {
  const { tile = 'visillo', hojas = 2, reja, d = 0.04 } = o
  const x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  ventana(g, detalle, x, y, b, h, marco, tile, d, hojas)
  if (detalle && reja != null) rejas(g, x, y, d + 0.11, b, h, reja)
}

// Puerta medida por sus bordes: hoja, marco, montante y tirador.
export function hoja(g, detalle, a0, a1, y1, color, o = {}) {
  const { tile = 'porton', marco = 0x3a2c25, y0 = 0.08, d = 0.03, hojas = a1 - a0 > 1.05 ? 2 : 1, montante = 0, reja, paneles } = o
  const { panel, frame, box } = g, x = (a0 + a1) / 2, b = a1 - a0, h = y1 - y0, alto = h - montante
  if (!detalle) {
    panel(x, y0 + h / 2, d - 0.012, b + 0.14, h + 0.08, sombra)
    if (pintadas.has(tile)) tablero(g, a0, a1, y0, y0 + alto, color, d, { hojas, paneles })
    else panel(x, y0 + alto / 2, d, b, alto, color, tile)
    if (montante) panel(x, y1 - montante / 2, d, b, montante, 0xffffff, 'cristal')
    return
  }
  const cerco = carpinteria(marco)
  frame(x, y0 + h / 2, d + 0.07, b, h, cerco, 0.06, 0.1)
  for (let i = 1; i < hojas; i++) box(a0 + (b * i) / hojas, y0 + alto / 2, d + 0.03, 0.045, alto, 0.04, cerco)
  if (montante) box(x, y1 - montante, d + 0.03, b, 0.06, 0.05, cerco)
  box(x + b * 0.2, 1.1, d + 0.05, 0.04, 0.16, 0.05, 0xb89755)
  if (reja != null) rejas(g, x, y0 + h / 2, d + 0.09, b, h, reja)
}

// Recuadro saliente (jambas y dintel) alrededor de un vano que llega al suelo
// o, con cerrado, por los cuatro lados.
export function recuadro(g, a0, a1, y0, y1, t, color, d = 0.08, cerrado = false) {
  const c = con(MOLDURA, color)
  caja(g, a0 - t, a0, y0, y1 + t, 0, d, c)
  caja(g, a1, a1 + t, y0, y1 + t, 0, d, c)
  caja(g, a0, a1, y1, y1 + t, 0, d, c)
  if (cerrado) caja(g, a0 - t, a1 + t, y0 - t, y0, 0, d, c)
}

// Vano de medio punto entre a0 y a1 hasta la clave y1, con rosca saliente,
// reja y abanico opcionales. ciego deja la hornacina del color de la rosca.
export function medioPunto(g, detalle, a0, a1, y0, y1, o = {}) {
  const { rim = 0.2, marco = 0xe6dbb6, fondo = vidrio, tile = 'cristal', reja = 0xf1f1ec, abanico = false, ciego = false, d = 0.12, arranque } = o
  const { panel, arch, box, line } = g, x = (a0 + a1) / 2, b = a1 - a0, r = b / 2
  const ry = arranque ? y1 - arranque : r, ya = y1 - ry
  if (!detalle) {
    panel(x, (y0 + ya) / 2, 0.03, b, ya - y0, ciego ? marco : 0xffffff, ciego ? undefined : tile)
    arch(x, ya, d, r, ry, rim, marco, ciego ? marco : fondo, 14, d - 0.03)
    for (const s of lados) box(x + s * (r + rim / 2), (y0 + ya) / 2, d / 2, rim, ya - y0, d, marco)
    return
  }
  if (ciego || reja == null) return
  const n = Math.max(4, Math.round(b / 0.17))
  for (let i = 1; i < n; i++) panel(a0 + (b * i) / n, (y0 + ya) / 2, d - 0.05, 0.026, ya - y0, reja)
  for (const f of [0.06, 0.5, 0.96]) panel(x, y0 + (ya - y0) * f, d - 0.048, b, 0.04, reja)
  if (abanico) {
    for (let k = 1; k < 7; k++) {
      const t = (Math.PI * k) / 7
      line(x, ya, x + Math.cos(t) * r * 0.96, ya + Math.sin(t) * ry * 0.96, d - 0.05, 0.035, reja)
    }
    g.ring(x, ya, d - 0.05, r * 0.42, ry * 0.42, 0.035, reja, 10)
  }
}

// Balcón de balaustres sobre losa moldurada entre a0 y a1.
export function balaustrada(g, detalle, a0, a1, y, color, vuelo = 0.62, alto = 0.86) {
  const c = con(MOLDURA, color)
  const { box } = g, x = (a0 + a1) / 2, b = a1 - a0
  if (!detalle) {
    box(x, y, vuelo / 2, b, 0.18, vuelo, c)
    box(x, y - 0.16, vuelo * 0.4, b - 0.2, 0.14, vuelo * 0.8, c)
    box(x, y + alto, vuelo - 0.1, b, 0.12, 0.22, c)
    for (const s of lados) box(x + s * (b / 2 - 0.1), y + alto / 2, vuelo - 0.1, 0.2, alto - 0.12, 0.2, c)
    return
  }
  const n = Math.max(3, Math.round(b / 0.24))
  for (let i = 1; i < n; i++) {
    const a = a0 + (b * i) / n
    box(a, y + alto / 2, vuelo - 0.1, 0.08, alto * 0.72, 0.08, c)
    box(a, y + alto * 0.42, vuelo - 0.1, 0.13, alto * 0.24, 0.13, c)
  }
}

// Letrero adosado por sus bordes: placa en la pasada base y una o varias
// líneas [texto, alto, color, desfase vertical] en la de detalle.
export function letrero(g, detalle, a0, a1, y0, y1, fondo, lineas, d = 0.1) {
  const x = (a0 + a1) / 2, y = (y0 + y1) / 2
  if (!detalle) {
    if (fondo != null) caja(g, a0, a1, y0, y1, 0, d, con(CARTEL, fondo))
    return
  }
  for (const [texto, alto, color, dy = 0, dx = 0] of lineas) g.label(texto, x + dx, y + dy, d + 0.012, (a1 - a0) * 0.92, alto, color)
}

// Letrero colgante perpendicular a la fachada, con texto en ambas caras. Con
// vertical las letras van apiladas; giro=1 las tumba como en «POLICÍA».
export function colgante(g, detalle, x, y0, y1, d0, d1, fondo, lineas, o = {}) {
  const { marco = hierro, vertical = false, grueso = 0.14 } = o
  const { box, label } = g, y = (y0 + y1) / 2, d = (d0 + d1) / 2, alto = y1 - y0, largo = d1 - d0
  if (!detalle) {
    for (const k of lados) box(x, y + k * alto * 0.4, d0 / 2, 0.06, 0.06, d0, marco)
    box(x, y, d, grueso - 0.03, alto + 0.07, largo + 0.07, marco)
    box(x, y, d, grueso, alto, largo, con(CARTEL, fondo))
    return
  }
  for (const s of lados) {
    const giro = (-s * Math.PI) / 2, a = x + s * (grueso / 2 + 0.012)
    if (vertical) {
      const [texto, h, color] = lineas[0], paso = (alto - 0.16) / texto.length
      for (let j = 0; j < texto.length; j++) label(texto[j], a, y + (texto.length / 2 - j - 0.5) * paso, d, largo * 0.8, h, color, giro)
    } else for (const [texto, h, color, dy = 0] of lineas) label(texto, a, y + dy, d, largo * 0.9, h, color, giro)
  }
}

// Bandera boliviana en un asta corta inclinada hacia la calle.
export function banderaBolivia(g, detalle, x, y) {
  if (!detalle) return
  g.box(x, y, 0.3, 0.04, 1.5, 0.04, hierro)
  g.flag(x, y + 0.55, 0.36, 0.95, 0.6, tricolor)
}

// Alero de calamina o teja: faldón corto entre a0 y a1 que cae hacia la calle.
export function marquesina(g, a0, a1, y0, y1, vuelo, c, canto) {
  g.quad([a0, y1, 0.02], [a1, y1, 0.02], [a1, y0, vuelo], [a0, y0, vuelo], con(CHAPA, c))
  if (canto != null) caja(g, a0, a1, y0 - 0.1, y0 + 0.03, vuelo - 0.05, vuelo, canto)
}

// Faldón visible detrás del pretil o del alero: sube desde la calle y vuelve
// a caer hacia el patio. Las medianeras se cierran con su hastial.
// limatesa: 'inicio' o 'fin' recoge la cumbrera en la esquina, donde el faldón
// se encuentra con el de la otra calle.
export function faldon(g, a0, a1, y, alto, fondo, c, { vuelo = 0.45, canto = 0x6b4d3c, hastial = g.p.color, tras = 0.45, limatesa } = {}) {
  const cima = -fondo, c0 = a0 + (limatesa === 'inicio' ? fondo : 0), c1 = a1 - (limatesa === 'fin' ? fondo : 0)
  if (limatesa === 'inicio') a0 -= vuelo
  if (limatesa === 'fin') a1 += vuelo
  g.quad([a0, y, vuelo], [a1, y, vuelo], [c1, y + alto, cima], [c0, y + alto, cima], c)
  g.quad([c0, y + alto, cima], [c1, y + alto, cima], [c1, y, cima - fondo * tras * 2], [c0, y, cima - fondo * tras * 2], c)
  for (const a of [c0 === a0 && a0, c1 === a1 && a1]) if (a !== false) g.quad([a, y, 0], [a, y + alto, cima], [a, y, cima - fondo * tras * 2], [a, y, cima], hastial)
  caja(g, a0, a1, y - 0.13, y + 0.02, vuelo - 0.08, vuelo + 0.02, canto)
}
// Canales de teja o de calamina sobre un faldón declarado con faldon().
export function canales(g, a0, a1, y, alto, fondo, tonos, { vuelo = 0.45, paso = 0.3, limatesa } = {}) {
  const n = Math.max(2, Math.round((a1 - a0) / paso)), b = (a1 - a0) / n, total = alto, largo = fondo
  for (let i = 0; i < n; i++) {
    const a = a0 + i * b, c = tonos[i % tonos.length]
    // Junto a la limatesa las canales se acortan en diagonal.
    const f = limatesa === 'inicio' ? Math.min(1, (a - a0) / largo) : limatesa === 'fin' ? Math.min(1, (a1 - a - b) / largo) : 1
    if (f < 0.08) continue
    const alto = total * f, fondo = largo * f
    g.quad([a + b * 0.12, y + 0.02, vuelo + 0.02], [a + b * 0.5, y + 0.1, vuelo + 0.02], [a + b * 0.5, y + alto + 0.1, -fondo], [a + b * 0.12, y + alto + 0.02, -fondo], c)
    g.quad([a + b * 0.5, y + 0.1, vuelo + 0.02], [a + b * 0.88, y + 0.02, vuelo + 0.02], [a + b * 0.88, y + alto + 0.02, -fondo], [a + b * 0.5, y + alto + 0.1, -fondo], c)
  }
}
