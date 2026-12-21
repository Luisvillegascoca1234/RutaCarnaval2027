import { explanada, terraza, murosFaro, gradasFaro } from './pisoConchupata'
import { cal, guinda, hierro, marfil, piedra, rojo, sombra, barrera, macizo, pretil, roca, sillares } from './piezasConchupata'

const { oeste:O, este:E, norte:N, sur:S }=murosFaro
const { fondo, oeste, izquierda, este, derecha, nOeste, nEste }=gradasFaro
const gris=0x847866, escalera=0x9b907e
const bordes=[[[O,S],[O,N]],[[O,N],[E,N]],[[E,N],[E,S]]]
const vuelos=[[oeste,izquierda,nOeste],[este,derecha,nEste]]

// Los tramos 554405089 y 554405091 suben desde los dos extremos
// del muro sur a un mismo descanso. Se puede salir por el otro lado.
export function limitesTerraza(disco){
  for(const [a,b] of bordes)barrera(disco,a,b)
  barrera(disco,[O,S],[izquierda,S],.234)
  barrera(disco,[derecha,S],[E,S],.234)
  barrera(disco,[oeste,fondo],[este,fondo],.227)
  macizo(disco,-5.322,-3.828,6.072,6.076)
  for(const [x,z] of [[O+.462,N+.627],[O+.394,S-.788],[E-.41,N+.695],[E-.417,S-.661]])
    disco(x,z,.331)
  barrera(disco,[E+1.227,N+.316],[E+1.536,S-.371],.692)
  barrera(disco,[E+.527,N+.237],[E+.694,S-.239],.681)
}

function escalones(g,a,b,n){
  const huella=(b-a)/n,h=(terraza-explanada)/n
  for(let i=0;i<n;i++){
    const x=a+i*huella,y=explanada+h*(i+1)
    const p=[x,y,S],q=[x,y,fondo],r=[x+huella,y,fondo],t=[x+huella,y,S]
    g.paño(p,q,r,t,i%2?escalera:0xa19380)
    g.paño(p,q,[x,y-h,fondo],[x,y-h,S],0x716858)
    g.paño(p,q,[x+.036*Math.sign(huella),y+.004,fondo],[x+.036*Math.sign(huella),y+.004,S],0xd3c3aa)
    g.paño(q,r,[x+huella,explanada,fondo],[x,explanada,fondo],gris)
    if(i%3===1)g.tubo(x,y+.418,fondo-.064,.028,.944,hierro)
  }
  for(const h of [.132,.891]){
    const A=[a,explanada+h+.09,fondo-.064], B=[b,terraza+h+.09,fondo-.064]
    g.viga(A,B,.054,hierro)
  }
  pretil(g,[a,explanada+.105,fondo],[b,terraza+.105,fondo],.166,.423,piedra)
}

function balaustre(g,x,y,z){
  // Torneado de sección cuadrada. Las cuatro caras permiten leer el
  // estrechamiento desde la escalera y desde la propia plataforma.
  const tramos=[[0,.076],[.066,.076],[.163,.094],[.364,.043],[.507,.05],[.574,.074]]
  for(let j=1;j<tramos.length;j++){
    const fila=([h,r])=>[[x-r,y+h,z-r],[x+r,y+h,z-r],[x+r,y+h,z+r],[x-r,y+h,z+r]]
    const a=fila(tramos[j-1]),b=fila(tramos[j])
    for(let k=0;k<4;k++)g.paño(a[k],a[(k+1)%4],b[(k+1)%4],b[k],cal)
  }
}

export function balaustrada(g,[x,z],[X,Z],y=terraza){
  const n=Math.ceil(Math.hypot(x-X,z-Z)/3.54)
  const dx=(X-x)/n,dz=(Z-z)/n
  const viga=(h,ancho,alto,c)=>pretil(g,[x,y+h,z],[X,y+h,Z],ancho,alto,c)
  viga(.174,.378,.243,rojo)
  viga(.243,.281,.071,marfil)
  viga(.916,.319,.109,cal)
  viga(.993,.365,.077,rojo)
  for(let j=0;j<=n;j++){
    const a=x+dx*j,b=z+dz*j
    g.caja(a,y+.508,b,.343,1.046,.343,rojo)
    g.caja(a,y+1.026,b,.421,.094,.421,guinda)
    if(j===n)continue
    const m=Math.round(Math.hypot(dx,dz)/.291)
    for(let i=1;i<m;i++)balaustre(g,a+dx*i/m,y+.238,b+dz*i/m)
  }
}

function pavimentoSuperior(g){
  const columnas=32,filas=36
  for(let i=0;i<columnas;i++)for(let j=0;j<filas;j++){
    const borde=i<2||i>=columnas-2||j<2||j>=filas-2
    const gris=borde||(i-2)%6<3&&(j-2)%6<3
    const p=(i,j)=>[O+(E-O)*i/columnas,terraza,N+(S-N)*j/filas]
    g.paño(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),gris?
      ((i+j)%3?0x666869:0x626365):((i+j)%3?0xbda991:0xb8a58f))
  }
}

export function terrazaDelFaro(g){
  const {caja,tubo}=g
  const apoyo=[...bordes,[[E,S],[O,S]]]
  for(const [i,[a,b]] of apoyo.entries()){
    sillares(g,a,b,explanada-.093,terraza-.093,7317+i*349,true,.405)
    pretil(g,[a[0],terraza,a[1]],[b[0],terraza,b[1]],.271,.171,piedra)
  }
  roca(g,[E,N+.12],[E,S-.08],explanada-.076,
    [.494,1.413,2.432,2.788,2.609,2.464,2.573,2.942,2.384,2.813,2.943,3.119,3.021,
      2.594,2.233,2.702,2.648,1.435,2.139,1.842,1.639,1.181,.321],2.213,1539)
  pavimentoSuperior(g)
  for(const [a,b] of bordes)balaustrada(g,a,b)
  balaustrada(g,[O,S],[izquierda,S])
  balaustrada(g,[derecha,S],[E,S])
  for(const v of vuelos)escalones(g,...v)
  const x=(izquierda+derecha)/2
  caja(x,(terraza+explanada)/2,(fondo+S)/2,derecha-izquierda,terraza-explanada,fondo-S,gris)
  pretil(g,[izquierda,terraza+.136,fondo],[derecha,terraza+.136,fondo],.176,.249,piedra)
  for(const s of [izquierda,x,derecha])tubo(s,terraza+.536,fondo-.069,.031,.94,hierro)
  for(const h of [.222,.998])g.viga([izquierda,terraza+h,fondo-.064],[derecha,terraza+h,fondo-.064],.054,hierro)
  for(const [a,b] of [[O+.462,N+.627],[O+.394,S-.788],[E-.41,N+.695],[E-.417,S-.661]]){
    tubo(a,terraza+2.253,b,.047,4.496,marfil)
    caja(a,terraza+4.387,b,.345,.314,.238,sombra,0,-.16)
    caja(a,terraza+4.352,b-.104,.292,.216,.047,cal,0,-.16)
  }
  // Dos placas en el frente del poniente.
  for(const z of [-3.263,2.953]){
    caja(O-.064,terraza-1.196,z,.163,.953,.751,piedra)
    caja(O-.157,terraza-1.196,z,.054,.85,.676,sombra)
    for(let j=0;j<7;j++)caja(O-.194,terraza-.963-.074*j,z,.023,.022,j===0?.304:.461,marfil)
  }
}
