import React, { useEffect, useState, useRef, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Route,
  Map,
  PersonStanding,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Info,
  CalendarDays,
  MapPin,
  Play,
  Pause,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  ExternalLink,
  LocateFixed,
  BookOpen,
  Box,
  Footprints,
} from 'lucide-react'
import { stops, count, pad, km, photo, media, total } from './route.js'
import './style.css'
import './responsive.css'
import './world/juego.css'

const loadWalk = () => import('./world/Walk.jsx')
const initialWalk = location.hash !== '#guia' ? loadWalk() : null
const RouteMap = lazy(() => import('./Map.jsx'))
const Walk = lazy(() => initialWalk ?? loadWalk())
const modes = [
  ['paseo', 'En 3D', Box],
  ['mapa', 'Plano', Map],
  ['recorrido', 'Guía', Route],
  ['calle', 'Street View', PersonStanding],
]
const duration = 16000

function Icon({ label, children, className = '', ...props }) {
  return (
    <button className={'icon ' + className} aria-label={label} title={label} {...props}>
      {children}
    </button>
  )
}
function IntroMark({ children }) {
  return (
    <div className="eyebrow">
      <svg viewBox="0 0 63 16" width="62" height="16" fill="currentColor" aria-hidden="true">
        <path
          d="M0 7.5h33v1H0zM27 8l5-5 5 5-5 5zm9 0 8-8 8 8-8 8zm15 0 5-5 5 5-5 5zM40 8l4 4 4-4-4-4z"
          fillRule="evenodd"
        />
      </svg>
      {children}
    </div>
  )
}
function Deck({ active, select }) {
  const rail = useRef(null)
  const [edges, setEdges] = useState([true, false])
  function measure() {
    const { scrollLeft: x, scrollWidth: w, clientWidth: width } = rail.current
    setEdges([x < 4, x + width >= w - 4])
  }
  useEffect(() => {
    const obs = new ResizeObserver(measure)
    obs.observe(rail.current)
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    const row = rail.current
    if (active < 0) {
      row.scrollLeft = 0
      return
    }
    const item = row.children[active]
    if (
      item.offsetLeft < row.scrollLeft ||
      item.offsetLeft + item.offsetWidth > row.scrollLeft + row.clientWidth
    ) {
      row.scrollTo({
        left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2,
        behavior: 'smooth',
      })
    }
  }, [active])
  const scroll = (d) =>
    rail.current.scrollBy({ left: d * rail.current.clientWidth * 0.78, behavior: 'smooth' })
  return (
    <section className="deck" aria-label="Paradas del recorrido">
      <div className="deck-head">
        <h2>Paradas del recorrido</h2>
        <div className="rule" />
        <Icon label="Ver paradas anteriores" disabled={edges[0]} onClick={() => scroll(-1)}>
          <ChevronLeft />
        </Icon>
        <Icon label="Ver más paradas" disabled={edges[1]} onClick={() => scroll(1)}>
          <ChevronRight />
        </Icon>
      </div>
      <div ref={rail} onScroll={measure} className={'rail ' + (edges[1] ? 'end' : '')}>
        {stops.map((s, i) => (
          <button
            key={s.name}
            className="card"
            onClick={() => select(i)}
            aria-current={active === i ? 'step' : undefined}
          >
            <img
              alt=""
              src={s.image}
              draggable="false"
              loading={i === 0 || globalThis.oruroAssets ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="badge">{pad(i + 1)}</span>
            <strong>{s.name}</strong>
          </button>
        ))}
      </div>
    </section>
  )
}

function Header({ change, mode, openInfo, home, ciudad, music, setMusic }) {
  const [full, setFull] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const refresh = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', refresh)
    return () => document.removeEventListener('fullscreenchange', refresh)
  }, [])
  return (
    <header>
      <button className="brand" onClick={home} aria-label="Carnaval de Oruro, volver a la portada">
        <img src={media('/mascara.svg')} alt="" />
        <span>
          ORURO<small>BOLIVIA</small>
        </span>
      </button>
      <nav aria-label="Vista del recorrido">
        {modes.map(([id, text, Symbol]) => (
          <button key={id} onClick={() => change(id)} aria-pressed={mode === id}>
            <Symbol />
            {text}
          </button>
        ))}
      </nav>
      <div className="utilities">
        <Icon className="a-la-ciudad" label="Volver a la ciudad" onClick={ciudad}>
          <Footprints />
          <span>Volver a la ciudad</span>
        </Icon>
        <Icon
          label={music ? 'Silenciar música' : 'Activar música'}
          aria-pressed={music}
          onClick={() => setMusic(!music)}
        >
          {music ? <Volume2 /> : <VolumeX />}
        </Icon>
        <Icon label="Acerca del recorrido" onClick={openInfo}>
          <Info />
        </Icon>
        {document.fullscreenEnabled && (
          <Icon
            label={full ? 'Salir de pantalla completa' : 'Pantalla completa'}
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement.requestFullscreen()
            }
          >
            {full ? <Minimize /> : <Maximize />}
          </Icon>
        )}
      </div>
    </header>
  )
}

function Dialog({ kind, stop, close }) {
  const el = useRef(null)
  const about = kind === 'about'
  useEffect(() => {
    el.current.showModal()
  }, [])
  return (
    <dialog
      ref={el}
      onClose={close}
      onClick={(e) => {
        if (e.target === el.current) close()
      }}
      aria-labelledby="dialog-title"
    >
      <article>
        <Icon label="Cerrar" onClick={close}>
          <X />
        </Icon>
        <IntroMark>{about ? 'Oruro · Bolivia' : 'Cuaderno de viaje'}</IntroMark>
        <h2 id="dialog-title">{about ? 'Sábado de Peregrinación' : stop.focus}</h2>
        {about ? (
          <>
            <p>
              El 14 de febrero de 2026, 52 conjuntos recorrieron las calles de Oruro en honor a la
              Virgen del Socavón. Esta guía sigue su camino desde la zona norte hasta el atrio de la
              basílica.
            </p>
            <h3>Cómo recorrerlo</h3>
            <p>
              «Ver la entrada en 3D» te lleva al inicio de la ruta con comparsas y graderías. El
              desfile avanza solo hasta que pulses «Pausar» o empieces a caminar. Usa las flechas
              para cambiar de parada y «Salir» para dejar las calles despejadas.
            </p>
            <p>
              Muévete con W, A, S y D, corre con Mayús y arrastra para mirar. Con V cambias a la
              vista aérea, donde puedes pulsar las etiquetas de las comparsas para conocerlas y
              acompañarlas. En el móvil, camina con el mando de la izquierda y cambia de vista con el
              botón que hay bajo los ajustes.
            </p>
            <p>
              El botón de las huellas te devuelve a la ciudad, al mismo sitio donde estabas. Allí se
              explora con el mapa y no hay desfile.
            </p>
            <p>
              Para entrar al Socavón, acércate al atrio y pulsa «Entrar al Santuario». También
              puedes subir las escalinatas y cruzar la puerta derecha a pie.
            </p>
            <p>
              Las manzanas siguen las calles de OpenStreetMap. Recreamos las fachadas a partir de
              referencias de Street View. Los anchos, las alturas y la distribución de las casas son
              aproximaciones. Los comercios se sitúan según referencias históricas y datos de
              OpenStreetMap. Algunas vistas son anteriores a los viaductos. La plaza, las gradas, el
              templo y sus obras de arte son interpretaciones en 3D.
            </p>
            <p>
              En la guía puedes iniciar el pase automático o elegir una parada. Usa las flechas del
              teclado para avanzar y retroceder. En el plano, pulsa los números para explorar cada
              punto o el botón de reproducción para seguir la ruta.
            </p>
            <p>
              Street View muestra las calles en la fecha que indica Google, con acceso a internet.
              Arrastra para mirar alrededor. Las flechas de Google permiten caminar libremente y los
              controles de la guía te devuelven a la ruta.
            </p>
            <h3>Sobre la recreación</h3>
            <p>
              Las escenas del desfile se generaron con IA. Las danzas ilustran la fiesta y su
              ubicación es narrativa. La marcha original «Vuelta por la plaza» usa instrumentos de{' '}
              <a
                href="https://www.schristiancollins.com/generaluser.php"
                target="_blank"
                rel="noreferrer"
              >
                GeneralUser GS
              </a>{' '}
              de S. Christian Collins.
            </p>
            <img className="feature" src={photo(16)} alt="Recreación nocturna de la Diablada" />
            <p>
              El trazado estimado de {km(total)} une 44 puntos. La distancia termina en el atrio y
              no incluye la visita al templo. Las {count} paradas son una selección para esta
              visita.
            </p>
            <div className="links">
              <a
                href="https://eldeber.com.bo/pais/52-fraternidades-conjuntos-daran-color-carnaval-oruro_1771023065"
                target="_blank"
                rel="noreferrer"
              >
                El Deber
              </a>
              <a
                href="https://bibliotecadigital.bcb.gob.bo/xmlui/bitstream/handle/123456789/21651/La%20Patria%2014-02-2026.pdf?isAllowed=y&sequence=1#page=5"
                target="_blank"
                rel="noreferrer"
              >
                La Patria, pág. 5
              </a>
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
                © OpenStreetMap
              </a>
            </div>
          </>
        ) : (
          <>
            <img
              className="feature"
              src={stop.focus === 'Diablada' ? photo(14) : stop.image}
              alt={stop.focus}
            />
            <p>{stop.note}</p>
            <h3>{stop.name}</h3>
            <p>{stop.description}</p>
            <small>Recreación visual generada con IA</small>
          </>
        )}
      </article>
    </dialog>
  )
}

function Timer({ playing, running, toggle, next }) {
  return (
    <Icon
      className="timer"
      label={playing ? 'Pausar recorrido' : 'Reproducir recorrido'}
      onClick={toggle}
    >
      {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      <svg className="countdown" viewBox="0 0 50 50" aria-hidden="true">
        <circle
          cx="25"
          cy="25"
          r="24"
          pathLength="1"
          onAnimationEnd={next}
          style={{
            animationDuration: duration + 'ms',
            animationPlayState: running ? 'running' : 'paused',
          }}
        />
      </svg>
    </Icon>
  )
}

function Street({ stop, step, go, change, timer, playing }) {
  const [reload, setReload] = useState(0)
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])
  return (
    <section className="street">
      <div className="frame">
        {online && stop.view?.embedUrl ? (
          <iframe
            key={stop.name + reload}
            src={stop.view.embedUrl}
            title={'Street View · ' + stop.name}
            allow="accelerometer; gyroscope"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="offline">
            <h2>Street View necesita conexión</h2>
            <p>Puedes continuar por el mapa o volver a las escenas del carnaval.</p>
            <button className="primary" onClick={() => change('mapa')}>
              Ver mapa
            </button>
          </div>
        )}
      </div>
      <div className="street-footer">
        <Icon label="Parada anterior" disabled={!step} onClick={() => go(step - 1)}>
          <ArrowLeft />
        </Icon>
        <div className="street-text" aria-live="polite">
          <small>
            PARADA {pad(step + 1)} / {count} · {km(stop.meter)}
          </small>
          <h2>{stop.name}</h2>
          <p>
            {stop.description}{' '}
            {stop.view?.gap > 20 && (
              <span className="gap">Vista a unos {Math.round(stop.view.gap)} m de la parada.</span>
            )}
          </p>
        </div>
        <div className="tools">
          {online && timer}
          <Icon label="Restablecer panorámica" onClick={() => setReload((r) => r + 1)}>
            <LocateFixed />
          </Icon>
          <a
            className="icon"
            target="_blank"
            rel="noreferrer"
            href={stop.url}
            aria-label="Abrir en Google Maps"
            title="Abrir en Google Maps"
          >
            <ExternalLink />
          </a>
        </div>
        <button
          className="primary"
          onClick={() => (step === count - 1 ? change('recorrido') : go(step + 1, playing))}
          aria-label={step === count - 1 ? 'Ver llegada' : 'Siguiente parada'}
        >
          <span>{step === count - 1 ? 'Ver llegada' : 'Siguiente parada'}</span>
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}

// Los enlaces #3d y #carnaval abren el desfile. El resto entra a la ciudad.
const conDesfile = ['#3d', '#carnaval'].includes(location.hash)

function App() {
  const [mode, setMode] = useState(location.hash === '#guia' ? 'recorrido' : 'paseo')
  const [active, setActive] = useState(
    {
      '#guia': -1,
      '#socavon': 13,
      '#mercado': 5,
      '#velasco': 6,
      '#civica': 11,
      '#3d': 0,
      '#carnaval': 0,
    }[location.hash] ?? 8,
  )
  const walked = useRef(null)
  const [paseo, setPaseo] = useState({ carnaval: conDesfile, simular: false })
  const [music, setMusic] = useState(false)
  const audio = useRef(null)
  const [dialog, setDialog] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const step = Math.max(0, active),
    stop = stops[step]
  const intro = active < 0,
    last = active === count - 1
  const toggleMusic = (on) => {
    audio.current.volume = 0.48
    if (on) audio.current.play().catch(() => setMusic(false))
    else audio.current.pause()
  }
  const running = playing && !dialog && !hidden
  const select = (i, auto = false) => {
    setActive(i)
    setPlaying(auto && i < count - 1)
  }
  const timer = !last && (
    <Timer
      key={step}
      playing={playing}
      running={running}
      toggle={() => setPlaying(!playing)}
      next={() => select(step + 1, true)}
    />
  )
  const ir = (id) => {
    if (id !== 'paseo') history.replaceState(null, '', '#guia')
    setMode(id)
  }
  const change = (id) => {
    if (mode === id) return
    setPlaying(false)
    if (id === 'paseo') return desfile(false)
    if (intro && id !== 'recorrido') setActive(0)
    ir(id)
  }
  // El desfile empieza siempre en la parada elegida; la ciudad recuerda dónde
  // estabas antes de abrir la guía.
  const ciudadAntes = useRef(null)
  const desfile = (simular) => {
    walked.current = null
    setPlaying(false)
    if (intro) setActive(0)
    history.replaceState(null, '', '#3d')
    setPaseo({ carnaval: true, simular })
    ir('paseo')
  }
  const ciudad = () => {
    const antes = ciudadAntes.current
    walked.current = antes
    setPlaying(false)
    setActive(antes?.index ?? 8)
    history.replaceState(null, '', antes?.distance ? '#mapa-3d' : '#ciudad')
    setPaseo({ carnaval: false, simular: false })
    ir('paseo')
  }
  const abrirCarnaval = () => {
    const w = walked.current
    if (w?.houses) ciudadAntes.current = w
    setActive(w && !w.houses ? w.index : -1)
    ir('recorrido')
  }
  const home = () => {
    select(-1)
    ir('recorrido')
  }
  useEffect(() => {
    const visibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [])
  useEffect(() => {
    const key = (e) => {
      if (
        dialog ||
        mode === 'paseo' ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.target.closest('.leaflet-container,select')
      )
        return
      if (e.key === 'ArrowRight' && !last) select(active + 1)
      if (e.key === 'ArrowLeft' && active > 0) select(active - 1)
      if (e.key === 'Escape' && !document.fullscreenElement)
        mode === 'recorrido' ? home() : change('recorrido')
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <div className={'app ' + mode + (intro ? ' portada' : '')}>
      <audio
        loop
        preload="none"
        src={media('/banda.mp3')}
        ref={audio}
        onPlay={() => setMusic(true)}
        onPause={() => setMusic(false)}
      />
      {mode !== 'paseo' && (
        <Header
          mode={mode}
          change={change}
          home={home}
          ciudad={ciudad}
          music={music}
          setMusic={toggleMusic}
          openInfo={() => setDialog('about')}
        />
      )}
      {mode === 'recorrido' && (
        <>
          <div className="backdrop" aria-hidden="true">
            <img
              key={active}
              className={active === 0 ? 'first' : ''}
              src={intro ? photo(0) : stop.image}
              alt=""
            />
          </div>
          <main>
            {intro ? (
              <div className="intro copy">
                <IntroMark>Sábado de Peregrinación</IntroMark>
                <h1>
                  Carnaval
                  <br />
                  <em>de</em> Oruro
                </h1>
                <div className="details">
                  <span>
                    <CalendarDays />
                    14 de febrero de 2026
                  </span>
                  <i />
                  <span>
                    <Route />
                    {km(total)}
                  </span>
                  <i />
                  <span>
                    <MapPin />
                    {count} paradas
                  </span>
                </div>
                <div className="launch-options">
                  <button className="primary launch" onClick={() => desfile(true)}>
                    <Box />
                    Ver la entrada en 3D
                  </button>
                  <button className="secondary guided" onClick={() => select(0, true)}>
                    <Play fill="currentColor" /> Iniciar recorrido
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div key={active} className="copy chapter" aria-live="polite">
                  <IntroMark>
                    Parada {pad(step + 1)} de {count} <b>·</b> {km(stop.meter)}
                  </IntroMark>
                  <h1>{stop.name}</h1>
                  <p>{stop.description}</p>
                  <div className="actions">
                    <Icon
                      label={step === 0 ? 'Volver a la portada' : 'Parada anterior'}
                      onClick={() => select(step - 1)}
                    >
                      <ArrowLeft />
                    </Icon>
                    <button
                      className="primary"
                      onClick={() => (last ? select(0, true) : select(step + 1, playing))}
                    >
                      {last ? 'Repetir recorrido' : 'Siguiente parada'}
                      {last ? <RotateCcw /> : <ArrowRight />}
                    </button>
                    {timer}
                    <Icon label="Leer sobre esta parada" onClick={() => setDialog('note')}>
                      <BookOpen />
                    </Icon>
                  </div>
                </div>
                <button className="inset" aria-label="Ampliar mapa" onClick={() => change('mapa')}>
                  <Suspense>
                    <RouteMap index={step} running={running} mini />
                  </Suspense>
                  <span>
                    <Maximize size={16} />
                  </span>
                </button>
              </>
            )}
          </main>
          <Deck active={active} select={select} />
        </>
      )}
      {mode === 'mapa' && (
        <Suspense fallback={<p className="loading">Preparando mapa…</p>}>
          <RouteMap index={step} go={select} change={change} timer={timer} running={running} />
        </Suspense>
      )}
      {mode === 'calle' && (
        <Street stop={stop} step={step} go={select} change={change} timer={timer} playing={playing} />
      )}
      {mode === 'paseo' && (
        <Suspense fallback={<div className="loading">Cargando Oruro…</div>}>
          <Walk
            index={step}
            remember={walked}
            carnaval={paseo.carnaval}
            simular={paseo.simular}
            abrirCarnaval={abrirCarnaval}
            musica={music}
            cambiarMusica={toggleMusic}
          />
        </Suspense>
      )}
      {dialog && <Dialog kind={dialog} stop={stop} close={() => setDialog(null)} />}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
