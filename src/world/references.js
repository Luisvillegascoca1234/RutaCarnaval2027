import { stops } from '../route'
import { nearest, project, sample, streetName } from './path'
import { mier } from './mierView'
import extra from './vistas.json'
import { panoramaLinks, streetLink, streetViews } from './vistasCentro'

// Sólo identificadores de enlaces públicos. El visor lo proporciona Google.
// La distancia se calcula sobre el eje del recorrido para ordenar los dos
// sentidos de captura y descartar fotos de las calles transversales.
const mierView = { ...mier, at: nearest(mier.anchor.x, mier.anchor.z).meter }
const defaults = [
  ...stops.map((s, i) => ({
    ...s.view,
    url: s.url,
    at: s.meter,
    stopIndex: i,
    ...(i === 0 ? { eye: 3.28, fov: 70 } : {}),
    ...(i === 12 ? { fov: 64, headingCorrection: 4.2, eye: 2.951 } : {}),
    ...(i === 5 ? { eye: 3.55, fov: 66 } : {}),
    ...(i === 13
      ? { anchor: { x: -1412.53, z: 946.64 }, fov: 76, eye: 2.82, elevationCorrection: -1.45 }
      : {}),
  })),
  mierView,
]
const all = defaults.slice()
for (const [lat, lng, pano] of extra) {
  const p = project([lat, lng]),
    { meter: at, dist } = nearest(p.x, p.z)
  if (dist > 12.8 || all.some((v) => Math.abs(v.at - at) < 4 || v.pano === pano)) continue
  const bank = pano === 'mjadgFif51DcvqX-RiW-Lw'
  const heading = bank ? 331 : +((540 - (sample(at).yaw * 180) / Math.PI) % 360).toFixed(3)
  const pitch = bank ? 21 : 6
  const name = bank ? '794 Adolfo Mier' : streetName(p.x, p.z) || 'Oruro'
  const links = panoramaLinks({ pano, lat, lng, heading, pitch })
  const framing = bank
    ? { anchor: { x: -1036.22, z: 1147.86 }, eye: 2.32, fov: 61.55, elevationCorrection: -2.58 }
    : pano === 'wi1L52OjVnpukLridTraUA'
      ? { fov: 77, elevationCorrection: -4.5 }
      : {}
  all.push({ at, name, lat, lng, pano, heading, pitch, ...links, ...framing })
}
// Carril de captura de cada pasada. Los dos sentidos de la avenida
// quedan a ambos lados de la via, a distinta distancia de los portales.
const lanes = {
  '-yvDzQTZXz_O8UR5LkHo3w': [558.1, -3.7],
  qclhXkZgoInlSlcblu_91w: [595.7, -4.27],
  'K4E8g5Kiv4_gga7F-AAtig': [629.8, -4.7],
  puaVJ7faj_NkwKI2GLCmNA: [661.8, -4.8],
  JuOtfb7LEIPRJHbqXwFfFw: [705.4, -4.48],
  '0HouO8c5i8VUsRzjnigtFw': [758.5, -4.2],
  C8LEBYUqhROtVGEUl3OU9A: [802.0, -3.88],
  If6EFRd5iEusZzajVbL8xQ: [824.4, 4.3],
  '5R4DjfhEJ2k9ZY8jV8j5Zg': [852.9, -3.97],
  'I6Z7QPe1ZprkE-oN5Bmg1Q': [857.5, 4.2],
  rROAMymf3QUmYwQknNzWYQ: [897.14, 4.46],
  NZU0GqBAZPgoEEDjkIf6Ng: [935.7, 4.36],
  RuXqXK8zFwJXtckVGlGNgA: [974.6, 4.1],
  DZTVz8Mq9A2BHr_9hXbvyQ: [1010.0, 3.4],
  'XlWw1dnSwxSGj-yxxDj-Gg': [1048.45, 4.75],
  YUPMh8r3OJDuIWl3tXGleQ: [1087.2, -3.8],
  MJPW5ONLiEAwcDv3QLUktA: [1133.4, -3.35],
  mQklJJAhaXj1yPKLn52TLQ: [1188.4, -4.31],
  nMH4vZR5zcDG6nMglGTVBQ: [1227.1, 3.7],
  'crXyVU7nJ-xCvKLVv1UWqg': [1240.7, -3.74],
  l0CSRjTpgyjbDYTgVFQzDQ: [1273.5, -2.9],
  XR1EWBkRipWiaqq6OXM1tg: [1284.6, -2.9],
  LavkD5aM3Nvmdoeh1F26pw: [1304.2, -2.9],
  '7MeeRiCzfP0NUw4_2CLU1w': [1337.4, -5.2],
  'fgGNVQM-GuXTXyZq2AUz4g': [1374.5, -5.2],
  tw0aGAERaM2qofPq2cuIlA: [1409.4, -5.2],
  S3tVvco3r860gNF_rF1NjQ: [1442.2, -5.2],
}
for (const v of all) {
  const frame = lanes[v.pano]
  if (!frame) continue
  const [at, d] = frame,
    p = sample(at)
  v.anchor = { x: p.x + Math.cos(p.yaw) * d, z: p.z - Math.sin(p.yaw) * d }
  v.eye = at >= 1270 ? (at >= 1330 ? 3.25 : 3.45) : 3.08
  if (at >= 1330) v.fov = 67
}
// En Petot los arboles y portones permiten situar la camara sobre el
// carril de captura. La distancia de catalogo conserva su orden original.
const petotFrames = {
  XZrDmver8ZQEHDVpUXUSQw: [2649.6, 0.68, 3.065, 67],
  'LS9fvJc8hxrqiM-90FQ5JQ': [2665.97, 0.39, 3.04, 64],
  ENHNUX1dxKruUrFuzhc4nw: [2674.42, -0.62, 3.065, 69, 6.35],
  hJcDNtUBpuEHqKTy7wLcPw: [2679.5, 1.12, 3.08, 69],
  'xr0yJknxi-MSesQ1nWzVXw': [2689.9, 0.195, 3.25, 68],
  vcYoPEb_i64NhrJeY87vbg: [2698.34, 0.12, 3.21, 66],
  USkBUf8WZWhM9VUNQ7UVmg: [2713.24, 0.18, 3, 65],
  '2sdeqVzcgmfnUVj1meVZ2A': [2723.31, 0.18, 3.11, 66],
  '4MHS8qZxk58SDWpT_IIzHQ': [2735.66, 0.13, 3, 65],
  QfgoA9RRrH4BhqOjrpb3MA: [2746.57, 0.19, 3.16, 66],
  _Em2uIgmy_tKRyXPLhTjvw: [2757.15, 0.63, 3.03, 68],
  '--1ySUhPnnGKNpvcMB8CUw': [2773.53, -0.11, 3.06, 69],
}
function streetPoint(m, d) {
  const p = sample(m)
  return { x: p.x + Math.cos(p.yaw) * d, z: p.z - Math.sin(p.yaw) * d }
}
const centroFrames = {
  h4FlDEUiDtDAfsrSoY9Yag: [
    [1894.1, 2.12],
    [1895.52, -1.37],
  ],
  'yCV10C-FDda1O8tdX1k_hw': [
    [1906, 0.5],
    [1900.78, -1.6],
  ],
  r_x2l_ijwsPoBbM47433hg: [
    [1916.2, 1.07],
    [1916.925, -1.12],
  ],
  PNiDFFWrot9I_g_RAjCtiw: [
    [1929.3, 1.2],
    [1929.38, -1.17],
  ],
  we2_DycekLdfGwqa1OXypQ: [
    [1938.4, 1.93],
    [1938.3, -0.25],
  ],
  'poXCPgbhDez7U-FW7X7XrQ': [
    [1949.23, 0.82],
    [1949.48, 0.1],
  ],
  'Y_YcpyK9OkPJfVjDHGP-hQ': [
    [1958.62, 0.61],
    [1956.9, 0.15],
  ],
  hCaTmNqxADQu62S2ZROvSQ: [
    [1970.47, 1.37],
    [1967.38, 0.1],
  ],
  eje6xCxQ5s7AW0NTC5deUg: [
    [1983.56, 1.89],
    [1978.62, -0.18],
  ],
  'VBfN6-Z9oPaE2SEGGzVLHw': [
    [1992.06, 1.55],
    [1990, 2.4],
  ],
  NAqyX0InZ4KBaYv3XJeX8A: [
    [2003.15, 1.49],
    [2003.66, -1.12],
  ],
  '1K1_llffxbyl_pI3luSS1A': [
    [2021.42, 1.72],
    [2032.05, -0.88],
  ],
  M2w4HdVehVnKRrkwwMiajw: [
    [2027.89, 1.46],
    [2037.13, -0.84],
  ],
  Dz2Jw5FEhjdn__nYnHxe2g: [
    [2036.11, 0.12],
    [2044.87, -0.54],
  ],
  J83wXiigwl90eD1zl7HoPw: [
    [2047.31, 1.54],
    [2051.12, -1.06],
  ],
  '1HkPbICbgnIkrpx2ULzuyg': [
    [2060.16, 2.08],
    [2061.29, -0.48],
  ],
  nlMoQA5R6fJoO48DIgurYQ: [
    [2071.99, 1.84],
    [2076.6, -1.36],
  ],
  'bE7Vlpiun8s5yLJlhw-5iQ': [
    [2082.9, 2.01],
    [2083.6, -0.82],
  ],
  FVMfKxJ9_TdqQ1hU6qe9IA: [
    [2092.59, 1.91],
    [2093.05, -1.47],
  ],
  'SkgJK-qOu9uDMXAx3U3DIQ': [
    [2109.1, -1.5],
    [2109.1, -1.5],
  ],
}
export const views = all.sort((a, b) => a.at - b.at)
for (const view of views) {
  const frame = petotFrames[view.pano]
  if (frame) Object.assign(view, { eye: frame[2], fov: frame[3] })
}
// Side and reverse views follow the direction of the procession. Some
// originals deliberately frame a corner at an angle to the route.
export function orientView(i, direction) {
  const base = views[i]
  if (!base || !direction) return base
  const cathedral = direction === 'catedral' && base.stopIndex === 8
  if (direction === 'catedral' && !cathedral) return base
  const offset = { izquierda: -90, derecha: 90, atras: 180 }[direction]
  const market = direction === 'atras' && base.stopIndex === 6
  const heading = cathedral
    ? 66
    : market
      ? 106
      : +((540 - (sample(base.at).yaw * 180) / Math.PI + offset) % 360).toFixed(3)
  const highRise = direction === 'izquierda' && base.at > 1270 && base.at < 1290
  const civic = direction === 'derecha' && base.at > 2850 && base.at < 2935
  let pitch = cathedral
    ? 27
    : direction === 'derecha' && base.at > 2204 && base.at < 2229
      ? 11
      : civic
        ? 7
        : direction === 'atras'
          ? 8
          : highRise
            ? 29
            : 16
  const override = base.stopIndex === 13 ? { anchor: undefined, eye: 2.36 } : {}
  if (civic) {
    // El obelisco y las ventanas redondas fijan el encuadre de las
    // referencias contiguas a ambos lados de la plataforma.
    const civicFrame = {
      'F8xl5JHs7PtnlmP2-gyFqQ': [2888.97, 2.19, 3.06],
      jF_HvnfgDPmWO40Gz9DU0Q: [2898.69, 2.68, 3.01],
      gmzl9QgrtOgLdS6VKWgkgw: [2909.58, 3.28, 2.69],
    }
    const [m, d, eye] = civicFrame[base.pano] ?? [base.at, 7.65, 2.36]
    const p = sample(m)
    override.anchor = { x: p.x - Math.cos(p.yaw) * d, z: p.z + Math.sin(p.yaw) * d }
    override.eye = eye
  } else if (direction === 'izquierda' && base.at > 2850 && base.at < 2935) {
    const p = sample(base.at + (base.at < 2880 ? 5.83 : base.at < 2900 ? 3.1 : 0))
    const d = base.at < 2890 ? 7.21 : 6.81
    override.anchor = { x: p.x - Math.cos(p.yaw) * d, z: p.z + Math.sin(p.yaw) * d }
    override.eye = base.at < 2890 ? 2.795 : 2.43
  }
  if (market) {
    const p = sample(1693.8)
    override.anchor = { x: p.x - Math.cos(p.yaw) * 1.2, z: p.z + Math.sin(p.yaw) * 1.2 }
    override.eye = 2.65
  }
  // En la avenida las dos pasadas de Street View no siguen el mismo
  // carril. La distancia al frente se fija con las esquinas y los rieles.
  if (direction === 'izquierda' || direction === 'derecha') {
    const left = direction === 'izquierda'
    const north = {
      '3oC6V7dqDkrO4BYg7t54PA': [
        [-3, 0.75],
        [5, 0.8],
      ],
      CDX9xxCrC0NfWsLMMdn6bA: [[31.5, 0.75]],
      'eV2-m2O6Zyi_UbsdLmjDcw': [
        [187.7, -1.4],
        [189.1, -3.45, 2.62, 5],
      ],
      nMwL1OharrczBseAV9oCCA: [
        [221.66, 2.3],
        [226.4, -0.38, 2.68, 10],
      ],
      y50S2_x_d1d0vFyeSUa5Bg: [
        [260.37, 1.24],
        [246.84, -3.5, 2.6, 10],
      ],
      RC4Kyhz97oJdQ7qxrNWRrw: [
        [289.1, 2.3],
        [286.35, -1.57, 2.64, 7],
      ],
      '23aOtY-eBbItP1WrDfynbQ': [
        [345.32, 3.11],
        [346.8, -2.3, 2.65, 10],
      ],
      'ayP5JMLEyN-PLO3x_mcyAg': [
        [407.26, -2.04],
        [401.34, 5.63, 2.7, 10],
      ],
      '4RzVMg9vcvV0KEeBswUU1g': [
        [424.74, -6.44],
        [422.31, -4.19],
      ],
      'FpC9OLs9BiEUO0v-N3Bmgg': [
        [453.26, 2.85],
        [454.2, 3.4],
      ],
      RGmedVinwXL2c4msw4XBAQ: [
        [458.64, -6.1],
        [457.32, -5.76],
      ],
      '8j_HTnnC6DAoF9BTq2yxLQ': [
        [499.17, -6.3, 2.61, 10],
        [484.22, -6.58],
      ],
      F4avrH_pA5o3rU5FgqVVTg: [
        [525.34, -6.1, 2.72, 10],
        [512.32, -4.62],
      ],
      '-yvDzQTZXz_O8UR5LkHo3w': [
        [558.1, -1.5],
        [559.5, -0.5],
      ],
      qclhXkZgoInlSlcblu_91w: [
        [590.4, -0.6],
        [596, -5],
      ],
      'K4E8g5Kiv4_gga7F-AAtig': [
        [614.8, -0.8],
        [630, -5.1],
      ],
      puaVJ7faj_NkwKI2GLCmNA: [
        [651.9, -2.2],
        [665, -5],
      ],
      JuOtfb7LEIPRJHbqXwFfFw: [
        [698, -2],
        [699, -5],
      ],
      '0HouO8c5i8VUsRzjnigtFw': [
        [763, -2.8],
        [757.5, -4],
      ],
      C8LEBYUqhROtVGEUl3OU9A: [
        [802.8, -4],
        [802, -5.5],
      ],
      If6EFRd5iEusZzajVbL8xQ: [
        [821.6, 3.6],
        [824, 0.6],
      ],
      '5R4DjfhEJ2k9ZY8jV8j5Zg': [
        [851, -0.6],
        [844, -6],
      ],
      'I6Z7QPe1ZprkE-oN5Bmg1Q': [
        [853.7, 3.7],
        [849, 0.6],
      ],
      rROAMymf3QUmYwQknNzWYQ: [
        [900.6, -1.7],
        [900.6, 1.5],
      ],
      NZU0GqBAZPgoEEDjkIf6Ng: [
        [920.7, 3.1],
        [930.5, -0.2],
      ],
      RuXqXK8zFwJXtckVGlGNgA: [
        [973.6, 4.6],
        [977, -2],
      ],
      DZTVz8Mq9A2BHr_9hXbvyQ: [
        [1010, 4.4],
        [1012, -1],
      ],
      'XlWw1dnSwxSGj-yxxDj-Gg': [
        [1047, 3.5, 3.08],
        [1046, 0.3],
      ],
    }
    const framing =
      north[base.pano]?.[left ? 0 : 1] || (left && base.at < 170 ? [base.at, 0.75] : null)
    if (framing) {
      const [m, offset, eye = 2.74, tilt] = framing,
        p = sample(m)
      override.anchor = { x: p.x + Math.cos(p.yaw) * offset, z: p.z - Math.sin(p.yaw) * offset }
      override.eye = eye
      if (tilt !== undefined) pitch = tilt
    }
  }
  // Move off the signal mast on 6 de Agosto, towards the nearest crossing.
  if (direction === 'izquierda' && Math.abs(base.at - 1188) < 1) {
    override.anchor = sample(base.at + 3.1)
  }
  if (highRise) {
    const p = sample(base.at)
    override.anchor = { x: p.x - Math.cos(p.yaw) * 5, z: p.z + Math.sin(p.yaw) * 5 }
    override.eye = 2.74
  }
  // A lateral view from the near kerb can be entirely obscured by a
  // parked van or a pole. Step across the narrow streets for these views.
  if (base.at > 1688 && base.at < 2840 && direction !== 'atras' && !base.anchor) {
    // El Planetario y el paño azul de la esquina están desplazados
    // respecto de las fotografías por el cambio de límites entre predios.
    const registered = {
      ltdBCEhQRvYilP1fJTSDvQ: { izquierda: 1690.6, derecha: 1690.6 },
      'fJtE7-E7HUPZDbk2c10tXg': { izquierda: 1702, derecha: 1708.5 },
      EQmNbCxtACq73xLWDUEJlA: { izquierda: 1725, derecha: 1719.4 },
      KIgIvFwmQ_55T7d1hgolfw: { izquierda: 1740.6, derecha: 1737.3 },
      YXx1zASuPAy1Gc6eW5Ut3Q: { izquierda: 1749.6, derecha: 1752.3 },
      UG_YJxXUR7djy0KZlIIaDQ: { izquierda: 1759.4, derecha: 1759.2 },
      'NUJ5RVC4LaX0k-MIG2hxqA': { izquierda: 1765.7, derecha: 1766.1 },
      tnoaTerzux9LKkQr2tjV4g: { izquierda: 1772.8, derecha: 1780.7 },
      '3Av8a_9N3-IoLA8YT3HvNg': { izquierda: 1786.3, derecha: 1792 },
      'MpeS5-_h6V5btDdO6gNDRQ': { izquierda: 1792.6, derecha: 1801 },
      FPXnkl40y1GXs1BWx6xe_w: { izquierda: 1810.6, derecha: 1809.1 },
      'IooMJV7sZxj6EKiHTuz-Nw': { izquierda: 1817.8, derecha: 1817.8 },
      yh1D23urYbmzKIDtNbeEbw: { izquierda: 1830.4, derecha: 1833.1 },
      ZDeQrg8cZcofFKh6ggdItw: { izquierda: 1839.2, derecha: 1845.4 },
      'VBfN6-Z9oPaE2SEGGzVLHw': { derecha: 1990 },
      NAqyX0InZ4KBaYv3XJeX8A: { izquierda: 2004.72, derecha: 2004.72 },
      'yCV10C-FDda1O8tdX1k_hw': { derecha: 1908.1, izquierda: 1906.03 },
      r_x2l_ijwsPoBbM47433hg: { derecha: 1916.91, izquierda: 1917.4 },
      '5A-n5o11vCtQOpLOWErwhQ': { derecha: 2417.4 },
      '-u4_eC7QfTuzVJoo3ZQJvw': { derecha: 2452.6 },
      F10vqRZKRk_L8uqbrJXO1A: { derecha: 2421.39 },
      wSHB1YLHB6T9fdRoIVrwmg: { izquierda: 2487.7, derecha: 2488 },
      'BKNn7duzKV-6FozZbJwe1g': { izquierda: 2497.6, derecha: 2498.78 },
      fBfASZ89DS0XrXZABqM3cg: { derecha: 2514.5 },
      kxBBsIfKiXGhR9f3xSGPtA: { izquierda: 2595.6, derecha: 2594.13 },
      Ex2bpL7Q4AKSajx_8JzFVw: { izquierda: 2605.6, derecha: 2604 },
      imofAOBH07VoZBKjozkjBw: { derecha: 2818.9 },
      vcYoPEb_i64NhrJeY87vbg: { izquierda: 2695.5 },
      '2sdeqVzcgmfnUVj1meVZ2A': { derecha: 2717.7 },
      '4MHS8qZxk58SDWpT_IIzHQ': { derecha: 2730.27 },
      _Em2uIgmy_tKRyXPLhTjvw: { derecha: 2754.9, izquierda: 2758.9 },
      '--1ySUhPnnGKNpvcMB8CUw': { izquierda: 2770.95 },
      '1K1_llffxbyl_pI3luSS1A': { izquierda: 2020.9, derecha: 2031.1 },
      M2w4HdVehVnKRrkwwMiajw: { derecha: 2036.7 },
      Dz2Jw5FEhjdn__nYnHxe2g: { izquierda: 2038, derecha: 2044.8 },
      J83wXiigwl90eD1zl7HoPw: { izquierda: 2048.9 },
      nlMoQA5R6fJoO48DIgurYQ: { derecha: 2075.2 },
      KVQDfcGnZ_6Wg1WDHXyrIQ: { derecha: 2117.25 },
      YWNy5oTJdAuwW0HenAzpEg: { derecha: 2124.2 },
      s3DbTMUeZIfbevNWSap7FQ: { derecha: 2141.35 },
      G9dqLcnscGdQ3LhADDwbxQ: { derecha: 2161.36 },
      O6O4LGOvDRV_Okne1vGaNQ: { derecha: 2169.7 },
    }
    const p = sample(registered[base.pano]?.[direction] ?? base.at)
    const corner = direction === 'derecha' && base.pano === 'r_x2l_ijwsPoBbM47433hg'
    const side =
      direction === 'izquierda' && base.at > 1741 && base.at < 1770
        ? -2.73
        : corner
          ? -0.57
          : direction === 'izquierda'
            ? -1.28
            : base.pano === 'VBfN6-Z9oPaE2SEGGzVLHw'
              ? 2.3
              : 1.28
    override.anchor = { x: p.x + Math.cos(p.yaw) * side, z: p.z - Math.sin(p.yaw) * side }
    override.eye = corner ? 2.61 : 2.74
  }
  if (direction === 'derecha' && base.at > 2204 && base.at < 2229) {
    const p = sample(base.at + (base.at < 2210 ? 3.43 : base.at < 2222 ? 2.869 : 2.28))
    override.anchor = { x: p.x - Math.cos(p.yaw) * 0.705, z: p.z + Math.sin(p.yaw) * 0.705 }
    override.eye = 2.963
  }
  // Diferencia de registro en las dos pasadas de Petot. Se usan los
  // linderos de la obra y de la tienda como hitos en cada acera.
  if (
    (direction === 'derecha' || direction === 'izquierda') &&
    (Math.abs(base.at - 2708.74) < 1 || Math.abs(base.at - 2741.39) < 1)
  ) {
    const right = direction === 'derecha',
      south = base.at < 2720
    const p = sample(south ? (right ? 2706.24 : 2704.15) : right ? 2737.08 : 2745.68)
    const shift = right ? 1.548 : -1.54
    override.anchor = { x: p.x + Math.cos(p.yaw) * shift, z: p.z - Math.sin(p.yaw) * shift }
    override.eye = 3.028
  }
  if (direction === 'derecha' && base.at > 2314 && base.at < 2389) {
    const p = sample(base.at - (base.at < 2322 ? 5.1 : base.at > 2382 ? 2.67 : 0.64))
    const shift = base.at < 2322 ? 0.918 : base.at < 2357 ? 2.811 : base.at < 2370 ? -0.06 : -1.55
    override.anchor = { x: p.x + Math.cos(p.yaw) * shift, z: p.z - Math.sin(p.yaw) * shift }
    override.eye = 3.38
  }
  if (direction === 'atras' && base.pano === 'kxBBsIfKiXGhR9f3xSGPtA') {
    override.anchor = streetPoint(2591.8, 1.35)
    override.eye = 2.95
  }
  if (direction === 'derecha' && base.at >= 2442 && base.at < 2476) {
    const m =
      i === 113 ? 2440.93 : i === 114 ? 2449.5 : i === 115 ? 2463.87 : i === 116 ? 2476.39 : base.at
    override.anchor = streetPoint(m, -2.21)
    override.eye = 2.73
    pitch = 11
  }
  if (direction === 'derecha' && base.pano === 'EA_AauGg4j0IELfXstZKLQ') {
    override.anchor = streetPoint(2405.1, -1.86)
    override.eye = 3.22
    pitch = 23
  }
  const surveyed = centroFrames[base.pano]
  const frontage = direction === 'izquierda' || direction === 'derecha'
  if (surveyed && frontage) {
    const left = direction === 'izquierda'
    const [m, d] = surveyed[left ? 0 : 1]
    const junction = [1908, 2011, 2108].some((at) => Math.abs(m - at) < 6)
    override.anchor = streetPoint(m, d + (junction ? 0 : left ? -1.12 : 0.67))
    override.eye = junction ? 2.85 : 2.62
    if (!junction) pitch = 12
    if (!left && [77, 78, 81].includes(i)) pitch = 16
  }
  if (direction === 'derecha' && base.pano === 'UG_YJxXUR7djy0KZlIIaDQ') {
    override.anchor = streetPoint(1761.33, -0.78)
    override.eye = 2.65
    pitch = 13
  }
  if (direction === 'derecha' && base.pano === 'yh1D23urYbmzKIDtNbeEbw') {
    override.anchor = streetPoint(1834.26, -0.64)
    override.eye = 2.51
    pitch = 12
  }
  if (cathedral) {
    override.anchor = sample(2199.85)
    override.eye = 2.79
    override.name = 'Catedral de Oruro'
  }
  return {
    ...base,
    ...override,
    direction,
    index: i,
    heading,
    pitch,
    fov: cathedral
      ? 78
      : market
        ? 65
        : direction === 'atras'
          ? 70
          : highRise
            ? 83
            : surveyed && frontage
              ? 73
              : 75,
    elevationCorrection: direction === 'derecha' && base.at > 2314 && base.at < 2389 ? 2.68 : 0,
    embedUrl: base.embedUrl.replace(/!3f[^!]+!4f[^!]+/, '!3f' + heading + '!4f' + pitch),
    url:
      'https://www.google.com/maps/@?api=1&map_action=pano&pano=' +
      base.pano +
      '&heading=' +
      heading +
      '&pitch=' +
      pitch,
  }
}
export function linkedView(hash) {
  if (hash === '#adolfo-mier') return mierView
  const street = streetLink(hash)
  if (street) return street
  const m = /^#vista-(\d+)(?:-(izquierda|derecha|atras|catedral))?$/.exec(hash)
  return m && orientView(Number(m[1]) - 1, m[2])
}
export function viewHash(view) {
  const side = view.direction ? '-' + view.direction : ''
  if (view.id) return '#calle-' + encodeURIComponent(view.id) + side
  if (!side && view.pano === mier.pano) return '#adolfo-mier'
  return '#vista-' + (1 + (view.index ?? views.indexOf(view))) + side
}

// GPS and building outlines drift relative to each other by several metres.
// Use the local road frame on blocks where the photos project into a shopfront,
// angled parking or stands. Preserve the original coordinates in Google's URL.
function lane(view, point) {
  if (view.anchor) return view.anchor
  const m = view.at
  let longitudinal = m,
    offset
  if (view.stopIndex === 0) {
    longitudinal = -3.6
    offset = -0.74
  } else if (view.stopIndex === 5) {
    longitudinal = 1473.5
    offset = -6.5
  } else if (view.stopIndex === 6) {
    longitudinal = view.direction ? 1681.5 : 1686.72
    offset = view.direction ? 0.3 : -0.69
  } else if (view.stopIndex === 8) {
    longitudinal = 2197
    offset = -2.6
  } else if (view.stopIndex === 9) {
    longitudinal = 2392
    offset = 0.68
  } else if (view.stopIndex === 12 && !view.direction) return { x: -1375.2, z: 924.42 }
  else if (view.stopIndex === 12) {
    longitudinal = 2973
    offset = 1.35
  } else if (view.stopIndex === 13) return point
  else if (m > 1370 && m < 1380 && !view.direction) offset = 0.6
  else if (m > 1955 && m < 2100) offset = 1.05
  else if (m > 2202 && m < 2390) offset = 0.38
  else if (m > 2850 && m < 2944) offset = -2.9
  else if (m > 2980 && m < 3030) offset = 1.22
  if (offset === undefined) return point
  const p = sample(longitudinal)
  return { x: p.x + Math.cos(p.yaw) * offset, z: p.z - Math.sin(p.yaw) * offset }
}

function framing(view) {
  const match = !view.id && !view.direction && petotFrames[view.pano]
  const source = project([view.lat, view.lng])
  if (match) return { source, point: streetPoint(match[0], match[1]), correction: match[4] || 0 }
  const correction = !view.id && view.direction ? 0 : view.headingCorrection || 0
  return { source, point: lane(view, source), correction }
}

// Varias calles paralelas pueden compartir el mismo metro de la Entrada.
// Fuera de la ruta, medir hasta cada cámara en el plano de la ciudad.
const positions = [...streetViews, ...views].map((view) => ({ view, ...framing(view).point }))
export function nearbyView({ aligned, x, z, dist, meter }) {
  if (aligned) return aligned
  if (dist <= 12 || x == null || z == null) return views[closestView(meter)]
  let best = Infinity
  let closest
  for (const p of positions) {
    const d = (p.x - x) ** 2 + (p.z - z) ** 2
    if (d < best) {
      best = d
      closest = p.view
    }
  }
  return closest
}

export function registerView(view, blocked) {
  const { source, point, correction } = framing(view)
  const yaw = Math.PI - ((view.heading + correction) * Math.PI) / 180
  const pitch = (((view.pitch || 0) + (view.elevationCorrection || 0)) * Math.PI) / 180
  const fits = (x, z) => {
    if (blocked(x, z) || blocked(x + Math.sin(yaw) * 0.42, z + Math.cos(yaw) * 0.42)) return false
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2])
      if (blocked(x + Math.cos(a) * 0.65, z + Math.sin(a) * 0.65)) return false
    return true
  }
  // En una transversal, la ruta puede quedar a varias manzanas. Si por
  // ejemplo cambió el estacionamiento, buscar sólo en el entorno del ancla.
  if (view.id) {
    for (let r = 0; r <= 4; r += 0.25) {
      for (let j = 0; j < (r ? 16 : 1); j++) {
        const x = point.x + r * Math.cos((j * Math.PI) / 8)
        const z = point.z + r * Math.sin((j * Math.PI) / 8)
        if (fits(x, z))
          return { x, z, yaw, pitch, correction: Math.hypot(x - source.x, z - source.z) }
      }
    }
    return null
  }
  const fallback = sample(nearest(point.x, point.z).meter)
  for (let i = 0; i <= 40; i++) {
    const x = point.x + ((fallback.x - point.x) * i) / 40
    const z = point.z + ((fallback.z - point.z) * i) / 40
    if (fits(x, z)) return { x, z, yaw, pitch, correction: Math.hypot(x - source.x, z - source.z) }
  }
  return {
    ...fallback,
    yaw,
    pitch,
    correction: Math.hypot(fallback.x - source.x, fallback.z - source.z),
  }
}
export function closestView(meter) {
  const next = views.findIndex((v) => v.at > meter)
  if (next < 0) return views.length - 1
  if (next === 0) return 0
  return meter - views[next - 1].at < views[next].at - meter ? next - 1 : next
}
