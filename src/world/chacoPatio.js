// Cerco del patio de trenes, paradas 4–8. Las pintadas se reinterpretan
// en ocho paños sucesivos, del ladrillo expuesto a la esquina de Villarroel.
const colors = [
  ['#ad7862', '#947391', '#45a49b', '#272540', '#ebd389'],
  ['#b69d80', '#a45d4c', '#49969e', '#36344d', '#f8dca1'],
  ['#83a58d', '#d7bc58', '#488663', '#16455b', '#f4e4bf'],
  ['#b0a69d', '#93494a', '#b1a2a7', '#433436', '#f0e9e2'],
  ['#599497', '#73916e', '#b6c0a1', '#224854', '#ecd583'],
  ['#627e84', '#c56950', '#427d99', '#393443', '#eadbbe'],
  ['#326476', '#baa3a8', '#6b8a90', '#283548', '#e0d2be'],
  ['#d1bbb0', '#898984', '#999287', '#714e38', '#ce9c49'],
]
export function railArt(id, { c, rand, rect, line, text, wash }) {
  const i = id - 3
  const [bg, a, b, ink, edge] = colors[i]
  rect(0, 0, 512, 512, bg)
  wash(0, 0, 512, 420, '#4c352150', '#f0deb357')
  c.save()
  // Anisotropy compensates for the 12 m wide, 2.83 m tall walls.
  c.scale(1, 4)
  function stroke(path, col, w) {
    c.strokeStyle = col
    c.lineWidth = w
    c.stroke(path)
  }
  function draw(path, fill, color = ink) {
    c.fillStyle = fill
    const p = new Path2D(path)
    c.fill(p)
    stroke(p, color, 2.2)
  }
  for (let j = 0; j < 150; j++) {
    c.fillStyle = j % 2 ? '#fbe1ab3e' : '#22384b28'
    c.beginPath()
    c.arc(rand() * 512, rand() * 117, 2 + rand() * 14, 0, 6.29)
    c.fill()
  }
  for (let group = 0; group < 2; group++) {
    c.save()
    c.translate(group * 254, 9)
    if ((i === 1 && group === 0) || (i === 4 && group === 1)) {
      for (let j = 0; j < 13; j++) {
        const x = rand() * 194,
          y = 22 + rand() * 54
        const p = new Path2D()
        p.moveTo(x - 61, y - 19)
        p.bezierCurveTo(x + 21, y - 97, x - 12, y + 61, x + 112, y + 8)
        stroke(p, ink, 24)
        stroke(p, [edge, a, b, '#d69478', '#e6dbc3'][j % 5], 17)
        stroke(p, '#ffeadc6b', 2)
      }
    } else if ((i === 0 && group === 1) || (i === 7 && group === 0)) {
      // Small profile painted between angular pieces.
      draw('M10 71Q7 12 63 9Q92 9 107 31L79 28L59 46L80 54L50 49L35 37L20 66L42 77L44 97L8 89Z', b)
      draw('M41 45Q76 16 84 44L95 63L83 62L83 82L57 75L51 95L35 91L42 68Z', '#d5c5ae')
      draw('M52 50L79 46L74 55L58 54Z', '#faf4da')
      draw('M63 50L69 47L68 54Z', ink)
      draw('M45 42Q85 -6 99 41L61 27L47 46Z', a)
      c.translate(110, 0)
      c.scale(0.57, 1)
    }
    if ((i === 2 && group === 1) || (i === 3 && group === 0)) {
      c.save()
      c.translate(9, 25)
      c.rotate(-0.08)
      c.textAlign = 'left'
      c.font = 'italic 900 68px Arial'
      c.lineWidth = 9
      c.strokeStyle = ink
      const name = i === 3 ? 'ORURO' : 'BOLIVIA'
      c.strokeText(name, 0, 55, 231)
      c.lineWidth = 6
      c.strokeStyle = edge
      c.strokeText(name, 0, 55, 231)
      c.fillStyle = a
      c.fillText(name, 0, 55, 231)
      c.restore()
    } else if (!((i === 1 && group === 0) || (i === 4 && group === 1))) {
      c.lineJoin = 'round'
      const d = [
        'M-6 11L18 2L48 33L56 1L71 18L48 66L52 86L12 62L6 91L-9 78L9 31L33 51Z',
        'M-3 15L21 2L40 15L66 2L51 33L36 32L46 47L33 63L53 52L42 84L7 72L-4 87L9 37L25 21Z',
        'M7 36Q-8 5 27 4L56 23L40 37L27 20L14 44L47 31L64 56L44 88L37 68L20 73L2 62L23 42Z',
        'M-11 31L15 5L34 20L58 1L42 31L64 53L51 85L19 54L15 79L-4 85L3 49L22 42L31 54L24 22Z',
      ]
      for (let j = 0; j < 5; j++) {
        c.save()
        c.translate(8 + j * 46, rand() * 15)
        c.transform(1, rand() * 0.43 - 0.17, rand() * 0.45 - 0.27, 0.84 + rand() * 0.21, 0, 0)
        const p = new Path2D(d[Math.floor(rand() * 4)])
        stroke(p, edge, 7)
        stroke(p, ink, 4.4)
        c.fillStyle = j % 3 ? (group ? b : a) : group ? a : b
        c.fill(p)
        stroke(p, '#f1e2c87e', 0.93)
        c.fillStyle = '#e1eff16a'
        for (let k = 0; k < 24; k++) c.fillRect(rand() * 50, 7 + rand() * 68, rand() * 3, 1.3)
        c.restore()
      }
    }
    c.restore()
  }
  c.restore()
  rect(0, 461, 512, 51, 0xab9d84)
  if (i === 7) text('LA PAZ', 317, 483, 67, 33, 0x493f37)
  for (let j = 0; j < 28; j++) {
    const y = j * 18.5
    line(0, y, 512, y, '#361f2173', 2.42)
    line(0, y + 2, 512, y + 2, '#fce9cf73', 1.52)
    for (let k = 0; k < 48; k++) {
      const x = (k - (j % 2) * 0.5) * 11.1
      rect(x, y, 10.45, 17.4, rand() < 0.48 ? '#fff6cb11' : '#35130f19')
      rect(x, y, 1.21, 18.4, '#52352e50')
    }
  }
  for (let i = 0; i < 14342; i++) {
    const y = rand() * 512
    rect(rand() * 512, y, rand() * 2 + 1, rand() * 5 + 2, rand() < 0.46 ? '#56483a3c' : '#ffeec54f')
  }
}

export function railRelief(id, { box, w, profile: { h } }) {
  const W = w.width
  box(0, h, -0.113, W, 0.117, 0.569, 0xc59466)
  box(0, h + 0.075, -0.131, W, 0.049, 0.558, 0xcdc2b9)
  box(0, 0.286, 0.064, W, 0.308, 0.146, 0x9e998a)
  for (let j = 0; j < 4; j++) {
    const x = W * (j / 4 - 0.482)
    box(x, h * 0.503, 0.113, 0.147, h, 0.147, 0xb1a697)
    box(x, h + 0.093, 0.024, 0.267, 0.143, 0.373, 0xbaa789)
    box(x, h + 0.17, 0.017, 0.334, 0.058, 0.437, 0xf5ebd6)
    for (let k = 1; k < 9; k++) box(x, k * 0.291, 0.189, 0.155, 0.015, 0.014, 0x928269)
  }
}
