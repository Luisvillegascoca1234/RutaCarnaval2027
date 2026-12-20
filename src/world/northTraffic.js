// Vehicle groups visible from successive panorama positions. Static silhouettes,
// not a traffic simulation. Coordinates are metres along and left of the route.
import { clear, sample, profileAt } from './path'
import { views, registerView } from './references'

const white = 0xf1f1e9,
  silver = 0xa8aeb3,
  red = 0x971e31,
  ink = 0x1c2b3c
const plan = [
  // Héroes del Chaco. Red pickups and the white minibus with the green stripe.
  [-12.87, 4.16, 'sedan', white],
  [-6.47, 4.12, 'pickup', 0xa10d21],
  [20.42, 3.973, 'pickup', 0xc01029],
  [28.83, 2.278, 'sedan', 0x6b7973],
  [65.6, -2.527, 'micro', white, 0x197e4d],
  [91.7, 3.91, 'hatch', 0x647085],
  [111, 3.968, 'wagon', ink],
  [122.23, 3.94, 'compact', 0x96949a],
  [162.46, 3.237, 'sedan', 0x727773],
  [166.61, -2.644, 'wagon', 0xe0e1dc],
  // Villarroel, Aroma and the start of the second carriageway.
  [205, 8.9, 'jeep', 0x413c3c],
  [207, 3.31, 'taxi', white],
  [216, 7.7, 'sedan', silver],
  [217, -4.81, 'micro', white, 0x146438],
  [231.34, 9.016, 'wagon', 0x70767f],
  [250, 8.84, 'compact', 0x7e3d33],
  [263, 8.51, 'wagon', white],
  [269, 2.31, 'sedan', silver],
  [308, 9.07, 'hatch', silver],
  [314, 5.61, 'sedan', 0x7d7d79],
  [316.45, -9.33, 'coach', 0xfbe1ac, 0x245797],
  [324.6, -9.593, 'wagon', 0xdbd8ca],
  [353, -9.703, 'micro', white, 0x973233],
  [363, 8.9, 'compact', red],
  [389, 9.056, 'sedan', silver],
  // Double rows in front of the hotels. Leave the crossing at 406 open.
  [423, 5.43, 'taxi', white],
  [425.3, -5.65, 'wagon', 0xb0232f],
  [433.13, 8.931, 'micro', 0xe8ecf2, 0x176a92],
  [438.96, -9.36, 'sedan', silver],
  [453.3, -9.628, 'wagon', 0x923639],
  [458.56, 7.32, 'wagon', 0x314450],
  [460.34, -9.58, 'sedan', 0x8691a0],
  [466.51, -9.647, 'wagon', white],
  [470, 4.94, 'sedan', silver],
  [481.56, 8.828, 'compact', white],
  [498.72, -9.638, 'micro', white, 0x244f9b],
  [507, -9.491, 'sedan', 0xb42c28],
  [513.38, -9.614, 'jeep', ink],
  [512.93, 4.666, 'wagon', white],
  [527.68, -7.397, 'pickup', 0xb6a695],
  [542.9, 9.07, 'sedan', 0xab3037],
  [574, 8.83, 'pickup', 0xaf1727],
  [579, 4.189, 'hatch', white],
  [589.74, -9.726, 'wagon', 0x65504a],
  [609.09, -9.611, 'micro', white, 0x266749],
  [633.6, -9.45, 'wagon', white],
  [636, 8.938, 'wagon', 0x345a53],
  [642.68, 8.943, 'sedan', white],
  [647.416, 4.004, 'taxi', white],
  [685.61, -9.42, 'pickup', 0x522f32],
  [694.24, -9.41, 'compact', white],
  [709.66, -9.586, 'hatch', white],
  [718, 9.083, 'wagon', red],
  [721.8, -8.93, 'compact', 0xb9bf49],
  [738, 9.225, 'sedan', 0xd4d7da],
  [741.86, -5.02, 'jeep', ink],
  [772.7, -9.581, 'micro', white, 0x2a57a3],
  [785.67, 9.15, 'jeep', 0x554330],
  [801, 9.144, 'hatch', ink],
  [806.78, 9.014, 'wagon', 0x485754],
  [812.33, -8.493, 'pickup', white],
  [821.7, -9.462, 'compact', 0xe1dddd],
  [832.8, -4.565, 'hatch', 0x222227],
  [846.2, 8.94, 'sedan', 0xa69b87],
  [870.94, -6.779, 'micro', white, 0x1b629e],
  [877.36, 9.151, 'sedan', white],
  [879.41, -4.228, 'compact', ink],
  // Montesinos and the approach to Ejército.
  [913.75, 8.938, 'hatch', 0x698471],
  [916.34, -4.817, 'jeep', 0x6c6355],
  [921.178, -9.508, 'wagon', 0x97574a],
  [925.957, 4.059, 'taxi', white],
  [948.64, 9.146, 'wagon', 0x3c454b],
  [951.9, 5.432, 'sedan', white],
  [952.68, -9.412, 'pickup', 0xdeab6e],
  [980.48, 8.97, 'pickup', white],
  [984.4, -3.569, 'micro', white, 0x315e96],
  [997.86, 4.261, 'sedan', white],
  [1015.3, 7.392, 'compact', white],
  [1026.84, -9.61, 'wagon', 0x676667],
  [1036.94, 9.211, 'micro', 0xfaf9f1, 0x483241],
  [1055.08, 3.334, 'taxi', white],
  [1063.27, 3.647, 'sedan', ink],
  [1066.01, -9.207, 'jeep', 0x304845],
  [1108.87, -6.82, 'hatch', white],
  [1119.62, -9.671, 'micro', white, 0xa72027],
  [1137.34, -8.273, 'wagon', white],
  [1142.32, 9.085, 'hatch', silver],
  [1148.52, 9.19, 'micro', white, 0x8d3629],
  [1156.43, 9.124, 'wagon', ink],
  [1162.02, 9.068, 'sedan', silver],
  [1194.3, 9.028, 'wagon', white],
  [1199.8, 9.075, 'sedan', red],
  [1199.13, -7.393, 'compact', 0x646a70],
  [1204.7, -9.451, 'hatch', red],
  [1236.76, -7.023, 'wagon', 0xbba679],
  [1243.44, 7.34, 'wagon', silver],
  [1280.98, -5.56, 'compact', 0xdacfb1],
  [1294.52, -4.801, 'sedan', white],
  [1295.75, -7.814, 'jeep', red],
  [1314.16, 6.61, 'micro', white, 0x378350],
  [1355.58, 5.72, 'micro', white, 0x16539c],
  [1419.14, -6.423, 'wagon', 0x4b524e],
]

export function northTraffic(cars, place, city) {
  const cameras = views.filter((view) => view.at < 1490).map((view) => registerView(view, () => false))
  const close = (a, x, z, margin) =>
    Math.abs((x - a.x) * a.c - (z - a.z) * a.s) < a.w + margin &&
    Math.abs((x - a.x) * a.s + (z - a.z) * a.c) < a.l + margin
  for (const [m, d, kind, color, stripe] of plan) {
    const side = Math.sign(d),
      curb = side > 0 ? profileAt(m).left : profileAt(m).right
    const yaw = (side > 0 && m > 22 ? Math.PI : 0) + Math.sin(m * 8.931) * 0.019
    for (const delta of [0, 1.3, -1.3, 2.77, -2.77]) {
      const s = m + delta
      place(s, d, kind, color, yaw)
      let v = cars.at(-1)
      let lat = d
      if (Math.abs(lat) + v.w + 0.08 > curb) {
        lat = side * (curb - v.w - 0.14)
        cars.pop()
        place(s, lat, kind, color, yaw)
        v = cars.at(-1)
      }
      const fits = () => {
        if (Math.abs(lat) + v.w + 0.065 > curb) return false
        if (cameras.some((p) => close(v, p.x, p.z, 1.157))) return false
        if (
          cars.some(
            (a) =>
              a !== v &&
              Math.abs(v.m - a.m) < v.l + a.l + 0.78 &&
              Math.abs((v.x - a.x) * a.c - (v.z - a.z) * a.s) < a.w + v.w + 0.411,
          )
        )
          return false
        for (const h of [-v.l, 0, v.l]) {
          const x = v.x + v.s * h,
            z = v.z + v.c * h
          if (s > 24 && s < 1450) {
            const q = sample(s)
            const extra = side * Math.max(0, 3 - Math.abs(lat))
            if (!clear(x + Math.cos(q.yaw) * extra, z - Math.sin(q.yaw) * extra)) return false
          }
          for (const a of [-v.w - 0.115, v.w + 0.115])
            if (city.blocked(x + a * v.c, z - a * v.s)) return false
        }
        return true
      }
      if (fits()) {
        v.stripe = stripe || 0x195991
        v.destination = m > 890 ? 'market' : 'center'
        break
      }
      cars.pop()
    }
  }
}
