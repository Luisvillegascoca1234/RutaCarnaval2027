import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

// Cruces en metros del mapa. Son independientes de las vistas y de los
// frentes, así que una acera que desaparezca sigue teniendo prueba.
// Sargento Flores y Villarroel tienen dos calzadas. Lira acaba en la avenida.
const streets = ['6 de Octubre', 'Potosí', 'Pagador']
const crossings = [
  ['Sotomayor', [-421.2, -342.4], [-319.3, -326.2], [-156.74, -306.91]],
  ['Pje. Barrientos', null, [-335.47, -273.72], null],
  ['Av. Sargento Flores', [-445.82, -185.76], [-354.47, -173.28], [-205.25, -115.4]],
  ['Av. Sargento Flores', [-448.66, -170.73], [-357.59, -160.23], [-209.22, -102.35]],
  ['Lira', [-457.17, -124.2], [-363.55, -122.21], null],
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
  const { alzado } = await import('/src/world/alzado.js')
  const { calleCentro } = await import('/src/world/calleCentro.js')
  const { swatches } = await import('/src/world/materialesCentro.js')
  const { plazaPoint, plazaParking } = await import('/src/world/frentePlaza.js')
  const { puntoPadilla } = await import('/src/world/plazuelaPadilla.js')
  const { puntoUnion, pisoUnion, entradasEste, entradasCostado, norte, sur, desnivel } =
    await import('/src/world/pisoUnion.js')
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

  // Buscar la clave anterior al ajuste del ancho y comprobar los metros
  // realmente ocupados. En Bolívar hay lotes originales que se conservan.
  check(aceras.length === frentes.size, 'Acera duplicada')
  const pending = new Set(frentes.keys())
  const axes = new Set(tramos.map((t) => [t.x, t.z].join()))
  // El mapa conserva «Rodriguez» y «Av. Villarroel». El registro de
  // fachadas usa «RODRÍGUEZ» y «VILLARROEL».
  const streetKey = (name) =>
    name.toUpperCase().replace(/^AV\. /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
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

  // Validar el recorrido en ambos sentidos. Los coches desplazan el paso
  // hacia un costado y la búsqueda parte de una rejilla distinta al volver.
  let walks = 0
  let meters = 0
  const lengths = new Map()
  function walk(id, street, a, b) {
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
        const via = streetName(...point(start, end, left / d))
        if (via !== street) {
          issues.push('Desvío de ' + id + ' por ' + via + ' desde ' + a)
          return
        }
      }
      left -= d
      const steps = Math.ceil(d / 0.1)
      let height = pisoUnion(...start)
      for (let k = 1; k <= steps; k++) {
        const p = point(start, end, k / steps)
        const next = pisoUnion(...p)
        if (blocked(...p) || Math.abs(next - height) >= 0.2) {
          issues.push('Colisión en ' + id + ' en ' + p)
          return
        }
        height = next
      }
    }
    walks++
    meters += length
    lengths.set(a + '→' + b, length)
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
  const eastS = [-326.67, -272.3]
  const arcilia = [-205.25, -312.3]
  const arciliaMid = [-216.31, -260.1]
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
    [soto, [-583.13, -365.36], ['N', 'S']],
    [floresN, [-590, -206.4], ['N']],
    [floresS, [-590.7, -193.2], ['S']],
    [row('Lira'), [-592.9, -124.9], ['N', 'S']],
  ]) connect(street[0], 'Vásquez', streets[0], end, street[1], sides)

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
  // San Felipe sólo proporciona fondo tras el límite jugable.
  check(outside(-963.86, 1791.38), 'El paseo de 6 de Octubre pasa el límite de la malla')
  check(outside(-935.2, 1797.06), 'El paseo de Tarija pasa el límite de la malla')
  check(outside(-822.01, 1816.63), 'El paseo de Potosí pasa el límite de la malla')
  check(outside(-695.19, 1838.19), 'El paseo de Pagador pasa el límite de la malla')
  check(outside(-612.07, 1854.64), 'El paseo de Velasco Galvarro pasa el límite de la malla')

  // Cambiar de calle entre los puestos de Campero y los coches estacionados
  // obliga a sortear obstáculos y girar sin cortar la esquina.
  const mier = row('Adolfo Mier')
  const bolivar = row('Bolívar')
  bothWays('Campero entre Potosí y Pagador', bolivar[2], mier[3])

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
  fromPlaza('la estación', ...via(3, aldana), velascoA, mural)

  const murguia = [-1042.72, 1446.13]
  const paseoBolivar = [-1083.16, 1417.44]
  const padilla = puntoPadilla(39, 26.6)
  bothWays('Parque Bolívar desde La Plata', murguia, paseoBolivar)
  // Un único clic desde la plaza debe buscar la puerta entre las mallas
  // del parque y evitar el atajo que atraviesa la reja de los juegos.
  bothWays('Parque Bolívar desde la plaza en un clic', origin, paseoBolivar)
  bothWays('Plazuela Castro Padilla', origin, padilla)
  fromPlaza('parque Bolívar', paseoBolivar)
  fromPlaza('Castro Padilla', padilla)
  fromPlaza('Unión Nacional', ...via(1, row('Aroma')), gazebo)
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

  // Descargar las celdas anteriores al saltar de un extremo al otro
  // conserva el presupuesto de memoria sin imponer una cifra por fachada.
  const permanent = new Set(scene.children)
  let live = 0
  let peak = 0
  for (const [x, z] of [
    [-1015, 1241],
    [-313, -298],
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
