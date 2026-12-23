// Regenera src/world/continuidad.json: hace que el muro de cada cuadra siga en la
// siguiente, salvo en los quiebres comprobados de scripts/quiebres-*.txt.
//   node scripts/continuidad.mjs [--informe fichero.json]
// Resuelve la ciudad entera por mínimos cuadrados. Cada lado de manzana tiene dos
// incógnitas, lo que se retira en cada cabo. Manda que las líneas casen en el cruce;
// después, que la calle conserve su ancho medido (los dos muros se corren a la vez) y
// que todo se mueva lo menos posible. Qué cuadra cede lo orientan las panorámicas: la
// posición de una suelta se desvía de 1 a 3 m, pero a lo largo de la calle coinciden.
// Los bordillos van detrás, con sus muros fijos.
import { readFile, writeFile } from 'node:fs/promises'
import { abiertas, casa, excepciones, indice, manzanas, mundo, parejas, rayo, dentroDe } from './cuadras.mjs'

// Calles con el ancho aprobado: pueden correrse, no ensancharse ni estrecharse.
const APROBADAS = /^(la paz|rodr[ií]guez|av\. villarroel|baptista)$/i
// La 6 de Agosto lleva las graderías del Carnaval y la Villarroel su alameda, medida
// por mitades: no se mueven.
const QUIETAS = /^av\. (6 de agosto|villarroel)$/i
const YA = 0.25, LIMITE = 3.5, TOPE = 4
const { hypot, abs, min, max, sign } = Math
const destino = new URL('../src/world/continuidad.json', import.meta.url), anterior = await readFile(destino, 'utf8')
await writeFile(destino, '{"muros":{},"bordillos":{},"ejes":{}}\n')
let escrito = false
try {
  const [{ trazo, default: ciudad }, { desplazar }, { sinContinuar }, { ajustarPostel }] = await mundo(process.cwd(), ['startBlocks', 'anchosMedidos', 'anchosZonas', 'colegiosTrazado'])
  const ex = await excepciones()
  const base = trazo.map(([t, r, f]) => [t, sinContinuar(ajustarPostel(desplazar(r, f, t), f, t), f, t), f])
  const { anillos, lados } = manzanas(base), previas = parejas(manzanas(trazo).lados)
  const antes = (p) => previas.find((q) => q.A.tipo === p.A.tipo && hypot(q.x - p.x, q.z - p.z) < 9 && abs(((q.rumbo - p.rumbo + 540) % 360) - 180) < 15)?.t
  const mapas = [0, 1].map((t) => indice(anillos.filter((r) => r.tipo === t && !r.patio).flatMap((r) => r.e)))
  const calles = ciudad.roads.flatMap(([nombre, , p]) => p.slice(1).map((q, i) => { const L = hypot(q[0] - p[i][0], q[1] - p[i][1]) || 1e-6; return { nombre, p: p[i], q, L, ux: (q[0] - p[i][0]) / L, uz: (q[1] - p[i][1]) / L } }))
  const calleDe = (x, z, ux, uz, lejos) => {
    let m = null, d = lejos
    for (const c of calles) { const s = max(0, min(c.L, (x - c.p[0]) * c.ux + (z - c.p[1]) * c.uz)), h = hypot(c.p[0] + c.ux * s - x, c.p[1] + c.uz * s - z); if (h < d && abs(c.ux * ux + c.uz * uz) > 0.94) { d = h; m = c } }
    return m?.nombre || ''
  }

  // Ecuaciones: suma de coeficiente × incógnita = valor, con su tolerancia en metros.
  let filas = []
  const ec = (c, v, tol) => filas.push({ c, v: v / tol, k: 1 / tol })
  // Desplazamiento de un lado en la abscisa s, como combinación de sus dos cabos.
  const en = (l, s, k = 1) => { const t = l.L < 1 ? 0.5 : max(-0.5, min(1.5, s / l.L)); return [[2 * l.id, k * (1 - t)], [2 * l.id + 1, k * t]] }
  const resolver = (N) => {
    const x = new Float64Array(N), diag = new Float64Array(N), r = new Float64Array(N)
    for (const f of filas) for (const [i, a] of f.c) { diag[i] += (a * f.k) ** 2; r[i] += a * f.k * f.v }
    const por = (p) => { const o = new Float64Array(N); for (const f of filas) { let t = 0; for (const [i, a] of f.c) t += a * f.k * p[i]; for (const [i, a] of f.c) o[i] += a * f.k * t } return o }
    let z = r.map((v, i) => (diag[i] ? v / diag[i] : 0)), p = z.slice(), rz = r.reduce((s, v, i) => s + v * z[i], 0)
    for (let it = 0; it < 4000 && rz > 1e-10; it++) {
      const Ap = por(p), al = rz / p.reduce((s, v, i) => s + v * Ap[i], 0)
      for (let i = 0; i < N; i++) { x[i] += al * p[i]; r[i] -= al * Ap[i] }
      z = r.map((v, i) => (diag[i] ? v / diag[i] : 0))
      const n = r.reduce((s, v, i) => s + v * z[i], 0)
      p = z.map((v, i) => v + (n / rz) * p[i]); rz = n
    }
    return x
  }
  const parada = (l, s) => { let a = l.aristas.find((e) => s <= e.s0 + e.L) || l.aristas.at(-1); const t = max(0, min(a.L, s - a.s0)); return { a, x: a.p[0] + a.ux * t, z: a.p[1] + a.uz * t } }
  const paradas = (l) => (l.L < 14 ? [l.L / 2] : [5, l.L / 2, l.L - 5])

  const fijos = ex.filter((e) => e.tipo === 'fijo')
  const solucion = new Float64Array(lados.length * 2), informe = [], anchos = []
  const comunes = (tipo, sigma) => {
    for (const l of lados) {
      if (l.tipo !== tipo) continue
      const quieto = l.r.patio || l.r.isla
      ec([[2 * l.id, 1]], 0, quieto ? 0.01 : sigma); ec([[2 * l.id + 1, 1]], 0, quieto ? 0.01 : sigma)
      ec([[2 * l.id, 1], [2 * l.id + 1, -1]], 0, 0.15 + 0.01 * l.L)
      if (fijos.length) for (const a of l.aristas) for (let i = 0, n = Math.ceil(a.L / 6); i <= n; i++) {
        const s = (a.L * i) / n, x = a.p[0] + a.ux * s, z = a.p[1] + a.uz * s
        if (fijos.some((e) => hypot(e.x - x, e.z - z) < +e.v)) ec(en(l, a.s0 + s), 0, 0.02)
      }
    }
    // Los resaltos de una misma fachada se corren con ella.
    for (const r of anillos) if (r.tipo === tipo && !r.patio) {
      const suyos = lados.filter((l) => l.r === r)
      suyos.forEach((a, i) => {
        for (let j = 1; j < suyos.length; j++) {
          const b = suyos[(i + j) % suyos.length], u = a.aristas.at(-1), v = b.aristas[0]
          if (b.L < 6 && j < 4) { if (u.ux * v.ux + u.uz * v.uz > 0.94) ec([...en(a, a.L), ...en(b, 0, -1)], 0, 0.15); continue }
          if (u.ux * v.ux + u.uz * v.uz > 0.94) ec([...en(a, a.L), ...en(b, 0, -1)], 0, 0.15)
          break
        }
      })
    }
  }
  // Dos manzanas que se tocan se corren juntas: ni se abren ni se pisan.
  const pegar = (tipo) => {
    for (const l of lados) {
      if (l.tipo !== tipo || l.r.patio || l.L < 1) continue
      for (const s of paradas(l)) {
        const { a, x, z } = parada(l, s), h = rayo(mapas[tipo], x - a.uz * 0.4, z + a.ux * 0.4, a.uz, -a.ux, 2.4, (e) => e.k !== l.k && e.ux * a.ux + e.uz * a.uz < -0.9)
        if (h) ec([...en(l, s), ...en(h.a.lado, h.a.s0 + h.s)], 0, 0.03)
      }
    }
  }
  const casar = (tipo, juicio) => {
    for (const p of parejas(lados.filter((l) => l.tipo === tipo && !l.r.isla), 14)) {
      if (abs(p.t) > 9 && !casa(ex, p, ['salto', 'alinear'])) continue
      const q = antes(p), v = juicio(p, q)
      const h = min(p.g / 2, p.A.L / 2, p.B.L / 2)
      informe.push({ ...p, antes: q, ...v })
      if (v.meta !== undefined) ec([...en(p.B, -h), ...en(p.A, p.A.L + h, -1)], v.meta - p.t, v.tol)
    }
  }

  // 1. Muros.
  comunes(1, 3)
  pegar(1)
  // Fotos que ven los dos lados de la calle: dan su ancho y, aproximado, su centro.
  const fotos = []
  for (const f of (await readFile(new URL('./anchos-medidas.txt', import.meta.url), 'utf8')).split('\n')) {
    if (!f || f[0] === '#') continue
    const c = f.split('|'), [x, z, ux, uz] = c.slice(2, 6).map(Number), m = c.slice(6, 10).map((v) => (v === '-' ? null : +v))
    if (+c[10] < 2 || /RETIRO|CERCO|mediana|plaza/.test(c[11] || '')) continue
    const dx = -uz, dz = ux, o = [0, 1, -1, 2, -2, 3, -3, 4.5, -4.5].find((o) => !anillos.some((r) => r.tipo && x + dx * o > r.x0 && x + dx * o < r.x1 && z + dz * o > r.z0 && z + dz * o < r.z1 && dentroDe(r.ring, x + dx * o, z + dz * o)))
    if (o === undefined) continue
    const h = [[1, -1], [0, -1], [0, 1], [1, 1]].map(([t, k]) => rayo(mapas[t], x + dx * o, z + dz * o, dx * k, dz * k))
    if (h.some((r) => !r || abs(r.a.ux * ux + r.a.uz * uz) < 0.94)) continue
    const u = h.map((r, i) => o + (i < 2 ? -r.d : r.d)), par = m[0] !== null && m[3] !== null ? [0, 3] : m[1] !== null && m[2] !== null ? [1, 2] : null
    if (!par) continue
    const e = (m[par[0]] + m[par[1]] - u[par[0]] - u[par[1]]) / 2
    if (abs(e) < 6) fotos.push({ x, z, ux, uz, e, izq: h[0], der: h[3], muros: par[0] === 0 })
  }
  const medidos = JSON.parse(await readFile(new URL('../src/world/anchosMedidos.json', import.meta.url), 'utf8')).muros
  const corregido = (l) => l.aristas.some((a) => medidos[l.r.fuente[a.i].join()]), par = (a, b) => [a.id, b.id].sort().join()
  const vistos = new Set(fotos.filter((f) => f.muros).map((f) => par(f.izq.a.lado, f.der.a.lado)))
  const medido = (a, b) => corregido(a) || corregido(b) || vistos.has(par(a, b))
  for (const l of lados) {
    if (l.tipo !== 1 || l.r.patio || l.L < 6) continue
    for (const s of paradas(l)) {
      const { a, x, z } = parada(l, s), h = rayo(mapas[1], x, z, a.uz, -a.ux)
      if (!h || h.d < 2 || h.a.ux * a.ux + h.a.uz * a.uz > -0.94) {
        // Sin fachada enfrente (una explanada, un parque) la calle se busca hasta 18 m del muro.
        if (!(h?.d < 2) && QUIETAS.test(calleDe(x + a.uz * 9, z - a.ux * 9, a.ux, a.uz, 9))) ec(en(l, s), 0, 0.02)
        continue
      }
      const b = h.a.lado, sb = h.a.s0 + h.s, mx = x + (a.uz * h.d) / 2, mz = z - (a.ux * h.d) / 2, calle = calleDe(mx, mz, a.ux, a.uz, h.d / 2 + 2)
      if (QUIETAS.test(calle)) ec(en(l, s), 0, 0.02)
      const nuevo = ex.filter((e) => e.tipo === 'ancho' && hypot(e.x - mx, e.z - mz) < l.L / 2 + 6).sort((p, q) => hypot(p.x - mx, p.z - mz) - hypot(q.x - mx, q.z - mz)).find((e) => { const u = (e.x - x) * a.ux + (e.z - z) * a.uz + s, v = (e.x - x) * a.uz - (e.z - z) * a.ux; return u > -2 && u < l.L + 2 && v > 0 && v < h.d })
      const fija = APROBADAS.test(calle), tol = nuevo ? 0.1 : fija ? 0.03 : medido(l, b) ? 0.2 : 2.5
      ec([...en(l, s), ...en(b, sb)], nuevo ? +nuevo.v - h.d : 0, tol)
      anchos.push({ l, s, b, sb, d: h.d, x: mx, z: mz, calle, medido: medido(l, b) })
    }
  }
  // Centro de la calle según las fotos de cada cuadra, sin el desvío común de su barrio.
  const mediana = (l) => [...l].sort((a, b) => a - b)[l.length >> 1], porLado = new Map()
  for (const f of fotos) {
    const v = fotos.filter((o) => abs(o.ux * f.ux + o.uz * f.uz) > 0.9 && hypot(o.x - f.x, o.z - f.z) < 300).map((o) => o.e * sign(o.ux * f.ux + o.uz * f.uz))
    const c = v.length > 9 ? f.e - mediana(v) : 0
    for (const [h, k] of [[f.izq, -1], [f.der, 1]]) { const l = h.a.lado; if (!porLado.has(l)) porLado.set(l, []); porLado.get(l).push(c * k) }
  }
  for (const [l, v] of porLado) ec(en(l, l.L / 2), max(-3, min(3, mediana(v))), 2)
  casar(1, (p, q) => {
    const e = casa(ex, p, ['quiebre', 'salto', 'falso', 'alinear', 'dudoso'])
    if (e?.tipo === 'falso') return { nota: 'falso' }
    if (e?.tipo === 'quiebre') return { nota: 'quiebre', meta: p.t, tol: 0.5 }
    if (e?.tipo === 'salto') return { nota: 'salto', meta: e.metros, tol: 0.08 }
    if (abs(p.t) <= YA) return { meta: p.t, tol: 0.1 }
    if (e || abs(p.t) <= LIMITE || abs(q) < 0.7) return { nota: 'alineado', meta: 0, tol: 0.06 }
    return { nota: 'pendiente' }
  })
  const muros = resolver(lados.length * 2)
  for (const l of lados) if (l.tipo === 1) for (const i of [2 * l.id, 2 * l.id + 1]) solucion[i] = max(-TOPE, min(TOPE, muros[i]))
  const valor = (l, s) => en(l, s).reduce((t, [i, k]) => t + k * solucion[i], 0)

  // 2. Bordillos: siguen a su muro y casan entre ellos.
  filas = []
  comunes(0, 4)
  pegar(0)
  for (const l of lados) {
    if (l.tipo !== 1 || l.r.patio || l.L < 3) continue
    for (const s of paradas(l)) {
      const { a, x, z } = parada(l, s), h = rayo(mapas[0], x, z, a.uz, -a.ux, 7)
      if (h && h.a.ux * a.ux + h.a.uz * a.uz > 0.94) ec(en(h.a.lado, h.a.s0 + h.s), valor(l, s), 0.17)
    }
  }
  for (const l of lados) {
    if (l.tipo || l.r.patio || l.L < 6) continue
    for (const s of paradas(l)) {
      const { a, x, z } = parada(l, s), h = rayo(mapas[0], x, z, a.uz, -a.ux)
      if (!h || h.a.ux * a.ux + h.a.uz * a.uz > -0.94) continue
      const calle = calleDe(x + (a.uz * h.d) / 2, z - (a.ux * h.d) / 2, a.ux, a.uz, h.d / 2 + 2)
      if (QUIETAS.test(calle)) ec(en(l, s), 0, 0.02)
      ec([...en(l, s), ...en(h.a.lado, h.a.s0 + h.s)], 0, APROBADAS.test(calle) ? 0.05 : 0.8)
    }
  }
  casar(0, (p) => {
    const e = casa(ex, p, ['quiebre', 'salto', 'falso'])
    if (e) return { nota: e.tipo }
    if (abs(p.t) <= YA) return { meta: p.t, tol: 0.15 }
    return abs(p.t) <= LIMITE ? { nota: 'alineado', meta: 0, tol: 0.12 } : { nota: 'pendiente' }
  })
  const bordes = resolver(lados.length * 2)
  for (const l of lados) if (l.tipo === 0) for (const i of [2 * l.id, 2 * l.id + 1]) solucion[i] = max(-TOPE, min(TOPE, bordes[i]))

  // Cada esquina va al cruce de sus dos lados ya corridos; los chaflanes la siguen.
  const capas = [{}, {}], nuevos = []
  for (const r of anillos) {
    const n = r.e.length
    const mov = r.ring.map((_, i) => {
      const ant = r.e[(i + n - 1) % n], sig = r.e[i]
      if (ant.lado === sig.lado) { const d = valor(sig.lado, sig.s0), nx = -(ant.uz + sig.uz), nz = ant.ux + sig.ux, L = hypot(nx, nz); return [(nx / L) * d, (nz / L) * d] }
      let a = ant, b = sig
      for (let k = 0; k < n && a.lado.L < 6; k++) a = r.e[(a.i + n - 1) % n]
      for (let k = 0; k < n && b.lado.L < 6; k++) b = r.e[(b.i + 1) % n]
      const da = valor(a.lado, a.s0 + a.L), db = valor(b.lado, b.s0), ax = -a.uz, az = a.ux, bx = -b.uz, bz = b.ux, D = ax * bz - az * bx
      if (abs(D) < 0.34) { const d = (da + db) / 2; return [((ax + bx) / 2) * d, ((az + bz) / 2) * d] }
      const x = (da * bz - db * az) / D, z = (ax * db - bx * da) / D, k = min(1, (1.5 * max(abs(da), abs(db))) / (hypot(x, z) || 1))
      return [x * k, z * k]
    })
    nuevos.push([r.tipo, r.ring.map((p, i) => [p[0] + mov[i][0], p[1] + mov[i][1]]), r.fuente])
    mov.forEach(([x, z], i) => { if (hypot(x, z) > 0.03) capas[r.tipo][r.fuente[i].join()] = [+x.toFixed(2), +z.toFixed(2)] })
  }

  // El eje de la calle acompaña al centro de la calzada.
  const final = manzanas(nuevos), nudos = new Map(), ejes = {}
  for (const [, , pts] of ciudad.roads) pts.forEach((v, i) => {
    const c = v.join()
    if (!nudos.has(c)) nudos.set(c, { v, l: [] })
    for (const w of [pts[i - 1], pts[i + 1]]) if (w) {
      const L = hypot(w[0] - v[0], w[1] - v[1])
      if (L < 3) continue
      const ux = (w[0] - v[0]) / L, uz = (w[1] - v[1]) / L, t = min(14, L / 2), x = v[0] + ux * t, z = v[1] + uz * t
      const a = rayo(mapas[0], x, z, uz, -ux), b = rayo(mapas[0], x, z, -uz, ux)
      if ([a, b].some((h) => !h || abs(h.a.ux * ux + h.a.uz * uz) < 0.9)) continue
      nudos.get(c).l.push({ nx: -uz, nz: ux, c: (valor(b.a.lado, b.a.s0 + b.s) - valor(a.a.lado, a.a.s0 + a.s)) / 2 })
    }
  })
  for (const [k, { v, l }] of nudos) {
    if (!l.some((o) => abs(o.c) > 0.1)) continue
    let a = 0.02, b = 0, d = 0.02, p = 0, q = 0
    for (const o of l) { a += o.nx * o.nx; b += o.nx * o.nz; d += o.nz * o.nz; p += o.nx * o.c; q += o.nz * o.c }
    const D = a * d - b * b, x = (p * d - q * b) / D, z = (a * q - b * p) / D
    if (hypot(x, z) > 0.1) ejes[k] = [+(v[0] + x).toFixed(2), +(v[1] + z).toFixed(2)]
  }
  const orden = (o) => '{' + Object.keys(o).sort().map((k) => `\n"${k}":${JSON.stringify(o[k])}`).join(',') + '}'
  await writeFile(destino, `{"muros":${orden(capas[1])},\n"bordillos":${orden(capas[0])},\n"ejes":${orden(ejes)}}\n`)
  escrito = true

  // Lo que hay que mirar: manzanas que se pisan, calles demasiado estrechas y anchos
  // medidos que la continuidad ha cambiado más de 0,7 m.
  const avisos = []
  for (const [i, r] of final.anillos.entries()) for (const [j, p] of r.ring.entries()) {
    const viejo = anillos[i].ring[j]
    const o = final.anillos.find((c, k) => k !== i && c.tipo === r.tipo && !c.patio && !r.patio && p[0] > c.x0 && p[0] < c.x1 && p[1] > c.z0 && p[1] < c.z1 && dentroDe(c.ring, ...p))
    if (o && !dentroDe(anillos[o.k].ring, ...viejo)) avisos.push(`pisa  ${p.map((v) => v.toFixed(0))}  ${r.tipo ? 'muro' : 'bordillo'}`)
  }
  const cuadras = new Map()
  for (const a of anchos) { const k = [a.l.id, a.b.id].sort().join(), d = valor(a.l, a.s) + valor(a.b, a.sb); if (!cuadras.has(k) || abs(cuadras.get(k).dif) < abs(d)) cuadras.set(k, { ...a, dif: d }) }
  for (const a of [...cuadras.values()].filter((a) => abs(a.dif) > 0.7 || a.d + a.dif < 4).sort((a, b) => abs(b.dif) - abs(a.dif))) avisos.push(`ancho  ${a.x.toFixed(0)} ${a.z.toFixed(0)}  ${a.calle}  ${a.d.toFixed(1)} → ${(a.d + a.dif).toFixed(1)}${a.medido ? '  medido' : ''}`)
  for (const p of informe.filter((p) => p.nota === 'pendiente' && p.A.tipo)) avisos.push(`pendiente  ${p.x.toFixed(0)} ${p.z.toFixed(0)}  rumbo ${p.rumbo}  salto ${p.t.toFixed(2)}`)
  const d = [...capas[1] ? Object.values(capas[1]) : []].map(([x, z]) => hypot(x, z)).sort((a, b) => a - b)
  console.log(Object.keys(capas[1]).length, 'esquinas de muro,', Object.keys(capas[0]).length, 'de bordillo,', Object.keys(ejes).length, 'nudos; mediana', d[d.length >> 1]?.toFixed(2), 'm, p90', d[Math.floor(d.length * 0.9)]?.toFixed(2), ', máximo', d.at(-1)?.toFixed(2))
  const k = process.argv.indexOf('--informe')
  if (k > 0) await writeFile(process.argv[k + 1], avisos.join('\n') + '\n')
  console.log(avisos.length, 'avisos:', ['pisa', 'ancho', 'pendiente'].map((t) => t + ' ' + avisos.filter((a) => a.startsWith(t)).length).join(', '))
} finally {
  if (!escrito) await writeFile(destino, anterior)
}
