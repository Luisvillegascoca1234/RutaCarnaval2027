// Una pared blanca al sol del altiplano no es blanco de papel: por encima de
// 220 la luz la quema y no se lee el revoque. Comprime sólo los tonos claros
// y poco saturados, con su matiz.
export function encalado(c) {
  if (typeof c !== 'number') return c
  const v = [c >> 16 & 255, c >> 8 & 255, c & 255], m = Math.max(...v)
  if (m <= 220 || Math.min(...v) < 170) return c
  const k = (220 + (m - 220) * .15) / m
  return (c & ~0xffffff) | v.reduce((s, x) => s << 8 | Math.round(x * k), 0)
}
