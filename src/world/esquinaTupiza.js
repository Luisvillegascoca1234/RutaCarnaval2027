import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { prohibido } from './rodriguezPiezas'

const gris=0xbda996,cedro=0x714332,caravista=0xd6b094

function ladrilloEstetica(g,detalle) {
  const {W,H,p,box,panel}=g
  const frente=p.tupiza||p.ochava
  const m=p.ochava?[.5]:p.porton?[.131,.361,.635,.881]:[.243,.736]
  const c=H>13?4:3
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,0xdeae98,'ladrillo',2.258,1.483)
    box(W/2,(H+3.153)/2,.239,W,H-3.153,.467,gris)
    g.mosaico(W/2,(H+3.153)/2,.489,W,H-3.153,caravista,'ladrillo',2.18,1.286)
    for(let j=0;j<=c;j++)g.band(3.226+j*3.111,.156,.609,gris)
    if(!frente)for(const f of [.034,.511,.972])box(W*f,1.65,.062,.143,3.218,.116,gris)
  }
  for(const [i,f] of m.entries()){
    const x=f*W,b=(p.ochava?.832:p.porton?.202:.403)*W
    for(let j=0;j<c;j++){
      const y=4.824+3.111*j
      const saliente=j>0&&(p.ochava||i===0||i===m.length-1)
      if(saliente&&!detalle){
        box(x,y,.751,b+.369,3.104,.691,gris)
        g.mosaico(x,y,1.104,b+.359,3.097,0xedd3bd,'ladrillo',2.387,1.347)
        box(x,y-1.492,.934,b+.391,.141,.581,0xb9af9f)
      }
      ventana(g,detalle,x,y,b,j?1.849:1.697,hierro,'cristal',saliente?1.141:.551,4)
    }
    if(p.ochava) {
      vano(g,detalle,x,W*.768,2.574,hierro,'ropa',0x997567)
    }else if(p.porton&&(i===1||i===2)){
      puertaVieja(g,detalle,x,i===1?2.871:1.317,2.682,cedro,.083)
      if(detalle&&i===1)for(let j=-4;j<5;j++)box(x+.076*j,4.768,.686,.047,3.839,.076,0xcb9353)
    }else if(p.tupiza&&i===0){
      vano(g,detalle,x,2.803,2.795,cedro,'cochera',0x694a3c)
    }else{
      ventana(g,detalle,x,1.984,.714*b,1.593,hierro,'visillo',.051,3)
      if(detalle)rejas(g,x,1.984,.231,.727*b,1.591,hierro)
    }
  }
  if(!detalle||!p.ochava)return
  box(W/2,2.794,.358,W*.937,.696,.108,0x252635)
  g.label('Salón de Estética',W*.482,2.944,.422,W*.741,.19,cal)
  panel(W*.5,2.679,.421,W*.576,.278,0xbcaaa1,'afiches')
  for(let j=-1;j<2;j++)g.ring(W*.855+j*.08,2.772,.441,.079,.049,.043,0xe73551)
  panel(W*.174,1.437,.154,.532,1.922,0xe2d0cb,'afiches')
}

function arcoSoria(g,detalle){
  const {W,H,panel,box}=g
  const x=.418*W
  if(!detalle){
    zocalo(g,.789,0xaf9987)
    g.band(H-.154,.223,.534,0x985b39)
    g.band(H-.311,.157,.361,0xceb286)
    for(const f of [.329,.613,.914]){
      box(f*W,H-.819,.323,.09,1.259,.093,0x714935)
      box(f*W+.191,H-1.411,.322,.468,.086,.09,0x714935)
    }
    g.arch(x,2.893,.157,.68,.749,.213,0xad875a,0x466065)
  }else {
    for(let j=1;j<8;j++)g.line(x,2.89,x+.642*Math.cos(j*Math.PI/8),2.89+.708*Math.sin(j*Math.PI/8),.177,.025,hierro)
    prohibido(g,W*.142,1.814,.156)
    garabato(g,.253*W,.343*W,1.245,0x6f6051)
    panel(.843*W,1.917,.176,.677,.874,0xe0c6ae,'afiches')
  }
  vano(g,detalle,W*.137,2.691,2.797,cedro,'cortinaMetal',0x974d38)
  for(const f of [.274,.418,.821]) {
    puertaVieja(g,detalle,W*f,1.317,2.701,cedro,.069)
    if(!detalle) {
      for(const s of lados)box(W*f+.794*s,1.512,.105,.19,2.819,.17,0xcba16f)
      if(f!==.418)box(W*f,2.938,.109,1.943,.153,.246,0xd1aa79)
    }
  }
}

export const esquinaTupiza={ladrilloEstetica,arcoSoria}
