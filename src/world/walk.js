import { enBelzu, nivelPasarela, alturaBelzu, sobrePasarela, rutaPasarela } from './pisoPasarela'
import { pisoUnion } from './pisoUnion'
import { zonaPaseo } from './ejesCentro'
import { civicaFloor } from './civica'
import { registerView, linkedView, viewHash } from './references'
import { altitude } from './grade'
import * as T from 'three'
import { createParade } from './parade'
import { createStands } from './stands'
import { createLandmarks } from './landmarks'
import { hillFloor } from './hill'
import { createTraffic } from './traffic'
import { createCity } from './city'
import { createSky } from './sky'
import { createOptics } from './optics'
import { createFiesta } from './fiesta'
import { createWalker } from './walker'
import { findPath } from './navigation'
import { createGuide } from './guide'
import { createVisitors } from './visitors'
import { nearest, project, nodes, sample, meters, clamp, clear, streetName, vertices } from './path'
import city from './trazaCentro'

const { sin, cos, hypot, PI } = Math
const margin = [
  [3, 0],
  [-3, 0],
  [0, 3],
  [0, -3],
]
function nearEdge(x, z, dist) {
  return dist > 237 && margin.some(([a, b]) => !zonaPaseo(x + a, z + b, nearest(x + a, z + b).dist))
}

const routes = city.roads.map(([name, type, pts]) => {
  const xs = pts.map(([x]) => x),
    zs = pts.map(([, z]) => z)
  return {
    name,
    pts,
    w: type === 6 ? 13 : 9,
    minX: Math.min(...xs) - 175,
    maxX: Math.max(...xs) + 175,
    minZ: Math.min(...zs) - 134,
    maxZ: Math.max(...zs) + 134,
  }
})
function radar(canvas, x, z, yaw, street) {
  const c = canvas.getContext('2d')
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.fillStyle = '#26313b'
  c.fillRect(0, 0, 480, 360)
  c.save()
  c.translate(240, 180)
  c.scale(1.45, 1.45)
  c.translate(-x, -z)
  c.lineCap = c.lineJoin = 'round'
  for (const road of routes) {
    // Las calles largas siguen visibles lejos del primer vértice de la vía.
    if (x < road.minX || x > road.maxX || z < road.minZ || z > road.maxZ) continue
    c.beginPath()
    for (const pt of road.pts) c.lineTo(...pt)
    c.strokeStyle = street && street === road.name ? '#6098af' : '#4d5a63'
    c.lineWidth = road.w
    c.stroke()
  }
  for (const ring of city.parks) {
    c.beginPath()
    for (const p of ring) c.lineTo(...p)
    c.fillStyle = '#3f6556'
    c.fill()
  }
  c.beginPath()
  for (const p of vertices) c.lineTo(p.x, p.z)
  c.lineWidth = 5
  c.strokeStyle = '#ffca4c'
  c.stroke()
  for (const n of nodes) {
    c.fillStyle = '#ffcb54'
    c.strokeStyle = '#30251f'
    c.lineWidth = 3
    c.beginPath()
    c.arc(n.x, n.z, 6, 0, PI * 2)
    c.fill()
    c.stroke()
  }
  c.restore()
  c.translate(240, 180)
  c.rotate(-yaw)
  c.fillStyle = '#84d9ff66'
  c.beginPath()
  c.moveTo(0, 0)
  c.arc(0, 0, 75, PI * 0.28, PI * 0.72)
  c.fill()
  c.fillStyle = '#fff'
  c.lineWidth = 5
  c.strokeStyle = '#242528'
  c.beginPath()
  c.moveTo(0, 26)
  c.lineTo(16, -16)
  c.lineTo(0, -10)
  c.lineTo(-16, -16)
  c.closePath()
  c.stroke()
  c.fill()
}

export function startWalk(canvas, mini, overlay, index, report, remember, inspect) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!context)
    throw Error(
      'WebGL 2 no está disponible. Activa la aceleración gráfica del navegador o utiliza Street View.',
    )
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(68, 1, 0.065, 5600)
  const sky = createSky(scene, renderer)
  const optics = createOptics(renderer)
  const city = createCity(scene)
  const traffic = createTraffic(scene, city)
  const festival = new T.Group()
  scene.add(festival)
  const fiesta = createFiesta(festival, city)
  const stands = createStands(festival, sample, meters, clear)
  const troupe = createParade(festival, sample, meters)
  const landmarks = createLandmarks(scene, project, festival)
  const { church } = landmarks
  const surface = (x, z) => hillFloor(x, z) || church.floor(x, z) || pisoUnion(x,z) || civicaFloor(x, z)
  const visitors = createVisitors(festival, project, city, landmarks, fiesta)
  const walker = createWalker(scene)
  const guide = createGuide(scene, camera, overlay, troupe, fiesta, inspect)
  const initialView = linkedView(location.hash)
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
      initialView ||
      ['#mercado', '#velasco', '#3d', '#socavon', '#civica', '#plaza'].includes(location.hash)
        ? 0
        : 30,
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
    pinch = null,
    hand = null,
    run = false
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
    pinch = null
    stick.x = stick.z = 0
    run = false
    vx = vz = 0
  }
  function stopWalking() {
    if (aligned && linkedView(location.hash)) history.replaceState(null, '', '#3d')
    aligned = false
    visiting = ''
    turn = null
    path = []
    alongside = null
    auto = false
    until = 0
    nextHud = 0
  }
  function teleport(i) {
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
      const centre = project([-17.96957, -67.11473])
      x = centre.x + 12
      z = centre.z + 3.7
      yaw = -1.87
      pitch = 0.11
    }
    heading = yaw
    if (targetDistance && i < 13) yaw += canvas.clientWidth < 600 ? 0.19 : 0.46
    tilt = i === 13 ? -0.26 : 0
  }
  teleport(index)
  if (remember.current?.index === index) {
    ;({ x, z, yaw, pitch, heading, nivel=0 } = remember.current)
    if (remember.current.houses) {
      festival.visible = false
      aligned = remember.current.aligned || false
      distance = targetDistance = remember.current.distance || 0
      if (aligned && !initialView) history.replaceState(null, '', viewHash(aligned))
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
    const hash = targetDistance ? '#mapa-3d' : '#3d'
    if (location.hash !== hash) history.replaceState(null, '', hash)
    nextHud = 0
  }
  function toggleView() {
    zoomTo(targetDistance ? 0 : lastDistance)
  }
  function zoom(step) {
    const next = (targetDistance + 7) * Math.exp(step) - 7
    zoomTo(next < 4 && step < 0 ? 0 : Math.max(4, next))
  }
  function look(dx, dy) {
    yaw -= dx
    if (targetDistance) tilt = clamp(tilt - dy, -0.55, 0.64)
    else pitch = clamp(pitch - dy, -1.36, 1.36)
    if ((dx || dy) && (auto || visiting || turn != null)) stopWalking()
  }
  function pointDown(e) {
    if (paused || e.button !== 0 || pinch) return
    if (e.target === canvas || hand) {
      canvas.focus({ preventScroll: true })
      canvas.setPointerCapture(e.pointerId)
    }
    if (hand) {
      if (hand.tag) canvas.setPointerCapture(hand.id)
      hand.drag = true
      pinch = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        span: hypot(e.clientX - hand.x, e.clientY - hand.y),
        initial: targetDistance,
      }
    } else
      hand = { id: e.pointerId, x: e.clientX, y: e.clientY, drag: false, tag: e.target !== canvas }
  }
  on(canvas, 'pointerdown', pointDown)
  // Either finger of a pinch may land on a moving label. Keep a single tap
  // available to the label and move both pointers to the map on a pinch.
  on(overlay, 'pointerdown', (e) => {
    if (e.pointerType === 'touch') pointDown(e)
  })
  const clearTag = (e) => {
    if (hand?.tag && e.pointerId === hand.id && !pinch) hand = null
  }
  on(overlay, 'pointerup', clearTag)
  on(overlay, 'pointercancel', clearTag)
  on(canvas, 'pointermove', (e) => {
    if (paused || !hand) return
    if (pinch) {
      const p = pinch.id === e.pointerId ? pinch : hand
      p.x = e.clientX
      p.y = e.clientY
      const span = hypot(hand.x - pinch.x, hand.y - pinch.y)
      const next = ((pinch.initial + 9) * pinch.span) / Math.max(1, span) - 9
      zoomTo(next < 3 ? 0 : Math.max(4, next))
      return
    }
    if (hand.id !== e.pointerId) return
    if (!hand.drag && hypot(e.clientX - hand.x, e.clientY - hand.y) < 5) return
    hand.drag = true
    const k = (e.pointerType === 'touch' ? 2.8 : 2.25) / canvas.clientHeight
    look((e.clientX - hand.x) * k, (e.clientY - hand.y) * k)
    hand.x = e.clientX
    hand.y = e.clientY
  })
  const ray = new T.Raycaster()
  const ground = new T.Plane(new T.Vector3(0, 1, 0), 0)
  function goTo(a, b, arriba=false) {
    stopWalking()
    vx = vz = 0
    path = nivel || arriba ? rutaPasarela(x,z,nivel,a,b,arriba,blocked,findPath) : findPath(x, z, a, b, blocked)
    if (!path.length && hypot(x - a, z - b) > 0.7) {
      notice = 'Elige un punto de la calle más cercano'
      until = clock + 2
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
      const steps = findPath(last.x, last.z, point.x, point.z, blocked)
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
      if (aligned && linkedView(location.hash)) history.replaceState(null, '', '#3d')
      aligned = false
      nextHud = 0
      return
    }
    const pose = registerView(view, view.nivel ? (a,b)=>!sobrePasarela(a,b) : blocked)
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
    history.replaceState(null, '', hash || viewHash(view))
    heading = yaw
    nextName = 0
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
    if (gap > 0.3) path = findPath(x, z, target.x, target.z, blocked)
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
    const at = ray.ray.intersectPlane(ground, new T.Vector3())
    if (at && (at.x < -900 || x < -900)) {
      let a = 0,
        b = at.distanceTo(camera.position) + 260
      for (let i = 0; i < 18; i++) {
        const mid = (a + b) * 0.5
        ray.ray.at(mid, at)
        if (at.y > surface(at.x, at.z) + altitude(at.x, at.z) - level) a = mid
        else b = mid
      }
    }
    if (at && hypot(x - at.x, z - at.z) < 240) goTo(at.x, at.z)
    else {
      notice = 'Acércate para elegir un destino'
      until = clock + 2
    }
  })
  on(canvas, 'lostpointercapture', (e) => {
    if (hand?.id === e.pointerId) hand = null
    pinch = null
  })
  on(
    canvas,
    'wheel',
    (e) => {
      e.preventDefault()
      if (!paused) zoom(clamp(e.deltaY * (e.deltaMode ? 0.055 : 0.0023), -0.37, 0.37))
    },
    { passive: false },
  )
  on(window, 'blur', reset)
  on(window, 'keydown', (e) => {
    if (paused || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('select,dialog,input'))
      return
    if (
      !/^(Key[WASDQERV]|Arrow(Left|Right|Up|Down)|Shift(Left|Right)|Escape|Equal|Minus)$/.test(
        e.code,
      )
    )
      return
    e.preventDefault()
    if (e.code === 'KeyR') return teleport(nearest(x, z).index)
    if (e.code === 'Escape') return stopWalking()
    if (e.code === 'KeyV') return !e.repeat && toggleView()
    if (e.code === 'Equal' || e.code === 'Minus') return zoom(e.code === 'Equal' ? -0.34 : 0.34)
    keys.add(e.code)
    if (!e.code.startsWith('Shift')) stopWalking()
  })
  on(window, 'keyup', (e) => keys.delete(e.code))
  function blocked(a, b) {
    if (!festival.visible && traffic.blocked(a, b)) return true
    if (
      landmarks.cloister.blocked(a, b) ||
      landmarks.hill.blocked(a, b) ||
      church.blocked(a, b) ||
      landmarks.plaza.blocked(a, b) ||
      city.blocked(a, b) ||
      (festival.visible && stands.blocked(a, b))
    )
      return true
    if (
      (festival.visible &&
        landmarks.festivalObstacles.some(
          (o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2,
        )) ||
      landmarks.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2) ||
      (festival.visible &&
        fiesta.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2))
    )
      return true
    return !zonaPaseo(a, b, nearest(a, b).dist)
  }
  function avanzar(a,b) {
    const alto=nivelPasarela(a,b,nivel)
    if(alto==null || (!alto&&blocked(a,b)))return false
    x=a
    z=b
    nivel=alto
    return true
  }
  const is = (a, b) => Number(keys.has(a) || keys.has(b))
  function update(dt) {
    const fast = run || is('ShiftLeft', 'ShiftRight')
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
      const step = Math.min(remaining, (fast ? 7.8 : walkingSpeed) * dt)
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
    const speed = (fast ? 7.8 : targetDistance ? 3.25 : 2.52) / Math.max(1, hypot(right, forward))
    const alpha = 1 - Math.exp(-15 * dt)
    vx += ((forward * sin(yaw) - right * cos(yaw)) * speed - vx) * alpha
    vz += ((forward * cos(yaw) + right * sin(yaw)) * speed - vz) * alpha
    if (hypot(vx, vz) < 0.01) return
    // Aun corriendo y con pocos fotogramas, probar cada peldaño.
    const n = enBelzu(x,z) ? Math.max(1, Math.ceil(hypot(vx,vz)*dt/.093)) : 1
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
      lensHeight -
      0.87 * aerial +
      (motion ? 0 : 0.026 * sin(pace) * Math.min(1, speed) * (1 - aerial))
    camera.position.set(
      x - sin(yaw) * distance * cos(angleY),
      pivot - distance * sin(angleY),
      z - cos(yaw) * distance * cos(angleY),
    )
    camera.position.y += altitude(x, z) - altitude(camera.position.x, camera.position.z)
    camera.rotation.set(angleY + 0.062 * aerial, yaw + PI, 0, 'YXZ')
    camera.near = 0.065 + distance * 0.018
    camera.fov = (camera.aspect < 0.9 ? 82 : lensFov) - (camera.aspect < 0.9 ? 22 : 15) * aerial
    camera.updateProjectionMatrix()
    scene.fog.near = 71 + distance * 0.65
    scene.fog.far = 248 + distance * 0.38
  }
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const elapsed = (now - t0) / 1000
    t0 = now
    if (paused || document.hidden) return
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
    update(dt)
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
    city.update(x, z)
    traffic.update(clock, x, z, !festival.visible, camera, landmarks)
    if (festival.visible) {
      fiesta.update(x, z)
      stands.update(clock, x, z, h.meter, church.inside(x, z))
      troupe.update(clock, x, z, h.meter, camera)
      visitors.update(clock, x, z, camera)
    } else camera.updateMatrixWorld()
    landmarks.update(clock, x, z, distance > 4, !!aligned)
    const scale = distance < 1.7 ? 0 : clamp(distance * 0.056, 1, 4)
    walker.update(clock, x, z, heading, Math.min(8, speed), scale, nivel||surface(x, z))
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
    optics.render(scene, camera)
    if (now >= nextHud) {
      nextHud = now + 100
      if (now >= nextName) {
        nextName = now + 400
        lastName = streetName(x, z)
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
        alongside: alongside?.kind,
        left: Math.ceil(left),
        notice: clock < until ? notice : '',
        aerial: targetDistance > 0,
        far: targetDistance >= 112,
      })
      if (inside) church.plan(mini.getContext('2d'), x, z, yaw)
      else radar(mini, x, z, yaw, !festival.visible && (aligned?.id || h.dist > 17) && lastName)
    }
  }
  if (initialView) {
    festival.visible = false
    matchView(initialView, location.hash)
  } else if (['#mercado', '#velasco'].includes(location.hash)) {
    const cross = location.hash === '#velasco'
    festival.visible = false
    ;({ x, z, yaw } = sample(cross ? 1602.6 : 1534))
    heading = yaw
    pitch = cross ? 0.139 : 0.046
    notice = cross ? 'Bolívar y Velasco Galvarro' : 'Mercado Campero'
    until = clock + 3
  }
  frame(performance.now())
  return {
    teleport,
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
      if (value && (linkedView(location.hash) || ['#mercado', '#velasco'].includes(location.hash)))
        history.replaceState(null, '', '#3d')
      if (!nivel && blocked(x, z)) {
        const p = sample(nearest(x, z).meter)
        x = p.x
        z = p.z
      }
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
    pause(value) {
      paused = value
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
      abort.abort()
      obs.disconnect()
      cancelAnimationFrame(raf)
      for (const part of [
        sky,
        optics,
        city,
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
