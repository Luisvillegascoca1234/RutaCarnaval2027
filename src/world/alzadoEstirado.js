// Corrige las alturas de un alzado ya dibujado cuando una medición mejor
// cambia sus niveles. niveles = [[dibujado, real], ...] de abajo arriba; entre
// ellos se interpola y por encima sigue la última pendiente. Los rótulos se
// mueven sin deformar la letra, y los balaustres conservan su alto.
export function estirado(estilo, niveles) {
  const tramo = (y, i, j) => {
    let k = 1
    while (k < niveles.length - 1 && y > niveles[k][i]) k++
    const a = niveles[k - 1], b = niveles[k]
    return a[j] + (y - a[i]) * (b[j] - a[j]) / (b[i] - a[i])
  }
  const f = (y) => y <= 0 ? y : tramo(y, 0, 1)
  const envuelve = (g) => {
    const p = ([a, y, d]) => [a, f(y), d]
    const medio = (y, h) => { const lo = f(y - h / 2), hi = f(y + h / 2); return [(lo + hi) / 2, hi - lo] }
    const q = {
      ...g, H: tramo(g.H, 1, 0),
      plano: (...x) => envuelve(g.plano(...x)),
      box(a, y, d, b, h, t, c, giro) { const [m, l] = medio(y, h); g.box(a, m, d, b, giro ? h : l, t, c, giro) },
      quad: (a, b, c, d, col) => g.quad(p(a), p(b), p(c), p(d), col),
      panel(a, y, d, b, h, ...resto) { const [m, l] = medio(y, h); g.panel(a, m, d, b, l, ...resto) },
      mosaico(a, y, d, b, h, ...resto) { const [m, l] = medio(y, h); g.mosaico(a, m, d, b, l, ...resto) },
      line: (a, y, b, z, ...resto) => g.line(a, f(y), b, f(z), ...resto),
      label: (t, a, y, ...resto) => g.label(t, a, f(y), ...resto),
      round: (a, lo, hi, ...resto) => g.round(a, f(lo), f(hi), ...resto),
      ring: (a, y, ...resto) => g.ring(a, f(y), ...resto),
      railing: (a, y, ...resto) => g.railing(a, f(y), ...resto),
      flag: (a, y, ...resto) => g.flag(a, f(y), ...resto),
      lamp: (a, y, ...resto) => g.lamp(a, f(y), ...resto),
      arch: (a, y, d, rx, ry, ...resto) => g.arch(a, f(y), d, rx, f(y + ry) - f(y), ...resto),
      grille(a, y, d, b, h, ...resto) { const [m, l] = medio(y, h); g.grille(a, m, d, b, l, ...resto) },
      frame(a, y, d, b, h, ...resto) { const [m, l] = medio(y, h); g.frame(a, m, d, b, l, ...resto) },
    }
    q.band = (y, h, t, c, d = 0) => q.box(g.W / 2, y, d + t / 2, g.W, h, t, c)
    return q
  }
  return (g, detalle) => estilo(envuelve(g), detalle)
}
