import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, revestir } from './octubreNortePiezas'

export const nogal = 0x674234,
  madera = 0x834930,
  fresa = 0xb25046,
  piedra = 0x948773,
  humo = 0x786f62

// Las puertas de este tramo tienen banderola de vidrio encima del dintel
// y cuarterones altos. En las de cuatro hojas se repite el herraje.
export function puerta(g, detalle, x, b, h, c, marco = cal, vano = 0.131) {
  const alto = h - 0.318,
    y = 0.136 + alto / 2,
    n = Math.max(1, Math.round(b / 0.688))
  const { panel, frame, box } = g
  if (!detalle) {
    panel(x, 0.135 + h / 2, 0.061, b + 0.097, h + 0.056, 0x3d3531)
    box(x, y, 0.087, b, alto, 0.059, c)
    panel(x, 0.135 + h - 0.154, 0.077, b, 0.281, 0x93765b, 'cristal')
    if (vano) frame(x, 0.135 + h / 2, 0.166, b + 0.018, h, marco, vano, 0.153)
    return
  }
  for (let j = 0; j < n; j++) {
    const a = x - b / 2 + ((j + 0.5) * b) / n
    for (let k = 0; k < 3; k++) {
      const cy = 0.144 + (alto * (k + 0.5)) / 3
      panel(a, cy, 0.122, b / n - 0.137, alto / 3 - 0.119, 0x382b25)
      panel(a, cy, 0.126, b / n - 0.201, alto / 3 - 0.184, c)
      frame(a, cy, 0.15, b / n - 0.185, alto / 3 - 0.168, c, 0.022, 0.041)
    }
    panel(a, 0.112 + h - 0.145, 0.103, 0.054, 0.313, c)
    box(a - b / (2 * n), y, 0.117, 0.037, alto, 0.044, 0x473129)
  }
  box(x, 0.128 + h - 0.302, 0.132, b, 0.073, 0.109, c)
  box(x, 0.154, 0.124, b + 0.116, 0.114, 0.332, piedra)
  box(x + 0.093, 1.21, 0.166, 0.045, 0.149, 0.066, 0xbc9759)
}

export function medidor(g, x, y = 1.231) {
  const { panel, box, line } = g
  box(x, y, 0.071, 0.288, 0.368, 0.084, 0x87877a)
  panel(x, y + 0.071, 0.12, 0.181, 0.127, 0x313438)
  g.frame(x, y, 0.164, 0.316, 0.411, hierro, 0.021, 0.047)
  for (const s of lados)
    line(x - s * 0.153, y - 0.199, x + s * 0.153, y + 0.199, 0.157, 0.021, hierro)
}

export function ventanaBaja(g, detalle, x, b, y = 1.975, h = 1.47, c = nogal) {
  ventana(g, detalle, x, y, b, h, c, 'visillo', 0.037, Math.max(2, Math.round(b / 0.536)))
  if (detalle) rejas(g, x, y, 0.162, b, h, hierro)
}

// Las juntas alternas de los sillares y el arranque de los muros son
// visibles en el costado del consultorio y en la tapia de Ballivián.
export function sillar(g, detalle, alto, color, junta = 0xcabfb5, filas = 2, b = 0.487, d = 0.016) {
  if (!detalle) {
    revestir(g, alto, color, 'cemento', 0.118, d)
    return
  }
  const h = (alto - 0.119) / filas
  for (let i = 0; i < filas; i++) {
    let y = 0.119 + i * h
    g.panel(g.W / 2, y + h, d + 0.006, g.W, 0.019, junta)
    for (let x = b * (i % 2 ? 0.4 : 0.96); x < g.W; x += b)
      g.panel(x, y + h / 2, d + 0.007, 0.019, h, junta)
  }
}
