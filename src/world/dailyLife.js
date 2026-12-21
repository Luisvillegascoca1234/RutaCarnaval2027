// Street View references guide the distribution and activities. All figures
// here are fictional, and use the shared articulated pedestrian meshes.
import { profileAt, project, sample } from './path'
import { PLAZA_COORD, PLAZA_ROT, FOUNTAIN, BENCHES, eastFenceU } from './plazaLayout'
const { cos, sin, PI } = Math
const sides = [-1, 1]
export function dailyLife({ add, open, people, onWalk, landmarks, r }) {
  const pick = (list) => list[Math.floor(list.length * r())]
  const clothes = [
    0x252430, 0x24262b, 0x254567, 0x354d5c, 0x92acbc, 0x443941, 0x903a50, 0x616363, 0x454856, 0xa17956,
    0x5c6f57, 0x954129, 0x573857, 0x38405a, 0xddd3bc, 0x4a776f,
  ]
  function passer(x, z, yaw, activity = 'chat', reach = 0, options = {}) {
    const bench = activity === 'bench'
    const plaza = bench || options.plaza
    const walk = !plaza && onWalk(x, z)
    if (options.walk && !walk) return
    if (!bench) {
      const clear = (a, b) =>
        open(a, b, false) && !landmarks?.plaza.blocked(a, b) && (!options.walk || onWalk(a, b))
      for (let k = 0, n = Math.ceil(reach * 3.1); k <= n; k++) {
        const d = n ? reach * ((2 * k) / n - 1) : 0
        const u = x + d * sin(yaw),
          v = z + d * cos(yaw)
        if (!clear(u, v) || (!plaza && onWalk(u, v) !== walk)) return
        if (
          !clear(u + cos(yaw) * 0.196, v - sin(yaw) * 0.196) ||
          !clear(u - cos(yaw) * 0.196, v + sin(yaw) * 0.196)
        )
          return
      }
    }
    if (
      people.some(
        (p) => (x - p.x) ** 2 + (z - p.z) ** 2 < ((p.cart ? 1.51 : 0.739) + p.reach + reach) ** 2,
      )
    )
      return
    const woman = options.woman ?? r() < 0.54
    const skirt = woman && !bench && r() < (plaza ? 0.12 : 0.179)
    const phone = !skirt && activity === 'phone'
    const reading = bench && r() < 0.37
    const coat = !skirt && woman && r() < 0.391
    const bag = woman && !bench && !phone && r() < 0.355
    const y = plaza ? 0.131 : walk ? 0.116 : (options.floor ?? 0.005)
    add(x, y, z, yaw, {
      reach,
      woman,
      bag,
      skirt,
      h: bench ? 1.004 : options.h,
      jacket: options.jacket ?? pick(clothes),
    })
    const p = people.at(-1)
    p.local = true
    p.lean = (r() - 0.5) * 0.128
    p.rate = 1.07 + r() * 0.61
    p.nod = 0.49 + r() * 0.583
    p.action = bench ? 'seated' : activity
    if (activity === 'walk' && !reach) p.pace = sin(p.phase) < 0 ? -0.83 : 0.85
    p.bench = bench
    p.phone = phone
    p.reading = reading
    p.look = options.look ?? (r() - 0.5) * 0.32
    p.stoop = options.stoop ?? r() * 0.051
    p.trim = pick([0xbf7775, 0xad8a66, 0xb24d33, 0x353547, 0x567c8e, 0xb0b0a9, 0x584a40])
    p.coat = coat
    p.ponytail = woman && !skirt && r() < 0.47
    p.knit = !p.cap && !skirt && r() < 0.157
    p.scarf = !skirt && (p.knit || r() < 0.235)
    p.pack = !bench && !bag && !skirt && r() < 0.26
    p.hood = !coat && !p.pack && !skirt && !p.scarf && r() < 0.28
    p.tote = !bench && !phone && !bag && !p.pack && r() < 0.294
    p.checked = p.tote && r() < 0.3
    p.bagColor = pick([0xb98446, 0x506063, 0xddddc0, 0x9f5659])
    if (skirt) {
      p.sunhat = r() < 0.364 ? pick([0xb59568, 0xdda271, 0xedc78a]) : undefined
      p.pants = pick([0x293951, 0x553847, 0x587577, 0x92404a])
      p.wrap = !bag && r() < 0.54
      p.wrapTone = pick([0xebb8a8, 0xfff0eb, 0xf5bdc6])
    }
    return p
  }
  function local(origin, a) {
    return (u, v, angle, ...opt) =>
      passer(origin.x + cos(a) * u + sin(a) * v, origin.z - sin(a) * u + cos(a) * v, a + angle, ...opt)
  }

  // #93-catedral. Both pavements continue away from the main parade axis.
  const church = local({ x: -939.585, z: 1171 }, -0.3)
  for (const [x, z, a, jacket, woman] of [
    [-1.14, -4.77, -0.47, 0x292939, false],
    [-1.23, -5.69, 2.89, 0x342f35, false],
    [-1.08, -10.8, 0.23, 0x32567b, true],
    [-1.37, -14.32, -0.27, 0x9f2734, true],
    [-1.21, -22.71, 2.9, 0x55535a, false],
    [3.1, 1.2, 1.75, 0x3c3d4b, true],
    [8.7, 1.08, -1.53, 0x774852, true],
    [9.65, 1.19, 1.32, 0x213347, false],
    [16.52, 0.84, -1.32, 0x395d66, true],
    [23.31, 0.73, -1.52, 0x716065, false],
  ])
    church(x, z, a, 'chat', 0, { jacket, woman, walk: true })
  for (const x of [-10.6, -11.54, -15.5, -16.72, -24, -29, -35, -43, -53])
    church(-1.36, x, 0, 'walk', 1.92, { walk: true })
  for (const x of [28, 33, 41, 58]) church(x, 0.48, PI / 2, 'walk', 1.76, { walk: true })
  for (const [x, z] of [
    [-3.9, -15],
    [-4.58, -14.52],
    [-3.64, -12.85],
    [14.67, 3.06],
    [15.53, 3.67],
  ])
    church(x, z, x < 0 ? -0.65 : 1.47, 'walk')

  // Plaza 10 de Febrero. Shares exact local frame and bench list with plazaLayout.js.
  const square = local(project(PLAZA_COORD), -PLAZA_ROT)
  const paving = { plaza: true }
  function seat(x, z, a) {
    if (r() < 0.34) return
    const offset = r() < 0.49 ? -0.408 : 0.412
    const place = (d) =>
      square(x + cos(a) * d + sin(a) * 0.058, z - sin(a) * d + cos(a) * 0.058, a, 'bench')
    place(offset)
    if (r() < 0.48) place(-offset)
  }
  for (const [bx, bz, ba] of BENCHES) seat(bx, bz, ba)
  for (const s of sides)
    for (const t of sides) {
      const X = (u) => FOUNTAIN[0] + s * u,
        Z = (v) => FOUNTAIN[1] + t * v
      // People strolling and stopping to talk on the diagonal garden paths.
      square(X(18.0), Z(18.0), Math.atan2(s, t), 'walk', 3.4, paving)
      square(X(13.2), Z(13.2), Math.atan2(s, t), 'chat', 0, paving)
      square(X(14.1), Z(14.1), Math.atan2(-s, -t), 'chat', 0, paving)
      // Strollers and chatters along the North (v ~ -35.8) and South (v ~ +34.8) promenades.
      const vProm = t > 0 ? 34.8 : -35.6
      const vChat = t > 0 ? 35.8 : -36.6
      for (let i = 0; i < 4; i++) {
        const x = X(4.2 + 7.2 * i + r() * 1.4)
        square(x, vProm, PI / 2, 'walk', 2.0, paving)
        const u = X(5.2 + 6.8 * i)
        square(u, vChat, -0.647 * s, 'chat', 0, paving)
        square(u - 0.9 * s, vChat + 0.55 * t, 2.39 * s, 'chat', 0, paving)
      }
    }
  // N-S and E-W axial walkways centered on FOUNTAIN (+6.5, +0.2).
  for (const [u, v, a, reach] of [
    [FOUNTAIN[0] - 0.7, -12.4, 0, 1.4],
    [FOUNTAIN[0] + 0.7, -27.2, 0, 2.4],
    [FOUNTAIN[0] - 0.7, 12.2, 0, 1.1],
    [2.5, 25.8, 0, 1.8],
    [10.5, 25.8, 0, 1.8],
    [21.6, FOUNTAIN[1] - 0.5, PI / 2, 2.8],
    [-7.4, FOUNTAIN[1] + 0.5, PI / 2, 2.1],
  ])
    square(u, v, a, 'walk', reach, paving)
  // West (Presidente Montes, u ~ -29.5) and East (Calle La Plata, u ~ eastFenceU(z) + 3.6) sidewalks.
  for (const east of [false, true]) {
    for (let z = -31; z < 31; z += 5.4 + r() * 2.8) {
      const x = east ? eastFenceU(z) + 3.6 : -29.5
      if (r() < 0.49) square(x, z, 0, 'walk', 2.56, paving)
      else {
        square(x, z, 0.327, 'phone', 0, paving)
        square(x + 0.23, z + 0.94, PI + 0.2, 'chat', 0, paving)
      }
    }
  }
  for (const [x, z, a] of [
    [-27.5, 32.5, 1],
    [-26.5, 32.8, -1.45],
    [-28.5, 34.0, PI],
    [-24.5, -34.5, 1.07],
    [-23.5, -35.2, -1.9],
    [-25.5, -33.2, 0.5],
    [36.5, -34.5, 1.2],
    [37.5, -34.0, -1.7],
    [39.0, -31.5, 3.14],
    [35.5, 33.0, 0.87],
    [36.5, 32.3, -2.2],
  ])
    square(x, z, a, 'chat', 0, paving)

  // Four short street extensions at the corners. Populate both pavements
  // only where they really exist, independent of mapped street width.
  function road(m, d, a, ...opt) {
    const q = sample(m)
    return local(q, q.yaw)(d, 0, a, ...opt)
  }
  for (const m of [2105, 2199, 2295, 2392]) {
    const q = sample(m - 4),
      cross = local(q, q.yaw)
    for (const s of sides)
      for (let t = 13 + r() * 2; t < 51; t += 4 + r() * 5) {
        for (const d of [6.96, 7.73, 5.32, 4.68, 6.41]) {
          const p = cross(s * d, t + 4, 0, 'walk', 1.25, { walk: true })
          if (p) break
        }
      }
  }
  // The west colonnade runs obliquely to the route. Try the actual arcade
  // pavement between columns, then the unobstructed edge of the kerb.
  for (let m = 2309; m < 2388; m += 2.35 + r() * 1.72) {
    for (const d of [-6.66 - (m - 2309) * 0.017, -7.44, -7.91, -6.69, -6.35]) {
      const p = road(m, d, -1.14 - r() * 0.675, 'choose', 0, { walk: true })
      if (!p) continue
      if (r() < 0.59) road(m + 0.93, d + 0.144, -2.32, 'chat', 0, { walk: true })
      break
    }
  }
  for (const [m, d, a] of [
    [2325, 5.24, 2.99],
    [2338, 4.86, 1.69],
    [2355, 3.16, -1.81],
    [2377, 1.98, 1.43],
    [2385, -4.1, 0.76],
    [2384, -4.47, -1.24],
    [2389, 6.9, 0.4],
    [2390, 7.65, -1.95],
    [2392, 7.4, 2.81],
    [2389.48, 8.87, 0.41],
  ])
    road(m, d, a)

  // Less dense along the rail yard and in the final neighbourhoods.
  for (const [start, end, spacing] of [
    [7, 155, 30],
    [196, 1189, 22],
    [1700, 2090, 5.81],
    [2116, 2242, 5.36],
    [2401, 2669, 7.26],
    [2688, 2830, 12.11],
  ]) {
    for (const side of sides)
      for (let m = start + r() * 4; m < end; m += spacing * (0.695 + r() * 0.724)) {
        const sec = profileAt(m),
          curb = side > 0 ? sec.left : sec.right
        const moving = r() < 0.478
        const phone = !moving && r() < 0.398
        for (const delta of [0.814, 1.392, 0.523, 1.96]) {
          const d = side * (curb + delta)
          const p = road(
            m,
            d,
            moving ? 0 : -0.38 * side,
            moving ? 'walk' : phone ? 'phone' : 'chat',
            moving ? 1.81 : 0,
            { walk: true },
          )
          if (!p) continue
          if (!moving && !phone)
            road(m + 0.97, d + side * 0.19, PI + 0.414 * side, 'chat', 0, { walk: true })
          break
        }
      }
  }
  for (const [m, d] of [
    [2866, -8.1],
    [2867, -8.22],
    [2880, 8.14],
    [2899, -7.43],
    [2913, 8.72],
    [2914, 8.34],
    [2919, -7.41],
    [2936, 7.6],
    [2953, -3.42],
    [3009, -4.41],
    [3010, -4.69],
    [3022, 5.43],
    [3030, -8.48],
    [3049, 5.34],
    [3050, 5.84],
    [3056, -4.63],
    [3061, 7.89],
  ])
    road(m, d, PI * 0.14, 'walk', m % 3 === 0 ? 1.45 : 0, { floor: 0.038 })
  // Browsers and shopkeepers at individual book tables, in the strips
  // of pavement between the arcades and their display cases.
  for (const [m, d, a] of [
    [2348, -7.2, -1.5],
    [2349.47, -7.41, -2.26],
    [2351.8, -7.23, -1.15],
    [2353.58, -7.41, -1.56],
    [2356.4, -7.43, -1.07],
    [2359.8, -7.9, -0.21],
    [2360.71, -8.21, 2.62],
    [2363.6, -7.7, -1.72],
    [2365.64, -8.07, -2.9],
    [2366.72, -7.85, -0.84],
    [2368.5, -8.07, -1.78],
    [2370.2, -7.94, -1.49],
    [2374.07, -8, -1.22],
    [2375.96, -8.51, -0.37],
    [2376.96, -8.63, 2.97],
    [2379.3, -8.21, -1.66],
    [2381.64, -8.41, -1.79],
    [2382.87, -8.35, -2.07],
    [2384.65, -8.53, -1.44],
    [2386.94, -8.58, -1.07],
    [2387.91, -8.53, -2.43],
  ])
    road(m, d, a, Math.abs(a + 1.55) < 0.52 ? 'choose' : 'chat', 0, { floor: 0.116 })
  // The Bolivar frontage on the opposite side of the zebra crossing.
  const corner = local(sample(2391), sample(2391).yaw)
  for (const u of [8.44, 9.25, 11.11, 15.66, 16.88, 18.02, 26.4, 32.6, 41.23]) {
    for (const v of [6.81, 6.34, 7.22, 7.68, 8.17, 5.82, 5.5]) {
      if (corner(u, v, PI + r() - 0.5, 'chat', 0, { walk: true })) break
    }
  }
}
