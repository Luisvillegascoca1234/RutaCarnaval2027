import { paredGastada } from './portadasLaPaz'
import { calamina, lajas } from './rodriguezPiezas'
import { ventana } from './carpinteria'
import { cajaLuz } from './potosiCasas'
import { lados, puertaVieja } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'

const cal=0xe6dcca, hierro=0x4c4946, roble=0x83513c, ocre=0xad8569

// Las tres cubiertas vecinas no tienen el mismo grado de oxidación.
// Planchas de reposición y cerchas bajo el canalón sobre la calle.
function zinc(g,detalle){
  const {W,H,p,box,quad}=g
  const {chapa=0x857064,canal=0x796055,alto=1.07,fondo=7.5}=p
  const t=(fondo+.424)/2
  calamina(g,detalle,chapa,canal,t,alto,.424)
  if(detalle){
    const q=(x,a)=>[x,H+alto*a+.045,.424-a*t]
    for(const [a,b,c] of p.repuestos||[]){
      const x=W*a,r=x+b
      quad(q(x,0),q(r,0),q(r,.982),q(x,.982),c)
    }
    for(let i=0;i<W-.14;i+=.925)
      box(i+.122,H-.154,.207,.093,.159,.534,0x6c4836,-.14)
  }
}

function casasDelEstanque(g,detalle){
  const {W,H,p,box,panel,band}=g
  paredGastada(g,detalle)
  if(p.chapa)zinc(g,detalle)
  if(!detalle){
    band(H-.241,.112,.219,p.faja||0xd0c5ac)
    if(p.remate)band(H-.096,.177,.293,cal)
    if(p.bajada)box(W*p.bajada,H*.493,.177,.083,H-.25,.092,0x918777)
    return
  }
  if(p.avisos){
    for(let j=0;j<2;j++){
      const x=W*(p.avisos+.04*j)
      panel(x,1.617,.061,.475,.786,j?0x5284ad:0xffead7,'afiches')
      panel(x,1.279,.067,.429,.075,0x5284ad)
    }
  }
  if(p.desgaste)for(let i=0;i<18;i++){
    const x=p.desgaste*W+(g.r()-.5)*4.263,y=H-.236
    g.quad([x-.178,y,.022],[x+.19,y,.022],[x+.137,y-.217,.022],[x-.041,y-.134-g.r()*.451,.022],
      i%2?0xb3a795:0xc7b9a4)
  }
}

// Casa de la azotea de chapa clara con dos paños de cortina y los
// recuadros del revestimiento visibles a cada lado de los barrotes.
function azoteaEstanque(g,detalle){
  const {W,H,box,band,panel}=g
  zinc(g,detalle)
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,g.p.color,'cemento',4.52,2.843)
    for(let h=.611;h<H;h+=.501)panel(W/2,h,.021,W,.024,0xada99f)
    for(let i=1;i<9;i++)panel(W*i/9,H/2,.021,.014,H-.018,0xb7a695)
    for(const y of [3.049,5.631])band(y,.162,.231,cal)
    for(const s of [.045,.491,.951])box(W*s,4.49,.064,.142,2.154,.172,cal)
  }
  puertaVieja(g,detalle,W*.224,1.758,2.616,0x9d6b46,.079)
  ventana(g,detalle,W*.711,1.965,W*.346,1.469,hierro,'visillo',.058,4)
  for(let j=0;j<2;j++){
    const x=W*(.271+.447*j)
    ventana(g,detalle,x,4.637,W*.367,1.621,0x715549,j?'cortina':'visillo',.048,4)
    if(!detalle)panel(x+.061,4.658,.067,W*.337,1.458,j?0x713934:0x796c5f,'telas')
  }
  if(detalle){
    for(let i=0;i<12;i++)box(W*(.548+i*.0296),1.965,.171,.03,1.539,.032,hierro)
    cajaLuz(g,W*.454,1.295,.067)
    box(W*.058,2.936,.221,.096,5.622,.084,0x8b8075)
  }
}

// La medianera alta pertenece a un patio. Las planchas rojas y el
// portón de calle pasan por delante del bloque de ladrillo descubierto.
function tapiaEstanque(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0x94856a,'piedra',3.69,2.411)
    band(H-.06,.127,.239,0x968973)
    g.mosaico(W*.873,H/2,.04,W*.246,H,0xc6bca6,'cemento',3.413,2.55)
    box(W*.674,3.018,-4.411,W*.427,.147,5.721,0xb45c51,-.071)
    for(let j=0;j<2;j++)box(W*(.562+.196*j),3.109,-4.412,.598,.06,5.731,0xb19b82,-.071)
    for(const i of [.472,.876])box(W*i,1.575,-1.775,.116,2.944,.123,roble)
    const a=W*.138,b=W*.416,d=-6.28,h=13.452
    box(a+b/2,h/2,d-2.826,b,h,5.627,0xba7957)
    const f=g.plano(a,d,a+b,d)
    f.mosaico(b/2,h/2,.012,b,h,0xcd805f,'ladrillo',3.872,2.912)
    for(let k=0;k<4;k++){
      const y=h-3.277*k
      f.band(y-.127,.22,.115,0xada18e)
      for(const x of [.271,.78])f.panel(x*b,y-.971,.051,b*.281,.552,0x737775,'cristal')
    }
    for(const k of [.044,.956])f.box(k*b,h/2,.052,.227,h,.117,0xab9c87)
    f.box(b/2,h+.067,-2.692,b+.458,.136,6.193,0x48535a)
  }else{
    lajas(g,.039,W*.748,.145,H-.296,.042,[0xb4a084,0x9b8b74,0x8d7e6b,0xb59772,0xc6b490],.474)
    garabato(g,W*.117,W*.352,1.234,0x795f4c,.081)
    cajaLuz(g,W*.789,1.097,.112)
  }
  vano(g,detalle,W*.899,1.627,2.369,roble,'porton',0x987054,.083)
  if(detalle){
    const x=W*.842
    panel(x,1.583,.079,.428,.625,0xc1d0c9,'afiches')
    for(const s of lados)box(W*.899+.184*s,1.193,.194,.052,.215,.078,ocre)
  }
}

export const casasExplanada={casasDelEstanque,azoteaEstanque,tapiaEstanque}
