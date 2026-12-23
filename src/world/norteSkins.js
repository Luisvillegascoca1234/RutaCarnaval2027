// Elevations from the five north-facing Street View stops, including the return
// walls around each intersection. All artwork is drawn locally, independently
// of the Google panorama. Heights and depths are estimates in metres.
import { villarroelLots, villarroelAt, villarroelPaint, villarroelDetail } from './villarroel'
import { chacoLots, chacoPaint, chacoDetail } from './chaco'
import { seisLots, seisAt, seisPaint, seisDetail } from './avenidaSeis'
import { desconches, laguna } from './desconche'
import { leonLots, leonAt, leonPaint, leonDetail, quioscosLeon } from './norteLeon'
import { marketLots, marketAt, marketPaint, marketDetail } from './norteMercado'
import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { windowGlass } from './glass'
import { surfaceFinish } from './patina'
import { garabato } from './firmasAerosol'
import { cursiva } from './letraCursiva'
import city from './startBlocks'
import { nearest, sample, random } from './path'
import { splitFrontage } from './frontage'
import { originalRing } from './lineaMunicipal'
import { additionalLots, streetIdentities, illustrate, ornaments } from './norteAvenida'

// Albedo, height and roof type. Numbered slots are local to this second atlas.
const studies = [
  [0xbc8b78, 6.1, 'flat'], // 0 brick and corrugated metal
  [0xe4d8bf, 5.57, 'flat'], // 1 adjoining garage doors
  [0xe9dec3, 5.95, 'flat'], // 2 cream house with flag
  [0x96b4ae, 3.82, 'zinc'], // 3 low garages
  [0xb4a998, 6.38, 'zinc'], // 4 rail warehouse
  [0xaf805e, 4.15, 'zinc'], // 5 blue corner gate
  [0xd1b992, 13.87, 'flat'], // 6 old industrial block
  [0xe0d1ae, 6.46, 'flat'], // 7 adjoining workshop
  [0xc4ae92, 19.96, 'flat'], // 8 hotel ground floor and strips
  [0xf1d5af, 12.18, 'flat'], // 9 white and coral hotel
  [0xd9ba83, 7.08, 'flat'], // 10 Aroma main elevation
  [0xd9ba83, 7.08, 'flat'], // 11 Aroma return
  [0xe2c99c, 9.75, 'flat'], // 12 Aroma third floor
  [0xd3c7b3, 2.51, 'flat'], // 13 old wall
  [0xe8e7dc, 23.23, 'flat'], // 14 white tower
  [0xc2ab8d, 3.91, 'flat'], // 15 old cement wall
  [0xa27763, 4.06, 'flat'], // 16 rusty sheets
  [0xeee6d9, 8.56, 'flat'], // 17 white house
  [0xc66c57, 12.88, 'flat'], // 18 equipment store
  [0xd3b391, 3.93, 'tile'], // 19 hardware shop
  [0xcca89b, 4.28, 'zinc'], // 20 cantina
  [0xd8c7a0, 4.07, 'zinc'], // 21 Fuente de Vida
  [0xa9523f, 10.3, 'flat'], // 22 red facade
  [0xbab7a9, 6.98, 'flat'], // 23 low plaster
  [0xd2bc9c, 15.8, 'flat'], // 24 cream hotel return
  [0x9e967e, 3.1, 'flat'], // 25 painted railway wall
  [0xdaaf7d, 12.25, 'flat'], // 26 golden ochre glazing bands
  [0xe8e1d8, 11.7, 'flat'], // 27 white and blue office
  [0xb9755b, 12.3, 'flat'], // 28 open concrete structure
  [0xbc856e, 4.16, 'zinc'], // 29 salmon return
  [0xf2e1ca, 4, 'flat'], // 30 painted billboard
  [0xab6449, 4, 'flat'], // 31 advert on the side wall
  [0xc2af97, 3.03, 'flat'], // 32 ventilated wall, end of depot
  [0xe2decd, 7.04, 'tile'], // 33 tiled corner on the side street
  [0xe5e1d7, 24.35, 'flat'], // 34 high red and white hotel
  [0x627c92, 4.18, 'zinc'], // 35 blue warehouse
  [0xcc933f, 10.93, 'flat'], // 36-38 Unidad Educativa 10 de Febrero
  [0xcc933f, 10.93, 'flat'],
  [0xcc933f, 10.93, 'flat'],
  [0xf1eee6, 8.98, 'flat'], // 39 white and blue corner
  [0xc44439, 6.39, 'flat'], // 40 red shop
  [0xd4a16b, 3.74, 'zinc'], // 41 plaster and old door
  [0xe3ded2, 5.21, 'zinc'], // 42 storage shed
  [0xab9c85, 5.32, 'flat'], // 43 old wall by the bridge
  [0x778793, 10.33, 'zinc'], // 44 slate grey, segmental arches
  [0xc3c3b6, 12.13, 'flat'], // 45 green mirror windows
  [0xbc765c, 37.2, 'flat'], // 46 unfinished highrise by the market
  [0xccb8a2, 13.39, 'flat'], // 47 market
  [0xdcb38a, 16.56, 'flat'], // 48 arcade above the green glass
  [0xefdfce, 12.88, 'flat'], // 49 school at the railway footbridge
  [0xf0e6d8, 12.04, 'flat'], // 50 upper floors over the market
  [0xdbafa6, 12.74, 'flat'], // 51 mauve corner
  [0xe7cfb0, 3.92, 'tile'], // 52 patched plaster
  [0xc88761, 6.27, 'zinc'], // 53 faded paint, market
  [0xdedbd1, 12.15, 'flat'], // 54 jade glass office
  [0xdabc94, 13.71, 'flat'], // 55 bright return wall
  ...additionalLots,
  ...villarroelLots,
  ...chacoLots,
  ...seisLots,
  ...leonLots,
  ...marketLots,
]
const villarroelStart = 56 + additionalLots.length
const chacoStart = villarroelStart + villarroelLots.length
const seisStart = chacoStart + chacoLots.length
const leonStart = seisStart + seisLots.length
const marketStart = leonStart + leonLots.length

export function studyAt({ m, side, dist, v }) {
  if (m === 0 && dist < 65 && Math.abs(v) > 0.91) {
    if (side < 0 && dist > 18) return chacoStart + (dist < 30 ? 11 : dist < 42 ? 12 : 13)
    if (side > 0 && dist > 16) return chacoStart + (dist < 26 ? 15 : 14)
  }
  if (dist > 41) return -1
  if (side < 0 && dist < 14 && m > 61 && m < 170 && Math.abs(v) > 0.87) {
    if (m < 72) return chacoStart + 16
    return chacoStart + 3 + Math.min(7, Math.floor((m - 72) / 12.22))
  }
  const east = side === 1,
    facing = Math.abs(v) > 0.69
  const avenida = seisAt(m, east, facing, dist)
  if (avenida !== undefined) return seisStart + avenida
  const leon = leonAt(m, side, dist)
  if (leon !== undefined) return leonStart + leon
  const market = marketAt(m, side, dist)
  if (market !== undefined) return marketStart + market
  if (!east && m > 157 && m < 173 && dist < 30) return facing ? 58 : 5
  if (east) {
    const idx = villarroelAt(m, facing, dist)
    if (idx !== undefined) return villarroelStart + idx
    if (m > 23 && m < 49 && dist < 15) return chacoStart + (m < 32 ? 0 : facing ? 1 : 2)
  }
  const identity = streetIdentities(m, east, facing, dist)
  if (identity !== undefined) return identity
  if (m < 170 && !east) return m < 53 ? 4 : m < 76 ? 32 : m < 157 ? 25 : 5
  if (m < 53 && east && facing) {
    if (m < 0.5) return 0
    if (m < 11) return 1
    if (m < 23) return 2
    if (m < 32) return 3
  }
  if (east && m > 52 && m < 169 && dist < 30) {
    if (m < 70) return 33
    if (m < 81) return 17
    if (m < 90) return 45
    if (m < 102) return 54
    if (m < 153) return 6
    return 7
  }
  if (east && m > 198 && m < 217 && dist < 35) return dist > 24 ? 24 : 8
  if (east && m > 217 && m < 233) return 9
  if (east && m > 231 && m < 282 && facing) {
    if (m < 240) return 54
    if (m < 249) return 3
    if (m < 260) return -1
    if (m < 274) return 26
    return 23
  }
  if (!east && m > 245 && m < 286) return 25
  if (m > 284 && m < 332 && east) {
    if (m < 290) return 23
    if (!facing) return m < 300 ? 11 : 12
    return m < 307 ? 10 : m < 321 ? 12 : 17
  }
  if (!east && m > 287 && m < 420) {
    if (m < 351) return 13
    if (m < 366) return 29
    if (m < 378) return 41
    if (m < 398) return 34
    return m < 410 ? 40 : 21
  }
  if (east && m > 340 && m < 414) return m < 353 ? 3 : m < 382 ? 35 : m < 409 ? 39 : 23
  if (east && m > 415 && m < 455) return m < 435 ? 39 : 26
  if (east && m >= 455 && m <= 485) return m < 469 ? 7 : 17
  if (!east && m >= 467 && m <= 509) return m < 480 ? 26 : m < 492 ? 34 : 15
  if (!east && m > 417 && m < 467) return m < 445 ? 16 : m < 451 ? 22 : 28
  if (east && m > 485 && m < 553) return m < 518 ? 32 : m < 538 ? 15 : 40
  if (!east && m > 509 && m < 553) return m < 522 ? 38 : m < 536 ? 37 : m < 544 ? 36 : 28
  if (east && m > 556 && m < 627) return m < 580 ? 28 : m < 592 ? 23 : m < 611 ? 32 : 40
  if (!east && m > 570 && m < 629) return m < 586 ? 26 : m < 601 ? 22 : m < 608 ? 17 : 35
  if (east && m > 630 && m < 676) return m < 649 ? 27 : m < 657 ? 28 : 15
  if (!east && m > 630 && m < 679) return m < 649 ? 26 : m < 661 ? 15 : 16
  if (east && m > 692 && m < 758) return m < 701 ? 15 : m < 713 ? 17 : m < 728 ? 3 : m < 740 ? 23 : 27
  if (!east && m > 749 && m < 778) return 22
  if (east && m > 750 && m < 841) return m < 769 ? 40 : m < 789 ? 23 : m < 810 ? 40 : m < 826 ? 32 : 3
  if (!east && m > 777 && m < 830) return m < 800 ? 41 : m < 817 ? 22 : 41
  if (m >= 840 && m < 901) return east ? (m < 862 ? 15 : m < 879 ? 33 : 23) : m < 865 ? 42 : 15
  if (m >= 901 && m < 977 && dist < 24)
    return east ? (m < 934 ? 49 : m < 944 ? 52 : m < 968 ? 32 : 23) : m < 916 ? 35 : m < 941 ? 41 : 43
  if (!east && m > 975 && m < 1024 && dist < 23) return m < 999 ? 43 : 41
  if (!east && m > 1027 && m < 1065 && dist < 27) return 43
  if (east && m > 982 && m < 1057 && dist < 25) return m < 995 ? 52 : m < 1019 ? 22 : m < 1043 ? 23 : 17
  if (!east && m > 1064 && m < 1098 && dist < 26) return 18
  if (east && m > 1058 && m < 1090 && dist < 27) return m < 1071 ? 22 : 21
  if (east && m > 1102 && m < 1122) return dist < 26 ? 19 : 28
  if (!east && m >= 1100 && m < 1120 && dist < 25) return facing ? 20 : 29
  if (east && m >= 1122 && m < 1173)
    return m < 1131 ? 15 : m < 1140 ? 40 : m < 1153 ? 17 : m < 1162 ? 28 : 44
  if (!east && m >= 1120 && m < 1170) return m < 1139 ? 23 : m < 1154 ? 17 : 16
  if (east && m >= 1173 && m < 1226) return m < 1195 ? 44 : m < 1209 ? 23 : 14
  if (!east && m >= 1170 && m < 1226) return m < 1194 ? 45 : m < 1205 ? 28 : 17
  if (east && m > 1227 && m < 1319)
    return m < 1241 ? 23 : m < 1263 ? 28 : m < 1285 ? 46 : m < 1294 ? 27 : m < 1307 ? 55 : 48
  if (!east && m > 1227 && m < 1481 && dist < 26) return 42
  if (east && m > 1320 && m < 1417)
    return m < 1341 ? 48 : m < 1355 ? 50 : m < 1366 ? 47 : m < 1386 ? 50 : m < 1400 ? 54 : 51
  if (east && m > 1417 && m < 1480) return m < 1439 ? 53 : m < 1450 ? 52 : 32
  return -1
}

export function studyProfile(w, previous) {
  const id = studyAt(w)
  if (id < 0) return previous
  const [color, h, roof] = studies[id]
  return {
    ...previous,
    study: id,
    h,
    color,
    roof,
    plainRoof: true,
    gym: previous.gym && id < leonStart,
    customRoof:
      (previous.gym && id >= leonStart) ||
      id === 4 ||
      (id >= chacoStart && id < seisStart) ||
      (w.m < 170 && w.side < 0 && w.m > 76 && w.dist < 14),
    bare: previous.bare && id < chacoStart,
    depot: id === 4,
    hotel: id === 8,
    warehouse: [4, 5, 13, 16, 19, 20, 21, 25, 29, 32, 34, 35, 41, 42, 43, 52].includes(id),
  }
}

const plans = []
const rgb = (n) => '#' + n.toString(16).padStart(6, '0')
const cream = 0xe6d6b2,
  stone = 0xbaa58f,
  blue = 0x55727d,
  iron = 0x443b32,
  black = 0x242325,
  white = 0xf4edd9,
  rust = 0x844539,
  mint = 0x92aea4

const masonryTiles = new Map()
const patternCache = new WeakMap()
const noopGrad = { addColorStop() {} }
const noopCtx = {
  mudo: true,
  save() {},
  restore() {},
  beginPath() {},
  rect() {},
  clip() {},
  fillRect() {},
  strokeRect() {},
  moveTo() {},
  lineTo() {},
  bezierCurveTo() {},
  quadraticCurveTo() {},
  arc() {},
  ellipse() {},
  closePath() {},
  fill() {},
  stroke() {},
  fillText() {},
  strokeText() {},
  translate() {},
  scale() {},
  rotate() {},
  transform() {},
  setTransform() {},
  drawImage() {},
  createLinearGradient: () => noopGrad,
  createRadialGradient: () => noopGrad,
  createPattern: () => null,
}
// Lienzo sin pintura para la pasada que sólo recoge el relieve y los rótulos.
// Lleva la cuenta de los giros y escalas, como hace el de verdad.
function lienzoMudo() {
  const pila = []
  let m = [1, 0, 0, 1, 0, 0]
  const por = (a, b, c, d, e, f) => {
    const [A, B, C, D, E, F] = m
    m = [A * a + C * b, B * a + D * b, A * c + C * d, B * c + D * d, A * e + C * f + E, B * e + D * f + F]
  }
  return {
    ...noopCtx,
    save: () => pila.push(m),
    restore: () => (m = pila.pop() || m),
    translate: (x, y) => por(1, 0, 0, 1, x, y),
    scale: (x, y) => por(x, 0, 0, y, 0, 0),
    rotate: (g) => por(Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0),
    matriz: () => m,
  }
}
const deBulto = !isPhone()
let regla = null, cola = null
function anchoTexto(msg, font) {
  regla ??= document.createElement('canvas').getContext('2d')
  regla.font = 'bold 100px ' + font
  return regla.measureText(msg).width / 100
}

function getPattern(ctx, key, makeTile) {
  let map = patternCache.get(ctx)
  if (!map) {
    map = new Map()
    patternCache.set(ctx, map)
  }
  let pat = map.get(key)
  if (!pat) {
    let tile = masonryTiles.get(key)
    if (!tile) {
      tile = makeTile()
      masonryTiles.set(key, tile)
    }
    pat = ctx.createPattern(tile, 'repeat')
    map.set(key, pat)
  }
  return pat
}

function clearPaintCaches() {
  for (const cv of masonryTiles.values()) {
    cv.width = 0
    cv.height = 0
  }
  masonryTiles.clear()
}
function getPebbleDash(ctx) {
  return getPattern(ctx, 'pebble4', () => {
    const cv = document.createElement('canvas')
    cv.width = cv.height = 128
    const g = cv.getContext('2d')
    const r = random(4 * 7367 + 91123)
    for (let i = 0; i < 3300; i++) {
      const x = r() * 128,
        y = r() * 128,
        w = r() * 1.85 + 0.48,
        h = r() * 2
      g.fillStyle = '#5c49383f'
      g.fillRect(x, y, w, h)
      g.fillStyle = '#fff3ce66'
      g.fillRect(x, y + w, w, 0.91)
    }
    return cv
  })
}

function getFineSpeckle(ctx, key, seed, count, colA, colB, sx, sy, minW = 0) {
  return getPattern(ctx, key, () => {
    const cv = document.createElement('canvas')
    cv.width = cv.height = 128
    const g = cv.getContext('2d')
    const r = random(seed)
    for (let i = 0; i < count; i++) {
      g.fillStyle = i % 2 ? colA : colB
      g.fillRect(r() * 128, r() * 128, minW + r() * sx, r() * sy)
    }
    return cv
  })
}

// Every projecting piece takes its own UV crop from the elevation. The
// recesses and support blocks therefore stay registered at any lot width.
function elevation(c, id) {
  const dry = !!c.mudo
  const rand = random(id * 7367 + 36011)
  const relief = [], piezas = [], firmas = [], rejas = [], carteles = [], tiendas = [], roces = []
  const origen = dry ? null : c.getTransform()
  const matriz = () => {
    if (dry) return c.matriz()
    const t = c.getTransform(), k = origen.a
    return [t.a / k, t.b / k, t.c / k, t.d / k, (t.e - origen.e) / k, (t.f - origen.f) / k]
  }
  const recto = () => matriz().every((v, i) => Math.abs(v - (i === 0 || i === 3 ? 1 : 0)) < 1e-6)
  // Las piezas de encima tapan a las de abajo: manda la última que cubre el punto.
  const fondo = (x, y) => {
    for (let k = relief.length - 1; k >= 0; k--) {
      const [a, b, w, h, , d] = relief[k]
      if (x >= a && x <= a + w && y >= b && y <= b + h) return d
    }
    return 0.024
  }
  // Lo que se pinta después encima de un rótulo o de un disco lo quita.
  function tapar(x, y, w, h) {
    const [a, b, e, d, tx, ty] = matriz()
    const xs = [x, x + w].flatMap((u) => [y, y + h].map((v) => [a * u + e * v + tx, b * u + d * v + ty]))
    const X0 = Math.min(...xs.map((p) => p[0])), X1 = Math.max(...xs.map((p) => p[0]))
    const Y0 = Math.min(...xs.map((p) => p[1])), Y1 = Math.max(...xs.map((p) => p[1]))
    for (let k = piezas.length - 1; k >= 0; k--) {
      const { X, Y } = piezas[k]
      if (X > X0 && X < X1 && Y > Y0 && Y < Y1) piezas.splice(k, 1)
    }
    for (let k = tiendas.length - 1; k >= 0; k--) {
      // Lo que cruza de lado a lado o de arriba abajo sin llegar al centro recorta el hueco.
      const t = tiendas[k], { x, y, w, h } = t, X = x + w / 2, Y = y + h / 2
      const ancho = X0 < x + w * 0.1 && X1 > x + w * 0.9, alto = Y0 < y + h * 0.3 && Y1 > y + h * 0.7
      if (X > X0 && X < X1 && Y > Y0 && Y < Y1) tiendas.splice(k, 1)
      else if (ancho && Y0 <= y && Y1 > y && Y1 < Y) Object.assign(t, { y: Y1, h: y + h - Y1 })
      else if (alto && X0 < x + w * 0.1 && X1 > x && X1 < X) Object.assign(t, { x: X1, w: x + w - X1 })
      else if (alto && X1 > x + w * 0.9 && X0 < x + w && X0 > X) t.w = X0 - x
    }
  }
  // Letras y discos salen de la pared en geometría: en el atlas cada punto cubre
  // de cuatro a ocho centímetros. Los que se pisan se escalonan un centímetro.
  function pieza(o, rx, ry) {
    const m = matriz(), X = m[0] * o.x + m[2] * o.y + m[4], Y = m[1] * o.x + m[3] * o.y + m[5]
    const RX = Math.abs(m[0]) * rx + Math.abs(m[2]) * ry, RY = Math.abs(m[1]) * rx + Math.abs(m[3]) * ry
    let capa = 0
    for (const p of piezas)
      if (Math.abs(p.X - X) < p.RX + RX && Math.abs(p.Y - Y) < p.RY + RY) capa = Math.max(capa, p.capa + 1)
    piezas.push({ ...o, m, X, Y, RX, RY, capa, d: fondo(X, Y) + 0.016 + 0.01 * capa })
  }
  function tinta(x, y, w, h, t) {
    if (dry) return
    // Las veladuras no cambian de qué es el punto que tapan.
    const vela = typeof t === 'object' || t.length === 9, modo = c.globalCompositeOperation
    if (vela) c.globalCompositeOperation = 'source-atop'
    c.fillStyle = typeof t === 'number' ? rgb(t) : t
    c.fillRect(x, y, w, h)
    c.globalCompositeOperation = modo
  }
  // El alfa del atlas dice de qué es cada punto: 1, vidrio o sin decir; 0,94,
  // chapa, madera o letrero; 0,75, revoque; 0,5, ladrillo. Un 3 % menos avisa de
  // que ahí el dibujo es curvo. `patina.js` pone encima la textura fina.
  function rebajar(x, y, w, h, parte) {
    c.save()
    c.globalCompositeOperation = 'destination-out'
    c.fillStyle = `rgba(0,0,0,${parte})`
    c.fillRect(x, y, w, h)
    c.restore()
  }
  function rect(x, y, w, h, t) {
    // Las motas sueltas salían como rayas barridas; el grano lo pone `patina.js`.
    if (typeof t === 'string' && t.length === 9 && w < 17 && h < 17) return
    if (typeof t === 'number') tapar(x, y, w, h)
    if (dry) return
    tinta(x, y, w, h, t)
    if (typeof t !== 'number' || w < 150 || h < 34) return
    rebajar(x, y, w, h, Math.max(t >> 16, (t >> 8) & 255, t & 255) > 88 ? 0.25 : 0.06)
  }
  // Pintura de canto curvo sobre la pared: rellena el trazado abierto y avisa de
  // que ese canto no debe salir a escalones.
  function relleno(col) {
    if (dry) return
    c.globalCompositeOperation = 'source-atop'
    c.fillStyle = typeof col === 'number' ? rgb(col) : col
    c.fill()
    c.globalCompositeOperation = 'source-over'
    suave()
  }
  function suave() {
    if (dry) return
    c.save()
    c.globalCompositeOperation = 'destination-out'
    c.strokeStyle = '#00000008'
    c.lineWidth = 8 + (c.lineWidth > 2 ? c.lineWidth : 0)
    c.stroke()
    c.restore()
  }
  function disco(x, y, rx, ry, col, pintado = false) {
    const suelto = !pintado && Math.max(rx, ry) > 9
    if (!dry) {
      const k = suelto ? 0.95 : 1
      c.beginPath()
      c.ellipse(x, y, rx * k, ry * k, 0, 0, Math.PI * 2)
      relleno(col)
    }
    if (suelto) pieza({ x, y, rx, ry, col: typeof col === 'number' ? col : parseInt(col.slice(1), 16) }, rx, ry)
  }
  function wash(x, y, w, h, a, b) {
    if (dry) return
    const g = c.createLinearGradient(x, y, x, y + h)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    tinta(x, y, w, h, g)
  }
  // Manchas redondas y sin canto, sembradas aparte para no mover el resto del azar.
  function nubes(x, y, w, h, n, tono, fuerza, alPie = false) {
    if (dry) return
    const r = random(id * 911 + x * 7 + y), t = `rgba(${tono},`
    c.save()
    c.globalCompositeOperation = 'source-atop'
    c.beginPath()
    c.rect(x, Math.max(0, y - (alPie ? h * 0.4 : h * 0.3)), w, 512)
    c.clip()
    for (let i = 0; i < n; i++) {
      const a = w / n, X = x + (i + r()) * a, ancho = a * (0.8 + r() * 1.3), alto = h * (alPie ? 0.3 + 1.05 * r() ** 2.2 : 0.25 + 0.3 * r())
      c.save()
      c.translate(X, alPie ? y + h : y + h * (0.1 + 0.8 * r()))
      c.scale(ancho, alto)
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
      g.addColorStop(0, t + fuerza * (0.6 + 0.6 * r()) + ')')
      g.addColorStop(0.62, t + fuerza * 0.45 + ')')
      g.addColorStop(1, t + '0)')
      c.fillStyle = g
      c.fillRect(-1, -1, 2, 2)
      c.restore()
    }
    c.restore()
  }
  // Humedad que sube del suelo, con el salitre blanqueando por encima.
  function humedad(x, w, alto = 120, fuerza = 0.26) {
    nubes(x, 512 - alto * 1.05, w, alto * 0.55, Math.ceil(w / 70), '233,226,208', fuerza * 0.4)
    nubes(x, 512 - alto, w, alto, Math.ceil(w / 26), '56,46,34', fuerza, true)
  }
  // Pintura comida por el sol y, con `n`, escamas saltadas que salen en geometría.
  const roce = (x, y, w, h, n, col, encima = 0) => roces.push([x, y, w, h, n, col, encima])
  function line(x, y, u, v, col, k = 1) {
    if (dry) return
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.strokeStyle = typeof col === 'number' ? rgb(col) : col
    c.lineWidth = k
    const modo = c.globalCompositeOperation
    c.globalCompositeOperation = 'source-atop'
    c.stroke()
    c.globalCompositeOperation = modo
    if (k > 1.9 && Math.abs(u - x) > 1.5 && Math.abs(v - y) > 1.5) suave()
  }
  // Los rótulos se levantan después con el alfabeto de `letreros.js`.
  function text(msg, x, y, w, h, col, font = 'Arial') {
    const ancho = msg === 'Coca-Cola' ? w : Math.min(w, anchoTexto(msg, font) * h)
    pieza({ msg, x, y, ancho, alto: h * 0.716, col }, ancho * 0.45, h * 0.3)
  }
  function masonry(x, y, w, h, bw, bh, dark = false) {
    if (dry) return
    // El ladrillo chico lo dibuja el sombreador, hilada a hilada. Aquí queda
    // sólo la cochura desigual, que es lo que se ve de lejos.
    if (bw <= 17 && bh <= 9) {
      rebajar(x, y, w, h, 0.34)
      for (let k = Math.round((w * h) / 900); k > 0; k--)
        tinta(x + rand() * (w - 20), y + rand() * (h - 7), 8 + rand() * 12, 3 + rand() * 4, rand() < 0.5 ? '#f0d4a712' : '#40201614')
      return
    }
    // Los sillares de más de medio metro no existen en estas tapias: son revoque.
    // El adobe y el bloque se adivinan debajo.
    if (bw > 29 && bh > 15) return
    const key = `m:${bw}:${bh}:${dark ? 1 : 0}`
    const pat = getPattern(c, key, () => {
      const cols = 8,
        rows = 8
      const tw = Math.max(1, Math.round(bw * cols)),
        th = Math.max(1, Math.round(bh * rows))
      const sx = tw / (bw * cols),
        sy = th / (bh * rows)
      const cv = document.createElement('canvas')
      cv.width = tw
      cv.height = th
      const g = cv.getContext('2d')
      g.scale(sx, sy)
      const r = random(Math.round(bw * 977 + bh * 131 + (dark ? 17 : 0)))
      const mortarH = dark ? '#372d283c' : '#ffecd662'
      const mortarV = dark ? '#37292431' : '#ffecd649'
      for (let i = 0; i < rows; i++) {
        for (let j = -1; j <= cols; j++) {
          const u = (j + (i % 2) / 2) * bw,
            v = i * bh
          g.fillStyle = r() < 0.44 ? '#f0d4a718' : '#55342a16'
          g.fillRect(u, v, bw, bh)
          g.fillStyle = mortarH
          g.fillRect(u, v, bw, 0.81)
          g.fillStyle = mortarV
          g.fillRect(u, v, 0.81, bh)
          if (r() < 0.23) {
            g.fillStyle = '#1b110e25'
            g.fillRect(u + 2, v + 2, bw * 0.57, 1)
          }
        }
      }
      return cv
    })
    c.save()
    c.beginPath()
    c.rect(x, y, w, h)
    c.clip()
    c.translate(x, y)
    if (dark && bh > 9) c.globalAlpha = 0.42
    c.fillStyle = pat
    c.fillRect(0, 0, w, h)
    c.restore()
  }
  function shadow(x, y, w, h, depth) {
    const d = 3 + depth * 38
    tinta(x + 2, y + 2, w, h, '#140b0716')
    wash(x + 1, y + h - 1, w, d, '#22171180', '#23161000')
  }
  function rise(x, y, w, h, col, d = 0.14, paint = true) {
    tapar(x, y, w, h)
    relief.push([x, y, w, h, col, d])
    shadow(x, y, w, h, d)
    if (paint) {
      tinta(x, y, w, h, col)
      if (!dry) rebajar(x, y, w, h, 0.06)
      wash(x, y, w, h, '#fffff41c', '#15131617')
      tinta(x, y, w, 0.9, '#ffffff7e')
    }
  }
  function glass(x, y, w, h, n = 3, frame = iron, tint = 0x526670, curtains = false, grille = false) {
    tapar(x, y, w, h)
    tinta(x - 2, y - 2, w + 4, h + 4, 0x1b1919)
    wash(x, y, w, h, rgb(tint), '#242123')
    for (let i = 0; i < n; i++) {
      const a = x + (i * w) / n,
        b = w / n
      if (curtains && rand() < 0.65) {
        tinta(a, y, b * 0.92, h, rand() < 0.48 ? 0x9e7b63 : 0xa7977c)
        for (let p = 1; p < b * 0.92; p += 3.7) tinta(a + p, y, 1.42, h, '#36211e53')
      } else {
        tinta(a, y, b, h, rand() < 0.4 ? '#13101844' : '#aecdda16')
        const k = 0.39 + rand() * 0.22
        tinta(a, y + k * h, b, (1 - k) * h, '#140e123e')
        tinta(a + 1, y + 4, b * 0.17, h * 0.49, '#a5c9cc20')
      }
      tinta(a, y, 2, h, frame)
      tinta(a + 0.5, y, 0.63, h, '#eae0c880')
    }
    wash(x, y, w, h * 0.28, '#12111890', '#14111a00')
    // De cerca la reja pintada se deshace. En el teléfono no hay sitio para más.
    if (grille && deBulto && recto()) rejas.push([x, y, w, h, fondo(x + w / 2, y + h / 2)])
    else if (grille) {
      for (let i = 4; i < w; i += 6) tinta(x + i, y, 1.65, h, iron)
      for (let k = 6; k < h; k += 19) tinta(x, y + k, w, 2, iron)
    }
    tinta(x, y + h * 0.271, w, 1.97, frame)
    tinta(x, y + h - 2, w, 2, frame)
  }
  function window(x, y, w, h, n = 3, grille = true, trim = cream) {
    shadow(x - 5, y - 5, w + 10, h + 10, 0.105)
    tinta(x - 5, y - 5, w + 10, h + 10, trim)
    glass(x, y, w, h, n, iron, blue, true, grille)
    rise(x - 7, y + h + 2, w + 14, 5, trim, 0.152)
    rise(x - 5, y - 6, 5, h + 8, trim, 0.071)
  }
  function door(x, y, w, col, n = 2, slats = false) {
    const h = 509 - y
    shadow(x, y, w, h, 0.156)
    tapar(x, y, w, h)
    tinta(x - 4, y - 5, w + 8, h + 6, black)
    tinta(x, y, w, h, col)
    if (!dry) rebajar(x - 4, y - 5, w + 8, h + 6, 0.06)
    if (slats) {
      for (let j = 0; j < h; j += 4.5) {
        tinta(x, y + j, w, 1.4, '#1d0b0948')
        tinta(x, y + j + 1.5, w, 0.67, '#ffeece55')
      }
    } else {
      for (let i = 0; i < n; i++) {
        const a = x + (w * i) / n,
          b = w / n
        tinta(a, y, 1, h, black)
        if (b > 44) {
          // Portón de plancha: bastidor y tres paños.
          tinta(a + 3, y + 5, b - 6, h - 9, '#1c100a58')
          for (let k = 1; k < 3; k++) {
            tinta(a + 1, y + (h * k) / 3 - 2, b - 1, 1.9, '#ffe9c23a')
            tinta(a + 1, y + (h * k) / 3, b - 1, 4, rgb(col) + 'ff')
            tinta(a + 1, y + (h * k) / 3 + 4, b - 1, 2.4, '#120a0a94')
          }
          tinta(a + b / 2 - 2, y + 5, 4, h - 9, rgb(col) + 'ff')
          tinta(a + b / 2 + 2, y + 5, 2, h - 9, '#120a0a80')
          continue
        }
        // Hoja de tableros: dos altos arriba y uno apaisado al pie.
        for (const [v, t] of [[0.17, 0.3], [0.51, 0.24], [0.8, 0.15]]) {
          // Rebaje en sombra, tablero algo más claro y canto de abajo con luz:
          // a la sombra sólo el tono separa los cuarterones.
          tinta(a + b * 0.17, y + h * v, b * 0.66, h * t, '#1a0c0694')
          tinta(a + b * 0.17 + 2.2, y + h * v + 3, b * 0.66 - 4.4, h * t - 5.4, rgb(col) + 'b8')
          tinta(a + b * 0.17, y + h * (v + t) - 2, b * 0.66, 2, '#ffe9c24a')
        }
      }
      tinta(x + w * 0.47, y + h * 0.58, 5, 6, 0xc1ae85)
    }
    wash(x, y, w, h, '#15131a00', '#26161151')
    rise(x - 4, y - 8, w + 8, 6, stone, 0.157)
    rise(x - 3, y, 3, h, iron, 0.073)
    rise(x + w, y, 3, h, iron, 0.073)
  }
  // El mostrador no pasa del metro ni la cortina enrollada de un palmo largo,
  // por alta que sea la casa. El género de cerca lo pone `tiendasAvenida.js`.
  function shop(x, y, w, tone, rubro) {
    const metro = 512 / (studies[id][1] - 0.12), pie = 510 - Math.min(61, 0.8 * metro), tapa = Math.min(7, 0.09 * metro)
    tinta(x - 5, y - 7, w + 10, 514 - y, tone)
    tinta(x, y, w, 510 - y, 0x261f1d)
    for (let k = 0; k < 4; k++) {
      const v = y + ((505 - y) * (k + 1)) / 5
      for (let j = 0; j < 11; j++) {
        const height = 8 + rand() * (505 - y) * 0.106
        tinta(
          x + 4 + ((w - 8) * j) / 11,
          v - height,
          (w - 8) / 12,
          height,
          [0x7a3431, 0xbca451, 0x4f7670, 0xb2834a, 0xd9d1b5][Math.floor(rand() * 5)],
        )
      }
      tinta(x, v, w, 3, 0x926744)
    }
    wash(x, y, w, (510 - y) * 0.5, '#0c0707ad', '#09080729')
    const vueltas = Math.max(1, Math.min(6, Math.round(0.07 * metro)))
    for (let j = 0; j < vueltas; j++) tinta(x, y + j * 4, w, 3, tone)
    const [k, , , e, tx, ty] = matriz(), alto = pie - tapa + 1 - y
    if (rubro !== null) tiendas.push({ x: k * (k < 0 ? x + w : x) + tx, y: e * y + ty, w: Math.abs(k) * w, h: e * alto, d: fondo(x + w / 2, y + alto / 2), tono: tone, rubro })
    rise(x - 3, pie, w + 6, 510 - pie, tone, 0.34)
    rise(x - 6, pie - tapa + 1, w + 12, tapa, stone, 0.45)
  }
  function sign(name, x, y, w, h, col, ink = white, depth = 0.16) {
    rise(x, y, w, h, col, depth)
    tinta(x + 2, y + 2, w - 4, 1.6, ink)
    tinta(x + 2, y + h - 3, w - 4, 1.5, ink)
    if (name) text(name, x + w / 2, y + h * 0.548, w * 0.908, h * 0.648, ink)
  }
  function script(x, y, k, n) {
    if (recto()) firmas.push([x, y, k, n, fondo(x, y)])
    else for (let j = 0; j < n * 4 + 1; j++) rand()
  }
  function corrugated(x, y, w, h, mix) {
    const bw = w / mix.length
    for (let j = 0; j < mix.length; j++) {
      const a = x + j * bw
      tinta(a, y, bw + 0.4, h, mix[j])
      for (let i = 0; i < bw; i += 4) {
        tinta(a + i, y, 1.54, h, '#37232140')
        tinta(a + i + 1.63, y, 1.07, h, '#fff3cc32')
        wash(a + i, y, rand() * 6, h * rand(), rand() < 0.5 ? '#a9432b6c' : '#dfaf8047', '#4f1b0f00')
      }
    }
  }
  const sand = 0xc5a477
  rect(0, 0, 512, 512, studies[id][0])
  if (id === 0) {
    masonry(0, 0, 512, 512, 13, 7, true)
    for (const x of [9, 145, 317, 493]) {
      rise(x, 0, 10, 509, 0xb5a190, 0.092)
    }
    for (const [x, w] of [
      [30, 94],
      [171, 122],
      [347, 119],
    ]) {
      corrugated(x, 77, w, 145, [0x7f827b, 0x936457, 0x9a8781, 0x786157, 0x929698])
      for (const y of [76, 145, 221]) rise(x - 3, y, w + 6, 6, 0x5f4d36, 0.131)
      rise(x - 8, 237, w + 16, 9, 0xaa927c, 0.299)
      wash(x - 6, 246, w + 12, 76, '#33271b99', '#35272100')
    }
    rise(0, 0, 512, 11, 0xb29a89, 0.281)
    rise(0, 53, 512, 15, 0x9e8571, 0.141)
    rise(0, 254, 512, 15, 0xad9382, 0.159)
    door(27, 292, 92, 0x864d3c, 2)
    for (const x of [165, 337]) {
      rect(x, 294, 140, 214, 0x9d6e58)
      masonry(x, 294, 140, 216, 13, 8, true)
      for (let j = 0; j < 19; j++)
        rect(x + rand() * 141, 294, 4 + rand() * 7, 5 + rand() * 22, '#5a46375e')
    }
    c.save()
    c.translate(224, 383)
    c.scale(0.886, 1.71)
    c.strokeStyle = '#492425'
    c.lineWidth = 2
    c.stroke(
      new Path2D(
        'M-31 7Q4 -51 66 -9Q100 16 78 41L66 17Q47 -4 28 6L12 27Q-3 33 -14 20Q10 11 12 3M30 9L17 44L53 41L35 36L44 19M41 11Q71 -1 68 28Q55 41 41 11M-21 6Q-19 -43 17 -27L29 -19M36 -30L51 -35L72 -32M8 44L-12 60L-16 54L2 48',
      ),
    )
    c.restore()
  }
  if (id === 1) {
    // Workshop at the start with a pedestrian wicket let into a rusty steel gate.
    rect(0, 0, 192, 191, 0xc48c6c)
    masonry(0, 0, 192, 191, 14, 7)
    glass(194, 35, 164, 111, 5, iron, 0x5c6462, true)
    glass(372, 76, 137, 71, 4, iron, blue, true)
    door(3, 231, 231, 0x713c32, 3)
    door(254, 218, 187, 0x904a3d, 2)
    for (let i = 0; i < 16; i++) {
      const x = i * 27.37,
        y = 196
      line(x, y, x + 13, y + 21, iron, 1.5)
      line(x + 13, y + 21, x + 27, y, iron, 1.5)
    }
    rect(357, 330, 51, 180, 0x281916)
    rect(362, 339, 30, 167, 0x392822)
    for (const x of [60, 170, 296, 396]) {
      c.fillStyle = '#ac8f58'
      c.beginPath()
      c.moveTo(x, 242)
      c.lineTo(x + 13, 279)
      c.lineTo(x - 13, 279)
      c.fill()
      c.strokeStyle = '#654633'
      c.lineWidth = 2
      c.stroke()
      line(x, 253, x, 266, 0x532f24, 2.3)
      rect(x - 1, 270, 2, 3, 0x4c3424)
    }
    if (!dry) {
      c.save()
      c.fillStyle = getFineSpeckle(c, 'sp1', 41101, 280, '#e6c59933', '#230e1231', 2, 3.62, 1)
      c.fillRect(0, 247, 441, 265)
      c.restore()
    }
    for (let j = 0; j < 42; j++) rect(5 + rand() * 422, 244, rand() * 3, rand() * 96, '#240d0b1b')
    for (const x of [67, 272]) script(x, 398, 12, 5)
    for (let j = 0; j < 20; j++) {
      const a = j * 22.21
      line(a, 216, a + 11, 191, iron, 1.34)
      line(a + 11, 191, a + 22, 216, iron, 1.34)
    }
    rise(0, 176, 449, 15, 0x938677, 0.395)
    rise(239, 177, 11, 334, 0xc9b99c, 0.167)
    rise(448, 162, 12, 350, 0xdfcfae, 0.175)
    rise(173, 0, 331, 14, 0xe1d7c4, 0.198)
  }
  if (id === 2) {
    rect(0, 249, 512, 263, sand)
    masonry(0, 249, 512, 263, 17, 17, true)
    for (let x of [9, 176, 342]) {
      window(x + 6, 69, 143, 104, 4, false, 0x766955)
      for (let j = 0; j < 4; j++) rect(x + 6 + 36 * j, 69, 2.4, 104, 0x251f1e)
    }
    window(17, 298, 74, 132, 3, true, stone)
    window(113, 298, 77, 132, 3, true, stone)
    door(209, 295, 66, 0x433634)
    glass(288, 286, 207, 205, 7, iron, 0x34463f, false, true)
    rise(0, 243, 512, 10, 0xb7aa8f, 0.291)
    rise(0, 0, 512, 9, 0x797568, 0.483)
    script(107, 219, 16, 7)
    if (!dry) {
      c.save()
      c.fillStyle = getFineSpeckle(c, 'sp2', 41102, 290, '#663a2333', '#f3c08755', 3, 2.5)
      c.fillRect(0, 239, 512, 265)
      c.restore()
    }
    for (const x of [22, 104, 199, 287, 391]) wash(x, 251, 7, 46, '#43342a61', '#6d544201')
  }
  if (id === 3) {
    door(21, 99, 208, 0x677d71, 4)
    door(275, 114, 187, 0x79594e, 4)
    rise(0, 10, 512, 28, 0xbdb9a8, 0.211)
    rect(235, 418, 34, 92, 0x69625b)
    script(205, 306, 33, 6)
  }
  if (id === 4) {
    // Roughcast, steel mesh, clerestory strip and shadow from the long metal eaves.
    rect(0, 0, 512, 141, 0x928473)
    rect(0, 474, 512, 38, 0x907b67)
    masonry(0, 475, 512, 37, 19, 16, true)
    const zones = [0, 133, 243, 377, 500]
    for (const x of zones) {
      rise(x, 9, 12, 463, 0xb5a998, 0.048)
      masonry(x, 14, 12, 453, 12, 22, true)
      for (let j = 0; j < 7; j++) rect(x + 1, 366 + rand() * 79, rand() * 11, rand() * 16, '#dcdab988')
    }
    for (const x of [12, 255]) {
      glass(x + 1, 201, 119, 97, 6, 0x736457, 0x82796f)
      for (let j = 0; j < 4; j++) rect(x, 203 + j * 31, 119, 2.41, 0xa79580)
      c.save()
      c.beginPath()
      c.rect(x, 201, 120, 97)
      c.clip()
      for (let j = -99; j < 226; j += 6) {
        line(x + j, 201, x + j + 95, 301, '#c1b397c9', 0.79)
        line(x + j, 201, x + j - 95, 301, '#a7957a99', 0.77)
      }
      c.restore()
      rise(x, 165, 120, 34, 0xc5b9a7, 0.089)
      rise(x - 1, 298, 122, 9, 0xd0c1aa, 0.171)
      rect(x, 321, 120, 151, '#6d655c24')
    }
    wash(0, 0, 512, 175, '#22180692', '#21160d00')
    // Pebble dash in the bays, bond lines on the stone piers and
    // staples and paper left by successive layers of street notices.
    if (!dry) {
      c.save()
      c.beginPath()
      c.rect(0, 108, 512, 358)
      c.rect(12, 175, 121, 133)
      c.rect(255, 175, 123, 133)
      c.clip('evenodd')
      c.fillStyle = getPebbleDash(c)
      c.fillRect(0, 108, 512, 358)
      c.restore()
    }
    for (const x of zones) {
      for (let j = 0; j < 23; j++) {
        const y = 16 + j * 20
        rect(x, y, 12, 1.84, '#59483675')
        rect(x, y + 1.79, 12, 1.16, '#fff1bfa6')
      }
      for (let j = 0; j < 3; j++) {
        const y = 324 + rand() * 107
        rect(x + 1, y, 9, 19, '#ebdebe92')
        rect(x + 2, y + 4, 7, 3, j % 2 ? '#b65447a3' : '#35597778')
        for (let k = 0; k < 4; k++)
          rect(x + 1 + rand() * 2, y + 8 + k * 2, 4 + rand() * 3, 1.11, '#363e3683')
      }
    }
    for (const [x, word] of [
      [72, 'ORURO'],
      [314, 'BOLIVIA'],
    ]) {
      c.save()
      c.translate(x, 404)
      c.scale(0.78, 1.55)
      c.rotate(-0.058)
      text(word, 0, 0, 136, 16, 0x8b8276)
      c.restore()
    }
    script(164, 414, 22, 3)
  }
  if (id === 5 || id === 25) {
    masonry(0, 0, 512, 512, 19, 11, true)
    if (id === 5) {
      door(17, 118, 179, 0x2c506b, 3)
      door(288, 113, 194, 0x2b4564, 3)
      rise(0, 0, 512, 21, 0x836852, 0.151)
    } else {
      rect(0, 67, 512, 439, 0x476f80)
      for (let i = 0; i < 17; i++) {
        const x = i * 32
        const top = 163 + rand() * 112
        const bottom = 303 + rand() * 108
        line(x, top, x + 41, bottom, [0xc28c62, 0xba644e, 0x829274, 0x364f64][i % 4], 33)
        line(x, 346, x + 32, top, 0x762e35, 13)
        line(x, 329, x + 35, top + 19, 0xd1b274, 4)
      }
      for (let k = 0; k < 3; k++) rise(k * 170, 0, 8, 512, 0xb4a798, 0.102)
      for (let j = 0; j < 8; j++) script(30 + j * 64, 367 + rand() * 76, 55, 5)
      rise(0, 10, 512, 16, 0xab7658, 0.196)
    }
  }
  if (id === 6 || id === 7) {
    masonry(0, 0, 512, 512, 17, id === 6 ? 5 : 11, true)
    const n = id === 6 ? 4 : 2
    for (let row = 0; row < n; row++)
      for (let i = 0; i < 4; i++) {
        const y = ((row + 0.291) * 512) / n,
          x = 22 + i * 127
        if (row === n - 1 && i === 2) door(x, y, 74, 0x7f6446)
        else {
          glass(x, y, 79, 221 / n, 4, 0x544335, 0x715f53, false, true)
          rise(x - 4, y + 222 / n, 87, 4, 0xb89f84, 0.086)
        }
      }
    for (const x of [3, 496]) rise(x, 7, 13, 496, 0xcab59b, 0.153)
    rise(0, 0, 512, 7, 0xd4c19e, 0.136)
  }
  if (id === 8 || id === 24) {
    const levels = id === 8 ? 5 : 4
    for (let i = 0; i < levels; i++) {
      const y = (i * 405) / levels + 17
      for (const x of [16, 296]) {
        glass(x, y, 198, 291 / levels, 5, 0x6e5b46, 0x615b58, true)
        rise(x - 6, y + 296 / levels, 210, 6, 0xf0dcad, 0.217)
      }
    }
    glass(227, 22, 59, 384, 3, 0x563d2f, 0x5b5b56, true)
    for (const x of [5, 210, 288, 498]) rise(x, 10, 8, 395, 0xf8e4bc, 0.182)
    rect(0, 405, 512, 107, 0x66554b)
    for (const x of [11, 178, 345]) glass(x, 432, 149, 72, 5, iron, 0x443b32, false, true)
    sign('RECEPCIÓN', 28, 405, 108, 20, 0x8f2d25)
    sign('SERVICIO DE HOSPEDAJE', 175, 410, 283, 18, 0x4d4236, 0xdcb673)
  }
  if (id === 9) {
    rect(0, 0, 512, 512, 0xe9e1cf)
    for (let i = 0; i < 3; i++) {
      for (const x of [23, 191, 361]) window(x, 36 + i * 119, 121, 72, 4, false, 0xd5835e)
      rise(0, 112 + i * 119, 512, 8, 0xd57e60, 0.167)
    }
    for (const x of [0, 167, 335, 497]) rise(x, 0, 14, 512, 0xd6825f, 0.213)
    shop(21, 399, 122, 0x975546)
    door(195, 389, 111, 0x60392a)
    shop(359, 406, 122, 0x8a4531)
    rise(0, 355, 512, 8, 0xb37159, 0.795)
    rise(0, 0, 512, 13, 0xc66547, 0.37)
  }
  if (id >= 10 && id <= 12) {
    const y = id === 12 ? 157 : 0
    const k = (512 - y) / 512
    const low = 512 - 59 * k
    rect(0, low, 512, 59 * k, mint)
    if (id === 12) {
      glass(14, 26, 484, 98, 13, iron, 0x4a5052, true)
      rise(0, 130, 512, 13, white, 0.469)
    }
    const offsets = id === 11 ? [20, 265] : [10, 185, 355]
    for (const x of offsets) {
      const w = id === 11 ? 217 : 146,
        top = y + 57 * k
      rise(x, top, w, 195 * k, 0x8ba99c, 0.42)
      masonry(x, top + 114 * k, w, 80 * k, 9, 9, true)
      glass(x + 5, top + 4, w - 10, 108 * k, 4, 0x67584b, 0x665956, true)
      for (let i = 0; i < 4; i++) rect(x + (i * w) / 4, top + 1, 3, 116 * k, iron)
      rise(x - 2, top - 7, w + 4, 8, 0x856b55, 0.513)
      rise(x + 2, top + 115 * k, w - 4, 5, 0x513d2f, 0.455)
    }
    if (id === 11) {
      window(55, y + 311 * k, 108, 97 * k, 5, true, sand)
      window(201, y + 315 * k, 103, 96 * k, 4, true, sand)
      text('JESÚS', 391, 336, 93, 17, 0x64472c)
      text('ESTÁ AQUÍ', 391, 360, 123, 17, 0x64472c)
      door(441, y + 291 * k, 51, 0x593d30)
    } else if (id === 10) {
      door(27, 304, 88, 0x68402e)
      rect(140, 282, 115, 220, white)
      text('TELEFONÍA', 197, 371, 102, 19, 0x496e8f)
      sign('HOSTAL', 270, 262, 134, 33, 0x3d3c31)
      door(291, 308, 91, 0x77503a, 3)
      door(399, 302, 78, 0x986537, 3)
      script(3, 419, 26, 6)
    } else {
      for (let j = 0; j < 3; j++) door(26 + j * 164, 371, 119, j === 2 ? 0x886957 : 0x686b64, 3, j === 2)
    }
    rise(0, y + 7, 512, 29 * k, 0xcbaa77, 0.33)
  }
  if (id === 13) {
    masonry(0, 0, 512, 512, 16, 17, true)
    rect(0, 347, 512, 165, '#9b785a30')
    for (let i = 0; i < 720; i++)
      rect(rand() * 512, 415 + rand() * 97, 2 + rand() * 9, rand() * 14, '#59362136')
    script(47, 251, 83, 8)
    rise(0, 1, 512, 21, 0x934c36, 0.115)
  }
  if (id === 14) {
    for (let i = 0; i < 8; i++) {
      const y = 23 + i * 59
      glass(152, y, 211, 34, 5, iron, 0x40606a)
      glass(379, y, 104, 34, 2, iron, 0x456775)
      rise(132, y + 36, 376, 4, white, 0.112)
      if (i > 0) glass(19, y + 8, 83, 26, 3, iron, 0x4b8296)
    }
    rise(0, 0, 512, 14, 0xf4efe5, 0.23)
    rise(110, 0, 22, 512, 0xe7dfd2, 0.256)
    rise(0, 61, 13, 439, 0x8d4f4c, 0.25)
  }
  if (id === 15 || id === 16) {
    if (id === 16) {
      masonry(0, 0, 512, 512, 17, 12, true)
      corrugated(4, 96, 504, 416, [0x805948, 0x9c9183, 0x6c4438, 0x726b62, 0x71544a, 0xa0897c])
      for (let j = 0; j < 4; j++) script(j * 144, 283 + rand() * 102, 57, 8)
    } else {
      rise(0, 71, 512, 21, 0xaa9d88, 0.253)
      rise(0, 197, 512, 14, 0x9e846b, 0.157)
      rise(0, 395, 512, 9, 0x877564, 0.094)
      glass(32, 227, 115, 89, 4, iron, 0x4d433d, false, true)
      door(352, 193, 78, 0x5a4233)
      script(221, 278, 58, 4)
    }
  }
  if (id === 17 || id === 23 || id === 27) {
    const floors = id === 27 ? 3 : 1
    rect(0, 412, 512, 100, 0x93856c)
    for (let j = 0; j < floors; j++) {
      const y = 17 + (j * 351) / floors
      for (const x of [35, 283])
        window(x, y + 14, 183, id === 27 ? 68 : 131, 5, false, id === 27 ? 0x79776f : stone)
      rise(0, y + (id === 27 ? 91 : 149), 512, 9, id === 27 ? 0x41617e : white, 0.25)
    }
    if (id === 27) rise(222, 0, 43, 512, 0x41617e, 0.31)
    const y = floors > 1 ? 397 : 286
    for (const x of [27, 197, 367]) door(x, y, 106, id === 17 ? 0x81543f : 0x725b44, 3, id === 23)
    rise(0, 0, 512, 9, 0xd4cabb, 0.31)
  }
  if (id === 18 || id === 22) {
    rect(0, 0, 512, 512, id === 18 ? 0xa5634e : 0x9e5040)
    for (let i = 0; i < 2; i++) {
      const y = 5 + i * 154
      for (const x of [12, 345]) {
        glass(x, y, 149, 149, 3, 0x533a29, id === 18 ? 0x487599 : 0x3d4c5a, false)
        rise(x - 8, y, 9, 149, 0xb24832, 0.178)
      }
      window(194, y + 31, 108, 91, 4, false, 0xc49d69)
    }
    shop(43, 366, 185, 0x814130, 'ferreteria')
    door(284, 357, 184, 0x833a2b, 4, true)
    sign(id === 18 ? 'MATERIAL ELÉCTRICO' : 'COMERCIAL', 21, 312, 244, 44, cream, 0xa2352f)
    sign(id === 18 ? 'ALUMINIO' : 'FERRETERÍA', 274, 312, 213, 44, 0x862c32)
  }
  if (id === 19 || id === 21) {
    const label = id === 19 ? 'FERRETERÍA' : 'FUENTE DE VIDA'
    rect(0, 354, 512, 158, 0xaa8e68)
    masonry(0, 0, 512, 512, 17, 14, true)
    for (const x of [34, 303]) shop(x, 169, 169, id === 21 ? 0x386758 : 0x83352e, 'ferreteria')
    sign(label, 6, 27, 499, 92, id === 19 ? 0xb24337 : 0xe0d4c2, id === 19 ? white : 0x94302e)
    text('HERRAMIENTAS', 85, 139, 142, 17, iron)
    text('MATERIALES', 379, 139, 156, 17, iron)
    if (id === 19) for (let i = 0; i < 7; i++) script(237, 197 + i * 42, 24, 4)
  }
  if (id === 20 || id === 29) {
    rect(0, 400, 512, 112, 0xa25541)
    for (const x of [77, 217, 347]) window(x, 124, 84, 142, 2, false, white)
    for (const x of [0, 180, 320, 485]) rise(x, 0, 12, 512, 0xb17a63, 0.157)
    if (id === 29) {
      door(333, 157, 135, 0x664330, 3, true)
      sign('HUARI', 222, 16, 274, 103, 0x2c3735, 0xe1bb6c)
    } else door(19, 159, 57, 0x674437)
    rise(0, 0, 512, 13, 0xd7b795, 0.415)
  }
  if (id === 26) {
    for (let j = 0; j < 4; j++) {
      glass(11, 35 + j * 91, 485, 64, 9, 0x314453, 0x395974)
      rise(2, 102 + j * 91, 508, 26, j % 2 ? 0xc59438 : 0xc76f28, 0.246)
    }
    rise(217, 0, 45, 512, 0x933c30, 0.295)
    door(25, 402, 157, 0x775444)
    door(328, 402, 151, 0x734b38)
  }
  if (id === 28) {
    rect(0, 0, 512, 512, 0x4b4139)
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 3; i++) {
        const x = 6 + i * 166,
          y = 17 + j * 125
        rise(x, y, 15, 121, 0xb0a69c, 0.213)
        if (j > 1 || i === 2) {
          rect(x + 16, y, 150, 118, 0xaf6749)
          masonry(x + 16, y, 150, 118, 13, 6)
        }
      }
      rise(0, j * 125, 512, 15, 0xbeaa96, 0.233)
    }
  }
  if (id === 30) {
    wash(0, 0, 512, 512, '#7c1624', '#221327')
    for (let i = 0; i < 39; i++) {
      const a = (2 * i * Math.PI) / 39
      line(
        254,
        298,
        259 + 470 * Math.cos(a),
        290 + 470 * Math.sin(a),
        i % 2 ? '#ff942a3a' : '#fff28e18',
        9,
      )
    }
    text('ORURO', 256, 144, 440, 119, 0xf6cea2, 'Georgia')
    text('CARNAVAL', 256, 241, 411, 81, white)
    text('2026', 256, 360, 380, 145, 0xe8ab5c, 'Georgia')
    text('BOLIVIA', 256, 460, 338, 44, white)
  }
  if (id === 31) {
    wash(0, 0, 512, 512, '#ae3027', '#77252e')
    text('100 AÑOS', 259, 191, 417, 94, white)
    text('EN ORURO', 259, 272, 325, 65, white)
    rect(0, 382, 512, 130, 0xe2d4c5)
    for (let j = 0; j < 6; j++) rect(43, 407 + j * 8, 247 + rand() * 154, 2, 0x9b9489)
  }
  if (id === 32 || id === 41 || id === 43) {
    const trim = id === 32 ? 0xb4a38a : id === 43 ? 0xddd1bf : 0xb59b71
    masonry(0, 0, 512, 512, 17, 14, true)
    rect(0, id === 43 ? 249 : 345, 512, 260, trim)
    for (let j = 0; j < 720; j++) {
      const x = rand() * 512,
        y = rand() * 256 + 255
      rect(x, y, rand() * 12, rand() * 16, rand() < 0.5 ? '#51453426' : '#d6a77937')
    }
    if (id === 32) {
      for (let j = 0; j < 4; j++) {
        const x = 71 + j * 78
        glass(x, 165, 63, 83, 1, iron, 0x4c4641)
        rise(x - 4, 249, 72, 9, 0xceb997, 0.16)
      }
      door(412, 127, 47, 0x7b5c4e)
    }
    if (id === 41) {
      door(189, 181, 63, 0x764137, 2, true)
      script(28, 274, 62, 5)
      script(348, 285, 55, 5)
    }
    if (id === 43) script(11, 188, 55, 14)
    rise(0, 9, 512, 14, 0xcfbea5, 0.244)
  }
  if (id === 33 || id === 44) {
    const floors = id === 44 ? 3 : 2
    const trim = id === 44 ? 0xb1b6b3 : 0x764638
    rect(0, 473, 512, 39, 0x6c625c)
    masonry(0, 0, 512, 512, 21, 14, true)
    for (let row = 0; row < floors; row++) {
      const y = 29 + (row * 471) / floors
      for (let i = 0; i < 4; i++) {
        const x = 29 + i * 124
        const height = 285 / floors
        if (i === 1 && row === floors - 1) {
          door(x, y + 19, 73, 0x60574a, 3)
        } else {
          glass(x, y + 31, 72, height - 19, 4, iron, 0x53656e, true, true)
          for (let j = 0; j < 13; j++) {
            const a = x + j * 6,
              b = y + 31 - 14 * Math.sin((Math.PI * j) / 12)
            rect(a, b, 6, 4 + 14 * Math.sin((Math.PI * j) / 12), trim)
          }
          for (const u of [x - 3, x + 73]) rect(u, y + 26, 3, height - 11, trim)
          rise(x - 7, y + height + 12, 89, 5, trim, 0.171)
        }
      }
    }
    if (id === 33) {
      rise(0, 203, 512, 39, 0xa35b42, 0.788)
      for (let j = 0; j < 67; j++) rect(j * 7.7, 203, 3.6, 39, 0xc38361)
      for (const x of [8, 238, 490]) rise(x, 238, 13, 274, 0xf0e5cb, 0.491)
    }
    rise(0, 0, 512, 14, stone, 0.396)
  }
  if (id === 34 || id === 45 || id === 54) {
    const levels = id === 34 ? 7 : 3
    const trim = id === 34 ? 0xb5423d : 0xa6a69d
    for (let j = 0; j < levels; j++) {
      const y = 13 + (426 * j) / levels,
        H = 426 / levels
      rise(0, y, 512, H, 0xe4dfcc, 0.416)
      glass(
        8,
        y + H * 0.08,
        493,
        H * 0.637,
        9,
        0x4d5d5c,
        id === 34 ? 0x437989 : id === 54 ? 0x356494 : 0x62795a,
      )
      rise(1, y + H * 0.745, 510, H * 0.197, trim, 0.572)
      for (let i = 0; i < 9; i++) {
        const x = 9 + i * 54.78
        rect(x, y + H * 0.11, 53, H * (0.33 + rand() * 0.23), i % 2 ? '#7d9d8e4a' : '#b9d0b928')
      }
    }
    door(12, 451, 123, 0x6f563c, 4, true)
    shop(171, 453, 138, 0x92564e)
    glass(358, 449, 137, 57, 4, iron, blue, true, true)
    for (const x of [0, 497]) rise(x, 0, 15, 507, trim, 0.621)
    rise(0, 0, 512, 13, white, 0.73)
    if (id === 54) rise(57, 0, 43, 430, cream, 0.61)
  }
  if (id === 35 || id === 42) {
    rect(0, 429, 512, 83, id === 35 ? 0xb5bac1 : 0xa49b89)
    masonry(0, 0, 512, 512, 14, 10, true)
    if (id === 35) {
      door(59, 214, 59, 0x796858)
      door(259, 134, 209, 0x455e6f, 4)
      script(127, 231, 31, 6)
    } else {
      for (const x of [0, 483]) rise(x, 0, 29, 512, 0x8b8b79, 0.212)
      rect(27, 40, 456, 354, '#776f6019')
      rise(0, 25, 512, 13, 0xb7b2a7, 0.215)
    }
    rise(0, 0, 512, 17, 0xb4a998, 0.449)
  }
  if (id >= 36 && id <= 38) {
    const ochre = 0xcc9141
    for (let row = 0; row < 3; row++) {
      const y = 24 + row * 163
      if (row < 2) rise(0, y, 512, 108, 0xe1b66f, 0.43)
      for (let j = 0; j < 3; j++) {
        const x = 26 + j * 169
        glass(x, y, 108, 107, 3, 0x5c4437, 0x63534b, false, true)
        rise(x + 109, y, 9, 111, ochre, 0.532)
      }
      if (row === 0) rise(0, 132, 512, 54, ochre, 0.489)
    }
    sign(['UNIDAD', 'EDUCATIVA', '10 DE FEBRERO'][id - 36], 48, 288, 418, 57, 0xf8edde, 0xb24832, 0.53)
    rect(0, 466, 512, 46, 0x958978)
    masonry(0, 466, 512, 46, 15, 16, true)
    rise(0, 0, 512, 17, ochre, 0.612)
  }
  if (id === 39) {
    rect(0, 463, 512, 49, blue)
    c.beginPath()
    c.moveTo(0, 71)
    c.bezierCurveTo(97, 224, 166, 283, 512, 193)
    c.lineTo(512, 165)
    c.bezierCurveTo(191, 257, 57, 123, 0, 11)
    relleno('#34679d')
    for (let j = 0; j < 2; j++)
      for (const x of [31, 206, 379]) window(x, 39 + j * 134, 91, 62, 4, true, white)
    for (const x of [54, 359]) door(x, 379, 99, 0x8c7067, 3, true)
    disco(259, 379, 69, 42, 0x2b4e73)
    text('entel', 258, 382, 111, 38, white)
    rise(0, 1, 512, 14, white, 0.274)
  }
  if (id === 40) {
    glass(35, 26, 431, 151, 7, iron, 0x655a4c, true)
    rise(21, 176, 465, 14, 0xd67564, 0.182)
    door(29, 302, 112, 0x642b20)
    shop(199, 304, 116, 0x94291e, 'abarrotes')
    shop(360, 304, 122, 0x94291e)
    sign('ALMACÉN', 55, 196, 392, 74, 0xaa392f, white)
    rise(0, 1, 512, 11, white, 0.317)
  }
  if (id === 46 || id === 47) {
    const levels = id === 46 ? 12 : 3
    for (let j = 0; j < levels; j++) {
      const y = 6 + (j * 442) / levels
      for (let k = 0; k < 4; k++) {
        const x = k * 127
        if (id === 46) {
          rect(x + 8, y, 121, 442 / levels, 0x392c26)
          rect(x + 12, y + 7, 106, 19, 0x645548)
          rect(x + 48, y + 8, 5, 24, 0x4a3931)
          rect(x + 10, y + 23, 110, 12, 0xb36a4f)
          masonry(x + 10, y + 23, 111, 12, 8, 4, true)
        } else glass(x + 16, y + 16, 99, 87, 4, iron, 0x4c5860, true)
      }
      rise(0, y + 434 / levels, 512, 44 / levels, 0xb9aa95, 0.317)
    }
    for (let x = 0; x < 512; x += 126) rise(x, 0, 9, 485, 0xc7b6a0, 0.372)
    for (const x of [12, 143, 275, 392]) shop(x, 457, 99, 0x987e55)
  }
  if (id === 48 || id === 49 || id === 50 || id === 51 || id === 55) {
    const n = id === 48 ? 4 : 3
    const ledge = [0xe9d3b7, 0xe8d3af, 0xf0e6d9, 0xb25e62, 0xcc985c][id === 55 ? 4 : id - 48]
    for (let i = 0; i < n; i++) {
      const y = 12 + (388 * i) / n
      for (const x of [25, 192, 360]) {
        window(x, y + 15, 120, 212 / n, 4, false, white)
        if (id === 49 || id === 51) {
          rise(x - 4, y + 195 / n, 128, 129 / n, ledge, 0.413)
          for (let j = 0; j < 6; j++) rect(x - 4, y + 195 / n + (21 * j) / n, 128, 1.4, iron)
        }
      }
      rise(0, y + 371 / n, 512, 8, ledge, 0.477)
    }
    if (id === 48) {
      rise(136, 37, 240, 367, white, 0.619)
      glass(147, 76, 217, 314, 6, 0x728481, 0x4c8888)
      c.beginPath()
      c.ellipse(255, 76, 108, 33, 0, Math.PI, Math.PI * 2)
      relleno('#47726f')
      for (let j = 1; j < 5; j++) rect(147, 74 + j * 63, 217, 4, iron)
      for (const x of [4, 104, 391, 491]) rise(x, 4, 9, 392, white, 0.453)
    }
    if (id === 49) {
      for (const x of [57, 207, 352]) glass(x, 432, 88, 42, 3, iron, blue, false, true)
      sign('UNIDAD EDUCATIVA', 123, 369, 262, 38, cream, 0x693830, 0.652)
    } else {
      door(16, 422, 99, 0x614539, 3, true)
      shop(161, 422, 138, 0x855445)
      shop(334, 404, 153, 0x723235)
    }
    rise(0, 0, 512, 12, white, 0.63)
  }
  if (id === 52 || id === 53) {
    masonry(0, 0, 512, 512, 17, 13, true)
    rect(0, 424, 512, 88, 0x8b5e4a)
    if (id === 52) {
      door(31, 218, 79, 0x825343)
      glass(196, 228, 135, 102, 5, iron, blue, false, true)
      script(343, 254, 53, 5)
    } else {
      glass(29, 47, 175, 124, 4, iron, blue, true, true)
      glass(304, 48, 165, 117, 3, iron, blue, true)
      sign('ABARROTES', 167, 192, 191, 54, 0xd29f55, 0x6f3726)
      for (const x of [29, 191, 353]) shop(x, 282, 126, 0x795043, x === 191 ? 'golosinas' : 'abarrotes')
    }
    rise(0, 1, 512, 14, stone, 0.264)
  }
  if (id >= 56)
    (id >= marketStart
      ? marketPaint
      : id >= leonStart
        ? leonPaint
        : id >= seisStart
          ? seisPaint
          : id >= chacoStart
            ? chacoPaint
            : id >= villarroelStart
              ? villarroelPaint
              : illustrate)(
      id >= marketStart
        ? id - marketStart
        : id >= leonStart
          ? id - leonStart
          : id >= seisStart
            ? id - seisStart
            : id >= chacoStart
              ? id - chacoStart
              : id >= villarroelStart
                ? id - villarroelStart
                : id,
      {
        c,
        rand,
        rect,
        glass,
        rise,
        line,
        masonry,
        door,
        shop,
        sign,
        window,
        text,
        script,
        // Los churretes de cada pared ya los pone `patina.js`.
        wash: (x, y, w, h, a, b) => (w > 47 || a.length < 9 || b.length < 9) && wash(x, y, w, h, a, b),
        shadow,
        disco,
        relleno,
        nubes,
        humedad,
        roce,
        curvo: (x, y, w, h) => dry || rebajar(x, y, w, h, 0.03),
        cartel: (x, y, w, h, tono, giro = 0) => carteles.push([x, y, w, h, tono, giro, fondo(x + w / 2, y + h / 2)]),
      },
    )
  wash(0, 0, 512, 35, '#281b185f', '#26190e00')
  wash(0, 418, 512, 94, '#38201000', '#29190554')
  plans[id] = Object.assign(relief, { piezas, firmas, rejas, carteles, tiendas, roces })
}

// Party-room placard above the roller shutter. Give the type its own
// full-resolution atlas slot instead of squeezing it into a 30 px strip.
function partySign(c) {
  const r = random(7841)
  c.scale(1, 2)
  const grad = c.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#2862aa')
  grad.addColorStop(0.67, '#74c4ed')
  grad.addColorStop(1, '#68a232')
  c.fillStyle = grad
  c.fillRect(0, 0, 512, 256)
  const colors = ['#e95840', '#fee557', '#6ccc75', '#c44172', '#5e95df']
  for (let j = 0; j < 31; j++) {
    const x = r() * 512,
      y = r() * 134
    c.beginPath()
    c.ellipse(x, y, 15 + r() * 27, 3 + r() * 12, 0, 0, 2 * Math.PI)
    c.fillStyle = '#fffbef5e'
    c.fill()
  }
  for (let j = 0; j < 50; j++) {
    const x = r() * 512,
      y = r() * 54 + 143
    c.strokeStyle = '#423434'
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x + 3, 253)
    c.stroke()
    c.beginPath()
    c.ellipse(x, y, 10, 14, 0.32, 0, Math.PI * 2)
    c.fillStyle = colors[j % 5]
    c.fill()
    c.fillStyle = '#ffffff77'
    c.fillRect(x - 5, y - 7, 4, 6)
  }
  c.textAlign = 'center'
  const words = (t, x, y, size, w, color) => {
    c.font = '900 ' + size + 'px Arial'
    c.lineWidth = size * 0.114
    c.strokeStyle = '#251832'
    c.strokeText(t, x, y, w)
    c.fillStyle = color
    c.fillText(t, x, y, w)
  }
  words('SALÓN DE EVENTOS', 256, 54, 34, 408, '#fbe6ab')
  for (const [i, letter] of [...'ANABEL'].entries()) {
    c.save()
    c.translate(80 + i * 69, 123 - 5 * Math.sin(i * 1.6))
    c.rotate(Math.cos(i * 6.443) * 0.173)
    words(letter, 0, 0, 72, 67, colors[i % 5])
    c.restore()
  }
  words('PRECIO DE INAUGURACIÓN', 256, 231, 24, 388, '#ffecd0')
}

// The atlas is split into four meter bands and built lazily on approach.
// Share the frontage projection with city.js, so a shop stays on its own plot
// even when adjacent plot widths are unequal.
export function createNorthPaint(scene, { progressive = false } = {}) {
  const coarse = isCoarse()
  const phone = isPhone()
  const acabado = surfaceFinish()
  const bands = [
    { max: 420, surfaces: [], minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity },
    { max: 780, surfaces: [], minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity },
    { max: 1140, surfaces: [], minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity },
    { max: Infinity, surfaces: [], minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity },
  ]
  function addSurface(m, x, z, entry) {
    const band = bands.find((b) => m < b.max)
    band.surfaces.push(entry)
    if (x < band.minX) band.minX = x
    if (x > band.maxX) band.maxX = x
    if (z < band.minZ) band.minZ = z
    if (z > band.maxZ) band.maxZ = z
  }
  for (const [kind, ...rings] of city.blocks) {
    if (!kind) continue
    for (const r of rings) {
      const source = originalRing(r)
      r.forEach(([x, z], i) => {
        const j1 = (i + 1) % r.length
        const [X, Z] = r[j1]
        if (Math.min(z, Z) > 1450 || Math.max(z, Z) < -16 || Math.min(x, X) > 100) return
        const length = Math.hypot(X - x, Z - z)
        if (length < 1.5) return
        const u = (X - x) / length,
          v = (Z - z) / length
        // Las casas se reparten sobre la línea municipal original, igual que en
        // cityCore.js: si no, la pintura de un predio cae sobre el relieve de otro.
        let edges, centro
        if (source !== r && source[i] !== source[j1]) {
          const [X0, Z0] = source[i],
            [X1, Z1] = source[j1],
            D = Math.hypot(X1 - X0, Z1 - Z0),
            U = (X1 - X0) / D,
            V = (Z1 - Z0) / D
          const old = splitFrontage(X0, Z0, U, V, D)
          const corte = u * (X0 - x) + v * (Z0 - z)
          edges = old.map((q, k) => (k === 0 ? 0 : k === old.length - 1 ? length : q + corte))
          centro = (k) => [X0 + (U * (old[k] + old[k + 1])) / 2, Z0 + (V * (old[k] + old[k + 1])) / 2]
        } else edges = splitFrontage(x, z, u, v, length)
        for (let j = 0; j < edges.length - 1; j++) {
          const offset = (edges[j + 1] + edges[j]) / 2,
            width = edges[j + 1] - edges[j]
          const a = x + offset * u,
            b = z + offset * v
          const [refX, refZ] = centro ? centro(j) : [a, b]
          const { meter: m, dist } = nearest(refX, refZ)
          if (width < 1.5 || dist > (m === 0 ? 65 : 41) || m > 1481) continue
          const s = sample(m)
          const dx = refX - s.x,
            dz = refZ - s.z,
            cs = Math.cos(s.yaw),
            sn = Math.sin(s.yaw)
          if (m === 0 && dx * sn + dz * cs < -63) continue
          const side = dx * cs - dz * sn >= 0 ? 1 : -1
          if (side < 0 && m > 1457 && m < 1481 && dist < 15) continue
          const id = studyAt({ m, dist, side, v })
          if (id < 0) {
            if (side === -1 && m > 203 && m < 218 && Math.abs(v) > 0.8) {
              const back = (t, Y) => [
                a - u * width * 0.501 - v * t * 7.33,
                14.52 - 10.83 * Y,
                b - v * width * 0.501 + u * t * 7.33,
              ]
              addSurface(m, a, b, [31, back, 0])
            }
            continue
          }
          const h = studies[id][1]
          const pt = (t, q, d) => [
            a + u * (0.5 - t) * width + v * d,
            h - q * (h - 0.119),
            b + v * (0.5 - t) * width - u * d,
          ]
          addSurface(m, a, b, [id, pt, 0.024])
        }
      })
    }
  }
  function buildBand(band) {
    if (band.built || !band.surfaces.length) return
    band.built = true
    const slots = new Map()
    let hasParty = false
    for (const [id] of band.surfaces) {
      if (!slots.has(id)) slots.set(id, slots.size)
      if (id === villarroelStart + 3) hasParty = true
    }
    if (hasParty) slots.set(-1, slots.size)
    const canvas = document.createElement('canvas')
    const cols = Math.ceil(Math.sqrt(slots.size)),
      rows = Math.ceil(slots.size / cols)
    const edge = Math.min(phone ? 128 : coarse ? 224 : 272, 4 * Math.floor((phone ? 512 : 1024) / cols))
    canvas.width = edge * cols
    canvas.height = edge * rows
    const ctx = canvas.getContext('2d')
    for (const [study, i] of slots) {
      ctx.save()
      ctx.translate((i % cols) * edge, Math.floor(i / cols) * edge)
      ctx.scale(edge / 512, edge / 512)
      ctx.beginPath()
      ctx.rect(0, 0, 512, 512)
      ctx.clip()
      if (study === -1) partySign(ctx)
      else elevation(ctx, study)
      ctx.restore()
    }
    if (phone) clearPaintCaches()
    const positions = [],
      obras = [],
      uv = [],
      indices = []
    let obra = 14
    function image(id, pt, d, x = 0, y = 0, w = 512, h = 512) {
      const k = positions.length / 3
      const p = (a, b) => pt(a / 512, b / 512, d)
      positions.push(...p(x, y + h), ...p(x + w, y + h), ...p(x + w, y), ...p(x, y))
      obras.push(obra, obra, obra, obra)
      indices.push(k, k + 1, k + 2, k, k + 2, k + 3)
      const u = (a) => ((id % cols) + (1.2 + a * 0.9953125) / 512) / cols
      const v = (b) => 1 - (Math.floor(id / cols) + (1.2 + b * 0.9953125) / 512) / rows
      uv.push(u(x), v(y + h), u(x + w), v(y + h), u(x + w), v(y), u(x), v(y))
    }
    for (const [id, pt, depth] of band.surfaces) {
      const slot = slots.get(id)
      // Revoque viejo en las casas bajas; la parte decimal reparte las manchas.
      const [X, , Z] = pt(0.5, 0.5, 0), suerte = Math.abs(Math.sin(X * 12.9 + Z * 78.2) * 437.5) % 1
      // Las tapias y casas de un piso son las más gastadas.
      const casa = studies[id][1] > 5 ? 0.02 + 0.96 * suerte : (0.07 + 0.38 * suerte + (Math.floor(suerte * 997) % 3)) / 3.77
      obra = (studies[id][1] > 10 ? 14 : 15) + casa
      image(slot, pt, depth)
      if (id === villarroelStart + 3) {
        image(slots.get(-1), (u, v, d) => pt((361 + 143 * u) / 512, (324 + 49 * v) / 512, d), 0.774)
      }
      if (depth) for (const [x, y, w, h, , d] of plans[id]) image(slot, pt, d + 0.009, x, y, w, h)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setAttribute('materia', new T.Float32BufferAttribute(obras, 1))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const tex = releaseCanvasOnUpload(new T.CanvasTexture(canvas))
    tex.anisotropy = 4
    tex.colorSpace = T.SRGBColorSpace
    const mat = new T.MeshLambertMaterial({ side: T.DoubleSide, map: tex })
    windowGlass(scene, acabado.finish(mat, 'mascara'))
    const clave = mat.customProgramCacheKey
    mat.customProgramCacheKey = () => clave() + '-mascara'
    const mesh = new T.Mesh(geo, mat)
    mesh.name = 'Frentes de la avenida 6 de Agosto'
    mesh.receiveShadow = true
    scene.add(mesh)
    band.mesh = mesh
    band.mat = mat
    band.tex = tex
    band.geo = geo
  }

  function distToBand(band, x, z) {
    const dx = Math.max(0, band.minX - x, x - band.maxX)
    const dz = Math.max(0, band.minZ - z, z - band.maxZ)
    return Math.hypot(dx, dz)
  }

  function releaseBand(band) {
    if (!band.mesh) return
    scene.remove(band.mesh)
    band.mat.dispose()
    band.tex.dispose()
    band.geo.dispose()
    band.mesh = band.mat = band.tex = band.geo = null
    band.built = false
  }

  function update(x, z) {
    const unload = phone ? 460 : 560
    for (const band of bands) {
      if (!band.surfaces.length) continue
      const d = distToBand(band, x, z)
      if (d < 360) buildBand(band)
      else if (band.mesh && d > unload) {
        releaseBand(band)
        continue
      }
      if (band.mesh) band.mesh.visible = d < 420
    }
  }

  if (!progressive) {
    // Keep non-progressive tests fast too: build lazily on update, but ensure
    // Band 0 is ready if someone inspects the scene without calling update().
  }

  return {
    update,
    preloadAt: update,
    dispose() {
      acabado.dispose()
      for (const band of bands) {
        if (!band.mesh) continue
        scene.remove(band.mesh)
        band.mat.dispose()
        band.tex.dispose()
        band.geo.dispose()
      }
    },
  }
}

export function tiendasDe(id) {
  if (!plans[id]) elevation(lienzoMudo(), id)
  return plans[id].tiendas
}
export const quioscosDe = (id) => (id >= leonStart && id < marketStart ? quioscosLeon(id - leonStart) : [])
export function bespoke(data) {
  const {
    w,
    profile: { study: id, h },
    box,
    quad,
  } = data
  const W = w.width,
    S = W / 2
  if (!plans[id]) elevation(lienzoMudo(), id)
  for (const [x, y, width, height, col, d] of plans[id]) {
    box(
      ((256 - x - width / 2) * W) / 512,
      h - ((y + height / 2) * (h - 0.12)) / 512,
      (d - 0.018) / 2,
      (width * W) / 512,
      (height * (h - 0.12)) / 512,
      d + 0.018,
      col,
    )
  }
  const px = W / 512, py = (h - 0.12) / 512
  for (const { msg, x, y, ancho, alto, rx, ry, col, m, d } of plans[id].piezas) {
    const en = (u, v) => [(256 - m[0] * u - m[2] * v - m[4]) * px, h - (m[1] * u + m[3] * v + m[5]) * py, d]
    if (msg === 'Coca-Cola') {
      cola ??= cursiva(msg, isPhone() ? 1 : 3)
      const A = Math.min(ancho * px, alto * 1.25 * py * cola.proporcion), H = A / cola.proporcion
      for (const t of cola.tiras) quad(...t.map(([u, v]) => en(x + (u * H - A / 2) / px, y - (v * H - H / 2) / py)), col)
    } else if (msg) quad.texto?.(msg, ancho * px, alto * py, (a, b) => en(x + a / px, y - b / py), col)
    else
      for (let k = 0, n = deBulto ? 16 : 9; k < n; k++) {
        const [p, q, r] = [k, k + 0.5, k + 1].map((t) => en(x + rx * Math.cos((t * 2 * Math.PI) / n), y + ry * Math.sin((t * 2 * Math.PI) / n)))
        quad(en(x, y), r, q, p, col)
      }
  }
  const X = (x) => (256 - x) * px, Y = (y) => h - y * py
  for (const [k, [x, y, ancho, alto, n, col, encima]] of plans[id].roces.entries()) {
    const r = random(id * 57 + k * 13 + 5)
    if (!encima) desconches({ quad, r }, X(x + ancho), X(x), Y(y + alto), Y(y), n * 5, col, 0.031)
    else for (let i = 0; i < n; i++) {
      const b = 0.07 + 0.13 * r() * r()
      laguna({ quad }, r, X(x + ancho * ((i + r()) / n)), Y(y + alto * r()), b, b * (0.45 + 0.6 * r()), col, 0.047 + 0.004 * (i % 2), false)
    }
  }
  const barra = (x, y, w, h, d, col) => quad([X(x + w), Y(y + h), d], [X(x), Y(y + h), d], [X(x), Y(y), d], [X(x + w), Y(y), d], col)
  for (const [x, y, ancho, alto, d] of plans[id].rejas) {
    const n = Math.max(2, Math.round((ancho * px) / 0.13)), grueso = 0.016 / px
    for (let i = 0; i <= n; i++) barra(x + ((ancho - grueso) * i) / n, y, grueso, alto, d + 0.05, 0x2f2b2d)
    const m = Math.max(1, Math.round((alto * py) / 0.42)), canto = 0.024 / py
    for (let i = 0; i <= m; i++) barra(x, y + ((alto - canto) * i) / m, ancho, canto, d + 0.042, 0x37322f)
  }
  // Papeles pegados: hoja, titular y renglones, cada uno un poco torcido.
  for (const [k, [x, y, ancho, alto, tono, giro, d]] of plans[id].carteles.entries()) {
    const c = Math.cos(giro), s = Math.sin(giro), A = ancho * px, B = alto * py
    const hoja = (u, v, a, b, e, col) => {
      const q = (i, j) => [X(x) - (i * c + j * s) * A, Y(y) - (j * c - i * s) * B, d + e]
      quad(q(u + a, v + b), q(u, v + b), q(u, v), q(u + a, v), col)
    }
    hoja(0, 0, 1, 1, 0.012 + 0.002 * (k % 4), tono)
    const e = 0.021 + 0.002 * (k % 4)
    hoja(0.08, 0.07, 0.84, 0.2, e, [0xa8303a, 0x2d4f86, 0x3b3636, 0xb5652b][k % 4])
    hoja(0.1, 0.33, 0.45 + 0.3 * ((k * 0.37) % 1), 0.24, e, [0x8a96a0, 0xc79a6a, 0x6f8f76][k % 3])
    if (deBulto) for (let i = 0; i < 3; i++) hoja(0.1, 0.65 + i * 0.1, 0.5 + 0.3 * ((k * 0.61 + i * 0.43) % 1), 0.035, e, 0x55565a)
  }
  for (const [x, y, k, n, d] of plans[id].firmas) {
    const line = (a, b, u, v, e, size, col) => {
      const q = size / (2 * Math.hypot(u - a, v - b) || 1), dx = (v - b) * q, dy = (a - u) * q
      quad([a - dx, b - dy, e], [u - dx, v - dy, e], [u + dx, v + dy, e], [a + dx, b + dy, e], col)
    }
    const a = (x - 256) * px
    garabato({ w, p: {}, line: (a, b, u, v, ...resto) => line(-a, b, -u, v, ...resto) }, a, a + Math.max(1.6, n * k * 0.5 * px), h - y * py, 0x2f2a30, d + 0.012)
  }
  if (id >= marketStart) return marketDetail(id - marketStart, data)
  if (id >= leonStart) return leonDetail(id - leonStart, data)
  if (id >= seisStart) return seisDetail(id - seisStart, data)
  if (id >= chacoStart) return chacoDetail(id - chacoStart, data)
  if (id >= villarroelStart) return villarroelDetail(id - villarroelStart, data)
  if (id >= 56) ornaments(id, data)
  if (id === 0) {
    // Recessed third floor, blocked window and shuttered return of the
    // unfinished brick building behind the red pickup in the first panorama.
    const w3 = W * 0.698,
      a = S - w3 * 0.5
    box(a, h + 1.422, -3.131, w3, 2.851, 6.146, 0xa2634d)
    box(a, h + 2.885, -3.114, w3 + 0.144, 0.133, 6.226, 0xc59882)
    for (let i = 0; i < 19; i++) box(a, h + 0.147 * i, -0.043, w3, 0.013, 0.048, 0xd6ab96)
    for (let i = 0; i < 23; i++)
      box(S - 0.16 - i * 0.355, h + 1.395, -0.049, 0.012, 2.783, 0.036, 0xc69377)
    for (const y of [h + 0.229, h + 1.786]) box(a, y, -0.015, w3, 0.186, 0.173, 0xad9d90)
    box(a - 0.519, h + 0.974, 0.013, 3.889, 1.347, 0.135, 0x4a3e37)
    box(a + 0.523, h + 0.942, 0.108, 1.636, 1.217, 0.049, 0x53423a)
    for (let i = 0; i < 18; i++)
      box(a - 1.377, h + 0.377 + 0.07 * i, 0.116, 1.967, 0.066, 0.074, i % 2 ? 0x959184 : 0xb9aa92)
    for (const x of [S - 0.151, S - w3 + 0.113]) box(x, h + 1.036, -0.018, 0.202, 2.076, 0.18, 0x938274)
    for (const x of [-4.882, -4.152, -3.243, -2.338, -0.977, 0.142, 1.041, 1.957])
      box(x, 4.442, 0.078, 0.037, 1.732, 0.082, 0x544433)
  }
  if (id === 1) {
    const at = (x) => ((256 - x) * W) / 512
    for (const x of [5, 83, 161, 233, 255, 348, 439])
      box(at(x), 1.568, 0.048, 0.048, 2.805, 0.079, 0x632f27)
    for (const y of [0.226, 0.35, 1.461, 2.891]) {
      box(at(118), y, 0.061, W * 0.448, 0.036, 0.035, 0x5e3329)
      if (y > 2 || y < 0.31) box(at(346), y, 0.061, W * 0.358, 0.036, 0.035, 0x713830)
    }
    for (const x of [356, 409]) box(at(x), 1.062, 0.059, 0.045, 1.951, 0.097, 0x241311)
    box(at(382), 2.039, 0.063, 1.263, 0.048, 0.119, 0x371b15)
    box(at(397), 1.097, 0.117, 0.132, 0.053, 0.042, 0xa18566)
    for (let i = 0; i < 16; i++) {
      const x = i * 27.31 + 6
      for (const s of [-1, 1]) {
        const u = x + s * 7
        quad(
          [at(u), 3.244, 0.07],
          [at(u + 1.2), 3.244, 0.07],
          [at(x + 1.2), 3.476, 0.07],
          [at(x), 3.476, 0.07],
          0x392823,
        )
      }
    }
    for (const x of [201, 234, 265, 298, 329, 365, 399, 436, 476]) {
      const h = x < 360 ? 1.216 : 0.763
      box(at(x), 3.953 + h * 0.5, 0.067, 0.052, h, 0.057, 0x41332b)
    }
    box(at(272), 3.965, 0.137, 3.923, 0.107, 0.261, 0xafa793)
  }
  if (id === 2) {
    for (const x of [18, 114, 289]) {
      const p = x === 289 ? 201 : 76
      for (let i = 0; i < p; i += 8)
        box(
          ((256 - x - i) * W) / 512,
          x === 289 ? 1.555 : 1.812,
          0.089,
          0.018,
          x === 289 ? 2.169 : 1.474,
          0.015,
          0x353434,
        )
      for (const y of [1.229, 2.222])
        box(((256 - x - p / 2) * W) / 512, y, 0.095, (p * W) / 512, 0.025, 0.035, 0x4b3d2e)
    }
    for (let i = 0; i < 3; i++) {
      const x = ((169 - i * 166) * W) / 512
      box(x, 3.947, 0.149, 3.411, 0.075, 0.259, 0x89785f)
      for (let k = -2; k <= 2; k++) box(x + k * 0.818, 4.589, 0.111, 0.038, 1.211, 0.073, 0x312923)
    }
    box(-2.171, 2.731, 0.136, 0.231, 0.117, 0.063, 0xb1aaa4)
  }
  if (id === 4) {
    for (let i = 0; i < 5; i++) {
      const x = S - i * W * 0.25 - 0.093
      box(x, h * 0.533, 0.014, 0.225, h * 0.891, 0.079, 0xafa496)
      box(x, h * 0.534, 0.089, 0.023, h * 0.853, 0.035, 0xd7cfc2)
    }
    if (w.m === 0) {
      box(-S, 0.5 * h, 0.233, 0.529, h, 0.502, 0xa89c8f)
      box(-S, h + 0.367, 0.244, 0.537, 0.703, 0.692, 0x948c82)
      box(S + 0.251, h * 0.5, -0.39, 0.597, h, 1.066, 0xb3a692)
      box(S + 0.241, h + 0.308, 0.14, 0.658, 0.677, 0.906, 0x797d74)
      box(S + 0.253, h + 0.628, 0.321, 0.677, 0.099, 0.688, 0xafa99f)
    }
    for (const x of [71, 314]) {
      const a = ((256 - x) * W) / 512
      for (let j = -3; j <= 3; j++)
        box(a + j * W * 0.038, h * 0.516, 0.069, 0.023, 1.147, 0.049, 0x675948)
      for (let j = -1; j <= 1; j++)
        box(a, h * 0.516 + j * 0.364, 0.07, W * 0.229, 0.031, 0.042, 0x6f6251)
    }
    return
  }
  if ([0, 1, 2, 3, 6, 7, 10, 11, 12, 15, 17, 18, 19, 21, 23, 27, 29].includes(id)) {
    const left = w.seed % 2 ? 1 : -1
    const x = left * S * 0.963
    box(x, h * 0.5, 0.179, 0.078, h - 0.21, 0.089, 0x716c5e)
    for (let y = 0.434; y < h; y += 2.63) box(x, y, 0.162, 0.124, 0.049, 0.165, 0x433c34)
    if (id !== 6) {
      box(x * 0.927, 1.448, 0.096, 0.256, 0.398, 0.169, 0x737064)
      box(x * 0.927, 1.545, 0.19, 0.185, 0.131, 0.032, 0x38342c)
      box(x * 0.927, 2.361, 0.117, 0.034, 1.441, 0.045, iron)
    }
  }
  if (id === 2) {
    const u = -S * 0.269
    box(u, 4.097, 0.523, 0.044, 0.042, 1.401, 0x66513d, 0.52)
    const p = (x, y) => [
      u - x * 0.435 + y * 1.063,
      4.456 - x * 0.85 - y * 1.37,
      1.048 + x * 0.272 - y * 0.161 + 0.115 * Math.cos(6 * y),
    ]
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 6; j++) {
        const k = i / 3,
          n = k + 1 / 3,
          a = j / 6,
          b = a + 1 / 6
        quad(p(k, a), p(n, a), p(n, b), p(k, b), [0xb33526, 0xe8ac27, 0x206c39][i])
      }
  }
  if (id === 6) {
    box(0, h + 0.193, -0.12, W, 0.549, 0.782, 0xccbcaa)
  }
  if (id === 10 || id === 11 || id === 12) {
    const y = id === 12 ? 5.528 : 5.039
    for (const i of id === 11 ? [24, 235, 269, 483] : [12, 151, 187, 326, 357, 497]) {
      const x = ((256 - i) * W) / 512
      box(x, y, 0.447, 0.134, 2.612, 0.169, mint)
      box(x, y + 1.19, 0.463, 0.175, 0.078, 0.193, cream)
    }
  }
  if (id === 13 || id === 25) {
    box(0, h + 0.328, -0.082, W + 0.049, 0.166, 0.752, id === 13 ? 0x9c5540 : 0x9c8865)
    for (let k = 0; k < 3; k++) box((k - 1) * W * 0.32, h * 0.5, 0.092, 0.145, h, 0.141, 0xaf9f89)
  }
  if (id === 18) {
    // Nested aluminium ladders resting against the equipment shop.
    for (let i = 0; i < 3; i++) {
      const x = i * 1.08 - 1.02
      for (const j of [-1, 1]) box(x + j * 0.335, 1.501, 0.576, 0.061, 2.857, 0.062, 0xb9b6a9, 0.148)
      for (let j = 0; j < 7; j++)
        box(x, 0.406 + j * 0.36, 0.735 - j * 0.055, 0.67, 0.043, 0.072, 0xb8bac0)
    }
  }
  if (id === 14) {
    box(0, h + 0.321, -0.183, W, 0.581, 0.412, white)
    for (let i = 0; i < 8; i++) box(-W * 0.224, h - 1.858 - i * 2.654, 0.14, 0.08, 1.42, 0.096, 0x81928e)
  }
  if (id === 34) {
    for (let j = 0; j < 2; j++)
      box(S * (0.905 - j * 1.81), h * 0.56, 0.662, 0.198, h * 0.846, 0.163, 0xaf3e3a)
    box(0, h + 0.94, -3, W * 0.73, 1.31, 4.97, white)
    box(0, h + 1.62, -3, W * 0.75, 0.14, 5.2, stone)
  }
  if (id === 42 && w.m > 1220) {
    const p = [0, h + 1.963, 0.163],
      l = [-S, h, 0.163],
      r = [S, h, 0.163]
    quad(l, r, p, p, 0xb6b1a5)
    for (const s of [-1, 1]) {
      box(s * S * 0.94, h * 0.491, 0.167, 0.294, h * 0.963, 0.228, 0x8c897c)
      quad([s * S, h, 0.2], [0, h + 1.963, 0.2], [0, h + 2.18, 0.2], [s * S, h + 0.206, 0.2], 0x737065)
    }
  }
  if (id === 46) {
    for (let x = -4; x <= 4; x++) box(x * W * 0.113, h + 0.598, -0.162, 0.068, 1.388, 0.071, iron)
  }
}
