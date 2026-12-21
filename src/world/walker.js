import * as T from 'three'

const { sin, cos, PI, abs, min, max, acos, atan2, hypot } = Math
const TAU = PI * 2
const ink = 0x1c1933,
  hair = 0x33222a,
  leather = 0x74352c,
  brown = 0xa55831
const skin = 0xc57c4a,
  turquoise = 0x05c6cc,
  deep = 0x036688,
  gold = 0xffb714
const yellow = 0xffe350,
  berry = 0xab1644,
  red = 0xf4294a,
  blush = 0xfe5570
const cream = 0xfff2ca,
  navy = 0x23386a,
  denim = 0x345083,
  milk = 0xfffaf0
const thighLength = 0.373,
  shinLength = 0.364,
  ankleHeight = 0.088

// One rigid weight per vertex lets all clothing, limbs and ornaments share a draw call.
function visitor() {
  const positions = [],
    colors = [],
    indices = [],
    weights = [],
    bones = []
  const paint = new T.Color()

  function joint(parent, x, y, z) {
    const bone = new T.Bone()
    const id = bones.length
    bones.push(bone)
    bone.position.set(x, y, z)
    if (parent) parent.add(bone)
    const origin = bone.getWorldPosition(new T.Vector3())
    function point(p) {
      positions.push(origin.x + p[0], origin.y + p[1], origin.z + p[2])
      colors.push(paint.r, paint.g, paint.b)
      indices.push(id, 0, 0, 0)
      weights.push(1, 0, 0, 0)
    }
    function quad(c, a, b, d, e) {
      paint.setHex(c)
      point(a)
      point(b)
      point(d)
      point(a)
      point(d)
      point(e)
    }
    function band(c, x, y, z, rx, rz, h, top = 1, n = 10) {
      const ring = (i, r, dy) => [
        x + sin((i * TAU) / n) * rx * r,
        y + dy,
        z + cos((i * TAU) / n) * rz * r,
      ]
      for (let i = 0; i < n; i++) {
        const a = ring(i, 1, -h / 2),
          b = ring(i + 1, 1, -h / 2)
        const d = ring(i + 1, top, h / 2),
          e = ring(i, top, h / 2)
        quad(c, a, b, d, e)
        point([x, y + h / 2, z])
        point(e)
        point(d)
        point([x, y - h / 2, z])
        point(b)
        point(a)
      }
    }
    function ball(c, x, y, z, rx, ry, rz, n = 8) {
      const ring = (i, r, dy) => [
        x + sin((i * TAU) / n) * rx * r,
        y + dy * ry,
        z + cos((i * TAU) / n) * rz * r,
      ]
      for (let i = 0; i < n; i++) {
        const a = ring(i, 0.85, -0.53),
          b = ring(i + 1, 0.85, -0.53)
        const d = ring(i + 1, 0.89, 0.48),
          e = ring(i, 0.89, 0.48)
        quad(c, a, b, d, e)
        point([x, y + ry, z])
        point(e)
        point(d)
        point([x, y - ry, z])
        point(b)
        point(a)
      }
    }
    function box(c, x, y, z, w, h, d, angle = 0) {
      const v = (a, b, e) => [
        x + (cos(angle) * a * w - sin(angle) * b * h) * 0.5,
        y + (sin(angle) * a * w + cos(angle) * b * h) * 0.5,
        z + e * d * 0.5,
      ]
      for (const s of [-1, 1]) {
        quad(c, v(-s, -1, s), v(s, -1, s), v(s, 1, s), v(-s, 1, s))
        quad(c, v(s, -1, s), v(s, -1, -s), v(s, 1, -s), v(s, 1, s))
        quad(c, v(-s, s, -1), v(-s, s, 1), v(s, s, 1), v(s, s, -1))
      }
    }
    return { bone, quad, ball, band, box }
  }

  const pelvis = joint(null, 0, 0, 0)
  pelvis.band(navy, 0, 0.014, 0, 0.192, 0.142, 0.158)
  const body = joint(pelvis.bone, 0, 0, 0)
  body.band(deep, 0, 0.043, 0, 0.196, 0.155, 0.086, 1.03)
  body.band(turquoise, 0, 0.259, 0, 0.208, 0.16, 0.39, 1.11)
  body.band(turquoise, 0, 0.484, 0, 0.231, 0.175, 0.084, 0.53)
  body.band(gold, 0, 0.108, 0, 0.214, 0.169, 0.032)
  body.box(ink, 0, 0.29, 0.166, 0.018, 0.393, 0.014)
  body.box(cream, 0, 0.36, 0.181, 0.027, 0.052, 0.012)
  for (const s of [-1, 1]) {
    body.box(deep, s * 0.108, 0.185, 0.136, 0.082, 0.032, 0.039, s * 0.49)
    body.box(ink, s * 0.141, 0.36, 0.132, 0.051, 0.29, 0.078, -s * 0.25)
    body.box(gold, s * 0.137, 0.343, 0.173, 0.054, 0.028, 0.016, -s * 0.25)
    body.box(ink, s * 0.18, 0.469, 0.006, 0.056, 0.084, 0.299)
  }

  // A woven aguayo pack, with contrasting stripes, diamond medallions and a rolled blanket.
  body.box(leather, 0, 0.298, -0.219, 0.388, 0.41, 0.173)
  body.box(berry, 0, 0.312, -0.292, 0.365, 0.303, 0.092)
  for (const yy of [0.182, 0.407]) {
    body.box(gold, 0, yy, -0.342, 0.362, 0.022, 0.01)
    body.box(cream, 0, yy + 0.022, -0.342, 0.362, 0.012, 0.01)
    body.box(turquoise, 0, yy - 0.023, -0.342, 0.362, 0.013, 0.01)
  }
  for (let i = -1; i <= 1; i++) {
    body.box(yellow, i * 0.12, 0.296, -0.345, 0.087, 0.087, 0.012, PI * 0.25)
    body.box(ink, i * 0.12, 0.296, -0.354, 0.058, 0.058, 0.012, PI * 0.25)
    body.box(i ? turquoise : red, i * 0.12, 0.296, -0.362, 0.033, 0.033, 0.012, PI * 0.25)
  }
  body.box(gold, 0, 0.499, -0.247, 0.454, 0.121, 0.137)
  for (const s of [-1, 1]) {
    body.box(ink, s * 0.117, 0.5, -0.247, 0.041, 0.127, 0.151)
    body.box(berry, s * 0.191, 0.501, -0.247, 0.024, 0.125, 0.145)
    body.ball(brown, s * 0.229, 0.497, -0.247, 0.018, 0.072, 0.074)
  }
  body.band(milk, 0.22, 0.244, -0.197, 0.044, 0.046, 0.188)
  body.band(deep, 0.22, 0.339, -0.197, 0.032, 0.032, 0.035)
  body.band(red, 0.22, 0.222, -0.197, 0.049, 0.048, 0.062)

  body.band(skin, 0, 0.567, 0, 0.083, 0.088, 0.15)
  body.band(berry, 0, 0.503, 0, 0.205, 0.192, 0.085, 0.96)
  body.band(red, 0, 0.548, 0, 0.194, 0.191, 0.073, 0.91)
  body.ball(blush, -0.151, 0.487, -0.103, 0.096, 0.084, 0.102)
  const scarf = joint(body.bone, -0.177, 0.509, -0.092)
  scarf.box(red, -0.036, 0, -0.225, 0.123, 0.056, 0.466)
  scarf.box(yellow, -0.036, 0, -0.388, 0.129, 0.061, 0.042)
  for (let j = 0; j < 4; j++) scarf.box(blush, -0.085 + j * 0.032, 0, -0.478, 0.019, 0.034, 0.075)

  const head = joint(body.bone, 0, 0.737, 0.028)
  head.ball(hair, 0, 0.025, -0.038, 0.203, 0.207, 0.187, 12)
  head.ball(skin, 0, -0.019, 0.022, 0.184, 0.194, 0.174, 12)
  for (const s of [-1, 1]) {
    head.ball(ink, s * 0.069, -0.03, 0.169, 0.019, 0.03, 0.014)
    head.ball(milk, s * 0.065, -0.019, 0.181, 0.007, 0.008, 0.005, 5)
    head.box(hair, s * 0.072, 0.014, 0.167, 0.051, 0.013, 0.012, -s * 0.11)
    head.ball(0xe8875c, s * 0.103, -0.073, 0.139, 0.031, 0.011, 0.016)
    head.ball(hair, s * 0.147, -0.027, 0.082, 0.034, 0.094, 0.064)
    head.ball(gold, s * 0.175, -0.042, -0.011, 0.048, 0.149, 0.098)
    head.ball(red, s * 0.178, -0.152, -0.012, 0.034, 0.044, 0.037)
  }
  head.ball(0xc07244, 0, -0.065, 0.183, 0.02, 0.02, 0.018)
  head.box(0x75352d, 0, -0.105, 0.18, 0.049, 0.013, 0.012)
  // The silhouette and contrasting top of the chullo stay readable from above.
  head.band(berry, 0, 0.044, 0, 0.213, 0.207, 0.056, 1.01, 16)
  head.band(gold, 0, 0.098, 0, 0.22, 0.215, 0.067, 0.98, 16)
  for (let j = 0; j < 16; j++) {
    const a = (j * TAU) / 16
    const at = (da, dy) => [0.224 * sin(a + da), 0.098 + dy, 0.219 * cos(a + da)]
    head.quad(j % 2 ? red : ink, at(-0.157, 0), at(0, -0.029), at(0.157, 0), at(0, 0.029))
  }
  head.band(turquoise, 0, 0.151, 0, 0.215, 0.213, 0.041, 0.91, 16)
  head.band(cream, 0, 0.179, 0, 0.199, 0.195, 0.021, 0.935, 16)
  head.band(red, 0, 0.237, 0, 0.189, 0.185, 0.097, 0.61, 16)
  head.band(gold, 0, 0.302, 0, 0.117, 0.115, 0.037, 0.51, 16)
  head.ball(yellow, 0, 0.354, 0, 0.085, 0.087, 0.085, 10)
  for (let i = 0; i < 6; i++)
    head.ball(
      gold,
      0.063 * sin((TAU * i) / 6),
      0.347,
      0.063 * cos((TAU * i) / 6),
      0.032,
      0.042,
      0.032,
      5,
    )

  const limbs = [-1, 1].map((s) => {
    const upper = joint(body.bone, s * 0.238, 0.425, 0)
    const lower = joint(upper.bone, 0, -0.265, 0)
    upper.ball(turquoise, 0, -0.042, 0, 0.112, 0.132, 0.11)
    upper.band(turquoise, 0, -0.164, 0, 0.082, 0.083, 0.208, 1.21)
    upper.band(deep, 0, -0.182, 0, 0.096, 0.097, 0.049)
    upper.band(gold, 0, -0.172, 0, 0.098, 0.098, 0.015)
    lower.ball(deep, 0, 0, 0, 0.093, 0.095, 0.093)
    lower.band(turquoise, 0, -0.118, 0, 0.064, 0.065, 0.218, 1.3)
    lower.band(navy, 0, -0.217, 0, 0.071, 0.073, 0.044)
    lower.ball(skin, 0, -0.283, 0, 0.067, 0.09, 0.077)
    lower.ball(skin, -s * 0.048, -0.257, 0.039, 0.034, 0.043, 0.036)
    const thigh = joint(pelvis.bone, s * 0.102, 0, 0)
    const shin = joint(thigh.bone, 0, -thighLength, 0)
    const shoe = joint(shin.bone, 0, -shinLength, 0)
    thigh.band(denim, 0, -0.18, 0, 0.083, 0.084, 0.381, 1.21)
    thigh.box(navy, s * 0.075, -0.207, 0.004, 0.054, 0.118, 0.126)
    shin.ball(denim, 0, 0, 0, 0.089, 0.09, 0.093)
    shin.band(navy, 0, -0.153, 0, 0.069, 0.071, 0.314, 1.19)
    shin.band(denim, 0, -0.26, 0, 0.08, 0.082, 0.062)
    shoe.band(leather, 0, 0.035, 0, 0.084, 0.086, 0.117)
    shoe.ball(brown, 0, -0.008, 0.057, 0.101, 0.079, 0.17)
    shoe.box(ink, 0, -0.061, 0.063, 0.168, 0.054, 0.292)
    shoe.box(leather, 0, -0.025, 0.173, 0.168, 0.043, 0.072)
    for (let j = 0; j < 2; j++)
      shoe.box(gold, 0, 0.047 - j * 0.01, 0.086 + j * 0.034, 0.111, 0.018, 0.014)
    return {
      s,
      upper: upper.bone,
      lower: lower.bone,
      thigh: thigh.bone,
      shin: shin.bone,
      shoe: shoe.bone,
    }
  })

  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(indices, 4))
  geometry.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  geometry.computeVertexNormals()
  const material = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    emissive: 0x160e08,
    fog: false,
  })
  const mesh = new T.SkinnedMesh(geometry, material)
  mesh.add(pelvis.bone)
  mesh.bind(new T.Skeleton(bones))
  mesh.frustumCulled = false
  mesh.castShadow = true
  mesh.receiveShadow = true
  return { mesh, pelvis: pelvis.bone, body: body.bone, head: head.bone, scarf: scarf.bone, limbs }
}

// Contact shadow and two-tone compass are a single transparent decal in the XZ plane.
function compass() {
  const size = 384,
    data = new Uint8Array(size * size * 4)
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const x = ((i + 0.5 - size / 2) * 2.8) / size,
        z = ((size / 2 - j - 0.5) * 2.8) / size
      const r = hypot(x, z)
      const k = (j * size + i) * 4
      const shadow = max(0, 1 - (x / 0.584) ** 2 - ((z - 0.06) / 0.46) ** 2)
      data[k + 3] = Math.round(152 * shadow ** 1.6)
      if (r > 0.672 && r < 0.825) data.set([57, 33, 17, 207], k)
      if (r > 0.708 && r < 0.788) data.set([255, 202, 58, 255], k)
      if (r > 0.71 && r < 0.733) data.set([255, 242, 150, 255], k)
      if (z > 0.925 - abs(x) * 0.39 && z < 1.341 - abs(x) * 1.61) data.set([51, 31, 12, 240], k)
      if (z > 0.988 - abs(x) * 0.39 && z < 1.259 - abs(x) * 1.61) data.set([255, 209, 52, 255], k)
    }
  const map = new T.DataTexture(data, size, size)
  map.colorSpace = T.SRGBColorSpace
  map.generateMipmaps = true
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.needsUpdate = true
  const mesh = new T.Mesh(
    new T.PlaneGeometry(2.8, 2.8).rotateX(-PI / 2),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    }),
  )
  mesh.position.y = 0.132
  mesh.renderOrder = 5
  return mesh
}

export function createWalker(scene) {
  const group = new T.Group()
  const { mesh, pelvis, body, head, scarf, limbs } = visitor()
  const ring = compass()
  group.name = 'Visitante'
  group.add(mesh, ring)
  group.visible = false
  scene.add(group)
  let last = 0,
    phase = 0,
    pace = 0,
    glide = 0
  function update(time, x, z, yaw, speed, scale, floor = 0, sliding = false) {
    group.visible = scale > 0
    const dt = min(0.1, max(0, time - last))
    last = time
    if (!group.visible) return
    group.position.set(x, floor, z)
    group.rotation.y = yaw
    mesh.scale.setScalar(scale)
    ring.scale.setScalar(scale * (1 + 0.022 * sin(time * 3.3)))
    glide += ((sliding ? 1 : 0) - glide) * (1 - Math.exp(-dt * 12))
    pace += (min(8, abs(speed)) - pace) * (1 - Math.exp(-dt * 15))
    const moving = min(1, pace / 0.84) * (1 - glide * 0.9),
      run = min(1, max(0, (pace - 2.1) / 3.6)) * (1 - glide)
    phase = (phase + dt * TAU * (0.81 + 0.135 * pace) * moving) % TAU
    const swing = sin(phase) * moving
    const idle = 1 - moving
    const breath = sin(time * 2.6) * idle
    const walkHeight = 0.789 + 0.006 * breath + (0.023 + 0.055 * run) * moving * cos(phase * 2)
    const height = walkHeight * (1 - glide) + 0.38 * glide
    pelvis.position.set(0.029 * cos(phase) * moving, height, 0)
    pelvis.rotation.y = -swing * 0.125
    body.rotation.set(
      (0.034 + run * 0.229 + 0.013 * breath) * (1 - glide) - 0.34 * glide,
      swing * 0.28,
      -0.068 * moving * cos(phase),
    )
    head.rotation.set(
      (-0.092 - 0.119 * run + 0.025 * breath) * (1 - glide) + 0.22 * glide,
      0.33 * idle * sin(time * 0.91) * (1 - glide) - 0.145 * swing,
      0.049 * idle * cos(time * 1.16) * (1 - glide),
    )
    scarf.rotation.set(
      (-0.73 + 0.69 * run + 0.17 * moving * sin(phase * 2 + 0.14)) * (1 - glide) +
        (0.55 + 0.12 * sin(time * 14)) * glide,
      0.308 + 0.135 * sin(time * 4.7),
      -0.035,
    )
    for (const { s, upper, lower, thigh, shin, shoe } of limbs) {
      upper.rotation.set(
        (0.12 + (1 + run * 0.36) * s * swing * 0.708) * (1 - glide) - 0.45 * glide,
        0.044 * s,
        0.135 * s + 0.045 * s * breath + 0.42 * s * glide,
      )
      lower.rotation.x = (-0.215 - moving * 0.26 - run * 0.77 + s * swing * 0.141) * (1 - glide) - 0.62 * glide
      // A two-link leg solves the distance from hip to planted ankle.
      const lift = max(0, s * cos(phase)) * moving
      const forward = s * swing * (0.284 + 0.158 * run) - run * lift * 0.168
      const down = walkHeight - ankleHeight - lift * (0.164 + 0.276 * run)
      const reach = min(thighLength + shinLength, hypot(forward, down))
      const bend = acos(
        T.MathUtils.clamp(
          (reach * reach - thighLength ** 2 - shinLength ** 2) / (2 * thighLength * shinLength),
          -1,
          1,
        ),
      )
      const walkThigh =
        -atan2(forward, down) - atan2(shinLength * sin(bend), thighLength + shinLength * cos(bend))
      thigh.rotation.x = walkThigh * (1 - glide) - 1.32 * glide
      shin.rotation.x = bend * (1 - glide) + 0.22 * glide
      shoe.rotation.x = (-walkThigh - bend + lift * (0.22 + 0.784 * run)) * (1 - glide) + 0.24 * glide
    }
  }
  function dispose() {
    scene.remove(group)
    mesh.skeleton.dispose()
    mesh.geometry.dispose()
    mesh.material.dispose()
    ring.geometry.dispose()
    ring.material.map.dispose()
    ring.material.dispose()
  }
  return { update, dispose }
}
