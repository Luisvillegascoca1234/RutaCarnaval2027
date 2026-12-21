import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'

const rojo=0xb82831, verde=0x477953, crema=0xe5cfab, oro=0xedb942
const azul=0x224575, teja=0x93433a, corinto=0x842f33, bronce=0x9c8458

function marca(g,x,y,d,r){
  for(let i=0;i<18;i++){
    const p=j=>[x+r*Math.cos(j*Math.PI/9),y+.576*r*Math.sin(j*Math.PI/9),d]
    g.quad([x,y,d],p(i),p(i+1),[x,y,d],cal)
  }
  g.ring(x,y,d+.007,r,r*.575,.043,rojo,18)
  g.label('Sofía',x,y,d+.017,1.731*r,.618*r,rojo)
}

function producto(g,x,y,d){
  g.ring(x,y,d,0,0,.698,cal,18)
  for(let j=0;j<5;j++){
    const a=x+.399*Math.sin(j*1.296),b=y+.414*Math.cos(j*1.296)
    g.ring(a,b,d+.004*j,0,0,.19+.038*(j%2),[0xb24126,oro,0x9d3f29,verde,0xc7752f][j],10)
    g.ring(a-.064,b+.071,d+.004*j+.002,0,0,.054,crema,8)
  }
}

function parrilla(g,x,y){
  g.ring(x,y,.401,0,0,.723,0xd44729,20)
  g.ring(x,y,.406,0,0,.664,cal,20)
  g.ring(x,y,.408,0,0,.616,0x783223,20)
  for(let i=0;i<3;i++){
    const v=y+.279*(i-1)
    g.line(x-.381,v+.072,x+.338,v-.073,.414,.254,0xd77a3f)
    for(const s of lados)g.ring(x+s*.353,v-s*.073,.419,0,0,.126,0xbf5832,11)
    for(let j=0;j<6;j++){
      const a=x+.129*(j-2.5)
      g.line(a-.04,v-.11-.022*j+.052,a+.041,v+.148-.022*j,.423,.032,0x6f3729)
    }
  }
}

function muestras(g,a){
  for(const [i,c] of [azul,verde,rojo,0x6293be].entries()){
    const x=a+.493*(i%2)-.246,y=1.415+Math.floor(i/2)*.681
    g.panel(x,y,.184,.474,.644,cal)
    g.panel(x,y,.191,.433,.59,c)
    g.ring(x,y-.186,.197,0,0,.113,crema,10)
    g.ring(x,y+.092,.198,0,0,.144,0x432a27,12)
    g.ring(x,y+.053,.203,0,0,.113,0xd69b70,10)
    g.panel(x,y-.246,.21,.431,.113,0x283244)
  }
}

function rejilla(g,x,b,y,h){
  g.panel(x,y,.082,b,h,0x342a22,'cristal')
  for(let i=0;i<15;i++)g.panel(x+b*(i/14-.5),y,.129,.026,h,bronce)
  g.frame(x,y,.167,b,h,crema,.058,.11)
}

function tienda(g,detalle,x,b,tile,color){
  vano(g,detalle,x,b,2.818,bronce,tile,color,.074)
  if(!detalle)return
  if(tile==='cortinaMetal'){
    g.panel(x,1.562,.123,b,2.817,verde)
    for(let j=0;j<26;j++)g.panel(x,.283+j*.105,.134,b,.021,0x355e47)
    return
  }
  g.panel(x,2.703,.114,b,.432,0x918378,'cortinaMetal')
  for(const s of lados){
    const f=x+s*b*.459
    g.box(f,1.548,.149,.172,2.78,.107,0xa89165)
    for(let j=-1;j<=1;j++)g.panel(f+j*.068,1.54,.211,.021,2.77,0x695736)
  }
}

function banner(g,a){
  const {box,panel,label}=g
  box(a,1.635,.276,.542,1.212,.07,0x3f3b37)
  panel(a,1.559,.322,.483,.735,cal,'gastronomia')
  label('Sofía',a,2.109,.319,.396,.102,cal)
}

function sofiaMier(g,detalle){
  const {W,H,p,band,panel,label,box}=g
  if(p.ochava) cubiertaOchava(g,detalle,true,true,0x965c47,teja,{chapa:true,d:.587,alto:1.236})
  if(!detalle){
    zocalo(g,2.919,0xedd9ba,'baldosa')
    zocalo(g,.674,0xb78258,'baldosa',.019)
    for(const y of [1.746,2.729])panel(W/2,y,.027,W,.06,0x934e3b)
    band(H-.136,.267,.584,teja)
    band(H-.292,.064,.539,corinto)
    const n=Math.round(W/.526)
    for(let i=0;i<n;i++)panel(W*(i+.5)/n,3.685,.029,.032,1.456,crema)
    panel(W/2,3.819,.035,W,.029,crema)
  }
  if(p.ochava){
    const x=W*.51,b=W*.957
    tienda(g,detalle,x,W*.738,'abarrotes',0xc4a275)
    if(!detalle){
      box(x,3.48,.186,b,1.501,.35,rojo)
      panel(x+.388,3.48,.371,b*.651,1.483,0xcd793f)
      return
    }
    marca(g,x-.887,3.673,.387,.454)
    producto(g,x+.372,3.496,.388)
    panel(x-.838,1.432,.296,.582,2.388,oro)
    for(let i=0;i<4;i++)panel(x-.835,2.191-.491*i,.309,.498,.441,cal,'gastronomia')
    banner(g,x+.928)
    return
  }
  // Marcolor tiene dos cortinas. Las rejas amarillas del entresuelo
  // continúan detrás de los dos carteles en voladizo.
  for(const [i,f] of [.122,.348,.533,.699,.866].entries()){
    const x=W*f,b=W*[.179,.148,.132,.118,.154][i]
    tienda(g,detalle,x,b,i<2?'afiches':i===2?'cortinaMetal':i===3?'abarrotes':'gastronomia',i<2?cal:0xbba99c)
    if(detalle)rejilla(g,x,b,3.864,.752)
  }
  const a=W*.123,c=W*.857
  if(!detalle){
    box(a,3.707,.189,2.247,.981,.332,0xe4ad54)
    box(c,3.429,.197,2.832,1.484,.381,0xe9974d)
    return
  }
  label('Foto Estudio',a,4.014,.367,1.301,.182,hierro)
  for(const [i,t] of [...'MARCOLOR'].entries()){
    const x=a+(i-3.5)*.227
    label(t,x+.017,3.711,.372,.214,.259,hierro)
    label(t,x,3.735,.382,.216,.266,[cal,cal,cal,rojo,azul,oro,verde,rojo][i])
  }
  label('SERVICIO DE IMPRESIÓN DIGITAL',a,3.45,.373,2.057,.123,hierro)
  muestras(g,a)
  muestras(g,W*.348)
  panel(a+.797,1.839,.288,.218,1.858,rojo)
  letrasVerticales(g,'FOTO ESTUDIO',a+.797,1.848,.312,1.79,.188,cal)
  colgante(g,W*.235,3.849,1.625,.513,azul,(f,x,y,d)=>{
    f.label('MAR COLOR',x,y+.073,d,1.522,.223,crema)
    f.label('FOTO ESTUDIO',x,y-.141,d,.861,.097,cal)
  })
  cajaLuz(g,W*.621,1.517)
  parrilla(g,c-.726,3.432)
  marca(g,c+.687,3.612,.408,.486)
  label('CHORIZOS',c+.665,3.003,.409,.97,.153,corinto)
  g.lamp(W-.057,3.099,.862)
  for(const s of lados)banner(g,c+s*.922)
}

export const esquinaSofia={sofiaMier}
