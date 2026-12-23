import { seguirTrazado, subirALaAcera } from './seguirMuro'
import { senalesRuta } from './senalesRuta'
import { pasajes } from './pasajesCentro'
import { marketAisle } from './marketAisle'
import { montesFixtures } from './montes'
import { salidaPostes } from './salidaPostes'
import * as T from 'three'
import { nodes, sample, profileAt } from './path'
import { createRetryTracker } from './chunkLoader'
import { distribuidorVillarroel } from './distribuidorVillarroel'
import { leonBridge } from './leonPuente'
import { semaforosSeisAgosto } from './mobiliarioSeisAgosto'

let railwayFn = null
let railwayPending = null
const railwayRetries = createRetryTracker()
function loadRailway() {
  if (railwayFn) return Promise.resolve(railwayFn)
  if (railwayPending) return railwayPending
  if (railwayRetries.blocked('railway')) return Promise.resolve(null)
  railwayPending = import('./railway')
    .then((m) => {
      railwayRetries.clear('railway')
      railwayFn = m.railway
      return railwayFn
    })
    .catch(() => {
      railwayRetries.markFailed('railway')
      return null
    })
    .finally(() => {
      railwayPending = null
    })
  return railwayPending
}

// Positions follow the rail and elevated ways in OpenStreetMap. The cross
// sections and pier details are reconstructions, not surveyed clearances.
export const track = [
  [12.61, -72.72],
  [-51.78, 168.63],
  [-56.05, 186.52],
  [-78.51, 269.64],
  [-81.27, 280.61],
  [-111.71, 400.29],
  [-149.17, 537.48],
  [-179.75, 648.01],
  [-199.32, 727.12],
  [-222.76, 809.96],
  [-239.34, 868.05],
  [-269.24, 990.01],
  [-286.67, 1063.39],
  [-318.46, 1180.42],
  [-343.13, 1272.77],
  [-385.95, 1439.29],
  [-392.76, 1445.02],
  [-398.19, 1454.7],
  [-406.18, 1473.67],
]
const concrete = 0xada99f,
  edge = 0xe2d7c4,
  dark = 0x383d40,
  blue = 0x175172,
  yellow = 0xe8b443
const sides = [-1, 1]
const noopMasonry = { box() {}, orb() {}, round() {}, beam() {} }
const noopBlock = () => {}

export function createCrossings(scene, masonry, festival) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const features = [],
    obstacles = []
  let railBed = null,
    disposed = false
  function place({ x, z, yaw }, build, range = 242, ordinary = false, onBuild = null) {
    const block = (a, d, r) =>
      obstacles.push({
        x: x + a * Math.cos(yaw) + d * Math.sin(yaw),
        z: z - a * Math.sin(yaw) + d * Math.cos(yaw),
        r,
      })
    build(noopMasonry, block)
    const holder = new T.Group()
    holder.position.set(x, 0, z)
    holder.rotation.y = yaw
    holder.castShadow = !ordinary
    holder.visible = false
    scene.add(holder)
    features.push({ mesh: holder, range, ordinary, build, built: false, onBuild })
    return holder
  }
  // The railway sits in the road surface. Its cover disappears in the everyday street view.
  marketAisle(place)
  pasajes(place)
  salidaPostes(place)
  // Rounded metal carriage roofs, visible above the low yard wall.
  for (const m of [87.5, 107.6, 127.7, 147.8]) {
    place(
      sample(m),
      ({ box, beam }) => {
        const a = -13.47
        box(0x4f7379, a, 1.91, 0, 2.87, 3.11, 19.37)
        for (let i = -4; i <= 4; i++) {
          box(
            i < 0 ? 0x9f9e97 : 0xd9d6cc,
            a + i * 0.322,
            3.842 - 0.027 * i * i,
            0,
            0.331,
            0.251,
            19.39,
          )
        }
        for (let k = -3; k <= 3; k++) {
          box(0x98958e, a, 4.007, k * 2.61, 0.83, 0.186, 0.638)
          box(0xede5d9, a, 4.113, k * 2.61, 0.897, 0.076, 0.715)
        }
        for (const b of [-1, 1]) {
          box(0xd2c9ab, a + b * 1.442, 3.193, 0, 0.08, 0.17, 19.37)
          for (let t = -8; t <= 8; t++)
            box(0x263740, a + b * 1.445, 2.523, t * 1.086, 0.07, 0.893, 0.897)
          for (const t of [-7.9, -6.3, 6.3, 7.9])
            beam(0x3a3735, [a + b * 0.878, 0.422, t], [a + b * 1.31, 0.422, t], 0.401, 14)
        }
      },
      200,
    )
  }
  for (let i = 1; i < track.length; i++) {
    const [x, z] = track[i - 1],
      [u, v] = track[i]
    const d = Math.hypot(x - u, z - v)
    place(
      { x: (x + u) / 2, z: (z + v) / 2, yaw: Math.atan2(u - x, v - z) },
      ({ box }) => {
        // Short drainage span with open timber ties approaching Villarroel.
        if (i === 2) {
          const at = 2.44 - d * 0.5
          box(0x302a26, 0, 0.017, at, 2.57, 0.004, 2.67)
          for (let j = -2; j <= 2; j++) {
            const t = at + j * 0.537
            box(j % 2 ? 0x8c8074 : 0x928676, 0, 0.023, t, 1.88, 0.011, 0.337)
            for (let k = 0; k < 4; k++)
              box(0x746657, 0, 0.029, t + 0.073 * k - 0.117, 1.8, 0.001, 0.011)
            for (const s of sides) {
              box(0x554336, s * 0.52, 0.032, t, 0.194, 0.009, 0.163)
              box(0x827362, s * 0.598, 0.044, t, 0.036, 0.024, 0.044)
            }
          }
          for (const s of sides) {
            box(0x93806d, 1.36 * s, 0.038, at, 0.273, 0.061, 2.93)
            box(0xb7a690, 1.365 * s, 0.072, at, 0.246, 0.024, 2.89)
            for (let j = 0; j < 3; j++)
              box(0x9a8c7c, 1.364 * s, 0.085, at + j * 0.72 - 0.72, 0.24, 0.003, 0.026)
          }
        }
        // Durmientes semienterrados a paso real (~0,62 m) en Héroes del Chaco
        // hasta antes del cruce de Villarroel (z ≈ 153), igualando el tramo norte.
        if (i === 1) {
          const paso = 0.62
          const limite = d * 0.935
          for (let dist = 0.31, k = 0; dist < limite; dist += paso, k++) {
            const t = dist - d * 0.5
            const col = [0x6b5848, 0x786553, 0x604f40, 0x715e4d][k % 4]
            box(col, 0, 0.016, t, 1.76, 0.018, 0.175)
            for (const s of sides) box(0x4b3c31, s * 0.52, 0.026, t, 0.15, 0.007, 0.135)
          }
        }
        for (let j = 4; j < d; j += 13.36) {
          if (i === 2 && j < 6) continue
          for (const s of sides) {
            const t = j - d / 2
            box(0x4f3d31, s * 0.568, 0.017, t, 0.058, 0.021, 0.484)
            box(0x54463b, s * 0.52, 0.039, t, 0.059, 0.005, 0.013)
            for (const k of sides)
              box(0x786856, s * 0.572, 0.031, t + k * 0.147, 0.032, 0.011, 0.033)
          }
        }
      },
      274,
      true,
      (holder) => {
        if (railwayFn) {
          railBed ??= railwayFn(track)
          holder.add(railBed(i, d))
        } else {
          loadRailway().then((fn) => {
            if (disposed || !fn) return
            railBed ??= fn(track)
            holder.add(railBed(i, d))
          })
        }
      },
    )
  }
  // Continuación norte de la vía sobre la franja de tierra de Av. Héroes del Chaco
  // (reutiliza el mismo material y textura de railway.js, sin texturas nuevas).
  const trackNorte = [
    [81.8, -317.2],
    [65.5, -254.0],
    [48.9, -187.0],
    [45.8, -175.0],
    [34.2, -123.3],
    [20.1, -86.3],
    [12.61, -72.72],
  ]
  for (let i = 1; i < trackNorte.length; i++) {
    const [x, z] = trackNorte[i - 1],
      [u, v] = trackNorte[i]
    const d = Math.hypot(x - u, z - v)
    const cruce = i === 3
    const rampa = i === trackNorte.length - 1
    const y0 = cruce ? 0 : 0.055
    const y1 = cruce || rampa ? 0 : 0.055
    const opts = { tile: cruce ? 3 : 0, y0, y1 }
    place(
      { x: (x + u) / 2, z: (z + v) / 2, yaw: Math.atan2(u - x, v - z) },
      ({ box }) => {
        if (cruce) return
        // Durmientes de madera gastada a paso real de trocha métrica (~0,62 m),
        // hundidos en el balasto y por debajo de la cabeza del riel.
        const paso = 0.62
        const n = Math.floor(d / paso)
        for (let k = 0; k < n; k++) {
          const f = (k + 0.5) / n
          const t = (f - 0.5) * d
          const yDur = y0 + (y1 - y0) * f + 0.015
          const col = [0x6b5848, 0x786553, 0x604f40, 0x715e4d][k % 4]
          box(col, 0, yDur, t, 1.78, 0.018, 0.175)
          for (const s of sides) box(0x4b3c31, s * 0.52, yDur + 0.011, t, 0.16, 0.008, 0.14)
        }
      },
      274,
      true,
      (holder) => {
        if (railwayFn) {
          railBed ??= railwayFn(track)
          holder.add(railBed.segment(trackNorte, i, d, opts))
        } else {
          loadRailway().then((fn) => {
            if (disposed || !fn) return
            railBed ??= fn(track)
            holder.add(railBed.segment(trackNorte, i, d, opts))
          })
        }
      },
    )
  }
  function viaduct(x, z, yaw, width, reach, dual) {
    const deck = place({ x, z, yaw }, ({ box, round, beam }, block) => {
      const h = 7.15,
        n = dual ? 2 : 1
      for (let lane = 0; lane < n; lane++) {
        const c = dual ? (lane - 0.5) * 8.32 : 0,
          half = width * 0.5
        box(concrete, 0, h - 0.24, c, reach * 2, 0.48, width)
        box(0x666569, 0, h + 0.01, c, reach * 2, 0.04, width - 0.38)
        for (let i = -reach + 2; i < reach - 1; i += 5)
          box(edge, i, h + 0.045, c, 2.74, 0.012, 0.12)
        for (let j = -2; j <= 2; j++)
          box(0x978f83, 0, h - 0.83, c + 0.37 * half * j, reach * 2, 0.89, 0.41)
        for (const s of sides) {
          const u = c + s * (half - 0.19)
          box(edge, 0, h - 0.1, u, reach * 2, 0.39, 0.41)
          box(0x767871, 0, h + 0.36, u, reach * 2, 0.73, 0.26)
          for (let a = -reach + 0.875, i = 0; a < reach; i++, a += 1.75)
            box(i % 2 ? dark : yellow, a, h + 0.33, u, 1.748, 0.64, 0.3)
          for (let a = -reach + 1; a < reach; a += 2.3) round(dark, a, h + 0.94, u, 0.048, 0.59)
          beam(dark, [-reach, h + 1.16, u], [reach, h + 1.16, u], 0.071)
          if (dual && (lane ? s === -1 : s === 1)) continue
          for (let a = -reach + 5; a < reach; a += 23) {
            round(0x747776, a, h + 3.85, u, 0.09, 7.7, 0.048)
            beam(dark, [a, h + 7.7, u], [a, h + 8.08, u - 1.69 * s], 0.049)
            box(0xa6aba7, a, h + 8.08, u - 1.78 * s, 0.36, 0.16, 0.89)
            box(0xffefcd, a, h + 8, u - 1.78 * s, 0.31, 0.045, 0.78)
          }
        }
        for (const s of sides)
          for (let a = 14.4; a <= reach; a += 21.3) {
            const px = a * s
            round(0x939187, px, 2.65, c, 1, 5.3, 1.1, 16)
            round(concrete, px, 4.94, c, 1.05, 1.28, 2.2, 12)
            box(concrete, px, 5.49, c, 2.14, 0.73, width - 0.8)
            for (let j = 0; j < 4; j++)
              round(j % 2 ? yellow : dark, px, 0.26 + j * 0.29, c, 1.06, 0.29, 1.06, 16)
            block(px, c, 1.07)
          }
        // Retaining walls and approach ramps outside the central spans.
        for (const s of sides) {
          const run = 64,
            angle = Math.atan(h / run)
          box(
            concrete,
            s * (reach + run / 2),
            h / 2 - 0.45,
            c,
            Math.hypot(h, run),
            0.9,
            width,
            0,
            0,
            -s * angle,
          )
          for (let a = 0; a < run; a += 2) {
            const height = h * (1 - (a + 1) / run)
            box(0xaaa398, s * (reach + a + 1), height / 2, c, 2.01, height, width - 0.4)
          }
        }
      }
    })
    deck.userData.viaduct = true
  }
  distribuidorVillarroel(place)
  viaduct(-285.7, 1058.1, -0.235, 9.9, 58, false)
  const market = sample(nodes[5].meter - 0.1)
  market.x += Math.sin(market.yaw) * 24
  market.z += Math.cos(market.yaw) * 24
  function footbridge(p, spiral) {
    const span = spiral ? 10.4 : 8.93,
      h = 6.13,
      metal = spiral ? 0x426b66 : blue
    const bridge = place(p, ({ box, beam, round }, block) => {
      box(spiral ? concrete : metal, 0, h - 0.19, 0, 2 * span + 2, 0.36, 2.18)
      for (const s of sides) {
        const u = s * span
        for (const k of sides) {
          if (s === 1) {
            box(metal, 0, h - 0.38, k, 2 * span + 2, 0.29, 0.18)
            box(metal, 0, h + 1.13, k, 2 * span, 0.077, 0.077)
            box(metal, 0, h + 0.48, k, 2 * span, 0.044, 0.058)
            for (let a = -span; a <= span + 0.1; a += 0.38)
              box(metal, a, h + 0.56, k, 0.037, 1.13, 0.037)
          }
          if (!spiral) {
            box(blue, u, 3.04, k * 0.84, 0.36, 6.08, 0.36)
            box(0xffd645, u, 0.48, k * 0.84, 0.42, 0.77, 0.43)
            block(u, k * 0.84, 0.24)
          }
        }
        if (spiral) {
          round(concrete, u, 3.49, 0, 0.52, 6.98, 0.47, 20)
          block(u, 0, 1.98)
          const step = (2 * Math.PI * 1.47) / 36
          for (let i = 0; i < 36; i++) {
            const a = (36 - i) * step + (s > 0 ? Math.PI : 0)
            const y = (h * (i + 1)) / 36
            box(
              i % 2 ? concrete : 0xa59f95,
              u + Math.cos(a) * 1.12,
              y - 0.1,
              Math.sin(a) * 1.12,
              1.78,
              0.2,
              0.52,
              0,
              -a,
            )
            const pt = (r, y, t) => [u + Math.cos(t) * r, y, Math.sin(t) * r]
            beam(metal, pt(1.94, y, a), pt(1.94, y + 1.09, a), 0.034)
            beam(metal, pt(1.94, y + 1.09, a), pt(1.94, y + h / 36 + 1.09, a - step), 0.052)
            beam(metal, pt(1.94, y + 0.54, a), pt(1.94, y + h / 36 + 0.54, a - step), 0.028)
          }
        } else {
          // A return landing joins the crosswise flight and the stairs along the avenue.
          box(blue, u, h * 0.5 - 0.12, 2.02, 1.96, 0.23, 2.16)
          box(blue, s * 4.2, h - 0.12, 2.02, 1.88, 0.24, 2.16)
          for (const k of sides) {
            const X = u + 0.84 * k,
              Z = 2 + 0.84 * k
            beam(blue, [X, 0.06, 7.5], [X, h * 0.5 - 0.22, 3.02], 0.144)
            beam(blue, [X, 1.12, 7.5], [X, h * 0.5 + 1.11, 3.02], 0.049)
            beam(blue, [u, h * 0.5 - 0.16, Z], [s * 4.35, h - 0.16, Z], 0.166)
            beam(blue, [u, h * 0.5 + 1.04, Z], [s * 4.35, h + 1.04, Z], 0.044)
            beam(blue, [u, h * 0.5 + 0.58, Z], [s * 4.35, h + 0.58, Z], 0.043)
          }
          for (let i = 0; i < 18; i++) {
            const x = s * (4.35 + (i + 0.5) * 0.255),
              z = 3.02 + (i + 0.5) * 0.255,
              y = h * (1 - i / 36)
            box(blue, u, y - h / 2 - 0.08, z, 1.79, 0.16, 0.265)
            box(0x849196, u, y - h / 2, z, 1.72, 0.029, 0.256)
            box(blue, x, y - 0.08, 2, 0.265, 0.16, 1.79)
            for (const k of sides) {
              box(metal, u + 0.84 * k, y - h / 2 + 0.52, z, 0.04, 1.16, 0.041)
              box(metal, x, y + 0.52, 2 + 0.84 * k, 0.04, 1.16, 0.041)
            }
            if (i % 3 === 0) block(u, z, 0.87)
          }
        }
      }
      if (!spiral) {
        box(0x94a4a6, 0, h + 1.05, -1.14, 20.24, 3.99, 0.17)
        box(0xf0eee5, 0, h + 1.05, -1.234, 19.9, 3.78, 0.06)
        box(0xa42548, 0, h + 0.99, -1.27, 15, 1.54, 0.041)
      }
    }, 242, false, !spiral ? (bridge) => {
      const canvas = document.createElement('canvas')
      canvas.width = 1536
      canvas.height = 160
      const c = canvas.getContext('2d')
      c.fillStyle = '#ac2446'
      c.fillRect(0, 0, 1536, 160)
      c.fillStyle = 'white'
      c.textAlign = 'center'
      c.font = 'bold 105px Arial'
      c.fillText('¿tenemos algo en común?', 768, 115, 1460)
      const t = new T.CanvasTexture(canvas)
      t.colorSpace = T.SRGBColorSpace
      const sign = new T.Mesh(new T.PlaneGeometry(15, 1.54), new T.MeshLambertMaterial({ map: t }))
      sign.rotation.y = Math.PI
      sign.position.set(0, h + 0.99, -1.301)
      bridge.add(sign)
    } : null)
  }
  leonBridge(place)
  footbridge(market, false)
  // Frente a las casetas de Pagador los focos miran hacia el oeste.
  place(
    sample(1683.71),
    ({ box, beam, round }, block) => {
      const iron = 0x485a50
      round(iron, 4.5, 2.79, 0, 0.066, 5.58, 0.062)
      block(4.5, 0, 0.11)
      beam(iron, [4.5, 5.42, 0], [4.25, 5.818, 0], 0.072)
      beam(iron, [4.25, 5.818, 0], [0.843, 5.818, 0], 0.069)
      for (const [x, y] of [
        [4.5, 3.42],
        [1.059, 5.478],
      ]) {
        box(0x313638, x, y, 0.15, 0.48, 1.29, 0.25)
        for (let i = -1; i <= 1; i++) {
          const h = y + i * 0.41
          box(0x17191a, x, h + 0.18, 0.39, 0.47, 0.043, 0.26)
          beam(0x212328, [x, h, 0.266], [x, h, 0.327], 0.169, 16)
          beam(
            i === 1 ? 0xe94039 : i === 0 ? 0x5d5031 : 0x284137,
            [x, h, 0.326],
            [x, h, 0.342],
            0.142,
            16,
          )
        }
      }
      box(0x393833, 1.713, 5.608, 0.13, 0.86, 0.71, 0.21)
      for (const x of [1.513, 1.913]) {
        for (const dy of [-0.254, 0, 0.254]) box(0xc49c72, x, 5.608 + dy, 0.244, 0.25, 0.031, 0.02)
        for (const dx of [-0.135, 0.135]) box(0xc49c72, x + dx, 5.608, 0.244, 0.034, 0.5, 0.02)
      }
    },
    133,
    true,
  )
  // Antiguo poste rojo de alumbrado, cajas de empalme y sumideros
  // de Bolivar junto a Petot. La avenida continua pasada la esquina.
  place(
    sample(2680.39),
    ({ box, round, beam }, block) => {
      const red = 0x99504a,
        metal = 0x979797,
        dark = 0x373537
      const wire = (a, b, sag, r = 0.011) => {
        let prev = a
        for (let j = 1; j <= 14; j++) {
          const t = j / 14
          const to = a.map((v, i) => v * (1 - t) + b[i] * t - (i === 1 ? 4 * sag * t * (1 - t) : 0))
          beam(dark, prev, to, r, 4)
          prev = to
        }
      }
      for (const [x, z, h, s] of [
        [-2.866, 5.697, 7.973, 1],
        [3.3, -4.973, 7.924, -1],
        [-2.77, 31.94, 7.769, 1],
        [-2.6, 58.1, 7.818, 1],
      ]) {
        round(red, x, h / 2, z, 0.064, h, 0.041, 12)
        round(red, x, 0.347, z, 0.088, 0.691, 0.065, 12)
        for (let n = 0; n < 3; n++) round(metal, x, 1.07 + n * 0.246, z, 0.067, 0.097, 0.067, 9)
        beam(red, [x, h - 0.037, z], [x + s * 1.139, h + 0.062, z], 0.046, 9)
        box(metal, x + s * 1.312, h + 0.083, z, 0.539, 0.124, 0.238)
        box(0xeee3c6, x + s * 1.336, h + 0.022, z, 0.462, 0.043, 0.195)
        block(x, z, 0.084)
      }
      for (let j = 0; j < 3; j++) {
        wire(
          [3.3, 7.713 + j * 0.073, -4.973],
          [3.81, 6.692 + j * 0.112, 12.51],
          0.312 + j * 0.051,
        )
        wire([3.81, 6.692 + j * 0.112, 12.51], [4.458, 7.571 + j * 0.136, 33.43], 0.627 + j * 0.144)
        wire([4.458, 7.571 + j * 0.136, 33.43], [5.396, 7.35 + j * 0.2, 55.57], 0.417 + j * 0.165)
      }
      wire([-6.24, 6.043, -6.11], [-2.866, 7.788, 5.697], 0.337, 0.019)
      wire([-2.866, 7.788, 5.697], [-2.77, 7.599, 31.94], 0.447)
      wire([-2.77, 7.599, 31.94], [-2.6, 7.678, 58.1], 0.669)
      wire([-15, 8.422, 5.22], [4.93, 6.39, 9.12], 0.492)
      wire([-4.73, 6.118, 9.723], [3.3, 7.709, -4.973], 0.615)
      for (const x of [-2.607, 3.126]) {
        const z = x < 0 ? 5.486 : 5.855
        box(0x28282b, x, 0.012, z, 0.49, 0.021, 1.06)
        for (let k = -5; k <= 5; k++) box(0x777572, x, 0.029, z + k * 0.09, 0.496, 0.024, 0.034)
      }
    },
    156,
  )
  // Los dos semáforos se apoyan a 1,51 m del punto de replanteo, en el chaflán.
  const pieMontes = seguirTrazado(-1043.196, 1140.332), enChaflan = subirALaAcera(pieMontes)
  const mierMontes = [-1044.025 + enChaflan[0] + 1043.196, 1139.07 + enChaflan[1] - 1140.332]
  // Pole-mounted and suspended traffic signals, on the corners visible in the panoramas.
  place(
    { x: mierMontes[0], z: mierMontes[1], yaw: 0.581 },
    ({ box, beam, round }, block) => {
      montesFixtures({ box, beam, round }, block)
      const green = 0x364f40,
        black = 0x23262a
      const signal = (x, y, z, active) => {
        box(0x313831, x, y, z, 0.469, 1.26, 0.28)
        for (let i = -1; i <= 1; i++) {
          const h = y + 0.39 * i
          box(black, x, h + 0.174, z + 0.231, 0.45, 0.047, 0.253)
          beam(black, [x, h, z + 0.135], [x, h, z + 0.174], 0.172, 16)
          beam(
            active && i === -1 ? new T.Color(0.14, 2.65, 1.71) : i === 1 ? 0x5c2723 : 0x474737,
            [x, h, z + 0.171],
            [x, h, z + 0.193],
            0.143,
            16,
          )
        }
      }
      for (const side of [-1, 1]) {
        const x = side * 2.57,
          z = 1.51
        block(x, z, 0.132)
        round(green, x, 1.917, z, 0.117, 3.834, 0.087, 12)
        round(green, x, 0.287, z, 0.145, 0.574, 0.14, 12)
        signal(x, 3.257, z + 0.11, true)
        if (side === 1) {
          box(0xd8c7a2, x, 4.321, z, 0.926, 0.594, 0.143)

          continue
        }
        beam(green, [x, 3.7, z], [x, 5.332, z], 0.074)
        const points = [
          [x, 5.332, z],
          [x - 0.119, 5.648, z + 0.304],
          [x - 0.37, 5.849, z + 0.58],
          [x - 0.68, 5.94, z + 0.832],
          [x - 1.611, 6.044, z + 1.275],
        ]
        for (let i = 1; i < points.length; i++) beam(green, points[i - 1], points[i], 0.073)
        signal(x - 1.6, 5.92, z + 1.275, true)
        box(black, x - 0.928, 5.922, z + 1.28, 0.797, 0.694, 0.223)
        for (const dy of [-0.245, 0, 0.245])
          box(0x566059, x - 1.125, 5.922 + dy, z + 1.407, 0.259, 0.034, 0.03)
        for (const dx of [-0.134, 0.134])
          box(0x566059, x - 1.125 + dx, 5.922, z + 1.407, 0.033, 0.51, 0.03)
        for (const s of [-1, 1]) {
          box(0x399972, x - 0.768 + s * 0.134, 5.922, z + 1.407, 0.036, 0.51, 0.03)
          box(0x399972, x - 0.768, 5.922 + s * 0.245, z + 1.407, 0.255, 0.032, 0.03)
        }
      }
      for (let j = 0; j < 6; j++) {
        let last
        for (let i = 0; i <= 16; i++) {
          const t = i / 16
          const v = [
            -19 + t * 38,
            12.9 + j * 0.109 - 4.6 * t - (1.65 + 0.22 * j) * 4 * t * (1 - t),
            8.8 - t * 5 + j * 0.23,
          ]
          if (last) beam(0x413632, last, v, 0.008)
          last = v
        }
      }
      // Carrito junto a la acera de la calle Montes.
      const x = 6.57,
        z = -0.75
      block(x, z, 0.424)
      box(0xad5732, x, 0.75, z, 0.98, 0.91, 0.72)
      for (const y of [0.32, 0.63, 1.154])
        box(0xdbd9cf, x, y, z, 1.03, y === 0.63 ? 0.158 : 0.048, 0.773)
      for (const a of [-1, 1]) {
        beam(0x303135, [x + a * 0.439, 0.246, z], [x + a * 0.539, 0.246, z], 0.189, 12)
        beam(0xafa28b, [x + a * 0.537, 0.246, z], [x + a * 0.55, 0.246, z], 0.072, 10)
        box(0x95948f, x + a * 0.48, 0.828, z + 0.366, 0.038, 1.107, 0.042)
        box(0xa65532, x, 1.29, z + a * 0.185, 0.988, 0.041, 0.471, a * 0.63)
      }
      box(0xe4dbcc, x, 0.952, z + 0.371, 0.762, 0.231, 0.025)
      for (let j = 0; j < 5; j++)
        box(0x99512d, x - 0.315 + j * 0.152, 0.953, z + 0.386, 0.078, 0.07, 0.008)
    },
    125,
    true,
  )
  semaforosSeisAgosto(place)
  for (const { p, a, cerca: near, x, z } of senalesRuta) {
    // Los cruces de la Av. 6 de Agosto llevan pórticos dobles en mobiliarioSeisAgosto.js.
    if (z > 240 && z < 1360 && x > -420) continue
    place(
      p,
      ({ box, beam, round }, block) => {
        round(0x32534c, a, near ? 1.85 : 3.1, 0, 0.098, near ? 3.7 : 6.2, 0.069)
        block(a, 0, 0.123)
        const y = near ? 3.18 : 5.48
        if (!near) {
          beam(0x34554d, [a, 6.09, 0], [a + 0.65, 6.49, 0], 0.078)
          beam(0x34554d, [a + 0.65, 6.49, 0], [a + 5.1, 6.49, 0], 0.075)
          beam(0x34554d, [a + 5.1, 6.49, 0], [a + 5.1, 5.9, 0], 0.058)
        }
        const x = a + (near ? 0.16 : 5.1)
        box(0x20292d, x, y, 0, 0.435, 1.23, 0.35)
        for (let i = -1; i <= 1; i++) {
          const h = y + i * 0.39
          box(dark, x, h + 0.174, -0.28, 0.437, 0.047, 0.28)
          beam(0x343a39, [x, h, -0.137], [x, h, -0.21], 0.161, 16)
          beam(
            i === -1 ? 0x4ff5af : i === 1 ? 0x6b2723 : 0x785625,
            [x, h, -0.21],
            [x, h, -0.224],
            0.127,
            16,
          )
        }
      },
      133,
      true,
    )
  }
  return {
    obstacles,
    update(x, z, aerial, aligned) {
      for (const f of features) {
        const { mesh, range, ordinary } = f
        const onTop =
          aerial &&
          !mesh.userData.distribuidor &&
          !ordinary &&
          Math.abs(mesh.position.z - z) < 10 &&
          Math.abs(mesh.position.x - x) < 15
        const visible =
          !onTop &&
          !(aligned && mesh.userData.viaduct) &&
          (aligned || !mesh.userData.historic) &&
          (!ordinary || !festival.visible) &&
          (mesh.position.x - x) ** 2 + (mesh.position.z - z) ** 2 < range ** 2
        if (visible && !f.built) {
          f.built = true
          const b = masonry()
          f.build(b, noopBlock)
          const built = b.mesh(material)
          built.castShadow = mesh.castShadow
          built.receiveShadow = true
          mesh.add(built)
          f.onBuild?.(mesh)
          f.build = f.onBuild = null
        }
        mesh.visible = visible
      }
    },
    dispose() {
      disposed = true
      const mats = new Set()
      for (const { mesh } of features) {
        scene.remove(mesh)
        mesh.traverse((child) => {
          if (child.isMesh) {
            child.geometry.dispose()
            if (child.material !== material) mats.add(child.material)
          }
        })
      }
      railBed?.dispose()
      for (const m of mats) {
        m.map?.dispose()
        m.dispose?.()
      }
      material.dispose()
    },
  }
}
