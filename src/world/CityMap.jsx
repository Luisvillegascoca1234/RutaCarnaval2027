import React, { useEffect, useRef, useState } from 'react'
import { Church, GraduationCap, Trees, Landmark, Mountain, X, Plus, Minus } from 'lucide-react'
import { CATEGORIAS, LUGARES } from './lugares'
import {
  COLOR,
  caja,
  destino,
  jugable,
  pintarJugador,
  pintarMarcador,
  pintarPlano,
  rotulos,
} from './mapa'

const ICONOS = {
  iglesias: Church,
  colegios: GraduationCap,
  plazas: Trees,
  edificios: Landmark,
  miradores: Mountain,
}
const LETRA = '"DM Sans Variable", sans-serif'
const tactil = matchMedia('(pointer: coarse)').matches
const AYUDA = tactil
  ? 'Toca para viajar, mantén para marcar.'
  : 'Clic para viajar, clic derecho para marcar.'

// Los alfileres se pintan en el lienzo con el mismo dibujo que la lista:
// se rasteriza una vez el SVG que ya está en la página.
function rasterizar(svg) {
  const copia = svg.cloneNode(true)
  copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  copia.setAttribute('width', 48)
  copia.setAttribute('height', 48)
  copia.setAttribute('stroke', COLOR.fuera)
  copia.setAttribute('stroke-width', 2.3)
  const img = new Image()
  img.src = 'data:image/svg+xml,' + encodeURIComponent(copia.outerHTML)
  return img
}

export default function CityMap({ jugador, marcador, lugar, viajar, marcar, cerrar }) {
  const lienzo = useRef(),
    lista = useRef(),
    api = useRef()
  const [aviso, setAviso] = useState(false)
  // Los gestos viven fuera de React; leen siempre las últimas propiedades.
  const props = useRef()
  props.current = { jugador, marcador, lugar, viajar, marcar }

  useEffect(() => {
    const canvas = lienzo.current,
      g = canvas.getContext('2d')
    const limites = caja()
    const imagenes = {}
    for (const c of CATEGORIAS) {
      const img = rasterizar(lista.current.querySelector('[data-icono=' + c.id + '] svg'))
      img.onload = () => pedir()
      imagenes[c.id] = img
    }
    let w = 1,
      h = 1,
      min = 0.1,
      cam = null,
      encima = null,
      fuera = false,
      cuadro = 0,
      reloj = 0
    const pedir = () => {
      cuadro ||= requestAnimationFrame(() => {
        cuadro = 0
        pintar()
      })
    }
    const aPantalla = (x, z) => [(x - cam.x) * cam.s + w / 2, (z - cam.z) * cam.s + h / 2]
    const aMapa = (px, py) => ({ x: (px - w / 2) / cam.s + cam.x, z: (py - h / 2) / cam.s + cam.z })

    function pintar() {
      const k = Math.min(devicePixelRatio, 2)
      if (canvas.width !== Math.round(w * k) || canvas.height !== Math.round(h * k)) {
        canvas.width = Math.round(w * k)
        canvas.height = Math.round(h * k)
      }
      const { jugador, marcador, lugar } = props.current
      pintarPlano(g, w, h, cam.x, cam.z, cam.s, k, { aviso: fuera })
      g.setTransform(k, 0, 0, k, 0, 0)
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      const ocupado = []
      const libre = (x, y, a, b) => {
        if (
          ocupado.some(
            (o) => Math.abs(o[0] - x) < (o[2] + a) / 2 && Math.abs(o[1] - y) < (o[3] + b) / 2,
          )
        )
          return false
        ocupado.push([x, y, a, b])
        return true
      }
      const visibles = LUGARES.map((l) => ({ l, p: aPantalla(l.x, l.z) })).filter(
        ({ p: [x, y] }) => x > -20 && y > -20 && x < w + 20 && y < h + 20,
      )
      const activo = (l) => l === encima || l === lugar
      for (const { l, p } of visibles) {
        ocupado.push([...p, 26, 26])
        g.fillStyle = activo(l) ? COLOR.jugador : COLOR.claro
        g.beginPath()
        g.arc(...p, 13, 0, Math.PI * 2)
        g.fill()
        const img = imagenes[l.categoria]
        if (img.complete && img.naturalWidth) g.drawImage(img, p[0] - 8, p[1] - 8, 16, 16)
      }
      const [jx, jy] = aPantalla(jugador.x, jugador.z)
      ocupado.push([jx, jy, 22, 26])
      g.font = '650 13px ' + LETRA
      for (const { l, p } of [...visibles].sort((a, b) => activo(b.l) - activo(a.l))) {
        const ancho = g.measureText(l.nombre).width
        if (!activo(l) && (cam.s < 0.3 || !libre(p[0], p[1] + 23, ancho + 8, 16))) continue
        if (activo(l)) ocupado.push([p[0], p[1] + 23, ancho + 8, 16])
        g.lineWidth = 4
        g.strokeStyle = COLOR.fuera
        g.strokeText(l.nombre, p[0], p[1] + 23)
        g.fillStyle = activo(l) ? COLOR.jugador : COLOR.claro
        g.fillText(l.nombre, p[0], p[1] + 23)
      }
      if (cam.s > 0.42) {
        g.font = '550 12px ' + LETRA
        for (const r of rotulos((t) => g.measureText(t).width, w, h, aPantalla, libre)) {
          g.save()
          g.translate(r.x, r.y)
          g.rotate(r.giro)
          g.lineWidth = 3.5
          g.strokeStyle = COLOR.manzana
          g.strokeText(r.nombre, 0, 0)
          g.fillStyle = '#dfe5e4'
          g.fillText(r.nombre, 0, 0)
          g.restore()
        }
      }
      if (marcador) pintarMarcador(g, ...aPantalla(marcador.x, marcador.z), 1.2)
      pintarJugador(g, jx, jy, jugador.yaw)
    }
    function encuadrar() {
      cam.x = Math.max(limites.x0, Math.min(limites.x1, cam.x))
      cam.z = Math.max(limites.z0, Math.min(limites.z1, cam.z))
      pedir()
    }
    function zoom(f, px = w / 2, py = h / 2) {
      const antes = aMapa(px, py)
      cam.s = Math.max(min, Math.min(2.4, cam.s * f))
      const ahora = aMapa(px, py)
      cam.x += antes.x - ahora.x
      cam.z += antes.z - ahora.z
      encuadrar()
    }
    function medir() {
      w = canvas.clientWidth
      h = canvas.clientHeight
      if (!w || !h) return
      min = Math.min(w / (limites.x1 - limites.x0 + 130), h / (limites.z1 - limites.z0 + 130))
      if (!cam) {
        cam = { x: (limites.x0 + limites.x1) / 2, z: (limites.z0 + limites.z1) / 2, s: min }
        // En pantallas estrechas la ciudad entera queda ilegible: empezar
        // cerca del jugador.
        if (w < 560 || h < 420) {
          const { jugador } = props.current
          Object.assign(cam, { x: jugador.x, z: jugador.z, s: Math.max(min * 1.8, 0.2) })
        }
      }
      cam.s = Math.max(cam.s, min)
      encuadrar()
    }
    const obs = new ResizeObserver(medir)
    obs.observe(canvas)
    medir()

    const donde = (e) => {
      const r = canvas.getBoundingClientRect()
      return { px: e.clientX - r.left, py: e.clientY - r.top }
    }
    const alfiler = ({ px, py }) => {
      let mejor = null,
        d = tactil ? 24 : 16
      for (const l of LUGARES) {
        const [a, b] = aPantalla(l.x, l.z)
        const n = Math.hypot(a - px, b - py)
        if (n < d) {
          d = n
          mejor = l
        }
      }
      return mejor
    }
    function avisar() {
      fuera = true
      setAviso(true)
      pedir()
      clearTimeout(reloj)
      reloj = setTimeout(() => {
        fuera = false
        setAviso(false)
        pedir()
      }, 1600)
    }
    function elegir(q) {
      const l = alfiler(q)
      if (l) return props.current.viajar({ lugar: l })
      const { x, z } = aMapa(q.px, q.py)
      const punto = destino(x, z)
      if (punto) props.current.viajar(punto)
      else avisar()
    }
    function señalar(q) {
      const { x, z } = aMapa(q.px, q.py)
      if (jugable(x, z)) props.current.marcar({ x, z })
      else avisar()
    }
    const dedos = new Map()
    let gesto = null,
      largo = 0
    const separacion = () => {
      const [a, b] = [...dedos.values()]
      return Math.hypot(a.px - b.px, a.py - b.py)
    }
    const fin = new AbortController()
    const on = (tipo, fn, op) => canvas.addEventListener(tipo, fn, { ...op, signal: fin.signal })
    on('pointerdown', (e) => {
      if (e.button) return
      canvas.setPointerCapture(e.pointerId)
      const q = donde(e)
      dedos.set(e.pointerId, q)
      clearTimeout(largo)
      gesto = { ...q, x: cam.x, z: cam.z, movido: dedos.size > 1, abertura: 0 }
      if (dedos.size === 2) gesto.abertura = separacion()
      else if (e.pointerType !== 'mouse')
        largo = setTimeout(() => {
          if (!gesto || gesto.movido) return
          gesto.movido = true
          señalar(q)
        }, 480)
    })
    on('pointermove', (e) => {
      const q = donde(e)
      if (!dedos.has(e.pointerId)) {
        const l = alfiler(q)
        const { x, z } = aMapa(q.px, q.py)
        canvas.style.cursor = l ? 'pointer' : jugable(x, z) ? 'crosshair' : 'not-allowed'
        if (l !== encima) {
          encima = l
          pedir()
        }
        return
      }
      dedos.set(e.pointerId, q)
      if (dedos.size === 2) {
        const n = separacion()
        const [a, b] = [...dedos.values()]
        zoom(n / (gesto.abertura || n), (a.px + b.px) / 2, (a.py + b.py) / 2)
        gesto.abertura = n
        return
      }
      if (!gesto || (!gesto.movido && Math.hypot(q.px - gesto.px, q.py - gesto.py) < 7)) return
      gesto.movido = true
      clearTimeout(largo)
      cam.x = gesto.x - (q.px - gesto.px) / cam.s
      cam.z = gesto.z - (q.py - gesto.py) / cam.s
      encuadrar()
    })
    const soltar = (e) => {
      clearTimeout(largo)
      const toque = gesto && !gesto.movido && e.type === 'pointerup' && dedos.has(e.pointerId)
      dedos.delete(e.pointerId)
      // Al levantar un dedo de una pinza, seguir arrastrando con el otro.
      const resto = [...dedos.values()][0]
      gesto = resto ? { ...resto, x: cam.x, z: cam.z, movido: true } : null
      if (toque) elegir(donde(e))
    }
    on('pointerup', soltar)
    on('pointercancel', soltar)
    on('contextmenu', (e) => {
      e.preventDefault()
      if (!tactil) señalar(donde(e))
    })
    on(
      'wheel',
      (e) => {
        e.preventDefault()
        const q = donde(e)
        zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016)), q.px, q.py)
      },
      { passive: false },
    )
    api.current = {
      zoom,
      pedir,
      resaltar(l) {
        encima = l
        pedir()
      },
    }
    document.fonts.ready.then(pedir)
    return () => {
      fin.abort()
      obs.disconnect()
      cancelAnimationFrame(cuadro)
      clearTimeout(reloj)
      clearTimeout(largo)
      canvas.width = 0
      canvas.height = 0
    }
  }, [])
  useEffect(() => api.current?.pedir(), [marcador, lugar])

  return (
    <section className="mapa" role="dialog" aria-modal="true" aria-label="Mapa de Oruro">
      <div className="mapa-plano">
        <canvas ref={lienzo} aria-label="Plano de la zona jugable" />
        <p className={'mapa-ayuda' + (aviso ? ' fuera' : '')} role="status">
          {aviso ? 'Fuera de la zona jugable' : AYUDA}
        </p>
        <button className="hud-boton cerrar" aria-label="Cerrar mapa" onClick={cerrar} autoFocus>
          <X />
        </button>
        <div className="mapa-zoom">
          <button aria-label="Acercar mapa" onClick={() => api.current.zoom(1.5)}>
            <Plus />
          </button>
          <button aria-label="Alejar mapa" onClick={() => api.current.zoom(1 / 1.5)}>
            <Minus />
          </button>
        </div>
        <a
          className="mapa-credito"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          © OpenStreetMap
        </a>
      </div>
      <nav className="mapa-lista" aria-label="Lugares de interés" ref={lista}>
        {CATEGORIAS.map((c) => {
          const Icono = ICONOS[c.id]
          return (
            <div key={c.id}>
              <h3>{c.nombre}</h3>
              {c.lugares.map((dato, i) => {
                const l = LUGARES.find((x) => x.nombre === dato.nombre)
                return (
                  <button
                    key={l.nombre}
                    data-icono={i ? undefined : c.id}
                    aria-current={l === lugar ? 'location' : undefined}
                    onClick={() => viajar({ lugar: l })}
                    onPointerEnter={() => api.current?.resaltar(l)}
                    onPointerLeave={() => api.current?.resaltar(null)}
                  >
                    <Icono />
                    {l.nombre}
                  </button>
                )
              })}
            </div>
          )
        })}
      </nav>
    </section>
  )
}
