import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,hierro,nogal,lados,zocalo,vano,garabato,viviendaPotosi } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { revoqueGastado } from './portadasLaPaz'

const bronce=0x684f3d, vino=0x913837, pino=0xb07144, gris=0x7c7c75

function salaEnVenta(g,detalle){
  const {W,H,panel,label}=g
  if(!detalle) {
    g.mosaico(W/2,H*.5,.013,W,H,0xeedcca,'estuco',3.698,3.436)
    g.band(.546,.821,.063,0xb83935)
    g.band(1.102,.104,.067,0xc33332)
    g.band(H-.064,.122,.143,0xb9825e)
  }
  for(const k of [.168,.52,.821])puertaVieja(g,detalle,k*W,W*.158,2.647,k===.168?0x713739:0x744636,.097)
  if(detalle) {
    label('ESTA CASA',W*.275,3.482,.038,W*.418,.34,0x383333)
    label('EN VENTA',W*.745,3.421,.036,W*.373,.395,0x343231)
    for(let i=0;i<3;i++)panel(W*(.125+.043*i),1.931,.22,.046*W,.674,cal,'afiches')
    panel(W*.87,1.458,.23,W*.273,.754,0xdfcda9,'estuco')
    garabato(g,W*.899,W*.983,1.541,0x806d61,.255)
  }
}

function aleroPartidoPagador(g,detalle){
  const {W,box,panel}=g
  if(!detalle) {
    zocalo(g,.524,0xb8a78d)
    box(W*.501,5.073,.213,W,3.224,.422,0xe2ddd5)
    for(const k of [.034,.334,.666,.963])box(k*W,5.198,.447,.161,3.124,.117,0x977664)
    for(const y of [3.532,4.599,6.571])g.band(y,.144,.599,0x956855)
    for(const s of lados){
      const x=W*(.5+.246*s),d=s<0?.837:1.193
      box(x,7.272,d/2,W*.489,1.341,d,0xad7f68)
      for(const k of lados)box(x+k*.118*W,7.286,d+.014,W*.198,1.116,.065,0xe7dbce)
      box(x,6.681,d/2,W*.498,.164,d+.159,0x9b8f7f)
      box(x,9.068,.139,W*.494,.123,2.766,0x998675,-.074)
      box(x,8.391,d,.058,1.166,.083,pino)
    }
    panel(W*.293,2.054,.127,W*.414,1.211,0xb93729)
  }else{
    for(let i=0;i<14;i++)panel(W*(.037+i*.072),.493,.079,.056,.547,0x684b3d)
    rejas(g,W*.294,2.052,.177,W*.426,1.226,nogal)
    for(const k of [.048,.477,.542,.958])box(k*W,8.356,1.136,.062,1.291,.076,0x957d65)
  }
  for(const [f,t] of [[.672,'cochera'],[.878,'porton']])vano(g,detalle,W*f,W*.168,2.649,bronce,t,0xbd9c79)
  for(const y of [5.544,8.399]){
    for(const k of [.168,.499,.829])ventana(g,detalle,k*W,y,.285*W,1.48,bronce,'visillo',y>8?.041:.482,4)
  }
}

function persianaVinoPagador(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.013,W,H,0xedebe6,'baldosa',2.139,2.221)
    g.band(.571,.937,.069,0xb64243)
    g.band(3.231,.141,.59,0x853930)
    g.band(H-.076,.143,.703,0xaba89a)
    box(.477*W,4.741,.246,.938*W,H-3.226,.495,cal)
    for(let j=0;j<17;j++)panel(W*.454,3.449+j*.153,.512,.859*W,.037,0xbebcb2)
  }
  vano(g,detalle,W*.241,W*.286,2.896,gris,'cortinaMetal',0xada8a0,.083)
  ventana(g,detalle,W*.686,1.977,W*.347,1.586,0xbdbbb4,'visillo',.094,5)
  if(detalle){
    rejas(g,W*.686,1.977,.244,W*.371,1.723,cal)
    for(let j=0;j<6;j++)g.box(W*.686,1.222+j*.294,.236,W*.371,.035,.041,cal)
    cajaLuz(g,W*.439,1.241,.073)
    garabato(g,W*.221,W*.364,.896,0x47433d,.155)
  }
  ventana(g,detalle,W*.493,4.885,W*.877,1.325,0xb9b8b0,'visillo',.539,10)
}

function listonesHueso(g,detalle) {
  const {W,H,box,panel}=g
  viviendaPotosi(g,detalle)
  if(!detalle){
    const h=.134
    for(let j=0;j<24;j++)panel(W/2,H-.198-j*h,.039,W,.017,0xb7a686)
    for(let j=0;j<12;j++)box(W*(j+.5)/12,6.582,.054,.029,.043,.098,pino)
  }else{
    g.band(3.471,.074,.122,0xbbad96)
    garabato(g,.151*W,.612*W,.652,0x737066,.048)
  }
}

function tejaPostigos(g,detalle){
  const {W,H,p,panel,box}=g
  revoqueGastado(g,detalle)
  if(p.verde&&detalle){
    for(let i=0;i<95;i++){
      const u=W*g.r(),v=.923+3.101*g.r()
      g.line(u,v,Math.min(W,u+.061+.126*g.r()),v+.013,.037,.011+g.r()*.053,0xdddbbf)
    }
    for(let j=0;j<7;j++)panel(.508*W,1.391+j*.167,.21,1.348,.039,cal)
  }
  if(p.fisura){
    if(!detalle) {
      for(const x of [.029,.473,.971])box(W*x,1.942,.023,.097,3.533,.145,0xb6a187)
    }else{
      let y=H-.367
      for(let j=0;j<21;j++){
        const z=y+g.r()*.232-.143,x=W*(.172+j*.026)
        g.line(x,y,x+W*.026,z,.104,.058,0x67523f)
        if(j%5===0)g.line(x,y,x-.343,z-.462,.103,.025,0x766050)
        y=z
      }
    }
  }
}

function puertasHumoPagador(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W*.5,1.736,.013,W,3.469,0xc7b689,'piedra',3.357,1.458)
    box(W*.5,5.181,.371,W,H-3.237,.734,0xe1ded1)
    g.band(3.446,.114,.976,0xa6a195)
    g.band(H-.082,.166,.993,0x9e957f)
    for(const f of [.032,.098,.186,.776,.927])panel(f*W,5.627,.74,.113,2.459,0xc1b9a6)
  }
  for(const [k,b] of [[.201,2.456],[.866,1.246]])puertaVieja(g,detalle,k*W,b,2.865,0x784739,.057,3)
  ventana(g,detalle,.557*W,2.121,.315*W,1.341,nogal,'abarrotes',.052,4)
  if(detalle){
    rejas(g,.557*W,2.114,.134,.316*W,1.441,0x675347)
    for(let i=0;i<5;i++)panel(.557*W,1.481+.304*i,.164,W*.328,.034,hierro)
    g.ring(.406*W,4.066,1.025,0,0,.269,0xa29f96,16)
    g.line(.409*W,4.028,.398*W,3.62,1.029,.056,hierro)
  }
  for(const [k,b] of [[.138,.148],[.482,.425],[.858,.182]])ventana(g,detalle,W*k,5.579,b*W,1.597,nogal,'cortina',.776,Math.ceil(b*W/.611))
}

function placaTurquesa(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.603,0x9b4e43)
    g.band(H-.116,.212,.454,0xad593e)
    for(const f of [.011,.999])box(W*f,H/2,.074,.087,H,.107,0x693a32)
  }
  for(const [x,b] of [[.143,1.03],[.394,1.722]])puertaVieja(g,detalle,W*x,b,2.797,0x984a3f)
  for(const x of [.178,.51,.828])ventana(g,detalle,x*W,5.338,.216*W,1.886,0x8e4138,'visillo',.042,3)
  ventana(g,detalle,.758*W,2.237,.341*W,1.576,vino,'visillo',.052,4)
  if(detalle) {
    g.grille(.758*W,2.244,.206,.342*W,1.579,.326,vino)
    cajaLuz(g,W*.064,1.773,.105)
    box(.183*W,3.496,.059,.192*W,.239,.082,0x489697)
    for(let i=0;i<9;i++)panel(W*(.105+i*.019),3.49,.112,.039,.113,0xb7ccbf)
    box(.332*W,4.048,.558,.081,.883,1.106,0xc8ba94)
    box(.332*W,4.064,1.07,.137,.749,.083,0xdec56e)
  }
}

function anguloVerdeAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,.741,.017,W,1.316,0xa15442,'piedra',2.19,1.283)
    g.band(H-.143,.211,.366,0xe4dcd2)
    for(const s of lados)box(W*(.5+s*.427),H*.657,.139,.237,H*.664,.311,0xe1d6c4)
  }else{
    panel(W*.5,2.692,.183,.358,.16,0xd2ba94)
    garabato(g,W*.782,W*.96,1.673,0x694f43,.05)
  }
  ventana(g,detalle,W/2,5.488,W*.706,1.54,0x674231,'visillo',.057,4)
  vano(g,detalle,W*.442,W*.486,2.895,0x744032,'porton',0x9b5b4d)
}

export const casasPagadorAroma={anguloVerdeAroma,salaEnVenta,aleroPartidoPagador,persianaVinoPagador,listonesHueso,tejaPostigos,puertasHumoPagador,placaTurquesa}
