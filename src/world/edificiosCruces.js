import { ventana, balcon } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { local, porton } from './predios'
import { miradorCurvo } from './edificiosOctubre'

const cal=0xf4ede0, crema=0xe8d5b5, nogal=0x674132, rojo=0xb14538
const lados=[-1,1]

function sarachoLateral(g,detalle) {
  const {W,H,box,band,panel}=g
  if(!detalle){
    for(let i=0;i<10;i++)for(let j=0;j<6;j++)
      panel(W*(i+.5)/10,H*(j+.5)/6,.012,W/10,H/6,0xfce7df,'ladrillo')
    for(const h of [3.898,8.335,H-.282])band(h,.728,.254,0xb2443c)
    band(.443,.716,.105,0xb8a292)
    for(let i=0;i<=4;i++)box(.171+i*(W-.342)/4,H/2,.065,.321,H,.202,0xb59778)
  }
  for(let i=0;i<4;i++)for(const y of [2.642,6.853,11.564]) {
    const x=W*(i+.5)/4
    ventana(g,detalle,x,y,W/4-.813,y<3?1.14:1.609,nogal,'cristal',.065,6)
    if(y<3&&detalle)for(let k=-11;k<=11;k++)panel(x+k*(W/4-.81)/23,y,.164,.03,1.156,0x42342a)
  }
}

function bravos(g,detalle) {
  const {W,H,box,panel,line,quad,label}=g
  const b=W/3
  if(!detalle){
    for(let i=0;i<12;i++)g.band(.315+i*.694,.039,.04,0xe7d3b8)
    for(let i=0;i<=3;i++)box(.218+i*(W-.436)/3,H/2,.099,.433,H,.245,cal)
    g.band(H-.172,.248,.334,crema)
  }
  for(let i=0;i<3;i++) {
    const x=(i+.5)*b
    if(!detalle){
      panel(x,1.813,.059,b*.729,3.374,0xe1c6b1,i===2?'cochera':i===1?'madera':'cristal')
      g.frame(x,1.782,.246,b*.728,3.389,cal,.28,.28)
      const alto=i===1?1.631:1.146
      quad([x-b/2,H-.24,.161],[x+b/2,H-.24,.161],[x,H+alto,.161],[x,H+alto,.161],0xd9b694)
      for(const s of lados)line(x+s*b/2,H-.191,x,H+alto,.189,.186,cal)
    }
    ventana(g,detalle,x,H-.876,b*.683,1.856,cal,'visillo',.073,5)
    if(i===1&&!detalle)box(x,5.244,.168,b*.854,2.679,.369,0x816a59)
  }
  if(detalle){
    label('BRAVOS',W*.5,5.778,.375,4.555,.667,cal)
    label('GRILL',W*.5,4.716,.375,3.354,.699,cal)
    for(const x of [W*.298,W*.701])panel(x,4.729,.269,1.167,2.982,0xf1dbca,'gastronomia')
  }
}

// Frente a Ferretería Martínez. La franja de ojos de buey se apoya a
// cada lado de la caja acristalada que gira en la esquina.
function rotondaCaro(g,detalle){
  const {W,H,p,box,band,round,panel,ring,quad}=g
  const h=(H-3.897)/6
  if(!detalle) {
    band(3.736,.337,.819,cal)
    band(H-.145,.202,.929,0xda9084)
    for(let i=0;i<Math.ceil(W/2.1);i++){
      const w=W/Math.ceil(W/2.1)
      panel((i+.5)*w,1.918,.013,w,3.717,0xf7e8db,'baldosa')
    }
  }
  if(p.ochava){
    if(!detalle){
      panel(W/2,1.766,.093,W*.619,3.341,0xc6beb2,'cortinaMetal')
      for(const s of lados) {
        round(W/2+s*W*.396,.13,3.78,.416,.139,cal)
        box(W/2+s*W*.396,3.51,.406,.391,.226,.41,cal)
      }
    }
    const pos=(k,y,d=0)=>[W*(1-Math.cos(Math.PI*k/14))*.5,y,.31+d+Math.sin(Math.PI*k/14)*1.047]
    for(let i=0;i<6;i++) {
      const y=3.875+i*h
      for(let k=0;k<14;k++) {
        if(!detalle) {
          quad(pos(k,y),pos(k+1,y),pos(k+1,y+h),pos(k,y+h),[0x675e50,0x655c51,0x4c5353,0x58595a][(i+Math.floor(k/3))%4])
          quad(pos(k,y,.018),pos(k+1,y,.018),pos(k+1,y+.081,.018),pos(k,y+.081,.018),0x4c433a)
          if(!i)quad([pos(k,y)[0],y,.015],[pos(k+1,y)[0],y,.015],pos(k+1,y),pos(k,y),cal)
        }else{
          const [x,_,d]=pos(k,y,.031)
          box(x,y+h/2,d,.039,h,.046,0x3d3a35)
          quad(pos(k,y+.346,.03),pos(k+1,y+.346,.03),pos(k+1,y+.404,.03),pos(k,y+.404,.03),0x363a35)
        }
      }
    }
    return
  }
  plantaBaja(g,detalle)
  const pagador=p.calle==='PAGADOR', a=pagador?W-1.097:1.097
  if(!detalle)box(a,(H+3.78)*.5,.433,2.176,H-3.78,.876,cal)
  const n=Math.max(2,Math.round((W-2.16)/3.511)),b=(W-2.16)/n
  for(let j=0;j<6;j++){
    const y=3.886+j*h
    if(!detalle) {
      for(let k=0;k<18;k++){
        const q=i=>[a+.511*Math.sin(i*Math.PI/9),y+h*.534+.511*Math.cos(i*Math.PI/9),.884]
        const centro=[a,y+h*.534,.884]
        quad(centro,q(k),q(k+1),centro,0x554e43)
      }
      ring(a,y+h*.534,.911,.511,.511,.066,0xc5b59f,18)
    }else for(let i=-2;i<=2;i++)panel(a+i*.145,y+h*.544,.893,.021,.826,0x847563)
    for(let i=0;i<n;i++) {
      const l=(pagador?0:2.16)+b*i
      miradorCurvo(g,detalle,l+.169,l+b-.169,y,h,.816,cal,'cortina',.696)
      if(!detalle){
        box(l+.084,y+h*.5,.329,.126,h,.639,0xce8678)
        box(l+b*.5,y+.574,.827,b-.733,.113,.122,rojo)
      }
    }
  }
}
function gladymar(g,detalle){
  const {W,H,box,band,panel,label}=g
  const n=Math.max(2,Math.round(W/4.69)),b=W/n
  if(!detalle){
    band(.516,.893,.142,0x817975)
    band(H-.118,.18,.257,cal)
    band(4.648,.117,.13,0xd8cfc1)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.64,b*.653,1.401,cal,'visillo',.073,3)
    if(!detalle){
      panel(x,1.941,.044,b*.663,1.828,0xced5d5,'cristal')
      g.frame(x,1.937,.138,b*.671,1.843,cal,.137)
      panel(x,1.716,.069,b*.597,1.12,0xf0e9dc,'baldosa')
    }
  }
  if(detalle) {
    label('GLADYMAR',W*.533,3.746,.085,Math.min(W*.686,6.322),.624,0x372c27)
    label('CERÁMICA',W*.633,4.24,.084,2.679,.186,nogal)
    const x=W*.18
    for(const s of lados)for(const j of lados)g.line(x+s*.433,3.8,x,3.8+j*.586,.079,.128,0xad282a)
    if(g.p.calle==='PAGADOR')banderola(g,W-.467,4.513,'GLADYMAR','vino')
  }
}

function corralon(g,detalle) {
  const {W,H,box,panel,label}=g
  if(!detalle) {
    panel(W*.62,1.537,.043,W*.651,2.867,0x866c5d,'cochera')
    for(let i=0;i<5;i++)box(W*(i+.5)/5,H/2,.068,.139,H,.148,0x756c61)
    box(W*.51,4.791,.137,W*.864,2.498,.15,0x228f65)
    panel(W*.742,4.797,.219,W*.235,2.436,0xf5f2e7)
    for(const s of lados)box(W*(.5+.31*s),4.238,.045,.092,3.838,.118,0x795944)
  }else{
    label('Chamex',W*.347,4.931,.228,W*.46,.813,cal)
    label('PAPEL',W*.34,4.15,.228,1.725,.253,cal)
    for(let i=0;i<4;i++)panel(W*.742,4.012+i*.416,.237,W*.167,.368,[0xe1c95e,0xc18999,0x6581c2,0x36a876][i])
  }
}
export const edificiosCruces={bravos,sarachoLateral,rotondaCaro,gladymar,corralon}
