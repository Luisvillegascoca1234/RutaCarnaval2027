import {random} from './path'
import {cuadra,acera} from './predios'
import {reloj,puesto} from './plazuelaPadilla'

import {puntoUnion, anguloUnion, entradasEste, entradasCostado, norte, sur, desnivel} from './pisoUnion'

// El antiguo recorte del parque se mantiene como referencia de las tres
// aceras. Las estructuras están dentro del paseo elevado.
const publico={paseo:true,aparcar:[]}
export const acerasUnion=[
  ...cuadra('6 DE OCTUBRE','AROMA','RODRÍGUEZ',acera(-522.68,270.37,[],{
    ...publico,poda:true,dobleAmarilla:true,ensanche:1.34,semaforo:'fin',rojo:true,frenteCruce:true,
    arboles:[7.9,13.76,18.87,24.98,30.12,35.43,41.26,46.82,52.45,58.01,63.82,69.17,74.9,80.12,85.08],
    postes:[2.1,36.93,68.07,97.96],aparcar:[16.68,37,53.72,69.33,86.13],
  })),
  ...cuadra('AROMA','PRESIDENTE MONTES','6 DE OCTUBRE',acera(-565.81,272.14,[],{
    ...publico,arboles:[9.19,16.92,24.17,33.23],poda:true,sinInicio:true,postes:[42.72],
  })),
  ...cuadra('RODRÍGUEZ','PRESIDENTE MONTES','6 DE OCTUBRE',acera(-537.02,370.95,[],{
    ...publico,arboles:[5.292,11.671,19.934,27.821,35.334],poda:true,sinInicio:true,postes:[7.6,37.6],aparcar:[13.9,26,34.6],
  })),
]



const {PI,sin,cos}=Math
const nacar=0xe8e5d7,rojo=0xad533c,ocre=0xe1ac52,verja=0x306452,piedra=0xb6ad98
const dos=[-1,1]
const nivel=.123+desnivel
const columnas=Array.from({length:21},(_,i)=>16.65+3.397*i)
const puntoMedio=53.82
const lamparas=[[6.66,6.26],[11.5,26.8],[17.29,11.72],[30.64,12.17],[42.24,11.47],[65.15,11.47],
  [77.08,12.36],[89.51,11.22],[95.69,7.41],[44.36,22.67],[62.45,22.72],[54.82,12.24],
  [21.44,33.47],[39.88,33.1],[70.67,33.1],[86.21,33.16],[94.91,26.67]]
const arboles=[
  [12.4,17.7,15.6,'pine'],[15.7,26.41,13.7,'thin'],[19.08,21.15,13.92,'frondoso'],
  [23.71,9.57,7.87,'pruned'],[24.6,23.83,11.12,'bare'],[29.52,21.33,15.98,'thin'],
  [35.83,23.61,9.76,'pruned'],[40.98,20.94,16.77,'bare'],[38.73,29.98,9.36,'pruned'],
  [46.52,8.47,15.98,'frondoso'],[42.51,36.8,11.44,'pine'],[66.83,8.31,12.36,'thin'],
  [69.38,25.12,16.74,'thin'],[76.47,22.71,14.53,'bare'],[85.18,15.86,15.93,'thin'],
  [88.21,18.87,15.82,'frondoso'],[87.61,23.64,11.25,'bare'],[83.72,37.64,8.27,'thin'],
  [95.51,30.21,16.51,'pine'],[81.02,15.34,9.54,'pruned'],[74.3,33.5,7.26,'bare'],
]
for(let i=0;i<10;i++)arboles.push([20.67+6.85*i,7.53,6.07+(i%3)*.285,'copa'])

// Diagonales y tamaño relativo de los canteros según la toma vertical
// de Historia viva del Parque de la Unión Nacional, páginas 6 y 7.
const jardines=[
 [[16.34,6.8],[44.9,6.8],[48.4,10.24],[48.4,14.6],[44.76,17.55],[33.76,12.28],[16.34,12.28]],
 [[16.31,14.68],[31.8,14.68],[31.8,18.73],[29.33,20.19],[28.73,22.26],[16.31,22.26]],
 [[16.31,24.27],[29.44,24.27],[32.02,26.85],[32.02,32.2],[16.31,32.2]],
 [[34.19,14.72],[41.57,18.35],[43.91,20.21],[43.91,23.56],[36.04,31.95],[34.19,31.95],[34.19,26.91],[36.99,24.2],[36.99,20.33],[34.19,18.65]],
 [[16.65,34.23],[36.41,34.23],[36.99,37.13],[16.65,37.13]],
 [[39.1,33.1],[45.22,25.72],[48.2,27.67],[48.2,34.78],[42.74,37.57],[39.1,37.57]],
 [[58.67,27.72],[62.1,25.51],[69.49,32.43],[68.17,37.55],[62.97,37.55],[58.67,34.73]],
 [[70.59,34.36],[88.67,34.36],[88.67,37.49],[70.59,37.49]],
 [[62.87,20.86],[71.5,14.32],[74.95,14.32],[74.95,31.92],[72.27,31.92],[62.87,23.85]],
 [[77.11,14.32],[86.97,14.32],[88.86,16.25],[88.86,30.83],[87.68,31.97],[77.11,31.97]],
 [[58.61,6.8],[84.8,6.8],[88.58,11.92],[70.91,11.92],[62.69,18.02],[58.61,14.8]],
]
const circulo=(s,d,radio,n=20)=>Array.from({length:n},(_,i)=>[s+radio*cos(i*2*PI/n),d+radio*sin(i*2*PI/n)])
jardines.push(circulo(33.07,22.41,1.857))

// Bancas victorianas del parque: alineadas con los vanos de la pérgola y
// respaldadas en paralelo a los canteros, dejando libres veredas y accesos.
function enBorde(k,arista,t=.5,retiro=.52){
  const ring=jardines[k]
  let area=0
  for(let i=0;i<ring.length;i++){
    const [x1,y1]=ring[i],[x2,y2]=ring[(i+1)%ring.length]
    area+=x1*y2-x2*y1
  }
  const signo=area>0?1:-1
  const a=ring[arista],b=ring[(arista+1)%ring.length]
  const ds=b[0]-a[0],dd=b[1]-a[1],L=Math.hypot(ds,dd)
  const nx=signo*dd/L,nz=-signo*ds/L
  return [a[0]+ds*t+nx*retiro,a[1]+dd*t+nz*retiro,nx,nz]
}
const enVano=i=>[columnas[i]+3.397/2,6.14,0,-1]
const bancas=[
  // Bajo la pérgola, centradas entre columnas (4 norte + 4 sur).
  enVano(0),enVano(2),enVano(4),enVano(6),
  enVano(13),enVano(15),enVano(17),enVano(19),
  // Plazoleta central y frente del Escudo Nacional.
  enBorde(0,2,.5,.52),enBorde(10,5,.3,.52),
  enBorde(0,3,.5,.52),enBorde(10,4,.5,.52),
  // Cuatro paseos diagonales principales.
  enBorde(3,0,.52,.5),enBorde(3,3,.5,.52),
  enBorde(8,0,.5,.52),enBorde(8,4,.28,.5),
  // Entorno del árbol histórico (1938) y corredores longitudinales este.
  enBorde(2,1,.5,.49),
  enBorde(0,5,.56,.5),enBorde(10,2,.42,.5),
  // Terrazas de Aroma, Rodríguez, paseo oeste y flancos de la glorieta.
  enBorde(1,5,.5,.52),enBorde(2,4,.28,.52),enBorde(9,2,.5,.52),
  enBorde(4,2,.28,.52),enBorde(4,2,.72,.52),
  enBorde(5,3,.5,.52),enBorde(6,4,.5,.52),
  enBorde(7,2,.14,.52),enBorde(7,2,.7,.52),
]

// Banca colonial de fierro fundido negro con volutas y listones de madera
// barnizada, según fotografías del Parque de la Unión Nacional.
function bancaUnion({caja,viga},s0,d0,nx,nz){
  const giro=Math.atan2(nx,nz)
  const hierro=0x1f2525,hierro2=0x2d3534
  const maderas=[0xcf8c44,0xc37f39,0xd8964e,0xba7734,0xc98640]
  const pt=(u,y,v)=>[s0+u*nz+v*nx,nivel+y,d0-u*nx+v*nz]
  const pieza=(u,y,v,l,h,f,col,rx=0)=>caja(...pt(u,y,v),l,h,f,col,giro,rx)
  const barra=(a,b,r,col)=>viga(pt(...a),pt(...b),r,col)
  // 5 listones del asiento (borde frontal redondeado hacia abajo) y 5 del respaldo.
  const asiento=[[.423,.228,.028,.065,.46],[.441,.156,.025,.063,-.04],[.432,.078,.025,.063,-.1],[.42,0,.025,.063,-.13],[.406,-.078,.025,.063,-.16]]
  for(const [i,[y,v,h,f,rx]] of asiento.entries())pieza(0,y,v,1.74,h,f,maderas[i],rx)
  const respaldo=[[.502,-.174,.06,.024,-.19],[.578,-.194,.06,.024,-.22],[.656,-.216,.06,.024,-.24],[.735,-.24,.06,.024,-.27],[.816,-.267,.068,.025,-.3]]
  for(const [i,[y,v,h,f,rx]] of respaldo.entries())pieza(0,y,v,1.74,h,f,maderas[(i+2)%5],rx)
  // Costados de fierro fundido que enmarcan los extremos de los listones sin cruzarlos.
  for(const k of dos){
    const u=k*.888,ui=k*.846
    pieza(u,.012,.238,.066,.024,.094,hierro)
    pieza(u,.012,-.248,.066,.024,.094,hierro)
    // Patas curva frontal y trasera.
    barra([u,.02,.236],[u,.22,.198],.036,hierro)
    barra([u,.22,.198],[u,.414,.188],.038,hierro)
    barra([u,.02,-.244],[u,.215,-.188],.036,hierro)
    barra([u,.215,-.188],[u,.386,-.156],.038,hierro)
    // Cuna metálica bajo el asiento y espina curva por detrás del respaldo.
    barra([ui,.392,.226],[ui,.414,.158],.028,hierro)
    barra([ui,.414,.158],[ui,.395,0],.03,hierro)
    barra([ui,.395,0],[ui,.378,-.164],.03,hierro)
    barra([ui,.378,-.164],[ui,.592,-.222],.028,hierro)
    barra([ui,.592,-.222],[ui,.825,-.296],.026,hierro)
    // Bastidor lateral exterior que abraza el perfil de asiento y respaldo hasta la voluta superior.
    barra([u,.414,.188],[u,.402,0],.032,hierro)
    barra([u,.402,0],[u,.386,-.156],.032,hierro)
    barra([u,.386,-.156],[u,.595,-.218],.032,hierro)
    barra([u,.595,-.218],[u,.83,-.293],.03,hierro)
    barra([u,.83,-.293],[u,.862,-.312],.032,hierro2)
    // Apoyabrazos curvo continuo con voluta frontal, totalmente unido al costado exterior.
    barra([u,.414,.188],[u,.505,.218],.034,hierro)
    barra([u,.505,.218],[u,.578,.224],.035,hierro)
    barra([u,.578,.224],[u,.618,.196],.038,hierro2)
    barra([u,.618,.196],[u,.608,.146],.036,hierro)
    barra([u,.608,.146],[u,.588,-.045],.034,hierro)
    barra([u,.588,-.045],[u,.586,-.214],.033,hierro)
    barra([u,.595,.135],[u,.408,.07],.024,hierro2)
    // Filigrana calada victoriana con vástago central y rosetón solidario.
    barra([u,.145,.212],[u,.222,.002],.024,hierro2)
    barra([u,.222,.002],[u,.145,-.206],.024,hierro2)
    barra([u,.222,.002],[u,.402,.002],.022,hierro2)
    barra([u,.222,.002],[u,.325,.118],.021,hierro2)
    barra([u,.325,.118],[u,.408,.015],.021,hierro2)
    barra([u,.222,.002],[u,.322,-.112],.021,hierro2)
    barra([u,.322,-.112],[u,.396,-.015],.021,hierro2)
    pieza(u,.312,.002,.038,.058,.058,hierro2)
  }
  // Fleje central de refuerzo por debajo/detrás de los listones y tirantes inferiores.
  barra([0,.406,.21],[0,.392,0],.022,hierro)
  barra([0,.392,0],[0,.378,-.164],.022,hierro)
  barra([0,.378,-.164],[0,.82,-.294],.022,hierro)
  barra([-.888,.222,.002],[.888,.222,.002],.022,hierro)
  for(const k of dos)barra([0,.378,-.16],[k*.888,.215,-.188],.018,hierro)
}

function tramo(a,b,paso,poner){
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/paso)
  for(let j=0;j<n;j++)poner(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,j)
}
function bordes(p,fn){
  for(let j=0;j<p.length;j++)fn(p[j],p[(j+1)%p.length])
}
function macizo(g,ring,k){
  const {caja,paño,viga,globo,verde}=g
  const x0=ring.reduce((a,p)=>a+p[0],0)/ring.length
  const z0=ring.reduce((a,p)=>a+p[1],0)/ring.length
  const y=nivel+.129,mezcla={desgaste:.18+k%4*.07,seco:.3+k*5%7*.06}
  verde.parche(ring.map(([x,z])=>[x,y,z]),{...mezcla,troncos:arboles.map(([x,z])=>[x,z,1.2])})
  bordes(ring,(a,b)=>{
    const p=(v,h)=>[v[0],h,v[1]]
    const y1=y+.327
    viga(p(a,y-.013),p(b,y-.013),.184,k%3?0xd79a59:0xc8784c)
    // Reja de perfiles verdes y postes amarillos.
    viga(p(a,y1),p(b,y1),.027,verja)
    viga(p(a,y+.095),p(b,y+.095),.019,verja)
    tramo(a,b,.269,(x,z,j)=>{
      const par=j%6===0,m=par?.047:.021
      caja(x,y+.246,z,m,par?.518:.384,m,par?0xe9c043:verja)
      if(!par)globo(x,y+.439,z,.021,verja,.054)
    })
  })
  if(k===11)for(let i=0;i<14;i++){
    const q=t=>[x0+1.55*cos(t*PI/7),y-.02,z0+1.55*sin(t*PI/7)]
    verde.seto(q(i),q(i+1.04),.34,.32+.05*sin(i*2.1),{especie:'boj'})
  }
  else for(let i=0;i<7;i++){
    // El macizo del centro mezcla mata suelta, bola de tijera y flor.
    const a=i*2.399+k,x=x0+cos(a)*(.25+i*.19),z=z0+sin(a)*(.2+i*.15),t=(i+k)%4
    if(t===0)verde.recortado(x,y-.02,z,[.46,.74,.44],{especie:'ligustro',giro:i})
    else if(t===2)verde.flores(x,y-.01,z,.36,.44,[0xe6d3a0,0xc5686a,0xd9b23f][(i+k)%3])
    else verde.vaso(x,y-.02,z,.75+.13*i%.5)
  }
}

// La columnata de piedra tiene dos hileras de apoyos, una cara tallada
// bajo el capitel y viguetas verdes separadas por luz de cielo.
function pergola({caja,viga}) {
  for(const d of [2.699,5.475]){
    for(const [i,s] of columnas.entries()){
      const tono=i%3?0xaea699:0xbbb19e
      caja(s,nivel+.282,d,.573,.564,.583,piedra)
      caja(s,nivel+1.769,d,.42,2.519,.44,tono)
      for(const y of [.523,.622,2.793,2.916,3.079])
        caja(s,nivel+y,d,y>2?.611:.542,.122,y>2?.621:.546,y>2?0xc5bcaa:0x918a7f)
      for(const k of dos)for(const x of [-.102,0,.102])
        caja(s+x,nivel+1.707,d+.222*k,.019,1.812,.019,0x928d7e)
      for(const k of dos)viga([s,nivel+2.811,d],[s+.488*k,nivel+3.16,d],.133,tono)
    }
    caja((columnas[0]+columnas.at(-1))/2,nivel+3.239,d,69.65,.217,.167,0x447461)
  }
  for(let j=0;j<83;j++) {
    const s=columnas[0]-.782+j*.85
    caja(s,nivel+3.461,4.058,.137,.212,4.057,j%4?0x548268:0x5e8b75)
    for(const d of [2.0,6.122])caja(s,nivel+3.463,d,.15,.173,.177,0x62826f)
  }
}

// Plataforma y balaustrada blanca en los lados de Aroma y Rodríguez.
function plataforma(g) {
  const {paño,caja,viga,tubo,globo}=g
  const esquinas=[[norte(2.4),2.4],[sur(2.4),2.4],[sur(42.45),42.45],[norte(42.45),42.45]]
  paño(...esquinas.slice().reverse().map(([s,d])=>[s,nivel,d]),0xd2b8a3)
  bordes(esquinas,([s,d],[S,D])=>{
    paño([s,nivel,d],[S,nivel,D],[S,.113,D],[s,.113,d],0xb67348)
    viga([s,nivel-.1,d],[S,nivel-.1,D],.125,rojo)
  })
  // Juntas de las baldosas. Son coplanarias entre sí y a distinta cota
  // que la superficie peatonal, por debajo de los canteros.
  for(let d=2.421;d<42.44;d+=.746)viga([norte(d),nivel+.001,d],[sur(d),nivel+.001,d],.017,0xae9989)
  for(let i=1;i<124;i++) {
    const s=d=>norte(d)+(sur(d)-norte(d))*i/124
    viga([s(2.41),nivel,2.41],[s(42.44),nivel,42.44],.018,0xb89a83)
  }
  function balaustrada(a,b){
    const x=h=>[a[0],h,a[1]], z=h=>[b[0],h,b[1]]
    viga(x(nivel+.093),z(nivel+.093),.172,rojo)
    viga(x(nivel+.783),z(nivel+.783),.177,rojo)
    viga(x(nivel+.667),z(nivel+.667),.084,nacar)
    tramo(a,b,.347,(s,d,j)=>{
      if(j%13===0){
        caja(s,nivel+.47,d,.394,.944,.393,nacar)
        caja(s,nivel+.962,d,.453,.096,.449,rojo)
        tubo(s,nivel+1.123,d,.118,.301,rojo)
        globo(s,nivel+1.307,d,.211,0xd9976e,.126)
      }else{
        tubo(s,nivel+.399,d,.064,.504,nacar)
        globo(s,nivel+.401,d,.119,nacar,.176)
        for(const y of [.175,.591])caja(s,nivel+y,d,.168,.116,.168,nacar)
      }
    })
  }
  const escalera=(a,b,dx,dz)=>{
    for(let i=0;i<4;i++){
      const y=.123+(i+1)*desnivel/4,t=1.68-.42*i
      const pos=(p,d,h)=>[p[0]+dx*d,h,p[1]+dz*d]
      paño(pos(a,t,y),pos(b,t,y),pos(b,t-.423,y),pos(a,t-.423,y),0xc3bcb0)
      paño(pos(a,t,y-.186),pos(b,t,y-.186),pos(b,t,y),pos(a,t,y),0x8c8175)
      viga(pos(a,t,y-.022),pos(b,t,y-.022),.056,0xcdc6b8)
      for(const p of [a,b]) {
        const h=y+.129
        paño(pos(p,t,.122),pos(p,t-.427,.122),pos(p,t-.427,h+.179),pos(p,t,h),0xdaa467)
        viga(pos(p,t,h),pos(p,t-.423,h+.179),.208,rojo)
      }
    }
  }
  for(const [a,b] of entradasEste)escalera([a,2.4],[b,2.4],0,-1)
  for(const f of [norte,sur]){
    const p=d=>[f(d),d]
    for(const [a,b] of entradasCostado)escalera(p(a),p(b),f===norte?-1:1,0)
    for(const [a,b] of [[2.4,10.4],[15.08,32.61],[37.64,42.4]])balaustrada(p(a),p(b))
  }
  for(const [a,b] of [[norte(2.4),9.6],[14.9,86.7],[92.1,sur(2.4)]])balaustrada([a,2.4],[b,2.4])
}
function glorieta({caja,tubo,viga,paño},s,d){
  const p=(i,r,h)=>[s+cos(PI*(i+.5)/4)*r,nivel+h,d+sin(PI*(i+.5)/4)*r]
  for(let i=0;i<8;i++){
    const [x,,z]=p(i,3.241,.11)
    const apoyo=i%2?.377:.396
    caja(x,nivel+1.668,z,apoyo,3.336,apoyo,0xf2cc8b,-(i+.5)*PI/4)
    caja(x,nivel+.309,z,.531,.611,.531,0xe0a660,-(i+.5)*PI/4)
    caja(x,nivel+3.188,z,.549,.401,.549,nacar,-(i+.5)*PI/4)
    paño(p(i,3.722,.087),p(i+1,3.722,.087),p(0,0,.087),p(0,0,.087),0xe7d5be)
    viga(p(i,3.614,3.344),p(i+1,3.614,3.344),.267,nacar)
    viga(p(i,3.764,3.477),p(i+1,3.764,3.477),.157,0x6b5342)
    paño(p(i,3.859,3.583),p(i+1,3.859,3.583),p(0,0,5.069),p(0,0,5.069),0xba6442)
    for(let j=0;j<13;j++) {
      const a=p(i,3.867,3.611),b=p(i+1,3.867,3.611)
      viga(a.map((q,k)=>q+(b[k]-q)*j/13),p(0,.001,5.102),j?.047:.124,j%3?0xc9754b:0xd78558)
    }
  }
  tubo(s,nivel+5.165,d,.095,.274,0x8b6449)
}
const colores=[
  [0xbb3939,0x247451],[0xf5f0df,0xd73736],[0xe53d35,0xeabd44],
  [0xb43238],[0xbd2c38,0xe7b332,0x24764e],[0x449552,0xedece4,0x449552],
  [0xd2333a,0xe8e7de],[0xf8f6ea,0x2b7248],[0xd9bc49,0x309053],
]
function escudo(g) {
  const {viga,tubo,paño,caja,globo,verde}=g
  const s=puntoMedio, d=26.85
  const p=(i,h)=>[s+7.586*cos(i*PI/28),nivel+h,d-6.825*sin(i*PI/28)]
  for(let i=0;i<28;i++){
    paño(p(i,.811),p(i+1,.811),p(i+1,0),p(i,0),0xb46044)
    viga(p(i,.835),p(i+1,.835),.137,ocre)
    viga(p(i,.173),p(i+1,.173),.163,rojo)
    viga(p(i,1.192),p(i+1,1.192),.028,verja)
    viga(p(i,.841),p(i,1.209),.035,verja)
  }
  verde.parche(Array.from({length:15},(_,i)=>p(i*2,.8)),{desgaste:.12,seco:.25,bombeo:.01})
  caja(s,nivel+.401,d,15.16,.802,.198,0xcf885a)
  // Relieve policromo rodeado de palmas y pares de banderas.
  const y=nivel+.895
  for(const k of dos){
    for(let i=0;i<7;i++){
      const x=s+k*(1.091+i*.182)
      viga([x,y,d-.941],[s+.878*k,y,d-3.875],.133,[0x247247,0xf1c132,0xc9333a][i%3])
      globo(s+k*1.827*cos(.108*i),y,d-2.961-.289*i,.271,0x649657,.167)
    }
    viga([s,y+.092,d-1.433],[s+k*1.64,y+.225,d-1.138],.283,0x282628)
    globo(s+k*.429,y+.136,d-3.117,.495,0xb88f4f,.131)
  }
  for(const [i,r] of [1.374,1.226,1.031,.794].entries())
    tubo(s,y+i*.057,d-3.055,r,.089,[ocre,0x325999,0xcae5ee,0x81afc9][i])
  globo(s-.343,y+.244,d-2.689,.301,0xf3c450,.148)
  globo(s+.171,y+.239,d-3.411,.495,0xad6944,.146)
  for(const [i,bandas] of colores.entries()){
    const x=s+(i-4)*1.705,z=d+.384,h=i===4?9.779:7.625
    caja(x,nivel+.537,z,1.332,1.092,.632,0xe8dcbc)
    caja(x,nivel+.674,z-.349,.931,1.027,.116,0x4b4240)
    globo(x,nivel+.667,z-.414,.328,0xb3995e,.362)
    tubo(x,nivel+h/2,z,.054,h,nacar)
    globo(x,nivel+h,z,.089,ocre)
    for(let b=0;b<bandas.length;b++){
      const f=(j,k)=>[x+.242*j,nivel+h-.125-1.228*(b+k)/bandas.length-.037*j-.114*sin(j*.982+i),z+.168*sin(.946*j+i)+.128*j]
      for(let j=0;j<7;j++)paño(f(j,0),f(j+1,0),f(j+1,1),f(j,1),bandas[b])
    }
  }
}

function vivero(g,s,d){
  const {caja,viga,tubo,paño,verde}=g
  const r=random(Math.round(d*2273))
  caja(s+.632,1.456,d,1.36,2.663,3.3,0x426e58)
  for(const k of dos){
    tubo(s-.964,1.356,d+1.59*k,.052,2.662,verja)
    viga([s+1.265,2.968,d+1.61*k],[s-1.613,2.453,d+1.61*k],.07,verja)
    caja(s+.039,1.23,d+1.542*k,1.887,2.231,.112,0x488264)
  }
  const p=(a,b)=>[s+a,2.758+.181*a+.086*cos(b*2.19),d+b]
  for(let i=0;i<7;i++){
    const a=i*.48-1.68
    paño(p(1.369,a),p(-1.72,a),p(-1.72,a+.48),p(1.369,a+.48),i%4?0x599376:0x74ad91)
  }
  for(let i=0;i<3;i++){
    const y=.187+i*.522
    caja(s-.917+.337*i,y,d,.448,.103,3.167,0x707556)
    for(let j=0;j<7;j++){
      const x=s-.962+i*.338,z=d+(j-3)*.438,h=.184+r()*.181
      tubo(x,y+h*.5,z,.15,h,0xb86741)
      tubo(x,y+h,z,.174,.06,0xdf8655)
      if(j%3)verde.mata(x,y+h,z,.2+r()*.2,{hojas:5})
      else verde.flores(x,y+h-.02,z,.17,.27,[0xc64f75,0xe3dccb,0xd9b23f][(i+j/3)%3])
    }
  }
}
// Equipamiento en las entradas y los dos pabellones de cubierta curva
// que se distinguen al fondo del parque mirando desde la 6.
function pabellones(g){
  const {caja,paño,viga,tubo}=g
  const s=94.034,d=23.14
  caja(s,nivel+1.717,d,4.92,3.434,9.693,nacar)
  for(const h of [.464,2.78,3.596])caja(s,nivel+h,d,5.168,.182,9.756,rojo)
  caja(s,nivel+3.463,d,6.054,.184,11.047,rojo)
  for(let i=-1;i<=1;i++){
    const b=d+3.132*i
    caja(s+2.493,nivel+1.231,b,.067,2.462,1.035,0x353932)
    caja(s+2.498,nivel+3.041,b,.062,.364,1.792,0x797460)
  }
  caja(s,nivel+4.21,d,2.97,1.317,2.218,0xc8ad84)
  caja(s,nivel+4.921,d,3.193,.143,2.801,rojo)
  for(const t of dos)tubo(s+.644*t,nivel+5.61,d,.563,1.231,0x4a5449)
  for(const [a,b,altura] of [[64.8,97.47,7.17],[13.7,36.1,5.946]]){
    caja((a+b)/2,altura/2,48.872,b-a,altura,12.79,0xc5aa8c)
    caja((a+b)/2,1.376,42.37,b-a,2.379,.259,b>90?0xc4d163:0xb47856)
    for(let i=0;i<8;i++){
      const x=a+(i+.5)*(b-a)/8
      caja(x,3.373,42.34,(b-a)/8-.78,1.272,.212,0x7d8c8d)
      caja(x,3.367,42.182,.101,1.353,.124,0xbba178)
      caja(x,altura-.424,42.323,(b-a)/8-.58,.542,.182,0xcbd0c8)
    }
    const p=(i,x)=>[x,altura+2.777*sin(i*PI/12),48.872-6.597*cos(i*PI/12)]
    for(let i=0;i<12;i++){
      paño(p(i,a-.172),p(i,b+.172),p(i+1,b+.172),p(i+1,a-.172),i%2?0xbcb7ab:0xbbc0bc)
      viga(p(i,a-.206),p(i,b+.206),.053,0xa49883)
      for(const x of [a,b])paño(p(i,x),p(i+1,x),[x,altura,48.872],[x,altura,48.872],nacar)
    }
  }
  caja(50.4,2.62,45.643,28.62,4.792,6.24,0xd5bc98)
  for(let i=0;i<8;i++){
    const x=38.21+i*3.494
    caja(x,2.116,42.371,3.481,3.691,.302,0xa5634c)
    caja(x,2.495,42.186,1.592,1.126,.144,0x725b4c)
    caja(x+1.639,2.298,42.106,.284,3.794,.573,0x83908d)
  }
}

function enLaTerraza(g) {
  return {
    caja:(x,y,z,...a)=>g.caja(x,y+desnivel,z,...a),
    tubo:(x,y,z,...a)=>g.tubo(x,y+desnivel,z,...a),
    globo:(x,y,z,...a)=>g.globo(x,y+desnivel,z,...a),
    viga:([x,y,z],[a,b,c],...rest)=>g.viga([x,y+desnivel,z],[a,b+desnivel,c],...rest),
  }
}
export function parqueUnion(conjunto,banco,farol){
  const quioscos=[[6.817,.767],[16.15,.808],[84.927,.726],[94.527,1.036],[98.481,4.459],[98.844,7.382]]
  const viveros=[[9.562,44.148],[10.16,47.619],[10.643,51.146],[11.072,54.621],[5.748,17.92],[6.372,21.36],[6.941,24.81],[7.616,28.247],[8.18,31.643]]
  conjunto(...puntoUnion(0,0),anguloUnion,(bloqueo,plantar)=>{
    const cerrar=(a,b,r=.254)=>tramo(a,b,r*1.47,(s,d)=>bloqueo(s,d,r))
    const rellenar=(a,b,c,f)=>{
      for(let s=a+.264;s<b;s+=.48)cerrar([s,c+.207],[s,f-.046],.347)
    }
    for(const [s,d,h,estilo] of arboles)plantar(s,d,h+desnivel,estilo)
    plantar(33.07,22.41,18.1,'frondoso')
    for(const p of jardines)bordes(p,(a,b)=>cerrar(a,b,.305))
    for(const [s,d,nx,nz] of bancas)for(let u=-.72;u<=.73;u+=.36)bloqueo(s+u*nz,d-u*nx,.46)
    for(const [s,d] of lamparas)bloqueo(s,d,.309)
    for(const s of columnas)for(const d of [2.699,5.475])bloqueo(s,d,.415)
    for(const [a,b] of [[norte(2.4),9.6],[14.9,86.7],[92.1,sur(2.4)]])cerrar([a,2.4],[b,2.4])
    for(const f of [norte,sur]) {
      for(const [a,b] of [[2.4,10.4],[15.08,32.61],[37.64,42.48]])cerrar([f(a),a],[f(b),b])
      for(const d of entradasCostado.flat())cerrar([f(d),d],[f(d)+(f===sur?1.63:-1.63),d],.236)
    }
    for(const s of entradasEste.flat())cerrar([s,.84],[s,2.4],.237)
    for(const [s,d] of quioscos)rellenar(s-.793,s+.812,d-1.316,d+1.31)
    for(const [s,d] of viveros)rellenar(s-1.114,s+1.011,d-1.628,d+1.627)
    cerrar([norte(42),42.05],[sur(42),42.05],.47)
    rellenar(91.53,96.53,18.39,27.93)
    for(let i=0;i<8;i++){
      const a=(i+.5)*PI/4
      bloqueo(puntoMedio+3.241*cos(a),33.365+3.241*sin(a),.436)
    }
    cerrar([46.16,27],[61.57,27],.683)
    for(let i=0;i<28;i++)bloqueo(puntoMedio+7.586*cos(i*PI/28),26.85-6.825*sin(i*PI/28),.56)
    return g=>{
      const elevado=enLaTerraza(g)
      plataforma(g)
      pergola(g)
      jardines.forEach((p,k)=>macizo(g,p,k))
      glorieta(g,puntoMedio,33.365)
      escudo(g)
      pabellones(g)
      for(const b of bancas)bancaUnion(g,...b)
      for(const p of lamparas)farol(elevado,...p)
      for(const p of quioscos)puesto(g,...p)
      for(const p of viveros)vivero(g,...p)
    }
  })
  conjunto(...puntoUnion(100.42,3.44),anguloUnion+.472,bloqueo=>{
    bloqueo(0,0,.292)
    return g=>reloj(g,0,0)
  })
}
