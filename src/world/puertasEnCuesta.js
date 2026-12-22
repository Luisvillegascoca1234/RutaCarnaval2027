import { altitude } from './grade'

// En una cuesta la casa queda a nivel y el suelo pasa por delante. Cada puerta
// guarda su alto sobre la acera que tiene delante y las rejas del lado alto
// suben, hasta donde deja la planta de arriba. La faja sigue al dintel.
export function aNivel(g) {
  const { p, W, H } = g
  if (p.nivelar !== true || p.vereda) return g
  const cota = (a) => { const [x, , z] = g.pt(a, 0, 0); return altitude(x, z) }
  const centro = cota(W / 2), sube = (f) => cota(f * W) - centro
  if (Math.abs(sube(0)) < .25 && Math.abs(sube(1)) < .25) return g
  const altos = [...(p.vanos || []).map((v) => v[5]), ...(p.vuelos || []).map((v) => v[2]), p.vuelo ? 2.95 : H, H].filter((y) => y > 2.7)
  const tope = Math.min(...altos) - (p.holgura ?? .22)
  let dintel = 0
  const vanos = p.vanos?.map((v) => {
    const [t, f, b, h, c, y0 = .1, o] = v
    if (y0 > 2.7) return v
    const d = sube(f), puerta = y0 < .5
    const alto = puerta ? Math.max(1.25, Math.min(Math.max(tope, y0 + h), y0 + h + d)) - y0 : h
    const base = puerta ? y0 : y0 + Math.max(0, Math.min(d, tope - y0 - h))
    dintel = Math.max(dintel, base + alto)
    return [t, f, b, alto, c, base, o]
  })
  const losa = Math.min(dintel + .12, tope + .08)
  const subir = (y) => (y > 2.4 && y < losa ? losa : y)
  return { ...g, p: { ...p, vanos, bandas: p.bandas?.map(([y, ...r]) => [subir(y), ...r]), armazon: p.armazon && { ...p.armazon, primera: subir(p.armazon.base ?? 3) } } }
}
