// Regenera src/world/anchosMedidos.json con el ancho real de cada cuadra.
//   node scripts/anchos.mjs [--informe fichero.json]
// scripts/anchos-medidas.txt trae una sección por línea: calle, panorámica, punto,
// dirección de la calle y metros a cada lado de la cámara del muro y del bordillo.
// La panorámica da bien el ancho, pero su posición se desvía de 1 a 3 m: se
// conserva el centro de la calle salvo que se aparte de lo que marcan sus vecinas.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

// La curva de Washington mira al vacío por encima del pretil; en Santa Bárbara sólo
// se midió el carril bajo de los dos que hay a los lados del muro de contención; en
// Pagador con San Felipe el eje de la foto cae en la calle de al lado.
const DESCARTES = new Set(['j3OoskAX-oa4rMcV5rNxHQ', 'hujQUMu2ktSMsjOBnxPETQ', 'ayCjuh3CNkrod2ulzffwVA', 'vrEJTvnvKKc_HAmh90LYgw'])
// Un solo muro de los de Potosí al sur: el resto de la cuadra lleva murete, no fachada.
const SIN_MUROS = new Set(['dWNcIIekdcOC4BXb5uNQmw'])
// Murguía se abre de callejón a calle en diagonal: ahí la recta sí tiene que girar.
const ABRE = new Set(['BnkEZShwJm8In1bop-MNEQ'])
const HOLGURA = 0.7, DESVIO = 2.2, ACERA = 0.8, MAXIMO = 9
const filas = (await readFile(new URL('./anchos-medidas.txt', import.meta.url), 'utf8')).split('\n').filter((l) => l && l[0] !== '#').map((l) => {
  const [calle, pano, x, z, ux, uz, a, b, c, d, conf, nota] = l.split('|')
  const n = (v) => (v === '-' ? null : +v)
  const m = [n(a), n(b), n(c), n(d)]
  // Un edificio retranqueado o una chapa de obra no son la línea de la cuadra.
  for (const [, lado] of (nota || '').matchAll(/(?:RETIRO|CERCO) (izq|der)/g)) m[lado === 'izq' ? 0 : 3] = null
  if (SIN_MUROS.has(pano)) m[0] = m[3] = null
  return { calle, pano, x: +x, z: +z, ux: +ux, uz: +uz, m, conf: +conf, nota }
})
const servidor = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, logLevel: 'error', appType: 'custom' })
const cargar = (n) => servidor.ssrLoadModule(`/src/world/${n}.js`)
try {
  const { trazo, default: ciudad } = await cargar('startBlocks'), { nearest, sample } = await cargar('path'), { altitude } = await cargar('grade')
  const anterior = JSON.parse(await readFile(new URL('../src/world/anchosMedidos.json', import.meta.url), 'utf8'))
  if (Object.keys(anterior.ejes).length) throw Error('Vaciar antes src/world/anchosMedidos.json: los ejes se calculan desde el trazado previo')

  // Lados: aristas seguidas que casi no giran. Los menores de seis metros son
  // chaflanes y siguen a la esquina entera.
  const lados = [], anillos = trazo.map(([tipo, ring, fuente], k) => {
    const n = ring.length, e = ring.map((p, i) => {
      const q = ring[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-6
      return { p, q, L, ux: (q[0] - p[0]) / L, uz: (q[1] - p[1]) / L, i, k, tipo }
    })
    const gira = (i) => { const a = e[(i + n - 1) % n], b = e[i]; return a.ux * b.ux + a.uz * b.uz < 0.94 }
    let ini = e.findIndex((_, i) => gira(i))
    if (ini < 0) ini = 0
    let lado = null
    for (let j = 0; j < n; j++) {
      const a = e[(ini + j) % n]
      if (!lado || gira(a.i)) lados.push(lado = { k, tipo, aristas: [], L: 0, datos: [] })
      a.s0 = lado.L; lado.L += a.L; lado.aristas.push(a); a.lado = lado
    }
    return { tipo, ring, fuente, e }
  })
  const G = 40, indice = (as) => {
    const m = new Map()
    for (const a of as) for (let i = Math.floor(Math.min(a.p[0], a.q[0]) / G); i <= Math.floor(Math.max(a.p[0], a.q[0]) / G); i++) for (let j = Math.floor(Math.min(a.p[1], a.q[1]) / G); j <= Math.floor(Math.max(a.p[1], a.q[1]) / G); j++) {
      const c = i + ',' + j
      if (!m.has(c)) m.set(c, [])
      m.get(c).push(a)
    }
    return m
  }
  const rayo = (mapa, x, z, dx, dz) => {
    let mejor = null, d = 45
    const I = Math.floor(x / G), J = Math.floor(z / G)
    for (let i = I - 1; i <= I + 1; i++) for (let j = J - 1; j <= J + 1; j++) for (const a of mapa.get(i + ',' + j) || []) {
      const D = dx * a.uz - dz * a.ux
      if (Math.abs(D) < 1e-9) continue
      const wx = a.p[0] - x, wz = a.p[1] - z, t = (wx * a.uz - wz * a.ux) / D, s = (wx * dz - wz * dx) / D
      if (t > 0 && s >= 0 && s <= a.L && t < d) { d = t; mejor = { a, d: t, s } }
    }
    return mejor
  }
  const mapas = [0, 1].map((t) => indice(anillos.filter((r) => r.tipo === t).flatMap((r) => r.e)))
  const dentroDe = (ring, x, z) => {
    let d = false
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; if ((p[1] > z) !== (q[1] > z) && x < ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1]) + p[0]) d = !d })
    return d
  }
  const enMuro = (x, z) => {
    return anillos.some((r) => r.tipo === 1 && dentroDe(r.ring, x, z))
  }

  // La foto se proyecta sobre un suelo llano: cuesta arriba el ancho sale de más y
  // cuesta abajo de menos. Las dos tiras de una panorámica dan la pendiente; si
  // falta una, la da su calle o, en último caso, el relieve del juego.
  const T = 2.95 / 7, pares = []
  const lleva = (f, i, j) => (f.m[i] === null || f.m[j] === null ? null : f.m[j] - f.m[i])
  filas.forEach((a, i) => {
    const b = filas[i + 1]
    if (!b || b.pano !== a.pano || Math.abs((a.x - b.x) * a.ux + (a.z - b.z) * a.uz - 14) > 0.5) return
    a.tira = 1; b.tira = -1; a.par = b; b.par = a
    const q = lleva(a, 1, 2) && lleva(b, 1, 2) ? lleva(a, 1, 2) / lleva(b, 1, 2) : lleva(a, 0, 3) && lleva(b, 0, 3) ? lleva(a, 0, 3) / lleva(b, 0, 3) : 0
    if (q > 0.4 && q < 2.5) pares.push(a.pend = b.pend = { calle: a.calle, x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, ux: a.ux, uz: a.uz, s: (T * (q - 1)) / (q + 1) })
  })
  for (const f of filas) {
    if (!f.tira) continue
    let s = f.pend?.s
    if (s === undefined) {
      const v = pares.filter((p) => p.calle === f.calle && Math.hypot(p.x - f.x, p.z - f.z) < 70 && Math.abs(p.ux * f.ux + p.uz * f.uz) > 0.9).map((p) => p.s * Math.sign(p.ux * f.ux + p.uz * f.uz)).sort((a, b) => a - b)
      const x = f.x - f.ux * 7 * f.tira, z = f.z - f.uz * 7 * f.tira
      s = v.length ? v[v.length >> 1] : (altitude(x + f.ux * 7, z + f.uz * 7) - altitude(x - f.ux * 7, z - f.uz * 7)) / 14
    }
    f.pendiente = Math.max(-0.2, Math.min(0.2, s))
    if (Math.abs(s) > 0.015) f.m = f.m.map((v) => (v === null ? null : v / (1 + (f.tira * f.pendiente) / T)))
  }

  // Lo que el juego tiene hoy en cada sección.
  const secciones = []
  for (const f of filas) {
    if (!f.conf || DESCARTES.has(f.pano) || f.m.every((v) => v === null)) continue
    const dx = -f.uz, dz = f.ux, [mi, bi, bd, md] = f.m
    const c = bi !== null && bd !== null ? (bi + bd) / 2 : mi !== null && md !== null ? (mi + md) / 2 : 0
    let r = null
    for (const o of [0, 1, -1, 2, -2, 3, -3, 4.5, -4.5]) {
      const x = f.x + dx * (c + o), z = f.z + dz * (c + o)
      if (enMuro(x, z)) continue
      const g = [rayo(mapas[1], x, z, -dx, -dz), rayo(mapas[0], x, z, -dx, -dz), rayo(mapas[0], x, z, dx, dz), rayo(mapas[1], x, z, dx, dz)]
      if (!g[1] || !g[2]) continue
      g.forEach((h, i) => { if (h) { h.u = c + o + (i < 2 ? -h.d : h.d); h.recto = Math.abs(h.a.ux * f.ux + h.a.uz * f.uz) > 0.94 } })
      // Un bordillo más allá de su muro es el de otra calle.
      if (g[0] && g[1].u < g[0].u - 0.5) g[1].recto = false
      if (g[3] && g[2].u > g[3].u + 0.5) g[2].recto = false
      r = g
      break
    }
    if (!r) { f.falla = 'fuera de la calle'; continue }
    const s = { ...f, dx, dz, g: r }
    const ruta = nearest(f.x, f.z), yaw = sample(ruta.meter).yaw
    s.ruta = ruta.dist < 14 && Math.abs(f.ux * Math.sin(yaw) + f.uz * Math.cos(yaw)) > 0.85
    const par = (i, j) => f.m[i] !== null && f.m[j] !== null && r[i]?.recto && r[j]?.recto
    // Diez metros de diferencia no son la calle: el rayo dio con un patio o una explanada.
    s.muros = par(0, 3) && Math.abs(r[3].u - r[0].u - f.m[3] + f.m[0]) < 10; s.bordes = par(1, 2)
    // Media avenida medida hasta su mediana o su plaza contra una calzada que en el juego es única.
    if (s.bordes && /mediana|plaza|otra calzada|parque|cruce|jard/.test(f.nota) && !/calzada entera/.test(f.nota) && r[2].u - r[1].u - f.m[2] + f.m[1] > 4) { s.bordes = false; f.falla = 'mediana' }
    s.e = s.muros ? (f.m[0] + f.m[3] - r[0].u - r[3].u) / 2 : s.bordes ? (f.m[1] + f.m[2] - r[1].u - r[2].u) / 2 : null
    secciones.push(s)
  }
  const mediana = (l) => { const o = [...l].sort((a, b) => a - b); return o[o.length >> 1] }
  for (const s of secciones) {
    if (s.e === null) continue
    // El desvío es un vector del recorrido: se compara con calles de igual rumbo.
    const cerca = secciones.filter((o) => o.e !== null && o.calle !== s.calle && Math.abs(o.ux * s.ux + o.uz * s.uz) > 0.9 && Math.hypot(o.x - s.x, o.z - s.z) < 260)
    const v = cerca.map((o) => o.e * Math.sign(o.ux * s.ux + o.uz * s.uz)), sesgo = v.length > 5 ? mediana(v) : 0
    s.sesgo = sesgo
    // El centro sólo se mueve si está mal tanto por la foto como por sus vecinas.
    s.corre = Math.min(Math.abs(s.e - sesgo), Math.abs(s.e)) > DESVIO ? sesgo : s.e
  }
  // Una sección suelta no mueve el centro de una calle: tienen que decirlo dos de su cuadra.
  for (const s of secciones) {
    if (s.e === null || s.corre === s.e) continue
    const v = secciones.filter((o) => o !== s && o.e !== null && o.pano !== s.pano && o.g[1].a.lado === s.g[1].a.lado && Math.sign(o.e - o.sesgo) === Math.sign(s.e - s.sesgo) && Math.abs(o.e - o.sesgo) > DESVIO * 0.7)
    if (!v.length || s.conf < 2) s.corre = s.e
  }
  // Una lectura dudosa vale como las demás si otra foto de la misma calle da ese ancho.
  for (const s of secciones) {
    if (s.conf !== 1 || s.e === null) continue
    const igual = (i, j, tol) => s.m[i] !== null && s.m[j] !== null && secciones.some((o) => o.pano !== s.pano && o.calle === s.calle && o.conf > 1 && o.m[i] !== null && o.m[j] !== null && Math.abs(o.ux * s.ux + o.uz * s.uz) > 0.9 && Math.hypot(o.x - s.x, o.z - s.z) < 90 && Math.abs(o.m[j] - o.m[i] - s.m[j] + s.m[i]) < tol)
    if (igual(1, 2, 1) || igual(0, 3, 1.5)) s.conf = 2
  }
  for (const s of secciones) {
    if (s.e === null) continue
    const t = s.m.map((v) => (v === null ? null : v - s.corre)), quieto = s.corre === s.e
    const ancho = (i, j) => Math.abs(s.m[j] - s.m[i] - s.g[j].u + s.g[i].u)
    s.quietos = [s.muros && quieto && ancho(0, 3) < HOLGURA, s.bordes && quieto && ancho(1, 2) < HOLGURA]
    const poner = (i, u) => { const h = s.g[i]; if (h?.recto) h.a.lado.datos.push({ s: h.a.s0 + h.s, d: Math.abs(u - h.u) < 0.02 ? 0 : (u - h.u) * (s.dx * -h.a.uz + s.dz * h.a.ux), w: s.conf, sec: s, solo: (i === 0 || i === 3) && !s.muros }) }
    const obj = s.g.map((h) => h?.u ?? null)
    if (s.muros && !s.quietos[0]) { obj[0] = t[0]; obj[3] = t[3] }
    if (s.bordes && !s.quietos[1]) { obj[1] = t[1]; obj[2] = t[2] }
    // Con un solo muro a la vista, la acera medida lo sitúa.
    if (!s.muros && s.bordes) for (const [m, b] of [[0, 1], [3, 2]]) if (s.m[m] !== null && s.g[m]?.recto && s.conf > 1 && Math.abs(s.m[m] - s.m[b] - s.g[m].u + s.g[b].u) > HOLGURA) obj[m] = obj[b] + s.m[m] - s.m[b]
    for (const [m, b, k] of [[0, 1, 1], [3, 2, -1]]) if (obj[m] !== null && (obj[b] - obj[m]) * k < ACERA && (s.g[b].u - s.g[m].u) * k > ACERA) { if (s.m[m] === null) obj[m] = obj[b] - k * ACERA; else obj[b] = obj[m] + k * ACERA }
    s.obj = obj
    if (s.ruta) continue
    if (s.muros || obj[0] !== s.g[0]?.u) poner(0, obj[0])
    if (s.muros || obj[3] !== s.g[3]?.u) poner(3, obj[3])
    if (s.bordes || s.muros) { poner(1, obj[1]); poner(2, obj[2]) }
  }

  // Por lado: recta por las medidas, sin extrapolar más allá de la primera y la última.
  // Las cuadras son casi paralelas: el error de lectura no debe torcerlas (los 1600).
  for (const l of lados) {
    let d = l.datos
    const abre = d.some((o) => ABRE.has(o.sec.pano))
    if (d.length > 2 && !abre) { const m = mediana(d.map((o) => o.d)), f = d.filter((o) => Math.abs(o.d - m) < 1.6); if (f.length > d.length / 2) d = f }
    const W = d.reduce((t, o) => t + o.w, 0)
    // Una sola lectura dudosa no mueve una cuadra, y un chaflán sigue a sus lados.
    // Tampoco una sola foto que ve un muro y no el de enfrente.
    if (W < 2 || l.L < 8 || (d.every((o) => o.solo && o.w < 3) && new Set(d.map((o) => o.sec.pano)).size < 2)) { l.en = null; l.datos = []; continue }
    const ms = d.reduce((t, o) => t + o.w * o.s, 0) / W, md = d.reduce((t, o) => t + o.w * o.d, 0) / W
    const a = Math.min(...d.map((o) => o.s)), b = Math.max(...d.map((o) => o.s)), v = d.reduce((t, o) => t + o.w * (o.s - ms) ** 2, 0)
    const k = b - a > 25 ? d.reduce((t, o) => t + o.w * (o.s - ms) * (o.d - md), 0) / (v + (abre ? 0 : 1600)) : 0
    l.en = (s) => Math.max(-MAXIMO, Math.min(MAXIMO, md + k * (Math.max(a, Math.min(b, s)) - ms)))
  }
  // Muro y bordillo de una acera van juntos: el que no se ha medido acompaña al otro y
  // la acera queda con el ancho de la foto o, si no lo hay, con el que tenía.
  const signo = anillos.map(({ ring }) => Math.sign(ring.reduce((t, p, i) => { const q = ring[(i + 1) % ring.length]; return t + p[0] * q[1] - q[0] * p[1] }, 0)))
  const aceras = secciones.flatMap((s) => [[0, 1], [3, 2]].filter(([m, b]) => s.conf > 1 && s.m[m] !== null && s.m[b] !== null && s.g[m]?.recto).map(([m, b]) => ({ l: s.g[m].a.lado, s: s.g[m].a.s0 + s.g[m].s, w: Math.abs(s.m[b] - s.m[m]) })))
  // Tope de cada acera: la que tenía o la de las fotos de su cuadra, con medio metro de margen.
  const tope = (l, s, d) => { const v = aceras.filter((o) => o.l === l && Math.abs(o.s - s) < 45).map((o) => o.w); return Math.max(d, v.length ? mediana(v) : 0) + 0.5 }
  const acompanar = (deMuro) => {
    const pares = new Map()
    for (const l of lados) {
      if (l.tipo !== 1 || l.L < 6) continue
      const f = -signo[l.k], fotos = aceras.filter((o) => o.l === l)
      for (const a of l.aristas) for (let i = 0, n = Math.max(1, Math.round(a.L / 8)); i <= n; i++) {
        const s = Math.max(0.1, Math.min(a.L - 0.1, (a.L * i) / n)), nx = -a.uz * f, nz = a.ux * f
        const h = rayo(mapas[0], a.p[0] + a.ux * s, a.p[1] + a.uz * s, nx, nz)
        if (!h || h.d > 7 || h.d < 0.3 || Math.abs(h.a.ux * a.ux + h.a.uz * a.uz) < 0.94) continue
        const b = h.a.lado, g = Math.sign(-h.a.uz * nx + h.a.ux * nz), sm = a.s0 + s, sb = h.a.s0 + h.s
        const foto = fotos.filter((o) => Math.abs(o.s - sm) < 45).map((o) => o.w), acera = foto.length ? mediana(foto) : h.d
        const medidoMuro = l.en && l.datos.length, medidoBordillo = b.en && b.datos.some((o) => o.sec.bordes)
        // En un callejón el bordillo no sigue al muro hasta cerrar la calzada.
        const px = a.p[0] + a.ux * s + nx * (h.d + 0.1), pz = a.p[1] + a.uz * s + nz * (h.d + 0.1), enfrente = rayo(mapas[0], px, pz, nx, nz)
        const cabe = enfrente ? Math.max(0, (enfrente.d - 3.4) / 2) : MAXIMO
        const [quien, donde, d] = deMuro ? [b, sb, Math.min(cabe, acera - h.d + (l.en ? l.en(sm) : 0) * f) * g] : [l, sm, (h.d + (b.en ? b.en(sb) : 0) * g - acera) * f]
        if (deMuro ? medidoBordillo : medidoMuro) continue
        // Lo que da a un muro o a un bordillo que no se movió se queda donde estaba.
        const manda = deMuro ? medidoMuro : medidoBordillo
        if (!pares.has(quien)) pares.set(quien, [])
        pares.get(quien).push({ s: donde, d: manda ? Math.max(-MAXIMO, Math.min(MAXIMO, d)) : 0, manda })
      }
    }
    for (const [l, v] of pares) {
      if (!v.some((o) => o.manda)) continue
      v.sort((a, b) => a.s - b.s)
      l.en = (s) => { const i = v.findIndex((o) => o.s >= s), b = v[i < 0 ? v.length - 1 : i], a = v[Math.max(0, i - 1)]; return i <= 0 || b.s - a.s < 0.01 ? b.d : a.d + ((b.d - a.d) * (s - a.s)) / (b.s - a.s) }
    }
  }
  acompanar(true); acompanar(false)
  let capas, ejes, vueltas = 0
  const fijos = []
  for (;;) {
    // La acera no desaparece entre dos secciones ni se ensancha más que su tope: donde la
    // recta del muro no guarda la distancia con la del bordillo cede el que no se ha medido.
    const avance = (l, s) => {
      let d = l.en ? l.en(s) : 0
      const x = l.extra
      if (x) { const i = x.findIndex((o) => o.s >= s), b = x[i < 0 ? x.length - 1 : i], a = x[Math.max(0, i - 1)]; d += i <= 0 || b.s === a.s ? b.d : a.d + ((b.d - a.d) * (s - a.s)) / (b.s - a.s) }
      return d
    }
    for (let vuelta = 0; vuelta < 8; vuelta++) {
      const faltas = new Map()
      for (const l of lados) if (l.tipo === 1 && l.L > 3) for (const a of l.aristas) for (const s of new Set([Math.min(0.8, a.L / 2), a.L / 2, Math.max(a.L / 2, a.L - 0.8)])) {
        const f = -signo[l.k], nx = -a.uz * f, nz = a.ux * f, h = rayo(mapas[0], a.p[0] + a.ux * s, a.p[1] + a.uz * s, nx, nz)
        if (!h || h.d > 7 || h.d < 0.3 || Math.abs(h.a.ux * a.ux + h.a.uz * a.uz) < 0.94) continue
        const b = h.a.lado, g = Math.sign(-h.a.uz * nx + h.a.ux * nz), sb = h.a.s0 + h.s
        const acera = h.d + avance(b, sb) * g - avance(l, a.s0 + s) * f
        const falta = Math.max(0, Math.min(h.d, 1) - acera) || Math.min(0, tope(l, a.s0 + s, h.d) - acera)
        if (Math.abs(falta) < 0.05) continue
        const medido = b.datos.some((o) => o.sec.bordes), [quien, donde, signado] = medido && !(l.datos.some((o) => o.sec.muros) && vuelta % 2) ? [l, a.s0 + s, -falta * f] : [b, sb, falta * g]
        if (!faltas.has(quien)) faltas.set(quien, [])
        faltas.get(quien).push({ s: donde, d: signado })
        // El muro es recto entre sus vértices: lo que sobra a media cuadra se quita en los dos.
        if (falta < 0 && quien === l && (falta < -0.7 || !l.datos.some((o) => o.sec.muros))) for (const v of [Math.min(0.8, a.L / 2), Math.max(a.L / 2, a.L - 0.8)]) faltas.get(quien).push({ s: a.s0 + v, d: signado })
      }
      for (const [l, v] of faltas) {
        const base = [...v, ...(l.extra || []), ...[0, l.L].filter((s) => v.every((o) => Math.abs(o.s - s) > 12)).map((s) => ({ s, d: 0 }))].map((o) => o.s)
        const previo = (s) => (l.extra ? avance(l, s) - (l.en ? l.en(s) : 0) : 0)
        l.extra = [...new Set(base)].sort((a, b) => a - b).map((s) => { const n = v.filter((o) => Math.abs(o.s - s) < 0.01).map((o) => o.d); return { s, d: previo(s) + (n.length ? n.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a)) : 0) } })
      }
    }
    capas = [{}, {}]
    const nuevos = []
    for (const r of anillos) {
      const n = r.ring.length, largo = (l) => l.L >= 6 || l.en || l.extra
      const mov = r.ring.map((_, i) => {
        // Lado principal anterior y posterior al vértice, saltando chaflanes.
        const ant = r.e[(i + n - 1) % n], sig = r.e[i]
        if (ant.lado === sig.lado) { const d = avance(sig.lado, sig.s0); if (!d) return [0, 0]; const nx = -(ant.uz + sig.uz), nz = ant.ux + sig.ux, L = Math.hypot(nx, nz); return [(nx / L) * d, (nz / L) * d] }
        let a = ant, b = sig
        for (let k = 0; k < n && !largo(a.lado); k++) a = r.e[(a.i + n - 1) % n]
        for (let k = 0; k < n && !largo(b.lado); k++) b = r.e[(b.i + 1) % n]
        const da = avance(a.lado, a.s0 + a.L), db = avance(b.lado, b.s0)
        if (!da && !db) return [0, 0]
        const ax = -a.uz, az = a.ux, bx = -b.uz, bz = b.ux, D = ax * bz - az * bx
        if (Math.abs(D) < 0.34) { const d = (da + db) / 2; return [((ax + bx) / 2) * d, ((az + bz) / 2) * d] }
        const x = (da * bz - db * az) / D, z = (ax * db - bx * da) / D, k = Math.min(1, (1.5 * Math.max(Math.abs(da), Math.abs(db))) / Math.hypot(x, z))
        return [x * k, z * k]
      })
      nuevos.push([r.tipo, r.ring.map((p, i) => [p[0] + mov[i][0], p[1] + mov[i][1]])])
      mov.forEach(([x, z], i) => { if (Math.hypot(x, z) > 0.05) capas[r.tipo][r.fuente[i].join()] = [+x.toFixed(2), +z.toFixed(2)] })
    }

    // El eje acompaña al centro de la calzada.
    const despues = indice(nuevos.filter(([t]) => !t).flatMap(([, ring]) => ring.map((p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-6; return { p, q, L, ux: (q[0] - p[0]) / L, uz: (q[1] - p[1]) / L } })))
    const nudos = new Map()
    for (const [, , pts] of ciudad.roads) pts.forEach((v, i) => {
      const c = v.join()
      if (!nudos.has(c)) nudos.set(c, { v, l: [] })
      for (const w of [pts[i - 1], pts[i + 1]]) if (w) {
        const L = Math.hypot(w[0] - v[0], w[1] - v[1])
        if (L < 3) continue
        const ux = (w[0] - v[0]) / L, uz = (w[1] - v[1]) / L, t = Math.min(14, L / 2), x = v[0] + ux * t, z = v[1] + uz * t
        const o = [rayo(mapas[0], x, z, uz, -ux), rayo(mapas[0], x, z, -uz, ux)], d = [rayo(despues, x, z, uz, -ux), rayo(despues, x, z, -uz, ux)]
        if ([...o, ...d].some((h) => !h || Math.abs(h.a.ux * ux + h.a.uz * uz) < 0.9)) continue
        nudos.get(c).l.push({ nx: -uz, nz: ux, c: (d[1].d - d[0].d) / 2 - (o[0].d + o[1].d > 14 ? 1 : Math.min(1, 0.3 / Math.abs((o[1].d - o[0].d) / 2 || 1))) * ((o[1].d - o[0].d) / 2) })
      }
    })
    ejes = {}
    for (const [c, { v, l }] of nudos) {
      if (!l.some((o) => Math.abs(o.c) > 0.35)) continue
      // Mínimos cuadrados: cada bocacalle fija la componente que le es perpendicular.
      let a = 0.02, b = 0, d = 0.02, p = 0, q = 0
      for (const o of l) { a += o.nx * o.nx; b += o.nx * o.nz; d += o.nz * o.nz; p += o.nx * o.c; q += o.nz * o.c }
      const D = a * d - b * b, x = (p * d - q * b) / D, z = (a * q - b * p) / D
      if (Math.hypot(x, z) > 0.3) ejes[c] = [+(v[0] + x).toFixed(2), +(v[1] + z).toFixed(2)]
    }
    // Un hueco ancho puede llevar dos calles y la foto mide una. Si al estrecharlo la
    // otra acaba dentro de una manzana, esos lados se quedan como estaban.
    const cajas = nuevos.map(([tipo, ring], k) => ({ tipo, ring, k, x0: Math.min(...ring.map((p) => p[0])), x1: Math.max(...ring.map((p) => p[0])), z0: Math.min(...ring.map((p) => p[1])), z1: Math.max(...ring.map((p) => p[1])) }))
    const pisa = (x, z) => cajas.find((r) => r.tipo && x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1 && dentroDe(r.ring, x, z))
    const culpables = new Set()
    for (const [, , pts] of ciudad.roads) for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i], [a, b] = [p, q].map((v) => ejes[v.join()] || v), n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))
      for (let k = 0; k <= n; k++) {
        const x = a[0] + ((b[0] - a[0]) * k) / n, z = a[1] + ((b[1] - a[1]) * k) / n, r = pisa(x, z)
        if (!r || enMuro(p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n)) continue
        let cerca = null, d = 25
        for (const e of anillos[r.k].e) {
          if (!(e.lado.en || e.lado.extra)) continue
          const s = Math.max(0, Math.min(e.L, (x - e.p[0]) * e.ux + (z - e.p[1]) * e.uz)), h = Math.hypot(e.p[0] + e.ux * s - x, e.p[1] + e.uz * s - z)
          if (h < d) { d = h; cerca = e }
        }
        if (cerca) culpables.add(cerca.lado)
      }
    }
    // Tampoco puede una manzana meterse en la de al lado.
    for (const r of cajas) for (const e of anillos[r.k].e) for (let k = 0, n = Math.ceil(e.L / 3); k < n; k++) {
      const a = r.ring[e.i], b = r.ring[(e.i + 1) % r.ring.length], x = a[0] + ((b[0] - a[0]) * k) / n, z = a[1] + ((b[1] - a[1]) * k) / n
      const o = cajas.find((c) => c.k !== r.k && c.tipo === r.tipo && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 && dentroDe(c.ring, x, z))
      if (!o || dentroDe(anillos[o.k].ring, e.p[0] + ((e.q[0] - e.p[0]) * k) / n, e.p[1] + ((e.q[1] - e.p[1]) * k) / n)) continue
      const propio = [e.lado, anillos[r.k].e[(e.i + r.ring.length - 1) % r.ring.length].lado].filter((l) => l.en || l.extra)
      if (propio.length) propio.forEach((l) => culpables.add(l))
      else for (const h of anillos[o.k].e) if ((h.lado.en || h.lado.extra) && Math.abs((x - h.p[0]) * h.uz - (z - h.p[1]) * h.ux) < 6) culpables.add(h.lado)
    }
    // Ni un bordillo separarse de su muro más que en la acera más ancha que se ha medido.
    for (const l of lados) if (l.tipo) for (const e of l.aristas) for (const k of [0.2, 0.5, 0.8]) {
      const f = -signo[l.k], h = rayo(mapas[0], e.p[0] + (e.q[0] - e.p[0]) * k, e.p[1] + (e.q[1] - e.p[1]) * k, -e.uz * f, e.ux * f)
      if (!h || h.d > 7 || Math.abs(h.a.ux * e.ux + h.a.uz * e.uz) < 0.94 || !h.a.lado.en) continue
      if (h.d + avance(h.a.lado, h.a.s0 + h.s) * Math.sign(-h.a.uz * -e.uz * f + h.a.ux * e.ux * f) - avance(l, e.s0 + e.L * k) * f > Math.max(h.d + 0.5, 6.5)) culpables.add(h.a.lado)
    }
    for (const l of lados) l.extra = null
    if (!culpables.size || ++vueltas > 12) break
    for (const l of culpables) {
      l.en = null; fijos.push(l)
      for (const e of l.aristas) {
        // El bordillo y su muro se quedan juntos.
        const f = l.tipo ? -signo[l.k] : signo[l.k]
        for (const k of [0.1, 0.3, 0.5, 0.7, 0.9]) {
          const h = rayo(mapas[1 - l.tipo], e.p[0] + (e.q[0] - e.p[0]) * k, e.p[1] + (e.q[1] - e.p[1]) * k, -e.uz * f, e.ux * f)
          if (h && h.d < 6) h.a.lado.en = null
        }
      }
    }
  }
  const orden = (o) => '{' + Object.keys(o).sort().map((k) => `\n"${k}":${JSON.stringify(o[k])}`).join(',') + '}'
  await writeFile(new URL('../src/world/anchosMedidos.json', import.meta.url), `{"muros":${orden(capas[1])},\n"bordillos":${orden(capas[0])},\n"ejes":${orden(ejes)}}\n`)
  const r1 = (v) => (v === null || v === undefined ? null : +v.toFixed(1)), an = (l, i, j) => (l && l[i] != null && l[j] != null ? r1(l[j] - l[i]) : null)
  const informe = secciones.map((s) => ({ calle: s.calle, pano: s.pano, x: r1(s.x), z: r1(s.z), conf: s.conf, pendiente: s.pendiente && +s.pendiente.toFixed(3), falla: s.falla, ruta: s.ruta, antes: [an(s.g.map((h) => h?.u), 0, 3), an(s.g.map((h) => h?.u), 1, 2)], real: [an(s.m, 0, 3), an(s.m, 1, 2)], meta: [an(s.obj, 0, 3), an(s.obj, 1, 2)], e: r1(s.e), sesgo: r1(s.sesgo), corre: s.e !== null && s.corre !== s.e }))
  const k = process.argv.indexOf('--informe')
  if (k > 0) await writeFile(process.argv[k + 1], JSON.stringify(informe))
  // Tabla de fuentes-anchos.md: por calle, lo que había, lo medido y los metros sin medida.
  const tabla = process.argv.indexOf('--tabla')
  if (tabla > 0) {
    const med = (v) => (v.length ? mediana(v).toFixed(1).replace('.', ',') : '–'), nombre = (n) => n || 'Calles sin nombre'
    const calles = new Map()
    for (const [n, , pts] of ciudad.roads) {
      const c = calles.get(n) || calles.set(n, { L: 0, sin: 0, s: secciones.filter((s) => s.calle === n && (s.muros || s.bordes)) }).get(n)
      pts.slice(1).forEach((q, i) => {
        const p = pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.max(1, Math.round(L / 10))
        for (let j = 0; j < k; j++) {
          const x = p[0] + ((q[0] - p[0]) * (j + 0.5)) / k, z = p[1] + ((q[1] - p[1]) * (j + 0.5)) / k
          c.L += L / k
          if (!c.s.some((s) => Math.hypot(s.x - x, s.z - z) < 60)) c.sin += L / k
        }
      })
    }
    const fila = ([n, { L, sin, s }]) => {
      const m = s.filter((o) => o.muros), b = s.filter((o) => o.bordes), d = (l, i, j, f) => med(l.map((o) => f(o, j) - f(o, i)))
      const juego = (o, i) => o.g[i].u, foto = (o, i) => o.m[i]
      return `| ${nombre(n)} | ${Math.round(L)} | ${s.length} | ${d(m, 0, 3, juego)} → ${d(m, 0, 3, foto)} | ${d(b, 1, 2, juego)} → ${d(b, 1, 2, foto)} | ${Math.round((100 * (L - sin)) / L)} % |`
    }
    const orden = [...calles].sort((a, b) => nombre(a[0]).localeCompare(nombre(b[0]), 'es'))
    await writeFile(process.argv[tabla + 1], ['| Calle | Largo (m) | Medidas | Entre muros, antes → medido (m) | Calzada, antes → medida (m) | Con medida cerca |', '|---|---|---|---|---|---|', ...orden.map(fila)].join('\n') + '\n')
  }
  console.log(filas.length, 'secciones,', secciones.length, 'en calle,', filas.filter((f) => f.falla).length, 'fuera;', Object.keys(capas[1]).length, 'esquinas de muro,', Object.keys(capas[0]).length, 'de bordillo,', Object.keys(ejes).length, 'ejes;', fijos.length, 'lados sin mover por invadir otra calle u otra manzana')
} finally {
  await servidor.close()
}
