import { seguirContinuo, seguirMuro, seguirTrazado, subirALaAcera } from './seguirMuro'
import { parqueAvaroa } from './parqueAvaroa'
import { patioDeSanMiguel } from './naveSanMiguel'
import { cuestaLaPlata } from './cuestaLaPlata'
import { escalinataPresidente } from './escalinataPresidente'
import { subidasDelCerro } from './gradasCerro'
import { teatroMendizabal } from './teatroMendizabal'
import { paseoVillarroel } from './paseoVillarroel'
import { medianasVillarroel } from './medianasVillarroel'
import { pasarelaBelzu } from './pasarelaBelzu'
import { islaPlayaEstacion } from './playaEstacion'
import { plazaIngavi } from './octubreSurIngavi'
import { alamedaVillarroel } from './potosiNorteAlameda'
import { isletaFlores, jardineraPotosi, medianasNorte } from './medianasNorte'
import { altitude, alzaOeste, divideGrade } from './grade'
import { jardinEn, mezclaDe } from './jardineria'
import { paseoConchupata } from './conchupata'
import { escalinataMontesinos } from './escalinataMontesinos'
import { plazaRancheria } from './rancheria'
import { parqueUnion } from './parqueUnion'
import { parqueBolivar } from './parqueBolivar'
import { patiosColegios } from './patiosColegios'
import { jardineraGradas } from './jardineraGradas'
import { arboladoPetotSur, escalinataPetot } from './petotSurSubida'
import { patiosHospital } from './patiosHospital'
import { paseoTarija } from './patiosArceSur'
import { cuestaPetot } from './cuestaPetot'
import { canchaSoria } from './canchaSoria'
import { conjuntosNoreste } from './noreste/mobiliario'
import { conjuntosEste } from './este/mobiliario'
import { conjuntosSureste } from './sureste/mobiliario'
import { conjuntosOeste } from './oeste/mobiliario'
import { marcarObra } from './oeste/materia'
import { castroPadilla } from './plazuelaPadilla'
import * as T from 'three'
import {random} from './path'
import { cara, loteNorte } from './noreste/acabados'
import { CHAPA, HIERRO } from './materia'

// Las huellas públicas incluyen las dos alamedas y las plazuelas,
// pero no los macizos interiores, los asientos ni el quiosco.
const plazas=new Map([
  ['-594.48,1747.41',0xbcb7a8],
  ['-898.04,1696.06',0xbcae9e],
  ['-585.97,366.92',0xc6b7a1],
  ['-919.03,1184.84',0xd4c6b4],
  ['-1091.24,1437.33',0x869259],
  ['-1082.16,1401.59',0xd5c3b2],
  ['-410.93,129.45',0xc6b8a3],
  ['-284.12,140.23',0xcec0ad],
  ['-187.94,147.89',0xcdbfaf],
  ['-141.98,9.44',0xe1bb93],
  ['-261.42,-161.08',0xbbb09f],
  ['-1523.31,1150.51',0xb3ab9c],
  ['-1310.53,1345.98',0xc9c1b1],
  ['-968.39,1612.37',0xb2a99b],
  ['153.63,269.32',0xbab4a8],
])
export const pavimentoJardin=ring=>plazas.get(ring[0].join())
const {sin,cos,PI}=Math
const lados=[-1,1]
const rojo=0xb04439,cal=0xece6d9, hierro=0x39403b,verde=0x5b796d, oro=0xb1965a
const color=new T.Color()

// Cada conjunto permanece en la celda en la que nace. Los discos que
// limitan al peatón se registran aun si su malla está fuera de la vista.
function registrarPaseo(cell,disco) {
  return function conjunto(x,z,angulo,trazar,{cotaAbsoluta=false,entero=false,sinAlza=false,enAcera=false,continuo=false,apoyos,inscripciones,cercano,menudo,materia}={}) {
    const c=cell(x,z)
    // Lo que tiene cotas propias (gradas, pasarelas) no se mueve: su piso tampoco.
    // Lo que va entero ya viene trasladado de una pieza (moverEntero.js).
    // `continuo` es para lo que se midió con las calles ya a su ancho.
    const arrastre=continuo?seguirContinuo:seguirTrazado
    let seguir=!continuo&&(cotaAbsoluta||entero)?(...p)=>p:arrastre
    if(enAcera){
      const [X,Z]=subirALaAcera(seguirTrazado(x,z))
      seguir=(a,b)=>[a+X-x,b+Z-z]
    }
    const sitio=(s,d)=>[x+s*cos(angulo)-d*sin(angulo),z+s*sin(angulo)+d*cos(angulo)]
    // Lo macizo no se estira: va de una pieza con el punto (s, d) en que apoya.
    // Con dos apoyos, lo que cruza de uno a otro se reparte entre los dos.
    const llevado=apoyos=>{
      const [[s,d,u,v],[p,q,e,f]=[s,d,u,v]]=apoyos.map(([s,d])=>{
        const [a,b]=sitio(s,d),[c,e]=arrastre(a,b)
        return [s,d,c-a,e-b]
      })
      const S=p-s,D=q-d,L2=S*S+D*D
      return (a,b)=>{
        const t=L2?Math.max(0,Math.min(1,((a-s)*S+(b-d)*D)/L2)):0
        return [u+(e-u)*t,v+(f-v)*t]
      }
    }
    let lleva=apoyos&&llevado(apoyos)
    const punto=(s,d)=>{
      const [a,b]=sitio(s,d)
      if(!lleva)return seguir(a,b)
      const [u,v]=lleva(s,d)
      return [a+u,b+v]
    }
    const obstaculo=(s,d,r)=>disco(...punto(s,d),r)
    const arbol=(s,d,h,forma)=>{
      const [a,b]=punto(s,d)
      const acera=cell(a,b)
      ;(acera.arboles??=[]).push([a,b,h,forma])
      obstaculo(s,d,.213+.022*h)
    }
    // Los carteles del espacio público comparten el lote de letras
    // de las fachadas cercanas y desaparecen a la misma distancia.
    if(inscripciones){
      c.hasFront=true
      const transformar=(s,y,d)=>{
        const [a,b]=punto(s,d)
        return [a,cotaAbsoluta?y-altitude(a,b):y,b]
      }
      ;(c.inscripciones??=[]).push((signos,texto)=>inscripciones((titulo,w,h,color,plano)=>
        texto(signos,titulo,w,h,plano,color,transformar)))
    }
    const envolver=(dibujar)=>(batch,cylinder,esfera)=>{
      const pt=(s,y,d)=>{
        const [a,b]=punto(s,d)
        return [a,y,b]
      }
      // Una pieza larga sigue a sus dos extremos; por el centro, un riel o un
      // pasamanos quedaba partido en tramos sueltos.
      const caja=(s,y,d,l,h,f,col,giro=0,rx=0)=>{
        const largo=Math.max(l,f)
        if(largo<1.2||rx)return batch.box(...pt(s,y,d),l,h,f,col,giro-angulo,rx)
        const alLargo=l>=f,m=largo/2,u=alLargo?cos(giro):sin(giro),v=alLargo?-sin(giro):cos(giro)
        const [a,b]=punto(s-u*m,d-v*m),[c,e]=punto(s+u*m,d+v*m),L=Math.hypot(c-a,e-b)
        batch.box((a+c)/2,y,(b+e)/2,alLargo?L:l,h,alLargo?f:L,col,alLargo?Math.atan2(b-e,c-a):Math.atan2(c-a,e-b))
      }
      const tubo=(s,y,d,r,h,col)=>batch.model(cylinder,...pt(s,y,d),r,h,r,col)
      const globo=(s,y,d,r,col,ry=r)=>batch.model(esfera,...pt(s,y,d),r,ry,r,col)
      // Un suelo dibujado del revés recibe su propia sombra a rayas.
      const bocaAbajo=(...p)=>{
        const y=p.map(q=>q[1]),alto=Math.max(...y)
        return alto<1.3 && alto-Math.min(...y)<.12 &&
          p.reduce((s,[x,,z],i)=>s+x*p[(i+1)%4][2]-p[(i+1)%4][0]*z,0)>.02
      }
      const paño=(a,b,c,d,col,clase)=>{
        if(!cotaAbsoluta&&bocaAbajo(a,b,c,d))[a,b,c,d]=[b,a,d,c]
        if(clase&&materia)forzadas.push(batch.p.length/3,clase)
        batch.quad(pt(...a),pt(...b),pt(...c),pt(...d),color.set(col))
      }
      const viga=(a,b,grosor,col)=>{
        const p=pt(...a),q=pt(...b),u=q[0]-p[0],v=q[1]-p[1],w=q[2]-p[2],largo=Math.hypot(u,w)
        batch.box((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,grosor,grosor,Math.hypot(largo,v)+.002,col,largo>1e-6?Math.atan2(u,w):-angulo,-Math.atan2(v,largo))
      }
      const arbol=(s,y,d,h,especie,o)=>{
        const [a,,b]=pt(s,y,d)
        batch.arboleda?.plantar(a,cotaAbsoluta?y-altitude(a,b):sinAlza?y-alzaOeste(a,b):y,b,h,especie,o)
      }
      // Las plantas ya nacen con su cota corregida en el pie.
      const plantado=()=>jardinEn(batch.verde,(s,y,d)=>{
        const p=pt(s,y,d)
        if(cotaAbsoluta)p[1]-=altitude(p[0],p[2])
        if(sinAlza)p[1]-=alzaOeste(p[0],p[2])
        return p
      },angulo)
      // Muros, losas y tejados con muestra en metros (noreste/acabados.js).
      const norte=loteNorte()
      const muestra=(material,puntos,col,s0,y0)=>norte
        ? cara(norte,...puntos.map(p=>pt(...p)),material,col,s0,y0)
        : paño(...puntos,Array.isArray(col)?col[2]:col)
      const capas=norte?[batch,norte]:[batch],marcas=capas.map(q=>[q.p.length,q.i.length]),forzadas=[]
      const deUnaPieza=(s,d,f)=>{
        const antes=lleva
        lleva=llevado([[s,d]])
        f()
        lleva=antes
      }
      dibujar({arbol,caja,tubo,globo,paño,viga,muestra,deUnaPieza,materia:!!materia,sinSombra:f=>batch.sinSombra(f),get verde(){return plantado()}})
      // Una terraza horizontal puede abarcar varias pendientes. Descontar
      // la rasante en cada vértice, también en las barandas y las huellas.
      capas.forEach(({p,i:orden,u,c:tono},k)=>{
        const [desde,caras]=marcas[k]
        if(cotaAbsoluta)for(let i=desde;i<p.length;i+=3)p[i+1]-=altitude(p[i],p[i+2])
        else divideGrade(p,orden,u,tono,caras)
        // Alturas medidas sobre la rasante anterior a relieveOeste.js.
        if(sinAlza)for(let i=desde;i<p.length;i+=3)p[i+1]-=alzaOeste(p[i],p[i+2])
      })
      if(materia)marcarObra(batch,marcas[0][0],materia,forzadas)
    }
    const trazo=trazar(obstaculo,arbol)
    const obra=envolver(trazo)
    obra.materia=!!materia
    ;(c.paseos??=[]).push(obra)
    if(cercano){
      c.hasFront=true
      ;(c.cercanos??=[]).push(envolver(cercano))
    }
    if(menudo)(c.menudos??=[]).push([x,z,envolver(menudo)])
  }
}

// La mediana de juegos se ve en las panorámicas anteriores a la obra.
// Se dibuja aparte para que ni los árboles ni sus colisiones queden en la rampa.
export function juegosVillarroel() {
  const c={items:[],yards:[],trees:[]}
  const conjunto=registrarPaseo(()=>c,()=>{})
  conjunto(-154.932,159.563,.1454,juegos)
  return c
}

export function jardinesNorte(cell,disco) {
  const conjunto=registrarPaseo(cell,disco)
  // Dos árboles del pabellón, un ciprés junto a la galería y el patio del liceo.
  for (const [X,Z,h,tipo] of [[-590.74,137.08,13.758,'pine'],[-584.18,137.37,13.329,'copa'],[-530.36,138.74,6.549,'pine'],[-520.05,149.769,13.87,'copa'],[-570.49,109.67,10.751,'pine']]){
    const [x,z]=seguirMuro([X,Z]),patio=cell(x,z)
    ;(patio.arboles??=[]).push([x,z,h,tipo])
  }
  // Copa del jardín de San Gerardo sobre la reja del hospital.
  const sanGerardo=cell(-508.43,162.02)
  ;(sanGerardo.arboles??=[]).push([-508.43,162.02,13.84,'copa'])
  disco(-508.43,162.02,.516)
  // Árboles de Pagador tras el giro, al norte de Sotomayor.
  for(const [x,z] of [[-158.26,-317.44],[-156.459,-324.31],[-154.34,-332.38]]){
    const c=cell(x,z)
    ;(c.arboles??=[]).push([x,z,6.87,'bare'])
    disco(x,z,.352)
  }
  conjunto(-222.792,-179.711,.125,torreCNS)
  conjunto(-352.49,-183.49,-1.3364,paseoPotosi)
  medianasNorte(conjunto)
  parqueUnion(conjunto,banco,farol)
  plazaRancheria(conjunto,banco)
  escalinataMontesinos(conjunto)
  escalinataPresidente(conjunto)
  subidasDelCerro(conjunto)
  paseoConchupata(conjunto)
  cuestaLaPlata(conjunto)
  patioDeSanMiguel(conjunto)
  parqueAvaroa(conjunto)
  teatroMendizabal(conjunto)
  pasarelaBelzu(conjunto)
  paseoVillarroel(conjunto,banco,farol,jardin)
  medianasVillarroel(conjunto)
  plazaIngavi(conjunto,banco,farol)
  islaPlayaEstacion(conjunto)
  castroPadilla(conjunto, banco)
  parqueBolivar(conjunto,banco,farol)
  patiosColegios(conjunto,banco,farol)
  patiosHospital(conjunto)
  paseoTarija(conjunto)
  cuestaPetot(conjunto)
  canchaSoria(conjunto)
  jardineraGradas(conjunto)
  arboladoPetotSur(conjunto)
  escalinataPetot(conjunto)
  for(const f of [conjuntosNoreste,conjuntosEste,conjuntosSureste,conjuntosOeste])f(conjunto,{cell,disco,banco,farol,jardin})
  conjunto(-279.18,147.44,.106,alamedaVillarroel(banco,farol,jardin,monumento))
  conjunto(-256.82,149.37, .0875,alameda(75.01,1))
  conjunto(-213.24,-111.56,-2.494,parterre(24.38,true))
  conjunto(-200.15,-98.97,.95,parterre(42.91,true))
  conjunto(-160.76,-45.56,1.026,parterre(38.62,false))
  conjunto(-152.6,13.9,0,periodista)
  conjunto(-218.37,-144.97,.136,achaval)
}

function banco({caja},s,d,signo){
  const madera=0xb98753
  for(let j=0;j<4;j++){
    caja(s,.571,d+signo*(j-1.5)*.13,2.156,.059,.114,madera)
    caja(s,.686+j*.137,d+signo*(.219+.033*j),2.119,.112,.046,0xc09466,0,.198*signo)
  }
  for(const a of lados){
    const x=s+a*.841
    caja(x,.342,d,.077,.432,.336,hierro)
    caja(x,.521,d,.093,.07,.632,hierro)
    caja(x,.823,d+signo*.329,.071,.727,.073,hierro,0,.193*signo)
    caja(x,.728,d,.081,.046,.554,hierro)
  }
}

function farol({tubo,viga,globo},s,d,base=0) {
  tubo(s,.365+base,d,.169,.53,verde)
  tubo(s,1.874+base,d,.076,2.94,verde)
  for(const h of [.581,.739,2.31,3.35])tubo(s,h+base,d,.118,.084,verde)
  globo(s,3.442+base,d,.121,verde)
  for(const a of lados){
    const p=i=>[s+.612*a*sin(PI*i/12),3.321+base-.524*cos(PI*i/12),d]
    for(let j=0;j<6;j++)viga(p(j),p(j+1),.037,verde)
    tubo(s+a*.612,3.362+base,d,.111,.114,hierro)
    globo(s+a*.612,3.652+base,d,.274,0xe7e6d6,.283)
    tubo(s+a*.612,3.653+base,d,.276,.016,0x89958c)
  }
}

// Bordillo continuo con dos cabeceras semicirculares. Los parterres de
// Villarroel llevan reja baja y bandas blancas pintadas sobre el rojo.
function jardin(g,a,b,d,r,h,base=.106,baranda=true,cesped=baranda?0x80935b:0x737548,siembra){
  const {caja,paño,viga,verde}=g
  // Los tonos que tiran a verde son lechos plantados; el resto, pavimento.
  const plantado=(cesped>>8&255)>=cesped>>16
  if(plantado){
    const R=r-.05,cabo=[.28,.62,1.02,PI/2],s=[...cabo.map(t=>[a-R*cos(t),R*sin(t)]),...(b>a?[...cabo].reverse():cabo.slice(0,-1).reverse()).map(t=>[b+R*cos(t),R*sin(t)])]
    verde.lecho(...lados.map(k=>s.map(([x,w])=>[x,base+h+.02,d+k*w])),{...mezclaDe(cesped),...siembra})
  }
  const p=(s,y,z)=>[s,base+y,d+z]
  const canto=(x1,z1,x2,z2,col)=>{
    paño(p(x1,0,z1),p(x2,0,z2),p(x2,h,z2),p(x1,h,z1),col)
    if(!baranda)return
    const n=Math.ceil(Math.hypot(x2-x1,z2-z1)/.296)
    viga(p(x1,h+.238,z1),p(x2,h+.238,z2),.025,oro)
    for(let i=0;i<n;i++){
      const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n
      caja(x,base+h+.117,d+z,.021,.242,.021,oro)
    }
  }
  if(b>a&&!plantado)paño(p(a,h,r),p(b,h,r),p(b,h,-r),p(a,h,-r),cesped)
  for(const k of lados) {
    const extremo=k<0?a:b,n=baranda?15:9
    if(b>a){
      canto(a,r*k,b,r*k,rojo)
      caja((a+b)/2,h+base,d+k*r,b-a,.082,.161,rojo)
    }
    for(let j=0;j<n;j++){
      const u=i=>[extremo+k*r*sin(PI*i/n),r*cos(PI*i/n)]
      const [x,z]=u(j),[X,Z]=u(j+1)
      const tinte=j===1||j===n-2?cal:rojo
      canto(x,z,X,Z,tinte)
      viga(p(x,h,z),p(X,h,Z),baranda?.122:.095,tinte)
      if(!plantado)paño(p(k>0?x:X,h,k>0?z:Z),p(k>0?X:x,h,k>0?Z:z),p(extremo,h,0),p(extremo,h,0),cesped)
    }
  }
}

function glorieta(g,s) {
  const {tubo,paño,viga}=g
  const n=8, r=3.234
  const q=(i,b,y)=>[s+b*cos(i*2*PI/n),y,b*sin(i*2*PI/n)]
  for(let i=0;i<n;i++){
    const [x,,z]=q(i,2.752,0)
    tubo(x,1.881,z,.061,3.024,cal)
    for(const [radio,abajo,arriba,col] of [[3.81,.125,.327,cal],[3.274,.318,.464,rojo],[2.831,.382,.586,0xbe6b50]]) {
      paño(q(i,radio,abajo),q(i+1,radio,abajo),q(i+1,radio,arriba),q(i,radio,arriba),col)
      paño(q(i,radio,arriba),q(i+1,radio,arriba),[s,arriba,0],[s,arriba,0],col===rojo?0x848255:0xcfb99e)
    }
    if(i%4!==1){
      for(const y of [.661,1.274,1.423])viga(q(i,2.756,y),q(i+1,2.756,y),.034,cal)
      for(let j=0;j<11;j++){
        const a=q(i,2.756,0),b=q(i+1,2.756,0)
        tubo(a[0]+(b[0]-a[0])*j/11,1.014,a[2]+(b[2]-a[2])*j/11,.012,.83,cal)
      }
    }
    for(const h of [3.176,3.298]){
      paño(q(i,r,h),q(i+1,r,h),[s,h+.897,0],[s,h+.897,0],h>3.2?0xe2daca:0x84705d)
    }
    viga(q(i,r,3.298),[s,4.19,0],.143,cal)
    viga(q(i,r,3.23),q(i+1,r,3.23),.128,cal)
    for(let j=1;j<12;j++){
      const a=q(i,r,3.311),b=q(i+1,r,3.311)
      viga([a[0]+(b[0]-a[0])*j/12,3.311,a[2]+(b[2]-a[2])*j/12],[s,4.199,0],.047,0xcec8bb)
    }
  }
}

function alameda(L,lado){
  return (bloqueo,plantar)=>{
    const jardines=lado===1?[[9,23,3.21],[48,65,3.26]]:[[9,21,3.21],[34,52,3.127],[66,78,3.09],[89,97,2.816]]
    const faroles=lado===1?[3.4,30.3,43.1,71.02]:[2.85,27.21,59.18,83.45,102.05]
    const rng=random(Math.floor(718*L)),alcorques=[],bancos=[]
    for(const signo of lados)for(let x=7.53+rng()*2.029;x<L-5.721;x+=6.28+rng()*1.75){
      const z=signo*(5.823-rng()*.197)
      plantar(lado*x,z,5.68+rng()*2.88,rng()<.849?'bare':'pruned')
      alcorques.push([lado*x,z])
    }
    for(const [a,b,r] of jardines){
      for(let s=a;s<=b;s+=1.43)bloqueo(lado*s,0,r+.109)
      bloqueo(lado*b,0,r+.121)
      for(const sign of lados)for(const k of [a+.43,b-.43]){
        bancos.push([k*lado,sign*3.72,-sign])
        for(const f of [-.85,-.43,0,.43,.85])bloqueo(k*lado+f,sign*3.72,.439)
      }
      if(lado!==-1 || a!==9)plantar(lado*(a+1.161),.592,5.173,'thin')
      plantar(lado*(b-1.793),-.417,lado===1&&b===65?14.12:6.151,lado===1&&b===65?'pine':'pruned')
    }
    for(const s of faroles)bloqueo(s*lado,0,.31)
    if(lado===1)bloqueo(36.481,0,3.691)
    return g=>{
      for(const [a,b,r] of jardines)jardin(g,lado>0?a:-b,lado>0?b:-a,0,r,.574,undefined,true,undefined,{desgaste:.2+a%5*.05,seco:.3+b%4*.12,troncos:[[lado*(a+1.161),.592,1.2],[lado*(b-1.793),-.417,1.3]]})
      for(const b of bancos)banco(g,...b)
      for(const k of faroles)farol(g,k*lado,0)
      for(const [s,d] of alcorques){
        g.caja(s,.152,d,1.036,.065,1.058,0x978469)
        for(const k of lados){
          g.caja(s+.526*k,.219,d,.087,.19,1.113,0xe2dcca)
          g.caja(s,.219,d+.521*k,1.094,.19,.087,0xe2dcca)
        }
      }
      if(lado===1)glorieta(g,36.481)
      else monumento(g,-9.15)
    }
  }
}

function contador(g,s,signo) {
  const {caja,tubo,globo,viga}=g
  const verde=0x263c34
  tubo(s,2.87,0,.104,5.61,verde)
  const arco=k=>[s,5.436+1.128*sin(k*PI/14),signo*1.31*(1-cos(k*PI/14))]
  for(let i=0;i<7;i++)viga(arco(i),arco(i+1),.143,verde)
  viga(arco(7),[s,6.661,5.892*signo],.124,verde)
  for(const a of [1.784,5.439]){
    caja(s,6.346,a*signo,.281,1.359,.525,0x26302f)
    for(let i=0;i<3;i++){
      const y=6.752-i*.394
      globo(s-.156,y,a*signo,.159,i===0?0xe84136:0x181e1b)
      caja(s-.261,y+.138,a*signo,.264,.047,.298,0x292e28)
    }
  }
  const d=3.617*signo
  caja(s,6.613,d,.222,.731,1.061,0x252724)
  for(const n of [-1,1]){
    const x=d+.239*n
    const encendido=0xff8a61
    for(const j of [-1,0,1])caja(s-.116,6.613+.247*j,x,.018,.042,.308,n<0?encendido:0x514d45)
    for(const j of [-1,1])for(const k of [-1,1])
      caja(s-.121,6.613+.123*j,x+.156*k,.028,.207,.045,(n<0?k===j:k===1)?encendido:0x514d45)
  }
}

function parterre(L,cruce){
  return bloqueo=>{
    for(let i=.694;i<L-.344;i+=.723)bloqueo(i,0,1.21)
    return g=>{
      const {caja,tubo,viga,verde}=g
      isletaFlores(g,[1.199,L-1.194,1.186],[5.312,L-2.899,1.063])
      for(const s of [5.31,L-2.899]){
        tubo(s,.466,0,1.062,.102,cal)
        tubo(s,.53,0,.951,.047,0x807552)
      }
      for(const s of L<27?[6.215]:[6.215,L-4.11]){
        tubo(s,5.446,0,.086,10.097,HIERRO|0x9f3832)
        tubo(s,1.227,0,.132,1.497,HIERRO|rojo)
        for(const a of lados){
          viga([s,10.404,0],[s,10.548,a*1.016],.054,rojo)
          caja(s,10.543,a*1.117,.331,.153,.651,0x8b877b)
          caja(s,10.431,a*1.181,.288,.102,.509,0xf1ebc8)
        }
      }
      if(cruce)contador(g,1.291,1)
      else {
        for(const k of lados)tubo(4.875,1.548,k*.491,.031,2.317,hierro)
        caja(4.875,2.686,0,.066,1.211,1.167,0xe9ec7c)
        viga([4.824,2.346,.21],[4.824,2.807,-.172],.089,hierro)
        viga([4.824,2.794,-.221],[4.824,2.573,-.219],.087,hierro)
        viga([4.824,2.814,-.211],[4.824,2.849,.032],.084,hierro)
      }
      const r=random(Math.floor(L*49))
      for(let s=9.862;s<L-7;s+=4.56+r()*2.842){
        verde.vaso(s,.47,0,1.45+.55*r(),{ralo:.35*r()})
      }
    }
  }
}

function periodista(bloqueo,plantar){
  // La plataforma deja dos accesos abiertos a los lados y el centro libre.
  const parterres=[[-4,-20.6,1.264,2.92,.14],[.85,-8.13,1.652,4.452,-.507],[-7.23,.87,1.344,3.918,.147],[5.694,1.142,1.922,4.926,-.138],[-1.667,5.174,3.183,1.146,-.044]]
  const luces=[[-6.873,-11.412],[2.81,-7.171],[7.512,5.521]]
  for(const [s,d] of luces)bloqueo(s,d,.258)
  for(const t of [-.861,-.434,0,.434,.861])bloqueo(1.084+t,3.172,.393)
  plantar(-4,-20.6,5.871,'bare')
  plantar(-6.896,.762,6.312,'thin')
  plantar(5.663,.538,5.676,'pruned')
  for(const [x,d,b,l,a] of parterres){
    const ancho=b>l
    for(let t=-Math.abs(l-b);t<Math.abs(l-b)+.01;t+=.514){
      bloqueo(x+t*(ancho?cos(a):sin(a)),d+t*(ancho?-sin(a):cos(a)),Math.min(b,l)+.278)
    }
  }
  return g=>{
    const {caja,viga,tubo,globo,verde}=g
    for(let i=0;i<3;i++)caja(-3.53,.192+i*.157,-11.491+.346*i,5.789,.145,.37,i===2?0xca996f:0xbb865d)
    caja(-3.317,.353,-7.687,6.372,.483,5.686,0xd3ba9c)
    for(let i=0;i<3;i++)caja(-3.317,.205+.153*i,-3.954-.351*i,6.354,.161,.368,0xbb865d)
    for(const [x,d,b,l,a] of parterres){
      const p=(s,y,t)=>[x+s*cos(a)+t*sin(a),y,d-s*sin(a)+t*cos(a)]
      caja(x,.436,d,2*b,.626,2*l,rojo,a)
      caja(x,.765,d,2*b+.118,.088,2*l+.133,0xd76a4a,a)
      const [bb,ll]=[b-.12,l-.12]
      verde.lecho(b>l?[p(-bb,.84,-ll),p(bb,.84,-ll)]:[p(-bb,.84,-ll),p(-bb,.84,ll)],b>l?[p(-bb,.84,ll),p(bb,.84,ll)]:[p(bb,.84,-ll),p(bb,.84,ll)],{desgaste:.3+b%1*.2,seco:.4+l%1*.3,troncos:[[-4,-20.6,1],[-6.896,.762,1],[5.663,.538,1]]})
      for(const signo of lados)for(const largo of [true,false]){
        const L=largo?b:l,n=Math.ceil(2*L/.353)
        const pt=(s,y)=>largo?p(s,y,signo*l):p(signo*b,y,s)
        for(const h of [.832,1.342])viga(pt(-L,h),pt(L,h),.032,cal)
        for(let i=0;i<n;i++){
          const s=2*L*(i+.5)/n-L
          viga(pt(s-L/n,.822),pt(s+L/n,1.426),.024,cal)
          viga(pt(s+L/n,.822),pt(s-L/n,1.426),.024,cal)
        }
      }
      for(let i=0;i<5;i++){
        const q=p(b*.519*cos(i*2.4),.8,l*.629*sin(i*2.4)),t=(i+b)%3
        t<1?verde.vaso(...q,.95+t*.2):verde.recortado(...q,[.36,.62+t*.12,.34],{especie:'ligustro',giro:i})
      }
    }
    for(const [s,d] of luces){
      tubo(s,2.836,d,.073,5.427,rojo)
      globo(s,5.752,d,.212,0xfdf5df,.313)
    }
    banco(g,1.084,3.172,1)
  }
}

function achaval(bloqueo,plantar){
  const parches=[[-28.1,-17.753,-5.866,1.424],[-12.975,-4.676,-4.56,2.717],[-1.514,9.978,-6.027,2.594],[-3.3,6.1,2.489,2.846],[7.053,8.421,9.696,1.699]]
  for(const [a,b,d,r] of parches){
    for(let x=a;x<b+.1;x+=.864)bloqueo(x,d,r+.056)
    // En la jardinera redonda sólo cabe el pino.
    if(b-a>2)plantar(a+.239,d,6.513,'bare')
    plantar(b-.511,d,b<0?6.689:9.481,b<0?'thin':'pine')
  }
  for(const x of [-8.43,1.18,7.76])bloqueo(x,-.674,.386)
  return g=>{
    for(const [a,b,d,r] of parches)jardin(g,a,b,d,r,.359,undefined,true,undefined,{desgaste:.2+r%1*.25,seco:.3+r%.5,troncos:[[a+.239,d,1.2],[b-.511,d,1.3]]})
    for(const x of [-8.43,1.18,7.76])banco(g,x,-.674,-1)
    farol(g,-1.31,-.622)
    farol(g,7.331,6.06)
  }
}

function monumento({caja,globo,tubo,viga},x) {
  // Busto del paseo frente al Jesús María, sobre pedestal acanalado.
  const bronce=0x8e7550,luces=0xaf965f,gris=0x818984
  caja(x,.766,0,1.82,.224,1.78,0xd8d0c3)
  caja(x,1.912,0,1.071,2.273,1.269,gris)
  caja(x,2.591,0,.88,3.445,.841,0xdadbd0)
  for(const s of lados){
    caja(x,1.892,s*.523,1.133,2.063,.208,0xbfc2bd)
    for(let i=0;i<4;i++)caja(x+.583,1.895,s*(.348+i*.084),.048,1.973,.024,gris)
  }
  caja(x+.46,3.839,0,.055,.461,.566,0x544b39)
  caja(x+.586,2.084,0,.06,.478,.536,bronce)
  for(let i=0;i<4;i++)caja(x+.625,2.193-i*.073,0,.012,.02,i===3?.236:.431,luces)
  caja(x,4.36,0,1.035,.114,1.02,0xf5f0e4)
  tubo(x,4.491,0,.286,.185,bronce)
  globo(x,4.662,0,.307,bronce,.224)
  for(const s of lados){
    globo(x-.04,4.812,s*.204,.222,bronce,.142)
    viga([x+.232,4.639,0],[x+.157,4.941,s*.17],.044,luces)
  }
  tubo(x,4.946,0,.137,.189,bronce)
  globo(x+.034,5.213,0,.202,bronce,.289)
  globo(x-.013,5.373,0,.215,0x776445,.172)
  globo(x+.224,5.154,0,.044,luces,.06)
}

// El separador al este de Velasco no figura como parque en el plano.
// En las dos panorámicas se distinguen el arenero, el tobogán, las
// barras y los subibajas entre dos sendas peatonales arboladas.
function juegos(bloqueo,plantar){
  const bancas=[[6.776,-2.985],[16.268,3.171],[29.041,-2.997],[40.023,3.139],[48.75,-3.084]]
  const faroles=[3.344,20.742,36.66,53.817]
  const muros=[[4.15,14.211],[16.25,29.89],[32.07,41.35],[43.65,52.671]]
  const arboles=[]
  for(const s of lados) {
    for(const x of [5.397,12.618,21.792,28.573,35.346,43.169,50.813]){
      const a=x+(s>0?.623:0),d=s*4.04
      plantar(a,d,5.104+.942*sin(x),'bare')
      arboles.push([a,d])
    }
    for(const [a,b] of muros)for(let x=a;x<b;x+=.356)bloqueo(x,s*2.127,.236)
  }
  for(const [s,d] of bancas)for(let t=-.81;t<=.83;t+=.402)bloqueo(s+t,d,.442)
  for(const x of faroles)bloqueo(x,x===3.344?0:-3.24,.291)
  for(let s=6.497;s<11.2;s+=.513)bloqueo(s,0,.572)
  for(const s of lados)for(const x of [20.25,24.873])bloqueo(x,.84*s,.21)
  for(const x of [21.423,23.717])bloqueo(x,0,.412)
  for(let x=33.029;x<=39.619;x+=3.231)bloqueo(x,0,.279)
  for(const x of [45.91,49.412])for(let d=-1.37;d<1.51;d+=.311)bloqueo(x,d,.306)
  return g=>{
    const {caja,tubo,paño,viga,globo}=g
    const amarillo=0xe6b941,verde=0x417760,gris=0xb7b8aa
    jardin(g,4.721,52.571,0,4.713,.126,.003,false,0xc0b2a5)
    for(const [a,b] of muros){
      caja((a+b)/2,.152,0,b-a,.049,4.166,0xc4ae8d)
      for(const k of lados){
        caja((a+b)/2,.414,k*2.127,b-a,.584,.221,k<0?rojo:cal)
        caja((a+b)/2,.715,k*2.127,b-a,.088,.255,rojo)
        for(const extremo of [a+.327,b-.327])for(const t of lados){
          caja(extremo+.166*t,.438,2.127*k,.158,.629,.265,k<0?cal:rojo)
        }
      }
    }
    for(const [a,b] of bancas)banco(g,a,b,-Math.sign(b))
    for(const [x,d] of arboles){
      caja(x,.154,d,.949,.053,.901,0x877660)
      for(const k of lados){
        caja(x+k*.478,.201,d,.098,.161,.961,cal)
        caja(x,.201,d+k*.458,1.036,.161,.087,cal)
      }
    }
    for(const x of faroles)farol(g,x,x===3.344?0:-3.24)
    // Tobogán con escalera, plataforma y pasamanos.
    const perfil=[[6.224,.438],[6.917,.564],[7.284,.703],[9.658,2.422],[10.23,2.422]]
    for(let i=1;i<perfil.length;i++){
      const [x,y]=perfil[i-1],[a,b]=perfil[i]
      paño([x,y,-.336],[a,b,-.336],[a,b,.336],[x,y,.336],gris)
      for(const k of lados)paño([x,y-.046,k*.338],[a,b-.046,k*.338],[a,b+.176,k*.338],[x,y+.176,k*.338],amarillo)
    }
    for(const k of lados){
      const d=k*.379
      viga([9.691,.172,d],[9.691,3.171,d],.072,rojo)
      viga([11.336,.162,d],[10.037,3.174,d],.073,rojo)
      viga([9.691,3.171,d],[10.037,3.174,d],.071,rojo)
      viga([6.642,.172,d],[6.642,.522,d],.072,rojo)
    }
    for(let i=0;i<8;i++) {
      const h=.397+.267*i
      caja(11.402-.431*h,h,0,.167,.051,.738,verde)
    }
    // Columpios de hierro.
    for(const x of [20.25,24.873])for(const k of lados)
      viga([x,.181,k*.843],[x,2.83,0],.087,rojo)
    viga([20.184,2.83,0],[24.94,2.83,0],.119,verde)
    for(const x of [21.423,23.717]){
      for(const k of lados)viga([x+k*.304,.618,0],[x+k*.304,2.87,0],.024,hierro)
      caja(x,.626,0,.688,.077,.347,amarillo)
    }
    for(let j=0;j<3;j++){
      const h=2.067+.251*j
      tubo(33.029+j*3.231,h*.5,0,.054,h,j===1?amarillo:rojo)
      if(j<2)viga([33.029+j*3.231,h,0],[33.029+(j+1)*3.231,h,0],.066,hierro)
    }
    for(const x of [45.91,49.412]){
      for(const k of lados){
        const z=k*.167
        tubo(x,.498,z,.072,.686,rojo)
        globo(x,.858,z,.107,verde)
        viga([x,.786+.342*k,k*.872],[x,1.184+.342*k,k*.872],.061,rojo)
        viga([x-.262,1.184+.342*k,k*.872],[x+.262,1.184+.342*k,k*.872],.046,verde)
        caja(x,.881+.514*k,k*1.309,.402,.087,.427,rojo,0,-.374)
      }
      viga([x,.203,-1.568],[x,1.436,1.568],.151,amarillo)
    }
  }
}

function paseoPotosi(obstaculo,arbol) {
  for(let s=.09;s<88.27;s+=.63)obstaculo(s,0,.938)
  for(let i=0;i<4;i++)obstaculo(-.388,(i-1.5)*.615,.265)
  for(const s of [41.286,60.19,81.139])arbol(s,0,6.29+(s%2),'copa')
  return g=>{
    const {caja,tubo,globo,viga,verde}=g
    const r=random(49115)
    const lamp=CHAPA|0xabb0a7,pintura=HIERRO|0xa85841
    for(let i=0;i<5;i++){
      const a=17.628*i
      jardineraPotosi(g,a+8.8,17.31,.692,.45,3.87,.6,.735,i*23+90,i,[41.286,60.19,81.139].map(s=>[s,0,.9]))
      for(const s of [a+2.436,a+5.061,a+8.786,a+12.384,a+15.817]){
        if(s>40&&s<43||s>59&&s<62||s>80&&s<82)continue
        const y=s===a+8.786?.813:.496,h=.9+.363*r()
        verde.vaso(s,y+.02,(r()-.5)*.2,.55+h*.6,{ralo:.2*r()})
      }
    }
    for(const s of [1.172,31.813,63.814,87.219]){
      tubo(s,4.142,0,.082,8.104,pintura)
      tubo(s,.951,0,.121,1.477,HIERRO|0x8d3e32)
      for(const k of lados){
        viga([s,8.09,0],[s,8.311,k*1.378],.074,lamp)
        caja(s,8.299,k*1.473,.398,.19,.764,lamp)
        globo(s,8.19,k*1.523,.168,0xffedbf,.089)
      }
    }
    for(let i=0;i<4;i++){
      const d=(i-1.5)*.615
      for(let j=0;j<5;j++)tubo(-.388,.079+j*.137,d,.074,.142,j%2?0xe8ab43:hierro)
    }
  }
}

// Desde el pasaje Arcilia Ortuño se ve entre las dos alas del
// Policlínico un depósito elevado, abierto por debajo del tanque.
function torreCNS(){
  return ({caja,tubo,viga})=>{
    const verde=0x276357,pilares=0xf5f2e8
    for(const a of lados)for(const b of lados){
      caja(a*1.278,8.104,b*1.563,.346,16.21,.355,pilares)
    }
    for(const h of [5.524,10.847,16.083]){
      for(const k of lados){
        caja(0,h,k*1.563,2.208,.439,.311,verde)
        caja(k*1.278,h,0,.307,.439,2.772,verde)
      }
    }
    caja(0,16.329,0,3.835,.398,4.431,verde)
    caja(0,17.748,0,3.933,2.633,4.479,pilares)
    caja(0,19.084,0,4.028,.153,4.623,verde)
    caja(.924,19.313,.272,.954,.369,1.011,0x969284)
    for(const x of [-.286,.286])tubo(x,8.246,.396,.045,16.31,0x617b72)
    for(let j=0;j<44;j++)caja(0,.556+j*.359,.396,.592,.034,.049,0x637571)
    for(let j=0;j<10;j++){
      const u=-1.967+j*.429
      viga([u,16.527,-2.247],[u,19.008,-2.247],.013,0xc0b9ac)
    }
  }
}
