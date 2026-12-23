// Paños apilados en un mismo muro: [s0, s1, y0, y1] por orden de aparición, o
// null si no cuentan. Devuelve la profundidad de cada uno: el de arriba va en
// `tope` y los que tapa bajan por escalones, porque dos planos a la misma
// distancia parpadean al moverse la cámara.
export function escalonar(paños, tope, fondo = 0) {
  const capas = []
  for (let i = paños.length - 1; i >= 0; i--) {
    const a = paños[i]
    capas[i] = 0
    if (a) for (let k = i + 1; k < paños.length; k++) {
      const b = paños[k]
      if (b && Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > .02 && Math.min(a[3], b[3]) - Math.max(a[2], b[2]) > .02) capas[i] = Math.max(capas[i], capas[k] + 1)
    }
  }
  const paso = (tope - fondo) / (Math.max(0, ...capas) + 1)
  return capas.map((n) => tope - n * paso)
}
