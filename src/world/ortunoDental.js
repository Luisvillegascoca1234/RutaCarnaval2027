import { ventana } from './carpinteria'
import { cal, hierro, lados } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'

const plomo=0x455763, azul=0x6583a0, marfil=0xe0ccae, vino=0x833d43, violeta=0x584c90
const yema=0xe9b353, tinta=0x374571

// La cinta azul del bloque de consultorios continúa hasta la cochera.
// Cambia el color de los visillos y se separan las dos entradas bajo
// los letreros de Ortuño y de la distribuidora.
function ortunoDental(g,detalle){
  const {W,H,box,panel,band,label,round}=g
  const a=.23*W,b=.691*W
  if(!detalle){
    g.mosaico(W/2,1.963,.009,W,3.92,0xd1bea4,'azulejos',2.02,2.012)
    panel(a,1.856,.066,.297*W,2.871,0x413327)
    panel(a,1.874,.083,.252*W,2.668,0x7f887d,'cristal')
    panel(b,2.058,.062,.497*W,2.17,0xabb9be,'optica')
    for(let i=0;i<3;i++)box(a,.167+.102*i,.319-.079*i,.31*W,.083,.588-.156*i,0xb7a38d)
    for(const f of [.063,.394])round(W*f,.216,3.914,.196,.148,marfil,.152,11)
    box(b,.929,.118,.534*W,.13,.232,0xae967d)
    band(3.901,.211,.788,cal)
    box(W/2,3.651,.819,W,1.034,.178,azul)
    panel(W*.704,3.648,.913,.581*W,1.012,violeta)
    panel(W*.206,3.648,.913,.402*W,1.012,0x428ba9)
    box(W/2,9.279,.253,W,H-3.892,.506,azul)
    for(const f of [.018,.973])box(W*f,9.184,.461,.136,H-3.863,.441,cal)
    band(H-.111,.231,.677,cal)
  }else{
    for(const f of [.063,.394])for(let i=0;i<7;i++)round(W*f,.444+.427*i,.459+.427*i,.196,.156,0x827360,.155,10)
    rejas(g,b,2.064,.183,.499*W,2.14,hierro)
    for(const j of lados)box(a+.501*j,1.94,.193,.042,2.614,.153,0x6e5743)
    for(let i=0;i<3;i++){
      panel(W*(.753+.079*i),.497,.126,.242,.227,yema)
      panel(W*(.753+.079*i),.483,.135,.066,.092,0xa28242)
    }
    label('G & E',W*.213,3.679,.928,1.175,.313,yema)
    label('DISTRIBUIDORA',W*.207,3.438,.928,1.351,.102,cal)
    g.ring(W*.506,3.739,.922,.205,.211,.034,cal,16)
    for(const s of lados){
      g.ring(W*.507+s*.05,3.796,.934,0,0,.069,cal)
      g.line(W*.503+s*.081,3.75,W*.505+s*.104,3.623,.934,.056,cal)
    }
    label('ORTUÑO',.767*W,3.837,.943,1.459,.223,cal)
    label('SOLUCIONES DENTALES',.769*W,3.647,.943,1.545,.1,cal)
    for(let j=0;j<3;j++)g.line(.463*W,3.476-j*.109,.958*W,3.476-j*.109,.947,.033,j===1?yema:0x8895ba)
    box(.77*W,1.998,.209,.449,1.245,.042,0x3d7599)
    panel(.77*W,2.001,.237,.395,1.126,0xebebde,'afiches')
  }
  for(let j=0;j<3;j++){
    const y=5.293+j*3.327
    if(!detalle){
      box(.482*W,y+.346,.394,.923*W,3.278,.792,j?azul:vino)
      for(const h of [1.089,1.51,1.962])box(.482*W,y+h,.799,.936*W,.116,.113,cal)
      if(!j)panel(.484*W,y,.811,.885*W,2.027,vino,'cortina')
    }
    if(j)ventana(g,detalle,.482*W,y,.868*W,1.923,plomo,'oficina',.819,6)
    else if(detalle){
      for(let k=0;k<6;k++)box(.482*W+(k-2.5)*.171*W,y,.867,.036,2.013,.074,tinta)
      for(const s of lados)panel(.484*W,y+.534*s,.894,.869*W,.043,plomo)
    }
  }
  if(detalle){
    round(W*.963,.153,H-.11,.94,.078,0x964839,.077)
    box(.965*W,8.428,.925,.492,.68,.381,0xd3c497)
  }
}

export const ortunoSeis={ortunoDental}
