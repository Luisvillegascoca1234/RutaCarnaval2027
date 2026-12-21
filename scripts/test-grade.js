import { puntoAvaroa, puenteTopater, accesosAvaroa, retiroAvaroa, arranqueAvaroa } from '../src/world/pisoAvaroa.js'
import { pisoConchupata, puntoFaro, gradasFaro, terraza, explanada } from '../src/world/pisoConchupata.js'
import { puntoGrada, pisoMontesinos, largoGradas } from '../src/world/pisoMontesinos.js'
import { puntoPresidente, pisoPresidente, primero, ultimo } from '../src/world/pisoPresidente.js'
import { baseCuesta, seccionCuesta, seccionesCuesta } from '../src/world/pisoCuesta.js'
import assert from 'node:assert/strict'
import { gradedPavement, divideGrade, altitude, uphill, nivelarPredio } from '../src/world/grade.js'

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
assert.ok(maxDelta < 1e-5)
assert.ok(altitude(-1300, 1050) > altitude(-1050, 1130))
assert.ok(altitude(-990, 1180) === 0)
assert.equal(altitude(-718, 838), 0) // Caro al este de Soria
assert.equal(altitude(-714, 776), 0)
assert.equal(altitude(-726, 555), 0) // la Ranchería permanece llana
assert.ok(altitude(-803, 770) > 7.5)
assert.ok(altitude(-803, 770) > altitude(-815, 803))
for (const d of [-3, 0, 3]) {
  let previous = 0
  for (let j = 0; j <= 800; j++) {
    const [x,z] = puntoGrada(j * (largoGradas - 0.002) / 800 + 0.001, d)
    const lift = pisoMontesinos(x,z)
    const height = lift + altitude(x,z)
    assert.ok(lift > 0)
    assert.ok(height >= previous - 1e-5)
    assert.ok(j === 0 || height - previous < 0.04)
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
    assert.ok(lift > 0 && y >= previous - 1e-5)
    assert.ok(!previous || y - previous < 0.007)
    previous = y
  }
  assert.ok(previous > 7)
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
for(let s=-45;s<=13;s+=.153)
  assert.ok(Math.abs(cotaFaro(s,13.1)-explanada)<1e-6)
assert.equal(pisoConchupata(-787,710),0)
// A la misma altura de la calle, Herrera conserva su rasante y La
// Plata pasa tres a cuatro metros por encima. No debe haber un corte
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
assert.ok(pisoConchupata(-794.2,716.673)>4)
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
    assert.ok(y>=h-1e-6 && y-h<.014)
    h=y
  }
  assert.ok(h-pie>.91 && h-pie<1.01)
}
// Dos fachadas de un mismo inmueble desde Herrera hasta Soria.
// La cota dibujada más el desplazamiento del shader debe dar la
// misma altura absoluta en los dinteles y sobre la cornisa.
const cota = altitude(-733.25, 704)
for (const [x, z] of [[-750.11, 706], [-734, 704.6], [-726.73, 701.4], [-728, 686.6]]) {
  const muro = [x, 6.77, z]
  for (let k = 0; k <= 160; k++) muro.push(x, k / 20, z)
  nivelarPredio(cota, muro, 3)
  assert.equal(muro[1], 6.77)
  for (let k = 0; k <= 160; k++) {
    const i = 4 + 3 * k
    if (k <= 3) assert.equal(muro[i], k / 20)
    if (k) assert.ok(muro[i] > muro[i - 3])
    if (k >= 50) assert.ok(Math.abs(muro[i] + altitude(x, z) - cota - k / 20) < 1e-8)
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
