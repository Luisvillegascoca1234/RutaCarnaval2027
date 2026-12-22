import * as T from 'three'
import { isPhone, lazyCanvasTexture } from './gpuMemory'
import { random, sample } from './path'

// A dry-season mix of evergreens, pollarded and deciduous trees. Shape,
// branching and planting positions are estimates from the plaza panoramas.
const { sin, cos, PI } = Math
const vec = (x, y, z) => new T.Vector3(x, y, z)
const up = vec(0, 1, 0)
const side = vec(1, 0, 0)
const radial = (a, spread, rise) => vec(cos(a) * spread, rise, sin(a) * spread)
const TAU = 2 * PI

function canvas(width, height, draw, scale = 1) {
  return lazyCanvasTexture(
    () => {
      const map = document.createElement('canvas')
      map.width = Math.round(width * scale)
      map.height = Math.round(height * scale)
      const ctx = map.getContext('2d')
      if (scale !== 1) ctx.scale(scale, scale)
      draw(ctx, random(73106))
      return map
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.wrapS = tex.wrapT = T.RepeatWrapping
      tex.anisotropy = 2
    },
  )
}

// Three variants each of olive-green foliage, pine sprays and fine
// leafless twigs. The white portions are tinted per branch in the mesh.
function sprays(c, r) {
  for (let tile = 0; tile < 9; tile++) {
    c.save()
    c.translate((tile % 3) * 256 + 128, Math.floor(tile / 3) * 256 + 248)
    c.beginPath()
    c.rect(-126, -246, 252, 251)
    c.clip()
    const pine = tile >= 3 && tile < 6,
      bare = tile >= 6
    const branch = (x, y, a, len, level) => {
      const dx = sin(a) * len,
        dy = -cos(a) * len
      c.lineWidth = (bare ? 1.95 : 1.18) + level * (bare ? 1.17 : 0.38)
      c.strokeStyle = bare ? '#bab6ac' : '#756243'
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x + dx * 0.43 + 3 * r(), y + dy * 0.53, x + dx, y + dy)
      c.stroke()
      if (level) {
        const n = bare ? 3 : level === 3 ? 6 : level === 2 ? 5 : 3
        for (let k = 0; k < n; k++) {
          const t = k === n - 1 ? 1 : 0.17 + (0.72 * (k + r())) / (n - 1)
          const angle =
            k === n - 1
              ? a * 0.79 + r() * 0.53 - 0.265
              : a * 0.67 + (k % 2 ? 1 : -1) * (0.38 + 0.88 * r())
          branch(
            x + dx * t,
            y + dy * t,
            angle,
            len * (0.428 + 0.315 * r()) * (1.07 - 0.225 * t),
            level - 1,
          )
        }
      } else if (!bare) {
        const value = 102 + 111 * r()
        for (let k = 0; k < (pine ? 15 : 8); k++) {
          const u = r(),
            sgn = k % 2 ? 1 : -1
          const length = pine ? 3.52 + 5.12 * r() : 1.89 + 2.48 * r()
          const rot = a + sgn * (0.29 + r() * 1.23)
          const w = Math.min(255, Math.round(value + 128 * r() - 26))
          c.fillStyle = 'rgb(' + w + ',' + w + ',' + Math.floor(w * (0.794 + 0.19 * r())) + ')'
          c.beginPath()
          c.ellipse(
            x + dx * u + sin(rot) * length,
            y + dy * u - cos(rot) * length,
            length,
            pine ? 0.68 + r() * 0.72 : 1.04 + r() * 1.24,
            rot - PI / 2,
            0,
            TAU,
          )
          c.fill()
        }
      }
    }
    branch(0, 0, r() * 0.17 - 0.085, 109, 3)
    if (!bare) for (const s of [-1, 1]) branch(s, -11, s * (0.42 + 0.32 * r()), 81 + r() * 16, 3)
    c.restore()
  }
}
function bark(c, r) {
  c.fillStyle = '#d2c9bb'
  c.fillRect(0, 0, 128, 256)
  for (let k = 0; k < 3500; k++) {
    const x = 128 * r(),
      y = 256 * r(),
      h = r() ** 4 * 54 + 3
    c.lineWidth = 0.83 + r() * 2.81
    c.strokeStyle = r() > 0.43 ? '#fffce436' : '#39251843'
    for (const d of y + h >= 256 ? [0, -256] : [0]) {
      c.beginPath()
      c.moveTo(x, y + d)
      c.lineTo(x + r() * 2.7 - 1.35, y + d + h * 0.29)
      c.lineTo(x + r() * 3 - 1.5, y + d + h * 0.86)
      c.stroke()
    }
  }
}
// The wood and leaves are separate indexed batches. No per-frame tree
// traversal, sorting or individual leaf draw calls.
function batch(root, name, material) {
  const vertices = [],
    normals = [],
    colors = [],
    uv = [],
    indices = []
  function point(p, n, c, u, v) {
    vertices.push(p.x, p.y, p.z)
    normals.push(n.x, n.y, n.z)
    colors.push(c.r, c.g, c.b)
    uv.push(u, v)
  }
  return {
    point,
    indices,
    next: () => vertices.length / 3,
    finish() {
      const g = new T.BufferGeometry()
      for (const [key, list] of [
        ['position', vertices],
        ['normal', normals],
        ['color', colors],
        ['uv', uv],
      ]) {
        g.setAttribute(key, new T.Float32BufferAttribute(list, key === 'uv' ? 2 : 3))
      }
      g.setIndex(indices)
      g.computeBoundingSphere()
      const mesh = new T.Mesh(g, material)
      mesh.name = root.name + ' · ' + name
      mesh.receiveShadow = mesh.castShadow = true
      root.add(mesh)
    },
  }
}

export function treeMaterials() {
  const scale = isPhone() ? 2 / 3 : 1
  return {
    bark: new T.MeshLambertMaterial({ vertexColors: true, map: canvas(128, 256, bark) }),
    canopy: new T.MeshLambertMaterial({
      vertexColors: true,
      map: canvas(768, 768, sprays, scale),
      alphaTest: 0.37,
      side: T.DoubleSide,
    }),
  }
}

let sharedTrees = null
let sharedTreeRefs = 0
export function acquireTreeMaterials() {
  if (!sharedTrees) {
    sharedTrees = treeMaterials()
    sharedTrees.bark.userData.sharedTree = true
    sharedTrees.canopy.userData.sharedTree = true
  }
  sharedTreeRefs++
  return sharedTrees
}

export function releaseTreeMaterials(mats) {
  if (!mats) return
  if (mats !== sharedTrees) {
    mats.bark?.map?.dispose()
    mats.bark?.dispose()
    mats.canopy?.map?.dispose()
    mats.canopy?.dispose()
    return
  }
  if (--sharedTreeRefs <= 0) {
    sharedTreeRefs = 0
    sharedTrees.bark.map?.dispose()
    sharedTrees.bark.dispose()
    sharedTrees.canopy.map?.dispose()
    sharedTrees.canopy.dispose()
    sharedTrees = null
  }
}
export function plazaTrees(root, { box, beam }, block, shade, materials = treeMaterials()) {
  const wood = batch(root, 'troncos y ramas', materials.bark)
  const leaves = batch(root, 'ramaje y hojas', materials.canopy)
  const r = random(82491),
    pick = (a) => a[Math.floor(r() * a.length)]
  const color = (hex, s = 1) => new T.Color(hex).multiplyScalar(s)
  function limb(a, b, r0, r1, c, n = r0 > 0.115 ? 9 : r0 > 0.043 ? 6 : 4) {
    const y = b.clone().sub(a),
      length = y.length()
    y.normalize()
    const x = vec()
      .crossVectors(y, Math.abs(y.y) > 0.98 ? side : up)
      .normalize()
    const z = vec().crossVectors(x, y)
    const i = wood.next(),
      base = r()
    const shade = color(c)
    // The cuts of successive tapered sections meet at different angles.
    // Overlap their sockets and close the larger sections at each fork.
    const start = a.clone().addScaledVector(y, -r0 * 0.41)
    const end = b.clone().addScaledVector(y, r1 * 0.34)
    for (let k = 0; k <= n; k++) {
      const theta = (k * TAU) / n
      const normal = vec().addScaledVector(x, cos(theta)).addScaledVector(z, sin(theta))
      const scale = 1 + 0.061 * sin(theta * 3 + base * TAU)
      const col = shade.clone().multiplyScalar(0.84 + 0.33 * r())
      wood.point(start.clone().addScaledVector(normal, r0 * scale), normal, col, k / n, base)
      wood.point(
        end.clone().addScaledVector(normal, r1 * scale),
        normal,
        col,
        k / n,
        base + length * 0.65,
      )
      const j = i + 2 * k
      if (k < n) wood.indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2)
    }
    if (r0 > 0.084) {
      const tip = wood.next()
      wood.point(end.clone().addScaledVector(y, r1 * 0.38), y, shade, 0.5, base + length * 0.65)
      for (let k = 0; k < n; k++) wood.indices.push(i + 2 * k + 1, tip, i + 2 * k + 3)
    }
  }
  // Build the leaf-bearing ends on several longitudinal planes, each
  // with a different roll. The second half curves towards the sky.
  function tuft(p, dir, width, hue, kind, roll) {
    const length = dir.length(),
      axis = dir.clone().normalize()
    const w = vec()
      .crossVectors(axis, Math.abs(axis.y) > 0.985 ? side : up)
      .normalize()
      .applyAxisAngle(axis, roll)
    const tile = kind * 3 + Math.floor(3 * r()),
      u = (tile % 3) / 3,
      v = (2 - Math.floor(tile / 3)) / 3
    const index = leaves.next()
    const bend = (r() - 0.5) * length * 0.137
    const gains = kind === 2 ? [0.78, 0.88, 1] : [0.48, 1, 1.72]
    for (let k = 0; k < 3; k++) {
      const base = p.clone().addScaledVector(dir, k * 0.5)
      if (k === 1) base.y += bend
      const tint = color(hue, gains[k])
      for (const s of [-1, 1]) {
        const normal = vec()
          .addScaledVector(axis, 0.47)
          .addScaledVector(w, 0.42 * s)
          .addScaledVector(up, 0.85)
          .normalize()
        const pos = base.clone().addScaledVector(w, width * 0.5 * s)
        leaves.point(pos, normal, tint, u + (s < 0 ? 0.002 : 0.331), v + 0.002 + k * 0.1645)
      }
      const j = index + k * 2
      if (k < 2) leaves.indices.push(j, j + 1, j + 2, j + 2, j + 1, j + 3)
    }
  }
  function branch(a, b, radius, woodTone, leaf, kind, scale) {
    const mid = a
      .clone()
      .lerp(b, 0.51)
      .add(vec(r() * 0.59 - 0.295, r() * 0.58 - 0.29, r() * 0.59 - 0.295))
    const elbow = a
      .clone()
      .lerp(mid, 0.57)
      .add(vec(r() * 0.29 - 0.145, r() * 0.32 - 0.16, r() * 0.29 - 0.145))
    limb(a, elbow, radius, radius * 0.79, woodTone)
    limb(elbow, mid, radius * 0.85, radius * 0.62, woodTone)
    limb(mid, b, radius * 0.66, radius * 0.25, woodTone)
    const axis = b.clone().sub(a).normalize()
    const direction = Math.atan2(axis.z, axis.x)
    const bare = kind === 2,
      pine = kind === 1
    for (let k = 0; k < (bare ? 4 : 5); k++) {
      const sideAngle = direction + (k === 0 ? 0 : (k % 2 ? 1 : -1) * (0.47 + 0.74 * r()))
      const root = k === 0 ? b : k === 4 ? elbow : mid.clone().lerp(b, r() * 0.71)
      const rise = pine ? 0.111 + r() * 0.46 : bare ? 0.28 + r() * 1.33 : 0.07 + r() * 0.862
      const tip = radial(sideAngle, 0.49 + r() * 0.53, rise).normalize()
      const end = root.clone().addScaledVector(tip, scale * (0.248 + 0.21 * r()))
      limb(root, end, radius * 0.319, bare ? 0.016 : 0.009, woodTone, 4)
      const length = scale * (0.86 + 0.57 * r())
      const hue = color(leaf, 0.71 + 0.49 * r())
      const angle = TAU * r()
      for (let j = 0; j < (bare ? 1 : 2); j++) {
        const d = tip.clone().multiplyScalar(length)
        d.x += r() * 0.36 - 0.18
        d.z += r() * 0.36 - 0.18
        tuft(
          root.clone().lerp(end, 0.24),
          d,
          length * (pine ? 0.81 : 1.02),
          hue,
          kind,
          angle + j * 1.445,
        )
      }
      if (bare) {
        const twig = end.clone().add(radial(sideAngle + r() * 0.94 - 0.47, scale * 0.26, scale * 0.31))
        limb(end, twig, 0.018, 0.008, woodTone, 3)
        for (let q = 0; q < 3; q++) {
          const tip = twig
            .clone()
            .add(
              radial(sideAngle + q * 2.398, scale * (0.15 + r() * 0.38), scale * (0.17 + r() * 0.515)),
            )
          limb(twig, tip, 0.011, 0.002, woodTone, 3)
        }
      }
    }
  }
  function planter(x, z) {
    box(0x817766, x, 0.147, z, 1.18, 0.068, 1.18)
    for (const s of [-1, 1]) {
      box(0xbca990, x + s * 0.634, 0.232, z, 0.106, 0.19, 1.39)
      box(0xbca990, x, 0.232, z + s * 0.634, 1.17, 0.19, 0.11)
      for (let k = 0; k < 6; k++) {
        const a = -0.518 + k * 0.173,
          b = a + 0.173
        for (const swap of [true, false]) {
          const p = (v, h) => (swap ? [x + v, h, z + s * 0.519] : [x + s * 0.519, h, z + v])
          beam(0x37362c, p(a, 0.226), p((a + b) * 0.5, 0.596), 0.009)
          beam(0x37362c, p((a + b) * 0.5, 0.596), p(b, 0.226), 0.009)
        }
      }
    }
  }
  function opening(x, z, y) {
    // The stall sheds form a single roof in the street model. Outline
    // each tree well with a folded metal curb and a shaded recess.
    const rows = [
      [0.645, -0.43, 0x433d37],
      [0.645, 0.115, 0xb9bdbe],
      [0.565, 0.144, 0xe9e8e4],
      [0.55, 0.063, 0x39352f],
      [0, 0.063, 0x201e1c],
    ]
    let prev = 0
    for (const [radius, dy, tint] of rows) {
      const first = wood.next()
      const col = color(tint)
      for (let k = 0; k <= 20; k++) {
        const a = (k * TAU) / 20
        const norm = dy <= 0 ? radial(a, 1, 0.12).normalize() : up
        wood.point(vec(x + cos(a) * radius, y + dy, z + sin(a) * radius), norm, col, 0.2, 0.5)
        if (k && prev)
          wood.indices.push(prev + k - 1, first + k - 1, prev + k, prev + k, first + k - 1, first + k)
      }
      prev = first
    }
  }
  function tree(x, z, h, style, edge = false, roof = 0) {
    const market = style === 'market'
    const copa = style === 'copa'
    const pine = style === 'pine',
      bare = style === 'bare',
      pruned = style === 'pruned' || copa,
      thin = style === 'thin'
    const radius = Math.min(0.317, h * 0.024) * (bare ? 0.79 : 1)
    const woodTone = pick([0x93806d, 0x88786b, 0x685e52, 0x8b7963])
    const leaf = pine
      ? pick([0x7f926b, 0x929144, 0x65754c])
      : bare
        ? 0x9f8261
        : thin
          ? 0xb4aa63
          : pick([0x9fa047, 0x8e914a, 0xadb05e, 0x908f45])
    block(x, z, edge ? 0.71 : radius + 0.04)
    if (edge) planter(x, z)
    shade(x, z, 3.42, 3.42, 0.229)
    shade(x, z, 2.23, 2.23)
    const base = vec(x, 0.09, z)
    const lean = radial(r() * TAU, h * (0.025 + 0.055 * r()), 0)
    const at = (t) => vec(x, h * t, z).addScaledVector(lean, t * t)
    const wash = at(Math.min(0.225, (1.05 + 0.36 * r()) / h))
    const crownBase = (roof + 0.625) / h
    const fork = at(market ? crownBase : pruned ? 0.305 : 0.177)
    limb(base, wash, radius * 1.23, radius * 0.925, 0xfff8eb, 12)
    limb(wash, fork, radius * 0.947, radius * 0.839, woodTone, 10)
    if (market) opening(x, z, roof)
    let stem = fork,
      thick = radius * 0.898
    const n = market ? 18 : pine ? 22 : copa ? 15 : pruned ? 7 : bare ? 10 : 14
    const start = r() * TAU
    for (let k = 0; k < n; k++) {
      const t = k / (n - 1),
        a = start + k * 2.399 + r() * 0.31
      const next = at(
        market
          ? crownBase + 0.025 + (0.792 - crownBase) * t
          : pruned
            ? 0.312 + 0.223 * t
            : 0.221 + 0.609 * t,
      ).add(radial(a * 0.54, 0.042 + r() * 0.059, 0))
      const top = radius * (0.82 - 0.721 * t)
      limb(stem, next, thick, top, woodTone)
      const span = pine
        ? 0.195 * (1 - t * 0.79)
        : pruned
          ? 0.213
          : (0.18 + 0.082 * sin(t * PI)) * (1 - 0.65 * t * t)
      const spread = h * span * (0.73 + r() * 0.51)
      const rise = pruned
        ? h * (0.32 + 0.091 * r())
        : pine
          ? h * (-0.02 + 0.063 * r())
          : Math.min(h * (0.09 + 0.162 * r()), h - next.y - 0.96)
      const end = next.clone().add(radial(a, spread, rise))
      const size = pruned
        ? 0.884
        : Math.max(0.89, h * (pine ? 0.174 : bare ? 0.146 : thin ? 0.157 : 0.185)) * (1 - t * 0.313)
      const kind = bare || (pruned && !copa && k % 3) || (thin && k % 4 === 2) ? 2 : pine ? 1 : 0
      branch(
        stem,
        end,
        Math.min(top * 0.87, radius * (pine ? 0.252 : 0.438)),
        woodTone,
        kind === 2 ? 0xaa916e : copa ? 0x608045 : leaf,
        kind,
        copa ? 1.227 : size,
      )
      stem = next
      thick = top * 1.05
    }
    if (!bare && !pruned) branch(stem, at(0.94), 0.034, woodTone, leaf, pine ? 1 : 0, h * 0.087)
  }
  function yucca(x, z, h) {
    const base = vec(x, 0.17, z),
      tip = vec(x, h, z)
    limb(base, tip, 0.141, 0.088, 0xa48757, 8)
    for (let k = 0; k < 14; k++) {
      const a = k * 2.398
      const from = tip.clone().add(radial(a, 0.058, -r() * 0.195))
      const end = from.clone().add(radial(a, 0.163 + r() * 0.236, -0.255 - r() * 0.522))
      limb(from, end, 0.039, 0.003, 0x9d733f, 3)
    }
    shade(x, z, 1.73, 1.79, 0.233)
  }
  return {
    tree,
    yucca,
    materials,
    finish() {
      wood.finish()
      leaves.finish()
    },
  }
}

// Market trees are a separate spatial group, sharing the two materials
// with Plaza 10 de Febrero. Their crowns start above the stall canopies.
export function marketTrees(obstacles, materials) {
  const root = new T.Group()
  const origin = sample(1571)
  root.name = 'Mercado Campero · arbolado'
  root.position.set(origin.x, 0, origin.z)
  const block = (x, z, r) => obstacles.push({ x: origin.x + x, z: origin.z + z, r })
  const grove = plazaTrees(root, {}, block, () => {}, materials)
  for (const [m, d, h, roof] of [
    [1551, 8.04, 13.8, 4.08],
    [1590, 8.64, 11.85, 4.27],
    [1593, 7.64, 14.54, 4.24],
  ]) {
    const q = sample(m)
    grove.tree(
      q.x - origin.x + d * cos(q.yaw),
      q.z - origin.z - d * sin(q.yaw),
      h,
      'market',
      false,
      roof,
    )
  }
  grove.finish()
  return root
}
