import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ChevronLeft, ChevronRight, Scan, Footprints, Images } from 'lucide-react'
import { line, stops, pad, km, count, total, distance } from './route.js'
import streets from './streets.json'

const ink = ['#e4ddcf', '#bad7b0', '#d9d1c5', '#b4ada3', '#faf8f3', '#fffefa', '#fffefa']
const dims = [0, 0, 0, 1, 1.5, 4, 7]
const features = streets.map(([type, name, p]) => {
  const x = p.map((pt) => pt[0]),
    y = p.map((pt) => pt[1])
  return {
    type,
    name,
    p,
    minX: Math.min(...x),
    minY: Math.min(...y),
    maxX: Math.max(...x),
    maxY: Math.max(...y),
  }
})
// Render the OpenStreetMap extract locally. Labels are placed in world coordinates
// before tiling so text and spacing stay consistent across tile boundaries.
const labels = new Map()
function getLabels(z) {
  if (labels.has(z)) return labels.get(z)
  const ratio = 2 ** (z - 19)
  const chosen = []
  const minSize = z > 16 ? 55 : 46
  for (const { name, p, type } of [...features].reverse()) {
    if (!name || (type !== 6 && z < 15) || (type === 1 && z < 16)) continue
    let [x, y] = p[0],
      [u, v] = p.at(-1)
    if (type === 1) {
      x = u = p.reduce((s, pt) => s + pt[0], 0) / p.length
      y = v = p.reduce((s, pt) => s + pt[1], 0) / p.length
    }
    const a = ((x + u) * ratio) / 2,
      b = ((y + v) * ratio) / 2
    let deg = Math.atan2(v - y, u - x)
    if (deg > Math.PI / 2) deg -= Math.PI
    if (deg < -Math.PI / 2) deg += Math.PI
    if (
      chosen.some(
        (l) =>
          Math.hypot(l.a - a, l.b - b) <
          (l.name === name ? 275 : Math.max(minSize, (l.name.length + name.length) * 3.05)),
      )
    )
      continue
    chosen.push({ a, b, name, deg, type })
  }
  labels.set(z, chosen)
  return chosen
}
const Streets = L.GridLayer.extend({
  createTile({ x, y, z }) {
    const canvas = document.createElement('canvas')
    const dpr = Math.min(devicePixelRatio, 2)
    canvas.width = canvas.height = 256 * dpr
    const ctx = canvas.getContext('2d'),
      scale = 2 ** (z - 19)
    ctx.scale(dpr, dpr)
    ctx.fillStyle = '#ece7de'
    ctx.fillRect(0, 0, 256, 256)
    ctx.lineJoin = ctx.lineCap = 'round'
    const left = x * 256,
      top = y * 256
    for (const { minX, maxX, minY, maxY, type, p } of features) {
      if (
        minX * scale > left + 280 ||
        minY * scale > top + 280 ||
        maxX * scale < left - 24 ||
        maxY * scale < top - 24
      )
        continue
      ctx.beginPath()
      for (const [a, b] of p) ctx.lineTo(a * scale - left, b * scale - top)
      if (type < 3) {
        ctx.fillStyle = ink[type]
        ctx.fill()
      } else {
        ctx.lineWidth = Math.min(44, dims[type] * 2 ** ((z - 16) * 0.7))
        ctx.strokeStyle = ink[type]
        if (type === 3) ctx.setLineDash([4, 3])
        ctx.stroke()
        if (type === 3) ctx.setLineDash([])
      }
    }
    if (!this.options.mini)
      for (const { a, b, name, deg, type } of getLabels(z)) {
        if (a < left - 130 || b < top - 130 || a > left + 386 || b > top + 386) continue
        ctx.save()
        ctx.translate(a - left, b - top)
        ctx.rotate(deg)
        ctx.textAlign = 'center'
        ctx.font = (type === 6 ? 'bold ' : '') + Math.min(14, z - 5) + 'px Arial'
        ctx.lineWidth = 3
        ctx.strokeStyle = '#f8f7f4'
        ctx.strokeText(name, 0, 3)
        ctx.fillStyle = type === 1 ? '#406441' : '#706d67'
        ctx.fillText(name, 0, 3)
        ctx.restore()
      }
    return canvas
  },
})
const credit =
  '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'

export default function RouteMap({ index, go, change, mini = false, timer, running }) {
  const host = useRef(null),
    state = useRef(null)
  const [focused, setFocused] = useState(false)
  const current = stops[index]
  function overview() {
    const { map } = state.current
    const padding = mini ? [18, 17] : [34, 40]
    map.fitBounds(line, { padding, animate: false })
    setFocused(false)
  }
  useEffect(() => {
    const map = L.map(host.current, {
      dragging: !mini,
      touchZoom: !mini,
      scrollWheelZoom: !mini,
      doubleClickZoom: !mini,
      boxZoom: !mini,
      keyboard: !mini,
      zoomControl: false,
      zoomSnap: 0.25,
      minZoom: 12,
      maxZoom: 19,
      maxBounds: [
        [-17.976, -67.126],
        [-17.95, -67.099],
      ],
      attributionControl: false,
    })
    if (!mini) {
      L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map)
      L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map)
      L.control.attribution({ prefix: false }).addTo(map).addAttribution(credit)
    }
    new Streets({ mini }).addTo(map)
    L.polyline(line, { weight: mini ? 5 : 9, color: '#fff', opacity: 0.94 }).addTo(map)
    L.polyline(line, { weight: mini ? 3 : 5, color: '#ce4331' }).addTo(map)
    const trail = L.polyline([], { weight: mini ? 3 : 5, color: '#762322' }).addTo(map)
    const pins = mini
      ? []
      : stops.map((s, i) => {
          const marker = L.marker(s.coord, {
            title: s.name,
            alt: s.name,
            icon: L.divIcon({ className: 'pin', html: String(i + 1), iconSize: [28, 28] }),
          })
          marker.on('click', () => go(i))
          marker.bindTooltip(s.name, { direction: 'top', offset: [0, -16] })
          return marker.addTo(map)
        })
    const point = L.circleMarker(current.coord, {
      color: mini ? '#fff' : '#15120d',
      weight: 3,
      fillColor: mini ? '#15120d' : '#ffcb54',
      fillOpacity: 1,
      radius: 7,
      interactive: false,
    }).addTo(map)
    state.current = { map, pins, trail, point }
    map.on('zoomend', () => map.getContainer().classList.toggle('far', map.getZoom() < 15.4))
    overview()
    const obs = new ResizeObserver(() => {
      map.invalidateSize()
      overview()
    })
    obs.observe(host.current)
    return () => {
      obs.disconnect()
      map.remove()
    }
  }, [mini])
  useEffect(() => {
    const { map, pins, point, trail } = state.current
    point?.setLatLng(current.coord)
    trail.setLatLngs(line.slice(0, current.vertex + 1))
    pins.forEach((pin, i) => {
      pin.getElement().classList.toggle('active', i === index)
      pin.getElement().setAttribute('aria-label', i + 1 + '. ' + stops[i].name)
      pin.setZIndexOffset(i === index ? 1000 : 0)
    })
    if (!mini && (focused || !map.getBounds().pad(-0.08).contains(current.coord)))
      map.setView(current.coord, Math.max(17, map.getZoom()))
    if (!mini) document.querySelector('.stops [aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [index, focused, mini])
  useEffect(() => {
    if (!running || index === count - 1) return
    const { map, point, trail } = state.current
    const indicator = document.querySelector('.countdown circle')
    const start = current.vertex,
      end = stops[index + 1].vertex
    const lengths = line.slice(start, end).map((p, i) => distance(p, line[start + i + 1]))
    const length = lengths.reduce((sum, value) => sum + value, 0)
    const tick = () => {
      // The ring and both maps share the same clock, including time spent on pause.
      const fraction = indicator?.getAnimations()[0]?.effect.getComputedTiming().progress || 0
      let remaining = length * fraction,
        i = start
      while (i < end - 1 && remaining > lengths[i - start]) remaining -= lengths[i++ - start]
      const at = line[i].map((v, n) => v + ((line[i + 1][n] - v) * remaining) / lengths[i - start])
      point.setLatLng(at)
      trail.setLatLngs([...line.slice(0, i + 1), at])
      if (!mini && !map.getBounds().pad(-0.08).contains(at)) map.panTo(at)
    }
    const timerId = setInterval(tick, 65)
    return () => clearInterval(timerId)
  }, [index, current, mini, running])
  const board = <div className="map-host" ref={host} aria-label="Mapa del centro de Oruro" />
  if (mini)
    return (
      <>
        {board}
        <small>© OpenStreetMap</small>
      </>
    )
  return (
    <div className="route-map">
      <div className="map-board">
        {board}
        <div className="map-buttons">
          <button className="fit" onClick={overview}>
            <Scan /> Ruta completa
          </button>
          {timer}
        </div>
      </div>
      <aside>
        <div className="map-title">
          <Intro total={total} />
          <h2>Mapa del recorrido</h2>
        </div>
        <div className="stops">
          {stops.map((s, i) => (
            <button
              key={i}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                setFocused(true)
                go(i)
              }}
            >
              <b>{pad(i + 1)}</b>
              <span>{s.name}</span>
              <small>{km(s.meter)}</small>
            </button>
          ))}
        </div>
        <div className="map-detail">
          <div className="which">
            <button aria-label="Anterior" disabled={!index} onClick={() => go(index - 1)}>
              <ChevronLeft />
            </button>
            <select
              key={index}
              aria-label="Elegir parada"
              value={index}
              onChange={(e) => go(Number(e.target.value))}
            >
              {stops.map((s, i) => (
                <option key={i} value={i}>
                  {pad(i + 1)} · {s.name}
                </option>
              ))}
            </select>
            <button aria-label="Siguiente" disabled={index === count - 1} onClick={() => go(index + 1)}>
              <ChevronRight />
            </button>
          </div>
          <p>{current.description}</p>
          <div className="actions">
            <button className="primary" onClick={() => change('paseo')}>
              <Footprints />
              Caminar aquí
            </button>
            <button className="secondary" onClick={() => change('recorrido')}>
              <Images />
              Ver escena
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}
function Intro({ total }) {
  return (
    <small>
      {count} PARADAS · {km(total)} APROX.
    </small>
  )
}
