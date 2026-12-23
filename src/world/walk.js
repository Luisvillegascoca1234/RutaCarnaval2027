import { pisoPresidente } from './pisoPresidente'
import { pisoGradas } from './pisoGradas'
import { enBelzu, nivelPasarela, alturaBelzu, sobrePasarela, rutaPasarela } from './pisoPasarela'
import { pisoConchupata } from './pisoConchupata'
import { pisoMontesinos } from './pisoMontesinos'
import { pisoUnion, enUnion } from './pisoUnion'
import { enPlaya } from './playaEstacion'
import { isViewHash, loadViewData, getViewData } from './viewLinks'
import { createRetryTracker } from './chunkLoader'
import { altitude, enLadera } from './grade'
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { createParade } from './parade'
import { createStands } from './stands'
import { createCrossings, track } from './bridges'
import { createNorthPaint } from './norteSkins'
import { muralJacha, medianVillarroel } from './jardinJacha'
import { huerto, sinJardin } from './jardineria'
import { JACHA_POS, JACHA_YAW } from './plazuelaJacha'
import { carritosSeis } from './carritosSeis'
import { ubicarPuestoMier } from './montes'
import { flowerCarts } from './flowerCarts'
import { estacionJacha, panelVillarroel, cartelCarnavalVillarroel, railLamps } from './nortePlazuela'
import { createStreetSurface } from './textures'
import { createCityCore } from './cityCore'
import { createSky } from './sky'
import { createOptics } from './optics'
import { createFiesta } from './fiesta'
import { createWalker } from './walker'
import { findPath } from './navigation'
import { createGuide } from './guide'
import { createVisitors } from './visitors'
import { nearest, project, nodes, sample, meters, clamp, clear, streetName } from './path'
import {
  PLAZA_COORD,
  STOP8_LOCAL,
  collectPlazaLayout,
  createPlazaBlocked,
  localToWorld,
} from './plazaLayout'
import {
  summit,
  upperTerminal,
  buildTelefericoLine,
  buildTelefericoCabin,
  colgarTeleferico,
  cotaCabina,
  TELEFERICO_LOWER,
  TELEFERICO_UPPER,
  TELEFERICO_CABIN_COUNT,
  MONUMENTO_VIRGEN,
  createConvento,
  createTobogan,
  createHill,
  createSocavon,
  createCivica,
  createPlaza,
  createBolivarPaint,
  socavonFloor,
  socavonBlocked,
  socavonInside,
  conventoFloor,
  conventoBlocked,
  toboganFloor,
  toboganBlocked,
  civicaFloor,
  hillFloor,
  isChute,
} from './landmarks'
import { collectCivicaObstacles, ESTACION_SOCAVON_COORD } from './civica'

const { sin, cos, abs, hypot, PI } = Math
const TOBOGAN_DOWN_X = 0.06942
const TOBOGAN_DOWN_Z = 0.99759
const INTEREST_STREETS = new Set(['El Socavón', 'El Tobogán', 'Avenida Cívica'])
const noopMasonry = { box() {}, orb() {}, round() {}, beam() {}, verde: sinJardin }
const noopBlock = () => {}

function landmarkMasonry() {
  const positions = [],
    normals = [],
    colours = [],
    indices = [],
    cache = new Map()
  const rot = new T.Euler(),
    quat = new T.Quaternion(),
    mat = new T.Matrix4(),
    normal = new T.Matrix3()
  const vec = new T.Vector3(),
    rgb = new T.Color(),
    up = new T.Vector3(0, 1, 0)
  function shape(key, make, colour, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, align = null) {
    if (!cache.has(key)) cache.set(key, make())
    const {
      attributes: { position: p, normal: n },
      index,
    } = cache.get(key)
    if (align) quat.setFromUnitVectors(up, align)
    else quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ'))
    mat.compose(vec.set(x, y, z), quat, new T.Vector3(w, h, d))
    normal.getNormalMatrix(mat)
    rgb.set(colour)
    const offset = positions.length / 3
    for (let i = 0; i < p.count; i++) {
      vec.fromBufferAttribute(p, i).applyMatrix4(mat)
      positions.push(vec.x, vec.y, vec.z)
      vec.fromBufferAttribute(n, i).applyNormalMatrix(normal)
      normals.push(vec.x, vec.y, vec.z)
      const ao = 0.94 + Math.min(0.08, p.getY(i) * 0.14)
      colours.push(rgb.r * ao, rgb.g * ao, rgb.b * ao)
    }
    for (let i = 0; i < (index?.count || p.count); i++)
      indices.push(offset + (index ? index.getX(i) : i))
  }
  const box = (...args) => shape('box', () => new T.BoxGeometry(), ...args)
  const orb = (...args) => shape('orb', () => new T.IcosahedronGeometry(1, 0), ...args)
  function round(c, x, y, z, r, h, rt = r, n = 8, angle = 0) {
    const ratio = rt / r
    shape('round' + n + '-' + ratio, () => new T.CylinderGeometry(ratio, 1, 1, n), c, x, y, z, r, h, r, 0, angle)
  }
  function beam(c, a, b, r, n = 6) {
    const dir = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
    shape(
      'beam' + n,
      () => new T.CylinderGeometry(1, 1, 1, n),
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      dir.length(),
      r,
      0,
      0,
      0,
      dir.normalize(),
    )
  }
  function mesh(material) {
    const g = new T.BufferGeometry()
    for (const [name, values] of [
      ['position', positions],
      ['normal', normals],
      ['color', colours],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(values, 3))
    g.setIndex(indices)
    for (const geometry of cache.values()) geometry.dispose()
    return new T.Mesh(g, material)
  }
  return { box, orb, round, beam, mesh }
}

function createChurchMath(o) {
  const az = 1.813,
    ca = cos(az),
    sa = sin(az),
    centre = 10.4,
    portal = 12.8
  const loc = (x, z, yaw) => ({ x: o.x + ca * x + sa * z, z: o.z - sa * x + ca * z, yaw })
  return {
    entrance: loc(portal, 2.5, az - PI),
    exit: loc(portal, -1.5, az),
    nave: loc(portal, -centre, az - PI / 2),
    altar: loc(-11.2, -centre, az - PI / 2),
    inside: socavonInside,
    floor: socavonFloor,
    blocked: socavonBlocked,
  }
}

// Progressive landmarks loader: keeps pure-math collision synchronous while
// splitting distant landmark modules into async chunks loaded on approach.
function createProgressiveLandmarks(scene, proj, festival) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const distant = new T.MeshLambertMaterial({ vertexColors: true, fog: false })
  const obstacles = [],
    festivalObstacles = [],
    clusters = [],
    pieces = [],
    cleanups = []
  function add(coord, yaw, build, far = false, onBuild = null) {
    const { x, z } = Array.isArray(coord) ? proj(coord) : coord
    const block = (u, v, r) =>
      obstacles.push({ x: x + u * cos(yaw) + v * sin(yaw), z: z - u * sin(yaw) + v * cos(yaw), r })
    if (far) {
      const b = landmarkMasonry()
      build(b, block)
      const mesh = b.mesh(distant)
      mesh.rotation.y = yaw
      mesh.position.set(x, 0, z)
      mesh.receiveShadow = true
      mesh.castShadow = false
      scene.add(mesh)
      pieces.push(mesh)
      return mesh
    }
    build(noopMasonry, block)
    const holder = new T.Group()
    holder.rotation.y = yaw
    holder.position.set(x, 0, z)
    holder.visible = false
    scene.add(holder)
    pieces.push(holder)
    clusters.push({ holder, build, built: false, onBuild })
    return holder
  }
  const northPaint = createNorthPaint(scene, { progressive: true })
  const lamps = railLamps(track, add)
  flowerCarts(add)
  ubicarPuestoMier(add)
  carritosSeis(add)
  add(JACHA_POS, JACHA_YAW, estacionJacha, false, (holder) => {
    cleanups.push(muralJacha(holder))
  })
  const cruce = sample(187.22)
  add(
    { x: cruce.x - 24.35 * cos(cruce.yaw), z: cruce.z + 24.35 * sin(cruce.yaw) },
    cruce.yaw - PI / 2,
    medianVillarroel,
  )
  const cartelCarnaval = add(
    { x: -72.92, z: 196.371 },
    -Math.atan2(5.11, 8.32),
    panelVillarroel,
    false,
    (holder) => {
      cleanups.push(cartelCarnavalVillarroel(holder))
    },
  )
  let hillMod = null
  const hill = {
    blocked: (x, z) => (hillMod ? hillMod.blocked(x, z) : false),
    isBuilt: () => !!hillMod?.isBuilt(),
    ensureBuilt() {
      if (!hillMod) hillMod = createHill(scene, landmarkMasonry, { progressive: true })
      hillMod.ensureBuilt()
    },
    dispose() {
      hillMod?.dispose()
    },
  }
  const crossings = createCrossings(scene, landmarkMasonry, festival)
  obstacles.push(...crossings.obstacles)
  add(MONUMENTO_VIRGEN, PI - 0.3, summit, true)
  const start = proj(TELEFERICO_LOWER),
    end = proj(TELEFERICO_UPPER)
  const cableYaw = Math.atan2(end.x - start.x, end.z - start.z)
  const reach = hypot(end.x - start.x, end.z - start.z)
  const upperStation = add(TELEFERICO_UPPER, cableYaw, upperTerminal, true)
  const cableway = add(TELEFERICO_LOWER, cableYaw, (b) => buildTelefericoLine(b, reach), true)
  const colgante = colgarTeleferico(cableway, distant)
  const proto = buildTelefericoCabin(landmarkMasonry).mesh(colgante)
  const gondolas = new T.InstancedMesh(proto.geometry, colgante, TELEFERICO_CABIN_COUNT)
  gondolas.frustumCulled = false
  scene.add(gondolas)
  pieces.push(gondolas)
  const pose = new T.Matrix4()
  const lampSet = new Set(lamps)

  const socavonPos = proj([-17.967477, -67.118897])
  const plazaPos = proj(PLAZA_COORD)
  const marketPos = sample(1571)
  const civStart = proj([-17.9680793, -67.1181127])
  const civEnd = proj([-17.9671616, -67.1178305])
  const civMid = { x: (civStart.x + civEnd.x) / 2, z: (civStart.z + civEnd.z) / 2 }
  const civYaw = Math.atan2(civEnd.x - civStart.x, civEnd.z - civStart.z)
  const civCable = proj(ESTACION_SOCAVON_COORD)
  const civCableYaw = Math.atan2(end.x - civCable.x, end.z - civCable.z)
  const civInitialObstacles = collectCivicaObstacles(civStart, civYaw, civCable, civCableYaw)
  obstacles.push(...civInitialObstacles.obstacles)
  festivalObstacles.push(...civInitialObstacles.festivalObstacles)

  const churchMath = createChurchMath(socavonPos)
  const plazaLayout = collectPlazaLayout(plazaPos)
  obstacles.push(...plazaLayout.obstacles)
  const plazaBlocked = createPlazaBlocked(plazaPos, plazaLayout.beds)

  let lastTime = 0,
    lastX = 0,
    lastZ = 0,
    lastAerial = false
  let bolivarMod = null,
    cloisterMod = null,
    toboganMod = null,
    churchMod = null,
    plazaMod = null,
    civicaMod = null

  function loadBolivar() {
    if (bolivarMod) return
    bolivarMod = createBolivarPaint(scene)
    bolivarMod.update(lastX, lastZ)
  }
  function loadCloister() {
    if (cloisterMod) return
    cloisterMod = createConvento(scene, proj)
    cloisterMod.update(lastTime, lastX, lastZ)
  }
  function loadTobogan() {
    if (toboganMod) return
    toboganMod = createTobogan({ scene })
    toboganMod.update(lastTime, lastX, lastZ)
  }
  function loadChurch() {
    if (churchMod) return
    churchMod = createSocavon(scene, proj)
    churchMod.update(lastTime, lastX, lastZ, lastAerial)
  }
  function loadPlaza() {
    if (plazaMod) return
    plazaMod = createPlaza(scene, proj)
    plazaMod.update(lastTime, lastX, lastZ)
  }
  function loadCivica() {
    if (civicaMod) return
    civicaMod = createCivica(scene, proj, festival)
    civicaMod.update(lastTime, lastX, lastZ)
  }
  function checkTriggers(x, z) {
    const load = isPhone() ? 330 : 480
    const unload = isPhone() ? 420 : 720
    const dSoc = hypot(x - socavonPos.x, z - socavonPos.z)
    const dCiv = hypot(x - civMid.x, z - civMid.z)
    const dPlz = Math.min(hypot(x - plazaPos.x, z - plazaPos.z), hypot(x - marketPos.x, z - marketPos.z))
    const bdx = Math.max(0, -937 - x, x + 543)
    const bdz = Math.max(0, 1230 - z, z - 1450)
    const dBol = hypot(bdx, bdz)
    if (dSoc < load) {
      loadChurch()
      loadCloister()
      loadTobogan()
    } else if (dSoc > unload) {
      if (churchMod) {
        churchMod.dispose()
        churchMod = null
      }
      if (cloisterMod) {
        cloisterMod.dispose()
        cloisterMod = null
      }
    }
    if (dCiv < load) {
      loadCivica()
      loadTobogan()
    } else if (dCiv > unload && civicaMod) {
      civicaMod.dispose()
      civicaMod = null
    }
    if (dSoc > unload && dCiv > unload && toboganMod) {
      toboganMod.dispose()
      toboganMod = null
    }
    if (dPlz < load) loadPlaza()
    else if (dPlz > unload && plazaMod) {
      plazaMod.dispose()
      plazaMod = null
    }
    if (dBol < load) loadBolivar()
    else if (dBol > unload && bolivarMod) {
      bolivarMod.dispose()
      bolivarMod = null
    }
  }

  const church = {
    ...churchMath,
    plan(c, x, z, yaw) {
      churchMod?.plan(c, x, z, yaw)
    },
  }
  const plaza = {
    obstacles: [],
    blocked: (x, z) => (plazaMod ? plazaMod.blocked(x, z) : plazaBlocked(x, z)),
  }
  const cloister = {
    floor: conventoFloor,
    blocked: conventoBlocked,
  }
  const tobogan = {
    floor: toboganFloor,
    blocked: toboganBlocked,
    isChute,
  }

  return {
    obstacles,
    church,
    hill,
    plaza,
    cloister,
    tobogan,
    festivalObstacles,
    civicaFloor,
    hillFloor,
    preloadAt(x, z) {
      lastX = x
      lastZ = z
      northPaint.preloadAt(x, z)
      checkTriggers(x, z)
    },
    hasPending: () => !hill.isBuilt(),
    update(time, x, z, aerial, aligned, { firstFrame = false, urgent = false } = {}) {
      lastTime = time
      lastX = x
      lastZ = z
      lastAerial = aerial
      if (!firstFrame || (urgent && x < -1200)) hill.ensureBuilt()
      northPaint.update(x, z)
      const hideCable = !!aligned && !INTEREST_STREETS.has(aligned?.street)
      gondolas.visible = cableway.visible = upperStation.visible = !hideCable
      crossings.update(x, z, aerial, !!aligned)
      for (const item of clusters) {
        const g = item.holder
        const near = hypot(g.position.x - x, g.position.z - z) < 302
        const visible =
          near &&
          (g !== cartelCarnaval || festival.visible) &&
          (!lampSet.has(g) || (!aerial && !festival.visible))
        if (visible && !item.built) {
          item.built = true
          const b = landmarkMasonry()
          const plantado = (item.huerto = huerto(g))
          b.verde = plantado.verde
          item.build(b, noopBlock)
          plantado.montar()
          const built = b.mesh(material)
          built.receiveShadow = built.castShadow = true
          g.add(built)
          item.onBuild?.(g)
          item.build = item.onBuild = null
        }
        if (visible) item.huerto.acercar(Math.hypot(g.position.x - x, g.position.z - z))
        g.visible = visible
      }
      const perSide = TELEFERICO_CABIN_COUNT / 2
      for (let i = 0; i < TELEFERICO_CABIN_COUNT; i++) {
        const side = i < perSide ? 1 : -1
        let t = (time / 192 + (i % perSide) / perSide) % 1
        if (side < 0) t = 1 - t
        const cx = start.x + (end.x - start.x) * t + side * 2.0 * cos(cableYaw)
        const cz = start.z + (end.z - start.z) * t - side * 2.0 * sin(cableYaw)
        pose.makeRotationY(cableYaw).setPosition(cx, cotaCabina(t, reach, cx, cz), cz)
        gondolas.setMatrixAt(i, pose)
      }
      gondolas.instanceMatrix.needsUpdate = true
      checkTriggers(x, z)
      bolivarMod?.update(x, z)
      cloisterMod?.update(time, x, z)
      toboganMod?.update(time, x, z)
      churchMod?.update(time, x, z, aerial)
      plazaMod?.update(time, x, z)
      civicaMod?.update(time, x, z)
    },
    dispose() {
      for (const fn of cleanups) fn()
      for (const item of clusters) item.huerto?.soltar()
      northPaint.dispose()
      bolivarMod?.dispose()
      cloisterMod?.dispose()
      toboganMod?.dispose()
      churchMod?.dispose()
      plazaMod?.dispose()
      civicaMod?.dispose()
      hill.dispose()
      crossings.dispose()
      for (const obj of pieces) {
        scene.remove(obj)
        obj.traverse((child) => child.geometry?.dispose())
      }
      gondolas.dispose()
      material.dispose()
      distant.dispose()
      colgante.dispose()
    },
  }
}
const margin = [
  [3, 0],
  [-3, 0],
  [0, 3],
  [0, -3],
]
// Lo más cerca que llega la vista aérea, en metros.
const CERCA = 4

export function startWalk(
  canvas,
  mini,
  overlay,
  index,
  report,
  remember,
  inspect,
  initialHouses = false,
) {
  const context = canvas.getContext('webgl2', { antialias: false, alpha: false })
  if (!context)
    throw Error(
      'WebGL 2 no está disponible. Activa la aceleración gráfica del navegador o utiliza Street View.',
    )
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: false })
  // Los `flat varying` de `materia.js` toman el último vértice en WebGL y el
  // primero en Metal: sin esto, Safari rehace los índices de cada malla. Las
  // caras llevan el mismo valor en todos sus vértices, así que da igual cuál.
  const primero = context.getExtension('WEBGL_provoking_vertex')
  primero?.provokingVertexWEBGL(primero.FIRST_VERTEX_CONVENTION_WEBGL)
  renderer.debug.checkShaderErrors = false
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(68, 1, 0.065, 5600)
  const sky = createSky(scene, renderer)
  const optics = createOptics(renderer, { sinParar: true })
  const focusPos =
    index === 8
      ? localToWorld(project(PLAZA_COORD), STOP8_LOCAL[0], STOP8_LOCAL[1])
      : sample(nodes[index].meter + (index === 0 ? 1.45 : 0.05))
  const city = createCityCore(scene, { progressive: true, focusX: focusPos.x, focusZ: focusPos.z })
  const zonaPaseo = (a, b, dist) =>
    dist <= 240 || enUnion(a, b) || enPlaya(a, b) || city.zonaPaseo(a, b, dist)
  const nearEdge = (a, b, dist) =>
    dist > 237 && margin.some(([dx, dz]) => !zonaPaseo(a + dx, b + dz, nearest(a + dx, b + dz).dist))
  let streetSurface = null,
    streetSurfaceStarted = false
  let traffic = null,
    trafficLoading = null,
    disposed = false
  const festival = new T.Group()
  if (initialHouses) festival.visible = false
  scene.add(festival)
  let fiesta = null,
    stands = null,
    troupe = null,
    visitors = null
  const landmarks = createProgressiveLandmarks(scene, project, festival)
  const { church } = landmarks
  function ensureFestival() {
    if (fiesta) return
    fiesta = createFiesta(festival, city)
    stands = createStands(festival, sample, meters, clear)
    troupe = createParade(festival, sample, meters)
    visitors = createVisitors(festival, project, city, landmarks, fiesta)
  }
  function releaseFestival() {
    if (!fiesta) return
    for (const part of [stands, troupe, fiesta, visitors]) part?.dispose()
    fiesta = stands = troupe = visitors = null
  }
  if (festival.visible) ensureFestival()
  const surface = (x, z) =>
    church.floor(x, z) ||
    landmarks.tobogan.floor(x, z) ||
    landmarks.cloister.floor(x, z) ||
    landmarks.hillFloor(x, z) ||
    pisoUnion(x, z) ||
    pisoMontesinos(x, z) ||
    pisoPresidente(x, z) ||
    pisoGradas(x, z) ||
    pisoConchupata(x, z) ||
    landmarks.civicaFloor(x, z)
  const heightAt = (a, b) => altitude(a, b) + surface(a, b)
  const walker = createWalker(scene)
  const guide = createGuide(
    scene,
    camera,
    overlay,
    { get visible() { return troupe ? troupe.visible : [] } },
    { get obstacles() { return fiesta ? fiesta.obstacles : [] } },
    inspect,
  )
  const initialHash = location.hash
  const hasInitialView = isViewHash(initialHash)
  // Con un enlace a una vista no se dibuja nada hasta estar en su sitio: si no,
  // se ve la plaza un momento y luego el salto.
  let esperaVista = hasInitialView
  let firstFrame = true,
    urgent = false,
    dibujado = false
  const poke = () => {}
  // El plano comparte módulo con las calles del centro y llega con ellas.
  let plano = null
  import('./mapa').then((m) => {
    plano = m
  })
  const trafficRetries = createRetryTracker()
  function ensureTraffic() {
    if (traffic || trafficLoading || disposed || trafficRetries.blocked('traffic'))
      return trafficLoading
    trafficLoading = import('./traffic')
      .then(({ createTraffic }) => {
        trafficRetries.clear('traffic')
        trafficLoading = null
        if (disposed) return
        traffic = createTraffic(scene, city, { streetSurface: false })
        if (!festival.visible && !nivel && blocked(x, z)) {
          const p = sample(nearest(x, z).meter)
          x = p.x
          z = p.z
        }
      })
      .catch(() => {
        trafficRetries.markFailed('traffic')
        trafficLoading = null
      })
    return trafficLoading
  }
  const keys = new Set(),
    stick = { x: 0, z: 0 }
  const coarse = matchMedia('(pointer:coarse)').matches
  const motion = matchMedia('(prefers-reduced-motion:reduce)').matches
  let x,
    z,
    yaw,
    pitch,
    nivel = 0,
    pace = 0,
    clock = 0,
    auto = false,
    paused = false,
    distance =
      ['#mapa-3d', '#carnaval'].includes(initialHash) ? 30 : 0,
    targetDistance = distance,
    lastDistance = distance || 30,
    tilt = 0,
    heading = 0,
    notice = '',
    until = 0,
    visiting = '',
    turn = null,
    aligned = false,
    path = [],
    alongside = null,
    nextTarget = 0,
    zoomDedos = null,
    hand = null,
    run = false,
    correr = false,
    dibujar = false,
    marcador = null,
    vuelo = 0,
    fps = 60
  // Dedos sobre la escena. Uno solo, `hand`, gobierna la cámara.
  const dedos = new Map()
  // Ayudas de desarrollo: multiplicador de velocidad, sin colisiones y vuelo.
  const ayudas = { velocidad: 1, paredes: false, volar: false }
  const hashCalle = () => (festival.visible ? '#3d' : '#ciudad')
  const hashAereo = () => (festival.visible ? '#carnaval' : '#mapa-3d')
  let vx = 0,
    vz = 0,
    t0 = 0,
    raf = 0,
    nextHud = 0,
    lastName = '',
    nextName = 0
  let ratio = Math.min(devicePixelRatio, coarse ? 1.2 : 1.55),
    frameTime = 0.018,
    frames = 0
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(ratio, Math.sqrt(2600000 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const obs = new ResizeObserver(resize)
  obs.observe(canvas)
  resize()
  const abort = new AbortController()
  function on(target, event, fn, options) {
    target.addEventListener(event, fn, { ...options, signal: abort.signal })
  }
  function reset() {
    keys.clear()
    hand = null
    zoomDedos = null
    dedos.clear()
    stick.x = stick.z = 0
    run = false
    vx = vz = 0
  }
  function stopWalking() {
    if (aligned && isViewHash(location.hash)) history.replaceState(null, '', hashCalle())
    aligned = false
    visiting = ''
    turn = null
    path = []
    alongside = null
    auto = false
    until = 0
    nextHud = 0
  }
  function teleport(i, initial = false) {
    nivel=0
    reset()
    stopWalking()
    nextHud = nextName = 0
    const m = nodes[i].meter
    const p = sample(m + (i === 0 ? 1.45 : 0.05))
    x = p.x
    z = p.z
    yaw = p.yaw
    pitch = 0.026
    if ([1, 3, 4].includes(i) && !targetDistance) {
      const view = sample(m - (i === 3 ? 11 : 19))
      x = view.x
      z = view.z
      pitch = 0.074
    }
    if (i === 13) {
      x = nodes[13].x + 30
      z = nodes[13].z - 11.5
      yaw = -1.27
      pitch = 0.17
      if (canvas.clientWidth < 550) yaw -= 0.12
    }
    if (i === 8) {
      const centre = project(PLAZA_COORD)
      const spot = localToWorld(centre, STOP8_LOCAL[0], STOP8_LOCAL[1])
      x = spot.x
      z = spot.z
      yaw = -1.87
      pitch = 0.11
    }
    heading = yaw
    if (targetDistance && i < 13 && i !== 8) yaw += canvas.clientWidth < 600 ? 0.19 : 0.46
    tilt = i === 13 ? -0.26 : 0
    if (!initial || i > 0) {
      urgent = true
      city.preloadAt?.(x, z)
      landmarks.preloadAt?.(x, z)
    }
  }
  teleport(index, true)
  if (remember.current?.index === index) {
    ;({ x, z, yaw, pitch, heading, nivel = 0 } = remember.current)
    festival.visible = !remember.current.houses
    if (festival.visible) ensureFestival()
    if (remember.current.houses) {
      aligned = remember.current.aligned || false
      distance = targetDistance = remember.current.distance || 0
      if (aligned && !hasInitialView) {
        const vd = getViewData()
        if (vd) history.replaceState(null, '', vd.viewHash(aligned))
      }
    }
  }
  function zoomTo(d) {
    if (d) aligned = false
    if (!d && targetDistance) {
      lastDistance = targetDistance
      yaw = heading
      pitch = church.inside(x, z) ? 0.12 : nearest(x, z).index === 13 ? 0.17 : 0.035
    }
    targetDistance = clamp(d, 0, 112)
    const hash = targetDistance ? hashAereo() : hashCalle()
    if (location.hash !== hash) history.replaceState(null, '', hash)
    nextHud = 0
  }
  function toggleView() {
    zoomTo(targetDistance ? 0 : lastDistance)
  }
  // La rueda y el teclado pueden entrar en primera persona al acercarse. Los
  // botones y los dedos se detienen en la distancia mínima.
  function zoom(step, entrar) {
    const next = (targetDistance + 7) * Math.exp(step) - 7
    zoomTo(entrar && next < CERCA && step < 0 ? 0 : Math.max(CERCA, next))
  }
  function look(dx, dy) {
    yaw -= dx
    if (targetDistance) tilt = clamp(tilt - dy, -0.55, 0.64)
    else pitch = clamp(pitch - dy, -1.36, 1.36)
    if ((dx || dy) && (auto || visiting || turn != null)) stopWalking()
  }
  const paso = (d, p) => hypot(d.x - p.x, d.y - p.y)
  // `inicio` mide la pinza y `relevo`, qué dedo se está moviendo.
  function marcarRelevo() {
    for (const d of dedos.values()) d.relevo = { x: d.x, y: d.y }
  }
  function marcarInicio() {
    for (const d of dedos.values()) d.inicio = { x: d.x, y: d.y }
    marcarRelevo()
  }
  function pointDown(e) {
    if (paused || e.button !== 0) return
    if (e.target === canvas || hand) {
      canvas.focus({ preventScroll: true })
      canvas.setPointerCapture(e.pointerId)
    }
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (hand) {
      if (hand.tag) canvas.setPointerCapture(hand.id)
      hand.drag = true
    } else hand = { id: e.pointerId, drag: false, tag: e.target !== canvas }
    marcarInicio()
  }
  function soltar(e) {
    if (!dedos.delete(e.pointerId)) return
    zoomDedos = null
    // El dedo que queda sigue girando desde donde está, sin saltos.
    if (hand?.id === e.pointerId) {
      const [id] = dedos.keys()
      hand = id == null ? null : { id, drag: true }
    }
    marcarInicio()
  }
  // Una pinza mueve los dos dedos en sentidos opuestos. Una palma apoyada o
  // dos dedos que van juntos no cuentan.
  function esPinza() {
    if (!targetDistance || dedos.size !== 2) return false
    const [a, b] = dedos.values()
    const da = paso(a, a.inicio),
      db = paso(b, b.inicio)
    return (
      Math.min(da, db) > Math.max(6, 0.25 * Math.max(da, db)) &&
      (a.x - a.inicio.x) * (b.x - b.inicio.x) + (a.y - a.inicio.y) * (b.y - b.inicio.y) < 0 &&
      Math.abs(paso(a, b) - paso(a.inicio, b.inicio)) > 25
    )
  }
  on(canvas, 'pointerdown', pointDown)
  // Un dedo puede caer sobre una etiqueta en movimiento. Si sólo la toca, el
  // toque es suyo. Con un segundo dedo, los dos pasan al mapa.
  on(overlay, 'pointerdown', (e) => {
    if (e.pointerType === 'touch') pointDown(e)
  })
  on(canvas, 'pointermove', (e) => {
    const dedo = dedos.get(e.pointerId)
    if (paused || !dedo) return
    const { x, y } = dedo
    if (e.pointerId === hand.id && !hand.drag && hypot(e.clientX - x, e.clientY - y) < 5) return
    dedo.x = e.clientX
    dedo.y = e.clientY
    if (!zoomDedos && esPinza()) zoomDedos = { inicial: targetDistance }
    if (zoomDedos) {
      const [a, b] = dedos.values()
      const span = Math.max(1, paso(a, b))
      zoomDedos.span ??= span
      zoomTo(Math.max(CERCA, ((zoomDedos.inicial + 9) * zoomDedos.span) / span - 9))
      return
    }
    if (e.pointerId !== hand.id) {
      // El dedo que gira toma el relevo de uno apoyado e inmóvil.
      const otro = dedos.get(hand.id)
      if (paso(dedo, dedo.relevo) < 12 || paso(otro, otro.relevo) > 6) return
      hand = { id: e.pointerId, drag: true }
      marcarRelevo()
    }
    hand.drag = true
    const k = (e.pointerType === 'touch' ? 2.8 : 2.25) / canvas.clientHeight
    look((e.clientX - x) * k, (e.clientY - y) * k)
  })
  const ray = new T.Raycaster()
  const ground = new T.Plane(new T.Vector3(0, 1, 0), 0)
  function goTo(a, b, arriba=false) {
    stopWalking()
    vx = vz = 0
    path =
      nivel || arriba
        ? rutaPasarela(x, z, nivel, a, b, arriba, blocked, findPath)
        : findPath(x, z, a, b, blocked, heightAt)
    if (!path.length && hypot(x - a, z - b) > 0.7) {
      notice = 'Elige un punto de la calle más cercano'
      until = clock + 2
    }
  }
  // Primer hueco libre alrededor de un punto, para no aparecer dentro de un
  // coche, un árbol o una pared.
  function hueco(a, b, radio = 16) {
    const libre = (u, v) =>
      !blocked(u, v) &&
      [0, 1, 2, 3].every((i) => !blocked(u + 0.6 * cos((i * PI) / 2), v + 0.6 * sin((i * PI) / 2)))
    for (let r = 0; r <= radio; r += 0.5)
      for (let i = 0, n = r ? 16 : 1; i < n; i++) {
        const u = a + r * cos((i * PI) / 8),
          v = b + r * sin((i * PI) / 8)
        if (libre(u, v)) return { x: u, z: v }
      }
    return null
  }
  // Viaje directo a un punto de la ciudad. Sin rumbo propio, mira a lo largo
  // de la calle hacia el lado al que ya miraba.
  function viajar(punto) {
    return city.ensureCentroGrid().then(() => {
      if (disposed) return false
      const p = punto.nivel ? punto : hueco(punto.x, punto.z)
      if (!p) {
        notice = 'Ese punto está ocupado. Prueba al lado.'
        until = clock + 3
        return false
      }
      reset()
      stopWalking()
      nivel = punto.nivel || 0
      vuelo = 0
      x = p.x
      z = p.z
      if (punto.yaw != null)
        yaw = punto.pitch == null && cos(punto.yaw - yaw) < 0 ? punto.yaw + PI : punto.yaw
      pitch = punto.pitch ?? 0.026
      heading = yaw
      nextHud = nextName = 0
      urgent = true
      city.preloadAt?.(x, z)
      landmarks.preloadAt?.(x, z)
      return true
    })
  }
  function ayudar(cambios) {
    const suelto = ayudas.paredes || ayudas.volar
    Object.assign(ayudas, cambios)
    if (ayudas.volar && targetDistance) zoomTo(0)
    // Al volver a chocar, salir de donde se haya quedado.
    if (suelto && !ayudas.paredes && !ayudas.volar && blocked(x, z)) {
      const p = hueco(x, z, 30) || sample(nearest(x, z).meter)
      x = p.x
      z = p.z
    }
  }
  function visit(toAltar = false) {
    if (visiting) return stopWalking()
    const leave = church.inside(x, z)
    if (!leave && hypot(x - church.entrance.x, z - church.entrance.z) > 88) teleport(13)
    reset()
    stopWalking()
    zoomTo(0)
    const door = church.entrance,
      axis = church.exit
    const atrium = { x: door.x + 10 * sin(axis.yaw), z: door.z + 10 * cos(axis.yaw) }
    const points = toAltar
      ? [church.altar]
      : leave
        ? [axis, door, atrium]
        : [door, axis, church.nave]
    let last = { x, z }
    for (const point of points) {
      if (hypot(point.x - last.x, point.z - last.z) < 0.05) continue
      const steps = findPath(last.x, last.z, point.x, point.z, blocked, heightAt)
      if (!steps.length || hypot(steps.at(-1).x - point.x, steps.at(-1).z - point.z) > 0.2) {
        stopWalking()
        notice = 'Acércate a la puerta del lado derecho'
        until = clock + 3
        return
      }
      path.push(...steps)
      last = point
    }
    visiting = toAltar ? 'altar' : leave ? 'out' : 'in'
    nextHud = 0
  }
  function matchView(view, hash) {
    if (!view) {
      if (aligned && isViewHash(location.hash)) history.replaceState(null, '', hashCalle())
      aligned = false
      nextHud = 0
      return
    }
    const vd = getViewData()
    if (!vd) {
      loadViewData().then((loaded) => {
        if (!disposed && loaded) matchView(view, hash)
      })
      return true
    }
    const pose = vd.registerView(view, view.nivel ? (a,b)=>!sobrePasarela(a,b) : blocked)
    if (!pose) {
      notice = 'Punto ocupado. Prueba otra vista de la calle.'
      until = clock + 3
      return false
    }
    reset()
    stopWalking()
    if (targetDistance) zoomTo(0)
    ;({ x, z, yaw, pitch } = pose)
    nivel=view.nivel || 0
    aligned = view
    history.replaceState(null, '', hash || vd.viewHash(view))
    heading = yaw
    nextName = 0
    urgent = true
    city.preloadAt?.(x, z)
    landmarks.preloadAt?.(x, z)
    return true
  }
  function accompany(dancer) {
    reset()
    stopWalking()
    if (dancer.dist > 230) return
    alongside = dancer
    nextTarget = 0
  }
  function trackDancer() {
    if (!alongside || clock < nextTarget) return
    nextTarget = clock + 0.55
    const p = alongside
    const m = p.meter - 2.2
    if (hypot(p.x - x, p.z - z) > 230 || m < -32 || m > meters - 10) return stopWalking()
    const target = sample(m)
    const gap = hypot(x - target.x, z - target.z)
    if (gap > 0.3) path = findPath(x, z, target.x, target.z, blocked, heightAt)
    if (gap > 1 && !path.length) {
      stopWalking()
      notice = 'Acércate a la comparsa para acompañarla'
      until = clock + 2
    }
  }
  on(canvas, 'pointerup', (e) => {
    if (!hand || paused || hand.drag || hand.id !== e.pointerId || !targetDistance) return
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        1 - ((e.clientY - rect.top) * 2) / rect.height,
      ),
      camera,
    )
    const level = altitude(camera.position.x, camera.position.z)
    // Proyectar primero sobre el tablero. Si el rayo queda fuera de él,
    // el destino sigue siendo la calle, incluso al salir desde arriba.
    if(ray.ray.direction.y<0 && hypot(x+495,z-130)<264){
      ground.constant = -alturaBelzu - altitude(-495,130) + level
      const puente=ray.ray.intersectPlane(ground,new T.Vector3())
      if(puente && sobrePasarela(puente.x,puente.z)&&hypot(x-puente.x,z-puente.z)<240)
        return goTo(puente.x,puente.z,true)
    }
    ground.constant = -surface(x, z) - altitude(x, z) + level
    let at = ray.ray.intersectPlane(ground, new T.Vector3())
    // El rayo también puede cortar las gradas, la ladera del Socavón/Tobogán y el paseo de Conchupata.
    const slopedClick =
      (at && (at.x < -900 || enLadera(at.x, at.z))) || x < -900 || enLadera(x, z)
    if (slopedClick) {
      const maxT = at ? Math.min(360, at.distanceTo(camera.position) + 220) : 260
      const probe = new T.Vector3()
      let lo = 0,
        hi = -1
      for (let t = 4; t <= maxT; t += 5) {
        ray.ray.at(t, probe)
        if (probe.y <= surface(probe.x, probe.z) + altitude(probe.x, probe.z) - level) {
          hi = t
          break
        }
        lo = t
      }
      if (hi > 0) {
        at = at || new T.Vector3()
        for (let i = 0; i < 16; i++) {
          const mid = (lo + hi) * 0.5
          ray.ray.at(mid, at)
          if (at.y > surface(at.x, at.z) + altitude(at.x, at.z) - level) lo = mid
          else hi = mid
        }
        ray.ray.at((lo + hi) * 0.5, at)
      }
    }
    if (at && hypot(x - at.x, z - at.z) < 240) goTo(at.x, at.z)
    else {
      notice = 'Acércate para elegir un destino'
      until = clock + 2
    }
  })
  // En la ventana, después del toque: también cuando la etiqueta que se tocaba
  // ya no está.
  on(window, 'pointerup', soltar)
  on(window, 'pointercancel', soltar)
  on(canvas, 'lostpointercapture', soltar)
  on(
    canvas,
    'wheel',
    (e) => {
      e.preventDefault()
      if (!paused) zoom(clamp(e.deltaY * (e.deltaMode ? 0.055 : 0.0023), -0.37, 0.37), true)
    },
    { passive: false },
  )
  on(window, 'blur', reset)
  on(window, 'keydown', (e) => {
    if (paused || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('select,dialog,input,[role=dialog]'))
      return
    if (
      !/^(Key[WASDQERVC]|Space|Arrow(Left|Right|Up|Down)|Shift(Left|Right)|Escape|Equal|Minus)$/.test(
        e.code,
      )
    )
      return
    e.preventDefault()
    if (e.code === 'KeyR') {
      if (festival.visible) teleport(nearest(x, z).index)
      else viajar({ x, z, yaw, pitch, nivel })
      return
    }
    if (e.code === 'KeyC' || e.code === 'Space') {
      if (e.code === 'Space' && e.target.closest('button,a')) return
      if (ayudas.volar) keys.add(e.code)
      return
    }
    if (e.code === 'Escape') return stopWalking()
    if (e.code === 'KeyV') return !e.repeat && toggleView()
    if (e.code === 'Equal' || e.code === 'Minus') return zoom(e.code === 'Equal' ? -0.34 : 0.34, true)
    keys.add(e.code)
    if (!e.code.startsWith('Shift')) stopWalking()
  })
  on(window, 'keyup', (e) => keys.delete(e.code))
  function blocked(a, b) {
    if (!festival.visible && traffic?.blocked(a, b)) return true
    if (
      landmarks.cloister.blocked(a, b) ||
      landmarks.tobogan.blocked(a, b) ||
      landmarks.hill.blocked(a, b) ||
      church.blocked(a, b) ||
      landmarks.plaza.blocked(a, b) ||
      city.blocked(a, b) ||
      (festival.visible && stands?.blocked(a, b))
    )
      return true
    if (
      (festival.visible &&
        landmarks.festivalObstacles.some(
          (o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2,
        )) ||
      landmarks.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2) ||
      (festival.visible &&
        fiesta?.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2))
    )
      return true
    return !zonaPaseo(a, b, nearest(a, b).dist)
  }
  function avanzar(a,b) {
    if (ayudas.paredes || ayudas.volar) {
      x = clamp(a, -2100, 1200)
      z = clamp(b, -800, 2300)
      nivel = 0
      return true
    }
    const alto=nivelPasarela(a,b,nivel)
    if(alto==null || (!alto&&blocked(a,b)))return false
    if (!alto && !nivel && abs(heightAt(a, b) - heightAt(x, z)) > 0.95) return false
    x=a
    z=b
    nivel=alto
    return true
  }
  const is = (a, b) => Number(keys.has(a) || keys.has(b))
  function update(dt) {
    const fast = run || correr || is('ShiftLeft', 'ShiftRight')
    if (turn != null) {
      const a = Math.atan2(sin(turn - yaw), cos(turn - yaw))
      yaw += a * Math.min(1, dt * 4.6)
      const targetPitch = hypot(x - church.altar.x, z - church.altar.z) < 1 ? 0.24 : 0.14
      pitch += (targetPitch - pitch) * Math.min(1, dt * 4.6)
      if (Math.abs(a) < 0.014 && Math.abs(pitch - targetPitch) < 0.009) turn = null
    }
    trackDancer()
    if (path.length) {
      const { x: a, z: b } = path[0]
      const dx = a - x,
        dz = b - z
      const remaining = hypot(dx, dz)
      const approaching =
        visiting === 'in' &&
        !church.inside(x, z) &&
        hypot(x - church.entrance.x, z - church.entrance.z) > 5
      if (visiting) {
        const a = Math.atan2(dx, dz) - yaw
        yaw += Math.atan2(sin(a), cos(a)) * Math.min(1, dt * 7)
        pitch += ((approaching ? 0.087 : 0.048) - pitch) * Math.min(1, dt * 5)
      }
      const walkingSpeed = visiting
        ? approaching
          ? 6.4
          : 2.62
        : alongside && path.length === 1
          ? clamp(remaining * 1.8, 0.5, 3.65)
          : 3.65
      const step = Math.min(remaining, (fast ? 7.8 : walkingSpeed) * (visiting || alongside ? 1 : ayudas.velocidad) * dt)
      const amount = step / (remaining || 1)
      x += dx * amount
      z += dz * amount
      nivel+=((path[0].altura||0)-nivel)*amount
      if (step >= remaining) {
        nivel=path[0].altura||0
        path.shift()
        if (!path.length && visiting) {
          if (visiting !== 'out') turn = church.nave.yaw
          visiting = ''
        }
      }
      pace += dt * (fast ? 12 : 8)
      if (!targetDistance && !visiting && turn == null)
        yaw += Math.atan2(sin(heading - yaw), cos(heading - yaw)) * Math.min(1, dt * 7)
      return
    }
    if (auto) {
      const h = nearest(x, z)
      const m = clamp(h.meter + dt * (fast ? 13 : 4.2), 0, meters)
      const p = sample(m),
        a = sample(m + 3)
      const view =
        (m > meters - 14 ? -1.33 : Math.atan2(a.x - x, a.z - z)) + (targetDistance ? 0.38 : 0)
      yaw += Math.atan2(sin(view - yaw), cos(view - yaw)) * Math.min(dt * 4.8, 1)
      pitch += ((m > meters - 18 ? 0.22 : 0.01) - pitch) * dt * 3
      x = p.x
      z = p.z
      pace += dt * 7
      if (m >= meters - 0.02) auto = false
      return
    }
    const right = is('KeyD') - is('KeyA') + stick.x
    const forward = is('KeyW', 'ArrowUp') - is('KeyS', 'ArrowDown') + stick.z
    yaw += (is('ArrowLeft', 'KeyQ') - is('ArrowRight', 'KeyE')) * dt * 1.85
    const speed =
      ((fast ? 7.8 : targetDistance ? 3.25 : 2.52) * ayudas.velocidad) /
      Math.max(1, hypot(right, forward))
    if (ayudas.volar) {
      // Se avanza hacia donde se mira; Espacio y C suben y bajan en vertical.
      const sube = is('Space', 'Space') - is('KeyC', 'KeyC') + forward * sin(pitch)
      vuelo = clamp(vuelo + sube * speed * dt, 0, 400)
    } else if (vuelo) vuelo = vuelo < 0.05 ? 0 : vuelo * Math.exp(-7 * dt)
    let targetVx = (forward * sin(yaw) - right * cos(yaw)) * speed
    let targetVz = (forward * cos(yaw) + right * sin(yaw)) * speed
    // Deslizamiento suave cuesta abajo en la pista de hormigón de El Tobogán
    // (si el usuario no camina cuesta arriba, mantiene control lateral completo).
    const onChute = !nivel && landmarks.tobogan.isChute(x, z)
    if (onChute) {
      const inputDown = targetVx * TOBOGAN_DOWN_X + targetVz * TOBOGAN_DOWN_Z
      if (inputDown >= -0.45 && z < 944.4) {
        const taper = clamp((944.4 - z) / 5.5, 0.2, 1)
        const glideSpeed = (fast ? 9.2 : 6.4) * taper
        const lateral = targetVx * TOBOGAN_DOWN_Z - targetVz * TOBOGAN_DOWN_X
        const down = Math.max(inputDown, glideSpeed)
        targetVx = down * TOBOGAN_DOWN_X + lateral * TOBOGAN_DOWN_Z
        targetVz = down * TOBOGAN_DOWN_Z - lateral * TOBOGAN_DOWN_X
      }
    }
    const alpha = 1 - Math.exp(-(onChute ? 6.5 : 15) * dt)
    vx += (targetVx - vx) * alpha
    vz += (targetVz - vz) * alpha
    if (hypot(vx, vz) < 0.01) return
    // Aun corriendo y con pocos fotogramas, probar cada peldaño y muro estrecho del Socavón.
    const fineStep = enBelzu(x, z) ? 0.093 : x < -1330 && z > 880 && z < 1055 ? 0.14 : 0
    // Con la velocidad de depuración un fotograma salta varios metros: partirlo
    // evita cruzar muros sin querer.
    const paso = fineStep || (ayudas.velocidad > 1 && !ayudas.paredes && !ayudas.volar ? 0.3 : 0)
    const n = paso ? Math.max(1, Math.ceil((hypot(vx, vz) * dt) / paso)) : 1
    const dx=vx*dt/n, dz=vz*dt/n
    for(let i=0;i<n;i++) {
      if(avanzar(x+dx,z+dz))continue
      avanzar(x+dx,z)
      avanzar(x,z+dz)
    }
    pace += dt * (fast ? 12 : 8)
  }
  let clearance = 0,
    lensHeight = 1.64,
    lensFov = 66
  function positionView(dt, speed) {
    distance += (targetDistance - distance) * (motion ? 1 : 1 - Math.exp(-8 * dt))
    if (Math.abs(distance - targetDistance) < 0.025) distance = targetDistance
    const aerial = clamp(distance / 8, 0, 1)
    // Gradually incline towards the vertical as the map zooms out.
    const angle = clamp(0.39 + distance * 0.012 + tilt, 0.22, 1.525)
    const base =
      pitch * (1 - aerial) - (church.inside(x, z) ? Math.max(angle, 1.17) : angle) * aerial
    let avoid = 0
    if (aerial) {
      for (let d = 0.65; d < Math.min(distance * cos(base), 20); d += 1.15) {
        if (city.blocked(x - sin(yaw) * d, z - cos(yaw) * d)) {
          avoid = Math.max(0, Math.atan2(21, d) + base)
          break
        }
      }
    }
    clearance += (avoid - clearance) * (1 - Math.exp(-(avoid > clearance ? 16 : 4) * dt))
    const angleY = clamp(base - clearance * aerial, -1.53, 1.36)
    // The panoramas were taken above eye level. Ease down to walking height
    // when the visitor leaves a matched view, without a sudden vertical jump.
    const settle = motion || aligned ? 1 : 1 - Math.exp(-6.5 * dt)
    lensHeight += ((aligned ? aligned.eye || 2.36 : 1.64) - lensHeight) * settle
    lensFov += ((aligned?.fov || 66) - lensFov) * settle
    const pivot =
      (nivel || surface(x, z)) +
      vuelo +
      lensHeight -
      0.87 * aerial +
      (motion ? 0 : 0.026 * sin(pace) * Math.min(1, speed) * (1 - aerial))
    camera.position.set(
      x - sin(yaw) * distance * cos(angleY),
      pivot - distance * sin(angleY),
      z - cos(yaw) * distance * cos(angleY),
    )
    camera.position.y += altitude(x, z) - altitude(camera.position.x, camera.position.z)
    if (aerial > 0.1) {
      const camGround = surface(camera.position.x, camera.position.z) + 1.4
      if (camera.position.y < camGround) camera.position.y = camGround
    }
    camera.rotation.set(angleY + 0.062 * aerial, yaw + PI, 0, 'YXZ')
    camera.near = 0.065 + distance * 0.018
    camera.fov = (camera.aspect < 0.9 ? 82 : lensFov) - (camera.aspect < 0.9 ? 22 : 15) * aerial
    camera.updateProjectionMatrix()
    scene.fog.near = 71 + distance * 0.65 + vuelo
    scene.fog.far = 248 + distance * 0.38 + vuelo * 3
  }
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const elapsed = (now - t0) / 1000
    t0 = now
    if ((paused && !dibujar) || document.hidden || esperaVista) return
    if (elapsed > 0 && elapsed < 1) fps += (1 / elapsed - fps) * 0.05
    const dt = Math.min(0.075, elapsed)
    if (++frames > 40 && elapsed < 0.2) {
      frameTime = frameTime * 0.96 + elapsed * 0.04
      if (frames % 100 === 0 && frameTime > 0.032 && ratio > 0.79) {
        ratio = Math.max(0.76, ratio - 0.16)
        resize()
      }
    }
    clock += dt
    const oldX = x,
      oldZ = z
    if (!paused) update(dt)
    const speed = hypot(x - oldX, z - oldZ) / (dt || 1)
    if (speed > 0.03) {
      const dir = Math.atan2(x - oldX, z - oldZ)
      heading += Math.atan2(sin(dir - heading), cos(dir - heading)) * Math.min(dt * 14, 1)
    } else if (!targetDistance) heading = yaw
    const h = nearest(x, z)
    const atTemple =
      h.index === 13 &&
      (church.inside(x, z) || hypot(x - church.entrance.x, z - church.entrance.z) < 41)
    positionView(dt, speed)
    sky.update(clock, x, z)
    city.update(x, z, {
      aligned: !!aligned,
      firstFrame,
      budgetMs: 6,
      urgent,
      forwardX: sin(yaw),
      forwardZ: cos(yaw),
      onChunkReady: poke,
    })
    if (!firstFrame && !streetSurface && !streetSurfaceStarted) {
      streetSurfaceStarted = true
      city.ensureCentroGrid().then((cg) => {
        if (disposed || streetSurface) return
        streetSurface = createStreetSurface(scene, cg?.marcasCentro)
      })
    }
    if (!festival.visible) ensureTraffic()
    traffic?.update(clock, x, z, !festival.visible, camera, landmarks)
    if (festival.visible) {
      ensureFestival()
      fiesta.update(x, z)
      stands.update(clock, x, z, h.meter, church.inside(x, z))
      troupe.update(clock, x, z, h.meter, camera)
      visitors.update(clock, x, z, camera)
    } else camera.updateMatrixWorld()
    landmarks.update(clock, x, z, distance > 4, aligned, { firstFrame, urgent })
    if (city.hasPending?.() || landmarks.hasPending?.()) {
      // Progressive chunks/landmarks continue streaming on subsequent RAF frames.
    }
    const salto = urgent
    firstFrame = false
    urgent = false
    const scale = distance < 1.7 ? 0 : clamp(distance * 0.056, 1, 4)
    const sliding =
      !nivel &&
      landmarks.tobogan.isChute(x, z) &&
      ((x - oldX) * TOBOGAN_DOWN_X + (z - oldZ) * TOBOGAN_DOWN_Z) / (dt || 1) > 1.8
    walker.update(clock, x, z, heading, Math.min(8, speed), scale, (nivel || surface(x, z)) + vuelo, sliding)
    const inside = church.inside(x, z)
    guide.update(
      clock,
      x,
      z,
      inside ? 0 : distance,
      path,
      yaw,
      festival.visible && !inside,
      surface,
      nivel,
    )
    if (optics.render(scene, camera, salto)) dibujado = true
    if (!dibujado) return
    if (now >= nextHud) {
      nextHud = now + 100
      if (now >= nextName) {
        nextName = now + 400
        lastName = streetName(x, z)
      }
      if (marcador && hypot(marcador.x - x, marcador.z - z) < 9) {
        marcador = null
        notice = 'Llegaste al marcador'
        until = clock + 2.5
      }
      remember.current = {
        index: h.index,
        meter: h.meter,
        dist: h.dist,
        houses: !festival.visible,
        aligned,
        distance: targetDistance,
        x,
        z,
        yaw,
        pitch,
        heading,
        nivel,
      }
      const left = path.reduce(
        (d, p, i) => d + hypot(p.x - (i ? path[i - 1].x : x), p.z - (i ? path[i - 1].z : z)),
        0,
      )
      report({
        ...h,
        x,
        z,
        aligned,
        edge: nearEdge(x, z, h.dist),
        atTemple,
        inside,
        visiting,
        nearAltar: hypot(x - church.altar.x, z - church.altar.z) < 2,
        street: lastName,
        auto,
        carnaval: festival.visible,
        marcador: marcador && {
          dist: Math.round(hypot(marcador.x - x, marcador.z - z)),
          giro: yaw - Math.atan2(marcador.x - x, marcador.z - z),
        },
        altura: altitude(x, z) + (nivel || surface(x, z)) + vuelo,
        fps: Math.round(fps),
        alongside: alongside?.kind,
        left: Math.ceil(left),
        notice: clock < until ? notice : '',
        aerial: targetDistance > 0,
        near: targetDistance <= CERCA,
        far: targetDistance >= 112,
      })
      if (inside) church.plan(mini.getContext('2d'), x, z, yaw)
      else plano?.minimapa(mini, { x, z, yaw, marcador, carnaval: festival.visible })
    }
  }
  if (hasInitialView) {
    festival.visible = false
    ensureTraffic()
    Promise.all([loadViewData(), city.ensureCentroGrid()]).then(([loaded]) => {
      if (disposed || !loaded) return
      const v = loaded.linkedView(initialHash)
      if (v) matchView(v, initialHash)
    }).finally(() => {
      esperaVista = false
    })
  } else if (['#mercado', '#velasco'].includes(location.hash)) {
    const cross = location.hash === '#velasco'
    festival.visible = false
    ensureTraffic()
    ;({ x, z, yaw } = sample(cross ? 1602.6 : 1534))
    heading = yaw
    pitch = cross ? 0.139 : 0.046
    notice = cross ? 'Bolívar y Velasco Galvarro' : 'Mercado Campero'
    until = clock + 3
    urgent = true
    city.preloadAt?.(x, z)
    landmarks.preloadAt?.(x, z)
  } else if (!festival.visible) {
    ensureTraffic()
  }
  frame(performance.now())
  return {
    teleport,
    viajar,
    ayudar,
    /** Sitio y mirada actuales, para poder volver con `viajar`. */
    pose: () => ({ x, z, yaw, pitch, nivel }),
    marcar(p) {
      marcador = p
      nextHud = 0
    },
    marcador: () => marcador,
    correr(value) {
      correr = value
    },
    visit,
    matchView,
    zoom,
    toggleView,
    goTo,
    accompany,
    stopWalking,
    showFestival(value) {
      stopWalking()
      festival.visible = value
      if (value) ensureFestival()
      else {
        ensureTraffic()
        if (isPhone()) releaseFestival()
      }
      if (value && (isViewHash(location.hash) || ['#mercado', '#velasco'].includes(location.hash)))
        history.replaceState(null, '', '#3d')
      else if (['#3d', '#carnaval', '#ciudad', '#mapa-3d'].includes(location.hash))
        history.replaceState(null, '', targetDistance ? hashAereo() : hashCalle())
      if (!nivel && blocked(x, z)) {
        const p = sample(nearest(x, z).meter)
        x = p.x
        z = p.z
      }
    },
    simulateCarnival() {
      festival.visible = true
      ensureFestival()
      teleport(0)
      auto = true
      const hash = targetDistance ? hashAereo() : hashCalle()
      if (location.hash !== hash) history.replaceState(null, '', hash)
      nextHud = 0
    },
    north() {
      yaw = PI
      tilt = 0.34
      auto = false
    },
    setStick(a, b, boost) {
      stick.x = a
      stick.z = b
      run = boost
      stopWalking()
    },
    /** `seguir` deja la escena en marcha detrás de un panel. */
    pause(value, seguir = false) {
      paused = value
      dibujar = seguir
      if (value) reset()
    },
    light: sky.setLight,
    follow() {
      const start = !auto
      stopWalking()
      const h = nearest(x, z)
      if (start && h.meter > meters - 1) teleport(0)
      else if (start && h.dist > 1) {
        const p = sample(h.meter)
        x = p.x
        z = p.z
      }
      reset()
      nivel=0
      auto = start
      nextHud = 0
    },
    dispose() {
      disposed = true
      abort.abort()
      obs.disconnect()
      cancelAnimationFrame(raf)
      for (const part of [
        sky,
        optics,
        city,
        streetSurface,
        traffic,
        stands,
        troupe,
        landmarks,
        fiesta,
        walker,
        guide,
        visitors,
      ])
        part?.dispose()
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
    },
  }
}
