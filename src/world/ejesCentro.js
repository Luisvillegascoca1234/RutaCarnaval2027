import { pisoPresidente } from './pisoPresidente'
import { enPlaya } from './playaEstacion'
import { enIngavi } from './octubreSurIngavi'
import { pisoConchupata } from './pisoConchupata'
import { pisoMontesinos } from './pisoMontesinos'
import { enUnion } from './pisoUnion'
import data from './startBlocks'
import { frentes } from './cuadras'
import { originalRing } from './lineaMunicipal'
import { avanceDelMuro, sinMedir } from './anchosMedidos'
import { sinMedirBolivar } from './anchosBolivar'
import { descontinuar, retiroContinuo } from './continuidad'

// Una misma referencia geométrica para la pintura, el arbolado, los
// postes, los peatones y los coches. s crece de norte a sur o de oeste
// a este. d se mide desde la línea municipal hacia la calzada.
const calles=new Map()
function nombre(s) {
  return s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(?:AVENIDA |AV\. |CALLE )/,'').replace('BACKOVIC','BAKOVIC')
}
for(const [name,tipo,p] of data.roads) {
  const id=nombre(name)
  if(!calles.has(id))calles.set(id,[])
  for(let i=1;i<p.length;i++) {
    const [x,z]=p[i-1], [a,b]=p[i]
    const L=Math.hypot(x-a,z-b)
    if(L>=.1)calles.get(id).push({x,z,L,dx:(a-x)/L,dz:(b-z)/L,tipo})
  }
}

function eje(calle,X,Z,nx,nz){
  let distancia=Infinity,ancho=0
  for(const {x,z,L,dx,dz} of calles.get(nombre(calle)) || []){
    if(Math.abs(dx*nx+dz*nz)>.28)continue
    const t=Math.max(0,Math.min(L,(X-x)*dx+(Z-z)*dz))
    const u=x+dx*t-X,v=z+dz*t-Z
    const d=Math.hypot(u,v)
    if(d>=distancia || u*nx+v*nz<.2)continue
    distancia=d
    ancho=u*nx+v*nz
  }
  return ancho
}

// Índice de aristas de bordillo (type === 0) para medir el ancho real
// de la acera frente a cada línea municipal (type === 1).
const celdaBordillo = (x, z) => Math.floor(x / 64) * 2048 + Math.floor(z / 64)
function indexarBordillos(lugar = p => p) {
  const bordillos = new Map()
  for (const [tipo, ...rings] of data.blocks) {
    if (tipo !== 0) continue
    for (const trazado of rings) {
      const fuente = originalRing(trazado), ring = trazado.map((p, i) => lugar(p, fuente[i]))
      let area = 0
      for (let i = 0; i < ring.length; i++) {
        const [x1, z1] = ring[i], [x2, z2] = ring[(i + 1) % ring.length]
        area += x1 * z2 - x2 * z1
      }
      const signo = area >= 0 ? 1 : -1
      for (let i = 0; i < ring.length; i++) {
        const [x1, z1] = ring[i], [x2, z2] = ring[(i + 1) % ring.length]
        const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz)
        if (L < 3) continue
        const ux = dx / L, uz = dz / L
        const knx = signo >= 0 ? uz : -uz, knz = signo >= 0 ? -ux : ux
        const arista = { x1, z1, ux, uz, knx, knz, L }
        const minX = Math.floor((Math.min(x1, x2) - 8) / 64)
        const maxX = Math.floor((Math.max(x1, x2) + 8) / 64)
        const minZ = Math.floor((Math.min(z1, z2) - 8) / 64)
        const maxZ = Math.floor((Math.max(z1, z2) + 8) / 64)
        for (let cx = minX; cx <= maxX; cx++) {
          for (let cz = minZ; cz <= maxZ; cz++) {
            const id = cx * 2048 + cz
            let lista = bordillos.get(id)
            if (!lista) {
              lista = []
              bordillos.set(id, lista)
            }
            lista.push(arista)
          }
        }
      }
    }
  }
  return bordillos
}
const bordillos = indexarBordillos()
const deshacer = (p, f, tipo) => sinMedir(sinMedirBolivar(descontinuar(p, f, tipo), f, tipo), f, tipo)
// Los mismos bordillos en el trazado previo a la medida de los anchos.
const bordillosPrevios = indexarBordillos((p, f) => deshacer(p, f, 0))

function anchoReal(mx, mz, nx, nz, indice = bordillos) {
  let mejor = Infinity
  for (const e of indice.get(celdaBordillo(mx, mz)) || []) {
    if (e.knx * nx + e.knz * nz < 0.94) continue
    const t = (mx - e.x1) * e.ux + (mz - e.z1) * e.uz
    if (t < -2 || t > e.L + 2) continue
    const d = (e.x1 + e.ux * t - mx) * nx + (e.z1 + e.uz * t - mz) * nz
    if (d > 1.1 && d < 4.5 && d < mejor) mejor = d
  }
  return mejor < Infinity ? mejor : 1.5
}

// Distancia del bordillo real a la línea de la banda en la abscisa s: 1,5 m en la
// acera nominal, menos donde es más estrecha y más donde se abre a lo largo.
export function pieDeAcera(t, s) {
  const [x, z] = t.punto(s)
  let cerca = Infinity
  for (const e of bordillos.get(celdaBordillo(x, z)) || []) {
    if (e.knx * t.nx + e.knz * t.nz < 0.94) continue
    const u = (x - e.x1) * e.ux + (z - e.z1) * e.uz
    const d = (e.x1 + e.ux * u - x) * t.nx + (e.z1 + e.uz * u - z) * t.nz
    if (u > -0.3 && u < e.L + 0.3 && d > 0.3 - (t.ensanche || 0) && d < 4.5 && Math.abs(d - t.anchoAcera) < Math.abs(cerca - t.anchoAcera)) cerca = d
  }
  return cerca < Infinity ? cerca : t.anchoAcera
}

// Calzada real de bordillo a bordillo frente a la abscisa s: centro medido desde la
// línea de la banda y mitad del ancho. El eje del mapa no siempre va por el medio.
// Sin bordillo enfrente, o con dos calzadas y mediana, valen los del mapa.
function corteCalzada(t, s) {
  const pie = pieDeAcera(t, s), [x, z] = t.punto(s)
  let lejos = Infinity
  for (const q of [0, 8, 16]) {
    const [a, b] = t.punto(s, q)
    for (const e of bordillos.get(celdaBordillo(a, b)) || []) {
      if (e.knx * t.nx + e.knz * t.nz > -0.94) continue
      const den = e.uz * t.nx - e.ux * t.nz
      const d = ((e.x1 - x) * e.uz - (e.z1 - z) * e.ux) / den
      const u = (x + t.nx * d - e.x1) * e.ux + (z + t.nz * d - e.z1) * e.uz
      if (u > -0.3 && u < e.L + 0.3 && d > pie + 2 && d < lejos) lejos = d
    }
  }
  const ancho = lejos - pie, mapa = 2 * t.semicalzada
  // Hasta 12,5 m es una sola calzada, aunque el eje del mapa vaya pegado a un lado.
  // En Héroes del Chaco la vía del tren ocupa la mitad.
  const una = t.calle === 'HÉROES DEL CHACO' ? 11 : 12.5
  return ancho < 18 && (ancho < una || ancho < mapa * 1.35 + 2 || t.calle === 'BRASIL') ? { s, centro: (lejos + pie) / 2, semi: ancho / 2 } : null
}
const cortes = new WeakMap()
export function calzada(t, s) {
  let l = cortes.get(t)
  if (!l) {
    l = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((k) => corteCalzada(t, k * t.L)).filter(Boolean)
    if (l.length < 5) l = []
    cortes.set(t, l)
  }
  if (!l.length) return { centro: t.mitad, semi: t.semicalzada }
  const i = l.findIndex((c) => c.s >= s)
  if (i <= 0) return l.at(i)
  const a = l[i - 1], b = l[i], k = (s - a.s) / (b.s - a.s)
  return { centro: a.centro + (b.centro - a.centro) * k, semi: a.semi + (b.semi - a.semi) * k }
}

// Metros que el bordillo se adentra en la calzada más allá de la banda de la
// acera, entre s-l y s+l. En las aceras que se ensanchan a lo largo de la cuadra
// un solo ancho no basta para arrimar los coches.
export function saliente(t, s, l) {
  let mayor = 0
  for (const q of [s - l, s, s + l]) {
    const [x, z] = t.punto(q)
    let cerca = Infinity
    for (const e of bordillos.get(celdaBordillo(x, z)) || []) {
      if (e.knx * t.nx + e.knz * t.nz < 0.94) continue
      const u = (x - e.x1) * e.ux + (z - e.z1) * e.uz
      const d = (e.x1 + e.ux * u - x) * t.nx + (e.z1 + e.uz * u - z) * t.nz
      if (u > -0.3 && u < e.L + 0.3 && d > 0.6 && d < 5 && d < cerca) cerca = d
    }
    if (cerca < Infinity) mayor = Math.max(mayor, cerca - t.anchoAcera)
  }
  return mayor
}

function borde(a,p,q,fp,fq,indice){
  const [x,z]=p,[X,Z]=q
  const largo=Math.hypot(X-x,Z-z), nx=(Z-z)/largo, nz=(x-X)/largo
  // Algunos retornos cubren sólo el comienzo de una manzana más larga.
  const L=Math.min(largo, a.largoPaseo ?? largo)
  const vertical=Math.abs(nx)>Math.abs(nz)
  const invertir=vertical?nx<0:nz>0
  const lado=vertical?(nx>0?'O':'E'):(nz>0?'N':'S')
  // En las aceras anchas, el borde de la banda libre para caminar
  // se desplaza con el cordón. Se respeta la alineación de la fachada.
  const [muroX,muroZ]=invertir?q:p
  const dx=invertir?nz:-nz,dz=invertir?-nx:nx
  const ensanche=a.ensanche??Math.max(0,+(anchoReal(muroX+dx*L/2,muroZ+dz*L/2,nx,nz,indice)-1.5).toFixed(3))
  const x0=muroX+nx*ensanche,z0=muroZ+nz*ensanche
  const punto=(s,d=0)=>[x0+dx*s+nx*d,z0+dz*s+nz*d]
  // Donde la línea municipal se ha corregido y la calle del mapa ya no pasa por
  // el medio, el predio declara en metros la distancia de la fachada al eje.
  const mitad=typeof a.eje==='number' ? a.eje-ensanche-(fp ? avanceDelMuro(fp,fq,nx,nz)+retiroContinuo(fp,fq,nx,nz) : 0) : eje(a.eje??a.calle,...punto(L/2),nx,nz)
  const anchoAcera=1.5
  const semicalzada=mitad-anchoAcera
  const pagador=a.calle==='PAGADOR'
  const adoquin=a.adoquin||a.calle==='OBLITAS'||a.calle==='PROLONGACIÓN VELASCO GALVARRO'||pagador && z0<103 && (z0+L*dz)>-103
  const principal=pagador||a.calle==='6 DE OCTUBRE'||a.calle==='POTOSÍ'
  return {...a,ensanche,x0,z0,dx,dz,nx,nz,L,punto,lado,mitad,semicalzada,anchoAcera,
    principal,pagador,adoquin,giro:Math.atan2(dx,dz),semilla:Math.abs(Math.round(x*10971+z*7429))}
}

export const tramos=[]
// Los mismos frentes en el trazado previo a la medida de los anchos: ahí la acera
// es la nominal y el bordillo corre paralelo, por angosta o abierta que sea hoy.
const lineas=[]
for(const [t,...rings] of data.blocks){
  if(!t)continue
  for(const ring of rings) {
    const source=originalRing(ring)
    for(const [i,p] of ring.entries()) {
      const j=(i+1)%ring.length
      const a=frentes.get(source[i].join())
      if(!a || a.sinEje || source[i]===source[j])continue
      const tramo=borde(a,p,a.hastaEsquina??ring[j],source[i],source[j])
      // El callejón sin salida conserva dos aceras anchas junto a una
      // única vía estrecha. No hay postes ni estacionamiento en su interior.
      const minimo=.6
      if(tramo.L>=3.5 && tramo.semicalzada>=minimo && tramo.semicalzada<13.1){
        tramos.push(tramo)
        lineas.push(borde(a,deshacer(p,source[i],1),a.hastaEsquina??deshacer(ring[j],source[j],1),null,null,bordillosPrevios))
      }
    }
  }
}

// Las manzanas de suelo están separadas de las de fachadas en city.json.
// Identificar el bordillo paralelo por la distancia a la línea del muro.
export function juntoAlFrente(p,q,fp,fq) {
  const [x,z]=deshacer(p,fp,0),[a,b]=deshacer(q,fq,0),l=Math.hypot(a-x,b-z),X=(x+a)/2,Z=(z+b)/2
  return lineas.some(t=>{
    const u=X-t.x0,v=Z-t.z0
    if(Math.abs(u*t.nx+v*t.nz-t.anchoAcera)>.46 || Math.abs((a-x)*t.nx+(b-z)*t.nz)>.04*l)return false
    const s=u*t.dx+v*t.dz
    return s>-.73 && s<t.L+.73
  })
}

// Conservar el perímetro original y abrir el paso sólo en las calles
// trabajadas. El margen en los extremos deja doblar por la intersección,
// incluidas las dos calzadas de Villarroel. No se abre el borde sin mapa.
const celdas=new Map()
const indice=x=>Math.floor(x/64)
const clave=(x,z)=>x*1024+z
function abrir(x,z,a,b,radio){
  const L=Math.hypot(a-x,b-z),dx=(a-x)/L,dz=(b-z)/L
  for(let i=indice(Math.min(x,a)-radio);i<=indice(Math.max(x,a)+radio);i++)
    for(let j=indice(Math.min(z,b)-radio);j<=indice(Math.max(z,b)+radio);j++){
      const id=clave(i,j)
      if(!celdas.has(id))celdas.set(id,[])
      celdas.get(id).push({x,z,dx,dz,L,r2:radio*radio})
    }
}
for(const t of tramos)abrir(...t.punto(0,t.mitad),...t.punto(t.L,t.mitad),t.mitad+(t.ensanche||0)+15)
// Cuadras de fachadas sin eje, que no abren paso por sí solas. La calle se ve
// entera y sin esto se cortaba a media cuadra, sin nada delante.
for(const eje of [
  [[-819,530.5],[-838,530.7]], // León, gradas de La Plata a Presidente Montes
  [[-1089,706],[-1067,639]], // Camacho, de Caro a Tupiza
  [[-1414.65,721.55],[-1410.39,715.59],[-1404.72,695.74],[-1406.14,682.68],[-1411.25,669.92],[-1417.49,658.85],[-1440.18,630.48],[-1444.44,623.11],[-1444.44,615.45],[-1437.06,590.76]], // Pasaje Baptista 2
  [[-1640,1165],[-1671,1154]], // Sucre, al pie de las gradas
  [[-997,702],[-1005,726]], // Washington, al norte de Caro
  [[-1545,1305],[-1518,1312]], // Bajada junto a las canchas
  [[-748,272],[-718,271]], // Aroma, de La Paz a Soria Galvarro
  [[72.3,718.8],[43.4,822.9]],[[110.9,729.2],[84.9,832]],[[151.9,739.8],[123.6,842.4]],[[191.1,751.3],[163.4,852.5]], // Pasajes de 1 de Noviembre a Herrera
  [[-589.5,-140],[-586.3,-186]], // Vásquez, de Lira a Sargento Flores
  [[-594,-108],[-596,2]], // Vásquez, de Oblitas a Lira
  [[-601,34],[-606,108]], // Vásquez, de Belzu a Oblitas
  [[-100,-297.5],[-39,-281.5]], // Calle del Barrio Jardín, de Velasco Galvarro a la cancha techada
  [[285.6,23.1],[304.7,-77.5]], // Calle entre las transversales norte, al este de Tejerina
])for(let i=1;i<eje.length;i++)abrir(...eje[i-1],...eje[i],10)

export function zonaPaseo(x,z,distanciaRuta) {
  if(distanciaRuta<=240 || enIngavi(x,z) || enUnion(x,z) || enPlaya(x,z) || pisoMontesinos(x,z) || pisoPresidente(x,z) || pisoConchupata(x,z))return true
  if(x>-731 && x< -679 && z>522 && z<570)return true // Interior de la Ranchería.
  const cerca=celdas.get(clave(indice(x),indice(z)))
  if(!cerca)return false
  for(const t of cerca){
    const u=x-t.x,v=z-t.z
    const s=Math.max(0,Math.min(t.L,u*t.dx+v*t.dz))
    if((u-s*t.dx)**2+(v-s*t.dz)**2<=t.r2)return true
  }
  return false
}
