import { marca } from './carpinteria'
import { MADERA } from './materia'

// Piezas de carpintería y albañilería de la avenida. Las molduras y
// logotipos pequeños se añaden en el segundo pase de cada celda.
export const cal = 0xf7f2e5,
  blanco = 0xf4f2ef,
  gris = 0x988f82,
  oscuro = 0x332d2a,
  vino = 0x8d3c31,
  pino = 0x905630,
  hierro = 0x343536,
  piedra = 0xada397,
  rojo = 0xbf2c2d,
  lados = [-1, 1]

export function revestir(g, h, c, tile = 'piedra', base = 0.13, d = 0.014, paso = 2.15) {
  const n = Math.ceil(g.W / paso),
    b = g.W / n
  for (let i = 0; i < n; i++) g.panel((i + 0.5) * b, (base + h) * 0.5, d, b, h - base, c, tile)
}

export function puertaVieja(g, detalle, x, b, h, c = pino, d = 0.045, cuarterones = 3) {
  const { panel, box, frame } = g,
    y = 0.144 + h * 0.5
  c = marca(MADERA, c)
  const vidrio = h > 2.451 ? 0.402 : 0.28
  if (!detalle) {
    panel(x, y, d, b + 0.15, h + 0.075, oscuro)
    box(x, y, d + 0.009, b, h, 0.065, c)
    panel(x, y + h / 2 - vidrio / 2 - 0.091, d + 0.061, b - 0.123, vidrio, 0x5e5652, 'cristal')
    return
  }
  const n = Math.max(1, Math.round(b / 0.867))
  for (let j = 0; j < n; j++) {
    const hoja = x - b / 2 + ((j + 0.5) * b) / n
    const alto = (h - vidrio - 0.195) / cuarterones
    for (let k = 0; k < cuarterones; k++) {
      const y = 0.225 + alto * (k + 0.5)
      frame(hoja, y, d + 0.083, b / n - 0.196, alto - 0.141, c, 0.043, 0.062)
      panel(hoja, y, d + 0.084, b / n - 0.215, alto - 0.164, 0xcaa380, 'madera')
    }
    for (const s of lados)
      panel(
        hoja + ((s * b) / n) * 0.244,
        y + h / 2 - vidrio / 2 - 0.091,
        d + 0.078,
        0.028,
        vidrio,
        c,
      )
  }
  for (const j of [-1, 0, 1]) box(x + b * j * 0.495, y, d + 0.062, 0.053, h, 0.081, c)
  for (const s of lados) box(x + 0.127 * s, 1.182, d + 0.117, 0.04, 0.133, 0.053, 0xb69e62)
  box(x, 0.15, d + 0.078, b + 0.148, 0.089, 0.42, gris)
}

export function fronton(g, x, y, b, alto, c = cal, d = 0.196) {
  const { quad, line, box } = g
  quad([x - b / 2, y, d], [x + b / 2, y, d], [x, y + alto, d], [x, y + alto, d], c)
  box(x, y - 0.063, d / 2, b + 0.157, 0.126, d + 0.11, c)
  for (const s of lados) {
    const a = x + s * b * 0.513
    line(a, y, x, y + alto, d + 0.063, 0.102, c)
    line(a - s * 0.085, y, x, y + alto - 0.126, d + 0.028, 0.034, gris)
  }
}

export function rombo(g, x, y, b, h, d, c) {
  g.quad([x - b / 2, y, d], [x, y - h / 2, d], [x + b / 2, y, d], [x, y + h / 2, d], c)
}

export function vidrieraGemela(g, detalle, x, y, b, h, c = pino, d = 0.065) {
  const { panel, arch, box } = g,
    r = b / 4 - 0.032
  const cima = y + h / 2 - 0.352
  for (const s of lados) {
    const a = x + (s * b) / 4
    if (!detalle) {
      panel(a, y - 0.186, d, 2 * r, h - 0.352, 0xe6e0da, 'visillo')
      arch(a, cima, d + 0.071, r, 0.33, 0.042, c, 0x4a4135, 12, 0.068)
    } else {
      for (const k of [-1, 0, 1]) panel(a + k * r, y - 0.186, d + 0.048, 0.061, h - 0.31, c)
      panel(a, cima - 0.021, d + 0.065, 2 * r, 0.048, c)
      panel(a, cima + 0.133, d + 0.066, 0.041, 0.297, c)
    }
  }
  if (!detalle) box(x, y - h / 2 - 0.061, d + 0.061, b + 0.24, 0.122, 0.243, c)
}

export function arcoRejado(g, detalle, x, base, b, h, c = hierro, d = 0.055) {
  const { panel, arch, line, frame } = g,
    y = base + h - 0.66
  if (!detalle) {
    panel(x, (base + y) / 2, d, b, y - base, 0xccc9b5, 'visillo')
    arch(x, y, d + 0.081, b / 2, 0.626, 0.093, c, 0x4e4438, 14, 0.076)
  } else {
    frame(x, (base + y) / 2, d + 0.121, b, y - base, c, 0.075, 0.102)
    for (let j = -5; j <= 5; j++) {
      const t = j / 5.6,
        a = x + (t * b) / 2,
        alto = y - base + 0.646 * Math.sqrt(1 - t * t)
      panel(a, base + alto / 2, d + 0.071, 0.031, alto, c)
    }
    for (let j = 1; j <= 7; j++) {
      const f = (Math.PI * j) / 8
      line(x, y, x + (b / 2) * Math.cos(f), y + 0.627 * Math.sin(f), d + 0.082, 0.031, c)
    }
  }
}

export function cajero(g, x, y, b, d, tono) {
  const { box, panel, label } = g
  box(x, y, d, b, 1.666, 0.327, 0x9e9d96)
  panel(x, y + 0.305, d + 0.177, b - 0.053, 0.722, tono)
  panel(x, y + 0.301, d + 0.199, b * 0.58, 0.438, 0x1e282b)
  panel(x, y + 0.311, d + 0.211, b * 0.5, 0.361, 0x567693)
  for (const s of lados)
    for (let i = -1; i <= 1; i++)
      panel(x + s * b * 0.375, y + 0.332 + 0.111 * i, d + 0.203, 0.072, 0.032, cal)
  box(x, y - 0.194, d + 0.272, b - 0.142, 0.061, 0.242, gris, -0.17)
  box(x, y - 0.42, d + 0.185, b * 0.608, 0.093, 0.108, oscuro)
  label('ATM', x, y + 0.75, d + 0.187, b * 0.394, 0.111, tono)
}

// Paños de aluminio sobre líneas quebradas. Con plano() también cubren
// los dos retornos de los miradores, con el vidrio en su plano real.
export function vidrios(
  g,
  detalle,
  x,
  y,
  b,
  h,
  d,
  c = 0xb1ac9e,
  bronce = false,
  hojas = 4,
  marco = hierro,
) {
  if (!detalle) {
    g.panel(x, y, d, b, h, 0x242425)
    for (let j = 0; j < hojas; j++) {
      const tono = bronce && j % 4 === 2 ? 0xb39478 : c
      g.panel(
        x + b * ((j + 0.5) / hojas - 0.5),
        y,
        d + 0.009,
        b / hojas - 0.025,
        h - 0.037,
        tono,
        bronce ? 'visillo' : 'espejo',
      )
    }
  } else {
    for (let j = 0; j <= hojas; j++)
      g.panel(x + b * (j / hojas - 0.5), y, d + 0.037, 0.036, h, marco)
    g.panel(x, y + h * 0.261, d + 0.044, b, 0.033, marco)
  }
}

export function kiosco(g, detalle, x, d, tono, toldo = tono) {
  const { box, panel } = g
  if (!detalle) {
    box(x, 0.647, d, 1.483, 1.048, 0.932, tono)
    box(x, 1.62, d - 0.464, 1.471, 1.173, 0.038, tono)
    for (const s of lados) box(x + s * 0.69, 1.672, d + 0.016, 0.04, 1.098, 0.957, tono)
    box(x, 2.178, d + 0.046, 1.599, 0.074, 1.364, toldo, -0.232)
    box(x, 1.115, d + 0.511, 1.587, 0.084, 0.291, piedra)
    panel(x, 1.61, d - 0.425, 1.414, 0.963, 0xbeb5a7, 'abarrotes')
    return
  }
  box(x, 1.956, d + 0.718, 1.587, 0.153, 0.056, toldo)
  for (let i = -6; i <= 6; i++) panel(x + i * 0.108, 0.649, d + 0.49, 0.023, 0.83, 0x62362a)
  for (const s of lados) {
    const t = g.plano(x + 0.727 * s, d - s * 0.455, x + 0.727 * s, d + s * 0.455)
    t.panel(0.456, 0.701, 0.014, 0.913, 1.11, tono, 'cortinaMetal')
  }
  for (let i = 0; i < 6; i++) {
    const a = x + 0.236 * (i - 2.5)
    const c = [0x5a80be, 0x7aaf59, rojo, 0xecaf2c, 0x3771a8, 0xf6df9a][i]
    box(a, 1.245, d + 0.396, 0.207, 0.206, 0.392, c)
    panel(a, 1.247, d + 0.599, 0.171, 0.119, cal, 'afiches')
    box(a, 1.777, d + 0.288, 0.182, 0.324, 0.117, c)
    panel(a, 1.771, d + 0.361, 0.126, 0.208, cal, 'afiches')
  }
}

export function tigo(g,x,y,d,r) {
  for (const [u,v,s,c] of [[-1.83,.578,.157,0xc22b38],[-1.48,.074,.449,0x81b134],[-.981,.329,.617,0xeac635],[0,0,1,0x253e82]])
    g.ring(x+r*u,y+r*v,d+=.004,0,0,r*s,c,20)
  g.label('tigo',x,y+.092*r,d+.01,1.674*r,.682*r,cal)
  for (let j=0;j<8;j++) {
    const p=i=>[x+r*(.077+.081*i),y+r*(-.39-.213*Math.sin(Math.PI*i/8))]
    g.line(...p(j),...p(j+1),d+.01,.056*r,cal)
  }
}
