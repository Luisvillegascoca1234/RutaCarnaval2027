// Dos paños de distinto color en el mismo plano se pelean por cada punto y de
// lejos la pared sale a cuadros. Aquí el que se dibujó después, o el que
// lleva muestra del atlas, queda cuatro milímetros por delante del otro.
const { abs, hypot, max, min, round } = Math
const JUNTO = .0035, PASO = .004

// Caras verticales y rectangulares de más de un palmo desde el vértice `n`.
function caras({ p, c, i }, n, lista) {
  let k = i.length
  while (k && i[k - 1] >= n) k--
  for (; k + 5 < i.length; k += 6) {
    const v = i[k] - i[k] % 4 + n % 4
    if (v < n || max(i[k + 1], i[k + 2], i[k + 4], i[k + 5]) > v + 3) continue
    const o = v * 3, x = p[o], y = p[o + 1], z = p[o + 2]
    let t0 = 0, t1 = 0, y0 = y, y1 = y, X = 0, Z = 0, largo = 0
    for (let q = o + 3; q < o + 12; q += 3) {
      const a = p[q] - x, b = p[q + 2] - z, l = hypot(a, b)
      if (l > largo) { largo = l; X = a / l; Z = b / l }
      y0 = min(y0, p[q + 1]); y1 = max(y1, p[q + 1])
    }
    if (largo < .2 || y1 - y0 < .06 || largo * (y1 - y0) < .05) continue
    let recta = true, giro = 0
    for (let q = o + 3; q < o + 12; q += 3) {
      const a = p[q] - x, b = p[q + 2] - z, t = a * X + b * Z
      recta &&= abs(a * Z - b * X) < .001 && min(p[q + 1] - y0, y1 - p[q + 1]) < .02
      t0 = min(t0, t); t1 = max(t1, t)
    }
    if (!recta) continue
    // Hacia dónde mira: producto de las dos primeras aristas del triángulo.
    const [A, B, C] = [i[k] * 3, i[k + 1] * 3, i[k + 2] * 3]
    const tb = (p[B] - p[A]) * X + (p[B + 2] - p[A + 2]) * Z, tc = (p[C] - p[A]) * X + (p[C + 2] - p[A + 2]) * Z
    giro = tb * (p[C + 1] - p[A + 1]) - tc * (p[B + 1] - p[A + 1]) > 0 ? 1 : -1
    // Eje único para las caras que miran igual, venga como venga la primera arista.
    const nx = -Z * giro, nz = X * giro, s = x * nz - z * nx, g = X * nz - Z * nx > 0 ? 1 : -1
    lista.push({ p, o, nx, nz, d: x * nx + z * nz, t0: s + (g > 0 ? t0 : -t1), t1: s + (g > 0 ? t1 : -t0), y0, y1, r: c[o], v: c[o + 1], a: c[o + 2] })
  }
}

export function separarPlanos(liso, n, muestra, m) {
  const lista = [], cajon = new Map()
  caras(liso, n, lista)
  const lisas = lista.length
  caras(muestra, m, lista)
  let movidas = 0
  for (const [j, f] of lista.entries()) {
    const clave = (d) => `${round(f.nx * 50)},${round(f.nz * 50)},${round(d * 20)}`
    for (let vuelta = 0; vuelta < 4; vuelta++) {
      let choque = null
      for (const e of [-.05, 0, .05]) for (const g of cajon.get(clave(f.d + e)) || []) {
        if (abs(g.d - f.d) >= JUNTO || g.nx * f.nx + g.nz * f.nz < .9999) continue
        if (g.muestra === (j >= lisas) && g.r === f.r && g.v === f.v && g.a === f.a) continue
        const s = min(f.t1, g.t1) - max(f.t0, g.t0), h = min(f.y1, g.y1) - max(f.y0, g.y0)
        if (s > .05 && h > .05 && s * h > .05 && (!choque || g.d > choque.d)) choque = g
      }
      if (!choque) break
      const sube = choque.d + PASO - f.d
      f.d += sube; movidas++
      for (let q = f.o; q < f.o + 12; q += 3) { f.p[q] += f.nx * sube; f.p[q + 2] += f.nz * sube }
    }
    f.muestra = j >= lisas
    const k = clave(f.d)
    cajon.has(k) ? cajon.get(k).push(f) : cajon.set(k, [f])
  }
  return movidas
}
