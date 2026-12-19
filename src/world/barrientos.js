import { acera, cuadra, predio as casa, puerta, porton, cortina } from './predios'
import { cal, garabato, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const reja={customBlock:true,muroHasta:0,sinPlaca:true}
const roja={plainRoof:true,ejes:3,marco:0x75352e,zocalo:0x9f493f}
const azul=0x59687b
export const barrientos=[
  ...cuadra('PJE. BARRIENTOS','POTOSÍ','ARCILIA ORTUÑO',
    acera(-220.73,-265.92,[
      casa(3.051,'verjaBarrientos',1.827,0xc7ad90,[],reja),
      casa(11.75,'muralBarrientos',3.264,0xb8a28e,[],{roof:'zinc',fondo:3.62}),
      casa(5.8,'tapial',3.467,'taupe',[porton(0xa43b35)]),
      casa(7.32,'tapial',3.273,'marfil',[],{plainRoof:true,roof:'zinc'}),
      casa(13.155,'casitasSotomayor',3.747,0xe4d4b9,[],reja),
      casa(3.196,'vecindad',6.383,'cal',[porton(0xad5138)],{ejes:1,marco:0x583f32}),
      casa(11.482,'jardin',6.537,'arena',[],{marco:0x8c4434}),
      casa(10.64,'miradorBarrientos',6.632,0xdad6bc,[],{...reja,marco:0x266652}),
      casa(11.32,'miradorBarrientos',6.662,0xe5dec7,[],{...reja,marco:0x9c9887}),
      casa(7.338,'casitasSotomayor',3.748,0xe9cd93,[],reja),
      casa(12.556,'torreBarrientos',13.518,0xbd3346,[],{plainRoof:true}),
    ],{adoquin:true,postes:[1.34,48.49,91.18],arboles:[83.57],aparcar:[]}),
    acera(-322.63,-266.52,[
      casa(19.921,'portonBarrientos',3.746,0xb69b7f,[],{customBlock:true,muroHasta:0,sinPlaca:true}),
      casa(31.764,'verjaAzulBarrientos',4.496,0xe6e5df,[],reja),
      casa(10.984,'tapial',3.009,'cemento',[],{roof:'zinc'}),
      casa(13.645,'adobe',4.32,0x997966,[porton(0x9c5142),puerta()],{roof:'zinc'}),
      casa(6.7,'galpon',4.029,0xb29380,[porton(0x99443b)],{roof:'zinc'}),
      casa(14.17,'ladrillo',6.935,'ladrillo',[puerta('metal'),cortina(0x994a3e)],{...roja,ladrilloVisto:true,fondo:3.81}),
    ],{adoquin:true,postes:[18.071,45.292,93.14],arboles:[23.66,49.964,54.745,62.49,70.04,76.7,83.21,89],poda:true,aparcar:[]})),
]

function verjaBarrientos(g,detalle){
  const {W,p,band,box,railing}=g
  if(!detalle){
    zocalo(g,.736,0x94806e)
    band(.45,.742,.147,0xb9977b,-.145)
    for(const x of [.144,W-.14]){
      box(x,.887,0,.287,1.781,.336,p.color)
      box(x,1.804,0,.356,.097,.423,0xedddc9)
    }
  }else railing(W/2,.839,.098,W-.331,.833,0x744035,true)
}

function muralBarrientos(g,detalle){
  const {W,H,box,band,quad,ring,label,r}=g
  if(!detalle){
    band(H-.103,.117,.209,0xe0d3bf)
    for(const x of [.127,W-.127])box(x,H/2,.029,.254,H,.121,0x9e9382)
    box(W*.646,H+.377,-1.122,.452,.786,.531,0x844337)
    box(W*.646,H+.798,-1.122,.653,.094,.633,0x9c5745)
    return
  }
  const tinta=0x283241
  // Pintura en azul y rosa, trazada con discos y letras propias.
  function mancha(x,y,b,h,d,tono){
    const p=i=>[x+b*Math.cos(i*Math.PI/7),y+h*Math.sin(i*Math.PI/7),d]
    const centro=[x,y,d]
    for(let i=0;i<14;i++)quad(centro,p(i),p(i+1),centro,tono)
  }
  for(let i=0;i<32;i++){
    const t=i*Math.PI/16,x=W*.38+W*.278*Math.cos(t),y=1.578+.846*Math.sin(t)
    const b=.194+.194*r()
    mancha(x,y,b+.054,b+.069,.036,tinta)
    mancha(x,y,b,b,.046,i%7?0xe1dad1:0xba3853)
  }
  mancha(W*.389,1.618,W*.289,1.119,.05,0xd4ddd6)
  for(const [i,c] of [...'ORURO'].entries()){
    const x=W*(.158+i*.107),y=1.66+.166*Math.sin(i*1.389)
    mancha(x,y,W*.069,.692,.063,tinta)
    mancha(x,y+.041,W*.061,.576,.072,0x2778a2)
    label(c,x,y,.092,W*.102,.931,0x439ec6)
    ring(x-.256,y+.428,.102,.051,.037,.027,0xe3f1e9,9)
  }
  ring(W*.788,1.51,.035,.802,.754,.113,0xaa3350)
  for(const k of [-1,1])ring(W*.787+.315*k,1.702,.045,.153,.211,.038,tinta)
  garabato(g,W*.873,W*.984,.676,0x312c2d)
}

function portonBarrientos(g,detalle){
  const {W,H,box,panel,line}=g
  const x=W*.584,ancho=3.06
  if(!detalle) {
    box(W*.5,H/2,-.154,W,H,.294,0xb5a28e)
    for(let j=0;j<2;j++)for(let i=0;i<9;i++)panel(W*(i+.5)/9,H*(j+.5)/2,.015,W/9,H/2,0xb0997c,'piedra')
    for(const a of [.154,W*.228,x-ancho/2-.13,x+ancho/2+.13,W-.132])box(a,H/2,.049,.244,H,.241,0x9a9080)
    box(x,3.447,.052,3.252,.223,.339,0xcbbfae)
  }else{
    for(let i=0;i<15;i++){
      const y=.168+i*.177
      for(const k of [-1,1]){
        const a=x+k*.766
        line(a-.733,y,a,y+.519,.091,.044,0x5e3a21)
        line(a,y+.519,a+.733,y,.092,.044,0x5e3a21)
      }
    }
  }
  vano(g,detalle,x,ancho,3.101,0x6d4739,'porton',0xf5d5c0)
}

function verjaAzulBarrientos(g,detalle){
  const {W,H,box,band,quad,round}=g
  const d=-1.732
  if(!detalle){
    box(W/2,1.93,d-3.992,W,3.86,7.979,0xefede6)
    box(W/2,3.81,d+.286,W,.157,.702,cal)
    box(W/2,3.964,d+.226,W*.491,.978,.384,0xe4e2de)
    box(W/2,.322,-.109,W,.44,.268,azul)
    box(W/2,3.465,d-2.367,W*.102,1.99,1.751,azul)
    for(let i=0;i<=11;i++){
      const x=.144+(W-.288)*i/11
      box(x,1.541,0,.244,2.997,.246,cal)
      box(x,2.921,.013,.341,.195,.325,azul)
    }
    for(const k of [-1,1]){
      const x=W/2+k*1.405
      box(x,1.584,0,.242,3.097,.244,cal)
      quad([x,3.011,.49],[W/2,3.62,.49],[W/2,3.62,d],[x,3.011,d],0xb3b9c2)
    }
    round(W*.37,H-.447,H+.906,-4.124,.702,0xe9e6da)
  }else{
    rejas(g,W/2,1.591,.035,W-.216,2.167,0x343b43)
    for(const h of [2.52,2.611])band(h,.033,.05,0x434950)
    for(let i=0;i<4;i++)box(W*.5,.176+i*.096,-.371-i*.347,2.323,.113,.348,0xc6b9a1)
  }
  for(let i=0;i<9;i++){
    if(i===4)continue
    ventana(g,detalle,W*(i+.5)/9,1.847,1.936,1.678,azul,'visillo',d+.034,3)
  }
  vano(g,detalle,W*.5,1.958,2.771,azul,'cristal',0xc2d5df,d+.053)
}

function miradorBarrientos(g,detalle) {
  const {W,H,p,box,band}=g
  const verde=p.marco===0x266652,d=-1.438
  if(!detalle){
    box(W*.5,H/2,d-3.336,W,H,6.67,p.color)
    box(W*.5,4.912,d+.493,W,3.114,1.008,p.color)
    for(let i=0;i<4;i++)box(.156+i*(W-.312)/3,.91,-.011,.317,1.806,.342,p.marco)
    for(let i=0;i<4;i++)box(.131+i*(W-.262)/3,4.876,d+1.047,.206,3.471,.211,p.marco)
    for(const h of [3.357,6.521])band(h,.242,.27,p.marco,d+.931)
    box(W/2,.466,-.142,W,.746,.245,0xab9480)
    zocalo(g,.737,0xa18b74)
  }else g.railing(W/2,.829,.071,W,.888,verde?0x7c4041:0x51473f)
  for(let i=0;i<3;i++)ventana(g,detalle,W*(i+.5)/3,5.324,W*.271,1.592,0x624137,'cortina',d+1.078,4)
  const dir=x=>(verde?x:1-x)*W
  for(const u of [.143,.518])ventana(g,detalle,dir(u),1.929,1.648,1.414,0x582e24,'cortina',d+.036)
  vano(g,detalle,dir(.331),1.046,2.496,0x663b2f,'madera',cal,d+.032)
  vano(g,detalle,dir(.837),W*.295,2.994,0x635049,'metal',verde?0xac5545:0x745340,d+.303)
}

function torreBarrientos(g,detalle) {
  const {W,p,H,band,box}=g
  const n=p.ochava?1:3,b=W/n
  if(!detalle){
    zocalo(g,.91,0xb89672)
    for(let i=0;i<n;i++){
      box(b*i+.169,H/2,.123,.338,H,.285,p.color)
      for(let j=1;j<=3;j++)box(b*(i+.5),j*3.177+.512,.116,b-.237,1.333,.282,0xf4f0e7)
    }
    band(H-.238,.272,.428,0xf4efe6)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    for(let j=1;j<=3;j++)ventana(g,detalle,x,1.98+j*3.177,b-.488,1.426,cal,'cortina',.284,4)
    if(p.ochava)continue
    if(i<2)vano(g,detalle,x,b-.637,2.958,cal,'cochera',0xe9e6d9)
    else {
      ventana(g,detalle,x,1.918,b-.844,1.576,cal,'visillo')
      if(detalle)rejas(g,x,1.918,.178,b-.845,1.573,cal)
    }
  }
}
export const casasBarrientos={muralBarrientos,verjaBarrientos,portonBarrientos,verjaAzulBarrientos,miradorBarrientos,torreBarrientos}
