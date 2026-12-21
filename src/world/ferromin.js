import { cal, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, letrasVerticales } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'
import { lajas } from './rodriguezPiezas'

const azul=0x28598a, ocre=0xe1b252, vino=0xa34534, negro=0x423b31
const tiza=0xeee6d0, tierra=0xaf916e, ladrillo=0xc9ae8e
const tonos=[0x9f886f,0xaa9581,0x877465,0xaf9f81,0x938170,0xa79277]

function rodamiento(g,x,y,d,r){
  g.ring(x,y,d,r*.211,r*.211,r*.178,cal,20)
  g.ring(x,y,d,r*.823,r*.823,r*.151,cal,20)
  for(let i=0;i<9;i++){
    const a=i*2*Math.PI/9
    g.ring(x+r*.614*Math.cos(a),y+r*.614*Math.sin(a),d,0,0,r*.151,cal,8)
  }
}

function nombre(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W/2
  if(!detalle){
    box(x,3.604,.093,W*.871,.856,.176,azul)
    box(x,1.557,.054,1.688,2.811,.095,ocre)
    for(const s of lados)box(x+s*.975,1.532,.085,.306,2.823,.171,azul)
    return
  }
  rodamiento(g,.558*W,3.594,.204,.292)
  label('FERR',.277*W,3.606,.206,W*.369,.5,ocre)
  label('MIN',.786*W,3.609,.206,W*.257,.501,ocre)
  for(const s of lados){
    letrasVerticales(g,'RODAMIENTOS',x+s*.977,1.561,.181,2.568,.222,ocre)
    box(x+s*1.194,1.597,.078,.099,2.911,.153,ladrillo)
  }
  label('RODAMIENTOS',x,2.534,.138,1.564,.293,vino)
  panel(x,2.185,.122,1.61,.166,tiza)
  label('CORREAS   RETENES   RODILLOS',x,2.193,.135,1.453,.086,negro)
  for(let j=0;j<4;j++){
    const u=x+(j%2-.5)*.826,y=1.679-.831*Math.floor(j/2)
    panel(u,y,.129,.801,.769,j===1?vino:azul)
    if(j===1)rodamiento(g,u-.134,y,.143,.247)
    label(['K','AG','F','NTN'][j],j===1?u+.229:u,y,.155,j===1?.281:.729,j===1?.184:.343,cal)
  }
  box(.172,3.617,.276,.034,H-.682,.034,negro)
}

function aviso(g,x,y,b,letras){
  const {box,panel}=g
  panel(x,y,.088,b,1.607,0xddd2bc)
  box(x,y+.833,.119,b+.209,.091,.191,tierra)
  for(const [j,[texto,c]] of letras.entries())g.label(texto,x,y+.65-j*.261,.104,b-.064,.202,c)
}

function ferromin(g,detalle){
  const {p,W,H,panel,r,box}=g
  const pag=p.calle==='PAGADOR'
  cubiertaOchava(g,detalle,pag||p.ochava,!pag||p.ochava,0x926f57,0x726654)
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,0xdbc8a3,'estuco',4.219,2.617)
    zocalo(g,.899,0x927f6a,'cemento',.029)
    g.band(1.028,.073,.091,ladrillo)
  }else{
    lajas(g,0,W,.142,.871,.036,tonos,.482)
    for(let j=0;j<13*W;j++){
      const u=.077+r()*(W-.154),y=1.062+.531*r()**2
      panel(u,y,.047,.134*r()+.012,.018+.189*r(),j%3?tierra:0xbcc2ba)
    }
  }
  if(p.ochava)return nombre(g,detalle)
  if(pag){
    if(detalle){
      panel(.349*W,2.372,.073,.497,.767,cal,'afiches')
      garabato(g,.244,W-.228,1.531,0x82715b,.054)
      const x=.624*W
      box(x,.694,.425,1.094,.41,.548,azul)
      for(let i=0;i<12;i++)g.round(x+(i%6-2.5)*.168,.898,1.018,.315+Math.floor(i/6)*.207,.073,0xb19d4b,.079,7)
      for(const s of lados)box(x+s*.473,.304,.426,.058,.419,.067,negro)
    }
    return
  }
  const a=W*.121
  vano(g,detalle,a,1.354,2.667,tierra,'ferreteria',cal,.134)
  if(!detalle){
    box(a,3.17,.117,1.876,.903,.207,azul)
    return
  }
  g.label('INDUSTRIAL',a,3.325,.238,1.463,.161,cal)
  for(let i=0;i<4;i++)panel(a,3.116-i*.09,.239,1.244-r()*.323,.028,cal)
  cajaLuz(g,W*.258,1.536,.133)
  aviso(g,W*.411,1.874,W*.184,[['CORREAS',vino],['INDUSTRIAL',vino],['MATERIAL',azul],['SEGURIDAD',azul],['REPUESTOS',negro],['MINERIA',negro]])
  aviso(g,W*.74,1.874,W*.217,[['REPUESTOS',azul],['PARA TORNO',azul],['MANOMETROS',negro],['MAQUINAS',azul],['SOLDAR',azul],['ELECTRODOS',vino]])
  panel(W*.922,2.357,.087,.726,.881,cal,'afiches')
  let u=W*.761
  for(let k=0;k<11;k++){
    const v=u+.176*r()-.062
    g.line(u,4.021-.151*k,v,3.87-.151*k,.041,.014,0x8b765b)
    u=v
  }
}

export const esquinaFerromin={ferromin}
