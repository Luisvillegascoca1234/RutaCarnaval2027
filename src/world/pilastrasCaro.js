import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { rejas } from './edificiosPagador'

const capitel=0xc9a57d, arena=0xe4c697, humo=0x987a60, cedro=0x875839
const rosa=0xd2a887, pardo=0x73573f, gris=0x999483, sillar=0xac9780

// Portadas y frisos de una casona de cuatro ejes, entre el jardín y
// la casa de revoque celeste. El antiguo arco asoma sobre la persiana.
function pilastrasCaro(g,detalle){
  const {W,H,box,band,panel,arch}=g
  const paso=(W-.614)/4
  const x=i=>.307+paso*(i+.5)
  if(!detalle){
    zocalo(g,.826,0x827566,'piedra')
    for(let j=0;j<6;j++){
      const y=1.155+j*.547
      panel(W/2,y,.033,W,.52,j%3===0?0xc9ac90:rosa,'estuco')
      band(y-.269,.023,.062,0x836e59)
    }
    for(const [y,h,d,c] of [[4.261,.156,.187,humo],[4.377,.084,.239,capitel],
      [H-.916,.136,.107,pardo],[H-.374,.124,.157,humo],[H-.252,.114,.296,arena],[H-.074,.24,.403,capitel]])
      band(y,h,d,c)
    for(let j=0;j<=4;j++){
      const a=.307+paso*j
      for(const f of j===0||j===4?[0]:[-.34,.34]){
        const t=a+f
        box(t,6.417,.085,.49,3.866,.186,capitel)
        box(t,6.436,.187,.243,3.71,.087,rosa)
        for(const y of [4.506,4.668,8.092,8.262])box(t,y,.13,.587,.139,.256,arena)
        panel(t,8.546,.154,.458,.452,arena,'estuco')
      }
    }
    panel(x(1),1.819,.143,2.517,3.342,0xbd8954,'cortinaMetal')
    box(x(1),3.512,.081,2.944,.118,.305,humo)
    arch(x(1),3.129,.134,.68,.696,.132,gris,0x604a37)
    for(const i of [0,2,3]){
      const a=x(i)
      arch(a,3.093,.132,.743,.741,.212,sillar,i===3?0x494038:0x623f26)
      box(a,3.926,.064,1.862,.241,.142,sillar)
      for(const s of lados)box(a+.818*s,1.892,.049,.163,3.697,.113,sillar)
    }
    panel(x(3),1.814,.159,1.431,2.648,0xbeb8a6,'cortina')
  }else{
    rejas(g,x(3),1.832,.219,1.418,2.742,hierro)
    for(const i of [0,1,2,3]){
      for(let j=-2;j<=2;j++){
        const y=3.715-.096*j*j
        panel(x(i)+j*.238,(y+3.031)/2,.209,.032,y-3.031,cedro)
      }
    }
    const a=x(1)
    panel(a,1.883,.193,1.371,1.632,0xe5dfce)
    g.ring(a,2.178,.203,.457,.457,.085,hierro,24)
    g.line(a-.411,2.587,a+.411,1.772,.224,.089,hierro)
    g.label('E',a,2.177,.219,.462,.552,hierro)
    g.label('PROHIBIDO',a,1.508,.212,1.155,.186,hierro)
    g.label('ESTACIONAR',a,1.276,.214,1.171,.172,hierro)
    garabato(g,x(1)-1.41,x(1)-.737,1.643,0x4c382b,.226)
    garabato(g,W*.955,W-.069,2.174,0x524235,.098)
    box(x(0),3.894,.291,2.889,1.319,.128,0x536f86)
    panel(x(0),3.854,.364,2.701,1.093,0xb6d4df,'afiches')
    panel(x(2),4.273,.391,1.394,2.309,0xb17b73,'afiches')
    box(x(2),5.416,.172,1.561,.103,.498,0x5b4432)
    box(W*.059,4.339,.189,.064,8.564,.069,pardo)
  }
  for(const i of [0,2])puertaVieja(g,detalle,x(i),1.441,3.031,cedro,.128,4)
  for(let i=0;i<4;i++){
    const t=x(i)
    ventana(g,detalle,t,6.173,1.34,2.164,cedro,'cristal',.068,3)
    if(!detalle){
      for(const s of lados)box(t+s*.827,6.185,.103,.141,2.697,.225,arena)
      box(t,7.589,.099,1.796,.148,.221,capitel)
      box(t,4.951,.194,1.828,.133,.39,humo)
    }else for(let j=0;j<4;j++)panel(t,5.321+j*.571,.184,1.389,.046,cedro)
  }
}

function aguamarinaCaro(g,detalle){
  const {W,H,band,panel,box}=g
  if(!detalle){
    zocalo(g,.751,0x8b8163)
    band(H-.172,.226,.881,0x8f9684)
    box(W/2,(H+3.481)/2,.321,W,H-3.481,.672,0xabc1b4)
    band(3.498,.156,.774,0xe3ded2)
    panel(W*.191,1.497,.118,2.846,2.722,0xdedbcd,'cemento')
    panel(W*.374,1.468,.123,1.141,2.665,0xe5e0ce,'cemento')
  }else{
    for(const t of [W*.103,W*.191,W*.279,W*.371])
      for(const y of [.683,1.537,2.397])g.frame(t,y,.167,.801,.713,cal,.073,.051)
    garabato(g,W*.669,W*.846,1.647,0x4f3d36,.07)
    g.ring(W*.156,1.416,.193,0,0,.399,0xae4843,11)
    garabato(g,W*.092,W*.255,2.258,0x4d3733,.193)
    box(W*.942,4.689,.768,.068,4.631,.111,0x58685e)
    g.line(W*.945,3.629,W*.911,3.191,.789,.058,0x59655e)
    box(W*.916,1.709,.086,.066,3.174,.07,0x59655e)
  }
  for(const [f,b] of [[.504,1.432],[.853,2.314]]){
    ventana(g,detalle,W*f,2.076,b,1.662,cal,'cristal',.061,3)
    if(detalle)rejas(g,W*f,2.092,.217,b,1.682,cal)
  }
  for(const [f,b] of [[.087,1.05],[.278,1.832],[.527,2.687],[.847,3.076]]){
    ventana(g,detalle,W*f,5.242,b,1.639,cal,'visillo',.699,Math.ceil(b/.567))
  }
  vano(g,detalle,W*.374,1.046,2.674,0xe3ddcf,'madera',cal,.071)
}

export const frentePilastrasCaro={pilastrasCaro,aguamarinaCaro}
