import * as T from 'three'
import { lazyCanvasTexture } from './gpuMemory'
import { sample, random } from './path'

function kiosk({ box, beam }, block) {
  const r = random(881)
  const dx = -2.0
  for (const s of [-1, 1]) {
    const z = s * 1.349
    box(0x5f4a41, -12 + dx, 1.211, z, 0.091, 2.422, 2.692)
    box(0x314f83, -11.536 + dx, 2.484, z, 1.724, 0.078, 2.733, 0, 0, -0.142)
    box(s === 1 ? 0x2a5181 : 0x414369, -10.684 + dx, 2.267, z, 0.057, 0.221, 2.733)
    for (const t of [-1, 1])
      beam(0x67615e, [-10.882 + dx, 0.13, z + t * 1.295], [-10.882 + dx, 2.376, z + t * 1.295], 0.031)
    box(0x234184, -11.446 + dx, 0.586, z, 0.844, 0.917, 2.57)
    for (let a = -1; a <= 1; a++) block(-11.436 + dx, z + a * 0.815, 0.459)
    for (let k = 0; k < 4; k++) {
      box(0xae8d6c, -11.666 + dx, 1.048 + k * 0.287, z, k ? 0.462 : 1.486, 0.054, 2.589)
      for (let j = 0; j < 16; j++) {
        const palette = [0xe39f42, 0x286597, 0xb64f2d, 0xdbc547, 0x549455, 0xa03f3d]
        const y = 1.195 + k * 0.287,
          d = z + (j - 7.5) * 0.154,
          x = (k ? -11.462 : -11.104) + dx
        box(palette[Math.floor(r() * 6)], x, y, d, 0.165, 0.194 + r() * 0.059, 0.136)
        box(0xf4d9a4, x + 0.081, y + 0.01, d, 0.016, 0.058, 0.093)
      }
    }
  }
}

// Bare advertising frame on the west wall just south of the footbridge.
function scaffold({ beam, orb }) {
  const steel = 0x9f9d94
  const dx = -2.0
  for (let j = 0; j < 5; j++) {
    const x = -12.97 + dx - j * 1.445
    beam(steel, [x, 2.98, 0], [x, 10.14, 0], 0.052)
    if (j % 2 === 0) beam(steel, [x, 3.05, -2.184], [x, 9.521, 0], 0.059)
  }
  for (let j = 0; j < 6; j++)
    beam(steel, [-18.78 + dx, 3.18 + j * 1.378, 0], [-12.901 + dx, 3.18 + j * 1.378, 0], 0.044)
  beam(steel, [-18.716 + dx, 3.18, 0], [-12.968 + dx, 10.091, 0], 0.029)
  beam(steel, [-18.716 + dx, 10.091, 0], [-12.968 + dx, 3.18, 0], 0.029)
  const r = random(912)
  beam(0x574139, [-17 + dx, 1, 6], [-17 + dx, 9.428, 6], 0.167)
  for (let i = 0; i < 86; i++) {
    const t = r(),
      radius = (1 - t) * 2.61
    orb(
      [0x374131, 0x475442, 0x555f48][i % 3],
      -17 + dx + Math.sin(i) * radius,
      5.2 + t * 4.51 + r(),
      6 + Math.cos(i) * radius,
      0.731,
      0.826,
      0.883,
    )
  }
}

function billboard(place) {
  const mesh = place(
    sample(599.06),
    ({ box }) => {
      box(0x797573, 17.498, 10.17, 0, 10.786, 5.998, 0.221)
    },
    145,
  )
  const map = lazyCanvasTexture(
    () => {
      const canvas = document.createElement('canvas')
      canvas.width = 768
      canvas.height = 420
      const c = canvas.getContext('2d')
      const bg = c.createLinearGradient(0, 185, 0, 428)
      bg.addColorStop(0, '#fcfcfa')
      bg.addColorStop(0.78, '#cbe3e8')
      bg.addColorStop(1, '#80c08d')
      c.fillStyle = bg
      c.fillRect(0, 0, 768, 420)
      for (const [word, y, size, color] of [
        ['NUTRICIÓN', 93, 64, '#525660'],
        ['HERBALIFE', 161, 67, '#6bab56'],
        ['Una vida activa', 213, 32, '#5d6066'],
        ['y saludable', 250, 32, '#5d6066'],
      ]) {
        c.fillStyle = color
        c.font = 'bold ' + size + 'px Arial'
        c.fillText(word, 52, y)
      }
      for (const [color, path] of [
        ['#362e37', 'M486 421 Q499 352 490 227 Q452 13 602 29 Q716 40 694 230 L758 420Z'],
        ['#deaca1', 'M438 420 Q474 258 573 235 L563 187 H635 L640 236 Q750 276 768 420Z'],
        ['#1991b2', 'M473 420L525 252 Q601 396 673 245 L748 420Z'],
        ['#f1c5b8', 'M537 111 Q632 118 646 67 Q694 184 596 224 Q524 211 537 111Z'],
        ['#914b50', 'M566 173 Q599 184 618 170 Q599 204 566 173'],
        ['#553c3c', 'M549 130 Q563 119 578 132 Q565 138 549 130 M606 128 Q625 115 637 126 Q624 134 606 128'],
      ]) {
        c.fillStyle = color
        c.fill(new Path2D(path))
      }
      return canvas
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
    },
  )
  const ad = new T.Mesh(new T.PlaneGeometry(10.714, 5.923), new T.MeshLambertMaterial({ map }))
  ad.rotation.y = Math.PI
  ad.position.set(17.498, 10.17, -0.118)
  mesh.add(ad)
}

export function leonStreet(place) {
  billboard(place)
  place(sample(912.64), scaffold, 172)
  place(sample(1014.27), kiosk, 106)
  place(
    sample(840),
    ({ box }) => {
      const r = random(84)
      for (let i = 0; i < 116; i++)
        box(
          [0xb09475, 0xa49984, 0xa37056, 0xa46e59][i % 4],
          -15.47 - 4 * r(),
          0.354 + r() * 0.286,
          6.93 * (r() - 0.5),
          0.213 + 0.617 * r(),
          0.124 + 0.271 * r(),
          0.23 + r() * 0.521,
          r() * 0.31,
          r() * 3,
          r() * 0.376,
        )
    },
    92,
  )
  place(
    sample(968),
    ({ orb, beam }) => {
      const r = random(681)
      for (let i = 0; i < 13; i++) {
        const x = 13.796,
          z = i * 1.613 - 9.713
        if (i % 5 === 0) continue
        for (let j = 0; j < 6; j++) {
          const p = [x - r() * 0.28, 1.31 + r() * 0.963, z + r() * 1.021 - 0.43]
          beam(0x5d4736, [x, 0.22, z], p, 0.026)
          for (let k = 0; k < 6; k++) {
            const v = [p[0] + r() * 0.16, p[1] + r() * 0.471 - 0.217, p[2] + r() * 0.653 - 0.31]
            beam(0x615747, p, v, 0.016, 4)
            orb([0x575e42, 0x53613f, 0x636749, 0x62574a][k % 4], ...v, 0.094, 0.131, 0.185)
          }
        }
      }
    },
    96,
  )
}
