import { seguirTrazado } from './seguirMuro'
import { paseantesCentro } from './actividadCentro'
// Everyday foot traffic for the architecture view. Each body part is instanced
// across all outfits. The walkway tests use the same sidewalk polygons as city.js.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { sample, nearest, profileAt, random, project } from './path'
import { altitude } from './grade'
import { mierDetails, styleMier, mierLocations } from './mierPeople'
import { dailyLife } from './dailyLife'
import data from './startBlocks'

const { PI, sin, cos, hypot } = Math
const charcoal = 0x1a171b,
  dark = 0x34262a,
  white = 0xf3eee7,
  skin = 0xb97754,
  hair = 0x201718
const sides = [-1, 1]
const fabrics = [
  0x3a414e, 0x282735, 0xc29d5a, 0x637787, 0x312f35, 0x7e5347, 0x374b78, 0x19465b, 0xa58872,
  0x91333b, 0xb8b8b5, 0x1a2734, 0x444136,
]

function wardrobe() {
  const models = {},
    parts = []
  function save(key) {
    models[key] = mergeGeometries(parts)
    for (const geo of parts) geo.dispose()
    parts.length = 0
  }
  function add(g, shade, x, y, z) {
    g.deleteAttribute('uv')
    const count = g.attributes.position.count
    const rgb = new T.Color(shade)
    const colour = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) rgb.toArray(colour, 3 * i)
    g.setAttribute('color', new T.BufferAttribute(colour, 3))
    parts.push(g.translate(x, y, z))
  }
  function oval(col, x, y, z, w, h, d, n = 8, p = 5) {
    add(new T.SphereGeometry(1, n, p).scale(w, h, d), col, x, y, z)
  }
  function bar(col, x, y, z, w, h, d) {
    add(new T.BoxGeometry(w, h, d), col, x, y, z)
  }
  function pipe(col, a, b, r1, r2 = r1, n = 6) {
    const u = new T.Vector3(...a),
      v = new T.Vector3(...b),
      axis = v.clone().sub(u)
    const tube = new T.CylinderGeometry(r2, r1, axis.length(), n)
    tube.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), axis.normalize()),
    )
    add(tube, col, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
  }
  // Horizontal elliptical sections, including changes of posture and seam shading.
  function tailor(levels, n = 10, folds = 0) {
    const pts = [],
      rgb = [],
      idx = []
    for (const [y, w, d, z, col = white] of levels)
      for (let j = 0; j < n; j++) {
        const a = (j * 2 * PI) / n,
          i = pts.length / 3
        // Diagonal creases alternate around the cloth. Pull the pleats of
        // a pollera more deeply at the hem than near the waistband.
        const pleat = folds === 2
        const wave = pleat ? cos(a * n * 0.5) : sin(a * 3 + 17 * y) + 0.48 * cos(5 * a - 46 * y)
        const gather = folds ? (pleat ? 0.055 * Math.min(1, Math.abs(y) * 5) : 0.024) * wave : 0
        const drape = folds ? (pleat ? 0.011 : 0.008) * sin(2 * a + 7 * y) : 0
        pts.push(w * sin(a) * (1 + gather), y + drape, z + d * cos(a) * (1 + gather))
        const c = new T.Color(col)
        if (folds) c.multiplyScalar(0.9 + gather * 4.57)
        rgb.push(c.r, c.g, c.b)
        if (i >= n) {
          const k = j === n - 1 ? i + 1 - n : i + 1
          idx.push(i - n, k - n, k, i - n, k, i)
        }
      }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    parts.push(geo)
  }

  // Pants on two separate joints. Pivot at hip y=.86; knees at .47.
  tailor(
    [
      [-0.417, 0.069, 0.072, 0.015, 0xc4bdbc],
      [-0.374, 0.075, 0.081, 0.021],
      [-0.343, 0.067, 0.068, 0.014, 0xaaa8a2],
      [-0.331, 0.075, 0.078, 0.019],
      [-0.267, 0.081, 0.076, 0.015, 0xc5c0c1],
      [-0.204, 0.092, 0.098, 0.009],
      [-0.124, 0.092, 0.104, -0.005],
      [-0.076, 0.085, 0.096, -0.006],
      [-0.051, 0.068, 0.075, -0.007],
      [0.036, 0.052, 0.051, 0.003, 0xb6b2ae],
    ],
    10,
    1,
  )
  // Close the trouser hem at the knee, visible when the shin is folded
  // back under a seated person's thigh.
  oval(0xd7d4cf, 0, -0.394, 0.016, 0.072, 0.067, 0.074, 8, 5)
  save('trousers')
  tailor(
    [
      [-0.386, 0.069, 0.072, 0.002, 0xaba5a2],
      [-0.356, 0.075, 0.078, 0.005],
      [-0.312, 0.064, 0.069, -0.004, 0xb7b3b3],
      [-0.189, 0.073, 0.078, -0.012],
      [-0.073, 0.066, 0.069, 0.002, 0xe4dfde],
      [-0.035, 0.073, 0.074, 0.003],
      [0.02, 0.072, 0.073, 0.005],
    ],
    8,
    1,
  )
  save('shin')
  oval(charcoal, 0, 0.069, 0.043, 0.073, 0.058, 0.142)
  oval(0x3d393a, 0, 0.097, 0.023, 0.071, 0.068, 0.101, 7, 4)
  oval(0x514d4a, 0, 0.023, 0.041, 0.076, 0.022, 0.141, 8, 4)
  for (const z of [0.079, 0.103])
    bar(0x89837b, 0, 0.143 - (z - 0.079) * 0.52, z, 0.067, 0.006, 0.006)
  save('shoe')
  // Layered folded pollera, a separate mesh so the hem follows the hip.
  tailor(
    [
      [-0.539, 0.307, 0.287, 0.004, 0xb1acaa],
      [-0.516, 0.331, 0.298, 0],
      [-0.499, 0.329, 0.299, 0, 0xe1d9bc],
      [-0.471, 0.326, 0.296, 0],
      [-0.466, 0.314, 0.286, 0, 0xaaa6a3],
      [-0.44, 0.317, 0.279, 0],
      [-0.367, 0.311, 0.261, 0],
      [-0.341, 0.313, 0.259, 0, 0xc4bfb9],
      [-0.321, 0.297, 0.255, 0],
      [-0.21, 0.251, 0.219, 0],
      [-0.074, 0.196, 0.173, 0],
      [0.069, 0.149, 0.128, 0],
    ],
    24,
    2,
  )
  save('skirt')
  // Fitted jacket, rolled waist and collar. The neutral cloth is tinted per instance.
  tailor(
    [
      [-0.054, 0.002, 0.002, 0, 0x605857],
      [-0.049, 0.181, 0.135, -0.014, 0xb7b6b6],
      [-0.022, 0.185, 0.139, -0.009],
      [-0.012, 0.182, 0.137, -0.008, 0xaaa8a7],
      [0.005, 0.186, 0.141, -0.005],
      [0.054, 0.176, 0.131, 0, 0xb5b3b0],
      [0.071, 0.188, 0.137, -0.006],
      [0.102, 0.181, 0.139, -0.006, 0xe7ded5],
      [0.14, 0.168, 0.129, 0, 0xc6c3c3],
      [0.211, 0.181, 0.132, 0.005],
      [0.256, 0.184, 0.133, 0.004, 0xe7dfdf],
      [0.336, 0.195, 0.142, 0.007],
      [0.393, 0.208, 0.137, 0.004],
      [0.462, 0.216, 0.121, -0.011],
      [0.503, 0.175, 0.106, -0.015],
      [0.536, 0.095, 0.081, -0.002, 0xb9b3b2],
      [0.568, 0.082, 0.079, 0],
    ],
    14,
    1,
  )
  for (const s of sides) {
    pipe(0x77716c, [s * 0.107, 0.072, 0.111], [s * 0.157, 0.158, 0.062], 0.009)
    pipe(0x999295, [s * 0.061, 0.521, 0.073], [s * 0.108, 0.464, 0.094], 0.008)
  }
  pipe(0x767578, [0, -0.031, 0.131], [0, 0.43, 0.146], 0.006)
  pipe(0xaca5a2, [0, 0.43, 0.146], [0, 0.516, 0.091], 0.006)
  save('jacket')
  // A high, folded collar and a separate woollen scarf, draped under the chin.
  tailor(
    [
      [0.418, 0.112, 0.143, 0, 0xc3babe],
      [0.45, 0.134, 0.144, 0],
      [0.474, 0.117, 0.134, 0, 0x99938a],
      [0.49, 0.141, 0.129, 0],
      [0.523, 0.143, 0.124, -0.008],
      [0.563, 0.119, 0.106, 0, 0xc2b9ad],
      [0.575, 0.068, 0.078, 0.001],
    ],
    12,
    1,
  )
  for (const s of sides) {
    const length = s > 0 ? 0.21 : 0.14
    pipe(white, [s * 0.051, 0.459, 0.114], [s * 0.064, 0.45 - length, 0.15], 0.036, 0.033, 6)
    pipe(
      0xaea492,
      [s * 0.064, 0.465 - length, 0.15],
      [s * 0.064, 0.443 - length, 0.15],
      0.034,
      0.033,
    )
    for (let i = -1; i <= 1; i++)
      pipe(
        0xe1d7d0,
        [s * 0.064 + i * 0.022, 0.445 - length, 0.15],
        [s * 0.064 + i * 0.021, 0.415 - length, 0.15],
        0.006,
        0.004,
        4,
      )
  }
  save('scarf')
  // Woven mantilla. Rows of alternating colours wrap around the shoulders.
  tailor(
    [
      [0.235, 0.224, 0.178, -0.013, 0x65535a],
      [0.249, 0.228, 0.17, -0.011, 0xdcc793],
      [0.256, 0.225, 0.17, -0.012, 0xffefdc],
      [0.268, 0.226, 0.171, -0.012, 0x685760],
      [0.291, 0.224, 0.171, -0.009, 0xffde99],
      [0.302, 0.221, 0.17, -0.008, 0x806456],
      [0.33, 0.221, 0.168, -0.009],
      [0.424, 0.245, 0.162, -0.004],
      [0.488, 0.221, 0.139, -0.01],
      [0.538, 0.144, 0.114, -0.005, 0xe9d1ae],
      [0.56, 0.08, 0.071, 0.011],
    ],
    14,
    1,
  )
  for (let j = 0; j < 18; j++) {
    const t = (j * PI) / 9,
      x = sin(t) * 0.219,
      z = cos(t) * 0.171
    pipe(
      white,
      [x, 0.248, z - 0.011],
      [1.04 * x, 0.196 + 0.012 * sin(5 * t), 1.02 * z - 0.012],
      0.007,
      0.005,
      4,
    )
  }
  save('shawl')
  // Hood on the back of a casual sweatshirt.
  oval(white, 0, 0.404, -0.106, 0.167, 0.124, 0.087, 9, 5)
  oval(0xaca5ad, 0, 0.484, -0.114, 0.144, 0.049, 0.086, 8, 4)
  for (const s of sides) pipe(0xded9cd, [s * 0.06, 0.493, 0.094], [s * 0.04, 0.326, 0.157], 0.005)
  save('hood')
  oval(white, 0.003, -0.028, 0, 0.081, 0.092, 0.087, 10, 7)
  tailor(
    [
      [-0.269, 0.062, 0.065, 0.031, 0x919090],
      [-0.235, 0.071, 0.067, 0.022],
      [-0.222, 0.062, 0.066, 0.017, 0xa69e97],
      [-0.203, 0.071, 0.073, 0.014],
      [-0.116, 0.073, 0.076, 0.012, 0xeee6db],
      [-0.028, 0.08, 0.084, 0],
    ],
    8,
    1,
  )
  oval(0xe5e0da, 0, -0.26, 0.031, 0.071, 0.073, 0.071, 10, 6)
  save('sleeve')
  tailor(
    [
      [-0.475, 0.049, 0.053, 0.11],
      [-0.44, 0.051, 0.054, 0.104, 0xaaa6a2],
      [-0.423, 0.06, 0.059, 0.098],
      [-0.363, 0.061, 0.061, 0.077, 0xdfdddd],
      [-0.294, 0.067, 0.072, 0.046],
      [-0.249, 0.064, 0.066, 0.026, 0x97938e],
    ],
    8,
    1,
  )
  pipe(0xb5b2b2, [0, -0.457, 0.108], [0, -0.49, 0.118], 0.049, 0.047)
  save('forearm')
  models.forearm.translate(0, 0.26, -0.031)
  // Wrist and cupped fingers. The palm continues inside the cuff even
  // with the forearm raised to talk, carry a bag or hold a tray.
  oval(skin, 0, -0.515, 0.133, 0.034, 0.058, 0.044, 8, 6)
  for (let j = 0; j < 4; j++) {
    const z = 0.102 + j * 0.021
    const end = -0.588 + 0.009 * Math.abs(j - 2)
    pipe(j % 2 ? 0xad694a : skin, [0.003, -0.539, z], [-0.007, end, z + 0.004], 0.012, 0.009, 5)
  }
  oval(0xb77450, 0.019, -0.518, 0.167, 0.017, 0.036, 0.018, 6, 4)
  save('hand')
  models.hand.translate(0, 0.26, -0.031)
  // Face surfaces, chin, brows, eyes and ears, collar coming up under the neck.
  pipe(0xaa6044, [0, -0.077, 0], [0, 0.084, 0], 0.062, 0.059, 8)
  tailor(
    [
      [-0.001, 0.024, 0.037, 0.041, 0x87543f],
      [0.013, 0.043, 0.058, 0.038, 0x985840],
      [0.034, 0.068, 0.079, 0.02, 0xa5684a],
      [0.071, 0.085, 0.088, 0.015, skin],
      [0.093, 0.093, 0.093, 0.014, 0xc7845c],
      [0.123, 0.095, 0.097, 0.012, 0xb87752],
      [0.148, 0.097, 0.098, 0.013, 0xc9865c],
      [0.188, 0.098, 0.096, 0.006, skin],
      [0.217, 0.081, 0.079, 0, skin],
    ],
    16,
  )
  oval(hair, 0, 0.202, -0.016, 0.111, 0.093, 0.109, 14, 8)
  oval(hair, 0, 0.144, -0.054, 0.103, 0.113, 0.081, 9, 6)
  pipe(0xb77350, [0, 0.142, 0.102], [0, 0.094, 0.12], 0.008, 0.014)
  oval(0xb77652, 0, 0.093, 0.119, 0.016, 0.012, 0.012, 7, 5)
  for (const s of sides) {
    oval(skin, s * 0.101, 0.099, 0, 0.015, 0.031, 0.019, 5, 4)
    oval(0xe5cab9, s * 0.035, 0.123, 0.102, 0.017, 0.006, 0.006, 7, 4)
    oval(dark, s * 0.035, 0.124, 0.106, 0.007, 0.006, 0.004, 7, 4)
    pipe(0x56352d, [s * 0.021, 0.128, 0.109], [s * 0.053, 0.127, 0.097], 0.0025, 0.002)
    oval(0xc77a53, s * 0.051, 0.101, 0.086, 0.024, 0.018, 0.015, 5, 3)
    pipe(0x3a2523, [s * 0.018, 0.143, 0.109], [s * 0.045, 0.146, 0.101], 0.004, 0.0038)
    pipe(0x3a2523, [s * 0.045, 0.146, 0.101], [s * 0.061, 0.141, 0.09], 0.0038, 0.001)
    oval(hair, s * 0.093, 0.169, -0.013, 0.018, 0.055, 0.065, 6, 4)
  }
  oval(0x834031, 0, 0.058, 0.103, 0.023, 0.0046, 0.006, 6, 4)
  oval(0xb56952, 0, 0.052, 0.102, 0.019, 0.004, 0.006, 6, 3)
  save('face')
  // Facial detail below a few pixels at normal walking FOV is replaced
  // with the same coloured silhouette. Larger groups share one draw.
  pipe(0xae684b, [0, -0.068, 0], [0, 0.046, 0], 0.058, 0.059)
  oval(skin, 0, 0.116, 0.014, 0.099, 0.129, 0.098, 9, 6)
  oval(hair, 0, 0.21, -0.014, 0.11, 0.084, 0.109, 9, 5)
  oval(hair, 0, 0.147, -0.058, 0.098, 0.113, 0.076, 7, 4)
  for (const s of sides) bar(dark, s * 0.037, 0.123, 0.105, 0.021, 0.009, 0.009)
  save('midFace')
  oval(skin, 0, -0.271, 0.105, 0.037, 0.071, 0.046, 6, 4)
  save('midHand')
  for (const s of sides) {
    oval(0x251f24, s * 0.043, 0.127, 0.113, 0.04, 0.026, 0.012, 7, 4)
    bar(0x352825, s * 0.085, 0.133, 0.055, 0.009, 0.009, 0.113)
  }
  bar(0x352825, 0, 0.135, 0.116, 0.042, 0.007, 0.008)
  save('glasses')
  // Hairstyles, work caps, felt bowler.
  oval(hair, 0, 0.147, -0.096, 0.117, 0.142, 0.075)
  oval(hair, 0, 0.038, -0.093, 0.133, 0.163, 0.073)
  for (const s of sides) {
    oval(hair, s * 0.091, 0.147, 0.029, 0.026, 0.111, 0.05, 7, 4)
    oval(0xd7b25a, s * 0.104, 0.058, 0.012, 0.008, 0.018, 0.008, 5, 4)
    oval(hair, s * 0.093, -0.042, -0.077, 0.042, 0.152, 0.049, 7, 4)
  }
  save('longHair')
  for (const s of sides) {
    pipe(hair, [s * 0.069, 0.135, -0.081], [s * 0.098, -0.198, -0.17], 0.041, 0.016)
    for (let i = 0; i < 8; i++)
      oval(
        i % 2 ? 0x221915 : 0x302220,
        s * (0.071 + 0.004 * i),
        0.08 - 0.038 * i,
        -0.105 - 0.011 * i,
        0.03 - 0.0014 * i,
        0.031,
        0.027,
        5,
        3,
      )
    pipe(0x9d5358, [s * 0.098, -0.194, -0.169], [s * 0.103, -0.217, -0.172], 0.019)
  }
  save('braids')
  oval(white, 0, 0.22, -0.014, 0.124, 0.112, 0.127, 9, 5)
  pipe(0xd4d1c8, [0, 0.178, -0.014], [0, 0.223, -0.014], 0.129, 0.127, 10)
  pipe(0x736c68, [0, 0.198, -0.014], [0, 0.204, -0.014], 0.13, 0.13, 10)
  save('knit')
  oval(white, 0, 0.226, -0.006, 0.119, 0.081, 0.121)
  oval(0xe2dddd, 0, 0.201, 0.111, 0.104, 0.013, 0.099)
  bar(0xa5a2a2, 0, 0.244, 0.109, 0.054, 0.025, 0.008)
  save('cap')
  oval(0x413234, 0, 0.219, -0.014, 0.188, 0.023, 0.194, 12, 4)
  oval(0x392d2e, 0, 0.279, -0.018, 0.126, 0.118, 0.131, 10, 6)
  pipe(0x654344, [0, 0.236, -0.013], [0, 0.263, -0.013], 0.121, 0.126, 12)
  save('felt')
  // Shoulder satchel on the right hip.
  bar(0x32272a, 0, -0.036, 0, 0.119, 0.186, 0.249)
  bar(0x433536, 0, 0.024, 0, 0.127, 0.089, 0.259)
  bar(0xb99f72, 0.066, -0.005, 0, 0.012, 0.022, 0.043)
  for (const s of sides) pipe(0x2f2524, [0, 0.042, s * 0.083], [-0.052, 0.411, s * 0.037], 0.012)
  save('satchel')
  oval(white, 0, 0.285, -0.151, 0.173, 0.241, 0.112, 10, 6)
  oval(0xc9c1bd, 0, 0.211, -0.229, 0.135, 0.112, 0.069)
  bar(0x634230, 0, 0.255, -0.292, 0.161, 0.012, 0.008)
  for (const s of sides) pipe(0x332729, [s * 0.112, 0.204, 0.101], [s * 0.135, 0.496, 0.076], 0.021)
  save('rucksack')
  // Groceries packed in a fabric tote. The handles pivot at the hand.
  tailor(
    [
      [-0.419, 0.001, 0.001, 0, 0x92857b],
      [-0.412, 0.097, 0.143, 0, 0xa09a96],
      [-0.393, 0.104, 0.146, 0],
      [-0.206, 0.099, 0.151, 0],
      [-0.174, 0.09, 0.139, 0, 0xefe5db],
      [-0.169, 0.093, 0.143, 0, 0xb6ada3],
    ],
    8,
    1,
  )
  for (const s of sides)
    for (const j of sides)
      pipe(0xb1a391, [s * 0.064, -0.171, j * 0.088], [s * 0.011, 0, 0], 0.01, 0.007, 4)
  oval(0xb6b88d, 0, -0.183, 0.031, 0.075, 0.057, 0.104, 6, 4)
  save('tote')
  // Market goods are separate instances, reused by both rows of stalls.
  // The gathered fabric of an aguayo tightens at the shoulders and the knot.
  const weave = [0xc42051, 0xf09130, 0xffc55b, 0x8b254d, 0x493869, 0x218289, 0xe0caa4, 0xad273e]
  const bundle = []
  for (let i = 0; i <= 27; i++) {
    const t = i / 27,
      radius = Math.pow(sin(PI * t), 0.54)
    bundle.push([
      -0.055 + 0.609 * t,
      0.261 * radius,
      0.209 * radius,
      -0.204 - 0.031 * t,
      weave[i % weave.length],
    ])
  }
  tailor(bundle, 12, 1)
  for (const s of sides) {
    pipe(0x8c2446, [s * 0.189, 0.317, -0.277], [s * 0.165, 0.514, -0.034], 0.078, 0.047)
    pipe(0xc73653, [s * 0.165, 0.514, -0.034], [s * 0.14, 0.493, 0.09], 0.047, 0.045)
    pipe(0xc6374d, [s * 0.14, 0.493, 0.09], [0, 0.365, 0.158], 0.045, 0.048)
    pipe(0xf2b44f, [s * 0.14, 0.505, 0.133], [0, 0.377, 0.196], 0.009)
  }
  oval(0xba1d42, 0, 0.35, 0.185, 0.056, 0.051, 0.053, 7, 4)
  save('aguayo')
  // Broad rolled brim and ribbon of a felt sun hat.
  tailor(
    [
      [0.181, 0.09, 0.11, 0],
      [0.179, 0.221, 0.222, -0.006],
      [0.191, 0.228, 0.227, -0.006],
      [0.204, 0.137, 0.148, -0.012],
      [0.217, 0.134, 0.143, -0.011, 0x5d5553],
      [0.239, 0.128, 0.139, -0.01, 0x5e4b48],
      [0.246, 0.127, 0.139, -0.01],
      [0.304, 0.116, 0.123, -0.019],
      [0.317, 0.109, 0.115, -0.021],
      [0.325, 0.002, 0.002, -0.019],
    ],
    16,
    1,
  )
  save('sunhat')
  // A work apron worn over the pollera. The hem spreads with the pleats.
  for (const s of sides) {
    pipe(white, [s * 0.073, 0.391, 0.144], [s * 0.103, 0.509, 0.047], 0.017)
    pipe(0xd4d2ce, [s * 0.188, 0.09, -0.029], [s * 0.172, 0.088, 0.075], 0.019)
  }
  bar(white, 0, 0.266, 0.145, 0.249, 0.343, 0.028)
  bar(0xc2c8cb, 0, 0.332, 0.162, 0.133, 0.083, 0.012)
  for (let j = -4; j <= 4; j++) {
    const a = j * 0.174,
      x = sin(a),
      z = cos(a)
    const swatch = new T.BoxGeometry(0.052, 0.366, 0.017)
    swatch.rotateX(-0.348).rotateY(a)
    add(swatch, j % 2 ? white : 0xe0dddd, 0.236 * x, -0.071, 0.242 * z)
  }
  save('apron')
  // Bulky woven shopping bag with a checked pattern and two carrying loops.
  for (const s of sides) {
    for (const j of sides)
      pipe(0xebe0c8, [s * 0.075, -0.156, j * 0.105], [s * 0.021, 0.005, 0], 0.012, 0.008, 4)
    for (let i = -3; i <= 3; i++)
      bar(i % 2 ? 0xe5d2bf : 0xa93751, s * 0.108, -0.324, i * 0.051, 0.014, 0.34, 0.026)
    for (let i = 0; i < 6; i++)
      bar(i % 2 ? 0xae2827 : 0x495993, s * 0.115, -0.174 - i * 0.059, 0, 0.008, 0.016, 0.359)
    for (let i = -2; i <= 2; i++)
      bar(i % 2 ? 0x555394 : 0xad4055, i * 0.046, -0.32, s * 0.179, 0.021, 0.341, 0.008)
  }
  bar(0xe6cfbb, 0, -0.321, 0, 0.213, 0.341, 0.351)
  oval(0x688633, 0, -0.166, 0.07, 0.093, 0.096, 0.081, 6, 4)
  for (const s of sides) oval(0xe29637, 0.04 * s, -0.16, -0.049, 0.052, 0.047, 0.063, 6, 4)
  save('marketBag')
  // A flat basket of fruit, pivoted just below the vendor's hand.
  tailor(
    [
      [-0.15, 0.013, 0.013, 0],
      [-0.144, 0.137, 0.137, 0, 0x76482f],
      [-0.105, 0.165, 0.165, 0, 0xc08a54],
      [-0.089, 0.18, 0.18, 0, 0x89583b],
      [-0.064, 0.196, 0.196, 0, 0xdfad65],
      [-0.04, 0.204, 0.204, 0, 0x78482f],
      [-0.03, 0.202, 0.202, 0, 0xe6b773],
    ],
    12,
  )
  for (let k = 0; k < 10; k++) {
    const t = (k * PI) / 5
    oval(
      [0xffba33, 0xbd3732, 0xacc645][k % 3],
      sin(t) * 0.136,
      -0.026,
      cos(t) * 0.136,
      0.043,
      0.043,
      0.044,
      6,
      4,
    )
  }
  for (let k = 0; k < 5; k++)
    oval(
      k % 2 ? 0xa7b051 : 0xe47c29,
      sin(k * 1.257) * 0.067,
      0.022,
      cos(k * 1.257) * 0.067,
      0.045,
      0.048,
      0.046,
      6,
      4,
    )
  oval(0xf5a82b, 0, 0.027, 0, 0.051, 0.048, 0.048, 6, 4)
  save('basket')
  for (let i = 0; i < 7; i++) {
    const x = sin(i * 2.4) * 0.094,
      z = cos(i * 2.4) * 0.081,
      y = 0.321 + 0.027 * sin(i * 1.84)
    pipe(0x527832, [0, -0.075, 0], [x, y, z], 0.005, 0.006, 4)
    oval(0x618032, x * 0.71, 0.214, z * 0.77, 0.032, 0.07, 0.038, 5, 3)
    oval([0xec3a56, 0xffb024, 0xffd4c7][i % 3], x, y, z, 0.046, 0.047, 0.046, 6, 4)
    oval(0xffc143, x, y + 0.041, z, 0.021, 0.012, 0.021, 5, 3)
  }
  pipe(0xdab177, [0, 0.029, 0], [0, 0.121, 0], 0.022, 0.052)
  save('flowers')
  bar(0xb79664, 0, 0.371, 0, 0.331, 0.051, 0.324)
  for (const s of sides)
    for (const k of sides) {
      pipe(0x69503d, [s * 0.114, 0.36, k * 0.105], [s * 0.156, 0.014, k * 0.15], 0.023, 0.02, 5)
    }
  for (const s of sides) bar(0x84563c, 0, 0.122, s * 0.14, 0.271, 0.032, 0.027)
  save('stool')
  // Two-wheel pushcarts at the open-air stalls on Avenida 6 de Agosto.
  // Their local +Z faces the shopper. All parts share the vendor's transform.
  bar(0x274861, 0, 0.574, 0.754, 1.206, 0.512, 0.656)
  bar(0x4982a3, 0, 0.622, 0.76, 1.245, 0.392, 0.672)
  bar(0xeac892, 0, 0.845, 0.755, 1.298, 0.066, 0.736)
  bar(0x292f35, 0, 0.243, 0.767, 1.486, 0.053, 0.065)
  for (const s of sides) {
    const x = s * 0.667
    pipe(0x25242a, [x - 0.042, 0.226, 0.761], [x + 0.042, 0.226, 0.761], 0.224, 0.224, 12)
    pipe(0xd8d2b9, [x - 0.046, 0.226, 0.761], [x + 0.046, 0.226, 0.761], 0.158, 0.158, 12)
    pipe(0x625b52, [x - 0.053, 0.226, 0.761], [x + 0.054, 0.226, 0.761], 0.063, 0.063, 8)
    bar(0x375671, x * 0.91, 0.81, 0.284, 0.029, 0.034, 0.591)
    bar(0x32363a, x * 0.91, 0.373, 0.42, 0.027, 0.733, 0.038)
    bar(0x5d483b, x * 0.899, 0.936, 0.75, 0.034, 0.128, 0.681)
  }
  for (const d of [0.428, 1.075]) bar(0xba8a59, 0, 0.947, d, 1.19, 0.125, 0.036)
  for (let i = -4; i <= 4; i++)
    for (let j = 0; j < 4; j++) {
      const x = i * 0.133,
        z = 0.489 + j * 0.162
      oval(
        [0xe6c447, 0xca3036, 0x72852c][Math.floor((i + 4) / 3)],
        x,
        0.994 + sin(i * 4 + j) * 0.018,
        z,
        0.078,
        0.075,
        0.076,
        5,
        3,
      )
    }
  save('fruitCart')
  for (const s of sides) bar(0xa6a095, 0.587 * s, 1.573, 0.51, 0.032, 1.531, 0.031)
  for (let j = 0; j < 8; j++) {
    const x = (j - 3.5) * 0.222
    const tint = j % 2 ? 0xf3e7d7 : 0xf6c49e
    for (const s of sides) {
      const panel = new T.BoxGeometry(0.225, 0.036, 0.882).rotateX(s * 0.263)
      add(panel, tint, x, 2.283, 0.665 + s * 0.416)
      bar(tint, x, 2.115, 0.665 + s * 0.837, 0.223, 0.153, 0.027)
    }
  }
  save('cartCanopy')
  mierDetails({ oval, bar, pipe, tailor, save })
  bar(0x202027, 0, 0.017, 0, 0.078, 0.148, 0.014)
  bar(0x748c98, 0, 0.018, -0.007, 0.069, 0.129, 0.003)
  oval(0x06070c, 0.024, 0.074, 0.008, 0.008, 0.008, 0.002, 5, 3)
  save('phone')
  for (const s of sides) {
    bar(0xe8dfc7, s * 0.093, 0, 0, 0.186, 0.237, 0.007)
    bar(0x4b5757, s * 0.093, 0.079, 0.004, 0.154, 0.026, 0.004)
    bar(s < 0 ? 0x8a5c4e : 0x6f7a67, s * 0.134, 0.019, 0.004, 0.07, 0.069, 0.004)
    for (let l = 0; l < 9; l++) {
      const short = l < 5
      bar(
        0x716b65,
        s * (short ? 0.052 : 0.093),
        0.049 - 0.017 * l,
        0.004,
        short ? 0.071 : 0.154,
        0.005,
        0.004,
      )
    }
  }
  save('paper')
  // Distant seated silhouettes stay on the seat when detail is reduced.
  for (const s of sides) {
    pipe(0x403d44, [s * 0.105, 0.51, 0], [s * 0.105, 0.462, 0.402], 0.093, 0.076, 5)
    pipe(0x342d34, [s * 0.105, 0.459, 0.402], [s * 0.105, 0.041, 0.382], 0.073, 0.053, 5)
    pipe(white, [s * 0.183, 0.89, 0.094], [s * 0.21, 0.576, 0.311], 0.083, 0.056, 5)
  }
  pipe(white, [0, 0.484, 0], [0, 0.968, 0.114], 0.174, 0.206, 7)
  save('farBench')
  // The lighter silhouettes keep their skin, hair and garment colours,
  // and still swing their legs as they go down the street.
  oval(0xca8468, 0, 0.101, 0.018, 0.098, 0.153, 0.119, 6, 4)
  oval(hair, 0, 0.171, -0.028, 0.123, 0.119, 0.13, 6, 4)
  save('farHead')
  pipe(white, [0, 0.791, 0], [0, 1.311, 0], 0.177, 0.212, 8)
  pipe(white, [0, 1.307, 0], [0, 1.399, 0], 0.212, 0.091, 8)
  for (const s of sides) {
    pipe(white, [s * 0.178, 1.314, 0], [s * 0.225, 1.041, 0.018], 0.084, 0.064, 5)
    pipe(
      white,
      [s * 0.225, 1.041, 0.018],
      [s * 0.216, 0.846 + 0.061 * s, 0.194 + 0.085 * s],
      0.064,
      0.05,
      5,
    )
  }
  save('far')
  pipe(white, [0, -0.803, 0], [0, 0.01, 0], 0.058, 0.1, 6)
  oval(0x383238, 0, -0.802, 0.046, 0.075, 0.065, 0.138, 5, 3)
  save('farLeg')
  pipe(white, [0, 0.36, 0], [0, 0.884, 0], 0.328, 0.158, 12)
  save('farSkirt')
  return models
}

function locations(city, landmarks) {
  let r = random(64116)
  const people = []
  const walks = data.blocks
    .filter(([type]) => !type)
    .map(([, shell, ...holes]) => {
      const xs = shell.map((p) => p[0]),
        zs = shell.map((p) => p[1])
      return {
        shell,
        holes,
        minX: Math.min(...xs),
        maxX: Math.max(...xs),
        minZ: Math.min(...zs),
        maxZ: Math.max(...zs),
      }
    })
  function inside(x, z, ring) {
    let hit = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [u, v] = ring[i],
        [a, b] = ring[j]
      if (v > z !== b > z && x < ((a - u) * (z - v)) / (b - v) + u) hit = !hit
    }
    return hit
  }
  function onWalk(x, z) {
    for (const b of walks) {
      if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) continue
      if (inside(x, z, b.shell) && !b.holes.some((h) => inside(x, z, h))) return true
    }
    return false
  }
  const pick = (list) => list[Math.floor(r() * list.length)]
  function add(x, y, z, yaw, opt = {}) {
    const woman = opt.woman ?? r() < 0.51
    const skirt = woman && (opt.skirt ?? r() < 0.208)
    const bag = woman && (opt.bag ?? r() < 0.54)
    people.push({
      local: !!opt.local,
      lean: 0,
      rate: 1.43,
      trim: 0x824138,
      x,
      y,
      z,
      yaw,
      woman,
      skirt,
      bag,
      pack: !bag && !skirt && r() < 0.215,
      cap: !woman && r() < 0.38,
      h: opt.h ?? (woman ? 0.907 : 0.956) + r() * 0.127,
      width: 0.888 + r() * 0.178,
      shade: opt.jacket ?? pick(fabrics),
      pants:
        opt.pants ??
        pick([0x263045, 0x262427, 0x282a34, 0x454751, 0x303743, 0x37455d, 0x334f6b, 0x1a1b22]),
      skin: pick([0xffebe3, 0xc7aea4, 0xf5eee4, 0xfff4ed, 0xebdbd3]),
      accessory: pick([0x4b372c, 0x382f35, 0x243042, 0x4d4448]),
      phase: 2 * PI * r(),
      reach: opt.reach ?? 0,
      speed: 0.667 + r() * 0.396,
      shopping: !!opt.shopping,
    })
  }
  function open(x, z, checkWalk = true) {
    if (city.blocked(x, z) || (checkWalk && !onWalk(x, z))) return false
    if (landmarks?.obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.398) ** 2))
      return false
    return true
  }
  // Continue up Adolfo Mier beyond the turn into Montes. Allocate each
  // outfit in the usual order, before styling the group at this crossing.
  const mierGroup = []
  for (const [index, [m, d, angle, jacket, road]] of mierLocations.entries()) {
    const base = Math.min(m, 2289),
      extra = m - base,
      p = sample(base),
      u = cos(p.yaw),
      v = sin(p.yaw)
    const woman = index < 3 || index === 5 || index === 9 || index === 11 || index === 12
    add(
      p.x + d * u + v * extra,
      road ? 0.005 : 0.116,
      p.z - d * v + u * extra,
      p.yaw + (angle ?? (r() < 0.51 ? PI : 0)),
      {
        woman: index < 14 ? woman : undefined,
        skirt: index < 3 ? false : undefined,
        bag: index === 0 ? true : index === 2 ? false : undefined,
        jacket: index < 14 ? jacket : undefined,
        pants: index === 0 ? 0x211b23 : undefined,
        h: index === 0 ? 1.021 : index === 1 ? 0.975 : undefined,
      },
    )
    mierGroup.push(people.at(-1))
  }
  // Keep people and their entire walking path on a real sidewalk. Clear both
  // shoulders, including the turns, against buildings and landmark obstacles.
  for (const side of sides)
    for (let m = 5 + r() * 11; m < 2829;) {
      const shopping = m > 1440 && m < 2695
      const sec = profileAt(m),
        p = sample(m),
        u = cos(p.yaw),
        v = sin(p.yaw)
      const gap = (shopping ? 3.35 : 9.8) + (shopping ? 7 : 19) * r()
      const skip = (m > 2269 && m < 2295) || (m < 174 && side === -1)
      if (!skip) {
        const curb = side === 1 ? sec.left : sec.right
        for (const margin of [0.693 + r() * 0.223, 1.204, 0.499, 1.59]) {
          const d = (curb + margin) * side
          const x = p.x + d * u,
            z = p.z - d * v
          const fits = (t) =>
            open(x + t * v, z + t * u) &&
            open(x + t * v - u * 0.269, z + t * u + v * 0.269) &&
            open(x + t * v + u * 0.269, z + t * u - v * 0.269)
          if (!fits(0)) continue
          let reach = 0
          const pair = r() < (shopping ? 0.36 : 0.23) && fits(0.923)
          if (!pair && gap > 6 && r() < 0.55) {
            const end = Math.min(0.337 * gap, shopping ? 2.365 : 5.73)
            for (let t = 0.68; t < end && fits(t) && fits(-t); t += 0.68) reach = t
            if (reach < 1.21) reach = 0
          }
          const ang = reach ? 0 : pair ? -0.35 * side : -side * (0.38 + r() * 2.417)
          add(x, 0.116, z, p.yaw + ang, { reach })
          if (pair) add(x + 0.923 * v, 0.116, z + 0.923 * u, p.yaw + PI + 0.376 * side)
          break
        }
      }
      m += gap
    }
  // Standing groups at the forecourt and along the Civic Avenue margins.
  for (let m = 2857; m < 2939; m += 8 + r() * 11) {
    const p = sample(m)
    for (const d of [-8.43, 8.59]) {
      const x = p.x + d * cos(p.yaw),
        z = p.z - d * sin(p.yaw)
      if (open(x, z, false)) add(x, 0.042, z, p.yaw - Math.sign(d) * 1.57)
    }
  }
  const temple = project([-17.967477, -67.118897])
  for (const [u, v] of [
    [-15, 15],
    [-14, 15],
    [-8, 11],
    [12, 16],
    [12.79, 16],
    [16, 24],
    [13, 9],
    [13.8, 9],
    [-9, 26],
    [-8.11, 26],
    [-6, 18],
    [7, 25],
  ]) {
    const x = temple.x + u * cos(1.813) + v * sin(1.813),
      z = temple.z - u * sin(1.813) + v * cos(1.813)
    if (open(x, z, false) && !landmarks?.church.blocked(x, z))
      add(x, 0.039, z, 1.813 + PI + r() - 0.5)
  }
  // A second pedestrian stream occupies the edges of Bolívar where the
  // display tables already fill the sidewalk. Keep the central path open.
  function shopper(m, d, reach, angle, basket) {
    const p = sample(m),
      u = cos(p.yaw),
      v = sin(p.yaw)
    const x = p.x + d * u,
      z = p.z - d * v
    if (people.some((q) => (x - q.x) ** 2 + (z - q.z) ** 2 < (0.87 + reach + q.reach) ** 2)) return
    const walk = onWalk(x, z)
    for (const t of [-reach, 0, reach]) {
      const X = x + v * t,
        Z = z + u * t
      if (!open(X, Z, false) || onWalk(X, Z) !== walk || landmarks?.plaza.blocked(X, Z)) return
    }
    const woman = r() < 0.62
    const skirt = woman && r() < (m < 1600 ? 0.49 : 0.235)
    add(x, walk ? 0.116 : 0.005, z, p.yaw + angle, {
      shopping: basket,
      woman,
      skirt,
      reach,
      pants: skirt ? pick([0x344462, 0x5f2f46, 0x2e574d, 0x564352, 0x293643]) : undefined,
      jacket: pick([...fabrics, 0x9a4747, 0xceb584, 0x91a6be, 0x536c5d, 0x89425c]),
    })
  }
  for (const side of sides) {
    for (let m = 1503 + r() * 3; m < 1594; m += 2.72 + r() * 2.85) {
      const d = side > 0 ? 1.895 + r() * 0.791 : -7.113 - r() * 0.983
      shopper(m, d, 0, side * (0.56 + r() * 2.03), true)
      if (r() > 0.64) shopper(m + 1.08, d - 0.178 * side, 0, side * 2.36, true)
    }
    for (let m = 1611 + r() * 6; m < 1696; m += 3.11 + r() * 2.66) {
      shopper(m, side * (2.68 + 0.238 * r()), 0, side * (0.28 + 2.48 * r()), true)
    }
    for (let m = 2117 + r() * 4; m < 2191; m += 2.41 + 2.17 * r()) {
      const d = side * (side > 0 ? 7.715 + r() * 0.966 : 6.754 + r() * 0.156)
      const p = sample(m)
      if (onWalk(p.x + cos(p.yaw) * d, p.z - sin(p.yaw) * d))
        shopper(m, d, 0, -side * (0.45 + 2.42 * r()), r() > 0.48)
    }
  }
  // Pairs approaching or leaving the open market aisle, with room to pass.
  for (let m = 1504; m < 1590; m += 7.63 + r() * 3.1) {
    shopper(m, -3.631 - r() * 1.21, 1.91 + r() * 0.751, 0, true)
    if (r() > 0.45) shopper(m + 1.42, -5.64, 0, 0.835, true)
  }
  // Walk beside the stalls and cross to the park from the side-street gap.
  // These are kept well clear of the central camera line and the parked vans.
  for (let m = 1507; m < 1591; m += 12.1 + r() * 3.5)
    shopper(m, -1.533 - 0.47 * r(), 2.511 + r() * 0.63, 0, true)
  for (const [m, d, angle] of [
    [2115, -4.62, 1.74],
    [2115.73, -3.89, 1.34],
    [2137.48, -5.49, 1.45],
    [2139.8, -3.79, 1.55],
    [2140.14, -2.92, 1.24],
    [2146.04, -4.47, -1.382],
    [2147.29, -5.1, -1.028],
    [2166.6, -5.59, 2.69],
    [2170.05, -5.29, -1.08],
    [2181.49, -5.53, 0.26],
    [2182.34, -5.25, 2.18],
    [2184.26, -2.58, 1.62],
  ])
    shopper(m, d, 0, angle, true)
  // Groups on the kerbs of Mier and Montes, clear of the diagonal entry.
  for (const [X, Z, yaw, jacket] of [
    [-1049.3, 1140.09, 0.84, 0x364550],
    [-1049.88, 1139.83, 1.72, 0x333238],
    [-1055.03, 1138.4, 1.01, 0x684e4b],
    [-1056.95, 1137.5, -1.94, 0x294152],
    [-1058.8, 1136.95, 1.12, 0x707765],
    [-1063.1, 1135.65, -1.69, 0x48373b],
    [-1039.24, 1130.22, 1.57, 0x354765],
    [-1039.04, 1129.67, 0.72, 0x483735],
    [-1038.61, 1128.59, 0.83, 0x2f3644],
    [-1037.83, 1125.84, 2.34, 0x383738],
  ]) {
    const [x, z] = seguirTrazado(X, Z)
    if (open(x, z, false)) add(x, 0.116, z, yaw, { jacket, bag: false, skirt: false })
  }
  // The original stream is resolved before adding any market detail. Its
  // pseudo-random choices on the other blocks must remain exactly the same.
  const originalStream = r
  r = random(548317)
  const trading = []
  for (const p of people) {
    if (p.x < -583 || p.x > -383) continue
    const { meter } = nearest(p.x, p.z)
    if (meter < 1490 || meter >= 1690) continue
    const q = sample(meter)
    const d = (p.x - q.x) * cos(q.yaw) - (p.z - q.z) * sin(q.yaw)
    p.market = { meter, d }
    // The corner counter is modelled in pagador.js, outside the building footprint.
    if (meter > 1683.12 && meter < 1686.31 && d > 3.34) p.market.replaced = true
    if (meter > 1683.28 && meter < 1686.62 && d < -2.48) p.market.replaced = true
    if (meter > 1685.78 && meter < 1690 && Math.abs(d) < 3.46) p.market.replaced = true
    if (p.market.replaced) continue
    trading.push(p)
  }
  // The shopkeepers face the customers, who face the produce. Walking
  // companions stay in their own narrow lane, away from the parade axis.
  function atMarket(m, d, angle, activity, jacket, hat, reach = 0) {
    const q = sample(m),
      u = cos(q.yaw),
      v = sin(q.yaw)
    const x = q.x + u * d,
      z = q.z - v * d
    const walk = onWalk(x, z)
    if (!open(x, z, false)) return
    for (const t of [-reach, reach])
      if (onWalk(x + t * v, z + t * u) !== walk || !open(x + t * v, z + t * u, false)) return
    if (
      trading.some((p) => {
        if (activity === 'turn' && p.market.activity === 'turn' && Math.abs(d - p.market.d) > 0.83)
          return false
        return Math.hypot(x - p.x, z - p.z) < 0.795 + p.reach + reach
      })
    )
      return
    add(x, walk ? 0.116 : 0.005, z, q.yaw + angle, {
      woman: activity !== 'porter',
      bag: false,
      skirt: ['sell', 'florist', 'carry'].includes(activity),
      jacket,
      reach,
      shopping: true,
    })
    const person = people.at(-1)
    person.market = { meter: m, d, activity, hat }
    trading.push(person)
  }
  // Approach from the tracks, the first florist, and the two edges of Pagador.
  atMarket(1496.66, 1.864, 1.77, 'carry', 0x353336, 0xd85c83)
  atMarket(1496.93, 2.856, -1.48, 'choose', 0x726345)
  atMarket(1499.53, 1.87, -0.884, 'sell', 0x327788, 0xf4deb1)
  atMarket(1500.4, 1.366, 2.197, 'choose', 0x3c4d58)
  atMarket(1501.9, 1.762, -1.679, 'florist', 0x24465c, 0xe3c783)
  atMarket(1502.24, -6.898, 0.878, 'carry', 0x8a3850)
  atMarket(1501.14, -6.81, 1.87, 'porter', 0x534845)
  atMarket(1497.69, -7.256, 1.8, 'sell', 0x656858, 0xd6c6a2)
  atMarket(1681.17, -2.38, PI, 'turn', 0xdddedd, null, 0.437)
  atMarket(1678.54, -2.963, PI, 'turn', 0x3b3233, null, 0.393)
  atMarket(1682.01, 2.511, PI, 'turn', 0xd78796, null, 0.437)
  atMarket(1689.12, 3.366, 2.92, 'turn', 0x292633)
  atMarket(1683.73, 2.773, 1.11, 'sell', 0x254669, 0xe7ca92)
  atMarket(1686.75, -5.641, -2.724, 'seated', 0x455a78)
  atMarket(1686.86, -7.344, -3.0, 'porter', 0x8c3833)
  atMarket(1685.97, -3.904, 2.71, 'chat', 0x212b45)
  for (const side of sides) {
    for (let m = 1506; m < 1592; m += 6.66 + 3.53 * r()) {
      const d = side > 0 ? 2.519 : -8.147
      atMarket(
        m,
        d,
        -side * 1.72,
        m < 1523 ? 'florist' : 'sell',
        pick([0xa33c51, 0x4e5c58, 0x324777, 0x276c79, 0x675058]),
        r() < 0.64 ? pick([0xead4a6, 0xd66a79, 0x92aac2]) : null,
      )
      atMarket(m + 0.453, d - side * 1.105, side * 1.894, 'choose', pick(fabrics))
    }
    for (let m = 1613; m < 1681; m += 7.8 + 3.86 * r()) {
      atMarket(
        m,
        side * 2.805,
        -side * 1.28,
        side < 0 ? 'sell' : 'carry',
        pick(fabrics),
        r() < 0.36 ? 0xc1ab82 : null,
      )
    }
  }
  // De Velasco Galvarro a Pagador la calzada real es más ancha que la de los
  // puestos del mercado: compradores y vendedoras siguen a los bancos.
  for (const p of people) {
    if (p.x < -588 || p.x > -495) continue
    const { meter, dist } = nearest(p.x, p.z)
    if (meter < 1604 || meter > 1695 || dist < 2.3 || dist > 3.46 || onWalk(p.x, p.z)) continue
    const q = sample(meter), k = 0.75 / dist
    p.x += (p.x - q.x) * k
    p.z += (p.z - q.z) * k
    if (p.market) p.market.d *= 1 + k
  }
  r = originalStream
  for (const p of people) {
    p.knit = !p.cap && !p.skirt && r() < 0.19
    p.scarf = !p.skirt && (p.knit || r() < 0.228)
    p.hood = !p.skirt && !p.pack && !p.scarf && r() < 0.408
    p.tote = p.shopping && r() < 0.66
    p.trim = pick([0x7e3042, 0xc09b65, 0x40646c, 0x313342, 0xa65643, 0x9d6653, 0x45739a])
    p.bagColor = pick([0xe1c294, 0xd1d4bb, 0x608e78, 0x9eb5a8, 0xc88767])
    p.lean = (r() - 0.5) * 0.135
    p.rate = 1.18 + 0.51 * r()
  }
  for (const p of trading) {
    const { meter: m, d, activity, hat } = p.market
    const q = sample(m),
      side = Math.sign(d)
    const busy = m < 1597
    const vendor = !p.reach && p.woman && (m < 1600 || side < 0) && r() < (busy ? 0.45 : 0.32)
    p.action =
      activity ??
      (vendor
        ? m < 1522
          ? 'florist'
          : 'sell'
        : p.reach
          ? p.woman
            ? 'carry'
            : 'porter'
          : r() < 0.49
            ? 'choose'
            : 'chat')
    const selling = p.action === 'sell' || p.action === 'florist'
    if (selling) {
      p.displayGoods = !!activity || p.phase > 2.36
      p.skirt = true
      p.pack = p.hood = p.bag = p.tote = p.scarf = p.knit = false
      p.apron = pick([0xb3d7ce, 0x8ba9c8, 0x557698, 0xf5eacb, 0x5b9297, 0xc3a4a7])
      p.pants = pick([0x3d3a5e, 0x64384f, 0x34544e, 0x48414e, 0x254260, 0x7b5249])
      if (!activity) p.yaw = q.yaw - side * (1.18 + r() * 0.834)
      p.width = 1.008 + r() * 0.16
    }
    if (p.action === 'turn') p.tote = p.hood = false
    if (p.action === 'choose') {
      if (!p.reach && !activity) p.yaw = q.yaw + side * (0.884 + r() * 1.53)
      p.tote = true
      p.bag = false
    }
    p.sunhat =
      hat ?? (p.skirt && r() < 0.44 ? pick([0xefd39f, 0xb69e78, 0xad7281, 0xded8b9]) : null)
    p.wrap = p.action === 'carry' || (p.skirt && !selling && r() < 0.47)
    if (p.wrap) {
      p.pack = p.bag = p.hood = false
      p.wrapTone = pick([0xfffbf6, 0xf79ebb, 0xadbef3, 0xffcc96])
    }
    p.checked = p.tote && r() < 0.53
    p.nod = 0.7 + 0.6 * r()
    if (p.action === 'seated') p.tote = p.wrap = p.cap = p.bag = p.hood = p.pack = p.scarf = false
  }
  // The north avenue is nearly empty beside the freight yard. Pedestrians
  // cluster at stops, schools and shop entrances, then at the open market.
  // Only append here so the seeded outfits elsewhere stay unchanged.
  r = random(496692)
  function avenue(m, d, activity = 'chat', reach = 0) {
    const q = sample(m),
      u = cos(q.yaw),
      v = sin(q.yaw)
    const x = q.x + u * d,
      z = q.z - v * d
    const cart = activity === 'cart'
    const shop = activity === 'buy'
    const vendor = cart || activity === 'sell'
    const radius = cart ? 1.49 : 0.72
    if (
      !open(x, z, false) ||
      people.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (radius + p.reach + reach) ** 2)
    )
      return
    const sidewalk = onWalk(x, z)
    for (const t of [-reach, reach])
      if (!open(x + t * v, z + t * u, false) || onWalk(x + t * v, z + t * u) !== sidewalk) return
    const sign = Math.sign(d)
    const a = reach
      ? 0
      : vendor
        ? -sign * PI * 0.5
        : shop
          ? sign * (1.13 + r() * 0.76)
          : r() * PI * 2
    const woman = vendor || r() < 0.54
    const skirt = woman && r() < (vendor ? 0.69 : 0.19)
    const jacket = pick([...fabrics, 0xa1213d, 0x257188, 0xd48179, 0x436754])
    add(x, sidewalk ? 0.116 : 0.005, z, q.yaw + a, { woman, skirt, jacket, bag: false, reach })
    const p = people.at(-1)
    p.market = { meter: m, d }
    p.action = vendor ? 'sell' : shop ? 'choose' : 'chat'
    p.cart = cart
    p.canopy = cart && r() < 0.75
    p.displayGoods = !cart && vendor
    p.tote = shop && r() < 0.72
    p.checked = p.tote && r() < 0.63
    p.trim = pick([0xc76342, 0x4a7566, 0xb66a79, 0x23598c, 0xdcba88])
    p.bagColor = pick([0xe5c881, 0xc1c9cc, 0x7eb195])
    if (vendor) {
      p.pack = false
      p.sunhat = pick([0xdabf91, 0xe0b9b0, 0xffecd6])
      p.apron = pick([0x9ab5d6, 0xd9a3ab, 0x809c89])
    }
    if (!vendor && skirt && r() < 0.59) {
      p.wrap = true
      p.wrapTone = pick([0xfecfa1, 0xf9b19a, 0x87a2da])
    }
    p.lean = (r() - 0.5) * 0.104
    p.rate = 1.16 + r() * 0.51
    p.nod = 0.61 + r() * 0.534
  }
  for (const [m, d] of [
    [164, -8.45],
    [168, -4.65],
    [194, 8.04],
    [232, 7.52],
    [257, 9.78],
    [323, -8.27],
    [428, -4.44],
    [459, 8.31],
    [486, -7.55],
    [709, -8.44],
    [834, -8.33],
    [875, -7.96],
    [954, -8.79],
    [978, 7],
    [980, 7.12],
    [981.2, 7.16],
    [1057, 7.84],
    [1144, -8.72],
    [1199, -5.86],
    [1222, 8.23],
  ])
    avenue(m, d)
  for (const [m, d] of [
    [321, -8.79],
    [427, -3.69],
    [461, 8.66],
    [710, -8.3],
    [813, -7.18],
    [960, -8.01],
    [985, 7.11],
    [1141, -7.82],
    [1194, -6.42],
    [1214, 8.81],
  ])
    avenue(m, d, 'walk', 1.53)
  for (const side of sides) {
    for (let m = 1230 + r() * 3; m < 1451; m += 6.33 + 3.06 * r()) {
      if (Math.abs(m - 1313) < 8 || Math.abs(m - 1399) < 7) continue
      if ((side > 0 && Math.abs(m - 1356) < 6) || (side < 0 && Math.abs(m - 1419) < 6)) continue
      const d = side * (8.85 + r() * 0.224)
      const cart = m > 1319 || side < 0
      avenue(m, d, cart ? 'cart' : 'sell')
      avenue(m + 0.25, d - side * 1.81, 'buy')
      if (r() < 0.74) avenue(m + 1.46, d - side * 1.536, 'chat')
      if (m > 1319) avenue(m + 3.06, d - side * 0.086, 'sell')
    }
    for (let m = 1245 + r() * 2; m < 1477; m += 6.07 + r() * 4.42)
      avenue(m, side * (3.19 + r() * 1.75), 'walk', 1.663)
    for (let m = 1453; m < 1487; m += 4.32 + r() * 3.31)
      avenue(m, side * (6.03 + r() * 1.234), 'buy')
  }
  styleMier(mierGroup)
  r = random(156920)
  dailyLife({ add, open, people, onWalk, landmarks, r })
  // Dos calles de comercio transversal, con aceras en ambas direcciones.
  for (const [metre, angle, edge] of [
    [1603, 0, 5.04],
    [1908.07, 0.064, 5.22],
  ]) {
    const off = sample(metre)
    for (const side of [-1, 1]) {
      for (const u of [-1, 1]) {
        for (let d = side < 0 && !angle ? 13 : 8; d < 69; d += (angle ? 1.04 : 3.4) + r() * 4.1) {
          const a = d * side,
            b = u * (edge + r() * 0.41) + a * angle
          const x = off.x + a * cos(off.yaw) + b * sin(off.yaw),
            z = off.z - a * sin(off.yaw) + b * cos(off.yaw)
          if (open(x, z, false) && !people.some((p) => hypot(p.x - x, p.z - z) < 1.5)) {
            add(
              x,
              onWalk(x, z) ? 0.115 : 0.005,
              z,
              off.yaw - angle + (r() > 0.5 ? 1 : -1) * PI * 0.5,
              {
                shopping: true,
                reach: r() > 0.58 ? 1.04 : 0,
                local: true,
              },
            )
            const who = people.at(-1)
            who.lean = (r() - 0.5) * 0.125
            who.rate = 1.17 + r() * 0.5
            who.tote = r() > 0.42
            who.nod = 0.53 + r() * 0.55
            who.trim = pick(fabrics)
            who.bagColor = pick([0xd5b386, 0x88aaaa, 0xe1c9ae])
          }
        }
      }
    }
  }
  // Jach'a Flores, entre los bancos y los ingresos por el costado del tren.
  for (const [a, b, angle] of [
    [6.2, -1.3, 1.5],
    [6.5, -0.49, 2],
    [7.49, -0.25, -1.6],
    [11, -12.1, 0.08],
    [8.8, -15.65, 3.1],
    [10.75, -31.1, -0.56],
    [11.65, -31.6, 2.8],
    [1.8, -7.49, -0.72],
    [3.69, 14.7, 3.21],
    [3.76, 16.32, 3.14],
    [2.8, -35.37, 1.92],
  ]) {
    const x = -82.25 + a * cos(-0.054) + b * sin(-0.054),
      z = 238.91 - a * sin(-0.054) + b * cos(-0.054)
    if (open(x, z, false)) add(x, 0.077, z, angle, { local: true, shopping: true, reach: 0 })
  }
  r=random(92364)
  paseantesCentro(people,open,add,r)
  // Post-filter west Socavón / Junín pedestrians (after all RNG draws so downtown seeds
  // remain untouched) to clear leveled building plinths (e.g. Baño Público) and match Atrio steps.
  const clearWest = (px, pz) => {
    if (
      landmarks?.cloister?.blocked(px, pz) ||
      landmarks?.church?.blocked(px, pz) ||
      landmarks?.tobogan?.blocked(px, pz)
    )
      return false
    // Keep clear of the leveled Baño Público foundation apron along Calle Junín
    if (px > -1404.2 && px < -1395.5 && pz > 922.0 && pz < 926.5) return false
    return true
  }
  return people.filter((p) => {
    if (p.market?.replaced) return false
    if (p.x < -1330) {
      const span = p.reach ? [-p.reach, 0, p.reach] : [0]
      for (const t of span) {
        const px = p.x + t * sin(p.yaw),
          pz = p.z + t * cos(p.yaw)
        if (
          !clearWest(px, pz) ||
          !clearWest(px + 0.38, pz) ||
          !clearWest(px - 0.38, pz) ||
          !clearWest(px, pz + 0.38) ||
          !clearWest(px, pz - 0.38)
        )
          return false
      }
      const lift = Math.max(
        landmarks?.church?.floor?.(p.x, p.z) || 0,
        landmarks?.civicaFloor?.(p.x, p.z) || 0,
        landmarks?.conventoFloor?.(p.x, p.z) || 0,
        landmarks?.toboganFloor?.(p.x, p.z) || 0,
      )
      if (lift > 0) p.y = Math.max(p.y, lift)
    }
    return true
  })
}

export function createPedestrians(root, city, landmarks) {
  const people = locations(city, landmarks)
  const models = wardrobe()
  const group = new T.Group()
  group.name = 'Peatones'
  root.add(group)
  const surface = new T.MeshLambertMaterial({ vertexColors: true })
  const shadowMap = document.createElement('canvas')
  shadowMap.height = shadowMap.width = 64
  const pen = shadowMap.getContext('2d'),
    blur = pen.createRadialGradient(32, 32, 0, 32, 32, 32)
  blur.addColorStop(0, '#190f0bbf')
  blur.addColorStop(0.52, '#170e0b66')
  blur.addColorStop(1, '#170e0b00')
  pen.fillStyle = blur
  pen.fillRect(0, 0, 64, 64)
  const shade = new T.MeshBasicMaterial({
    transparent: true,
    color: 0x272439,
    map: new T.CanvasTexture(shadowMap),
    depthWrite: false,
  })
  models.shadow = new T.PlaneGeometry(0.93, 0.81).rotateX(-PI / 2)
  models.footShadow = new T.PlaneGeometry(0.315, 0.509).rotateX(-PI / 2)
  const pool = {}
  const budget = 154
  for (const [key, g] of Object.entries(models)) {
    const shadow = key === 'shadow' || key === 'footShadow'
    const mesh = new T.InstancedMesh(
      g,
      shadow ? shade : surface,
      budget *
        ([
          'farLeg',
          'trousers',
          'shin',
          'sleeve',
          'forearm',
          'shoe',
          'hand',
          'midHand',
          'flats',
          'footShadow',
        ].includes(key)
          ? 2
          : 1),
    )
    mesh.name = key
    mesh.receiveShadow = mesh.castShadow = !shadow
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.count = 0
    pool[key] = mesh
    group.add(mesh)
  }
  const color = new T.Color()
  const pose = new T.Matrix4(),
    turn = new T.Matrix4(),
    part = new T.Matrix4(),
    rotation = new T.Matrix4()
  const scale = new T.Vector3(),
    frustum = new T.Frustum(),
    bounds = new T.Sphere(new T.Vector3(), 1.67)
  const set = (key, tint = 0xffffff, mat = part) => {
    const mesh = pool[key]
    mesh.setMatrixAt(mesh.count, mat)
    mesh.setColorAt(mesh.count++, color.set(tint))
  }
  let lastX = Infinity,
    lastZ = Infinity
  function update(time, x, z, camera, parked) {
    for (const m of group.children) m.count = 0
    const camAlt = camera ? altitude(camera.position.x, camera.position.z) : 0
    if (camera) {
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(
        pose.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      )
    }
    // The busiest diagonals across the plaza can exceed the pool. Give
    // the closest people priority and skip the rest of the route cheaply.
    if ((lastX - x) ** 2 + (lastZ - z) ** 2 > 36) {
      lastX = x
      lastZ = z
      for (const p of people) p.range = (p.x - x) ** 2 + (p.z - z) ** 2
      people.sort((a, b) => a.range - b.range)
    }
    let used = 0
    for (const p of people) {
      if (p.range > 104 * 104 || used >= budget) break
      const cycle = (time * p.speed) / Math.max(1, p.reach) + p.phase
      const shift = p.reach * sin(cycle),
        vx = p.x + shift * sin(p.yaw),
        vz = p.z + shift * cos(p.yaw)
      bounds.center.set(vx, p.y + 0.94 + (camera ? altitude(vx, vz) - camAlt : 0), vz)
      if (camera && !frustum.intersectsSphere(bounds)) continue
      const distance = hypot(vx - x, vz - z)
      if (distance < 0.82 || distance > 91) continue
      if (p.local && parked) {
        // Cars remain parked. Test the whole walking path once so a
        // passer-by never pops into existence from the middle of a car.
        if (p.parked === undefined) {
          p.parked = false
          for (let k = 0, n = Math.ceil(p.reach * 4); k <= n; k++) {
            const d = n ? p.reach * ((2 * k) / n - 1) : 0
            if (parked(p.x + d * sin(p.yaw), p.z + d * cos(p.yaw))) {
              p.parked = true
              break
            }
          }
        }
        if (p.parked) continue
      } else if (parked?.(vx, vz)) continue
      const height = p.h * Math.min(1, (distance - 0.82) / 0.461, (91 - distance) * 0.116)
      const width = height * p.width
      const phase = time * p.rate + p.phase
      const yaw = p.pace
        ? p.yaw
        : p.reach
          ? p.yaw + PI * (0.5 - 0.5 * Math.tanh(11 * cos(cycle)))
          : p.yaw + 0.049 * sin(phase)
      pose.makeRotationY(yaw).scale(scale.set(width, height, height))
      pose.setPosition(vx, p.y + 0.008, vz)
      set('shadow', 0xffffff, pose)
      used++
      if (p.cart && distance < 68) {
        part
          .makeRotationY(p.yaw)
          .scale(scale.setScalar(height))
          .setPosition(vx, p.y + 0.008, vz)
        set('fruitCart', 0xffffff, part)
        if (p.canopy) set('cartCanopy', p.trim, part)
      }
      const swing = p.reach ? Math.abs(cos(cycle)) : 0
      const gait = p.reach ? shift * 5.44 : 0
      const stride = p.pace ?? sin(gait) * swing
      if (distance > (p.local ? 19 : p.market && !p.skirt ? 23 : 30)) {
        set(p.bench ? 'farBench' : 'far', p.shade, pose)
        if (!p.bench) {
          for (const s of sides) {
            part
              .copy(pose)
              .multiply(
                turn
                  .makeRotationX(-s * (stride * 0.26 + 0.083 * cos(p.phase)))
                  .setPosition(s * 0.096, 0.862, 0),
              )
            set('farLeg', p.pants)
          }
          if (p.skirt) set('farSkirt', p.pants, pose)
        }
        part
          .copy(pose)
          .multiply(
            turn
              .makeRotationY(0.22 * sin(phase * 0.79))
              .setPosition(0, p.bench ? 0.997 : 1.382, p.bench ? 0.129 : 0),
          )
        set('farHead', p.skin)
        if (distance < 39) {
          if (p.cap) set('cap', p.accessory)
          if (p.woman && !p.skirt) set(p.ponytail ? 'ponytail' : 'longHair')
          if (p.skirt) set('felt')
        }
        continue
      }
      const selling = p.action === 'sell' || p.action === 'florist'
      const looking = p.action === 'choose'
      const talk = p.action === 'chat' || p.action === 'turn'
      const close = distance < 12.95
      const gesture = p.action ? 0.5 + 0.5 * sin(phase * p.nod) : 0
      const seated = p.action === 'seated'
      const tilt = seated
        ? 0.178 + 0.098 * gesture
        : selling
          ? 0.067 + 0.119 * gesture
          : looking
            ? 0.082 + 0.168 * gesture
            : p.wrap
              ? 0.148
              : 0
      const hip = p.bench ? 0.532 : seated ? 0.484 : p.pace ? 0.823 : 0.86
      if (seated && !p.bench) set('stool', 0xffffff, pose)
      const bob = 0.009 * sin(phase) + 0.015 * swing * Math.abs(cos(gait))
      if (p.skirt) {
        part.copy(pose).multiply(turn.makeTranslation(0, 0.86 + bob, 0))
        part.multiply(rotation.makeRotationY(0.112 * stride + 0.047 * sin(phase)))
        part.multiply(rotation.makeRotationZ(0.043 * stride))
        set('skirt', p.pants)
      }
      for (const s of sides) {
        const step = stride * s
        const lift = swing * Math.max(0, s * cos(gait)) ** 2
        const pitch = p.pace
          ? step > 0
            ? -0.311
            : 0.192
          : seated
            ? -1.496
            : p.skirt
              ? -0.165 * step
              : -0.32 * step - 0.199 * lift + 0.103 * s * sin(p.phase) * (1 - swing)
        const knee = p.pace ? (step > 0 ? 0.077 : 0.258) : seated ? 1.623 : 0.401 * lift + 0.023
        part.copy(pose).multiply(turn.makeRotationX(pitch).setPosition(s * 0.092, hip, 0))
        if (!p.skirt) set('trousers', p.pants)
        part.multiply(turn.makeRotationX(knee).setPosition(0, -0.391, 0.018))
        set('shin', p.skirt ? p.skin : p.pants)
        part.multiply(turn.makeRotationX(-pitch - knee).setPosition(0, -0.469, 0))
        part.multiply(rotation.makeRotationY(s * (0.112 + 0.051 * cos(p.phase))))
        // Keep a small soft footprint directly on the paving as the heel
        // rises, instead of translating the ambient shadow with the ankle.
        if (distance < 19) {
          const mat = part.elements
          const pivot = pose.elements[13] + 0.001
          if (p.pace) mat[13] = pivot + (step < 0 ? 0.029 : 0) * height
          else if (!p.reach && !seated) mat[13] = pivot
          rotation
            .makeRotationY(yaw + s * 0.114)
            .scale(scale.set(width, 1, height * (1 - 0.35 * lift)))
            .setPosition(mat[12] + mat[8] * 0.045, pivot, mat[14] + mat[10] * 0.045)
          set('footShadow', 0xffffff, rotation)
          if (p.pace && step < 0) part.multiply(rotation.makeRotationX(0.244))
        }
        set(p.handbag ? 'flats' : 'shoe')
      }
      pose.multiply(turn.makeTranslation(0, hip + bob, 0))
      pose.multiply(
        turn.makeRotationY(
          0.103 * stride +
            0.065 * sin(phase) +
            (selling ? 0.201 : talk ? 0.14 : 0) * cos(0.62 * phase),
        ),
      )
      pose.multiply(turn.makeRotationX(0.034 + 0.077 * swing + tilt + (p.stoop ?? 0)))
      pose.multiply(turn.makeRotationZ(p.lean + 0.017 * sin(0.65 * phase) + 0.041 * stride))
      set(p.coat ? 'coat' : 'jacket', p.shade, pose)
      if (p.skirt && !p.apron) set('shawl', p.trim, pose)
      if (p.apron) set('apron', p.apron, pose)
      if (p.wrap) set('aguayo', p.wrapTone, pose)
      if (p.scarf) set('scarf', p.trim, pose)
      if (p.hood) set('hood', p.shade, pose)
      if (p.pack) set('rucksack', p.accessory, pose)
      if (p.reading) {
        part.copy(pose).multiply(turn.makeRotationX(-0.65).setPosition(0, 0.258, 0.396))
        set('paper')
      }
      if (p.bag) {
        part.copy(pose).multiply(turn.makeTranslation(0.259, 0.009, -0.053))
        set('satchel')
      }
      for (const s of sides) {
        const purse = s > 0 && p.handbag
        const handOnBag = s === 1 && p.bag
        const carrying = s < 0 && p.tote
        const reaching = seated || (s > 0 && (selling || looking))
        const holds = s < 0 && selling && p.displayGoods
        const chat = talk && s > 0 && !handOnBag
        const phone = p.phone && s > 0
        const angle = phone
          ? -0.342
          : p.reading
            ? -0.38
            : purse
              ? 0.181
              : p.handbag
                ? 0.162
                : reaching
                  ? -0.35 - 0.498 * gesture
                  : holds
                    ? -0.286
                    : chat
                      ? -0.134 - gesture * 0.212
                      : carrying
                        ? 0.08 + 0.144 * stride
                        : handOnBag
                          ? -0.091
                          : 0.352 * s * stride + 0.034 + 0.074 * sin(phase)
        part.copy(pose).multiply(turn.makeRotationX(angle).setPosition(s * 0.194, 0.429, 0))
        part.multiply(
          rotation.makeRotationZ(
            s * (purse ? 0.187 : carrying ? 0.325 : handOnBag ? 0.188 : holds ? 0.221 : 0.089),
          ),
        )
        set('sleeve', p.shade)
        const bend = phone
          ? -1.381 - 0.118 * gesture
          : p.reading
            ? -1.16
            : purse
              ? -1.332 - 0.038 * sin(phase)
              : p.handbag
                ? -0.204
                : reaching
                  ? -0.547 - 0.244 * gesture
                  : holds
                    ? -1.104 + 0.068 * sin(phase)
                    : chat
                      ? -0.331 - gesture * 0.927
                      : carrying
                        ? -0.167
                        : handOnBag
                          ? -1.25
                          : -0.093 -
                            0.193 * (1 + sin(p.phase + 1.3 * s)) -
                            0.419 * Math.max(0, cos(phase * 0.625 + s)) * (1 - swing)
        part.multiply(rotation.makeRotationX(bend).setPosition(0, -0.26, 0.031))
        part.multiply(
          rotation.makeRotationZ(
            s *
              (phone
                ? -0.604
                : p.reading
                  ? -0.151
                  : purse
                    ? -0.104
                    : handOnBag
                      ? -0.59
                      : reaching
                        ? -0.318
                        : holds
                          ? -0.21
                          : -0.129 - 0.131 * sin(phase)),
          ),
        )
        set('forearm', p.shade)
        set(close ? 'hand' : 'midHand', p.skin)
        if (carrying || holds || purse || phone) {
          const matrix = part.elements
          const a = matrix[12] - 0.281 * matrix[4] + 0.105 * matrix[8]
          const b = matrix[13] - 0.281 * matrix[5] + 0.105 * matrix[9]
          const c = matrix[14] - 0.281 * matrix[6] + 0.105 * matrix[10]
          part
            .makeRotationY(yaw + 0.102 * sin(phase))
            .multiply(turn.makeRotationX(0.093 * stride + 0.037 * sin(phase * 1.1)))
          part.scale(scale.setScalar(height)).setPosition(a, b, c)
          if (phone) {
            part.multiply(rotation.makeRotationX(-0.535).setPosition(-0.014, 0.036, 0))
            set('phone')
          } else if (purse) set('handbag')
          else if (holds) {
            if (p.action === 'florist') {
              part.multiply(rotation.makeRotationX(0.274 + 0.169 * gesture))
              set('flowers')
            } else {
              part.multiply(rotation.makeTranslation(-0.02, 0.084, 0.117))
              set('basket')
            }
          } else if (p.checked) set('marketBag')
          else set('tote', p.bagColor)
        }
      }
      part
        .copy(pose)
        .multiply(
          turn
            .makeRotationY(
              (p.look ?? 0) + (p.pace ? 0.066 : talk ? 0.437 : 0.207) * sin(phase * 0.734),
            )
            .setPosition(0, 0.542, 0),
        )
      part.multiply(
        turn.makeRotationX(
          0.052 * sin(phase) +
            0.049 +
            (p.phone || p.reading ? 0.428 : 0) +
            0.078 * cos(p.phase) +
            (looking ? 0.204 : selling ? 0.131 : 0) * gesture,
        ),
      )
      part.scale(scale.set(1 + 0.067 * cos(p.phase), 1 + 0.091 * sin(p.phase), 1))
      set(close ? 'face' : 'midFace', p.skin)
      if (p.glasses ?? p.phase < 1.06) set('glasses')
      if (p.woman) set(p.ponytail ? 'ponytail' : p.skirt ? 'braids' : 'longHair')
      if (p.sunhat) set('sunhat', p.sunhat)
      else if (p.skirt) set('felt')
      if (p.cap) set('cap', p.accessory)
      if (p.knit) set('knit', p.trim)
    }
    for (const mesh of group.children) {
      mesh.visible = mesh.count > 0
      if (!mesh.visible) continue
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor.needsUpdate = true
    }
  }
  return {
    update,
    dispose() {
      group.removeFromParent()
      for (const mesh of group.children) {
        mesh.geometry.dispose()
        mesh.dispose()
      }
      surface.dispose()
      shade.map.dispose()
      shade.dispose()
    },
  }
}
