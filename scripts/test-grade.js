import { puntoAvaroa, puenteTopater, accesosAvaroa, retiroAvaroa, arranqueAvaroa } from '../src/world/pisoAvaroa.js'
import { pisoConchupata, puntoFaro, gradasFaro, terraza, explanada } from '../src/world/pisoConchupata.js'
import { puntoGrada, pisoMontesinos, largoGradas } from '../src/world/pisoMontesinos.js'
import { puntoPresidente, pisoPresidente, primero, ultimo } from '../src/world/pisoPresidente.js'
import { baseCuesta, seccionCuesta, seccionesCuesta } from '../src/world/pisoCuesta.js'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gradedPavement, divideGrade, altitude, alzaCuestas, alzaHospital, uphill, nivelarPredio, asentarPredio } from '../src/world/grade.js'
import { gradasCerro, pisoGradas } from '../src/world/pisoGradas.js'

// Continuidad y orientación del pavimento al cruzar Montes y Petot.
const pavement = gradedPavement()
const { position, uv, normal } = pavement.attributes
let area = 0,
  maxDelta = 0
for (let i = 0; i < pavement.index.count; i += 3) {
  const vertices = [0, 1, 2].map((k) => {
    const idx = pavement.index.getX(i + k)
    const x = position.getX(idx),
      z = position.getZ(idx)
    assert.ok(Math.abs(uv.getX(idx) - (x + 2400) / 3600) < 1e-6)
    assert.ok(Math.abs(uv.getY(idx) - (2500 - z) / 3600) < 1e-6)
    assert.ok(normal.getY(idx) > 0.999)
    return [x, z]
  })
  const [[x0, z0], [x1, z1], [x2, z2]] = vertices
  const signed = (x2 - x0) * (z1 - z0) - (x1 - x0) * (z2 - z0)
  assert.ok(signed > 0)
  area += signed * 0.5
  const mean = vertices.reduce((sum, q) => sum + altitude(...q), 0) / 3
  const center = altitude((x0 + x1 + x2) / 3, (z0 + z1 + z2) / 3)
  maxDelta = Math.max(maxDelta, Math.abs(mean - center))
}
assert.ok(Math.abs(area - 3600 * 3600) < 1)
assert.ok(maxDelta < 3e-5)
assert.ok(altitude(-1300, 1050) > altitude(-1050, 1130))
assert.equal(altitude(-1480, 1180) > altitude(-1300, 1130), true)
// Las esquinas medidas en el levantamiento de drenaje. Los únicos puntos
// alejados quedan sobre el canal del cerro, al norte de Rodríguez.
const control = readFileSync(new URL('./relieve-control.csv', import.meta.url), 'utf8').trim().split('\n').slice(1)
  .map((fila) => fila.split(',')).filter(([, , , z]) => +z > 300)
const errores = control.map(([, , x, z, cota]) => Math.abs(altitude(+x, +z) - cota)).sort((a, b) => a - b)
assert.ok(control.length > 70)
assert.ok(errores[errores.length >> 1] < 0.2 && errores[Math.floor(errores.length * 0.9)] < 0.5 && errores.at(-1) < 1.3)
// La loma de Aldana, La Plata y Soria Galvarro sigue las cotas de cámara de
// Street View sin mover la ruta, y la manzana del hospital sube en bloque.
const loma = readFileSync(new URL('./relieve-cuestas.csv', import.meta.url), 'utf8').trim().split('\n').slice(1)
  .map((fila) => fila.split(',').map(Number)).filter(([x, z]) => x > -1240 && x < -800 && z > 1400 && z < 1760)
const desvios = loma.map(([x, z, cota]) => Math.abs(altitude(x, z) - cota)).sort((a, b) => a - b)
assert.ok(loma.length > 100 && desvios[Math.floor(desvios.length * .9)] < 1 && desvios.at(-1) < 2.5)
for (const p of [[-915, 1170], [-1341, 1050], [-1430, 930], [-1050, 1130], [-787, 710], [-560, 900], [-1000, 1300]]) assert.equal(alzaCuestas(...p), 0)
for (const p of [[-963, 1799], [-865, 1816], [-890, 1929], [-897, 1963], [-996, 1957], [-834, 1941], [-888, 1981], [-920, 1880]])
  assert.ok(Math.abs(alzaCuestas(...p) - alzaHospital) < 1e-5)
// La Ranchería ya no es llana. Se sube desde la 6 de Octubre hasta La
// Plata y el cerro, y de La Paz a Soria la plaza gana unos dos metros.
const cruces = [[-446, 520], [-680.44, 511.32], [-737.32, 523.92], [-801.96, 527.85], [-849.41, 527.93], [-890.93, 527.96]]
cruces.reduce((antes, cruce) => {
  assert.ok(altitude(...cruce) > antes + 0.3)
  return altitude(...cruce)
}, -1)
assert.ok(altitude(-728, 550) - altitude(-678, 545) > 1.6)
assert.ok(altitude(-806.69, 588.49) > 9.5 && altitude(-867.4, 596.72) > 18)
assert.ok(altitude(-802.72, 770.07) > altitude(-808.39, 667.65) + 4) // cresta de Montesinos
assert.ok(altitude(-802.72, 770.07) > altitude(-815.2, 802.98) + 1)
// Las gradas del cerro no tienen saltos ni quedan bajo la calle.
for (const { punto, desde, hasta, remate, ancho } of gradasCerro)
  for (const d of [-ancho + 0.05, 0, ancho - 0.05]) {
    let previa = -Infinity
    for (let s = desde + 0.001; s < hasta + remate; s += 0.02) {
      const p = punto(s, d), lift = pisoGradas(...p), y = altitude(...p) + lift
      assert.ok(lift > 0 && lift < 1.9)
      assert.ok(previa === -Infinity || Math.abs(y - previa) < 0.03)
      previa = y
    }
    if (desde > 0) assert.equal(pisoGradas(...punto(desde - 0.1, d)), 0)
  }
for (const d of [-3, 0, 3]) {
  let previous = 0
  for (let j = 0; j <= 800; j++) {
    const [x,z] = puntoGrada(j * (largoGradas - 0.002) / 800 + 0.001, d)
    const lift = pisoMontesinos(x,z)
    const height = lift + altitude(x,z)
    assert.ok(lift > 0)
    // El costado sigue la leve inclinación transversal de la calle.
    assert.ok(height >= previous - (d ? 0.01 : 1e-5))
    assert.ok(j === 0 || height - previous < 0.055)
    previous = height
  }
  assert.equal(pisoMontesinos(...puntoGrada(largoGradas + 0.1, d)), 0)
  assert.equal(pisoMontesinos(...puntoGrada(-0.1, d)), 0)
}
assert.equal(pisoMontesinos(...puntoGrada(26, 4.1)), 0)
// Los dos pasos junto al jardín conectan Caro con Montesinos. La
// pendiente de la calle no debe producir escalones en los descansos.
for (const d of [-2.47, 2.47]) {
  let previous = 0
  for (let s = primero + 0.001; s < ultimo; s += 0.02) {
    const p = puntoPresidente(s,d)
    const lift = pisoPresidente(...p)
    const y = altitude(...p) + lift
    assert.ok(lift > 0 && y >= previous - 0.003)
    assert.ok(!previous || y - previous < 0.008)
    previous = y
  }
  assert.ok(previous > 20)
  assert.equal(pisoPresidente(...puntoPresidente(primero - 0.1,d)), 0)
  assert.equal(pisoPresidente(...puntoPresidente(ultimo + 0.1,d)), 0)
}
// Las huellas de ambos flancos terminan en el mismo descanso. La
// plataforma completa está nivelada, incluso en los bordes de la loma.
const cotaFaro=(s,d)=>{
  const punto=puntoFaro(s,d)
  return altitude(...punto)+pisoConchupata(...punto)
}
for(let s=-9.2;s<8.8;s+=.37)for(let d=-11.1;d<9.6;d+=.34)
  assert.ok(Math.abs(cotaFaro(s,d)-terraza)<1e-6)
const { oeste, este, izquierda, derecha }=gradasFaro
for(const [a,b] of [[oeste,izquierda],[este,derecha]]){
  let t=explanada
  for(let j=0;j<=400;j++){
    const h=cotaFaro(a+(b-a)*j/400,10.61)
    assert.ok(h>=t-1e-6 && h-t<.014)
    t=h
  }
  assert.ok(Math.abs(t-terraza)<1e-6)
}
for(let s=-45;s<=4;s+=.153)
  assert.ok(Math.abs(cotaFaro(s,13.1)-explanada)<1e-6)
assert.equal(pisoConchupata(-787,710),0)
// A la misma altura de la calle, Herrera conserva su rasante y La
// Plata pasa hasta tres metros por encima. No debe haber un corte
// en el pie, en la cresta ni al enlazar con el costado del Faro.
for (const f of [.091,.5,.921]) {
  let previa=0
  for (let d=seccionesCuesta[0][0]+.001; d<seccionesCuesta.at(-1)[0]; d+=.046) {
    const [,a,b]=seccionCuesta(d)
    const x=baseCuesta[0]+a+(b-a)*f,z=baseCuesta[1]+d
    const nivel=pisoConchupata(x,z)
    assert.ok(nivel>0 && Math.abs(nivel-previa)<.151)
    previa=nivel
  }
  assert.ok(previa<.17)
}
assert.ok(pisoConchupata(-794.2,716.673)>2.5)
assert.equal(pisoConchupata(-782.39,713.44),0)
// El arco de Topáter es simétrico pese a la pendiente de La Plata.
// Verificar el recorrido completo desde ambos arranques y los accesos.
function cotaAvaroa(s,d) {
  const p=puntoAvaroa(s,d)
  return altitude(...p)+pisoConchupata(...p)
}
const {s:centro,d:eje,flecha,extremo}=puenteTopater
const piePuente=cotaAvaroa(centro,eje-extremo)
for (const lado of [-1,1]) {
  let h=piePuente
  for (let i=0;i<=320;i++){
    const y=cotaAvaroa(centro,eje+lado*extremo*(1-i/320))
    assert.ok(y>=h-1e-6 && y-h<.01)
    h=y
  }
  assert.ok(Math.abs(h-piePuente-flecha)<1e-6)
}
for (const [a,b] of accesosAvaroa) {
  const d=(a+b)/2
  let h=cotaAvaroa(arranqueAvaroa+.015,d)
  const pie=h
  for(let s=arranqueAvaroa;s>retiroAvaroa-.054;s-=.031){
    const y=cotaAvaroa(s,d)
    assert.ok(y>=h-.002 && y-h<.014)
    h=y
  }
  assert.ok(h-pie>.84 && h-pie<1.01)
}
// Dos fachadas de un mismo inmueble desde Herrera hasta Soria.
// La cota dibujada más el desplazamiento del shader debe dar la
// misma altura absoluta en los dinteles y sobre la cornisa.
const cota = altitude(-733.25, 704)
for (const [x, z] of [[-750.11, 706], [-734, 704.6], [-726.73, 701.4], [-728, 686.6]]) {
  const muro = [x, 6.77, z]
  // Cuesta arriba la transición se alarga con el desnivel del solar.
  const nivelado = Math.max(2.5, 0.64 + altitude(x, z) - cota)
  assert.ok(nivelado < 4)
  for (let k = 0; k <= 160; k++) muro.push(x, k / 20, z)
  nivelarPredio(cota, muro, 3)
  assert.equal(muro[1], 6.77)
  for (let k = 0; k <= 160; k++) {
    const i = 4 + 3 * k
    if (k <= 3) assert.equal(muro[i], k / 20)
    if (k) assert.ok(muro[i] > muro[i - 3])
    if (k / 20 >= nivelado) assert.ok(Math.abs(muro[i] + altitude(x, z) - cota - k / 20) < 1e-8)
  }
}
// Una casa corriente sigue la acera hasta el dintel y va a nivel desde la
// primera losa. En una calle casi llana no se toca.
for (const [x, z, u, v, giro] of [[-770, 526, -1, 0, true], [-460, 520, 1, 0, false]]) {
  const lote = { x, z, u, v, width: 12, h: 10.2 }
  const p = [], i = []
  for (const s of [-6, 6]) for (const y of [0, 2.4, 3.4, 10.2]) p.push(x + u * s, y, z + v * s)
  for (const k of [0, 1, 2]) i.push(k, k + 4, k + 5, k, k + 5, k + 1)
  const antes = p.slice()
  asentarPredio([{ p, i }], [[0, 0]], lote)
  const alto = (k) => p[3 * k + 1] + altitude(p[3 * k], p[3 * k + 2])
  assert.equal(p[1], antes[1])
  assert.equal(p[4], antes[4])
  assert.equal(giro, Math.abs(altitude(x + 6 * u, z) - altitude(x - 6 * u, z)) > 0.3)
  if (giro) for (const k of [2, 3]) assert.ok(Math.abs(alto(k) - alto(k + 4)) < 0.05)
  else assert.deepEqual(p.slice(0, 24), antes)
}
// Las dos cuestas medidas en las panorámicas suben sin saltos y a nivel de lado a lado.
for (const [nombre, x, z, a, b, tope] of [['San Felipe', -1056, 1775.8, -982, 1788.2, 0.125], ['Presidente Montes', -1213, 1671, -1237, 1736, 0.21]]) {
  const L = Math.hypot(a - x, b - z), u = (a - x) / L, v = (b - z) / L
  for (let s = 0; s + 6 <= L; s += 3) {
    const h = (q, d = 0) => altitude(x + u * q - v * d, z + v * q + u * d)
    assert.ok(Math.abs(h(s + 6) - h(s)) / 6 < tope, `${nombre} da un salto a ${s} m`)
    assert.ok(Math.abs(h(s, 3) - h(s, -3)) / 6 < 0.08, `${nombre} se ladea a ${s} m`)
  }
}
const p = [-915, 0.126, 1170, -1341, 0.126, 1050, -1460, 0.126, 1131]
const rgb = [0, 0, 1, 1, 0, 0, 0, 1, 0]
const tex = [0, 0, 1, 0, 0, 1]
const faces = [0, 1, 2]
divideGrade(p, faces, tex, rgb)
assert.ok(faces.length > 9)
for (let j = 0; j < faces.length; j += 3) {
  const ts = faces.slice(j, j + 3).map((i) => {
    assert.equal(tex[i * 2], rgb[i * 3])
    assert.equal(tex[i * 2 + 1], rgb[i * 3 + 1])
    return uphill(p[i * 3], p[i * 3 + 2])
  })
  for (const edge of [0, 368])
    assert.ok(Math.min(...ts) >= edge - 1e-6 || Math.max(...ts) <= edge + 1e-6)
}
console.log({ triangles: pavement.index.count / 3, area, maxDelta })
pavement.dispose()
