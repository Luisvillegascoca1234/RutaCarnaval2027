import { isViewHash, getViewData, loadViewData } from './viewLinks'
import React, { lazy, Suspense, useRef, useEffect, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Church,
  DoorOpen,
  Drama,
  Drone,
  ExternalLink,
  Flag,
  Flower2,
  Footprints,
  LocateFixed,
  Minus,
  Music2,
  Navigation2,
  Pause,
  PersonStanding,
  Plus,
  Settings,
  Store,
  Undo2,
  X,
} from 'lucide-react'
import { stops, pad } from '../route'
import { startWalk } from './walk.js'
import { nodes } from './path'
import { llegada, lugarCerca } from './lugares'
import Ajustes, { VELOCIDAD_MAX } from './Ajustes'

const CityMap = lazy(() => import('./CityMap'))

const topics = [
  [
    'Diablada',
    Drama,
    'Fíjate en los cuernos y los ojos de las máscaras. Cuando los diablos cambian de paso, sus capas bordadas se abren al girar.',
  ],
  [
    'Polleras',
    Flower2,
    'Las bailarinas giran al ritmo de la banda. Los bordes de las polleras dibujan círculos de color con cada vuelta.',
  ],
  [
    'Banda de bronces',
    Music2,
    'Las trompetas acompañan el paso de las filas. Activa el altavoz para escuchar la marcha creada para este paseo.',
  ],
  ['Parada', Flag],
  [
    'Puesto',
    Store,
    'A lo largo de las calles laterales hay puestos de comida. Los toldos a rayas señalan un lugar donde salir de la fila y volver al desfile.',
  ],
]

function MapNotes({ overlay }) {
  return (
    <div className="map-notes" ref={overlay} hidden>
      {topics.map(([title, Icon], i) => (
        <button className={'map-tag tag-' + i} key={title} hidden>
          <i />
          <strong>
            <Icon />
            <span>{title}</span>
          </strong>
        </button>
      ))}
      {[0, 1, 2, 3, 4].map((id) => (
        <span key={id} className="road-name" hidden />
      ))}
    </div>
  )
}

function Stick({ engine }) {
  const thumb = useRef()
  const move = (e) => {
    const pad = e.currentTarget
    if (!pad.hasPointerCapture(e.pointerId)) return
    const rect = pad.getBoundingClientRect()
    const x = (e.clientX - rect.x - rect.width / 2) / 36,
      y = (e.clientY - rect.y - rect.height / 2) / 36
    const d = Math.max(1, Math.hypot(x, y))
    thumb.current.style.transform = 'translate(' + (36 * x) / d + 'px,' + (36 * y) / d + 'px)'
    engine.current?.setStick(x / d, -y / d, d > 1.48)
  }
  return (
    <div
      className="stick"
      aria-label="Mando para caminar"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={move}
      onLostPointerCapture={() => {
        thumb.current.style.transform = ''
        engine.current?.setStick(0, 0, false)
      }}
    >
      <span ref={thumb} />
    </div>
  )
}

function Reference({ stop, close, align, viewData }) {
  const { streetGroups, views, closestView, orientStreet, orientView } = viewData
  const points = stop.id ? streetGroups.get(stop.street) : views
  const position = stop.id ? stop.index : closestView(stop.at)
  const direction = stop.direction || ''
  function move(i, angle = direction) {
    align(stop.id ? orientStreet(points[i], angle) : orientView(i, angle))
  }
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine)
    window.addEventListener('offline', sync)
    window.addEventListener('online', sync)
    return () => {
      window.removeEventListener('offline', sync)
      window.removeEventListener('online', sync)
    }
  }, [])
  return (
    <aside className="reference" aria-label="Referencia de Street View">
      <div>
        <span title={stop.name}>{stop.name}</span>
        <button
          className="align"
          onClick={() => move(position)}
          title="Alinear cámara 3D con la panorámica"
          aria-label="Alinear cámara 3D con la panorámica"
        >
          <LocateFixed /> <b>Alinear</b>
        </button>
        <a
          title="Abrir en Google Maps"
          aria-label="Abrir en Google Maps"
          href={stop.url}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink />
        </a>
        <button aria-label="Cerrar referencia" onClick={close}>
          <X />
        </button>
      </div>
      <div className="reference-steps">
        <button
          aria-label="Referencia anterior"
          disabled={position === 0}
          onClick={() => move(position - 1)}
        >
          <ChevronLeft />
        </button>
        <label>
          {stop.id
            ? stop.street + ' · ' + (position + 1) + '/' + points.length
            : Math.round(stop.at) + ' m · ' + (position + 1) + ' de ' + points.length}
          <ChevronDown size={14} />
          <select
            aria-label="Elegir referencia de calle"
            value={position}
            onChange={(e) => move(+e.target.value)}
          >
            {points.map((v, i) => (
              <option value={i} key={v.id || v.pano}>
                {v.id ? i + 1 : Math.round(v.at) + ' m'} · {v.name}
              </option>
            ))}
          </select>
        </label>
        <button
          aria-label="Siguiente referencia"
          disabled={position === points.length - 1}
          onClick={() => move(position + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="look-around" role="group" aria-label="Orientación de la cámara y Street View">
        {[
          ['izquierda', 'Izquierda'],
          ['', 'Original'],
          ['derecha', 'Derecha'],
          ['atras', 'Atrás'],
          ...(stop.stopIndex === 8 ? [['catedral', 'Catedral']] : []),
        ].map(([key, label]) => (
          <button key={key} aria-pressed={direction === key} onClick={() => move(position, key)}>
            {label}
          </button>
        ))}
      </div>
      {online ? (
        <iframe
          title={'Referencia de ' + stop.name}
          src={stop.embedUrl}
          allow="accelerometer; gyroscope"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <p>La panorámica de Google necesita conexión. Puedes seguir caminando en el mapa.</p>
      )}
    </aside>
  )
}

if (typeof location !== 'undefined' && isViewHash(location.hash)) loadViewData()

// Las ayudas se conservan entre visitas: al modelar se recarga muchas veces.
const GUARDADO = 'oruro-debug'
const DEBUG = { activo: false, velocidad: 5, paredes: false, volar: false }
function leerDebug() {
  try {
    return { ...DEBUG, ...JSON.parse(localStorage.getItem(GUARDADO)) }
  } catch {
    return DEBUG
  }
}

function sameHud(a, b, detailed) {
  if (a === b) return true
  if (!a || !b) return false
  if (
    a.index !== b.index ||
    a.street !== b.street ||
    a.aligned !== b.aligned ||
    a.edge !== b.edge ||
    a.atTemple !== b.atTemple ||
    a.inside !== b.inside ||
    a.visiting !== b.visiting ||
    a.nearAltar !== b.nearAltar ||
    a.auto !== b.auto ||
    a.carnaval !== b.carnaval ||
    a.alongside !== b.alongside ||
    a.left !== b.left ||
    a.notice !== b.notice ||
    a.aerial !== b.aerial ||
    a.near !== b.near ||
    a.far !== b.far ||
    a.inPlaza !== b.inPlaza
  )
    return false
  if (!!a.marcador !== !!b.marcador) return false
  if (
    a.marcador &&
    (a.marcador.dist !== b.marcador.dist || Math.abs(a.marcador.giro - b.marcador.giro) > 0.03)
  )
    return false
  const lugA = !a.carnaval && a.x != null ? lugarCerca(a.x, a.z)?.nombre : null
  const lugB = !b.carnaval && b.x != null ? lugarCerca(b.x, b.z)?.nombre : null
  if (lugA !== lugB) return false
  if (detailed) {
    if (
      Math.round(a.x ?? 0) !== Math.round(b.x ?? 0) ||
      Math.round(a.z ?? 0) !== Math.round(b.z ?? 0) ||
      (a.altura ?? 0).toFixed(1) !== (b.altura ?? 0).toFixed(1) ||
      a.fps !== b.fps ||
      Math.round(a.meter ?? 0) !== Math.round(b.meter ?? 0)
    )
      return false
  }
  return true
}

export default function Walk({ index, remember, carnaval, simular, abrirCarnaval, musica, cambiarMusica }) {
  const canvas = useRef(),
    mini = useRef(),
    overlay = useRef(),
    engine = useRef()
  const [here, setHere] = useState(() => ({
    index,
    meter: nodes[index].meter,
    dist: 0,
    auto: false,
    carnaval,
    aligned: getViewData()?.linkedView(location.hash) || null,
    aerial: ['#mapa-3d', '#carnaval'].includes(location.hash),
  }))
  const [panel, setPanel] = useState('')
  const [tarde, setTarde] = useState(false)
  const [completa, setCompleta] = useState(!!document.fullscreenElement)
  const [corre, setCorre] = useState(false)
  const [debug, setDebug] = useState(leerDebug)
  const [vuelta, setVuelta] = useState(null)
  const [viaje, setViaje] = useState(0)
  const [info, inspect] = useState(null)
  const [compare, setCompare] = useState(false)
  const [viewData, setViewData] = useState(() => getViewData())
  const [error, setError] = useState('')
  const enfocar = () => canvas.current?.focus({ preventScroll: true })
  const ensureViewData = () =>
    loadViewData().then((d) => {
      if (d) setViewData(d)
      return d
    })

  useEffect(() => {
    if (compare || isViewHash(location.hash)) ensureViewData()
  }, [compare])
  const mostrar = (dato) => {
    // Un alfiler de la vista aérea lleva directo al lugar, como en el mapa.
    if (dato?.lugar) viajar({ lugar: dato.lugar })
    else inspect(dato)
  }
  const alInspeccionar = useRef()
  alInspeccionar.current = mostrar
  const hudDetalle = useRef(false)
  hudDetalle.current = debug.activo || compare
  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      try {
        engine.current = startWalk(
          canvas.current,
          mini.current,
          overlay.current,
          index,
          (next) => setHere((prev) => (sameHud(prev, next, hudDetalle.current) ? prev : next)),
          remember,
          (dato) => alInspeccionar.current(dato),
          !carnaval,
        )
        if (simular) engine.current.simulateCarnival()
        aplicar(debug)
        enfocar()
      } catch (e) {
        console.error(e)
        setError(e.message)
      }
    })
    return () => {
      cancelAnimationFrame(handle)
      engine.current?.dispose()
    }
  }, [])

  function aplicar(d) {
    engine.current?.ayudar({
      velocidad: d.activo ? d.velocidad : 1,
      paredes: d.activo && d.paredes,
      volar: d.activo && d.volar,
    })
  }
  function cambiarDebug(cambios) {
    const d = { ...debug, ...cambios }
    d.velocidad = Math.max(1, Math.min(VELOCIDAD_MAX, d.velocidad))
    setDebug(d)
    aplicar(d)
    if (!d.activo) setCompare(false)
    try {
      localStorage.setItem(GUARDADO, JSON.stringify(d))
    } catch {
      // Sin almacenamiento, las ayudas duran lo que dure la página.
    }
  }
  function abrir(cual) {
    setPanel(cual)
    setVuelta(null)
    engine.current?.pause(!!cual, cual === 'ajustes')
    if (!cual) enfocar()
  }

  // Un viaje se puede deshacer durante unos segundos.
  function viajar(punto) {
    const antes = engine.current.pose()
    const { lugar } = punto
    abrir('')
    inspect(null)
    if (here.carnaval) engine.current.showFestival(false)
    const listo = lugar?.parada != null
      ? (engine.current.teleport(lugar.parada), Promise.resolve(true))
      : engine.current.viajar(lugar ? llegada(lugar) : punto)
    listo.then((ok) => {
      if (!ok) return
      setViaje((n) => n + 1)
      setVuelta(antes)
    })
  }
  useEffect(() => {
    if (!vuelta) return
    const t = setTimeout(() => setVuelta(null), 6000)
    return () => clearTimeout(t)
  }, [vuelta])

  function jump(view, hash) {
    if (!engine.current || !view) return
    inspect(null)
    if (here.carnaval) engine.current.showFestival(false)
    if (engine.current.matchView(view, hash)) setHere((h) => ({ ...h, aligned: view, aerial: false }))
    enfocar()
  }
  useEffect(() => {
    const open = () => {
      const hash = location.hash
      if (isViewHash(hash)) ensureViewData().then((d) => d && jump(d.linkedView(hash), hash))
    }
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  })
  useEffect(() => {
    const sync = () => setCompleta(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const caminando = here.left > 0 || here.alongside != null || here.auto || here.visiting
  useEffect(() => {
    const tecla = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
      if (e.code === 'KeyM') abrir(panel === 'mapa' ? '' : 'mapa')
      else if (e.code === 'Escape' && panel) abrir('')
      else if (e.code === 'Escape' && !caminando && !document.fullscreenElement) abrir('ajustes')
      else if (debug.activo && !panel && !here.aerial && /^(Equal|Minus|Numpad(Add|Subtract))$/.test(e.code))
        cambiarDebug({ velocidad: debug.velocidad + (/Equal|Add/.test(e.code) ? 1 : -1) })
      else return
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    // En captura, antes que las teclas de caminar.
    window.addEventListener('keydown', tecla, true)
    return () => window.removeEventListener('keydown', tecla, true)
  })

  const vd = viewData || getViewData()
  const i = here.index
  const point = here.aligned?.id ? here.aligned : null
  const lugar = !here.carnaval && here.x != null ? lugarCerca(here.x, here.z) : null
  const nombre = here.inside
    ? 'Santuario del Socavón'
    : here.carnaval
      ? stops[i].name
      : point
        ? point.name
        : lugar?.nombre || (here.inPlaza ? stops[8].name : here.street) || 'Oruro'
  const detalle = here.carnaval
    ? 'Parada ' + (i + 1) + ' de ' + stops.length
    : point
      ? point.street
      : lugar && here.street !== nombre
        ? here.street
        : ''
  if (error)
    return (
      <div className="offline">
        <h2>No se pudo abrir la vista 3D</h2>
        <p>{error}</p>
      </div>
    )
  const templo = here.inside || (here.atTemple && !here.auto)
  return (
    <div
      className={
        'walk' +
        (here.aerial ? ' aerial' : ' street-level') +
        (here.carnaval ? ' con-carnaval' : '') +
        (compare ? ' comparando' : '')
      }
    >
      <canvas className="world" aria-label="Oruro en 3D" tabIndex="0" ref={canvas} />
      <MapNotes overlay={overlay} />
      {viaje > 0 && <div key={viaje} className="fundido" />}
      <div className="hud-lugar">
        <h2>{nombre}</h2>
        {detalle && <p>{detalle}</p>}
        {debug.activo && here.x != null && (
          <p className="hud-datos">
            x {Math.round(here.x)}, z {Math.round(here.z)}, alto {here.altura.toFixed(1)} m,{' '}
            {here.fps} fps
          </p>
        )}
      </div>
      <button className="radar" aria-label="Abrir mapa" title="Mapa (M)" onClick={() => abrir('mapa')}>
        <canvas width="380" height="284" ref={mini} />
      </button>
      <button
        className="hud-boton engranaje"
        aria-label="Ajustes"
        title="Ajustes (Esc)"
        onClick={() => abrir('ajustes')}
      >
        <Settings />
      </button>
      <div className="zoom-tools">
        <button
          className="cambiar-vista"
          aria-label={here.aerial ? 'Primera persona' : 'Vista aérea'}
          title={(here.aerial ? 'Primera persona' : 'Vista aérea') + ' (V)'}
          onClick={() => engine.current?.toggleView()}
        >
          {here.aerial ? <PersonStanding /> : <Drone />}
        </button>
        <button
          className="north"
          title="Orientar al norte"
          aria-label="Orientar al norte"
          onClick={() => engine.current?.north()}
        >
          <svg width="25" height="25" viewBox="0 0 32 32">
            <path d="M16 1 23 16H9Z" fill="#ff624a" />
            <path d="M16 31 23 16H9Z" fill="#fff" />
          </svg>
        </button>
        <button
          aria-label="Acercar"
          title="Acercar"
          disabled={here.near}
          onClick={() => engine.current?.zoom(-0.42)}
        >
          <Plus />
        </button>
        <button
          aria-label="Alejar"
          title="Alejar"
          disabled={here.far}
          onClick={() => engine.current?.zoom(0.42)}
        >
          <Minus />
        </button>
      </div>
      <Stick engine={engine} />
      <button
        className="correr"
        aria-label="Correr"
        aria-pressed={corre}
        onClick={() => {
          setCorre(!corre)
          engine.current?.correr(!corre)
        }}
      >
        <Footprints />
      </button>

      <div className="hud-centro">
        {vuelta && (
          <button
            className="ficha fuerte"
            onClick={() => {
              engine.current.viajar(vuelta)
              setViaje((n) => n + 1)
              setVuelta(null)
              enfocar()
            }}
          >
            <Undo2 /> Volver a donde estaba
          </button>
        )}
        {(here.left > 0 || here.alongside != null) && !here.visiting ? (
          <button
            className="ficha trip"
            onClick={() => engine.current?.stopWalking()}
            aria-label="Detener caminata"
          >
            <Footprints />
            {here.alongside != null ? topics[here.alongside][0] : here.left + ' m'}
            <X />
          </button>
        ) : here.notice ? (
          <div className="ficha edge">{here.notice}</div>
        ) : (
          here.edge && !debug.paredes && !debug.volar && (
            <div className="ficha edge">Límite de la zona jugable</div>
          )
        )}
        {here.marcador && (
          <button
            className="ficha marcador"
            aria-label={'Quitar marcador a ' + here.marcador.dist + ' m'}
            title="Quitar marcador"
            onClick={() => engine.current?.marcar(null)}
          >
            <Navigation2 style={{ transform: 'rotate(' + here.marcador.giro + 'rad)' }} />
            {here.marcador.dist} m
          </button>
        )}
        {templo && (
          <div className="grupo">
            {here.inside && !here.nearAltar && !here.visiting && (
              <button onClick={() => engine.current?.visit(true)}>
                <Church /> Ir al altar
              </button>
            )}
            <button
              onClick={() => {
                inspect(null)
                engine.current?.visit()
                enfocar()
              }}
            >
              {here.visiting ? <Pause /> : <DoorOpen />}
              {here.visiting ? 'Detener visita' : here.inside ? 'Salir al atrio' : 'Entrar al Santuario'}
            </button>
          </div>
        )}
        {here.carnaval && (
          <div className="grupo" role="group" aria-label="Carnaval">
            <button
              aria-label="Parada anterior"
              disabled={!i}
              onClick={() => engine.current?.teleport(i - 1)}
            >
              <ChevronLeft />
            </button>
            <button onClick={() => engine.current?.follow()}>
              {here.auto ? <Pause /> : <Drama />}
              {here.auto ? 'Pausar' : 'Seguir ruta'}
            </button>
            <button
              aria-label="Parada siguiente"
              disabled={i === stops.length - 1}
              onClick={() => engine.current?.teleport(i + 1)}
            >
              <ChevronRight />
            </button>
            <button
              onClick={() => {
                inspect(null)
                engine.current?.showFestival(false)
                enfocar()
              }}
            >
              <X /> Salir
            </button>
          </div>
        )}
        {debug.activo && (
          <div className="grupo velocidad" role="group" aria-label="Velocidad">
            <button
              aria-label="Más lento"
              disabled={debug.velocidad <= 1}
              onClick={() => cambiarDebug({ velocidad: debug.velocidad - 1 })}
            >
              <Minus />
            </button>
            <output>{debug.velocidad}×</output>
            <button
              aria-label="Más rápido"
              disabled={debug.velocidad >= VELOCIDAD_MAX}
              onClick={() => cambiarDebug({ velocidad: debug.velocidad + 1 })}
            >
              <Plus />
            </button>
          </div>
        )}
      </div>

      {compare && !here.inside && vd && here.x != null && (
        <Reference
          stop={vd.nearbyView(here)}
          viewData={vd}
          align={jump}
          close={() => {
            if (!point) engine.current?.matchView(null)
            setCompare(false)
          }}
        />
      )}
      {info && (
        <section className="map-note" aria-live="polite">
          <button aria-label="Cerrar ficha" className="close-note" onClick={() => inspect(null)}>
            <X />
          </button>
          <small>{info.stop != null ? 'Parada ' + pad(info.stop + 1) : 'Carnaval de Oruro'}</small>
          <h3>{stops[info.stop]?.name || info.menu || topics[info.kind][0]}</h3>
          <p>{stops[info.stop]?.description || topics[info.kind][2]}</p>
          <button
            className="approach"
            onClick={() => {
              if (info.dancer) engine.current?.accompany(info.dancer)
              else if (info.stop != null) engine.current?.teleport(info.stop)
              else engine.current?.goTo(info.x, info.z)
              inspect(null)
            }}
          >
            <Footprints />
            {info.dancer
              ? 'Acompañar al grupo'
              : info.stop != null
                ? 'Ir a la parada'
                : 'Caminar hasta aquí'}
          </button>
        </section>
      )}

      {panel === 'mapa' && (
        <Suspense fallback={<div className="mapa cargando">Abriendo el mapa…</div>}>
          <CityMap
            jugador={engine.current.pose()}
            marcador={engine.current.marcador()}
            lugar={lugar}
            viajar={viajar}
            marcar={(p) => {
              engine.current.marcar(p)
              setHere((h) => ({ ...h }))
            }}
            cerrar={() => abrir('')}
          />
        </Suspense>
      )}
      {panel === 'ajustes' && (
        <Ajustes
          aerea={here.aerial}
          cambiarVista={() => engine.current.toggleView()}
          tarde={tarde}
          cambiarLuz={(v) => {
            setTarde(v)
            engine.current.light(v)
          }}
          musica={musica}
          cambiarMusica={cambiarMusica}
          completa={completa}
          cambiarCompleta={(v) =>
            v ? document.documentElement.requestFullscreen() : document.exitFullscreen()
          }
          debug={debug}
          cambiarDebug={cambiarDebug}
          comparar={compare}
          cambiarComparar={(v) => {
            setCompare(v)
            if (v) abrir('')
          }}
          abrirCarnaval={abrirCarnaval}
          cerrar={() => abrir('')}
        />
      )}
    </div>
  )
}
