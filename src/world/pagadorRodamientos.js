import { balcon, ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, zocalo, vano, garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { calamina, lajas, prohibido } from './rodriguezPiezas'

const sillar=0xb8ad9d, guindo=0x89463b, tabaco=0x613e31, cobre=0xab5d42, rojo=0xc72e24, azul=0x244879

function balconCancela(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.848,0xbeb5a3)
    box(.683*W,5.074,.429,.634*W,H-3.278,.851,0xe8e3db)
    g.band(H-.078,.162,1.166,0xbc6747)
    g.band(3.362,.123,.983,cal)
    for(const x of [.013,.981])box(x*W,H*.5,.098,.098,H,.132,cobre)
  }
  vano(g,detalle,W*.184,W*.312,2.866,0x735150,'metal',0x89443f)
  vano(g,detalle,W*.449,W*.165,2.864,nogal,'malla',0xc1ad93)
  puertaVieja(g,detalle,W*.722,1.074,2.7,0x733d30)
  for(const x of [.585,.876]){
    ventana(g,detalle,W*x,2.133,W*.139,1.247,nogal,'visillo',.055,3)
    if(detalle){
      for(const s of lados)panel(W*(x+s*.041),2.133,.146,.041*W,1.236,0xa2322b)
      rejas(g,W*x,2.146,.169,W*.144,1.255,0x4d4443)
    }
  }
  balcon(g,detalle,W*.182,3.376,W*.352,cal,true,1.023)
  ventana(g,detalle,.126*W,4.856,W*.156,1.475,nogal,'visillo',.067,3)
  ventana(g,detalle,.292*W,4.538,W*.089,2.156,nogal,'cortina',.064,2)
  for(const x of [.526,.821])ventana(g,detalle,W*x,5.288,W*.239,1.595,tabaco,'visillo',.89,4)
  if(detalle){
    g.grille(.449*W,1.531,.205,.166*W,2.724,.308,cal)
    for(const s of lados)box(W*(.45+.085*s),1.616,.172,.092,2.982,.117,cal)
    prohibido(g,W*.175,2.531,.164)
    cajaLuz(g,W*.551,1.026,.168)
  }
}

function cuatroArcosJunio(g,detalle) {
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.826,0xc58b79)
    g.band(3.345,.136,.181,0xd3a58b)
    g.band(H-.126,.238,.696,cobre)
    box(W*.034,H*.49,.074,.212,H,.247,cobre)
    for(const x of [.073,.964])box(W*x,H*.5,.143,.089,H,.125,0x874732)
  }
  vano(g,detalle,W*.266,W*.294,2.934,0x985e51,'cochera',0xc07665)
  vano(g,detalle,W*.769,W*.301,2.792,tabaco,'cristal',0xddccb9)
  for(const x of [.177,.372,.632,.826]) {
    const u=x*W,b=.137*W
    if(!detalle){
      panel(u,5.168,.067,b,.984,0xcbb9a7,'visillo')
      g.arch(u,5.657,.18,b/2,.501,.087,guindo,0x513b35,12,.119)
      box(u,4.624,.139,b+.233,.116,.252,0xdca480)
    }else{
      for(const s of lados){
        panel(u+s*b/2,5.167,.163,.076,.998,guindo)
        panel(u+s*b/6,5.329,.157,.053,1.291,guindo)
        g.line(u,5.659,u+s*b*.367,6.007,.194,.043,cobre)
      }
      panel(u,5.548,.169,b,.057,guindo)
    }
  }
  if(detalle){
    prohibido(g,W*.27,2.007,.145)
    for(let i=0;i<4;i++){
      box(W*(.622+i*.096),1.439,.132,.062,2.689,.072,nogal)
      panel(W*(.667+i*.073),1.91,.12,.071*W,1.594,0xb88373,'visillo')
    }
    box(W*.77,.483,.119,W*.293,.642,.121,0x804133)
    panel(W*.771,2.765,.169,W*.297,.332,0xc37662,'cortinaMetal')
  }
}

function galeriaLajaJunio(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,1.703,.014,W,3.389,0xb6a791,'piedra',3.123,2.764)
    box(W*.366,5.003,.433,.732*W,3.379,.862,cal)
    box(W*.842,5.189,.26,.318*W,3.726,.509,0xece4d9)
    g.band(3.382,.181,1.109,0xe2dcd1)
    g.band(H-.099,.177,1.293,0xa9a6a2)
  }else{
    for(const [a,b] of [[0,.129],[.314,.398],[.661,.764],[.951,1]])lajas(g,a*W,b*W,.144,3.082,.032,[0xb19d7e,0xb7a580,0xb0a597,0x8c7a69,0x947962],.426)
    panel(W*.884,3.039,.636,W*.183,.568,0x586899,'afiches')
    cajaLuz(g,.705*W,1.173,.122)
    prohibido(g,W*.536,2.115,.148)
  }
  vano(g,detalle,.216*W,W*.16,2.659,tabaco,'porton',0x945447)
  vano(g,detalle,.533*W,W*.223,2.782,0x87493e,'metal',0x934e43)
  vano(g,detalle,.863*W,W*.169,2.673,0x805349,'cortinaMetal',0xbe7a68)
  for(const x of [.217,.582])ventana(g,detalle,W*x,5.436,.224*W,1.338,nogal,'cortina',.902,5)
  balcon(g,detalle,W*.86,3.455,.238*W,cal,true,1.064)
  ventana(g,detalle,.853*W,4.739,W*.151,2.163,tabaco,'visillo',.541,3)
  if(detalle)for(let i=0;i<22;i++)panel(W*(.431+.0096*i),1.534,.106,.019,2.754,0xd09177)
}

function ventanasJunio(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.864,0xccc2b6)
    for(const s of lados) {
      const x=(.5+s*.259)*W
      box(x,5.123,.308,W*.462,3.483,.616,0xe4ddcb)
      box(x,8.421,.501,W*.462,3.154,1.002,0xeae0ce)
      box(x,6.754,.552,W*.48,.199,1.139,cal)
      box(x,3.563,.404,W*.48,.182,.808,sillar)
    }
    g.band(H-.083,.173,1.174,cobre)
    g.plano(W,-.065,W,-6.257).mosaico(3.109,H*.5,.044,6.223,H,0xdcb69c,'ladrillo',2.346,1.281)
  }
  for(const s of lados){
    const x=(.5+s*.259)*W
    ventana(g,detalle,x,5.199,W*.412,1.897,nogal,'visillo',.663,6)
    for(const k of lados)ventana(g,detalle,x+k*W*.103,8.552,W*.163,1.273,nogal,'cortina',1.028,3)
    if(detalle)panel(x,5.408,.741,W*.41,.072,0x8a6756)
  }
  vano(g,detalle,W*.238,W*.279,2.941,nogal,'cortinaMetal',0xaa6054)
  vano(g,detalle,W*.741,W*.319,2.871,guindo,'metal',0x9c5349)
  if(detalle){
    cajaLuz(g,W*.463,.976,.082)
    prohibido(g,W*.718,2.563,.135)
  }
}

function patioRodamientos(g,detalle){
  const {W,box}=g
  if(!detalle){
    box(W/2,3.448,-3.521,W,6.896,3.493,0xe5d5c3)
    box(W/2,6.862,-3.037,W,.163,4.192,0xa28f7b)
    box(W/2,1.793,-.131,W,3.586,.251,0xb27259)
    for(const f of [.034,.46,.92])box(W*f,5.019,-1.732,.323,3.741,.292,0xb56b52)
    g.mosaico(W/2,1.843,.014,W,3.382,0xe0bdad,'ladrillo',2.673,1.476)
    zocalo(g,.583,0x9b9084,'piedra',.032)
    g.band(3.569,.103,.142,sillar)
  }
  vano(g,detalle,W*.287,W*.387,2.757,guindo,'metal',0xa84b3f,.073)
  vano(g,detalle,W*.871,1.158,2.731,guindo,'metal',0xc3684c,.072)
  for(const [k,b] of [[.247,.341],[.641,.284]])ventana(g,detalle,W*k,5.124,W*b,1.531,tabaco,'visillo',-1.701,4)
  if(detalle){
    garabato(g,W*.626,W*.739,1.181,0x827552,.065)
    prohibido(g,W*.321,2.383,.166)
  }
}

function rodamiento(g,x,y,d,b){
  g.ring(x,y,d,0,0,b,0x303434)
  g.ring(x,y,d+.008,b*.359,b*.355,b*.428,0x969da1)
  for(let j=0;j<9;j++){
    const a=j*Math.PI*2/9
    g.ring(x+.563*b*Math.cos(a),y+.563*b*Math.sin(a),d+.014,0,0,.143*b,0x303434,6)
  }
}

function rodamientosJunio(g,detalle){
  const {W,box,panel,label}=g
  calamina(g,detalle,0x8d7961,0x756351,4.342,1.089,.917)
  if(!detalle){
    zocalo(g,1.212,0x9a856c)
    for(const k of [.036,.846])box(k*W,3.471,.074,.312,6.809,.268,0xb77558)
    panel(.475*W,3.181,.192,.882*W,.911,cal)
    panel(.063*W,1.812,.198,.116*W,2.891,cal)
    panel(.797*W,1.915,.195,W*.103,2.738,cal)
  }
  ventana(g,detalle,W*.427,5.204,W*.624,1.509,nogal,'visillo',.059,6)
  vano(g,detalle,W*.211,1.061,2.687,tabaco,'repuestos',0xb5a086)
  ventana(g,detalle,.565*W,1.967,W*.357,1.465,hierro,'repuestos',.093,4)
  if(detalle){
    label('REPUESTOS',.238*W,3.295,.209,W*.181,.146,0x69768d)
    label('RODAMIENTOS',.559*W,3.364,.209,W*.423,.323,0xb53930)
    for(const [i,txt] of ['GMB','KOYO','NIS','GATES'].entries())
      label(txt,.064*W,1.926-i*.281,.219,.092*W,.122,i%2?azul:rojo)
    for(let i=0;i<4;i++)rodamiento(g,W*(.381+i*.098),2.963,.219,.179)
    for(const y of [2.809,2.318])rodamiento(g,.062*W,y,.221,.204)
    for(let i=0;i<3;i++)g.ring(.792*W,2.256-i*.364,.223,0,0,.176,rojo,4)
    g.ring(.795*W,2.904,.22,.164,.139,.044,rojo,14)
    g.ring(.795*W,2.904,.226,.083,.139,.024,rojo,12)
    g.ring(.795*W,2.947,.229,.123,.051,.026,rojo,12)
  }
}

function slenderPagador(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,1.133,0x9b8e7c)
    g.band(H-.107,.178,.837,cal)
    g.band(5.132,1.765,.083,0xede8d9)
    for(let i=0;i<6;i++)g.band(4.414+i*.262,.034,.119,0xc7bcac)
  }
  for(const k of [.128,.374,.62,.865])ventana(g,detalle,W*k,5.19,W*.194,1.411,tabaco,'visillo',.121,4)
  for(const k of [.191,.483,.866]){
    if(k===.191)vano(g,detalle,W*k,1.247,2.887,hierro,'malla',0x594d43)
    else puertaVieja(g,detalle,W*k,k>.5?1.188:1.734,2.695,0x4d322c)
  }
  if(detalle){
    box(.194*W,3.352,.129,2.862,.594,.154,azul)
    label('SLENDER WOMAN',.194*W,3.433,.223,2.667,.289,cal)
    label('GIMNASIO',.194*W,3.186,.224,1.13,.109,0xe5c881)
    g.line(W*.541,4.262,W*.559,2.914,.051,.026,tabaco)
    cajaLuz(g,.599*W,1.297,.059)
  }
}

function tiendaJunio(g,detalle){
  const {W,box,panel,label}=g
  if(!detalle) {
    g.band(.674,1.13,.037,rojo)
    g.band(1.584,.157,.043,rojo)
    g.band(5.986,.129,.36,cal)
    box(W*.347,3.482,.52,.459*W,1.086,.963,0xb72827)
    panel(.532*W,2.413,.105,.154*W,.992,rojo)
    box(.669*W,1.764,.044,.113,3.314,.095,cobre)
  }
  ventana(g,detalle,W*.294,4.868,W*.333,1.026,0xc4b8a2,'visillo',.062,3)
  vano(g,detalle,.352*W,1.477,2.752,nogal,'abarrotes',0xa98562,.082)
  vano(g,detalle,.827*W,W*.262,3.015,0xd8d8cb,'metal',0xe8e3db,.074)
  if(detalle){
    g.ring(.152*W,2.311,.078,0,0,.384,rojo,16)
    label('Coca-Cola',.152*W,2.312,.099,.658,.141,cal)
    label('Coca-Cola',.442*W,3.659,1.018,W*.207,.284,cal)
    panel(.229*W,3.474,1.014,W*.183,.993,cal,'gastronomia')
    for(let i=0;i<3;i++)panel(.531*W,2.101+i*.313,.131,W*.139,.294,cal,'afiches')
    for(let j=0;j<11;j++)panel(W*(.702+j*.025),1.606,.116,.019,2.916,0xc4c7bd)
    garabato(g,W*.169,W*.251,.293,0xac4741,.058)
  }
}

export const pagadorRodamientos={
  balconCancela,cuatroArcosJunio,galeriaLajaJunio,ventanasJunio,patioRodamientos,
  rodamientosJunio,slenderPagador,tiendaJunio,
}
