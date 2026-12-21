import { isViewHash, STREET_MENU, getViewData, loadViewData } from './viewLinks'
import React, { useRef, useEffect, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sun,
  Sunset,
  Footprints,
  Pause,
  Maximize2,
  Move,
  Mouse,
  Navigation,
  Eye,
  EyeOff,
  Plus,
  Minus,
  Box,
  PersonStanding,
  Drama,
  Music2,
  Flower2,
  Flag,
  Store,
  X,
  MousePointerClick,
  House,
  PanelsTopLeft,
  ExternalLink,
  Church,
  DoorOpen,
  LocateFixed,
  Signpost,
} from 'lucide-react'
import { stops, pad, km } from '../route'
import { startWalk } from './walk.js'
import { nodes } from './path'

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
      <span ref={thumb}>
        <Move />
      </span>
    </div>
  )
}

if (typeof location !== 'undefined' && isViewHash(location.hash)) loadViewData()

const fallbackInterest = STREET_MENU.interest.map(([id, street]) => ({ id, street }))
const fallbackPrimary = STREET_MENU.primary.map(([id, street]) => ({ id, street }))
const fallbackOther = STREET_MENU.other.map(([id, street]) => ({ id, street }))

function Streets({ jumpById, viewData, ensureViewData }) {
  const interest = viewData ? viewData.interestZones : fallbackInterest
  const primary = viewData ? viewData.primaryStreets : fallbackPrimary
  const other = viewData ? viewData.otherStreets : fallbackOther
  const options = (points) =>
    points.map((v) => (
      <option key={v.id} value={v.id}>
        {v.street}
        {v.id === 'plazaCalle' && ' · Bolívar'}
      </option>
    ))
  return (
    <label
      className="icon street-jump"
      title="Explorar calles y zonas de interés"
      onMouseEnter={ensureViewData}
    >
      <Signpost />
      <span>Calles</span>
      <ChevronDown />
      <select
        aria-label="Explorar calles y zonas de interés"
        value=""
        onFocus={ensureViewData}
        onChange={(e) => jumpById(e.target.value)}
      >
        <option disabled value="">
          Ir a una calle o zona
        </option>
        <optgroup label="Zonas de interés">{options(interest)}</optgroup>
        <optgroup label="Plaza y calles principales">{options(primary)}</optgroup>
        <optgroup label="Otras calles">{options(other)}</optgroup>
      </select>
    </label>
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

export default function Walk({ index, remember, change, paused, startInPlaza = false }) {
  const canvas = useRef(),
    mini = useRef(),
    overlay = useRef(),
    engine = useRef()
  const [light, late] = useState(false),
    [hide, hideUI] = useState(false)
  const [here, setHere] = useState(() => ({
    index,
    meter: nodes[index].meter,
    dist: 0,
    auto: false,
    aligned: getViewData()?.linkedView(location.hash) || null,
    aerial:
      !isViewHash(location.hash) &&
      !['#mercado', '#velasco', '#3d', '#socavon', '#civica', '#plaza'].includes(location.hash),
  }))
  const [info, inspect] = useState(null)
  const [houses, showHouses] = useState(() => {
    if (remember.current?.index === index) return !!remember.current.houses
    return (
      startInPlaza ||
      ['#mercado', '#velasco'].includes(location.hash) ||
      isViewHash(location.hash)
    )
  })
  const [compare, setCompare] = useState(false)
  const [viewData, setViewData] = useState(() => getViewData())
  const [error, setError] = useState('')
  const ensureViewData = () => {
    const cur = getViewData()
    if (cur) {
      if (!viewData) setViewData(cur)
      return Promise.resolve(cur)
    }
    return loadViewData().then((d) => {
      if (d) setViewData(d)
      return d
    })
  }
  useEffect(() => {
    if (houses || compare || isViewHash(location.hash)) ensureViewData()
  }, [houses, compare])
  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      try {
        engine.current = startWalk(
          canvas.current,
          mini.current,
          overlay.current,
          index,
          setHere,
          remember,
          inspect,
          houses,
        )
        canvas.current.focus({ preventScroll: true })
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
  useEffect(() => {
    engine.current?.pause(paused)
  }, [paused])
  const go = (i) => {
    inspect(null)
    engine.current?.teleport(i)
    canvas.current.focus({ preventScroll: true })
  }
  const simulateCarnival = () => {
    inspect(null)
    setCompare(false)
    showHouses(false)
    engine.current?.simulateCarnival()
    canvas.current?.focus({ preventScroll: true })
  }
  function jump(view, hash) {
    if (!engine.current || !view) return
    inspect(null)
    if (!houses) {
      engine.current.showFestival(false)
      showHouses(true)
    }
    if (engine.current.matchView(view, hash)) {
      // Mantener el selector al día aun si todavía se está cargando la manzana.
      setHere((prev) => ({ ...prev, aligned: view, aerial: false }))
    }
    canvas.current.focus({ preventScroll: true })
  }
  function jumpById(id) {
    const vd = getViewData()
    if (vd) return jump(vd.streetById.get(id))
    ensureViewData().then((d) => d && jump(d.streetById.get(id)))
  }
  function jumpHash(hash) {
    if (!isViewHash(hash)) return
    const vd = getViewData()
    if (vd) return jump(vd.linkedView(hash), hash)
    ensureViewData().then((d) => d && jump(d.linkedView(hash), hash))
  }
  useEffect(() => {
    const open = () => jumpHash(location.hash)
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [houses])
  const vd = viewData || getViewData()
  const i = here.index
  const offRoute = !here.atTemple && !here.inside && here.dist > 17 && !here.inPlaza
  const point = houses && here.aligned?.id ? here.aligned : null
  const street = point && vd?.streetGroups.get(point.street)
  const name = point
    ? point.name
    : here.inside
      ? 'Santuario del Socavón'
      : offRoute
        ? here.street || 'Calles de Oruro'
        : stops[i].name
  const step = (delta) => {
    if (point && street && vd) jump(vd.orientStreet(street[point.index + delta], point.direction))
    else go(i + delta)
  }
  if (error)
    return (
      <div className="offline">
        <h2>No se pudo abrir la vista 3D</h2>
        <p>{error}</p>
        <button className="primary" onClick={() => change('calle')}>
          Ver Street View
        </button>
      </div>
    )
  return (
    <div className={'walk' + (hide ? ' clean' : '') + (here.aerial ? ' aerial' : ' street-level')}>
      <canvas className="world" aria-label="Carnaval de Oruro en 3D" tabIndex="0" ref={canvas} />
      <div className="walk-shade" />
      <MapNotes overlay={overlay} />
      {houses &&
        !here.inside &&
        (compare ? (
          vd && (
            <Reference
              stop={vd.nearbyView(here)}
              viewData={vd}
              align={jump}
              close={() => {
                if (!point) engine.current?.matchView(null)
                setCompare(false)
              }}
            />
          )
        ) : (
          <button
            className="compare"
            aria-label="Comparar con Street View"
            onClick={() => {
              setCompare(true)
              ensureViewData()
            }}
          >
            <PanelsTopLeft />
            <span>
              Comparar<span> con Street View</span>
            </span>
          </button>
        ))}
      <div className="camera-tools">
        <button
          type="button"
          className="camera-mode"
          title="Cambiar perspectiva (V)"
          onClick={() => engine.current?.toggleView()}
        >
          {here.aerial ? (
            <>
              <PersonStanding />A pie
            </>
          ) : (
            <>
              <Box />
              Vista aérea
            </>
          )}
        </button>
        {here.inside && !here.nearAltar && !here.visiting && (
          <button className="altar" onClick={() => engine.current?.visit(true)}>
            <Footprints /> Ir al altar
          </button>
        )}
        <div className="zoom-tools">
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
          <button title="Acercar" aria-label="Acercar" onClick={() => engine.current?.zoom(-0.42)}>
            <Plus />
          </button>
          <button
            title="Alejar"
            aria-label="Alejar"
            disabled={here.far}
            onClick={() => engine.current?.zoom(0.42)}
          >
            <Minus />
          </button>
        </div>
      </div>
      <div className="walk-tools">
        <button
          className="icon facades"
          title={houses ? 'Mostrar carnaval' : 'Ver fachadas sin graderías'}
          aria-label={houses ? 'Mostrar carnaval' : 'Ver fachadas sin graderías'}
          aria-pressed={houses}
          onClick={() => {
            inspect(null)
            setCompare(false)
            engine.current?.showFestival(houses)
            showHouses(!houses)
          }}
        >
          <House />
          {!houses && <span>Fachadas</span>}
        </button>
        {!here.inside && (
          <Streets jumpById={jumpById} viewData={vd} ensureViewData={ensureViewData} />
        )}
        {i === 8 && !here.inside && !compare && !point && (
          <button
            className="icon mier-jump"
            title="Ver 766 Adolfo Mier"
            aria-label="Ver 766 Adolfo Mier"
            onClick={() => jumpHash('#adolfo-mier')}
          >
            <LocateFixed />
            <span>766 Adolfo Mier</span>
          </button>
        )}
        {i !== 13 && !here.inside && (
          <button
            className="icon sanctuary"
            aria-label="Ir al Socavón"
            title="Ir al Socavón"
            onClick={() => go(13)}
          >
            <Church />
          </button>
        )}
        <button
          className="icon hide-ui"
          aria-label={hide ? 'Mostrar guía' : 'Ocultar guía'}
          title={hide ? 'Mostrar guía' : 'Ocultar guía'}
          onClick={() => hideUI(!hide)}
        >
          {hide ? <Eye /> : <EyeOff />}
        </button>
        <button
          className="icon"
          aria-label={light ? 'Luz de día' : 'Atardecer'}
          title={light ? 'Luz de día' : 'Atardecer'}
          onClick={() => {
            late(!light)
            engine.current?.light(!light)
          }}
        >
          {light ? <Sun /> : <Sunset />}
        </button>
        <button
          className="icon"
          title="Volver a la parada (R)"
          aria-label="Volver a la parada"
          onClick={() => go(i)}
        >
          <RotateCcw />
        </button>
      </div>
      <div className="walk-info">
        <div className="walk-index">
          <Navigation />
          {point && street ? (
            <>
              {point.street} <i /> {point.index + 1} / {street.length}
            </>
          ) : (
            <>
              {here.inside ? 'Interior · ' : houses && 'Fachadas · '}
              {offRoute ? (
                Math.round(here.dist) + ' m de la ruta'
              ) : (
                <>
                  Parada {pad(i + 1)} / 14 <i />
                  {here.meter < 1000 ? Math.round(here.meter) + ' m' : km(here.meter)}
                </>
              )}
            </>
          )}
        </div>
        <div className="pick">
          <h2 className={point ? 'street-title' : ''} title={name}>
            {name}
          </h2>
          <ChevronDown />
          <select
            value={point?.id || i}
            aria-label={
              point ? 'Elegir un punto de la calle o una parada' : 'Ir a una parada en 3D'
            }
            onChange={(e) => {
              const value = e.target.value
              if (vd?.streetById.has(value)) jump(vd.streetById.get(value))
              else go(Number(value))
            }}
          >
            {point && street && (
              <optgroup label={point.street}>
                {street.map((v) => (
                  <option value={v.id} key={v.id}>
                    {v.index + 1} · {v.name}
                  </option>
                ))}
              </optgroup>
            )}
            <optgroup label="Paradas del carnaval">
              {stops.map((s, n) => (
                <option value={n} key={n}>
                  {pad(n + 1)} · {s.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className="walk-actions">
          <button
            className="icon"
            aria-label={point ? 'Punto anterior de la calle' : 'Anterior en 3D'}
            disabled={point ? !point.index : !i}
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="icon"
            aria-label={point ? 'Punto siguiente de la calle' : 'Siguiente en 3D'}
            disabled={point && street ? point.index === street.length - 1 : i === 13}
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
          {(i === 13 || here.inside) && !here.auto ? (
            <button
              className="icon auto enter-sanctuary"
              onClick={() => {
                inspect(null)
                setCompare(false)
                engine.current?.visit()
                canvas.current?.focus({ preventScroll: true })
              }}
            >
              {here.visiting ? <Pause /> : <DoorOpen />}
              {here.visiting
                ? 'Detener visita'
                : here.inside
                  ? 'Salir al atrio'
                  : 'Entrar al Santuario'}
            </button>
          ) : houses && !here.auto ? (
            <button
              className="icon auto simulate-carnival"
              aria-label="Simular entrada del carnaval"
              title="Ir al inicio y simular la entrada del carnaval"
              onClick={simulateCarnival}
            >
              <Drama />
              <span className="carnival-full">
                Simular entrada<span> del carnaval</span>
              </span>
              <span className="carnival-short" aria-hidden="true">
                Carnaval
              </span>
            </button>
          ) : (
            <button
              className="icon auto"
              aria-pressed={here.auto}
              onClick={() => engine.current?.follow()}
            >
              {here.auto ? <Pause /> : <Footprints />}
              {here.auto
                ? 'Pausar'
                : here.meter >= nodes[13].meter - 1
                  ? 'Reiniciar'
                  : 'Seguir ruta'}
            </button>
          )}
        </div>
      </div>
      <div className="walk-how">
        {here.aerial && (
          <span>
            <MousePointerClick /> Clic para caminar
          </span>
        )}
        <span>
          <b>W A S D</b>
          {!here.aerial && ' Caminar'}
        </span>
        {!here.aerial && (
          <span>
            <b>Shift</b> Correr
          </span>
        )}
        <span>
          <Mouse /> Arrastra para girar
        </span>
      </div>
      <Stick engine={engine} />
      <button className="radar" aria-label="Mostrar mapa de la ruta" onClick={() => change('mapa')}>
        <canvas width="480" height="360" ref={mini} />
        <strong>N</strong>
        <Maximize2 />
        <small>{here.inside ? 'Santuario' : '© OpenStreetMap'}</small>
      </button>
      {here.left > 0 || here.alongside != null ? (
        <button
          className="trip"
          onClick={() => engine.current?.stopWalking()}
          aria-label="Detener caminata"
        >
          <Footprints />
          {here.alongside != null ? topics[here.alongside][0] : here.left + ' m'} <X />
        </button>
      ) : here.notice ? (
        <div className="edge">{here.notice}</div>
      ) : (
        here.edge && <div className="edge">Límite del área recreada · Pulsa ↺ para volver</div>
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
              else if (info.stop != null) go(info.stop)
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
    </div>
  )
}
