// The 2015 panorama at 766 Adolfo Mier. Approximate silhouettes based on
// their positions against the doors and curb, with original, generic faces.
// Along the street, lateral offset, turn, jacket colour, on pavement or road.
export const mierLocations = [
  [2274.24, -6.704, 0.112, 0xb8861d],
  [2280.08, -6.715, 2.431, 0x3c607f],
  [2279.511, -7.123, 0.713, 0x152337],
  [2289.85, -7.72, 1.796, 0x212332],
  [2290.74, -6.662, 2.64, 0x34323d],
  [2289.342, -6.453, 1.975, 0x97abc0],
  [2288.532, -6.759, 1.09, 0xd4c8c3],
  [2288.826, -5.923, 0.32, 0x21242a, true],
  [2288.97, -5.245, 1.94, 0x23427b, true],
  [2288.091, -4.208, 2.12, 0x283a4c, true],
  [2287.171, -3.495, 1.31, 0x94b4e0, true],
  [2287.698, -2.973, 1.949, 0x9f2432, true],
  [2288.94, -2.813, 1.87, 0xc52936, true],
  [2288.397, -3.33, 2.34, 0xdbc8af, true],
  [2303.76, 0.452, null, 0x24252c, true],
  [2305.377, 0.28, null, 0x191d2b, true],
  [2303.926, -6.401, null, 0x403132],
  [2298.4, -1.96, null, 0xc3a87c, true],
  [2306, -6.889, null, 0x373742],
  [2313.69, -6.504, null, 0x23293a],
  [2312.18, 0.132, null, 0x322637, true],
]
export function styleMier(list) {
  for (const [i, p] of list.entries()) {
    p.shade = mierLocations[i][3]
    p.cap = p.knit = p.bag = p.skirt = p.scarf = p.pack = p.hood = false
    p.glasses = i === 4
    p.width = i === 0 ? 1.011 : 0.898 + 0.064 * Math.sin(i * 7.33)
    p.look = 0.163 * Math.cos(i * 7.79)
    if (i > 0 && i < 14) {
      p.action = 'chat'
      p.nod = 0.65 + 0.203 * Math.sin(i)
    }
  }
  Object.assign(list[0], {
    handbag: true,
    pace: 1,
    lean: -0.017,
    look: 0.427,
    pants: 0x28222b,
    coat: true,
    ponytail: true,
  })
  Object.assign(list[1], { hood: true, look: -0.141 })
  Object.assign(list[2], {
    pack: true,
    accessory: 0x192947,
    h: 0.94,
    lean: 0.033,
    stoop: 0.158,
    action: null,
  })
  Object.assign(list[5], { h: 0.959, bag: true })
  Object.assign(list[6], { h: 0.97, cap: true })
  Object.assign(list[8], { h: 0.967, hood: true, action: null, lean: -0.069 })
  Object.assign(list[9], { hood: true, ponytail: true })
  Object.assign(list[10], { h: 1.07, pants: 0x1c1f26, look: -0.13, width: 1.035, action: null })
  Object.assign(list[11], { h: 0.98, trim: 0xcdbda7, scarf: true, look: 0.094 })
  Object.assign(list[12], { h: 0.941, bag: true, coat: true })
  Object.assign(list[13], { h: 0.966, woman: true, look: 0.328 })
  Object.assign(list[17], {
    h: 1.013,
    cap: true,
    pace: -1,
    accessory: 0xf2debc,
    pants: 0x976c43,
    pack: true,
    yaw: 1.172,
  })
}

export function mierDetails({ oval, bar, pipe, tailor, save }) {
  const brown = 0x2e2023,
    black = 0x231b21,
    buckle = 0xb38a5d
  const sides = [-1, 1]
  // Structured leather handbag. The two curved handles pivot at the wrist.
  tailor(
    [
      [-0.419, 0.001, 0.001, 0, black],
      [-0.416, 0.065, 0.147, 0.002, 0x18141a],
      [-0.394, 0.071, 0.153, 0, 0x30252d],
      [-0.321, 0.074, 0.15, 0.004, 0x2d232a],
      [-0.188, 0.061, 0.133, 0, 0x3b2f35],
      [-0.165, 0.057, 0.129, 0, black],
      [-0.159, 0.048, 0.125, 0, 0x524449],
      [-0.162, 0.001, 0.001, 0, black],
    ],
    16,
    1,
  )
  for (const s of sides) {
    for (const t of sides) {
      const a = [s * 0.051, -0.166, 0.078 * t],
        b = [s * 0.023, -0.066, 0.06 * t],
        c = [s * 0.01, -0.012, 0.022 * t]
      pipe(brown, a, b, 0.009)
      pipe(black, b, c, 0.009)
      oval(buckle, a[0], a[1], a[2], 0.011, 0.018, 0.012)
      pipe(black, [s * 0.049, -0.186, 0.095 * t], [s * 0.055, -0.398, 0.111 * t], 0.004)
    }
    pipe(black, [s * 0.01, -0.012, -0.024], [s * 0.01, -0.012, 0.024], 0.009)
    bar(buckle, s * 0.063, -0.202, 0, 0.008, 0.012, 0.032)
  }
  save('handbag')
  // Soft flyaway strands, tied low on the nape.
  for (const s of sides) {
    oval(0x231c1f, s * 0.084, 0.137, -0.011, 0.039, 0.11, 0.098, 10, 7)
    pipe(0x292226, [s * 0.101, 0.131, 0.055], [s * 0.091, 0.011, 0.019], 0.009, 0.004)
    oval(0xc8a65a, s * 0.106, 0.055, 0.028, 0.006, 0.014, 0.007, 6, 4)
  }
  oval(0x21191b, 0, 0.141, -0.056, 0.121, 0.153, 0.106, 10, 7)
  oval(0x342328, 0, 0.065, -0.143, 0.061, 0.038, 0.051)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.017
    const y = -0.043 + 0.019 * Math.sin(i * 8.72)
    pipe(i % 2 ? 0x2c2224 : 0x20181c, [x * 0.453, 0.071, -0.135], [x * 1.247, y, -0.198], 0.031, 0.018)
    pipe(black, [x * 1.247, y, -0.198], [x * 1.12, y - 0.07, -0.205], 0.018, 0.004)
  }
  save('ponytail')
  // Gathered, hip-length windbreaker. Side seams and elasticated cuffs.
  tailor(
    [
      [-0.109, 0.001, 0.001, 0, 0x918386],
      [-0.102, 0.171, 0.135, -0.022, 0x988981],
      [-0.084, 0.19, 0.145, -0.019],
      [-0.063, 0.19, 0.145, -0.018, 0xada195],
      [-0.044, 0.214, 0.162, -0.022],
      [-0.013, 0.211, 0.155, -0.023, 0xe9e3d7],
      [0.023, 0.204, 0.155, -0.021],
      [0.046, 0.193, 0.134, -0.012, 0xaaa09a],
      [0.064, 0.205, 0.148, -0.014],
      [0.112, 0.191, 0.142, -0.009],
      [0.16, 0.172, 0.132, 0.001, 0xd3c7b8],
      [0.205, 0.179, 0.132, 0.009],
      [0.265, 0.183, 0.155, 0.013],
      [0.315, 0.191, 0.164, 0.013],
      [0.381, 0.213, 0.146, -0.004],
      [0.429, 0.216, 0.123, -0.011],
      [0.482, 0.178, 0.107, -0.012],
      [0.509, 0.149, 0.103, -0.011, 0xc5b8ab],
      [0.531, 0.128, 0.097, -0.011],
      [0.568, 0.111, 0.089, 0],
      [0.586, 0.102, 0.086, 0, 0xc1b398],
      [0.593, 0.068, 0.07, 0, 0x847571],
    ],
    20,
    1,
  )
  for (const s of sides) {
    pipe(0x92847c, [s * 0.102, 0.033, 0.107], [s * 0.145, 0.145, 0.067], 0.009)
    pipe(0xfaf2dd, [s * 0.101, 0.037, 0.116], [s * 0.145, 0.149, 0.075], 0.007)
    pipe(0xddd5c8, [s * 0.035, 0.502, -0.106], [s * 0.177, 0.451, -0.08], 0.006)
    pipe(0xb8b2ac, [s * 0.181, 0.36, -0.093], [s * 0.13, 0.227, -0.094], 0.004)
    pipe(0xc5beba, [s * 0.13, 0.227, -0.094], [s * 0.158, -0.047, -0.125], 0.004)
  }
  for (const [a, b, c, d] of [
    [-0.081, 0.122, 0.159, 0.133],
    [0.159, 0.133, 0.322, 0.182],
    [0.322, 0.182, 0.507, 0.096],
    [0.507, 0.096, 0.561, 0.089],
  ])
    pipe(0xb5a593, [0, a, b], [0, c, d], 0.006)
  save('coat')
  // Shoes with rounded toe box, stitched cap, and raised heel.
  tailor(
    [
      [0.006, 0.061, 0.112, 0.047, 0x211c20],
      [0.017, 0.069, 0.143, 0.05, 0x1c1b23],
      [0.026, 0.069, 0.14, 0.046, 0x403839],
      [0.047, 0.069, 0.14, 0.045, 0x272329],
      [0.067, 0.067, 0.124, 0.036, 0x241b22],
      [0.087, 0.067, 0.108, 0.024, 0x312531],
      [0.117, 0.064, 0.073, -0.013, 0x271e24],
      [0.124, 0.047, 0.064, -0.012, 0x1a1720],
    ],
    14,
  )
  bar(black, 0, 0.023, -0.056, 0.111, 0.044, 0.064)
  pipe(0x642436, [-0.054, 0.082, 0.117], [0.054, 0.082, 0.117], 0.008)
  save('flats')
}
