import { ventana } from './carpinteria'
import { lados,cal,hierro,puertaVieja } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'
import { tejado } from './potosiCasas'

const fondo=0x9c9e99, marco=0xe6e1d6, verde=0x3b5a4d, nogal=0x694834
const oxido=0x955444, ocre=0xd3a550, acero=0x4f565a

function alfeizaresHerrera(g,detalle){
  const {H,W,panel,box,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,fondo,'estuco',3.773,3.297)
    g.band(.428,.709,.041,0x7f8180)
    g.band(H-.026,.086,.187,acero)
    g.band(H-.455,.028,.059,0xb6a488)
    for(let i=0;i<28;i++){
      const x=(i+.5)*W/28
      box(x,H-.051,.142,.107,.084,.344,0x515457)
    }
  }else{
    for(let j=0;j<48;j++){
      const x=.127+r()*(W-.294),y=H-.388-r()*.612
      g.quad([x-.117,y,.022],[x-.069,y-.093,.022],[x+.069,y+.062,.022],[x+.167,y+.137,.022],0xadaba2)
    }
    garabato(g,.205*W,.381*W,1.762,0x656767,.056)
    garabato(g,.037*W,.121*W,1.149,0x645d5e,.061)
    g.line(W-.07,H-.294,.17,H-.481,.142,.019,hierro)
  }
  for(const [f,b] of [[.173,.964],[.439,.953],[.877,1.117]]){
    const x=W*f,ancha=f>.8
    if(!detalle&&!ancha){
      panel(x,2.149,.023,b+.697,2.221,marco)
      for(const s of lados)box(x+s*(b/2+.133),2.174,.049,.283,2.052,.194,marco)
      box(x,3.223,.146,b+.642,.216,.319,marco)
      box(x,3.376,.164,b+.841,.092,.369,0xa89d8a)
    }
    const alto=ancha?1.252:1.749,y=ancha?2.232:2.16
    ventana(g,detalle,x,y,b,alto,verde,'cortina',.071,2)
    if(detalle){
      for(let j=-3;j<=3;j++)box(x+j*b/7,y,.164,.032,alto,.048,verde)
      for(const s of lados)box(x,y+s*alto*.264,.176,b+.034,.032,.041,verde)
    }
  }
  if(!detalle){
    panel(W*.628,1.906,.034,1.221,2.956,0x96989a)
    box(W*.628,3.411,.079,1.236,.05,.151,0x8c8b84)
  }
}

// El número ovalado y el anuncio de FLEX se ven en la misma fachada.
// El portón de tablas a la izquierda tiene otra inscripción pintada.
function tallerFlex(g,detalle){
  const {W,H,panel,box,r}=g
  const x=W*.717
  tejado(g,detalle,{alto:.941,d:.421,tono:0x90705b})
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xada696,'estuco',3.167,3.113)
    g.band(.349,.523,.057,0x90897f)
    g.band(H-.137,.109,.217,0x70665b)
    panel(x,2.417,.044,2.917,2.836,0xe3d6c2)
    for(const s of lados){
      panel(x+s*1.456,2.411,.055,.049,2.856,0x8a6959)
      panel(x,2.415+s*1.432,.055,2.935,.031,0x866c61)
    }
  }else{
    for(let j=0;j<23;j++){
      const a=(j+.5)*W/23
      box(a,H-.156,.213,.114,.179,.415,nogal)
      const y=H-.287-r()*.416
      g.quad([a-.162,H-.239,.023],[a+.107,H-.21,.023],[a+.082,y,.023],[a+.016,y+.069,.023],0x998f7e)
    }
    const f=W*.433
    g.ring(f,2.934,.057,0,0,.179,0x223949)
    for(const s of lados)g.ring(f+s*.089,2.934,.061,0,0,.134,0x223949)
    g.label('677',f,2.931,.068,.301,.114,cal)
    g.label('TALLER',x,3.556,.063,2.198,.323,0xa86960)
    g.label('FLEX',x,3.024,.071,2.359,.609,nogal,0,.052)
    g.label('FLEX',x,3.032,.078,2.157,.526,ocre,0,.052)
    g.label('METAL',x-.443,2.479,.069,1.298,.276,oxido)
    g.label('ORURO',x-.51,2.109,.068,1.169,.254,0x756659)
    garabato(g,W*.612,W*.768,.783,0x79533f,.083)
    const a=W*.174
    g.label('DISTRIBUYE',a,2.176,.121,1.546,.192,0xccbb91)
    g.label('666',a,1.923,.121,.786,.201,marco)
    g.label('POLLOS',a,1.54,.118,1.383,.286,0xd4bd89)
    box(W*.086,3.493,.103,.037,1.116,.049,hierro)
    g.line(W*.086,3.149,W*.348,3.999,.127,.021,hierro)
    g.line(W*.379,2.644,W*.309,3.744,.031,.022,nogal)
    g.line(W*.309,3.744,W*.314,3.951,.031,.022,nogal)
  }
  vano(g,detalle,W*.174,1.719,2.43,acero,'porton',0x4a545d,.074)
  puertaVieja(g,detalle,W*.433,1.291,2.407,0x874832,.08,3)
  vano(g,detalle,.856*W,1.244,2.384,acero,'madera',0x555956,.102)
  if(!detalle)box(.856*W,2.721,.17,1.588,.171,.431,0x877661)
  else{
    for(const s of lados)box(.856*W+s*.421,1.391,.132,.066,2.398,.054,hierro)
    panel(.862*W,1.391,.188,.52,2.281,0x35302f)
  }
}
export const muroBajoElFaro={alfeizaresHerrera,tallerFlex}
