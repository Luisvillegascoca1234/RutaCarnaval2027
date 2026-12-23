import { paseantesVillarroel } from './paseoVillarroel'
import { estacionarPetotSur } from './petotSurSubida'
import { aparcadosNoreste } from './noreste/mobiliario'
import { aparcadosEste } from './este/mobiliario'
import { aparcadosSureste } from './sureste/mobiliario'
import { aparcadosOeste } from './oeste/mobiliario'
import { taxisEstacion, paseoEstacion } from './playaEstacion'
import { puntoUnion, pisoUnion, anguloUnion } from './pisoUnion'
import { giroPadilla, puntoPadilla } from './pisoPadilla'
import { random, nearest } from './path'
import { pieDeAcera, saliente, tramos } from './ejesCentro'
import { streetViews } from './vistasCentro'
import { genteMercado } from './puestosMercado'
import { tocaPuesto } from './puestosMercadoTrazado'

// Metros desde la esquina norte de cada cuadra. Reparto aproximado de
// vehículos, con colas de minibuses en los semáforos y huecos junto a
// las puertas. Los tipos y colores no representan matrículas concretas.
const pagador={
  'SARGENTO FLORES':{O:[11,35,68,76,100],E:[15,28,66,89,95]},
  'OBLITAS':{O:[14,39,70,86],E:[10,28,33.8,56,82]},
  'VILLARROEL':{O:[18,34,52,93],E:[8.2,24,29.7,42,59,78,85,94.9]},
  'AROMA':{O:[31,54,61,87],E:[7.2,13.3,21.6,34,41,47.5,71,90.6]},
  'RODRÍGUEZ':{O:[18.7,44,68.2,92],E:[8.7,17,29,34.8,40.3,56,64.7,81,88,96]},
  'LEÓN':{O:[21,61,81,100],E:[8.1,16,22.1,43,49.8,57,72,81,86.7,93,105,121]},
  '1 DE NOVIEMBRE':{O:[10,37.2,49.8],E:[12.2,18.2,29.5,40.2,46.5,53]},
  'HERRERA':{O:[11.4,24.6,46.3,54,90],E:[8.7,14.4,30.2,36.5,47,56.2,78.5,86]},
  'MONTESINOS':{O:[17,38.5,62],E:[12,18,32.3,38.6,47,55.7,65,71.4,81]},
  'CARO':{O:[17,23.2,57,72.3],E:[9.2,15.3,23.4,38,45.5,51.7,60.5,69]},
  'COCHABAMBA':{O:[16.4,22.1,32,71.1,81.2],E:[7,13,21,27,33,40,46.2,55.1,61.4,73,86]},
  'AYACUCHO':{O:[8.1,18.3,25.2,72.1],E:[6.8,17.5,23.4,29.6,36.2,50.1,56.1,62.4,74.7]},
  'JUNÍN':{O:[13.7,33.8,52.1],E:[15,36.6,43,49.7]},
  'ADOLFO MIER':{O:[10.2,17.3,25,32,56,69.8,76.5],E:[29.2,40.8,47.2,53.6,60.1,69.9,76.1]},
  'BOLÍVAR':{O:[15,24.5,39.7],E:[10.1,16.8,23.5,31.1,40.9]},
  'SUCRE':{O:[55,64.4,72.2],E:[17.7,35.4,56]},
  'MURGUÍA':{O:[],E:[32.764,39.71,51.125,62.6,73.894,81.703]},
}
const octubre={
  'COCHABAMBA':{E:[6.3,12.4,19.1,35.3,42.3,49.1,58.7,67.6,75.1]},
  'AYACUCHO':{E:[10.3,16.8,23.5,44.1,57.3,74.7,81.4]},
  'JUNÍN':{E:[6.4,13,19.8,37.5,52.3,68.3]},
  'ADOLFO MIER':{E:[6.3,12.7,19,25.3,38.7,51,61.4,73.1]},
  // La fila desde Sucre hacia Bolívar se conserva en traffic.
  // De Sucre a Aldana la calle mide ocho metros: una sola fila, como en las fotos.
  'SUCRE':{O:[11.8,22.7,32.2,39,49.1,60.3,66.7]},
  'MURGUÍA':{E:[7.42,14.187,20.55,27.218,33.445,43.671,49.956,63.304,71.458,77.64]},
}
const potosi={
  'COCHABAMBA':{O:[8.7,16.5,23.2,30.7,38.4,44.7,51.1,57.6,65.3,72.8,79.2]},
  'AYACUCHO':{O:[37,44.6,63.1,72],E:[11,23,32,51,56.9,80.4]},
  'JUNÍN':{E:[12,25,31.4,37.8,44.5,51.2,68]},
  'ADOLFO MIER':{O:[12.8,25.7,51.1,58.7,73.2]},
  'BOLÍVAR':{O:[21.3,38.5,70.3],E:[18,26,40.6,46.2,60.8,71.9]},
  'SUCRE':{O:[14.8,32,40,58,76.4],E:[21.5,42.7,67.2]},
  'MURGUÍA':{O:[14,21.8,43,53,68],E:[7.5,28.9,62.8]},
}
const distribucion={PAGADOR:pagador,'6 DE OCTUBRE':octubre,'POTOSÍ':potosi}
const flota=['sedan','hatch','wagon','compact','jeep','taxi','sedan','pickup','wagon','sedan','compact']
const pintura=[0x932e33,0x62757c,0xf4f4f1,0xb0bdc3,0x3b454c,0x345383,0xc6c6c2,0x587576,0x293d37,0xf6f3ee,0x878e96,0x352c35,0xe2d5c4,0xafb1aa]
const franjas=[0x15629d,0x2879ae,0x1b8257,0x1f699a,0x99382b]

function ocupa(a,b) {
  const x=b.x-a.x,z=b.z-a.z
  if(Math.abs(x)>10 || Math.abs(z)>10)return false
  const cabe=(v,m)=>{
    const u=Math.abs(m.c*v.c+m.s*v.s),d=Math.abs(m.c*v.s-m.s*v.c)
    return Math.abs(x*v.c-z*v.s)>v.w+m.w*u+m.l*d+.37 || Math.abs(x*v.s+z*v.c)>v.l+m.l*u+m.w*d+.59
  }
  return !cabe(a,b)&&!cabe(b,a)
}
function plazas(t,r) {
  if (t.calle === 'COCHABAMBA' && t.x0 > -395 && t.x0 < -290) return []
  if(t.principal&&t.aparcar&&(t.z0<955||t.desde==='ALDANA'||t.desde==='BALLIVIÁN'))return t.aparcar
  if(t.principal)return distribucion[t.calle][t.desde]?.[t.lado]||[]
  if(t.aparcar)return t.aparcar
  // Los pasajes del Barrio Jardín apenas tienen dos metros entre bordillos.
  if(t.mercado || t.L<21 || t.calle==='PASAJE DEL BARRIO JARDÍN')return []
  const lista=[]
  const principal=t.calle==='ADOLFO MIER'||t.calle==='SUCRE'||t.calle==='JUNÍN'
  const peso=t.lado==='N'?.52:.29
  for(let s=7.59+r()*3.031;s<t.L-6.44;s+=5.91+r()*1.476)
    if(r()<(principal?1.19:.871)*peso)lista.push(s)
  return lista
}

export function estacionarCentro(city,cars,place) {
  // Minibús que espera delante de las oficinas de la estación.
  place(nearest(-134.9,71.6).meter,0,'micro',0xf2f2ec)
  Object.assign(cars.at(-1),{x:-134.9,z:71.6,s:.101,c:-Math.sqrt(1-.101**2),
    barrio:true,extension:313,stripe:0xe6e6de,destination:'center'})
  // La batería interior de la agencia de La Plata se apoya en la
  // plataforma del patio, unos centímetros por encima de la acera.
  const banco=tramos.find(t=>t.calle==='LA PLATA'&&t.desde==='BOLÍVAR'&&t.lado==='O')
  for(const [i,[s,d,tipo,pintura]] of [
    [8.46,12.245,'hatch',0x353130],[10.982,12.377,'jeep',0xdedecf],[15.417,12.345,'sedan',0x355581],
    [5.1,4.127,'sedan',0xc9c9c8],[12.812,4.271,'wagon',0xccd6d7],
  ].entries()) {
    const [x,z]=banco.punto(banco.L-s,-d-(banco.ensanche||0)),yaw=banco.giro+Math.PI/2+(i%3?Math.PI:0)
    place(nearest(x,z).meter,0,tipo,pintura)
    Object.assign(cars.at(-1),{x,z,s:Math.sin(yaw),c:Math.cos(yaw),elevacion:.171,barrio:true,extension:389})
  }
  // Patio sobre Potosí. Medir desde las dos jambas deja libre el
  // portón aunque se modifique la ochava que da a Cochabamba.
  const mutual=tramos.find(t=>t.calle==='POTOSÍ'&&t.desde==='CARO'&&t.lado==='E')
  const ancho=mutual.L/mutual.predios.reduce((s,p)=>s+p.width,0)
  const fila=mutual.L-mutual.predios.at(-1).width*ancho
  for(const [s,d,tipo,c] of [[1.661,4.711,'wagon',0xd3d7db],[5.718,6.225,'hatch',0x2d3756],
    [1.782,10.233,'micro',0xededeb],[5.729,11.464,'sedan',0x39655b]]){
    const [x,z]=mutual.punto(fila-ancho*s,-d-(mutual.ensanche||0))
    const yaw=mutual.giro-Math.PI/2
    place(nearest(x,z).meter,0,tipo,c)
    Object.assign(cars.at(-1),{x,z,s:Math.sin(yaw),c:Math.cos(yaw),elevacion:.174,barrio:true,extension:391,stripe:0xe3e1dd})
  }
  const aparcado=(x,z,yaw,tipo,color,stripe,extension)=>{
    place(nearest(x,z).meter,0,tipo,color)
    Object.assign(cars.at(-1),{x,z,s:Math.sin(yaw),c:Math.cos(yaw),barrio:true,extension,stripe,destination:'center'})
  }
  // Los dos primeros coches junto a los arcos de la FNI están en
  // batería. La cola queda sobre la calzada, sin invadir el damero.
  const fni=tramos.find(t=>t.calle==='BALLIVIÁN'&&t.desde==='POTOSÍ'&&t.lado==='S')
  for(const [s,d,yaw,tipo,color] of [[4.216,3.729,.146,'hatch',0x263741],[20.609,3.911,.029,'jeep',0x4e574d]]){
    const [x,z]=fni.punto(fni.L-s,d)
    aparcado(x,z,fni.giro-Math.PI/2+yaw,tipo,color,color,433)
  }
  taxisEstacion(aparcado)
  estacionarPetotSur(aparcado)
  for(const f of [aparcadosNoreste,aparcadosEste,aparcadosSureste,aparcadosOeste])f(aparcado)
  const giro=Math.PI, arrimados=new Set()
  for(const [index,t] of tramos.entries()){
    const r=random(t.semilla+681), pick=items=>items[Math.floor(r()*items.length)]
    const seis=t.calle==='6 DE OCTUBRE', angosta=t.semicalzada<2.7
    const feria=t.pagador && t.z0>1200 && t.z0<1410
    for(const s of plazas(t,r)){
      if(s<4.52 || s>t.L-4.74)continue
      const norte=seis || t.pagador
      const sentido=t.principal?norte:t.lado==='N'||t.lado==='E'
      const micro=r()<(feria?.741:seis&&angosta?.592:t.pagador&&t.z0>900?.267:t.principal?.144:.083)
      const tipo=micro?'micro':pick(flota)
      const detenido=t.principal&&angosta&&!t.alBorde
      const banda=t.mercado?3.432:detenido?3.12+.24*r():angosta?2.41+.08*r():2.46+.16*r()
      const fuera=t.mercado?0:saliente(t,s,2.3), d=fuera>.12?Math.max(banda,1.5+fuera+1.02):banda
      const [x,z]=t.punto(s,d)
      const {meter,dist}=nearest(x,z)
      if(dist<8.46)continue
      const yaw=t.giro+(sentido?giro:0)+(r()-.5)*.061
      const original=cars.length
      place(meter,0,tipo,micro?0xf5f3eb:pick(pintura))
      const car=cars.at(-1)
      Object.assign(car,{x,z,s:Math.sin(yaw),c:Math.cos(yaw),barrio:true,
        extension:512+index*32+Math.floor(s/18),
        stripe:pick(franjas),destination:feria||r()<.471?'market':'center'})
      const bloqueaVista=streetViews.some(v=>{
        const ux=v.anchor.x-x,uz=v.anchor.z-z
        if(Math.abs(ux)>6||Math.abs(uz)>6)return false
        return Math.abs(ux*car.c-uz*car.s)<car.w+.86 && Math.abs(ux*car.s+uz*car.c)<car.l+.86
      })
      // Un coche separado del muro por una acera ancha deja libre un carril.
      if(fuera>.12)arrimados.add(car)
      const cierra=cars.some((v,i)=>{
        if(i>=original||fuera<=.12&&!arrimados.has(v)||Math.abs((v.x-x)*t.dx+(v.z-z)*t.dz)>6)return false
        const ancho=Math.abs((v.x-x)*t.nx+(v.z-z)*t.nz)
        return ancho>1.5&&ancho<v.w+car.w+2.3
      })
      if(cierra || bloqueaVista || tocaPuesto(car) || cars.some((v,i)=>i<original&&ocupa(car,v)) || [-car.l,0,car.l].some(f=>
        [-car.w,0,car.w].some(q=>city.blocked(x+car.s*f+car.c*q,z+car.c*f-car.s*q))))cars.pop()
    }
  }
  // El auto queda detrás de la abertura de Lira. El primer ancho
  // corresponde a las ventanas enrejadas de la casa de la esquina.
  const lira=tramos.find(t=>t.calle==='POTOSÍ'&&t.desde==='LIRA'&&t.lado==='O')
  const entrada=lira.predios[0].width+lira.predios[1].width/2
  const medio=entrada*lira.L/lira.predios.reduce((n,p)=>n+p.width,0)
  const [lx,lz]=lira.punto(medio,-6.883-lira.ensanche)
  aparcado(lx,lz,lira.giro-Math.PI/2,'hatch',0xe1ded8,0x655243,436)
  cars.at(-1).elevacion=.156
  // El taller de Pagador se ve desde la calle por el hueco contiguo
  // al mural. Respetar el mismo ancho normalizado que el lindero.
  const taller=tramos.find(t=>t.pagador && t.desde==='AROMA' && t.lado==='E')
  const inicio=taller.predios.findIndex(p=>p.estilo==='patioFlores')
  const escala=taller.L/taller.predios.reduce((n,p)=>n+p.width,0)
  const margen=taller.predios.slice(0,inicio).reduce((n,p)=>n+p.width,0)
  for(const [s,d,angulo,tipo,color] of [[1.374,4.658,.074,'wagon',0x464d58],[3.817,6.614,-.028,'micro',0xe9e4db]]){
    const [x,z]=taller.punto((margen+s)*escala,-d-taller.ensanche)
    aparcado(x,z,taller.giro+Math.PI/2+angulo,tipo,color,0x276b4d,435)
    cars.at(-1).elevacion=.173
  }
}

// Los viandantes se añaden al final, sin desplazar las personas ya
// estudiadas sobre la ruta. Se valida el recorrido entero de cada uno.
export function paseantesCentro(people,open,add,r) {
  for(const t of tramos){
    const comercio=t.mercado || t.calle==='6 DE OCTUBRE'||t.pagador&&t.z0>840&&t.z0<1410
    const paso=t.mercado?1.663:t.fila?1.241:t.colegio?3.812:comercio?3.82:t.principal?6.124:8.331
    for(let s=1.973+r()*paso;s<t.L-1.5;s+=paso*(.437+1.186*r())){
      const holgada=t.mercado?1.723+.942*r():.592+.547*r()-(t.ensanche||0)*.58
      // En las aceras angostas el hombro no asoma sobre el bordillo ni roza el muro.
      const pie=t.mercado?Infinity:Math.min(...[-1.5,0,1.5].map(q=>pieDeAcera(t,s+q)))
      const distancia=Math.min(holgada,Math.max(.34-(t.ensanche||0),pie-.5))
      const [x,z]=t.punto(s,distancia)
      const recorre=r()<(t.mercado?.536:.4)
      const tramo=recorre?Math.min(s-.431,t.L-s-.543,.738+r()*1.465):0
      let puede=true
      for(let q=-tramo;q<=tramo+.017;q+=.176) {
        const [X,Z]=t.punto(s+q,distancia)
        if(!open(X,Z,!t.mercado)){puede=false;break}
      }
      if(!puede||people.some(p=>Math.abs(p.x-x)<6&&Math.abs(p.z-z)<6&&(p.x-x)**2+(p.z-z)**2<(.789+tramo+p.reach)**2))continue
      const haciaCalle=t.fila||t.mercado?-1:r()<.55?1:-1
      const mirar=recorre||r()<.4?t.giro+Math.PI*(r()<.5?1:0):Math.atan2(t.nx*haciaCalle,t.nz*haciaCalle)+(r()-.5)*2.237
      const estudiante=t.colegio&&s>14&&s<40||t.pagador&&t.lado==='O'&&z>770&&z<820
      add(x,t.mercado?.006:.116,z,mirar,{
        shopping:comercio,local:true,reach:tramo,jacket:estudiante?r()>.5?0x812d35:0x22354b:undefined,
        h:estudiante?.936:undefined,
      })
      const who=people.at(-1)
      who.rate=1.225+.58*r()
      who.lean=recorre?0:(r()-.5)*.112
      who.tote=comercio&&r()<.388
      who.bagColor=[0xe3ded4,0x99a6b2,0xb57362,0xe2b668][Math.floor(4*r())]
      who.nod=.631+.48*r()
      if(estudiante)who.pack=true
    }
  }
  paseoUnion(people,open,add)
  paseoPadilla(people,open,add,r)
  // La acera del parque no sigue una manzana de edificios. Dejar sitio
  // para los dos pasos junto al monumento y para los puestos de venta.
  for (const [d,intervalo] of [[-10.393,4.653],[-12.288,2.437],[-18.528,3.945]]) {
    for(let s=d< -11?33:2;s<(d< -11?49:79);s+=intervalo*(.396+r())){
      const x=-1128.49+s*.95681-d*.29072,z=1425.61+s*.29072+d*.95681
      if(!open(x,z,false)||people.some(p=>(p.x-x)**2+(p.z-z)**2<(p.reach+.798)**2))continue
      const estudiante=r()<.591
      add(x,.149,z,r()*6.283,{local:true,reach:0,shopping:!estudiante,
        jacket:estudiante?r()<.5?0x262735:0x802d34:undefined,h:estudiante?.922:undefined})
      if(estudiante)people.at(-1).pack=true
    }
  }
  paseoEstacion(people,open,add)
  paseantesVillarroel(people,open,add)
  genteMercado(people,open,add)
}

// Caminantes del pasaje y las veredas de la plazuela. Comprobar cada
// trayecto también contra los bancos, faroles y jardineras.
function paseoPadilla(people,open,add,r){
  const grupos=[
    [-24,55.9,1,0,76],[-24,59.9,1,0,27],[12,60.5,1,0,39],
    [3.1,62,0,1,24],[7.9,64,0,1,21],[40,61.42,0,1,23,5.4],[55,58.64,0,1,19.08],
    [29.167,34.22,0,1,13.789],[3.91,25.926,1,0,17.84],
    [37.14,27.25,1,0,17.48],[4.9,52.2,.704,-.710,24.468],
    [54.684,4.92,-.779,.644,22.7],[33.6,1.377,1,0,20.74],
    [17.43,48.012,.707,-.707,8.527],[58.279,7.02,0,1,41.57],
    [15,2.166,1,0,9.783],[50.5,77.88,1,0,5.841]
  ]
  for(const [a,b,u,v,L,ancho=b>54?1.5:.35] of grupos){
    for(let j=.611+r()*1.178;j<L;j+=2.2+r()*3.2){
      const lateral=(r()-.5)*ancho
      const s=a+j*u-v*lateral,d=b+j*v+u*lateral
      const [x,z]=puntoPadilla(s,d)
      const reach=r()<.58?1.13:0
      const libre=t=>open(...puntoPadilla(s+u*t,d+v*t),false)
      if(![-1,-.75,-.5,-.25,0,.25,.5,.75,1].every(k=>libre(k*reach)))continue
      if(people.some(p=>(p.x-x)**2+(p.z-z)**2<(reach+p.reach+.894)**2))continue
      const yaw=reach?Math.atan2(u,v)-giroPadilla+(r()<.5?Math.PI:0):r()*6.28
      add(x,.123,z,yaw,{local:true,reach,shopping:r()<.687})
    }
  }
}

// Grupos del colegio junto al reloj, vendedores de Aroma y paseantes
// de la pérgola. No cruzar una barandilla ni un escalón en el vaivén.
function paseoUnion(people,open,add) {
  const r=random(83614)
  function persona(s,d,angulo,reach=0,estudiante=false) {
    const [x,z]=puntoUnion(s,d),yaw=Math.PI/2-anguloUnion-angulo
    const y=pisoUnion(x,z)||.121
    if(people.some(p=>Math.abs(p.x-x)<6&&Math.hypot(p.x-x,p.z-z)<reach+p.reach+.645))return
    for(let t=-reach;t<=reach+.01;t+=.13) {
      const a=x+t*Math.sin(yaw),b=z+t*Math.cos(yaw)
      if(!open(a,b,false)||Math.abs(y-(pisoUnion(a,b)||.121))>.04)return
    }
    add(x,y,z,yaw,{reach,local:true,shopping:true,h:estudiante?.903+.081*r():undefined,
      jacket:estudiante?0x263047:undefined,skirt:estudiante?false:undefined})
    if(estudiante){
      const p=people.at(-1)
      p.pack=true
      p.trim=0xf3bf5a
      p.bag=false
    }
  }
  for(let i=0;i<38;i++)persona(15+i*2.043,3.598+r()*.914,i%3?Math.PI:0,.481+r()*1.293)
  for(let i=0;i<12;i++)persona(3.737+i*.302,16.63+i*1.387,.244*(r()-.5))
  for(let i=0;i<26;i++)persona(93.52+i%6*1.121+r()*.524,-2.028+Math.floor(i/6)*.721,-1.17+.437*r(),0,true)
  for(let i=0;i<21;i++)persona(13.502+i*3.862,r()<.5?13.36:33.185,r()<.42?0:Math.PI,.694)
  for(const [s,d] of [[49.81,16],[51.3,16.7],[58.1,18.4],[38.4,27.12],[55.7,32.91],[53.3,31.38],[11.23,26.37],[92.09,10.46]])persona(s,d,6.28*r())
}
