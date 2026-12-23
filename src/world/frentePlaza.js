import { RIM } from './bordePlaza'

// El cuarto costado de la plaza, visto desde el jardín. Misma base local
// que plaza.js. +u va a La Plata y +v hacia Sucre.
export function plazaPoint(u, v) {
  return [
    -105770 * 0.00959 + u * Math.cos(0.3) - v * Math.sin(0.3),
    111195 * 0.01082 + u * Math.sin(0.3) + v * Math.cos(0.3),
  ]
}

const inicioPlaza = plazaPoint(...RIM[0])
export const esPlaza = ([[x, z]]) => x === inicioPlaza[0] && z === inicioPlaza[1]

// El buffer de la calle ordinaria dejaba sólo 5,90 m entre bordillos y
// una segunda acera encima de la plaza. Abrir el carril y la batería de
// estacionamiento a la vez que las ochavas, sin cambiar el eje de la Entrada.
export function frentePlaza(ring) {
  const [x, z] = ring[0]
  if (x === -1033.91 && z === 1156.96) return RIM.map(([u, v]) => plazaPoint(u, v))
  if (x === -1064.07 && z === 1243.59)
    return [
      plazaPoint(-35.71, 55.55),
      plazaPoint(-32, 51.65),
      plazaPoint(43.7, 51.65),
      plazaPoint(46.3, 54.22),
      ...ring.slice(4),
    ]
  if (x === -1063.07 && z === 1245.23)
    return [
      plazaPoint(-34.15, 55.9),
      plazaPoint(-31.55, 53.3),
      plazaPoint(-20.5, 53.3),
      plazaPoint(43.05, 53.3),
      plazaPoint(44.78, 55.03),
      ...ring.slice(4),
    ]
  return ring
}

export const plazaParking = {
  start: -27.9, step: 2.84, count: 23, angle: 0.29, gaps: [3, 7, 8, 13, 19, 21],
}

// Ancho, alzado, altura de cornisa y revoque. Orden de lectura de la fachada.
const alcaldia = 0xecd4ae, gris = 0x9ba6a4
const row = (width, name, h, color) => ({
  width, plaza: name, h, color, roof: 'flat', plainRoof: true,
})
const plots = new Map([
  [plazaPoint(-34.15, 55.9).join(), [row(1, 'viva', 11.75, gris)]],
  [plazaPoint(-31.55, 53.3).join(), [row(1, 'eden', 11.75, gris)]],
  [plazaPoint(-20.5, 53.3).join(), [
    row(24.7, 'alcaldia', 12.2, alcaldia),
    row(1.76, 'reja', 4.1, 0xb58d58),
    row(22.49, 'luzio', 11.68, 0xe6e1d9),
    row(14.6, 'palais', 15.27, 0xe6aa87),
  ]],
  [plazaPoint(43.05, 53.3).join(), [row(1, 'ochava', 12.2, alcaldia)]],
  ['-1091.52,1323.91', [
    row(19.1, 'edenMontes', 11.75, gris),
    row(18.9, 'lobby', 23.4, 0xafd0c3),
    row(13.4, 'casona', 8.13, 0xe0bba0),
    row(9.1, 'casona', 6.83, 0xb9c2b4),
    row(11, 'banco', 13.9, 0xd8ceba),
    row(10, 'casona', 7.6, 0xe5c395),
  ]],
])
export function plazaPlots(x, z) {
  return plots.get(x + ',' + z)
}

// Las plazas en batería se pintan de ámbar y el borde del carril en blanco. Bajo el motor
// de cada coche queda su mancha de aceite: poner(a lo largo, hacia el bordillo, ancho, largo).
export const AMBAR = 0xd2a14e
export function goteo(poner, semilla) {
  const azar = (k) => Math.abs(Math.sin(semilla * 12.9898 + k * 78.233) * 43758.5453) % 1
  if (azar(1) < 0.72) poner(azar(2) * 0.7 - 0.35, azar(3) * 0.8 - 0.4, 0.6 + 0.6 * azar(4), 0.7 + 0.9 * azar(5))
}

// Los bordillos y las líneas de estacionamiento usan el mismo sistema que
// los coches. El hueco intermedio coincide con la salida hacia la fuente.
export function pintarPlaza(stamp) {
  const {start,step,count,angle}=plazaParking
  const mark = (id,u,v,w,h,color,turn=0)=>{
    const [x,z]=plazaPoint(u,v)
    stamp(id,x,z,turn-.3,w,h,color)
  }
  for(let j=0;j<=count;j++){
    const u=start+(j-.5)*step
    mark(j%4,u,41.83,.1,5.08,AMBAR,angle)
    if(j===count)continue
    mark(j%4,u+step/2+.717,44.26,.1,2.318,0xe6dec1,Math.PI/2)
    goteo((a,b,w,h)=>mark(8,u+step/2+a,41-b,w,h,0xffffff,Math.PI/2),j)
  }
  // Dos pasos por esquina. La última franja queda delante del rebaje,
  // sin invadir la cuneta, las plazas en batería ni las columnas.
  for (const [u, desde, hasta] of [
    [-31.2, -51.15, -38.7], [46.05, -51.7, -39.5],
    [-31.2, 38.1, 50.1], [40.15, 39.65, 50.1],
  ]) {
    const n = Math.round((hasta - desde) / 0.87)
    for (let i = 0; i <= n; i++)
      mark(i % 4, u, desde + (hasta - desde) * i / n, 0.45, 2.36, 0xeee5d8, Math.PI / 2)
  }
  for (const [v, desde, hasta] of [
    [-37.4, -42.96, -32.85], [36.52, -44.54, -32.68],
    [-38.1, 47.48, 59.68], [36.42, 43.96, 56.02],
  ]) {
    const n = Math.round((hasta - desde) / 0.87)
    for (let i = 0; i <= n; i++)
      mark(i % 4, desde + (hasta - desde) * i / n, v, 0.45, 2.36, 0xeee5d8)
  }
  for(const u of [-26.8,-3,21,35.2])mark(7,u,50.49,.447,.867,0xb3aca4,Math.PI/2)
  for (const [u, v, giro] of [
    [-27.75, -40.22, Math.PI / 2], [41.2, -40.73, Math.PI / 2],
    [-33.76, -33.95, 0], [-33.76, 33.28, 0],
    [48.48, -33.5, 0.052], [45.1, 32.42, 0.052],
  ]) mark(7, u, v, 0.38, 0.91, 0x968f86, giro)
  mark(6,-16.31,46.15,1.02,1.02,0xe8e4dc)
}
