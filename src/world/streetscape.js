import * as T from 'three'
import { sample, nodes, random, meters, nearest, profileAt, underBridge } from './path'
import { enAcera } from './enAcera'
import { farolasSeisAgosto } from './mobiliarioSeisAgosto'

// Poles run back from the crowd on the sidewalk. Cross cables and the
// distribution lines sag between actual supports, rather than a sky texture.
export function streetscape(scene, batch, cylinder, blocked) {
  const rand = random(5320)
  const wireCoordinates = []
  const cable = (a, b, y, sag, shift) => {
    let prev
    for (let j = 0; j <= 9; j++) {
      const t = j / 9
      const point = [
        a.x + (b.x - a.x) * t + shift * Math.cos(a.yaw),
        y - 4 * sag * t * (1 - t),
        a.z + (b.z - a.z) * t - shift * Math.sin(a.yaw),
      ]
      if (prev) wireCoordinates.push(...prev, ...point)
      prev = point
    }
  }
  const base = 0x746d66,
    iron = 0x424246
  let number = 0
  function pole(m, side) {
    if (side === 1 && Math.abs(m - 1895.53) < 0.3) m = 1890
    if (side === -1 && Math.abs(m - 2453.31) < 0.3) m = 2446.44
    // The two nearby grid supports on Petot are replaced by the thin
    // painted column on the western pavement and a line along Bolivar.
    if (side === 1 && m > 2684 && m < 2695) return null
    // Colegio San Francisco carries wall-mounted streetlamp arms instead of
    // a timber utility pole right in front of the cantilevered entrance.
    if (side === -1 && m > 1966 && m < 1979) return null
    const p = sample(m)
    const cos = Math.cos(p.yaw),
      sin = Math.sin(p.yaw)
    if (m > 2833 || underBridge(m) || (m > 2083 && m < 2420)) return null
    const profile = profileAt(m)
    const seis = m > 192 && m < 1475
    let offset = side * ((side === 1 ? profile.left : profile.right) + (seis ? 1.7 : 0.28))
    let x = p.x + offset * cos,
      z = p.z - offset * sin
    if (blocked(x, z) || nearest(x, z).dist < Math.abs(offset) - 0.3) return null
    // El perfil del recorrido no sigue cada quiebro del bordillo ni las
    // bocacalles: el poste busca la acera más próxima, hacia el muro o a lo largo.
    if (!enAcera(x, z)) {
      const cerca = []
      for (let d = 0; d <= 2.6; d += 0.2)
        for (let s = -6; s <= 6; s += 0.5) cerca.push([Math.hypot(d, s), d, s])
      cerca.sort((a, b) => a[0] - b[0])
      let sitio = false
      for (const [, d, s] of cerca) {
        const u = p.x + (offset + side * d) * cos + s * sin,
          v = p.z - (offset + side * d) * sin + s * cos
        if (!enAcera(u, v) || !enAcera(u - side * 0.24 * cos, v + side * 0.24 * sin) || blocked(u, v)) continue
        x = u
        z = v
        offset += side * d
        sitio = true
        break
      }
      // Junto al parque de Jach'a Flores no hay acera cerca: ahí no va poste.
      if (!sitio) {
        number++
        return null
      }
    }
    // The Pagador intersection has a narrow service mast on the roof edge
    // and a cantilever traffic light, both modelled with the actual shops.
    if (m < 170 || (m > 1678 && m < 1696) || (m > 1464 && m < 1508 && side === -1)) {
      number++
      return null
    }
    const box = (a, y, b, w, h, d, col, angle = 0) =>
      batch.box(x + a * cos + b * sin, y, z - a * sin + b * cos, w, h, d, col, p.yaw + angle)
    batch.model(cylinder, x, 4.73, z, 0.145, 9.47, 0.145, number % 3 ? base : 0x69564a)
    batch.model(cylinder, x, 0.47, z, 0.2, 0.94, 0.2, 0x918782)
    for (const y of [0.26, 0.48, 0.7]) batch.model(cylinder, x, y, z, 0.208, 0.11, 0.208, 0xb39554)
    for (const [y, w] of [
      [8.86, 1.19],
      [7.64, 0.7],
    ]) {
      box(0, y, 0, w + 0.1, 0.106, 0.127, iron)
      for (const a of [-0.4, 0, 0.4]) box(a * w, y + 0.14, 0, 0.084, 0.21, 0.099, 0x464947)
    }
    if (number % 4 === 0) {
      box(0, 6.28, 0, 1.07, 0.12, 0.55, iron)
      batch.model(cylinder, x + 0.28 * cos, 6.82, z - 0.28 * sin, 0.348, 0.96, 0.348, 0x9a9c92)
      batch.model(cylinder, x + 0.28 * cos, 7.32, z - 0.28 * sin, 0.374, 0.079, 0.374, iron)
      box(-0.19, 2.25, 0, 0.38, 0.62, 0.29, 0xa4a199)
      box(-0.2, 2.32, 0.169, 0.2, 0.13, 0.05, 0x242528)
    }
    if (!seis && (number % 2 === 0 || side < 0)) {
      const arm = -side
      box(arm * 0.7, 8.17, 0, 1.56, 0.079, 0.079, base)
      box(arm * 1.56, 8.16, 0, 0.83, 0.135, 0.33, iron)
      box(arm * 1.56, 8.065, 0, 0.66, 0.078, 0.28, 0xffefc9)
    }
    number++
    return { x, z, m, yaw: p.yaw }
  }
  for (let sign of [-1, 1]) {
    let prev
    for (let m = sign === 1 ? 11 : 4; m < meters - 113; m += 27 + rand() * 10) {
      // Leave the historic plaza and the sanctuary forecourt open.
      if (m > 2083 && m < 2420) continue
      const at =
        Math.abs(m - 1720.12) < 0.65
          ? 1716.1
          : Math.abs(m - 1725.5) < 0.65
            ? 1729.2
            : Math.abs(m - 1047) < 1.1
              ? 1050.6
              : m
      const p = pole(at, sign)
      if (!p) continue
      // La línea de 6 de Agosto se interrumpe ante el tablero de Villarroel.
      if (prev && prev.m < 186 && m > 186) prev = null
      if (prev && m - prev.m < 53 && Math.cos(p.yaw - prev.yaw) > 0.93) {
        cable(prev, p, 9.03, 0.48, 0.46)
        cable(prev, p, 9.03, 0.5, -0.46)
        cable(prev, p, 7.85, 0.71, 0)
        if (m > 1100) cable(prev, p, 7.85, 0.92, 0.26)
      }
      prev = p
    }
  }
  for (let i = 2; i < 12; i++) {
    if (i === 8 || i === 9) continue
    const m = nodes[i].meter + 12
    const l = pole(m, 1),
      r = pole(m, -1)
    if (l && r) {
      cable(l, r, 9.04, 0.61, 0)
      cable(l, r, 8.95, 0.95, 0.2)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(wireCoordinates, 3))
  const lines = new T.LineSegments(
    g,
    new T.LineBasicMaterial({
      color: 0x29242c,
      transparent: true,
      opacity: 0.47,
      depthWrite: false,
    }),
  )
  scene.add(lines)
  farolasSeisAgosto(batch, cylinder, blocked)
  // Storm drains and utility covers by the ends of the blocks.
  for (const { meter } of nodes.slice(1, 11)) {
    const { x, z, yaw } = sample(meter + 4.8)
    const cx = x + 2.1 * Math.cos(yaw),
      cz = z - 2.1 * Math.sin(yaw)
    batch.model(cylinder, cx, 0.008, cz, 0.42, 0.016, 0.42, 0x464245)
    batch.model(cylinder, cx, 0.019, cz, 0.356, 0.012, 0.356, 0x696769)
    for (let j = -2; j < 3; j++) batch.box(cx, 0.028, cz + j * 0.085, 0.43, 0.011, 0.025, iron)
    for (const side of [-1, 1]) {
      // Al doblar junto a la plaza el perfil cae en plena bocacalle.
      // Los sumideros de las ochavas van junto a la cuneta de cada recta.
      if (meter > 2100 && meter < 2400) continue
      const profile = profileAt(meter + 4.8)
      const gutter = (side === 1 ? profile.left : profile.right) - 0.29
      const ux = side * gutter * Math.cos(yaw),
        uz = -side * gutter * Math.sin(yaw)
      batch.box(x + ux, 0.01, z + uz, 0.51, 0.02, 0.96, 0x5b5452, yaw)
      for (let i = -4; i <= 4; i++)
        batch.box(
          x + ux + i * 0.093 * Math.sin(yaw),
          0.024,
          z + uz + i * 0.093 * Math.cos(yaw),
          0.409,
          0.015,
          0.044,
          0x333134,
          yaw,
        )
    }
  }
}
