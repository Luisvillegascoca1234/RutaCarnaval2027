import { ventana } from './carpinteria'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'
import { cubiertaOchava } from './cubiertaOchava'
import { lonaCurva } from './rotulosMier'
import { toldo } from './localesCentro'

const azul=0x305881,oro=0xf4c353,rojo=0xba3829,vino=0x87302b,marfil=0xe1d3bc,
  oliva=0x8ba63c,pardo=0x695242,gris=0xc8bdae,verde=0x3b743f

function carta(g,x,b,platos){
  g.box(x,1.462,.204,b,2.206,.154,marfil)
  for(const [j,t] of platos.entries()){
    g.label(t,x,2.287-.292*j,.303,b*.914,.128,j%2?azul:rojo)
  }
  g.panel(x,.814,.302,b*.908,.619,cal,'gastronomia')
}

function pollosEspecial(g,detalle){
  const {W,panel,label,box}=g
  const x=W*.517,b=W*.574
  cubiertaOchava(g,detalle,true,true,0x954929,0xb46e4e,{d:.416,alto:1.346})
  ventana(g,detalle,x,6.061,1.082,1.813,0x625441,'visillo',.048,2)
  vano(g,detalle,x,b,3.096,0x605447,'gastronomia',0x91806f,.065)
  if(!detalle){
    zocalo(g,3.74,0xb9b1a2,'piedra')
    g.band(4.416,.147,.166,0xe2d4b5)
    box(x,3.649,b*.078,b+.275,.538,.24,0xe1b582)
    box(x,3.035,.133,b+.036,.692,.185,oro)
    panel(x-b*.67,3.33,.108,.341,1.193,rojo)
    return
  }
  g.frame(x,6.047,.144,1.245,1.991,0xddd0bb,.093,.081)
  for(const s of lados)panel(x+.383*s,6.081,.165,.031,1.781,hierro)
  panel(x,5.143,.172,1.032,.106,nogal)
  label('RESTAURANT',x,3.73,.301,b+.059,.283,vino)
  label('El Especial',x,3.475,.302,b*.743,.158,hierro)
  label('POLLOS',x,3.176,.248,b*.931,.284,rojo)
  label('EL ESPECIAL',x,2.957,.249,b*.715,.112,hierro)
  label('BROASTER    SPIEDO',x,2.788,.249,b*.928,.133,hierro)
  letrasVerticales(g,'HAMBURGUESAS',x-b*.67,3.342,.132,1.136,.263,cal)
  carta(g,x-b*.544,.653,['PIQUE','LOMO','LOMITO','MILANESA'])
  carta(g,x+b*.563,.485,['SALCHI','SPIEDO','POLLOS'])
  panel(x+.566,1.383,.147,.481,2.401,0xc7633b,'gastronomia')
}

function pintura(g,a,b,lo,hi,n,color){
  for(let i=0;i<n;i++){
    const x=a+g.r()*(b-a),y=lo+g.r()*(hi-lo),d=.027+g.r()*.084
    g.panel(x,y,.042,d,d*.762,color)
    if(i%2===0)g.panel(x+d*.395,y+.069,.044,d*.563,d*.964,color)
  }
}

function kiosco(g,x){
  g.box(x,.946,.312,1.35,1.622,.581,azul)
  g.panel(x,1.062,.609,1.233,1.241,cal,'abarrotes')
  g.box(x,1.852,.366,1.469,.173,.862,0x326c96)
  for(let j=0;j<4;j++){
    for(let k=0;k<9;k++){
      const a=x+.136*(k-4),y=.626+.279*j
      const c=[0xc76a35,verde,oro,vino,0xf1dcc1][(j+k)%5]
      g.box(a,y,.655,.106,.225,.098,c)
      g.panel(a,y+.042,.713,.091,.053,cal)
    }
  }
}

function comerciosEspecial(g,detalle){
  const {W,H,band,panel,label,box}=g
  const jugos=W*.124,oscar=W*.368,cel=W*.724,pelos=W*.913
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xdcb6a8,'estuco',3.841,2.112)
    g.mosaico(W*.621,2.342,.017,W*.758,4.636,0xcfc9bc,'cemento',2.473,2.711)
    band(H-.092,.175,.403,0xaf7457)
    band(H-.31,.181,.237,marfil)
    panel(W*.117,2.347,.022,W*.234,4.617,oliva)
    panel(W*.117,3.492,.036,W*.234,.195,azul)
    panel(W*.369,4.044,.022,W*.269,2.448,azul,'estuco')
    box(jugos,5.018,.231,W*.228,.955,.433,verde)
    box(oscar,2.836,.119,3.628,.758,.205,0x78a2ae)
    box(cel,3.061,.116,3.52,.702,.19,0xd2d5cd)
    box(pelos,2.982,.164,2.271,.881,.293,0x543272)
    lonaCurva(g,false,jugos,2.478,W*.228,.621,1.268,azul)
    lonaCurva(g,false,W*.563,2.294,2.443,.46,.84,0x52534e)
    toldo(g,cel,2.775,2.748,0xa5ba72,false,.856)
  }else{
    for(let i=0;i<13;i++)panel(W*.234*(i+.5)/13,2.352,.032,.015,4.593,0x697a44)
    for(let j=0;j<12;j++)panel(W*.117,.151+j*.383,.033,W*.234,.016,0x839344)
    for(const [f,y] of [[.018,3.653],[.203,2.013],[.221,4.043],[.048,4.169],[.187,1.031]])
      panel(W*f,y,.039,.336,.344,0xdbb04e)
    lonaCurva(g,true,jugos,2.478,W*.228,.621,1.268,azul)
    lonaCurva(g,true,W*.563,2.294,2.443,.46,.84,0x52534e)
    label('FRUTERÍA',jugos,5.299,.466,1.612,.199,oro)
    label('Peque',jugos,4.929,.468,2.621,.432,cal)
    box(jugos-1.103,.712,.417,1.689,1.061,.681,0x8f9aa2)
    box(jugos-1.107,1.312,.418,1.769,.149,.734,0x51555a)
    panel(jugos-1.121,.789,.769,1.481,.862,cal,'frutas')
    label('Te hace Crecer',oscar,4.987,.053,W*.247,.369,marfil)
    pintura(g,.236*W,.491*W,3.132,5.21,86,gris)
    pintura(g,W*.321,W*.973,5.467,7.807,117,0xe8d6c1)
    label('SPORT',oscar,3.035,.236,1.331,.152,cal)
    label('OSCAR',oscar,2.78,.24,1.694,.264,azul)
    for(const s of lados)for(let j=0;j<3;j++)panel(oscar+s*1.317,2.593+j*.231,.243,.791,.162,j%2?azul:rojo)
    cajaLuz(g,.468*W,1.682)
    kiosco(g,W*.481)
    label('Unicel',cel-.286,3.084,.224,1.879,.342,azul)
    label('viva',cel+1.17,2.942,.225,.907,.192,0x509891)
    for(let j=0;j<6;j++)g.ring(cel+.412*(j-2.5),2.226,.87,0,0,.116,oro,8)
    for(const y of [3.006,4.191,5.267]){
      if(y>4)panel(pelos,y,.196,2.088,.768,y>5?marfil:azul)
      label(y>5?'Pelos':y>4?'OFICINA CENTRAL':'PeLos',pelos,y+.068,.329,1.976,y>5?.31:y>4?.216:.328,y>5?hierro:oro)
    }
    label('ESTILISTAS',pelos,2.765,.328,1.481,.133,cal)
    colgante(g,pelos+.971,3.916,1.287,.772,azul,(f,x,y,d)=>{
      f.label('SALÓN DE',x,y+.161,d,1.044,.217,oro)
      f.label('BELLEZA',x,y-.153,d,1.13,.235,oro)
    })
    box(.824*W,H/2,.137,.105,H,.109,0x944d44)
  }
  for(const [f,b,t] of [[.122,.17,'frutas'],[.369,.128,'ropa'],[.562,.102,'abarrotes'],[.726,.119,'celulares'],[.915,.094,'cristal']])
    vano(g,detalle,f*W,b*W,2.317,f<.6?nogal:gris,t,0xbeb6a6,.078)
  for(const [i,f] of [.123,.369,.563,.726,.911].entries()){
    if(i!==4)ventana(g,detalle,W*f,4.035,i?1.627:2.201,.81,pardo,'oficina',.066,3)
    ventana(g,detalle,W*f,6.557,i===0?1.211:1.344,1.779,pardo,i%2?'cortina':'visillo',.069,2)
  }
}

export const especialMier={pollosEspecial,comerciosEspecial}
