// Detail on the moulded rear panels. The same vertex batch and texture
// sheet serve the near models, including the illuminated prismatic lenses.
const { sin, cos, PI } = Math
const chrome = 0xc2c6c7
const black = 0x171a20
const sides = [-1, 1]

export function rearPanel(g, car, trim) {
  const { l, w, body } = car
  const { rod, box, patch } = g
  const jeep = car.kind === 'jeep'
  if (jeep) {
    // Narrow body coloured door frame, inset handle with a separate bezel.
    for (const s of sides) {
      rod(0x270f14, [s * 0.586, 0.634, -l - 0.027], [s * 0.589, 1.139, -l - 0.034], 0.008)
      rod(0x39171c, [s * 0.589, 1.139, -l - 0.034], [s * 0.589, 1.156, -l + 0.054], 0.009)
      box(trim, s * 0.664, 0.644, -l - 0.034, 0.179, 0.089, 0.056)
    }
    box(0x31141b, 0.412, 0.876, -l - 0.031, 0.229, 0.078, 0.032)
    box(black, 0.412, 0.864, -l - 0.049, 0.188, 0.046, 0.031)
    box(chrome, 0.412, 0.891, -l - 0.055, 0.186, 0.011, 0.019)
    box(0x292c33, 0.407, 0.827, -l - 0.041, 0.021, 0.021, 0.018)
    // Rear step folds round the corners and repeats the sill cladding.
    for (const [y, b, thickness, colour] of [
      [0.392, 0.068, 0.018, black],
      [0.444, 0.106, 0.02, 0x343742],
      [0.555, 0.112, 0.009, 0x626872],
      [0.665, 0.073, 0.021, 0x292c32],
      [0.677, 0.071, 0.007, 0x7c8286],
    ]) {
      patch(
        10,
        1,
        (u, v) => [(u - 0.5) * 1.236, y + v * thickness, -l - b - 0.017 * sin(u * PI)],
        colour,
      )
      for (const s of sides)
        patch(
          8,
          1,
          (u, v) => [
            s * (w - 0.204 + (b + 0.131) * sin(u * PI * 0.5)),
            y + v * thickness,
            -l + 0.133 - (b + 0.133) * cos(u * PI * 0.5),
          ],
          colour,
        )
    }
    for (const s of sides) {
      box(black, s * 0.674, 0.496, -l - 0.116, 0.101, 0.089, 0.022)
      box(0x72161d, s * 0.674, 0.501, -l - 0.129, 0.081, 0.053, 0.01)
      box(0x281c1e, s * 0.621, 0.714, -l - 0.079, 0.09, 0.022, 0.035)
      for (const y of [0.743, 0.796]) box(0x48232a, s * 0.603, y, -l - 0.032, 0.021, 0.031, 0.049)
    }
    // Step and rear mud flaps, a rolled stainless exhaust tube low down.
    for (const s of sides) {
      box(0x212126, s * 0.75, 0.251, car.rear - 0.381, 0.225, 0.241, 0.022)
      box(0x36373a, s * 0.75, 0.152, car.rear - 0.399, 0.216, 0.012, 0.016)
    }
    const pipe = (u, r, d) => [0.561 + r * cos(u * 2 * PI), 0.287 + r * sin(u * 2 * PI), -l - d]
    patch(12, 2, (u, v) => pipe(u, 0.037, -0.152 + 0.311 * v), chrome)
    patch(12, 1, (u, v) => pipe(u, 0.037 - 0.006 * v, 0.159), 0xb8b5b3)
    patch(12, 1, (u, v) => pipe(u, 0.031 * v, 0.141 + 0.018 * v), black)
    box(0x171c23, -0.065, 0.291, -l - 0.084, 0.061, 0.069, 0.207)
    box(0x373739, -0.065, 0.295, -l - 0.192, 0.081, 0.083, 0.023)
    box(0x11151b, -0.065, 0.297, -l - 0.205, 0.059, 0.05, 0.016)
    box(0x171c23, 0, 0.387, -l + 0.036, 1.27, 0.089, 0.144)
  } else {
    // Compact boot edge, a shallow pull recess, and curved crease above
    // the black bumper. Keep the centre panel clear of decorative badges.
    for (const [h, d, col, size] of [
      [0.51, 0.026, black, 0.014],
      [0.613, 0.039, body, 0.018],
      [0.753, 0.039, 0x26272a, 0.016],
    ]) {
      patch(
        12,
        1,
        (u, v) => {
          const x = 2 * u - 1
          return [x * 0.619, h + x * x * 0.039 + size * v, -l - d + 0.024 * x * x]
        },
        col,
      )
    }
    for (const s of sides) {
      rod(black, [s * 0.603, 0.524, -l - 0.015], [s * 0.627, 0.924, -l - 0.032], 0.008)
    }
  }
}

export function rearLens(g, car, sign) {
  const { w, l, kind } = car
  const jeep = kind === 'jeep',
    sedan = kind === 'sedan',
    hatch = kind === 'hatch'
  const d = jeep ? 0.144 : sedan ? 0.329 : 0.224
  const h = jeep ? 0.237 : sedan ? 0.178 : 0.282
  const y = jeep ? 1.018 : sedan ? 0.546 : hatch ? 0.867 : 0.597
  const lens = (u, v, scale, depth) => {
    const q = 2 * u - 1,
      j = 2 * v - 1,
      k = q ** 6 * j ** 6
    const x = 0.5 + scale * (u - 0.5 - 0.074 * q * k),
      b = 0.5 + scale * (v - 0.5 - 0.089 * j * k)
    const bank = jeep ? 0.011 : 0.026
    const wrap = Math.min(1, Math.max(0, x))
    const lift = jeep ? 0.103 * h * b : 0
    return [
      sign *
        (w -
          d +
          x * (d + 0.017) +
          (jeep || sedan ? 0 : 0.036 * b * (1 - x)) -
          (hatch ? 0.031 * b : 0) -
          lift),
      y + b * h + bank * x - (hatch ? 0.049 * b * wrap : 0),
      -l - 0.046 + (jeep ? 0.134 : 0.196) * wrap ** 4 - 0.019 * (1 - j * j) + depth,
    ]
  }
  g.patch(8, 5, (u, v) => lens(u, v, 1.061, 0.011), 0x25191d)
  g.patch(9, 7, (u, v) => lens(u, v, 1, 0), 0xffffff, car.lit ? 'litLens' : 'lens')
  if (!jeep) return
  // Half-width inset reversing prism, separated from the red reflector by
  // an opaque rib. Its clear face remains legible across a sun-shadow edge.
  g.patch(
    6,
    2,
    (u, v) => lens(u * 0.523 + 0.087, 0.365 + 0.209 * v, 0.96, -0.012),
    0xffffff,
    car.lit ? 'reverse' : 'optic',
  )
  g.patch(6, 1, (u, v) => lens(u * 0.79 + 0.039, 0.587 + 0.021 * v, 0.96, -0.012), 0x62252a)
  g.patch(6, 1, (u, v) => lens(u * 0.71 + 0.045, 0.329 + 0.021 * v, 0.96, -0.012), 0x462129)
  g.patch(6, 1, (u, v) => lens(u * 0.68 + 0.059, 0.799 + 0.023 * v, 0.96, -0.012), 0xf94a44)
}

export function windowDetails(g, car, screen, tail) {
  const { box, patch, rod } = g
  // Small inspection stickers against the inside of the glass.
  const flag = (x, y, sx, sy, col) => patch(3, 2, (u, v) => screen(x + u * sx, y + v * sy, 0.034), col)
  if (car.bareRoof) {
    flag(0.414, 0.767, 0.284, 0.085, 0x236350)
    flag(0.453, 0.814, 0.201, 0.009, 0xb6d0a9)
    for (let j = 0; j < 4; j++) flag(0.475 + j * 0.051, 0.78, 0.043, 0.017, 0x5d9889)
    flag(0.658, 0.758, 0.049, 0.037, 0xafd7c4)
    for (const s of sides) {
      for (const y of [0.783, 1.082]) {
        box(0x32151a, s * 0.596, y, tail - 0.079, 0.064, 0.058, 0.037)
        box(0x716e6c, s * 0.596, y, tail - 0.099, 0.024, 0.031, 0.012)
      }
    }
  } else if (car.kind === 'hatch') {
    flag(-0.779, 0.714, 0.123, 0.116, 0x245665)
    flag(-0.765, 0.727, 0.099, 0.082, 0x7d9b9a)
    flag(-0.731, 0.744, 0.047, 0.053, 0x4f675a)
    // Rubber screen edge curving into the tailgate.
    patch(
      13,
      1,
      (u, v) => screen((2 * u - 1) * 0.806, 0.049 + 0.032 * (2 * u - 1) ** 2 + 0.015 * v, 0.034),
      0x242630,
    )
    rod(black, screen(0.527, 0.104, 0.042), screen(0.137, 0.108, 0.047), 0.015)
  }
}
