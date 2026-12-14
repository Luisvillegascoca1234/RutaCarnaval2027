import assert from 'node:assert/strict'
import { gradedPavement, divideGrade, altitude, uphill } from '../src/world/grade.js'

// Continuidad y orientación del pavimento al cruzar Montes y Petot.
const pavement = gradedPavement()
const { position, uv, normal } = pavement.attributes
let area = 0,
  maxDelta = 0
for (let i = 0; i < pavement.index.count; i += 3) {
  const vertices = [0, 1, 2].map((k) => {
    const idx = pavement.index.getX(i + k)
    const x = position.getX(idx),
      z = position.getZ(idx)
    assert.ok(Math.abs(uv.getX(idx) - (x + 2400) / 3600) < 1e-6)
    assert.ok(Math.abs(uv.getY(idx) - (2500 - z) / 3600) < 1e-6)
    assert.ok(normal.getY(idx) > 0.999)
    return [x, z]
  })
  const [[x0, z0], [x1, z1], [x2, z2]] = vertices
  const signed = (x2 - x0) * (z1 - z0) - (x1 - x0) * (z2 - z0)
  assert.ok(signed > 0)
  area += signed * 0.5
  const mean = vertices.reduce((sum, q) => sum + altitude(...q), 0) / 3
  const center = altitude((x0 + x1 + x2) / 3, (z0 + z1 + z2) / 3)
  maxDelta = Math.max(maxDelta, Math.abs(mean - center))
}
assert.ok(Math.abs(area - 3600 * 3600) < 1)
assert.ok(maxDelta < 1e-5)
assert.ok(altitude(-1300, 1050) > altitude(-1050, 1130))
assert.ok(altitude(-990, 1180) === 0)
const p = [-915, 0.126, 1170, -1341, 0.126, 1050, -1460, 0.126, 1131]
const rgb = [0, 0, 1, 1, 0, 0, 0, 1, 0]
const tex = [0, 0, 1, 0, 0, 1]
const faces = [0, 1, 2]
divideGrade(p, faces, tex, rgb)
assert.ok(faces.length > 9)
for (let j = 0; j < faces.length; j += 3) {
  const ts = faces.slice(j, j + 3).map((i) => {
    assert.equal(tex[i * 2], rgb[i * 3])
    assert.equal(tex[i * 2 + 1], rgb[i * 3 + 1])
    return uphill(p[i * 3], p[i * 3 + 2])
  })
  for (const edge of [0, 282])
    assert.ok(Math.min(...ts) >= edge - 1e-6 || Math.max(...ts) <= edge + 1e-6)
}
console.log({ triangles: pavement.index.count / 3, area, maxDelta })
pavement.dispose()
