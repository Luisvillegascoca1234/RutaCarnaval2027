import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

// Cruces en metros del mapa. Son independientes de las vistas y de los
// frentes, así que una acera que desaparezca sigue teniendo prueba.
// Sargento Flores y Villarroel tienen dos calzadas. Lira acaba en la avenida.
const streets = ['6 de Octubre', 'Potosí', 'Pagador']
const crossings = [
  ['Sotomayor', [-421.2, -342.4], [-319.3, -326.2], [-156.74, -306.91]],
  ['Pje. Barrientos', null, [-336.1, -271.2], null],
  ['Av. Sargento Flores', [-445.82, -185.76], [-354.47, -173.28], [-205.25, -115.4]],
  ['Av. Sargento Flores', [-448.66, -170.73], [-360.2, -160.5], [-209.22, -102.35]],
  ['Lira', [-457.17, -124.2], [-365.7, -122.2], null],
  ['Oblitas', [-478.17, 19.93], [-384.55, 24.47], [-240.17, 26.79]],
  ['Av. Villarroel', [-494.05, 121.22], [-395.26, 125.44], [-266.81, 137.96]],
  ['Av. Villarroel', [-495.47, 138.24], [-397.31, 144.77], [-271.85, 157.27]],
  ['Aroma', [-513.91, 264.78], [-411.78, 267.62], [-303.12, 273.01]],
  ['Rodriguez', [-529.8, 376.28], [-423.7, 378.55], [-330.36, 382.52]],
  ['León', [-550.79, 496.86], [-439.02, 491.18], [-359.3, 498.84]],
  ['1 de Noviembre', [-571.22, 631.33], [-461.71, 633.04], [-389.94, 640.13]],
  ['Herrera', [-580.01, 701.13], [-485.89, 706.11], [-413.77, 709.92]],
  ['Montesinos', [-602.71, 795.03], [-526.39, 808.08], [-441.89, 825.33]],
  ['Caro', [-627.67, 869.93], [-561.86, 892.06], [-465.68, 922.98]],
  ['Cochabamba', [-663.14, 960.72], [-581.43, 987.1], [-485.83, 1012.63]],
  ['Ayacucho', [-694.06, 1052.07], [-610.08, 1084.13], [-512.21, 1117.32]],
  ['Junín', [-729.8, 1146.26], [-642.43, 1172.92], [-536.61, 1210.94]],
  ['Adolfo Mier', [-755.91, 1231.37], [-671.42, 1254.71], [-555.61, 1286.69]],
  ['Bolívar', [-790.1, 1320.9], [-704.27, 1347.4], [-581.15, 1381.73]],
  ['Sucre', [-824.28, 1410.38], [-734.91, 1437.62], [-604.41, 1473.64]],
  ['Murguía', [-856.62, 1499.46], [-763.56, 1528.11], [-627.96, 1568.39]],
  ['Aldana', [-891.51, 1591.38], [-794.49, 1624], [-652.36, 1670.25]],
  ['Desvío a Tarija', [-907.4, 1635.92], null, null],
  ['giro tras Aldana', null, [-817.75, 1698.9], null],
  ['Ballivián', null, [-821.16, 1738.33], [-671.08, 1748.54]],
]

async function checkCenter({ streets, crossings }) {
  const { default: data } = await import('/src/world/startBlocks.js')
  const { aceras, frentes, parcelar, surveyedLots } = await import('/src/world/cuadras.js')
  const { originalRing } = await import('/src/world/lineaMunicipal.js')
  const { ochavas } = await import('/src/world/ochavas.js')
  const { alzado } = await import('/src/world/alzado.js')
  const { calleCentro } = await import('/src/world/calleCentro.js')
  const { hasStyle, styleChunk } = await import('/src/world/calleCentroRuntime.js')
  const { swatches } = await import('/src/world/materialesCentro.js')
  const { plazaPoint, plazaParking } = await import('/src/world/frentePlaza.js')
  const { puntoPadilla } = await import('/src/world/plazuelaPadilla.js')
  const { puntoUnion, pisoUnion, entradasEste, entradasCostado, norte, sur, desnivel } =
    await import('/src/world/pisoUnion.js')
  const { puntoAvaroa, puenteTopater } = await import('/src/world/pisoAvaroa.js')
  const { puntoFaro, pisoConchupata } = await import('/src/world/pisoConchupata.js')
  const { puntoPresidente, pisoPresidente } = await import('/src/world/pisoPresidente.js')
  const { puntoGrada, pisoMontesinos, largoGradas } = await import('/src/world/pisoMontesinos.js')
  const { tramos, zonaPaseo } = await import('/src/world/ejesCentro.js')
  const { project, nearest, streetName } = await import('/src/world/path.js')
  const { findPath } = await import('/src/world/navigation.js')
  const { createCity } = await import('/src/world/city.js')
  const { createLandmarks } = await import('/src/world/landmarks.js')
  const { createTraffic } = await import('/src/world/traffic.js')
  const T = await import('/node_modules/three/build/three.module.js')
  const issues = []
  const check = (ok, label) => {
    if (!ok) issues.push(label)
  }
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
  const point = (a, b, f) => [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]

  // Recorrer ambos niveles de detalle sin depender de las celdas visibles.
  // Un color pasado en el hueco del radio de un arco también es un número
  // finito, pero extiende la geometría mucho más allá de la manzana.
  function validarGeometria(lot, key) {
    const limite = Math.max(125, lot.width + 14)
    const comprobar = (x, y, z, w = 0, h = 0, d = 0) => {
      if (!(Math.max(Math.abs(x - lot.x), Math.abs(y), Math.abs(z - lot.z),
        Math.abs(w), Math.abs(h), Math.abs(d)) < limite))
        throw Error('Geometría fuera de escala en ' + key + ' ' + lot.front.estilo +
          ' ' + [x, y, z, w, h, d])
    }
    const builder = {
      box(x, y, z, w, h, d, color, yaw, pitch) {
        comprobar(x, y, z, w, h, d)
        if (![yaw, pitch].every(Number.isFinite)) throw Error('Giro inválido en ' + key)
      },
      quad(a, b, c, d) {
        comprobar(...a)
        comprobar(...b)
        comprobar(...c)
        comprobar(...d)
      },
    }
    for (const detalle of [false, true]) calleCentro(alzado(lot, builder, builder), detalle)
  }

  // La prueba carga todos los estilos de golpe; el juego los pide por bloques.
  // Uno sin listar en CHUNK_STYLES sólo se vería genérico en la partida.
  const sinBloque = new Set()
  for (const { predios } of aceras)
    for (const { estilo } of predios) if (hasStyle(estilo) && !styleChunk(estilo)) sinBloque.add(estilo)
  for (const { frente } of ochavas.values())
    if (frente && hasStyle(frente.estilo) && !styleChunk(frente.estilo)) sinBloque.add(frente.estilo)
  check(!sinBloque.size, 'Estilos sin bloque de carga: ' + [...sinBloque].join(' '))

  // Buscar la clave anterior al ajuste del ancho y comprobar los metros
  // realmente ocupados. En Bolívar hay lotes originales que se conservan.
  // El cinturón rodea la ciudad: junto al recorrido taparía el Santuario, la Cívica y el
  // Colegio Socavón, que se dibujan aparte de las manzanas.
  const { default: cinturon } = await import('/src/world/cinturon.json')
  for (const [, ring] of cinturon.blocks)
    check(ring.every(([x, z]) => nearest(x, z).dist > 235), 'Manzana del cinturón sobre el recorrido ' + ring[0])
  check(aceras.length === new Set(aceras.map((a) => [a.x, a.z].join())).size, 'Acera duplicada')
  const pending = new Set(frentes.keys())
  const axes = new Set(tramos.map((t) => [t.x, t.z].join()))
  // El mapa conserva «Rodriguez» y «Av. Villarroel». El registro de
  // fachadas usa «RODRÍGUEZ» y «VILLARROEL».
  const streetKey = (name) =>
    name.toUpperCase().replace(/^AV\. /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace('BACKOVIC', 'BAKOVIC')
  const sidewalks = new Map()
  for (const t of tramos) {
    const key = streetKey(t.calle)
    if (!sidewalks.has(key)) sidewalks.set(key, [])
    sidewalks.get(key).push(t)
  }
  let lots = 0
  for (const [type, ...rings] of data.blocks) {
    if (!type) continue
    for (const ring of rings) {
      for (const [i, p] of originalRing(ring).entries()) {
        const edge = parcelar(ring, i)
        if (!edge) continue
        const key = p.join()
        const side = edge.ochava ? null : frentes.get(key)
        if (side) {
          check(pending.delete(key), 'Acera repetida en manzanas ' + key)
          check(side.sinEje || side.ochava || axes.has(key), 'Acera sin eje ' + key)
          if (side.paseo) {
            check(!side.predios.length, 'Se edificó la acera del parque ' + key)
            continue
          }
        }
        const row = surveyedLots(ring, i, edge, 0)
        if (!side && !row?.lots.length) continue
        if (!row?.lots.length || (side && row.lots.length !== side.predios.length)) {
          issues.push('Lotes perdidos ' + key)
          continue
        }
        const end = side?.hastaEsquina ?? ring[(i + 1) % ring.length]
        let covered = 0
        for (const [k, start] of edge.edges.slice(0, -1).entries())
          if (row.keep(k)) covered += edge.edges[k + 1] - start
        for (const lot of row.lots) {
          if (lot.front.calle) validarGeometria(lot, key)
          check(
            lot.h > 0 &&
              lot.width > 0 &&
              [lot.x, lot.z, lot.h, lot.width, lot.front.color].every(Number.isFinite),
            'Lote inválido ' + key,
          )
          for (const { material } of lot.front.locales ?? [])
            check(
              material === 'pasaje' || Object.hasOwn(swatches, material),
              'Material ' + material + ' ausente en ' + key,
            )
          lots++
          covered += lot.width
        }
        check(Math.abs(covered - distance(ring[i], end)) < 1e-5, 'Frente incompleto ' + key)
      }
    }
  }
  for (const key of pending) issues.push('Acera sin manzana ' + key)
  const scene = new T.Scene()
  const city = createCity(scene)
  const traffic = createTraffic(scene, city)
  const landmarks = createLandmarks(
    scene,
    project,
    Object.assign(new T.Group(), { visible: false }),
  )
  const { cloister, hill, church, plaza, obstacles } = landmarks
  const outside = (x, z) => !zonaPaseo(x, z, nearest(x, z).dist)
  const blocked = (x, z) =>
    traffic.blocked(x, z) ||
    city.blocked(x, z) ||
    cloister.blocked(x, z) ||
    hill.blocked(x, z) ||
    church.blocked(x, z) ||
    plaza.blocked(x, z) ||
    obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.19) ** 2) ||
    outside(x, z)

  const { probarPasarela } = await import('/scripts/pasarela.js')
  await probarPasarela({check,blocked,findPath})

  // Un punto lejos de los frentes ampliados conserva el límite de la ruta.
  check(zonaPaseo(-1800, -500, 240) && !zonaPaseo(-1800, -500, 240.01), 'Límite exterior del paseo')
  for (const t of tramos) {
    for (const s of [0, t.L / 2, t.L])
      check(!outside(...t.punto(s, 0.75)), 'Acera fuera del paseo ' + [t.x, t.z])
    if (t.principal && !t.paseo)
      check(
        city.blocked(...t.punto(t.L / 2, -0.75 - (t.ensanche || 0))),
        'Muro atravesable ' + [t.x, t.z],
      )
  }

  // El rótulo de la calle que se pisa. Sin su eje en el mapa se leía el nombre
  // de la calle vecina.
  for (const [x, z, calle] of [
    [-731, -54, 'La Paz'], [-709, 198, 'La Paz'], [-758, -330, 'La Paz'], [-667, -126, 'Lira'], [-668, -204, 'Av. Sargento Flores'],
    [-766, 18, 'Oblitas'], [-412, -405, '6 de Octubre'], [-1397, 1084, 'Pasaje Calvimontes'], [-1702, 1143, 'Sucre'],
    [-290, 1560, 'Raika Bakovic'],
  ])
    check(streetName(x, z) === calle, 'Rótulo ' + streetName(x, z) + ' en ' + calle + ' ' + [x, z])

  // Los semáforos van en la acera. Los dos primeros quedan en la avenida del
  // norte, sin manzanas, y el de Soria Galvarro en la explanada de la fuente.
  const { senalesRuta } = await import('/src/world/senalesRuta.js')
  const enAnillo = (ring, x, z) => ring.reduce((dentro, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !dentro : dentro
  }, false)
  // Ninguna calle del oeste va ladeada como el cerro que cruza.
  const { altitude: suelo } = await import('/src/world/grade.js'), { tramos: calles } = await import('/src/world/ejesCentro.js')
  for (const t of calles) if (t.x0 < -835) for (let s = 3; s < t.L - 3; s += 4) {
    const p = t.punto(s, t.mitad - 2.5), q = t.punto(s, t.mitad + 2.5), ladeo = Math.abs(suelo(...p) - suelo(...q)) / 5
    check(ladeo < .25, 'Calle ladeada un ' + Math.round(ladeo * 100) + ' %: ' + t.calle + ' ' + p.map((v) => v.toFixed(0)))
  }
  // Las gradas del cerro van por la calle: ningún peldaño dentro de una casa.
  const { gradasCerro } = await import('/src/world/pisoGradas.js')
  for (const g of gradasCerro) for (let s = g.desde; s <= g.hasta; s += 2) for (const d of [-g.ancho, 0, g.ancho]) {
    const [x, z] = g.punto(s, d)
    check(!data.blocks.some(([tipo, ring]) => tipo && enAnillo(ring, x, z)), 'Gradas dentro de una casa ' + [x.toFixed(1), z.toFixed(1)])
  }
  // Tampoco tapa las plazas, los patios ni los baldíos que ya están dibujados.
  for (const park of data.parks) {
    const [cx, cz] = park.reduce((s, p) => [s[0] + p[0] / park.length, s[1] + p[1] / park.length], [0, 0])
    const puntos = [[cx, cz], ...park.map(([x, z]) => [x + (cx - x) * 0.15, z + (cz - z) * 0.15])]
    for (const [, ring] of cinturon.blocks)
      check(!puntos.some(([x, z]) => enAnillo(ring, x, z)), 'Manzana del cinturón sobre una plaza ' + ring[0])
  }
  for (const { x, z } of senalesRuta)
    if (z > 300 && Math.hypot(x + 893, z - 1283) > 6)
      check(data.blocks.some(([, ring]) => enAnillo(ring, x, z)), 'Semáforo en la calzada ' + [x.toFixed(1), z.toFixed(1)])

  // Validar el recorrido en ambos sentidos. Los coches desplazan el paso
  // hacia un costado y la búsqueda parte de una rejilla distinta al volver.
  let walks = 0
  let meters = 0
  const lengths = new Map()
  const floor = (x,z) => pisoUnion(x,z) || pisoMontesinos(x,z) || pisoConchupata(x,z) || pisoPresidente(x,z)
  // Los puntos de paso escritos junto a una fachada acompañan a su muro cuando se
  // mide de nuevo el ancho de la calle.
  const { seguirMuro } = await import('/src/world/seguirMuro.js')
  // Si al moverse cae en un poste de la acera, vale el hueco libre a menos de un metro.
  const junto = (p) => {
    const q = seguirMuro(p)
    if (distance(p, q) < 0.05 || !blocked(...q)) return q
    for (let r = 0.2; r <= 1; r += 0.2) for (let k = 0; k < 12; k++) {
      const o = [q[0] + r * Math.cos((k * Math.PI) / 6), q[1] + r * Math.sin((k * Math.PI) / 6)]
      if (!blocked(...o)) return o
    }
    return q
  }
  const cruza = (street, [x, z]) => data.roads.some(([n, , p]) => streetKey(n || '') === streetKey(street) && p.slice(1).some(([a, b], i) => {
    const [c, d] = p[i], L = distance([a, b], [c, d]) || 1, s = Math.max(0, Math.min(L, ((x - c) * (a - c) + (z - d) * (b - d)) / L))
    return distance([x, z], [c + ((a - c) * s) / L, d + ((b - d) * s) / L]) < 4
  }))
  function walk(id, street, desde, hasta) {
    const a = junto(desde), b = junto(hasta)
    const path = findPath(...a, ...b, blocked).map((p) => [p.x, p.z])
    if (!path.length || distance(path.at(-1), b) > 0.01) {
      issues.push('Sin paso ' + id + ' desde ' + a + ' hasta ' + b)
      return
    }
    const points = [a, ...path]
    const length = path.reduce((s, p, i) => s + distance(points[i], p), 0)
    let left = length / 2
    for (const [i, end] of path.entries()) {
      const start = points[i]
      const d = distance(start, end)
      // Un rodeo por la manzana contigua puede llegar al destino sin
      // haber pasado por la cuadra elegida.
      if (street && left >= 0 && left < d) {
        const medio = point(start, end, left / d), via = streetName(...medio)
        // En el centro de un cruce valen los nombres de las dos calles, y un paso a
        // desnivel es la propia avenida que lo lleva en medio.
        if (!streetKey(via).endsWith(streetKey(street)) && !cruza(street, medio)) {
          issues.push('Desvío de ' + id + ' por ' + via + ' desde ' + a)
          return
        }
      }
      left -= d
      const steps = Math.ceil(d / 0.1)
      let height = floor(...start)
      for (let k = 1; k <= steps; k++) {
        const p = point(start, end, k / steps)
        const next = floor(...p)
        if (blocked(...p) || Math.abs(next - height) >= 0.2) {
          issues.push('Colisión en ' + id + ' en ' + p)
          return
        }
        height = next
      }
    }
    walks++
    meters += length
    lengths.set(desde + '→' + hasta, length)
    return length
  }
  function bothWays(label, a, b, street = null) {
    walk(label, street, a, b)
    walk(label, street, b, a)
  }
  function connect(street, from, to, a, b, expectedSides = []) {
    const id =
      from === to ? street + ' en la mediana de ' + from : street + ' entre ' + from + ' y ' + to
    if (expectedSides.length && from !== to) {
      const [x, z] = point(a, b, 0.5)
      const sides = new Set()
      for (const t of sidewalks.get(streetKey(street)) ?? []) {
        const s = (x - t.x0) * t.dx + (z - t.z0) * t.dz
        if (s >= -1 && s <= t.L + 1 && distance(t.punto(s, t.mitad), [x, z]) < t.mitad)
          sides.add(t.lado)
      }
      const missing = expectedSides.filter((side) => !sides.has(side))
      if (missing.length) {
        issues.push('Falta acera ' + missing.join(' y ') + ' de ' + id)
        return
      }
    }
    if (outside(...a) || outside(...b)) {
      issues.push('Cruce fuera del paseo en ' + id + ' en ' + (outside(...a) ? a : b))
      return
    }
    if (from === to) {
      // En una mediana el punto medio también puede pertenecer a otra
      // calle (p. ej., Belzu). Comprobar que el cruce sea local.
      bothWays(id, a, b)
      for (const [p, q] of [[a, b], [b, a]])
        if (lengths.get(p + '→' + q) > distance(p, q) + 8)
          issues.push('Rodeo al cruzar ' + id + ' desde ' + p)
    } else bothWays(id, a, b, street)
  }
  const row = (name) => crossings.find(([cross]) => name === cross)
  const [floresN, floresS] = crossings.filter(([name]) => name === 'Av. Sargento Flores')
  const [villaN, villaS] = crossings.filter(([name]) => name === 'Av. Villarroel')
  const previous = []
  for (const crossing of crossings) {
    const [cross, ...points] = crossing
    // Una calzada por sentido en las dos avenidas. Bolívar conserva
    // sus fachadas del recorrido de carnaval, fuera de este registro.
    let sides = ['N', 'S']
    if (crossing === floresN || crossing === villaN) sides = ['N']
    if (crossing === floresS || crossing === villaS) sides = ['S']
    if (cross === 'Bolívar') sides = []
    for (const [j, p] of points.entries()) {
      if (!p) continue
      if (previous[j]) {
        const { cross: from, p: a } = previous[j]
        const west = j === 1 && [from, cross].includes('Pje. Barrientos')
        connect(streets[j], from, cross, a, p, west ? ['O'] : ['O', 'E'])
      }
      if (points[j - 1]) {
        // En el giro junto al Policlínico el punto medio de la recta
        // cae en otra calzada. Se prueban sus aceras por tramos abajo.
        const curve = j === 2 && (crossing === floresN || crossing === floresS)
        connect(cross, streets[j - 1], streets[j], points[j - 1], p, curve ? [] : sides)
      }
      previous[j] = { cross, p }
    }
  }

  const soto = row('Sotomayor')
  const barrientos = row('Pje. Barrientos')
  // La calzada oeste de Potosí forma parte de la tabla. Comprobar la
  // este, las aperturas de la mediana y la vuelta por el Policlínico.
  const eastN = [-310.78, -325.64]
  const eastS = [-327.3, -269.9]
  const arcilia = [-208, -312.6]
  const arciliaMid = [-218.9, -257.8]
  const arciliaEnd = [-239.29, -162.21]
  const clinic = [-191.91, -156.26]
  connect('Potosí', soto[0], barrientos[0], eastN, eastS, ['E'])
  connect('Potosí', barrientos[0], floresN[0], eastS, floresN[2], ['E'])
  connect(soto[0], 'Potosí', 'Potosí', soto[2], eastN)
  connect(barrientos[0], 'Potosí', 'Potosí', barrientos[2], eastS)
  connect(soto[0], 'Potosí', 'Arcilia', eastN, arcilia)
  connect(soto[0], 'Arcilia', 'Pagador', arcilia, soto[3])
  connect(barrientos[0], 'Potosí', 'Arcilia', eastS, arciliaMid, ['N', 'S'])
  connect('Pje. Arcilia Ortuño', soto[0], barrientos[0], arcilia, arciliaMid, ['O', 'E'])
  connect('Pje. Arcilia Ortuño', barrientos[0], floresN[0], arciliaMid, arciliaEnd, ['O', 'E'])
  bothWays('Costado norte de la plazuela Achával', arciliaEnd, clinic)
  bothWays('Pagador frente al Policlínico', soto[3], clinic, 'Pagador')
  bothWays('Pagador hacia Sargento Flores', clinic, floresN[3], 'Pagador')
  const bendN = [-304.26, -166.75]
  const bendS = [-274.19, -145.47]
  const island = [-252.63, -134.69]
  const liraEnd = [-234.47, -122.21]
  connect(floresN[0], 'Potosí', 'alameda norte', floresN[2], bendN, ['N'])
  connect(floresN[0], 'alameda norte', 'Arcilia', bendN, arciliaEnd, ['N'])
  connect(floresS[0], 'Potosí', 'alameda sur', floresS[2], bendS, ['S'])
  connect(floresS[0], 'alameda sur', 'isleta', bendS, island, ['S'])
  connect(floresS[0], 'isleta', 'Lira', island, liraEnd)
  connect(floresS[0], 'Lira', 'Pagador', liraEnd, floresS[3], ['S'])
  connect('Lira', 'Potosí', floresS[0], row('Lira')[2], liraEnd, ['N', 'S'])
  for (const [street, end, sides] of [
    [soto, [-583.13, -362.2], ['N', 'S']],
    [floresN, [-590, -206.4], ['N']],
    [floresS, [-590.7, -193.2], ['S']],
    [row('Lira'), [-592.9, -124.9], ['N', 'S']],
  ]) connect(street[0], 'Vásquez', streets[0], end, street[1], sides)

  const pazRodriguez = [-693.21, 378.83]
  connect('Rodriguez', 'La Paz', streets[0], pazRodriguez, row('Rodriguez')[1], ['N', 'S'])
  bothWays('De la farmacia al portón de la Policlínica', [-585, 372.04], [-626, 380.51], 'Rodriguez')
  const pazAroma = [-704.02, 270.93], pazLeon = [-680.44, 511.32], pazMercado = [-679.55, 519.22]
  const pazTupiza = [-673.07, 568.35], callejon = [-671.08, 578], remate = [-615.94, 573.72]
  const soriaRodriguez = [-755.62, 385.36], soriaLeon = [-737.32, 523.92]
  connect('La Paz', 'Aroma', 'Rodríguez', pazAroma, pazRodriguez, ['E', 'O'])
  connect('La Paz', 'Rodríguez', 'León', pazRodriguez, pazLeon, ['E', 'O'])
  connect('La Paz', 'León', 'Tupiza', pazMercado, pazTupiza, ['E', 'O'])
  connect('Rodriguez', 'Soria Galvarro', 'La Paz', soriaRodriguez, pazRodriguez, ['N', 'S'])
  connect('León', 'La Paz', '6 de Octubre', pazLeon, row('León')[1], ['N', 'S'])
  connect('León', 'Soria Galvarro', 'La Paz', soriaLeon, pazMercado, ['N', 'S'])
  connect('Callejón Tupiza', 'La Paz', 'el fondo', callejon, remate, ['N', 'S'])
  const soriaTupiza = [-731.64, 576.76], soriaNoviembre = [-725.27, 647.79]
  const pazNoviembre = [-661.15, 644.38]
  connect('La Paz', 'Callejón Tupiza', '1 de Noviembre', callejon, pazNoviembre, ['E', 'O'])
  connect('Soria Galvarro', 'Tupiza', '1 de Noviembre', soriaTupiza, soriaNoviembre, ['E', 'O'])
  connect('Tupiza', 'Soria Galvarro', 'La Paz', soriaTupiza, pazTupiza, ['N', 'S'])
  connect('1 de Noviembre', 'Soria Galvarro', 'La Paz', soriaNoviembre, pazNoviembre, ['N', 'S'])
  connect('1 de Noviembre', 'La Paz', streets[0], pazNoviembre, row('1 de Noviembre')[1], ['N', 'S'])
  const soriaMontesinos = [-708.81, 776.02], plataMontesinos = [-802.72, 770.07]
  const soriaCaro = [-723, 836.45], plataCaro = [-815.2, 802.98]
  const pazHerrera = [-656.04, 702.54], pazMontesinos = [-651.79, 784.54]
  const soriaHerrera = [-720.45, 708.68]
  connect('Soria Galvarro', '1 de Noviembre', 'Herrera', soriaNoviembre, soriaHerrera, ['E', 'O'])
  connect('La Paz', '1 de Noviembre', 'Herrera', pazNoviembre, pazHerrera, ['E', 'O'])
  connect('Herrera', 'La Plata', 'Soria Galvarro', [-775.55, 714.26], soriaHerrera, ['N', 'S'])
  connect('Herrera', 'Soria Galvarro', 'La Paz', soriaHerrera, pazHerrera, ['N', 'S'])
  connect('Soria Galvarro', 'Herrera', 'Montesinos', soriaHerrera, soriaMontesinos, ['E', 'O'])
  connect('Diagonal', 'Herrera', 'Montesinos', pazHerrera, soriaMontesinos, ['E', 'O'])
  connect('La Paz', 'Herrera', 'Montesinos', pazHerrera, pazMontesinos, ['E', 'O'])
  connect('Montesinos', 'Soria Galvarro', 'La Paz', soriaMontesinos, pazMontesinos, ['N', 'S'])
  connect('Montesinos', 'La Paz', streets[0], pazMontesinos, row('Montesinos')[1], ['N', 'S'])
  bothWays('Ochava de azulejos subiendo Herrera', [-726.13, 696.58], [-734.25, 705.65])
  bothWays('Ménsulas de la esquina rosada', [-706.45, 703.45], [-715.68, 695.36])
  bothWays('Giro bajo el semáforo de La Paz', [-661, 691.13], [-665.44, 699.86])
  bothWays('Muro del ventanuco hacia la casa azul', [-641.49, 698.44], [-652.85, 690.03])
  bothWays('Punta de la Diagonal hacia La Paz', [-668.4, 731.2], [-657.1, 733.8])
  bothWays('De Herrera a la Diagonal por MEDICAL', [-680.32, 709.4], [-674.83, 719.98])
  bothWays('Entrada de Emergencias desde Montesinos', [-690.28, 774.38], [-694.36, 763.5])
  bothWays('Alrededor del muro curvo de Montesinos', [-637.5, 784.9], [-647.9, 770.45])
  connect('Soria Galvarro', 'Montesinos', 'Caro', soriaMontesinos, soriaCaro, ['O', 'E'])
  connect('La Plata', 'Montesinos', 'Caro', plataMontesinos, plataCaro, ['O', 'E'])
  connect('Montesinos', 'La Plata', 'Soria Galvarro', plataMontesinos, soriaMontesinos)
  const presCaro = [-911.78, 773.6], presMt = [-901.77, 738.22]
  connect('Caro', 'Presidente Montes', 'La Plata', presCaro, plataCaro, ['N', 'S'])
  connect('Montesinos', 'Presidente Montes', 'La Plata', presMt, plataMontesinos, ['S'])
  connect('Presidente Montes', 'Washington', 'Montesinos', [-889.36,682.83], presMt, ['O'])
  connect('Washington', 'la curva', 'Presidente Montes', [-949.43,683.46], [-889.36,682.83], ['S'])
  bothWays('Presidente Montes entre Caro y Montesinos', presCaro, presMt)
  for (const d of [-2.47, 2.47]) {
    bothWays('Escalera de Presidente Montes por '+d, puntoPresidente(5.12,d), puntoPresidente(29,d))
    for (let s=4.35; s<30.09; s+=0.1)
      check(!blocked(...puntoPresidente(s,d)), 'Paso cortado en Presidente Montes en '+[s,d])
  }
  for (const s of [5.14,14.33,27.61])
    check(city.blocked(...puntoPresidente(s)), 'Cantero atravesable en Presidente Montes en '+s)
  const mirador=puntoFaro(5.955,3.93), desembarco=puntoFaro(1.346,5.083)
  bothWays('De Montesinos al Faro por la reja de La Plata',plataMontesinos,mirador)
  bothWays('Acceso de la explanada por el este',puntoFaro(35.4,17.18),puntoFaro(12.51,10.613))
  for(const s of [12.51,-11.2])
    bothWays('Escalinata del Faro por '+s,puntoFaro(s,10.61),desembarco)
  bothWays('Terraza por el lado este de la torre',mirador,puntoFaro(-6.76,-9.3))
  bothWays('Terraza por el lado sur de la torre',desembarco,puntoFaro(-6.76,-9.3))
  bothWays('De la escalera de Caro a la fuente del músico',presCaro,puntoFaro(-45.71,13.61))
  for(const [id,a,b] of [
    ['Portón de Presidente Montes',[-66.94,12],[-41.61,10.83]],
    ['Paso sur de Montesinos',[-61.08,29.38],[-44.83,25.63]],
    ['Espalda del teatro',[-54.97,-6.24],[-22.47,-3.27]],
    ['Paso norte del estanque',[-42.22,1.67],[-10.38,-16]],
    ['Paso al sur de las astas',[-23.32,11.26],[-14.02,14.92]],
    ['Entrada desde La Plata',[35.5,22.77],[-28.09,2.45]],
    ['Del estanque a la terraza',[-28.09,2.45],[7,7.501]],
    ['Banco curvo junto al árbol',[26.68,-5.37],[20.937,7.04]],
  ]) bothWays(id,puntoFaro(...a),puntoFaro(...b))
  for(const [s,d] of [[-45.392,9.407],[-57.875,24.817],[-56.734,24.314]])
    check(city.blocked(...puntoFaro(s,d)), 'Peana o verja atravesable junto a Montes en '+[s,d])
  for(const [s,d] of [[-2.286,-.791],[-9.39,-3.77],[4.68,9.64],[6.32,11.52],[8.81,7.03]])
    check(city.blocked(...puntoFaro(s,d)),'Torre o baranda atravesable en '+[s,d])
  const plataTupiza = [-806.76,588.46], pieCuesta = [-807.228,683.551]
  connect('La Plata', 'Tupiza', 'Herrera', plataTupiza, pieCuesta, ['E'])
  connect('Tupiza', 'La Plata', 'Soria Galvarro', plataTupiza, soriaTupiza, ['N','S'])
  const topater = puntoAvaroa(puenteTopater.s,puenteTopater.d)
  const costado = [-807.221,640.153]
  bothWays('Tablero de Topáter',[-822.787,631.741],[-822.787,648.831])
  bothWays('Escalera norte de Avaroa',[-814.1,606.812],[-826.24,609.582])
  bothWays('Pasando junto al quiosco',[-815.7,679.62],[-826.7,676.49])
  bothWays('Desde San Miguel al puente',costado,topater)
  bothWays('Desde la cuesta al puente',pieCuesta,topater)
  bothWays('Desde el busto por el borde del estanque',[-844.682,630.53],topater)
  bothWays('Paseo al pie de la fuente',[-815.4,606.6],[-814.2,679.14])
  for (const [a,b] of [[topater,costado],[costado,topater]]) {
    const l=lengths.get(a+'→'+b)
    check(l>73 && l<99, 'Atajo por el agua o desvío fuera de Avaroa desde '+a)
  }
  for(const [s,d] of [[-4.26,-3.02],[8,.53],[15.72,-.374],[20.325,2.37],[20.325,-2.99],[26.126,43.834]])
    check(city.blocked(...puntoAvaroa(s,d)), 'Peana, quiosco o estanque atravesable en '+[s,d])
  bothWays('Herrera desde la Soria hasta la misión',[-775.55,714.26],[-807.21,683.22])
  const altaPlata=[-794.2,716.673], bajaHerrera=[-782.39,713.44]
  bothWays('Cuesta de La Plata hasta Montesinos',[-804.12,683.42],plataMontesinos)
  bothWays('Desde la casa de la roca a la cresta',[-799.143,734.682],altaPlata)
  bothWays('Paso junto a los agaves y el reductor',[-802.47,696.15],[-796.61,710.91])
  bothWays('Entre La Plata y Herrera por la bifurcación',bajaHerrera,altaPlata)
  for (const [a,b] of [[bajaHerrera,altaPlata],[altaPlata,bajaHerrera]]) {
    const d=lengths.get(a+'→'+b)
    check(d>49 && d<81,'Atajo a través del paredón o desvío fuera de Herrera desde '+a)
  }
  for (const side of [-1, 1]) {
    bothWays('Gradas laterales de Montesinos ' + side,
      puntoGrada(1.92, side*3.01), puntoGrada(largoGradas-0.49, side*3.01), 'Montesinos')
    check(city.blocked(...puntoGrada(9.88, side*1.748)), 'Macetero de la escalinata atravesable')
    check(city.blocked(...puntoGrada(0.662, side*2.156)), 'Farol del primer descanso atravesable')
  }
  // Las tres franjas deben quedar libres entre los faroles y jardineras
  // sin depender del rodeo que pudiera encontrar la navegación.
  for (const d of [-3.01, 0, 3.01]) {
    for (let s = 1.92; s < largoGradas-0.49; s += 0.1) {
      if (blocked(...puntoGrada(s,d))) {
        issues.push('Paso obstruido en las gradas de Montesinos ' + [s,d])
        break
      }
    }
  }
  check(city.blocked(-609.64, 573.71), 'Tupiza atravesaba la manzana hacia la 6 de Octubre')
  // Llegar a pie desde las cuatro esquinas, rodear la fuente y regresar
  // por la acera del mercado sin atravesar los puestos ni los macizos.
  const estePila = [-699.36, 547.61], oestePila = [-710.03, 548.65]
  bothWays('Ranchería desde La Paz', pazMercado, estePila)
  bothWays('Ranchería desde Tupiza', pazTupiza, estePila)
  bothWays('Ranchería desde León', soriaLeon, oestePila)
  bothWays('Ranchería desde Soria Galvarro', soriaTupiza, oestePila)
  bothWays('A ambos lados de la fuente', oestePila, estePila)
  for (const [x, z, sitio] of [[-704.73, 548.13, 'pila'], [-711.43, 528.41, 'puesto'],
    [-717.82, 547.95, 'reja del jardín']])
    check(city.blocked(...seguirMuro([x, z])), 'Se atraviesa ' + sitio + ' de la Ranchería')

  // Probar las vueltas cortas junto al chaflán, los cerramientos y las
  // mezcladoras. Los trayectos largos pueden pasarse a la acera opuesta.
  bothWays('Santiaguito por la ochava de Herrera', [-426, 713.1], [-420.12, 723])
  bothWays('Cortinas de Pagador a lubricantes', [-450.2, 841.22], [-460.6, 825.28])
  bothWays('Montesinos junto a las mezcladoras', [-429.5, 831.38], [-442, 841.4])

  bothWays('La acera por el puesto de La Esmeralda', [-589.28, 719.98], [-591.92, 731.21])
  check(city.blocked(...seguirMuro([-591.05, 724.57])), 'Se atraviesa el puesto de La Esmeralda')
  bothWays('Por la mesa del taller de la 6', [-584.92, 739.35], [-586.77, 747.86])
  check(city.blocked(...seguirMuro([-584.39, 741.15])), 'Se atraviesa la mesa del taller')
  bothWays('Por la 6 de Octubre junto a Kalos y Peñas', [-611.66, 807.49], [-628.22, 857.21])
  bothWays('De Montesinos a Caro por la óptica', [-602.03, 807.11], [-618.97, 857.85])
  bothWays('De la 6 a Calzados Emanuel por Ardentía', [-636.23, 881.77], [-641.34, 869.67])
  bothWays('De la 6 al centro médico por Caro', [-628.84, 882.99], [-617.08, 877.92])
  bothWays('Delante de Madison y la fotocopiadora', [-650.01, 961.14], [-654.93, 949.8])
  check(city.blocked(...seguirMuro([-656.45, 958.26])), 'Se atraviesa el poste indicador de Cochabamba')
  bothWays('Del pasaje a Latina por la 6 de Octubre', [-675.38, 985.24], [-692.06, 1034.49])
  bothWays('Bajo el medallón del Rectorado', [-673.44, 1002.58], [-679.46, 1020.28])
  check(city.blocked(...seguirMuro([-677.44, 1016.6])), 'Se atraviesa el cajero del Rectorado')
  bothWays('Por el zócalo de Herrera y 6 de Octubre', [-595.48, 705.19], [-588.17, 715.41])
  bothWays('Potosí frente al garaje de Lira', [-375.1, -109.31], [-376.7, -96.07])
  bothWays('La acera de las recargas de Lira', [-363.4, -80.13], [-365.19, -67.82])
  bothWays('La franja libre tras los setos de Huari', [-379.44, -54.29], [-383.58, -25.65])
  bothWays('La cortina de chapa al sur de Oblitas', [-394.34, 58.7], [-395.72, 71.87])
  bothWays('Por los postigos de Potosí y 1.º de Noviembre', [-465.18, 621.25], [-475.15, 629.14])
  bothWays('Por la reja de 1.º de Noviembre', [-461.5, 644.91], [-450.02, 637.86])
  bothWays('La casa de calamina sobre Pagador', [-404.24, 642.39], [-398.51, 652.11])
  bothWays('La caseta junto a los dos dinteles de Herrera', [-568.89, 698.4], [-559.08, 698.93])
  check(city.blocked(...seguirMuro([-565.01, 698.03])), 'Se atraviesa la caseta de Herrera')
  bothWays('Los dos bolardos del balcón de Herrera', [-539.93, 699.95], [-522.35, 700.91])
  bothWays('Piroska por el borde de la ochava', [-471.38, 703], [-477.5, 693.26])
  bothWays('Por los postigos granates hasta Herrera', [-486.12, 694.32], [-498.13, 702.11])
  bothWays('De la tienda a la ampliación del Saracho', [-494.88, 740.09], [-497.94, 747.79])
  check(city.blocked(...seguirMuro([-495.78, 744.56])), 'Se atraviesa el banco de la tienda de Potosí')
  bothWays('El andamio de Montesinos y Potosí', [-525.71, 794.87], [-539.45, 802.18])
  bothWays('El chaflán de las aulas del Saracho', [-511.81, 806.73], [-517.06, 796.11])
  bothWays('La casa blanca de Montesinos y Potosí', [-527.05, 821.14], [-514.37, 814.87])
  bothWays('El ciprés de la tienda de regalos', [-547.53, 892.21], [-552.27, 880.89])
  bothWays('La tapia de teja de Potosí a Caro', [-560.74, 906.01], [-550.12, 900.29])
  bothWays('Escalera y semáforo de Martínez', [-466.57, 908.68], [-477.94, 914.58])
  bothWays('Por dentro de la baranda de primaria', [-511.87, 912.88], [-499.5, 916.86])
  check(city.blocked(...seguirMuro([-505.77, 913.51])), 'Se atraviesa la baranda metálica de Caro')
  for (const [x, z, sitio] of [[-564.91, 929.55, 'mesa de Gamarra'], [-553.8, 887.56, 'jardinera de Caro'],
    [-546.81, 869.81, 'tienda del toldo amarillo']])
    check(city.blocked(...seguirMuro([x, z])), 'Falta la colisión de la ' + sitio)

  bothWays('Zócalo de Caro junto a HU-AL', [-464.47, 937], [-453.82, 931.5])
  bothWays('Cochabamba por Ferromín', [-487.44, 999.01], [-498.1, 1004.96])
  bothWays('La lona de Impacto y la imprenta Luz', [-471.93, 1010.99], [-478.21, 998.11])
  bothWays('Imprenta Aiker y su transformador', [-623.49, 1082.62], [-618.43, 1094.64])
  bothWays('Tintorería bajo los dos letreros', [-610.42, 1097.46], [-598.95, 1092.39])
  bothWays('Ormoj junto a los semáforos de Junín', [-642.43, 1160.53], [-654.05, 1165.89])
  bothWays('Imprenta Sandoval desde Cochabamba', [-500.09, 1013.21], [-494.05, 1024.26])
  bothWays('Serigrafía junto al semáforo de Ayacucho', [-514.01, 1103.41], [-524.52, 1108.66])
  bothWays('De Ayacucho a Los Andes', [-497.84, 1117.45], [-503.97, 1105.65])
  bothWays('Espejos de Jhoana hacia Junín', [-522.15, 1211.31], [-528.3, 1199.43])
  bothWays('Paso ante la lanería de Junín', [-538.51, 1197.85], [-548.98, 1202.84])
  bothWays('Umbral de Pagador en 1 de Noviembre', [-404.24, 642.39], [-398.51, 652.11])
  bothWays('Tubos de la ferretería en Cochabamba', [-484.48, 1028.32], [-474.16, 1020.43])
  bothWays('Vuelta al farol de Sofía', [-557.23, 1274.14], [-567.89, 1279.89])
  bothWays('La frutería y El Especial', [-542.01, 1286.57], [-548.01, 1275.35])
  bothWays('La Moderna junto a la lechería', [-567.54, 1286.91], [-562.73, 1296.8])
  bothWays('Boutique Nissi desde Comercial Fortaleza', [-473.9, 1296.27], [-486.19, 1302.7])
  bothWays('Galería de Junín y Velasco', [-466.58, 1236.93], [-460.77, 1248.37])
  const velascoJunin = [-452.07, 1237.32], velascoMier = [-472.21, 1310.8]
  connect('Junín', 'Pagador', 'Velasco Galvarro', row('Junín')[3], velascoJunin, ['N', 'S'])
  connect('Adolfo Mier', 'Pagador', 'Velasco Galvarro', row('Adolfo Mier')[3], velascoMier, ['N', 'S'])
  connect('Velasco Galvarro', 'Junín', 'Adolfo Mier', velascoJunin, velascoMier, ['O', 'E'])

  // Ballivián nace en Tarija. No existe un cruce directo con la 6.
  const aldana = row('Aldana')
  const ballivian = row('Ballivián')
  const turn = row('Desvío a Tarija')[1]
  const tarija = [-886.97, 1641.88]
  const southGate = [-905.09, 1697]
  const ingavi = [-882, 1673]
  const tarijaEnd = [-918.18, 1733.51]
  const octoberEnd = [-944, 1734]
  const potosiEnd = [-821.3, 1770]
  const pagadorEnd = [-689.19, 1815.9]
  const velascoM = [-544.83, 1593.08]
  const velascoA = [-573.2, 1695.49]
  const velascoB = [-588.52, 1759.04]
  const velascoEnd = [-605.1, 1826.49]
  const soria = [-982.58, 1561.87]
  const plata = [-1072.51, 1538.89]
  bothWays('Por las dos banderas al sur de Aldana', [-890.63, 1602.23], [-897.69, 1622.12])
  bothWays('De los balcones al consultorio de la 6', [-926.4, 1681.8], [-939.2, 1717.5])
  bothWays('Del testero de La Rotonda al zaguán', [-924.31, 1695.81], [-937.5, 1732.06])
  bothWays('Desvío de 6 de Octubre a Tarija', turn, tarija)
  // Frente a la plaza Ingavi el jardín llega hasta la acera este.
  connect('Tarija', '6 de Octubre', 'plaza Ingavi', tarija, southGate, ['O'])
  connect('Tarija', 'plaza Ingavi', 'Ballivián', southGate, tarijaEnd, ['O', 'E'])
  bothWays('Plaza Ingavi desde Tarija', tarija, ingavi)
  connect('Ballivián', 'Tarija', 'Potosí', tarijaEnd, ballivian[2], ['N', 'S'])
  connect('6 de Octubre', 'Tarija', 'fin del paseo', turn, octoberEnd, ['O', 'E'])
  connect('Potosí', 'Ballivián', 'fin del paseo', ballivian[2], potosiEnd, ['O', 'E'])
  connect('Pagador', 'Ballivián', 'fin del paseo', ballivian[3], pagadorEnd, ['O', 'E'])
  connect('Aldana', 'La Plata', 'Soria Galvarro', plata, soria, ['N', 'S'])
  connect('Aldana', 'Soria Galvarro', streets[0], soria, aldana[1], ['N', 'S'])
  connect('Aldana', 'Pagador', 'Velasco Galvarro', aldana[3], velascoA, ['N', 'S'])
  connect('Murguía', 'Pagador', 'Velasco Galvarro', row('Murguía')[3], velascoM, ['N', 'S'])
  connect('Ballivián', 'Pagador', 'Velasco Galvarro', ballivian[3], velascoB, ['N', 'S'])
  connect('Velasco Galvarro', 'Murguía', 'Aldana', velascoM, velascoA, ['O', 'E'])
  // Al oeste de este tramo se abre la explanada de taxis.
  connect('Velasco Galvarro', 'Aldana', 'Ballivián', velascoA, velascoB, ['E'])
  const mural = [-608, 1715]
  bothWays('Estación desde Aldana', velascoA, mural)
  bothWays('Estación desde Ballivián', velascoB, mural)
  // Plaza Abel Arrunz. Es posible atravesar el paso entre el banco y la
  // oficina, recorrer la fila de taxis y llegar a las puertas de los baños.
  const bench = [-589.87, 1714.28]
  bothWays('Paso de la playa hasta el mural', bench, mural)
  bothWays('Acceso a los baños de la estación', bench, [-595.91, 1738.83])
  bothWays('Pasillo entre taxis', [-596.27, 1695.92], [-608.93, 1743.38])
  check(city.blocked(-595.28, 1733.17), 'Servicios de la estación atravesables')
  connect('Velasco Galvarro', 'Ballivián', 'fin del paseo', velascoB, velascoEnd, ['O', 'E'])
  // El recorrido acaba en el Hospital San Juan de Dios: su manzana se rodea
  // por San Felipe, Tarija, 6 de Octubre y la vía de servicio.
  const felipeOctubre = [-963.87, 1791.41], felipeTarija = [-859.6, 1810.5], arceTarija = [-883, 1926], viaHospital = [-1000.6, 1957]
  bothWays('6 de Octubre hasta San Felipe', octoberEnd, felipeOctubre)
  connect('San Felipe', '6 de Octubre', 'Tarija', felipeOctubre, felipeTarija, ['N', 'S'])
  connect('Tarija', 'San Felipe', 'Arce', felipeTarija, arceTarija, ['O', 'E'])
  connect('6 de Octubre', 'San Felipe', 'la vía del hospital', felipeOctubre, viaHospital, ['O', 'E'])
  bothWays('Vía de servicio detrás del hospital', viaHospital, [-950, 1972.5])
  for (const [x, z] of [[-1011, 2008], [-898, 2030], [-843, 2045], [-1110, 1990]])
    check(outside(x, z), 'El recorrido pasa del hospital en ' + [x, z])
  check(outside(-703.5, 1868), 'El paseo de Pagador pasa el límite de la malla')
  check(outside(-612.07, 1854.64), 'El paseo de Velasco Galvarro pasa el límite de la malla')

  // Cambiar de calle entre los puestos de Campero y los coches estacionados
  // obliga a sortear obstáculos y girar sin cortar la esquina.
  const mier = row('Adolfo Mier')
  const bolivar = row('Bolívar')
  bothWays('Campero entre Potosí y Pagador', bolivar[2], mier[3])

  // La misma ochava termina la baldosa y la acera. Cada rebaje abre
  // un paso de dos metros sin vehículos ni postes hasta la diagonal.
  const { enAcera } = await import('/src/world/enAcera.js')
  const { RIM, SEMAFOROS_PEATONALES } = await import('/src/world/plazaLayout.js')
  for (let i = 1; i < RIM.length; i += 2) {
    const [x, z] = RIM[i], [a, b] = RIM[(i + 1) % RIM.length]
    const l = Math.hypot(a - x, b - z), u = (a - x) / l, v = (b - z) / l
    for (const t of [-1, 0, 1]) {
      const punto = d => plazaPoint((x + a) / 2 + t * u - d * v, (z + b) / 2 + t * v + d * u)
      check(!enAcera(...punto(-0.1)) && enAcera(...punto(0.1)), 'Doble acera en la ochava ' + i)
      for (let d = -1.5; d <= 2; d += 0.25)
        check(!blocked(...punto(d)), 'Rebaje bloqueado en ' + punto(d))
    }
  }
  for (const [u, v] of SEMAFOROS_PEATONALES)
    check(enAcera(...plazaPoint(u, v)), 'Semáforo fuera de la plaza ' + [u, v])
  const { start, step, gaps, count } = plazaParking
  for (let i = 0; i < count; i++) {
    const bay = plazaPoint(start + step * i, 41.894)
    check(traffic.blocked(...bay) === !gaps.includes(i), 'Estacionamiento de la plaza ' + i)
  }
  const origin = plazaPoint(46, 46.5)
  bothWays('Plaza 10 de Febrero', plazaPoint(-39, 46.5), origin)
  bothWays('Plaza a 6 de Octubre', origin, bolivar[1], 'Bolívar')

  // Comprobar el paso desde la acera hasta la terraza por cada escalinata.
  const gazebo = puntoUnion(53.82, 33.365)
  function entrance(at) {
    const base = at(0)
    let y = pisoUnion(...base)
    for (let i = 0; i <= 24; i++) {
      const p = at(i / 24)
      const height = pisoUnion(...p)
      if (blocked(...p) || !(height >= y && height - y < 0.2)) {
        issues.push('Acceso interrumpido al parque Unión Nacional en ' + p)
        return
      }
      y = height
    }
    check(y >= desnivel, 'No se llega a la terraza desde ' + base)
    bothWays('Acceso a la glorieta', base, gazebo)
  }
  for (const [a, b] of entradasEste) entrance((f) => puntoUnion((a + b) / 2, -0.62 + 3.32 * f))
  for (const [a, b] of entradasCostado) {
    const d = (a + b) / 2
    entrance((f) => puntoUnion(norte(d) - 2.54 + 2.74 * f, d))
    entrance((f) => puntoUnion(sur(d) + 2.54 - 2.74 * f, d))
  }

  // En el juego se camina con clics de hasta 250 m. Encadenar varios
  // cruces por clic dentro de cada eje comprueba también los giros y la
  // continuidad de los tramos, sin lanzar una búsqueda de kilómetros.
  const plazaIndex = crossings.indexOf(bolivar)
  function via(column, end) {
    const last = crossings.indexOf(end)
    const step = last < plazaIndex ? -1 : 1
    const route = bolivar.slice(1, column + 1)
    for (let i = plazaIndex + step; i !== last + step; i += step) {
      const p = crossings[i][column]
      if (!p) continue
      if (route.length > column && distance(route.at(-2), p) <= 235) route.pop()
      route.push(p)
    }
    return route
  }
  let itineraries = 0
  function fromPlaza(label, ...route) {
    let start = origin
    let actual = 0
    let reference = 0
    for (const end of route) {
      const length = lengths.get(start + '→' + end) ?? walk('Plaza a ' + label, null, start, end)
      if (!length) return
      actual += length
      reference += distance(start, end)
      start = end
    }
    check(actual <= reference * 1.15 + 20, 'Rodeo desde la plaza a ' + label + ' de ' +
      Math.round(actual - reference) + ' m')
    itineraries++
  }
  for (const [i, street] of streets.entries()) fromPlaza(street + ' norte', ...via(i + 1, soto))
  fromPlaza('6 de Octubre sur', ...via(1, row('Desvío a Tarija')), octoberEnd)
  fromPlaza('Tarija', ...via(1, row('Desvío a Tarija')), tarija, tarijaEnd)
  fromPlaza('plaza Ingavi', ...via(1, row('Desvío a Tarija')), tarija, ingavi)
  fromPlaza('Potosí sur', ...via(2, ballivian), potosiEnd)
  fromPlaza('Pagador sur', ...via(3, ballivian), pagadorEnd)
  fromPlaza('Faro de Conchupata', ...via(1,row('Montesinos')), soriaMontesinos, plataMontesinos, mirador)
  fromPlaza('el puente de Topáter', ...via(1,row('Herrera')), pazHerrera, soriaHerrera, pieCuesta, topater)
  fromPlaza('la estación', ...via(3, aldana), velascoA, mural)

  const murguia = [-1042.72, 1446.13]
  const paseoBolivar = [-1083.16, 1417.44]
  const padilla = puntoPadilla(39, 26.6)
  bothWays('Parque Bolívar desde La Plata', murguia, paseoBolivar)
  // Un único clic desde la plaza debe buscar la puerta entre las mallas
  // del parque y evitar el atajo que atraviesa la reja de los juegos.
  bothWays('Parque Bolívar desde la plaza en un clic', origin, paseoBolivar)
  bothWays('Plazuela Castro Padilla', origin, padilla)
  // Un mismo piso peatonal entre las cuatro calles, a ambos lados de
  // las jardineras del Panamericano y por el lateral de Entel.
  for (const [nombre, a, b] of [
    ['Guachalla de La Plata a Soria', [-25, 56], [56, 56]],
    ['Panamericano junto al banco', [3.3, 86], [3.3, 56]],
    ['Panamericano junto a Coteor', [8, 86], [8, 56]],
    ['De Bolívar a Entel', [40, 86], [40, 56]],
    ['De Adolfo Mier a Guachalla', [1.5, 2], [1.5, 56]],
  ]) {
    const inicio = puntoPadilla(...a), fin = puntoPadilla(...b)
    bothWays(nombre, inicio, fin)
    const n = Math.ceil(distance(inicio, fin) * 2)
    for (let i = 0; i <= n; i++) {
      const p = point(inicio, fin, i / n)
      check(enAcera(...p) && !blocked(...p), 'Paso peatonal interrumpido en ' + nombre + ' ' + p)
    }
  }
  for (const p of [[-17.5, 57.75], [5.55, 71.25], [5.55, 59.5], [49.91, 67.477], [30, 63.3], [35.8, 72]])
    check(blocked(...puntoPadilla(...p)), 'Obstáculo atravesable en Castro y Padilla ' + p)
  fromPlaza('parque Bolívar', paseoBolivar)
  fromPlaza('Castro Padilla', padilla)
  fromPlaza('Unión Nacional', ...via(1, row('Aroma')), gazebo)
  fromPlaza('Rodríguez y La Paz', ...via(1, row('Rodriguez')), pazRodriguez)
  fromPlaza('la Ranchería', ...via(1, row('León')), pazLeon, estePila)
  fromPlaza('el callejón Tupiza', ...via(1, row('León')), pazLeon, callejon, remate)
  for (const [label, cross, end] of [
    ['Alameda de Villarroel', villaN, [-334, 146.7]],
    ['Paseo del Jesús María', villaN, [-224, 156.95]],
    ['Lateral norte de Villarroel', villaN, [-139.8, 151.1]],
    ['Plazuela del Periodista', row('Oblitas'), [-152.6, 13.9]],
    ['Plazuela Achával', floresN, [-218, -147]],
  ]) {
    bothWays(label + ' desde Pagador', cross[3], end)
    fromPlaza(label, ...via(3, cross), end)
  }

  // La antigua mediana de juegos coincide con el acceso oeste. Se puede
  // bordear la rampa y cruzar bajo el tablero sin atravesar los estribos.
  for (const p of [[-139.8, 161.8], [-95, 94], [14, 195]])
    check(city.blocked(...p), 'Rampa atravesable en ' + p)
  bothWays('Lateral sur de Villarroel', [-163, 169], [-101, 177])
  bothWays('Bajo el distribuidor', [-45, 170], [-51, 190])

  // Entorno de los colegios Anglo Americano y Postel y del coliseo del
  // Colegio Alemán. Murguía y Petot frente al Postel no tienen eje propio:
  // el parque separa la acera norte de la calzada.
  const bapSucre = [-1546.57, 1194.77], linSucre = [-1465.48, 1218.76]
  const petSucre = [-1373.73, 1245.91], camSucre = [-1283.87, 1272.5]
  const bapBol = [-1513.38, 1103.7], linBol = [-1436.21, 1126.11]
  const petMur = [-1402.15, 1335.4], camMur = [-1312.24, 1361.87]
  connect('Sucre', 'Baptista', 'Linares', bapSucre, linSucre, ['N', 'S'])
  connect('Sucre', 'Linares', 'Petot', linSucre, petSucre, ['N', 'S'])
  connect('Sucre', 'Petot', 'Camacho', petSucre, camSucre, ['N', 'S'])
  // A media cuadra la manzana del Anglo se abre a la cancha techada: el
  // muro con portón no tiene acera propia y sólo se exige la vereda oeste.
  connect('Baptista', 'Bolívar', 'Sucre', bapBol, bapSucre, ['O'])
  connect('Bolívar', 'Baptista', 'Linares', bapBol, linBol, ['S'])
  connect('Linares', 'Bolívar', 'Sucre', linBol, linSucre, ['O'])
  connect('Camacho', 'Sucre', 'Murguía', camSucre, camMur, ['O', 'E'])
  connect('Murguía', 'Petot', 'Camacho', petMur, camMur, ['S'])
  bothWays('Sucre frente al coliseo del Colegio Alemán', bapSucre, [-1600.4, 1178.6], 'Sucre')
  bothWays('Baptista frente al club de tenis', bapSucre, [-1545.2, 1230], 'Baptista')
  bothWays('Del Anglo Americano al parque Postel', bapSucre, petMur)
  // En la recova se puede entrar desde ambas aceras y recorrer el
  // pasillo continuo entre los puestos y las columnas, sin salir al asfalto.
  const [, muroRecova] = data.blocks.find(([t, ring]) => t && originalRing(ring)[0].join() === '-1152.99,1207.55')
  const [, aceraRecova] = data.blocks.find(([t, ring]) => !t && originalRing(ring)[0].join() === '-1154.89,1208.51')
  for (const i of [2, 3]) {
    const a = muroRecova[i], b = muroRecova[i + 1], largo = distance(a, b)
    const sitio = (s, d) => {
      const [x, z] = point(a, b, s / largo)
      return [x + (b[1] - a[1]) * d / largo, z - (b[0] - a[0]) * d / largo]
    }
    for (let s = i === 2 ? -1 : 0; s <= largo + (i === 3 ? 1 : 0); s += 0.25) {
      const p = sitio(s, 2.1)
      check(enAnillo(aceraRecova, ...p) && !blocked(...p), 'Paso interrumpido en la recova ' + p)
    }
    const s = i === 2 ? 0 : largo
    check(city.blocked(...sitio(s, 3.37)) && enAnillo(aceraRecova, ...sitio(s, 3.73)), 'Pilar de la recova fuera de la acera ' + i)
  }
  // Bolívar entre Montes y Camacho, Washington hasta Sucre y la acera
  // este de Camacho: ruta del desfile al oeste de la plaza.
  const monBol = [-1067.4, 1240.16], wasBol = [-1159.61, 1210.66], camBol = [-1250.96, 1182]
  const wasSuc = [-1190.25, 1299.17], camMier = [-1217.76, 1090.08]
  connect('Bolívar', 'Presidente Montes', 'Washington', monBol, wasBol, ['N', 'S'])
  connect('Bolívar', 'Washington', 'Camacho', wasBol, camBol, ['N', 'S'])
  connect('Washington', 'Bolívar', 'Sucre', wasBol, wasSuc, ['E', 'O'])
  connect('Camacho', 'Adolfo Mier', 'Bolívar', camMier, camBol, ['E'])
  bothWays('Acera norte de Bolívar frente al Comando', [-1150.55, 1209.76], [-1078.51, 1232.88])
  bothWays('Acera sur de Bolívar frente a Maukas', [-1152.93, 1216.65], [-1077.11, 1240.99])
  bothWays('Acera norte de Bolívar ante la torre', [-1241.66, 1180.86], [-1166.28, 1204.48])
  bothWays('Acera sur de Bolívar ante Hexagone', [-1244.44, 1188.18], [-1168.86, 1211.87])
  bothWays('Washington por la acera este', [-1158.7, 1219.33], [-1183.97, 1292.36])
  bothWays('Washington por la acera oeste', [-1165.89, 1217.51], [-1191.11, 1290.39])
  bothWays('Camacho por la acera este', [-1216.88, 1098.53], [-1244.58, 1175.22])
  // Calles que unen la plaza, los colegios y el Socavón.
  const petBol = [-1342.5, 1156.2], petMier = [-1316.6, 1056.2], linMier = [-1407.6, 1020.6], bapMier = [-1477.3, 1004.6]
  const linMur = [-1496.64, 1312.79], wasMur = [-1222.87, 1389.39], monSuc = [-1100.6, 1326.4]
  connect('Bolívar', 'Camacho', 'Petot', camBol, petBol, ['N', 'S'])
  connect('Bolívar', 'Petot', 'Linares', petBol, linBol, ['N', 'S'])
  connect('Camacho', 'Bolívar', 'Sucre', camBol, camSucre, ['O', 'E'])
  connect('Petot', 'Bolívar', 'Sucre', petBol, petSucre, ['O', 'E'])
  connect('Petot', 'Adolfo Mier', 'Bolívar', petMier, petBol, ['O', 'E'])
  connect('Linares', 'Adolfo Mier', 'Bolívar', linMier, linBol, ['O', 'E'])
  connect('Baptista', 'Adolfo Mier', 'Bolívar', bapMier, bapBol, ['E'])
  connect('Adolfo Mier', 'Baptista', 'Linares', bapMier, linMier, ['S'])
  connect('Linares', 'Sucre', 'Murguía', linSucre, linMur, ['O', 'E'])
  connect('Murguía', 'Linares', 'Petot', linMur, petMur, ['N', 'S'])
  connect('Murguía', 'Camacho', 'Washington', camMur, wasMur, ['N', 'S'])
  connect('Sucre', 'Camacho', 'Washington', camSucre, wasSuc, ['N', 'S'])
  connect('Sucre', 'Washington', 'Presidente Montes', wasSuc, monSuc, ['N', 'S'])
  // La acera este es el frente de la plaza: sale de plazaPlots.
  connect('Presidente Montes', 'Bolívar', 'Sucre', monBol, monSuc, ['O'])
  connect('Washington', 'Sucre', 'Murguía', wasSuc, wasMur, ['O', 'E'])
  bothWays('Pasaje norte entre Petot y Linares', [-1325.5, 1079.4], [-1386, 1060.2])
  bothWays('Pasaje sur entre Petot y Linares', [-1327, 1096], [-1392, 1077])

  // Toda losa que da a una calzada por la que se anda lleva bordillo, también
  // las medianas y las aceras de casas sin eje declarado.
  const cordon = new Set()
  const celda = (x, z) => Math.floor(x / 3) + ',' + Math.floor(z / 3)
  scene.traverse((o) => {
    if (o.name !== 'Bordillos') return
    const p = o.geometry.attributes.position
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.1) cordon.add(celda(p.getX(i), p.getZ(i)))
  })
  const dentro = (x, z, r) => {
    let v = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, b] = r[i], [c, d] = r[j]
      if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) v = !v
    }
    return v
  }
  const losas = [...data.blocks.map(([, r]) => r), ...data.parks]
  // Los postes y los árboles de cada cuadra van sobre la losa. Si un ajuste de
  // ancho mueve el muro y olvida el bordillo, se quedan en la calzada.
  const { equiparCentro } = await import('/src/world/mobiliarioCentro.js')
  const equipo = []
  equiparCentro(() => ({ equipo }), [])
  const pisos = data.blocks.filter(([t]) => !t).map(([, r]) => r)
  let plantados = 0
  for (const { x, z, tipo, t } of equipo) {
    if (tipo !== 'poste' && tipo !== 'alcorque') continue
    plantados++
    const enAcera = [0, 0.65].some((d) => [[d, 0], [-d, 0], [0, d], [0, -d]].some(([u, v]) => pisos.some((r) => dentro(x + u, z + v, r))))
    check(enAcera, (tipo === 'poste' ? 'Poste' : 'Árbol') + ' en la calzada de ' + t.calle + ' ' + [x.toFixed(1), z.toFixed(1)])
  }
  check(plantados > 3000, 'Sólo ' + plantados + ' postes y árboles comprobados')
  // La playa de la estación y el Faro se dibujan con su propia obra.
  const { islaEstacion } = await import('/src/world/playaEstacion.js')
  const { esFaro } = await import('/src/world/bordeOeste.js')
  let bordes = 0
  for (const [t, ...rings] of data.blocks)
    if (!t && !islaEstacion(originalRing(rings[0])) && !esFaro(originalRing(rings[0])))
      for (const ring of rings)
        ring.forEach(([x, z], i) => {
          const [a, b] = ring[(i + 1) % ring.length]
          const L = distance([x, z], [a, b]), X = (x + a) / 2, Z = (z + b) / 2
          const fuera = [X + (0.7 * (b - z)) / L, Z - (0.7 * (a - x)) / L]
          if (L < 6 || outside(X, Z) || nearest(X, Z).dist < 54.1 || city.blocked(...fuera) || losas.some((r) => dentro(...fuera, r))) return
          bordes++
          const cerca = [-3, 0, 3].some((u) => [-3, 0, 3].some((v) => cordon.has(celda(X + u, Z + v))))
          check(cerca, 'Acera sin bordillo en ' + [X.toFixed(1), Z.toFixed(1)])
        })
  check(bordes > 1000, 'Pocas aceras con bordillo: ' + bordes)

  // El eje de una calle va por su calzada: de él salen los bordillos, los coches,
  // el guía y el plano. Dentro de una manzana, la calle queda sin nada de eso.
  const casas = data.blocks.filter(([t]) => t).map(([, r]) => ({ r, xs: r.map((p) => p[0]), zs: r.map((p) => p[1]) }))
    .map(({ r, xs, zs }) => [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), r])
  for (const [calle, , p] of data.roads)
    p.slice(1).forEach((b, i) => {
      const a = p[i], L = distance(a, b)
      let metros = 0
      for (let s = 0; s < L; s++) {
        const x = a[0] + ((b[0] - a[0]) * s) / L, z = a[1] + ((b[1] - a[1]) * s) / L
        if (casas.some(([x0, x1, z0, z1, r]) => x > x0 && x < x1 && z > z0 && z < z1 && dentro(x, z, r))) metros++
      }
      check(metros < 2, 'Calle por dentro de las casas: ' + (calle || 'sin nombre') + ' ' + a + ' → ' + b)
    })

  // Las cuatro zonas de alrededor traen sus propios recorridos.
  for (const zona of ['noreste', 'este', 'sureste', 'oeste']) {
    const { pruebas } = await import(`/src/world/${zona}/pruebas.js`)
    for (const tramo of pruebas.tramos) connect(...tramo)
    for (const paso of pruebas.pasos) bothWays(...paso)
    for (const [sitio, x, z] of pruebas.cerrado) check(city.blocked(...seguirMuro([x, z])), 'Se atraviesa ' + sitio)
  }

  // Los postes y árboles ya se han mirado arriba en toda la ciudad. Los semáforos,
  // al sur de la Villarroel: al norte quedan algunos de la ronda por revisar.
  for (const { tipo, x, z, t } of equipo)
    if (z > 620 && tipo === 'semaforo')
      check(enAcera(x, z), `Un semáforo está en la calzada de ${t?.calle ?? 'un cruce'}: ${x.toFixed(1)}, ${z.toFixed(1)}`)

  // El mercado de arriba: la manzana del Fermín López, sus puestos y las
  // calles que la rodean. Entre los toldos queda siempre un paso.
  const caro = { cam: [-1091.5, 709.9], was: [-1004.84, 739.46], mon: [-911.56, 773.62], pla: plataCaro }
  const cocha = { cam: [-1121.4, 806.4], was: [-1037.6, 835.1], mon: [-941.61, 867.98], pla: [-849.2, 898.3] }
  const aya = { cam: [-1152.8, 898], was: [-1066.05, 927.6], mon: [-973.0, 961.28], pla: [-881.9, 990.4] }
  const jun = { cam: [-1185.6, 990.7], was: [-1096.62, 1020.02], mon: [-1005.72, 1051.93], pla: [-914.3, 1083.2] }
  const nombre = { cam: 'Camacho', was: 'Washington', mon: 'Presidente Montes', pla: 'La Plata' }
  const filas = [['Caro', caro], ['Cochabamba', cocha], ['Ayacucho', aya], ['Junín', jun]]
  for (const [k, [calle, cruce]] of filas.entries()) {
    for (const [a, b] of [['cam', 'was'], ['was', 'mon'], ['mon', 'pla']])
      connect(calle, nombre[a], nombre[b], cruce[a], cruce[b], ['N', 'S'])
    if (k)
      for (const a of ['cam', 'was', 'mon', 'pla'])
        connect(nombre[a], filas[k - 1][0], calle, filas[k - 1][1][a], cruce[a], ['O', 'E'])
  }

  // Descargar las celdas anteriores al saltar de un extremo al otro
  // conserva el presupuesto de memoria sin imponer una cifra por fachada.
  const permanent = new Set(scene.children)
  let live = 0
  let peak = 0
  for (const [x, z] of [
    [-1015, 1241],
    [-313, -298],
    mirador,
    [-616, 1755],
    [-384, 22],
    [-647, 1220],
    [-403, 317],
    [-781, 1528],
    [-455, 626],
    [-1015, 1241],
  ]) {
    city.update(x, z)
    check(live === 0, 'Quedaron celdas lejanas al llegar a ' + [x, z])
    let triangles = 0
    for (const group of scene.children) {
      if (permanent.has(group)) continue
      for (const mesh of group.children) {
        const { geometry } = mesh
        if (!geometry) continue
        live++
        geometry.addEventListener('dispose', () => live--)
        const count = mesh.isInstancedMesh ? mesh.count : 1
        triangles += (count * (geometry.index?.count ?? geometry.attributes.position.count)) / 3
        for (const attr of Object.values(geometry.attributes)) {
          const data = attr.array
          for (let i = 0; i < data.length; i++)
            if (!Number.isFinite(data[i])) throw Error('Geometría inválida cerca de ' + [x, z])
        }
      }
    }
    check(triangles > 0, 'Calle sin geometría ' + [x, z])
    peak = Math.max(peak, triangles)
  }
  const puente = scene.getObjectByName('Distribuidor Villarroel · Sargento Flores')
  for (const aligned of [false, true, false]) {
    city.update(-166, 154, { aligned })
    landmarks.update(0, -166, 154, false, aligned)
    check(puente.visible === !aligned, 'Visibilidad del distribuidor al comparar')
    check(!!scene.getObjectByName('Juegos de Villarroel')?.visible === aligned,
      'Visibilidad de los juegos al comparar')
  }
  traffic.dispose()
  landmarks.dispose()
  city.dispose()
  check(live === 0, 'Geometrías sin liberar ' + live)
  return { issues, lots, walks, meters, peak, itineraries, aceras: aceras.length }
}

const app = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0, hmr: false },
  logLevel: 'error',
})
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
try {
  await app.listen()
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/centro.html', (r) =>
    r.fulfill({ contentType: 'text/html', body: '<body></body>' }),
  )
  await page.goto(app.resolvedUrls.local[0] + 'centro.html')
  const stats = await page.evaluate(checkCenter, { streets, crossings })
  console.log(
    `${stats.aceras} aceras · ${stats.lots} predios · ${stats.walks} trayectos · ` +
      `${Math.round(stats.meters)} m · ${stats.itineraries} destinos desde la plaza · ` +
      `pico de ${stats.peak} triángulos en celdas`,
  )
  const failures = [...errors, ...stats.issues]
  assert.equal(failures.length, 0, failures.join('\n'))
} finally {
  await browser.close()
  await app.close()
}
