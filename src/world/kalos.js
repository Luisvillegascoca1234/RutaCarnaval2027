import { puertaVieja } from './octubreNortePiezas'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { colgante } from './potosiCasas'

const rojo=0xa93b32, cacao=0x713833, sombra=0x382f2c, azul=0x305b88, cielo=0x5c9eca

// Los dos tramos de adobe comparten la misma cornisa sin alero. La
// medianera se reconoce por el escalón y la grieta junto a la publicidad.
function paredAntigua(g,detalle){
  const {W,H,box,band,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xd7cbb7,'estuco',2.193,2.394)
    zocalo(g,.476,0xa4907b,'piedra',.019)
    band(H-.688,.106,.09,0xb4a087)
    band(H-.679,.044,.126,0x928068)
    band(H-.072,.128,.141,0xb5a086)
    return
  }
  for(let j=0;j<42;j++){
    const x=W*r(), y=H-.604-r()*.512
    g.quad([x-.097,H-.63,.02],[x+.057,H-.63,.02],[x+.094,y,.02],[x-.046,y-.021,.02],
      j%3?0xb9a995:0xd3bc9b)
  }
  for(const f of [.13,.49,.784]){
    let x=W*f
    for(let i=0;i<12;i++){
      const z=x+.25*(r()-.463)
      g.line(x,H-.715-.106*i,z,H-.821-.106*i,.025,.014,0x8e816d)
      x=z
    }
  }
  box(.933*W,3.039,.046,.193,.081,.076,0x6c6352)
}

function adobeDeLosCuarterones(g,detalle){
  const {W,box,panel}=g
  paredAntigua(g,detalle)
  puertaVieja(g,detalle,.327*W,1.724,2.974,0x824735,.071)
  puertaVieja(g,detalle,.853*W,1.059,2.537,0xbbaa8c,.064)
  if(detalle){
    garabato(g,.52*W,.76*W,1.464,0x377b97)
    garabato(g,.498*W,.728*W,.837,0x4c798a)
    garabato(g,.63*W,.737*W,.782,0x7d5546,.037)
    panel(.88*W,.543,.175,.374,.197,0x998877,'estuco')
    for(let j=0;j<7;j++)box(.327*W+(j-3)*.215,2.81,.141,.027,.397,.039,sombra)
    g.ring(.758*W,2.557,.124,.03,.03,.074,0xae8a45)
    g.line(.758*W,2.639,.765*W,4.247,.064,.02,cacao)
  }
}

function videoYKalos(g,detalle){
  const {W,box,panel,label}=g
  const a=.135*W, b=.372*W, c=.795*W
  paredAntigua(g,detalle)
  vano(g,detalle,b,1.714,2.639,hierro,'cortinaMetal',0x373334,.061)
  puertaVieja(g,detalle,c,1.108,2.705,0xd5d0bf,.061)
  if(!detalle){
    panel(a,1.473,.068,1.076,2.793,sombra,'madera')
    panel(a,1.523,.082,.996,2.528,0xf0ebdc,'libros')
    box(b,3.209,.139,W*.379,1.226,.269,0x292830)
    panel(c,1.686,.035,W*.392,2.898,0xbd4438,'estuco')
    panel(a+.887,1.498,.137,.686,1.132,0x416ba9)
    panel(a-.773,1.798,.117,.372,1.056,0x315984)
    return
  }
  g.lamp(b-1.802,3.639,.675)
  for(let j=0;j<5;j++)for(let i=0;i<6;i++){
    const x=a+(j-2)*.192
    panel(x,.502+i*.344,.109,.164,.285,[cielo,rojo,cal,0xe1ad4b,0x806c9b][(i*2+j)%5],'afiches')
  }
  for(let j=0;j<3;j++)box(a+(j-1)*.39,2.692,.162,.05,.325,.131,sombra)
  box(a,2.493,.151,1.014,.085,.124,sombra)
  panel(a+.887,.912,.144,.686,.327,cal,'afiches')
  for(const [j,s] of ['NEW HOME','VIDEO','PELÍCULAS','EN DVD'].entries())
    label(s,a+.887,1.941-j*.188,.152,.644,.119,j<2?0xffcb77:cal)
  label('DVD',a-.773,1.997,.123,.34,.147,0xffbe75)
  label('KALOS',b,3.27,.284,2.912,.528,cal)
  box(b,2.943,.284,2.889,.018,.025,cal)
  label('NOVIOS',b+.706,2.788,.284,1.302,.156,cielo)
  label('KALOS',b-.138,1.531,.094,1.881,.398,cal,0,Math.PI/2)
  label('NOVIOS',b+.196,1.757,.094,1.448,.199,cielo,0,Math.PI/2)
  colgante(g,b-1.288,3.411,.761,1.334,0x292830,(t,u,y,d)=>{
    t.label('KALOS',u,y,d,1.216,.318,cal,0,Math.PI/2)
  })
  label('FRIDOSA',c,2.975,.083,1.013,.171,cal)
  for(const s of lados){
    const x=c+s*1.205
    label('FRIDOSA',x,2.628,.065,1.187,.243,cal)
    label('Tu hamburguesa',x,1.938,.064,1.094,.123,cal)
    g.arch(x,.482,.069,.495,.519,.053,cal,null,14,0)
    label('FRIDOSA',x,.66,.083,.761,.126,cal)
  }
}

export const alzadosKalos={adobeDeLosCuarterones,videoYKalos}
