import { seguirMuro } from './seguirMuro'
import { nodes } from './path'

// Pure-math profile & collision descriptors for Zones 1–3, extracted so
// createCity() computes identical lot metadata, storeCount, shadows, and
// colonnade collisions synchronously without statically bundling the ~490 KB
// painting & 3D relief modules of bolivar/pagador/centro/centralStudies/oeste.

// --- Zone 1: Pagador & Velasco market profiles ---
function velascoFront({ m, dist, side, u }) {
  if (m < 1594 || m > 1653 || dist > 65) return
  const cross = Math.abs(u) < 0.6
  let k, h, col
  if (side === 1) {
    if (cross && m < 1596 && dist > 16 && dist < 36) {
      k = 'surBajo'
      h = 4.066
      col = 0xdbb573
    } else if ((cross && m > 1607 && m < 1611.5 && dist < 29) || (!cross && m > 1612 && m < 1620)) {
      k = 'torre'
      h = 22.17
      col = 0xb77053
    } else if (!cross && m > 1620 && dist < 7) {
      k = m < 1632 ? 'modas' : m < 1645 ? 'especias' : 'galpon'
      h = k === 'galpon' ? 6.087 : 4.437
      col = k === 'especias' ? 0xe6b982 : k === 'modas' ? 0xc98763 : 0xb86b49
    }
  } else if (cross && m < 1598) {
    k = 'longitudinal'
    h = 5.44
    col = 0xb6a06c
  }
  if (k)
    return {
      pagador: 'velasco',
      study: k,
      market: true,
      warehouse: true,
      customRoof: true,
      plainRoof: true,
      h,
      color: col,
    }
}

export function marketProfile(w) {
  const special = velascoFront(w)
  if (special) return special
  if (w.m < 1606 || w.m >= 1689 || w.dist > 65) return
  const along = Math.abs(w.u) > 0.8
  let kind, h, color
  if (w.side < 0) {
    kind = 'hall'
    h = w.m > 1676 && w.dist < 15 ? 2.99 : 3.45
    color = 0xcbbca6
  } else if (w.m > 1673 && w.dist < 18) {
    kind = along ? 'bread' : 'shutter'
    h = 4.67
    color = 0xc0b59c
  } else if (w.m > 1673 && w.dist < 30) {
    kind = 'red'
    h = 16.2
    color = 0xc4bbae
  } else if (along && w.m > 1665) {
    kind = 'pharmacy'
    h = 15.9
    color = 0xf1e9e1
  } else if (along && w.m > 1652) {
    kind = 'brick'
    h = 22.07
    color = 0xbe7a5d
  } else return
  return {
    pagador: kind,
    market: true,
    warehouse: true,
    customRoof: true,
    plainRoof: true,
    h,
    color,
  }
}

// --- Zone 1: Bolívar profile & specs ---
const bolivarSouth = {
  1710: ['strip', 1, 0xf4f1e7, 0xe7e3d6, 9.5, 5],
  1717: ['strip', 1, 0xdf5663, 0xc33948, 9.24, 3],
  1725: ['sash', 4, 0xf7f2eb, 0xd0c9bf, 9.34, 7],
  1738: ['sash', 5, 0xf3efe7, 0xe3ded0, 7.51, 3],
  1752: ['strip', 3, 0xeee8e1, 0xd9d7d0, 18.9, 7],
  1763: ['brick', 4, 0xd2ab92, 0x89776b, 7.63, 5],
  1772: ['strip', 2, 0xece5d0, 0x75685c, 9.7, 7],
  1780: ['strip', 2, 0xf4ede5, 0x685450, 9.7, 7],
  1787: ['hotel', 2, 0xb37568, 0xffe8dd, 28.4, 6],
  1796: ['pilaster', 4, 0xeae7da, 0xe1dbc6, 8.67, 3],
  1808: ['pilaster', 3, 0xe6e2d4, 0xfff3dc, 8.67, 3],
  1829: ['oriel', 3, 0xeee8df, 0xbcb0a3, 8.1, 4],
  1842: ['low', 0, 0xb9c6d6, 0x7397c1, 4.72, 5],
  1856: ['low', 0, 0xeee7d3, 0xbda797, 4.72, 7],
  1867: ['strip', 1, 0xf4eee3, 0xcfbda7, 6.93, 5],
  1873: ['glass', 1, 0x2b7183, 0x5396ad, 23.11, 5],
  1874: ['glass', 1, 0x2b7183, 0x5396ad, 23.11, 5],
  1884: ['low', 0, 0xf4ece4, 0xccbfb1, 5.45, 7],
  1896: ['low', 0, 0xe4e1d8, 0xc1bdae, 8.4, 11],
  1901: ['low', 0, 0xe4e1d8, 0xc1bdae, 8.4, 11],
  1917: ['low', 0, 0xece2d3, 0xceba9c, 16.2, 6],
  1922: ['low', 0, 0xece2d3, 0xceba9c, 16.2, 6],
  1934: ['low', 0, 0xf4efe8, 0xd4ccc1, 14.2, 7],
  1947: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 5],
  1959: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 5],
  1970: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 7],
  1985: ['low', 0, 0xc68a79, 0xffe5ca, 9.25, 4],
  1999: ['low', 0, 0xece8dc, 0xd2ccc0, 9.25, 2],
  2004: ['low', 0, 0xece8dc, 0xd2ccc0, 9.25, 2],
}
const bolivarNorth = {
  1714: ['sash', 2, 0xc5a489, 0x85674c, 8.1, 2],
  1719: ['sash', 2, 0xc5a489, 0x85674c, 8.1, 7],
  1727: ['sash', 3, 0xc5a489, 0x85674c, 8.1, 3],
  1738: ['strip', 2, 0xe8c4ad, 0x47655f, 13.3, 3],
  1752: ['strip', 3, 0xe8c4ad, 0x47655f, 13.3, 5],
  1768: ['sash', 4, 0xd2b69c, 0xa9917e, 7.8, 5],
  1779: ['sash', 3, 0xd4b99b, 0x99816b, 7.8, 7],
  1787: ['glass', 2, 0xe7e2d7, 0x254b6a, 13.46, 3],
  1794: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1800: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1808: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1829: ['low', 0, 0xe6a24c, 0xa8602d, 4.5, 10],
  1843: ['sash', 5, 0xe8c485, 0xb47c52, 7.6, 4],
  1857: ['pilaster', 4, 0xeedfc0, 0xfff4da, 12.7, 5],
  1869: ['pilaster', 2, 0xeee1c5, 0xfff4da, 12.7, 5],
  1879: ['sash', 2, 0xe5d6b2, 0x2e587b, 7.7, 5],
  1887: ['sash', 3, 0xe5d6b2, 0x2e587b, 7.7, 5],
  1896: ['pilaster', 2, 0xd9cbb4, 0xefe5d0, 8.35, 2],
  1899: ['pilaster', 3, 0xd9cbb4, 0xefe5d0, 8.35, 2],
  1915: ['low', 0, 0xd7bf98, 0xb28a65, 7.93, 3],
  1922: ['low', 0, 0xd7bf98, 0xb28a65, 7.93, 3],
  1936: ['low', 0, 0xc0b49c, 0xb4a38b, 7.36, 4],
  1950: ['school', 3, 0xf2f0eb, 0xe3e0d8, 13.62, 3],
  1963: ['school', 3, 0xf2f0eb, 0xe3e0d8, 13.62, 7],
  1988: ['capilla', 0, 0xf2f0eb, 0x9c323e, 9.25, 5],
  1999: ['low', 0, 0xce9855, 0xa95443, 8.12, 4],
  2003: ['low', 0, 0xce9855, 0xa95443, 8.12, 4],
}
function boulevard(w) {
  if (w.dist < 12 && Math.abs(w.u) < 0.46 && w.m > 1811 && w.m < 1816)
    return w.side > 0
      ? { elevation: 'pilaster', bays: 3, color: 0xe6e2d4, trim: 0xfff3dc, h: 8.67, tile: 3 }
      : { elevation: 'pilaster', bays: 3, color: 0xe7b578, trim: 0xf8ead1, h: 9.36, tile: 3 }
  if (w.dist < 12 && Math.abs(w.u) < 0.46 && w.m > 1821 && w.m < 1826)
    return w.side > 0
      ? { elevation: 'sash', bays: 3, color: 0xe4d9bb, trim: 0x783936, h: 8.1, tile: 4 }
      : { elevation: 'low', bays: 0, color: 0xe6a24c, trim: 0xa8602d, h: 4.5, tile: 10 }
  if (w.dist > 7 || Math.abs(w.u) < 0.9) {
    if (w.dist > 12.01 || ![1901, -1899, 1917, -1915, 2004, -2003].includes(Math.round(w.m) * w.side))
      return
  }
  const mKey = Math.round(w.m)
  const row = (w.side > 0 ? bolivarSouth : bolivarNorth)[mKey]
  if (!row) return
  const [elevation, bays, color, trim, h, tile] = row
  if (elevation === 'capilla')
    return { elevation, bays, color, trim, h, tile, retiro: 6.75, capilla: true }
  if (elevation === 'school')
    return { elevation, bays, color, trim, h, tile, school: mKey === 1963 ? 'middle' : 'east' }
  return { elevation, bays, color, trim, h, tile }
}

const bolivarLots = [
  [3.26, 0xa03636, 'flat'],
  [3.48, 0x344885, 'flat'],
  [10.5, 0xe5e0ce, 'flat'],
  [9.8, 0xbd5260, 'flat'],
  [7.35, 0xc6ab84, 'tile'],
  [13.2, 0xaf694c, 'flat'],
  [15.9, 0xc2cbca, 'flat'],
  [9.7, 0x8e7870, 'zinc'],
  [3.14, 0xa59076, 'zinc'],
  [3.18, 0x797e92, 'zinc'],
  [6.45, 0x7cb7b8, 'zinc'],
  [7.75, 0xdcc4a8, 'tile'],
]

export function bolivarBottom(tile) {
  return Math.min(512, (512 * 3.24) / bolivarLots[tile][0])
}

export function bolivarProfile(w) {
  if (w.side < 0 && w.m > 1970 && w.m < 1982 && w.dist < 10)
    return {
      tile: 4,
      h: 13.62,
      roof: 'flat',
      plainRoof: true,
      color: 0xf2f0eb,
      trim: 0xe3e0d8,
      school: 'entrance',
    }
  const d = w.m - nodes[6].meter
  const left = w.side > 0
  const index = Math.floor((w.m - 1502) / 11.7)
  const normal = [11, 5, 10, 4, 6, 2, 3, 7, 5, 11, 3, 4, 10, 2, 6, 11, 5, 7, 4, 2, 10, 3, 6]
  let tile = normal[(index + 23 + (left ? 0 : 7) + (w.dist > 15 ? w.seed : 0)) % normal.length]
  let market = false
  if (w.m < 1596 && w.dist < 16) {
    market = true
    tile = (Math.round((w.m - 1508) / 11.69) + (left ? 0 : 1)) % 2 === 0 ? 8 : 9
  } else if (d > 0 && d < 17 && w.dist < 14) tile = left ? 0 : 1
  else if (d > 17 && w.dist < 10) {
    const sequence = left
      ? [
          [1714, 2], [1721, 3], [1731, 10], [1745, 4], [1757, 6], [1768, 5],
          [1776, 11], [1783, 7], [1791, 2], [1802, 10], [1817, 4], [1836, 6],
          [1849, 3], [1861, 7], [1870, 10], [1879, 5], [1890, 11], [1910, 3],
          [1928, 10], [1941, 2], [1952, 11], [1965, 5], [1978, 7], [1993, 4], [2011, 2],
        ]
      : [
          [1717, 4], [1723, 10], [1732, 11], [1745, 5], [1760, 7], [1773, 2],
          [1783, 6], [1791, 3], [1798, 10], [1805, 4], [1819, 5], [1836, 4],
          [1850, 2], [1863, 6], [1874, 11], [1883, 10], [1892, 5], [1910, 7],
          [1928, 2], [1943, 3], [1956, 6], [1969, 11], [1981, 5], [1993, 10], [2011, 4],
        ]
    tile = sequence.find(([end]) => w.m < end)?.[1] ?? tile
  } else if (d < 0 && d > -45 && w.dist < 15)
    tile = (left ? [3, 6, 10, 11] : [6, 5, 7, 3])[Math.floor(-d / 12)] ?? tile
  const [h, color, roof] = bolivarLots[tile]
  const specific = boulevard(w)
  if (specific)
    return {
      ...specific,
      tile: specific.tile ?? tile,
      h: specific.h ?? h,
      roof: 'flat',
      plainRoof: true,
      index,
    }
  const height = market ? h + (w.seed % 7) * 0.051 : tile < 2 ? h : h + ((w.seed % 5) - 2) * 0.132
  return {
    tile,
    h: height,
    color,
    roof: market ? 'flat' : roof,
    plainRoof: tile < 2 || market,
    secondary: tile < 2 && w.dist > 8,
    warehouse: market,
    deep: market && !left && w.dist > 9,
    index,
  }
}

// --- Zone 2: centralStudies (laPlataStudies + vasquez + bolivarCamacho) ---
const plataLots = [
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
function plataProfile(w) {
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
  const match = plataLots.find(([m]) => Math.abs(w.m - m) < 0.08)
  if (!match) return
  const [, study, h, color, centerStudy] = match
  return { study, h, color, centerStudy, roof: 'flat', plainRoof: true, entrance: true, trim: 0xf2eadb }
}

const police = 0x5d7954
const rose = 0xe9dad3
const ochre = 0xe9a25e
const vasquezFronts = [
  [2417.26, 'boutique', 8.42, 0xf2f0ea],
  [2429.5, 'viva', 7.36, 0xe8dbce],
  [2441.73, 'porvenir', 7.36, 0xde9f92],
  [2453.96, 'ibex', 3.82, 0xf2eee4, 'zinc'],
  [2466.19, 'maukas', 5.36, rose],
  [2478.43, 'maukasB', 5.36, rose],
  [2484.68, 'maukasSide', 5.36, rose],
  [2420.22, 'felcc', 8.21, police],
  [2431.89, 'felccB', 8.21, police],
  [2443.55, 'fan', 5.64, police, 'tile'],
  [2455.22, 'command', 5.64, police, 'tile'],
  [2466.88, 'niche', 5.64, police, 'tile'],
  [2478.55, 'bars', 5.64, police, 'tile'],
  [2484.32, 'policeSide', 5.64, police, 'tile'],
  [2494.84, 'academiaSide', 10.75, ochre],
  [2502.87, 'academia', 10.75, ochre],
  [2513.95, 'mustardEast', 7.21, 0xe1b95b],
  [2519.75, 'mustard', 7.21, 0xe2b75d],
  [2529.8, 'music', 4.14, 0xc7b79b, 'tile'],
  [2541, 'terraza', 6.92, 0xeacda7],
  [2549.3, 'buildingA', 25.72, 0x969184],
  [2557.05, 'buildingB', 25.72, 0x969184],
  [2566.95, 'buildingC', 25.72, 0x969184],
  [2576.77, 'highstreet', 33.95, 0xeeeae2],
  [2579.67, 'highstreetB', 33.95, 0xeeeae2],
  [2495.37, 'zincSide', 3.67, 0xe5c993, 'zinc'],
  [2500.27, 'zinc', 3.67, 0xe5c993, 'zinc'],
  [2510.42, 'zincB', 3.67, 0xe5c993, 'zinc'],
  [2521.3, 'cedar', 3.77, 0xf2eadc, 'zinc'],
  [2534.05, 'redTile', 7.42, 0xeee6d9],
  [2547.9, 'cream', 7.21, 0xeae4db],
  [2557.95, 'warehouse', 4.09, 0xd6caab, 'zinc'],
  [2565.55, 'loft', 7.36, 0xd9af98],
  [2575.2, 'flatCorner', 4.51, 0xe4d8b5],
  [2580.68, 'flatCornerSide', 4.51, 0xe4d8b5],
  [2590.33, 'instituteSide', 7.18, 0xf0d1b3],
  [2593.88, 'institute', 7.18, 0xf0d1b3],
  [2591.25, 'altoSide', 5.37, 0xe3e3d8],
  [2599.85, 'alto', 5.37, 0xe3e3d8],
]
function vasquezProfile(w) {
  if (w.m < 2415 || w.m > 2600 || w.dist > 13) return
  const item = vasquezFronts.find(([m]) => Math.abs(w.m - m) < 0.061)
  if (!item) return
  const [, facade, h, color, roof = 'flat'] = item
  const centerStudy = color === police ? (h > 7 ? 9 : 10) : h < 6 ? 10 : h > 20 ? 3 : 9
  return { centerStudy, facade, h, color, roof, plainRoof: true, vasquez: true }
}

const camachoLots = [
  [2600, 1, 'court', 5.37, 0xe3e3d8],
  [2615, 1, 'brick', 18.78, 0xbc755a],
  [2628, 1, 'adobe', 4.66, 0xbab19f],
  [2637, 1, 'peach', 6.77, 0xe7b5a4],
  [2646, 1, 'paired', 6.92, 0xe9e8e3],
  [2655, 1, 'white', 3.74, 0xf5f1e8],
  [2662, 1, 'gate', 3.62, 0xb3aca0],
  [2670, 1, 'tower', 15.985, 0xce8a83],
  [2594, -1, 'sunroom', 7.17, 0xf0d1b3],
  [2604, -1, 'blueWall', 4.41, 0x30468a],
  [2617, -1, 'blueGate', 4.41, 0x30468a],
  [2629, -1, 'showroom', 7.52, 0xe9e6e3],
  [2639, -1, 'showroom', 7.52, 0xe9e6e3],
  [2649, -1, 'school', 12.49, 0xe7dcbe],
  [2660, -1, 'white', 3.65, 0xe7e5d8],
  [2670, -1, 'orange', 13.2, 0xe3b77a],
]
function camachoProfile(w) {
  const study = vasquezProfile(w)
  if (study) return study
  if (Math.abs(w.m - 2675.96) < 0.4 && w.v < -0.9 && w.dist < 13)
    return {
      centerStudy: 4,
      facade: 'towerReturn',
      h: 15.985,
      color: 0xce8a83,
      roof: 'flat',
      plainRoof: true,
    }
  if (w.dist > 7 || w.m < 2423 || w.m > 2677) return
  const lot = camachoLots.find(([m, s]) => w.side === s && Math.abs(w.m - m) < 1.71)
  if (!lot) return
  const [, , facade, h, color] = lot
  return { centerStudy: 4, facade, h, color, roof: 'flat', plainRoof: true }
}

const centralFaces = [
  [7.5, 0xf1eee9, 0xddd7ca],
  [12.1, 0xf7f7f1, 0x355471],
  [10, 0xf2efe9, 0xe9ebeb],
  [23.4, 0xf3efec, 0xc62329],
  [8.45, 0xede2cd, 0xbfb19a],
  [14.56, 0xffebd0, 0xd38b43],
  [18.14, 0xece8df, 0x912f30],
  [18.14, 0xecece5, 0x327261],
  [8.71, 0xc57567, 0xfff2eb],
  [8.39, 0x719370, 0xeddfb3],
  [5.52, 0x669067, 0xffe9c2],
  [4.39, 0xf6dad5, 0xb36956],
  [10.76, 0xf49b55, 0xfff1d4],
  [7.76, 0xfff7e8, 0xad3a38],
  [16.8, 0xf2debb, 0xdf803c],
  [7.82, 0xfcf8e9, 0xc92b32],
]

export function centralProfile(w) {
  const plata = plataProfile(w)
  if (plata) return plata
  if (
    w.m >= 2199.8 &&
    w.m <= 2200.3 &&
    ((w.u < -0.92 && w.x > -936 && w.x < -918) || (w.v < -0.91 && w.z > 1150 && w.z < 1168))
  ) {
    return {
      feature: w.u < -0.92 && w.x < -929 ? 'matriz' : 'jardin',
      h: 8.32,
      color: 0xbdb395,
      customBlock: true,
      plainRoof: true,
    }
  }
  if (
    Math.hypot(w.x + 943.62, w.z - 1186.58) < 0.6 ||
    Math.hypot(w.x + 936.73, w.z - 1182.58) < 0.6
  ) {
    return {
      feature: 'optica',
      h: 8.56,
      color: 0xd49181,
      trim: 0xfaf0dc,
      roof: 'flat',
      plainRoof: true,
    }
  }
  const west = camachoProfile(w)
  if (west) return west
  const { m, u, v, dist } = w
  if (m > 2481 && m < 2498 && dist < 12 && Math.abs(v) > 0.89) {
    const id = m < 2490 ? (w.side < 0 ? 10 : 11) : w.side < 0 ? 12 : 11
    return {
      centerStudy: id,
      h: centralFaces[id][0],
      color: centralFaces[id][1],
      trim: centralFaces[id][2],
      roof: id === 11 ? 'tile' : 'flat',
      plainRoof: true,
      returnWall: true,
    }
  }
  if (w.side < 0 && dist < 14 && w.width > 7) {
    const corner = m > 2036 && m < 2039 && v > 0.9 ? 6 : m > 2149 && m < 2152 && u < -0.9 ? 5 : null
    if (corner !== null)
      return {
        centerStudy: corner,
        h: corner === 6 ? 14 : 17.8,
        color: centralFaces[corner][1],
        trim: centralFaces[corner][2],
        roof: 'flat',
        plainRoof: true,
        returnWall: true,
      }
  }
  if (dist > 9.9 || w.width < 4.2) return
  let id
  if (m > 2012 && m < 2101 && Math.abs(u) > 0.9) {
    if (u > 0) id = m > 2089 ? 0 : m > 2076 ? 4 : m > 2066 ? 2 : m > 2044 ? 4 : m > 2033 ? 3 : 4
    else if (m > 2044 && m < 2065) id = 1
    else if (m < 2044) id = 6
  }
  if (m > 2148 && m < 2197 && v < -0.9) id = m < 2162 ? 5 : m < 2174 ? 6 : m < 2186 ? 7 : 8
  if (m > 2415 && m < 2490 && u < -0.9) id = m < 2438 ? 9 : 10
  if (m > 2425 && m < 2490 && u > 0.9) id = m < 2437 ? 4 : m < 2451 ? 8 : 11
  if (m > 2490 && m < 2542 && u < -0.9) id = m < 2517 ? 12 : m < 2525 ? 4 : 11
  if (m > 2500 && m < 2547 && u > 0.9) id = m < 2516 ? 11 : m < 2525 ? 4 : 13
  if (m > 2540 && m < 2590 && u < -0.9) id = m < 2546 ? 4 : m < 2568 ? 14 : 4
  if (m > 2546 && m < 2585 && u > 0.9) id = m < 2553 ? 4 : m < 2563 ? 11 : m < 2571 ? 13 : 7
  if (m > 2590 && m < 2679 && u < -0.9)
    id = m < 2597 ? 4 : m < 2624 ? 11 : m < 2642 ? 15 : m < 2652 ? 4 : m < 2664 ? 14 : 5
  if (m > 2590 && m < 2679 && u > 0.9)
    id =
      m < 2604
        ? 7
        : m < 2626
          ? 11
          : m < 2633
            ? 8
            : m < 2641
              ? 4
              : m < 2654
                ? 13
                : m < 2658
                  ? 11
                  : m < 2666
                    ? 5
                    : 7
  if (id === undefined) return
  const [h, color, trim] = centralFaces[id]
  return {
    h:
      m > 2546 && m < 2568 && u < -0.9
        ? 24.6
        : m > 2012 && m < 2044 && u < -0.9
          ? 14
          : id === 5 && m < 2200
            ? 17.8
            : h,
    color,
    trim,
    centerStudy: id,
    worksite: m > 2546 && m < 2568 && u < -0.9,
    blueWall: m > 2597 && m < 2624 && u < -0.9,
    roof: [4, 11, 13].includes(id) ? 'tile' : 'flat',
    plainRoof: true,
  }
}

// --- Zone 2: Centro profile & colonnade obstacles ---
const northBay = 3.43
const returnWall = northBay - 0.061
const arcadeScale = 1.115

const monteLots = [
  [-1036.29, 1117.15, 'locales', 6.73, 0xe0b57a],
  [-1033, 1105.54, 'cantera', 12.39, 0xa17c62],
  [-1025.96, 1123.27, 'tiendas', 5.276, 0xecce98],
  [-1022.55, 1111.25, 'aleros', 7.03, 0xe2d5b9],
  [-1061.33, 1131.85, 'casaBaja', 5.7, 0xe9d195],
  [-1072.38, 1128.49, 'taller', 8.422, 0xb87156],
].map(([x, z, ...l]) => [...seguirMuro([x, z]), ...l])
function monteLot(x, z) {
  const [l] = monteLots.map((o) => [o, Math.hypot(o[0] - x, o[1] - z)]).filter(([, d]) => d < 1).sort((a, b) => a[1] - b[1])[0] || []
  if (!l) return
  const [, , kind, h, color] = l
  return { feature: 'callejon', kind, h, color, plainRoof: true, roof: 'flat', trim: 0xf3e5c7 }
}

const centroStyles = [
  [11.6, 0xf1d2a0, 0xfdf2db, 'flat'],
  [9.3, 0xffefd8, 0xaf7955, 'tile'],
  [9.8, 0xa5aaa0, 0xf5ecd9, 'tile'],
  [12.3, 0xe8a569, 0xfff1d6, 'flat'],
  [10.3, 0xeed6ad, 0xfff5e0, 'flat'],
  [12.4, 0xe3dacf, 0xf9f3eb, 'flat'],
  [9.6, 0xe7b1aa, 0xfff4d9, 'tile'],
  [19.8, 0xe7e5dc, 0xf6f1e6, 'flat'],
  [13.7, 0xf5f4ee, 0xfdfbf0, 'flat'],
  [8.2, 0xb8ceba, 0xf3eedb, 'tile'],
  [7.6, 0xd9b57e, 0xfaf2d2, 'zinc'],
  [16.1, 0xcab2a0, 0xfaf1e8, 'flat'],
]
const centroSequence = [6, 5, 10, 9, 11, 5, 6, 9, 10, 5, 11, 9, 6, 10, 11, 9, 5, 10, 6]

export function centroProfile(w) {
  const { m, x, z, u, v, dist, side, seed } = w
  if (
    (m > 2075 && m < 2079 && side < 0 && v > 0.9 && dist < 24) ||
    (m > 2132 && m < 2135 && side < 0 && u > 0.9 && dist > 18 && dist < 26)
  )
    return {
      tile: 0,
      h: 11.6,
      color: centroStyles[0][1],
      trim: centroStyles[0][2],
      roof: 'flat',
      formal: true,
      wing: true,
    }
  if (m > 2288 && m < 2296 && dist > 21 && dist < 45) {
    const lot = monteLot(x, z)
    if (lot) return lot
  }
  const along = (x + 1031.08) * 0.95745 + (z - 1141.31) * 0.28855
  const offset = -(x + 1031.08) * 0.28855 + (z - 1141.31) * 0.95745
  let feature
  if (Math.abs(offset) < 0.12 && along > 0 && along < 85 && u < -0.9)
    feature =
      along < 20
        ? 'galeria'
        : along < 32
          ? 'farmacia'
          : along < 52
            ? 'torre'
            : along < 64.5
              ? 'local'
              : 'bisa'
  if (Math.hypot(x + 1042.995, z - 1135.72) < 1) feature = 'chaflan'
  else if (x < -1042 && x > -1053 && z > 1133 && z < 1141 && u < -0.9) feature = 'banco'
  else if (x > -1043 && x < -1038 && z > 1125 && z < 1140 && v > 0.9) feature = 'banco'
  else if (x > -957 && x < -943 && z > 1141 && z < 1166 && v > 0.9) feature = 'bisaLateral'
  if (x < -1026 && x > -1032 && z < 1142 && z > 1129 && v < -0.88) feature = 'retorno'
  if (x < -1046 && x > -1072 && z > 1140 && z < 1150 && u > 0.88)
    return {
      tile: 2,
      h: 9.8 * arcadeScale,
      mierReturn: true,
      color: 0xe4dfcd,
      trim: 0xfff8e9,
      roof: 'flat',
      plainRoof: true,
      formal: true,
    }
  if (feature) {
    const [h, color] = {
      galeria: [8.67, 0xe7b569],
      farmacia: [8.26, 0xda984c],
      torre: [7.56, 0xe5ded3],
      local: [10.35, 0xb6b4ae],
      bisa: [9.98, 0xf4e8d5],
      bisaLateral: [9.98, 0xf4e8d5],
      chaflan: [12.9, 0xefe3c6],
      banco: [12.9, 0xefe3c6],
      retorno: [8.67, 0xd8aa67],
    }[feature]
    return {
      feature,
      h,
      color,
      lateralEnd: feature === 'bisaLateral' && z < 1154,
      customRoof:
        feature.startsWith('bisa') ||
        feature === 'torre' ||
        feature === 'local' ||
        feature === 'chaflan' ||
        feature === 'banco',
      trim: 0xffefce,
      roof: 'flat',
      plainRoof: true,
    }
  }
  let tile =
    centroSequence[(Math.floor(m / 12) + (side > 0 ? 6 : 0) + (dist > 16 ? seed : 0)) % centroSequence.length]
  const dx = x + 105770 * 0.00959,
    dz = z - 111195 * 0.01082
  const east = dx * Math.cos(0.3) + dz * Math.sin(0.3),
    south = dz * Math.cos(0.3) - dx * Math.sin(0.3)
  let formal = false,
    main = false,
    tower = false,
    plazaHotel = false
  if (east > -36 && east < 43 && south >= 49 && south < 58 && u > 0.8) {
    tile = east < -25 ? 7 : east < -15 ? 3 : east < -4 ? 5 : east < 7 ? 9 : 4
    tower = tile === 7
    main = east > 20 && east < 32
    formal = true
  } else if (east > 56 && east < 66 && south > -44 && south < 43 && v < -0.8) {
    tile = south > 20 ? 0 : south < -31 ? 6 : south < -20 ? 11 : south < -8 ? 5 : 9
    formal = true
  } else if (east > -36 && east < 51 && south < -50 && south > -59 && u < -0.8) {
    tile = east > 28 ? 1 : east > 14 ? 5 : east > 2 ? 7 : east > -10 ? 11 : east > -22 ? 6 : 10
    plazaHotel = tile === 7
    formal = true
  } else if (m >= 2080 && m < 2130 && side < 0 && dist < 13) {
    tile = 0
    formal = true
  } else if (m >= 2140 && m < 2200 && side < 0 && dist < 14) {
    tile = m < 2167 ? 5 : m < 2181 ? 11 : 6
  } else if (m >= 2200 && m < 2295 && side < 0 && dist < 14) {
    tile = m < 2229 ? 1 : m < 2255 ? 9 : m < 2266 ? 11 : m < 2277 ? 6 : 5
    formal = true
  } else if (m > 2289 && m < 2296 && dist > 18 && side < 0) {
    const row = Math.min(3, Math.max(0, Math.floor((dist - 22) / 12)))
    tile = (u < -0.8 ? [10, 6, 9, 5] : v > 0.8 ? [9, 10, 6, 1] : [6, 11, 10, 9])[row]
  } else if (m >= 2295 && m < 2395 && v > 0.84 && dist < 13) {
    tile = 2
    main = south >= -5 && south < 7
    formal = true
  } else if (m >= 2393 && m < 2425 && dist < 20) {
    tile = side > 0 ? 8 : 2
    formal = true
  } else if (m >= 2425 && m < 2480 && dist < 13) {
    const row = Math.max(0, Math.min(4, Math.floor((m - 2425) / 11.8)))
    tile = (side < 0 ? [9, 4, 10, 6, 5] : [11, 6, 5, 10, 9])[row]
  }
  if (w.width < 5) tile = 10
  const [height, color, trim, roof] = centroStyles[tile]
  const h = (plazaHotel ? 28.8 : tower ? 23.8 : height) + (formal ? 0 : ((seed % 7) - 3) * 0.26)
  const arcade = tile === 2 && v > 0.84 && side < 0 && m < 2393
  if (arcade)
    return {
      tile,
      h: h * arcadeScale,
      color,
      trim,
      roof: 'flat',
      plainRoof: true,
      formal,
      main,
      arcade,
    }
  const entrance = tile === 8 && m > 2400 && m < 2412
  if (tile === 8)
    return {
      tile,
      plaza: entrance ? 'bcp' : 'bcpSide',
      h,
      color: 0xe8ecee,
      trim: 0xf4f6f7,
      roof: 'flat',
      plainRoof: true,
      customBlock: true,
      customRoof: true,
      formal,
      entrance,
    }
  const wing = tile === 0 && dist < 9 && (m < 2100 || (m > 2123 && m < 2133))
  return { tile, h, color, trim, roof, formal, main, tower, plazaHotel, arcade, entrance, wing }
}

const arcadeDepth = 3.59
const stairDepth = 1.08
const arcadeColumns = Array.from({ length: 5 }, (_, i) => 128 * i)

export function colonnade(w) {
  if (!w.front || w.width < 4) return []
  const { x, z, u, v, width } = w
  const circle = (a, d, r) => ({ x: x + u * a + v * d, z: z + v * a - u * d, r })
  if (w.front.feature === 'retorno') return [circle(width * 0.5 - 11.036, 1.407, 0.108)]
  if (w.front.feature === 'bisa')
    return [circle(width / 2 - 17.419, 1.205, 0.112), circle(width / 2 - 10.01, 0.589, 0.531)]
  if (w.front.feature === 'matriz')
    return [
      circle(width / 2 - 0.689, 0.43, 0.115),
      ...[-0.52, 0, 0.52].map((dx) => circle(width / 2 - 2.137 + dx, 0.559, 0.437)),
    ]
  if (w.front.mierReturn) {
    const count = Math.ceil(width / 0.816)
    const discs = []
    for (let j = 0; j < count; j++)
      for (const depth of [0.591, 1.691, returnWall - 0.572])
        discs.push(circle(width * ((j + 0.5) / count - 0.5), depth, 0.643))
    return discs
  }
  if (w.front.arcade) {
    const r = Math.max(0.314, (width * 14) / 512)
    const discs = arcadeColumns.map((column) =>
      circle(((256 - column) * width) / 512, arcadeDepth - 0.135, r),
    )
    if (w.m > 2376 || w.m < 2313) {
      const edge = w.m > 2376 ? width * 0.5 : -width * 0.5 - northBay
      discs.push(circle(edge, 0.22, 0.253), circle(edge * 0.981, 3.36, 0.34))
      if (w.m < 2313)
        for (let k = 0; k < 5; k++)
          discs.push(circle(edge + northBay * ((k + 0.5) / 5), -0.159, 0.381))
    }
    for (let j = 0; j < 4; j++) {
      const n = 4 * Math.round((w.m - 2306) / 12.5) + j
      if (n <= 0 || n % 5 === 4 || n === 13) continue
      const a = width * ((j + 0.5) / 4 - 0.5)
      for (const f of [-0.25, 0, 0.25]) discs.push(circle(a + (width * f) / 4, 0.654, 0.493))
    }
    return discs
  }
  if (w.front.facade === 'boutique')
    return [circle(3.576, 1.387, 0.157), circle(-2.813, 1.372, 0.157)]
  if (w.front.facade === 'academiaSide') return [circle(-0.593, 1.226, 0.157)]
  if (w.front.plaza === 'bcp') return [circle(width * 0.5 - 7.401, 1.349, 0.21)]
  if (w.front.entrance && !w.front.study) {
    const size = (width * 245) / 512
    const n = Math.ceil(size / 0.62)
    const stairs = Array.from({ length: n }, (_, i) =>
      circle(width * 0.167 + size * ((i + 0.5) / n - 0.5), stairDepth / 2, stairDepth / 2),
    )
    if (w.m > 2400 && w.m < 2412)
      stairs.push(circle(5.123, 1.422, 0.157), circle(-2.422, 1.412, 0.157))
    return stairs
  }
  return []
}

// --- Zone 3: Oeste & Petot profile ---
const petotReturns = [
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
]
function retorno(w) {
  if (w.dist > 60 || w.m < 2679 || w.m > 2686) return
  const lot = petotReturns.find(([x, z]) => Math.abs(w.x - x) < 0.12 && Math.abs(w.z - z) < 0.12)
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

const petotRight = [
  [2692, 'ochre', 13.2, 0xe6cc97, 2],
  [2705, 'pair', 4.74, 0xd1c9b8, 4],
  [2717, 'roughcast', 4.35, 0xb0977b, 4],
  [2730, 'frame', 12.55, 0xb56949, 3],
  [2743, 'turquoise', 18.72, 0xbbc3c0, 2],
  [2756, 'turquoise', 18.72, 0xbbc3c0, 2],
  [2768, 'balcony', 6.84, 0xb25337, 0],
  [2774, 'return', 6.84, 0xb25337, 0],
  [2978, 'sage', 4.6, 0xe0d8b9, 9],
  [2984, 'slope', 4.81, 0xc7cfc0, 4],
]
const petotLeft = [
  [2691, 'pair', 3.57, 0xd1c29a, 1],
  [2704, 'redPair', 3.57, 0xb8bea1, 3],
  [2716, 'olive', 3.44, 0x798760, 4],
  [2729, 'terrace', 6.3, 0xe4b993, 0],
  [2747, 'viva', 4.08, 0xb9ccac, 0],
  [2791, 'cementHouse', 4.05, 0xe3dfd5, 4],
  [2802, 'yard', 3.75, 0xe4dfce, 4],
  [2813, 'elFaro', 3.55, 0xdaca9a, 4],
  [2824, 'billboard', 3.41, 0xb87356, 4],
  [2835, 'billboard', 3.41, 0x94563d, 4],
]
function westLot(w) {
  const extra = retorno(w)
  if (extra) return extra
  if (Math.abs(w.m - 2684.61) < 0.15 && w.side > 0 && w.dist > 10 && w.dist < 13)
    return { study: 'gallery', h: 6.329, color: 0xe4e1d8, tile: 0, roof: 'flat', plainRoof: true }
  if (w.m > 2679 && w.m < 2686 && w.dist > 10 && w.dist < 13 && w.side > 0 && Math.abs(w.v) > 0.91)
    return { study: 'petotSouth', h: 7.13, color: 0xe9e8e3, tile: 0, roof: 'flat', plainRoof: true }
  if (w.m < 2688 || w.dist > 13 || w.width < 7) return
  const record = (w.side === 1 ? petotLeft : petotRight).find(([meter]) => Math.abs(meter - w.m) < 2.2)
  if (!record) return
  const [, study, h, color, tile] = record
  return { study, h, color, tile, roof: 'flat', plainRoof: true }
}

const oesteFinishes = [
  [6.28, 0xe4dfcf, 'flat'],
  [10.16, 0xe7ab93, 'flat'],
  [13.1, 0xecc992, 'flat'],
  [12.62, 0xba6646, 'flat'],
  [3.56, 0xe8d4a5, 'zinc'],
  [19.96, 0xe2e1d5, 'flat'],
  [7.45, 0xf2c690, 'tile'],
  [4.76, 0xeae7dc, 'flat'],
  [14.62, 0xb86d53, 'flat'],
  [4.61, 0xf5e5ba, 'tile'],
  [8.57, 0xeae5d6, 'flat'],
  [7.91, 0xd79850, 'tile'],
]
function oesteStyle(w) {
  const { x, z, m, side, dist, seed, width } = w
  if (width < 3.4) return 4
  if (m > 2777 && m < 2824 && side < 0 && dist < 15) return dist > 10 ? 4 : 7
  if (m >= 2786 && m < 2842 && side > 0 && dist < 7) return m < 2796 ? 9 : m < 2818 ? 4 : 0
  if (m > 2748 && m < 2762 && side < 0 && dist < 8) return 2
  if (m > 2762 && m < 2779 && side < 0 && dist < 14) return 4
  if (m > 2726 && m < 2738 && side < 0 && dist < 7) return 3
  if (m > 2944 && m < 2954 && side < 0 && dist > 8 && dist < 14) return 7
  if (dist > 32) return [4, 0, 3, 6, 9, 1, 11, 4, 1, 3][Math.abs(seed + Math.floor(-x * 0.12)) % 10]
  if (m < 2691) return dist > 19 ? (dist > 24 ? 3 : 4) : side === 1 ? 0 : 2
  if (m < 2778) {
    if (dist > 14) return [1, 6, 3, 4, 11][seed % 5]
    if (side === 1) return m < 2700 ? 0 : m < 2714 ? 1 : m < 2725 ? 4 : m < 2739 ? 3 : m < 2756 ? 9 : 6
    return m < 2703 ? 2 : m < 2715 ? 3 : m < 2726 ? 0 : m < 2738 ? 1 : m < 2750 ? 4 : m < 2762 ? 3 : 1
  }
  if (m < 2855) {
    if (dist > 15) return [0, 1, 4, 6, 3, 11, 9][seed % 7]
    return side === 1
      ? m < 2796 ? 6 : m < 2814 ? 3 : m < 2825 ? 0 : m < 2836 ? 1 : 4
      : m < 2785 ? 3 : m < 2798 ? 2 : m < 2810 ? 1 : 11
  }
  if (m < 2944) {
    const parallel = Math.abs(w.u * 0.28 - w.v * 0.96) > 0.93
    if (side === -1 && parallel && dist < 24 && m < 2940) return m > 2896 && m < 2926 ? 8 : 7
    return side === 1 ? (m > 2925 ? 9 : 4) : 3
  }
  if (m < 2987) {
    if (side === 1) return 4
    if (m < 2954 && dist > 14 && dist < 25) return 3
    if (dist > 14) return [3, 6, 2, 1][seed % 4]
    return m < 2954 ? (dist > 8 ? 3 : 5) : m < 2967 ? 6 : 9
  }
  if (m >= 2987 && m < 3010 && dist < 14 && side === -1) return m < 2998 ? 9 : 10
  if (m > 3030 && side === 1) return [4, 0, 3, 9, 6][Math.abs(Math.floor((z + 19) / 13)) % 5]
  return [4, 11, 9, 3, 0][seed % 5]
}

export function oesteProfile(w) {
  if (Math.hypot(w.x + 1396.7, w.z - 1034.7) < 0.36 || Math.hypot(w.x + 1395.7, w.z - 1039.7) < 0.36)
    return { tile: 4, h: 1, color: 0x887878, painted: 'terracing' }
  if (w.side < 0 && w.m > 3012 && w.m < 3018 && w.dist < 12)
    return {
      tile: 7,
      color: 0xe2dcca,
      h: w.dist < 8 ? 1.26 : 1.41,
      roof: 'flat',
      plainRoof: true,
      painted: 'terracing',
    }
  const study = westLot(w)
  if (study) return study
  if (w.side > 0 && w.m > 2760 && w.m < 2778 && w.dist < 6)
    return { tile: 0, color: 0x334b92, h: 6.78, roof: 'flat', plainRoof: true, painted: 'house' }
  if (w.side < 0 && w.m > 2778 && w.m < 2784 && w.dist < 8)
    return { tile: 7, color: 0x233d87, h: 4.39, roof: 'flat', plainRoof: true, painted: 'wall' }
  if (w.side < 0 && w.m > 2784 && w.m < 2824 && w.dist < 8)
    return {
      tile: 7,
      color: 0xd1c6ab,
      h: w.m < 2799 ? 5.32 : 4.274,
      roof: 'flat',
      plainRoof: true,
      painted: w.m > 2799 ? 'wallEnd' : 'edge',
    }
  if (w.side < 0 && w.m > 2944 && w.m < 2954 && w.dist > 8 && w.dist < 14)
    return { tile: 7, color: 0x2b4575, h: 4.22, roof: 'flat', plainRoof: true, painted: 'cement' }
  if (w.m > 2742 && w.m < 2753 && w.side > 0 && w.dist > 10 && w.dist < 13)
    return { tile: 4, color: 0xbab19d, h: 3.58, roof: 'flat', plainRoof: true }
  const tile = oesteStyle(w)
  const [base, color, roof] = oesteFinishes[tile]
  const h =
    tile === 3 && w.m > 2944 && w.m < 2954 ? 15.3 : base + (w.dist > 25 ? 0.19 * ((w.seed % 7) - 3) : 0)
  return { tile, color, h, roof, plainRoof: [0, 1, 2, 5, 7, 8, 10].includes(tile) }
}
