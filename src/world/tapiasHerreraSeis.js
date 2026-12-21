import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { hierro, lados, puertaVieja } from './octubreNortePiezas'
import { garabato, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'
import { calamina } from './rodriguezPiezas'

const tierra=0x957c62, arena=0xbba78f, pino=0x864032, piedra=0x9c8874
const gris=0x908c84, nogal=0x5f4036, guinda=0x703835

function muroChorreado(g,detalle){
  const {W,H,box,panel,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xc3b5a2,'estuco',2.78,3.54)
    g.band(H-.071,.149,.148,piedra)
    box(.331*W,H+.526,-.454,W*.691,1.102,.896,0x9e8c78)
    box(.331*W,H+1.061,-.448,W*.713,.081,.98,gris)
    box(W*.09,5.917,.066,.144,1.974,.178,arena)
  }else{
    for(let j=0;j<34;j++){
      const a=.101+r()*(W-.217),y=H-.117,h=y-r()*.849
      g.quad([a-.093,y,.03],[a+.121,y,.03],[a+.023,h+.133,.03],[a-.047,h,.03],0xab9580)
    }
    garabato(g,.028*W,.674*W,1.037,0x517e85,.074)
    garabato(g,.266*W,.817*W,1.672,0x58888a,.072)
    g.ring(W*.463,2.104,.059,.401,.377,.053,0x5e5548)
    g.line(.406*W,2.276,W*.52,1.877,.067,.048,nogal)
  }
  for(const x of [.249,.736]){
    ventana(g,detalle,W*x,5.232,1.564,1.224,guinda,'visillo',.066,3)
    if(detalle)panel(W*x,5.187,.143,1.597,.051,nogal)
  }
  puertaVieja(g,detalle,.837*W,1.026,2.717,guinda,.064,3)
}

function adobeConArco(g,detalle){
  const {W,H,p,box,panel,r}=g
  const arco=p.arco
  tejado(g,detalle,{d:.421,fondo:3.224,alto:1.316,tono:arco?0x897761:0x927556,cano:0x66513d})
  if(!detalle){
    g.mosaico(W/2,H/2,.022,W,H,p.color,'estuco',2.83,3.142)
    g.band(H-.061,.146,.294,arco?0xbfb69e:tierra)
    g.band(H-.216,.117,.174,arco?0x9b997e:0x94795b)
  }else{
    for(let i=0;i<48;i++){
      const a=.072+r()*(W-.146),y=.136+r()*3.226,h=y+.048+r()*.224
      g.quad([a-.227,y,.026],[a-.081,h,.026],[a+.13,h-.066,.026],[a+.17,y+.036,.026],i%3?0xab8d70:0xb59b7d)
    }
  }
  if(!arco){
    const x=W*.477
    vano(g,detalle,x,1.907,2.743,nogal,'madera',0x807260,.062)
    if(detalle){
      for(let j=-4;j<=4;j++)panel(x+.192*j,1.497,.092,.024,2.648,0x594f3b)
      box(x,1.189,.149,.397,.091,.075,hierro)
      g.line(W*.092,H-.013,W*.224,2.936,.046,.027,nogal)
      garabato(g,W*.719,W*.903,1.403,0xac8970,.075)
    }
    return
  }
  const x=W*.791
  if(!detalle){
    panel(x,1.433,.074,1.166,2.526,0x614231,'madera')
    g.arch(x,2.697,.194,.61,.567,.201,piedra,nogal,16,.102)
    g.arch(x,2.699,.217,.84,.767,.061,0xb9a07d,undefined,16,.081)
    for(const s of lados){
      box(x+s*.727,1.429,.103,.231,2.587,.226,piedra)
      box(x+s*.714,2.665,.138,.283,.093,.274,0xc0ae8f)
    }
    box(.283*W,1.656,.039,1.768,3.024,.115,0xa78c6e)
    panel(.283*W,1.56,.113,1.373,2.702,0x947d68,'estuco')
    panel(.276*W,1.549,.121,1.297,2.671,0x997b62,'cemento')
  }else{
    for(let j=-2;j<=2;j++)panel(x+.205*j,1.428,.102,.028,2.518,0x554535)
    for(const s of lados)g.line(x,2.677,x+s*.406,3.041,.124,.033,0xc1ac84)
    box(x,2.696,.166,1.322,.061,.149,nogal)
    garabato(g,W*.238,W*.357,1.626,0xb66344,.143)
    cajaLuz(g,W*.541,1.942,.133)
  }
}

function portonColorTeja(g,detalle){
  const {W,H,box,panel,r}=g,x=W*.472,b=4.115
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0xb69f7e,'estuco',3.318,2.681)
    box(W/2,H-.039,-.231,W,.194,.553,tierra)
    for(const s of lados)box(x+s*(b/2+.188),1.743,.038,.343,3.467,.249,0xb49372)
    box(x,1.503,.043,b,2.891,.127,0xb14834)
    for(const y of [1.012,2.351])box(x,y,.154,b,.082,.059,pino)
    // Bajo el portón se ve el suelo del solar. Los muros altos se
    // retiran del cierre para dejar libre la boca.
    box(W/2,.157,-3.391,W,.109,6.719,0x98836b)
    box(W/2,1.991,-6.714,W,3.958,.274,0x94694a)
    g.mosaico(W/2,2.021,-6.561,W,3.863,0xbc8a70,'ladrillo',2.174,1.266)
  }else{
    for(let i=0;i<28;i++){
      const a=x+b*((i+.5)/28-.5)
      panel(a,1.517,.114,.023,2.903,0x803d30)
      box(a,2.927,.106,.017,.561,.022,hierro)
      g.quad([a-.047,3.157,.136],[a+.044,3.157,.136],[a,3.317,.136],[a,3.317,.136],gris)
    }
    for(const s of lados){
      box(x+s*.026,1.513,.139,.043,2.841,.053,nogal)
      box(x+s*.095,1.293,.217,.121,.124,.054,gris)
    }
    for(let i=0;i<13;i++){
      const a=.031+r()*(W-.061)
      if(Math.abs(a-x)>b/2)panel(a,.429+r()*2.461,.063,.205,.109,0x8a7965)
    }
    for(const [l,u] of [[0,x-b/2-.37],[x+b/2+.37,W]]){
      for(let i=0;i<10;i++)panel((l+u)/2,.437+.284*i,.037,u-l,.024,tierra)
    }
  }
}

function muroClaroHerrera(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xeee9e5,'estuco',2.894,3.529)
    zocalo(g,.416,gris)
    for(const [y,d,c] of [[2.952,.077,0x5b666d],[H-.681,.153,0xa9845e],[H-.042,.212,0x977555]])
      g.band(y,.081,d,c)
  }
  const a=W*.511
  ventana(g,detalle,.153*W,1.942,1.099,1.416,nogal,'cortina',.062,2)
  if(detalle){
    rejas(g,.153*W,1.942,.189,1.148,1.449,hierro)
    const t=g.plano(a,.041,a,1.132)
    t.line(0,2.981,t.W,3.97,.029,.059,hierro)
    box(a,2.981,.226,.049,.041,.426,gris)
    garabato(g,.638*W,.723*W,1.587,0x697752,.064)
    cajaLuz(g,.703*W,.81,.058)
  }
  for(const f of [.513,.861])puertaVieja(g,detalle,f*W,1.084,2.723,0x62403d,.072,3)
}

function arcoDeCalamina(g,detalle){
  const {W,H,box,panel}=g,x=.578*W
  calamina(g,detalle,0x756e60,0x5f554b,4.11,.736,.766)
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xa29987,'estuco',2.779,3.027)
    zocalo(g,.744,0x847463)
    g.band(H-.164,.117,.711,nogal)
    panel(x,1.423,.069,1.384,2.569,0x8b574a,'madera')
    g.arch(x,2.701,.211,.722,.672,.201,0x887661,hierro,16,.141)
    for(const s of lados)box(x+s*.812,1.432,.081,.201,2.569,.197,0x8c7a65)
    for(let j=0;j<18;j++)box((j+.5)*W/18,H-.217,.39,.144,.172,.798,nogal,-.142)
  }else{
    for(let j=0;j<14;j++)box(x,1.369+j*.165,.147,1.397,.046,.047,0x503e36)
    for(const s of lados)box(x+s*.514,1.44,.169,.031,2.616,.037,gris)
    cajaLuz(g,x+1.289,1.579,.092)
    garabato(g,W*.792,W*.978,.766,0xb3aca0,.071)
  }
  for(const f of [.229,.876]){
    const a=W*f
    ventana(g,detalle,a,1.984,1.339,1.716,nogal,'visillo',.057,3)
    if(detalle){
      rejas(g,a,1.984,.211,1.386,1.778,0x51443d)
      panel(a,2.701,.171,1.309,.234,hierro)
      for(const s of lados)box(a+s*.571,1.973,.218,.047,1.811,.041,gris)
    }
  }
}

export const murosDeHerrera={muroChorreado,adobeConArco,portonColorTeja,muroClaroHerrera,arcoDeCalamina}
