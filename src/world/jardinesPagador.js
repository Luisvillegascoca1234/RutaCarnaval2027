import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, vano } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { calamina } from './rodriguezPiezas'

const carbon=0x2e2c29, ladrillo=0xe09a7a, teja=0xb2603e, madera=0x824d34
const banco=0x978573, marfil=0xdacfb9

// Cubierta que vuela a ambos lados del hastial. El mismo par de planos
// se repite a otra escala en el porche y en las lucarnas.
function dosAguas(g,detalle,x,d,y,b,flecha,fondo,color,canto,volado){
  const {quad,line,box}=g
  if(!detalle){
    quad([x-b,y,d],[x+b,y,d],[x,y+flecha,d],[x,y+flecha,d],color)
    box(x,y+flecha+.041,d+(volado-fondo)/2,.142,.097,fondo+volado,canto)
  }
  for(const s of lados) {
    const a=x+s*(b+.137)
    if(!detalle){
      quad([a,y,d+volado],[x,y+flecha,d+volado],[x,y+flecha,d-fondo],[a,y,d-fondo],canto)
      line(a,y-.069,x,y+flecha-.069,d+volado,.166,0x6b452d)
      line(a,y+.034,x,y+flecha+.034,d+volado+.018,.113,canto)
    }else{
      const n=Math.ceil(b/.485)
      for(let j=0;j<n;j++){
        const t=(j+.521)/n
        box(x+(a-x)*t,y+flecha*(1-t)-.128,d+volado*.5,.064,.109,volado+.092,0x8e7453)
      }
      for(let z=d+volado;z>d-fondo;z-=.279)line(a,y+.018,x,y+flecha+.018,z,.04,canto===teja?0xc78459:0xaaa496)
    }
  }
}

function cancela(g,detalle,a,b,h,c,base=0,puntas=false){
  const {box,panel}=g, x=(a+b)/2,w=b-a
  if(!detalle){
    for(const f of [a+.04,b-.04])box(f,(h+base)/2,.032,.08,h-base,.122,c)
    for(const y of [base+.083,h-.484,h-.137])box(x,y,.048,w,.052,.045,c)
  }else{
    const n=Math.ceil(w/.178)
    for(let j=0;j<n;j++){
      const u=a+w*(j+.5)/n
      panel(u,(h+base)/2,.066,.04,h-base,c)
      if(puntas)g.line(u,h-.116,u+.087,h+.101,.066,.042,c)
    }
  }
}

function zaguancito(g,detalle,a,b,c,barrotes,alto,paso){
  const {box}=g
  if(!detalle){
    const x=(a+b)/2
    box(x,.444,-.106,b-a,.767,.201,c)
    box(x,.848,-.091,b-a,.121,.319,banco)
    for(let u=a+.117;u<b;u+=paso){
      box(u,alto*.5,-.081,.237,alto,.303,c)
      box(u,alto+.07,-.09,.299,.136,.396,marfil)
    }
  }
  cancela(g,detalle,a,b,alto,barrotes,.886)
}

function accesoBajo(g,detalle,x,d,y,ancho) {
  dosAguas(g,detalle,x,d,y,ancho,.617,.171,marfil,teja,1.157)
  if(detalle){
    for(const s of lados){
      g.box(x+ancho*s*.686,y+.029,d+.529,.071,.146,1.222,madera)
      g.box(x+ancho*s*.686,y-.144,d+.286,.071,.107,.766,madera,-.58)
    }
    g.box(x,y+.054,d+.647,.172,.237,.149,0xb29458)
    g.panel(x,y+.04,d+.729,.096,.124,0xffebc4)
  }
}

function casaHastialBlanca(g,detalle){
  const {W,box,p}=g
  const rojo=p.teja
  const b=W*.383,d=rojo?-2.574:-2.143,x=W*.5
  const y=3.475
  if(!detalle){
    box(x,.087,-1.592,W,.169,3.174,0xbeaf95)
    box(x,y/2,d-4.06,b*2,y,8.118,p.color)
    for(const s of lados){
      const a=x+s*W*.441
      box(a,1.733,d-3.557,W*.118,3.46,6.782,p.color)
      box(a,y-.091,d-3.424,W*.118,.089,7.135,rojo?0xbe8976:0x98795f,.017)
      box(a,.416,d-.106,W*.114,.653,.227,0xb2a697)
      box(x+s*.659,1.46,d+.073,.174,2.696,.157,p.color)
    }
    box(x,.237,d+.277,1.769,.199,.684,banco)
  }
  dosAguas(g,detalle,x,d,y,b,2.373,8.132,p.color,rojo?teja:0x827057,.462)
  accesoBajo(g,detalle,x,d+.037,2.861,.91)
  puertaVieja(g,detalle,x,1.153,2.537,rojo?0x3c312b:0x854636,d+.098)
  for(const s of lados){
    const u=x+b*s*.559
    ventana(g,detalle,u,1.937,1.827,1.584,madera,'visillo',d+.041,4)
    if(detalle)rejas(g,u,1.937,d+.179,1.841,1.574,rojo?carbon:cal)
  }
  if(!rojo)vano(g,detalle,W*.937,W*.092,2.404,madera,'madera',0xb97347,d-.106)
  if(rojo){
    cancela(g,detalle,0,W,2.265,carbon,.233,true)
    if(!detalle)for(const f of [.017,.412,.588,.981]){
      box(f*W,1.043,-.093,.243,2.016,.342,banco)
      box(f*W,2.099,-.093,.272,.106,.361,marfil)
    }
  }else{
    if(!detalle)for(const k of [.01,.218,.419,.581,.782,.99]){
      box(W*k,.746,-.132,.289,1.433,.303,0x9a8977)
      box(W*k,1.493,-.128,.32,.117,.343,0xc9bba8)
    }
    for(const y of [.393,1.146])box(x,y,-.118,W,.077,.083,nogal)
    if(detalle){
      for(let u=.211;u<W-.163;u+=.222)box(u,.818,-.072,.129,1.246,.062,0x855941)
    }
  }
}

function lucarnasPagador(g,detalle){
  const {W,H,box,panel}=g
  const d=-2.439
  if(!detalle){
    box(W/2,.068,d/2,W,.134,-d,0xb4a28a)
    box(W/2,H/2,d-3.932,W,H,7.866,cal)
    box(W*.503,3.039,d+.814,W*.247,.11,1.593,0xbda481,.179)
    for(const a of [.016,.429,.589,.982])box(W*a,1.186,-.106,.183,2.308,.21,carbon)
  }
  calamina(g.plano(0,d,W,d),detalle,0xd7c9b8,0xada496,4.741,1.943,.528)
  for(const k of [.307,.684]){
    const a=k*W,v=d-1.671,y=5.357
    if(!detalle){
      box(a,4.894,v-.994,1.349,.946,1.987,madera)
      panel(a,4.923,v+.052,1.18,.783,cal,'visillo')
      g.frame(a,4.916,v+.119,1.192,.791,0x925939,.096,.112)
    }
    dosAguas(g,detalle,a,v,y,.682,.273,2.406,cal,teja,.184)
  }
  for(const k of [.202,.751]){
    ventana(g,detalle,k*W,1.982,W*.219,1.552,0x50423b,'visillo',d+.047,4)
    if(detalle)rejas(g,k*W,1.982,d+.15,W*.221,1.56,cal)
  }
  puertaVieja(g,detalle,W*.512,1.363,2.779,madera,d+.031)
  vano(g,detalle,W*.934,W*.092,2.632,banco,'madera',0x693f32,d+.068)
  cancela(g,detalle,0,W,2.113,carbon,.267,true)
  if(detalle)for(let i=0;i<9;i++)g.line(W*.397+.298*i,3.186,W*.397+.298*i,2.902,d+1.652,.025,banco)
}

function rosaDePagador(g,detalle){
  const {W,H,box}=g
  const d=-1.748,c=g.p.color,rosa=0xb5817c
  if(!detalle){
    box(W/2,.122,d/2,W,.241,-d,0xc4b194)
    box(W/2,H/2,d-3.54,W,H,7.074,c)
    box(.176*W,3.145,d+.649,.352*W,6.016,1.25,c)
    box(.656*W,2.847,d+.551,2.075,.099,1.163,0xd3bf8b,.228)
    box(W/2,H-.074,d-2.57,W,.154,8.116,0x7d553b,.044)
  }
  vano(g,detalle,W*.175,.286*W,2.748,banco,'metal',0x916262,d+1.351)
  ventana(g,detalle,.184*W,4.457,W*.189,1.479,0xbf9b86,'visillo',d+1.319,3)
  puertaVieja(g,detalle,W*.659,1.129,2.589,0xc7b79b,d+.045)
  for(const k of [.468,.856]){
    ventana(g,detalle,W*k,4.355,W*.194,1.386,0xcbc4ad,'visillo',d+.037,4)
    ventana(g,detalle,W*k,1.818,W*.172,1.376,marfil,'visillo',d+.037,4)
    if(detalle)rejas(g,W*k,1.821,d+.182,W*.176,1.381,cal)
  }
  zaguancito(g,detalle,W*.361,W*.591,rosa,cal,1.643,W*.21)
  cancela(g,detalle,W*.591,W*.727,1.712,cal,.193)
  zaguancito(g,detalle,W*.727,W,rosa,cal,1.657,W*.231)
  if(detalle){
    g.panel(W*.226,3.561,d+1.377,.442,.726,cal,'afiches')
    for(let i=0;i<36;i++){
      const a=W*(.721+.11*g.r()),y=.614+1.646*g.r()
      g.line(a,y,a+.115,y+.179,d+.423,.13,i%3?0x487039:0x698554)
    }
  }
}

function piedraCentral(g,detalle){
  const {W,H,box}=g
  const d=-2.216
  if(!detalle){
    box(W/2,.109,d/2,W,.216,-d,0xba9c7a)
    box(W/2,H/2,d-3.506,W,H,7.01,0xe2ddd5)
    box(W*.241,H/2,d+.266,W*.481,H,.537,0xf1efea)
    box(W*.51,H*.534,d+.759,.884,H*1.069,.847,banco)
    g.mosaico(W*.51,H*.538,d+1.197,.885,H*1.055,0xaea184,'piedra',1.169,1.376)
    box(W/2,H-.044,d+.311,W,.171,1.679,0xd3bb8f)
    box(W*.241,H-.027,d+.578,W*.482,.129,2.167,0xe7cf9e)
    box(W*.293,3.446,d+.617,W*.348,.119,.292,marfil)
    box(W*.639,3.447,d+.161,W*.181,.117,.347,marfil)
  }
  for(const [f,t] of [[.313,d+.586],[.698,d+.044]]){
    for(const y of [1.893,4.979]) {
      ventana(g,detalle,f*W,y,.196*W,1.553,marfil,'visillo',t,5)
      if(detalle)rejas(g,f*W,y,t+.17,W*.199,1.53,0xe4dfd5)
    }
  }
  for(const s of lados)puertaVieja(g,detalle,W*(.529+s*.37),1.128,2.545,madera,d+(s<0?.61:.129))
  zaguancito(g,detalle,.196*W,.842*W,0xce9685,0x998d7f,1.181,2.595)
  for(const k of [.093,.913])cancela(g,detalle,(k-.075)*W,(k+.075)*W,1.875,cal,.112)
}

function balconTigo(g,detalle){
  const {W,H,box,panel}=g
  const d=-2.415,c=0xe5ccad,k=W*.346
  if(!detalle){
    box(W/2,.089,d/2,W,.151,-d,0xb39a78)
    box(W/2,H/2,d-4.026,W,H,8.051,c)
    for(const [a,b,y,h] of [[.66,.175,3.363,1.117],[.536,.085,4.89,2.123],[.925,.128,5.262,2.716],[.658,.309,1.567,3.092]]) {
      g.mosaico(a*W,y,d+.033,b*W,h,0xb0c0ad,'baldosa',1.079,1.117)
    }
    box(k,H-.496,d+.658,W*.351,.787,2.037,0xc3996c)
    box(k,H+.046,d+.641,W*.353,.281,2.096,0xd7b381)
    box(k,3.339,d+.624,W*.361,.194,1.62,0xd6a371)
    box(.726*W,H-.374,d+.224,W*.531,.617,.761,c)
    box(W*.744,H-.048,d+.238,W*.511,.108,.84,0xa68162)
    box(W*.225,2.67,-.117,1.794,.152,1.723,0x9f8978,.19)
    for(const s of lados){
      const x=W*.225+s*.709
      box(x,1.343,-.191,.318,2.581,.337,0xb16d52)
      g.mosaico(x,1.381,.016,.318,2.584,ladrillo,'ladrillo',1.737,1.341)
    }
  }
  ventana(g,detalle,W*.35,4.874,W*.313,2.491,nogal,'cortina',d+.078,6)
  ventana(g,detalle,W*.735,5.12,W*.201,1.381,nogal,'visillo',d+.052,4)
  ventana(g,detalle,W*.683,1.92,W*.209,1.573,nogal,'abarrotes',d+.081,5)
  vano(g,detalle,W*.909,W*.096,2.517,nogal,'madera',0xb16450,d+.078)
  vano(g,detalle,W*.274,W*.239,2.74,0x6e3b2c,'malla',0x735539,d+.069)
  zaguancito(g,detalle,0,W*.168,0xc28b70,hierro,1.594,1.791)
  zaguancito(g,detalle,W*.284,W,0xcc8862,hierro,1.591,2.071)
  cancela(g,detalle,W*.168,W*.284,2.537,carbon,.113)
  if(detalle){
    g.railing(k,3.446,d+1.372,W*.343,.954,hierro,true)
    rejas(g,W*.35,4.863,d+.21,W*.313,2.322,carbon)
    rejas(g,W*.687,1.917,d+.237,W*.203,1.498,hierro)
    g.ring(W*.68,2.865,d+.367,0,0,.331,0x244997,16)
    g.label('tigo',W*.68,2.907,d+.383,.489,.161,cal)
    g.line(W*.68-.123,2.776,W*.68+.119,2.762,d+.392,.019,cal)
    for(const u of [.609,.735]){
      g.ring(W*u,2.362,d+.277,0,0,.213,0xcc3933,12)
      g.label('Coca-Cola',W*u,2.371,d+.298,.398,.072,cal)
    }
    for(let i=0;i<10;i++)panel(W*.225+(i-4.5)*.174,2.514,.734,.063,.051,banco)
  }
}

// Reja negra continua con la esquina recortada. El cuarto volado
// mira a Oblitas y el mirador largo de madera queda sobre Pagador.
function oscurosOblitas(g,detalle) {
  const {W,H,p,box,panel}=g
  const vuelta=p.calle==='OBLITAS'
  if(p.ochava||vuelta)cancela(g,detalle,0,W,2.419,carbon,.151,true)
  if(p.ochava){
    if(!detalle)box(W/2,.078,-1.39,W,.151,2.806,0xb29371)
    return
  }
  if(vuelta){
    if(!detalle){
      box(W/2,.119,-1.359,W,.193,2.608,0xa58b6c)
      box(W*.461,1.817,-4.381,W*.864,3.568,4.235,0xa17b63)
      box(W*.469,4.997,-3.264,W*.894,3.182,4.734,0xb77254)
      g.mosaico(W*.467,4.944,-.875,W*.899,3.111,0xf0bdaa,'ladrillo',2.342,1.351)
      box(W*.461,3.433,-1.511,W*.932,.269,1.397,0xac977e)
      box(W*.479,H-.149,-3.335,W*.953,.216,5.655,marfil,.049)
    }
    for(const k of [.234,.616]){
      ventana(g,detalle,W*k,4.955,W*.257,1.565,0x755547,'visillo',-.826,5)
      ventana(g,detalle,W*k,1.976,W*.244,1.847,0x5c4d41,'verde',-2.239,4)
      if(detalle)for(const s of lados)panel(W*k,4.958+s*.284,-.728,.251*W,.052,0x7c5d40)
    }
    return
  }
  if(!detalle){
    box(W/2,.144,-.729,W,.194,1.471,0x978568)
    box(W*.568,1.862,-4.636,W*.863,3.556,6.112,0x9e795e)
    box(W*.562,4.878,-4.402,W*.873,3.432,7.633,0xc37b5f)
    g.mosaico(.56*W,4.926,-.572,W*.866,3.272,0xefbba4,'ladrillo',2.114,1.439)
    box(.722*W,3.274,-.361,.556*W,.196,1.317,0xa28e78)
    box(W*.36,5.09,-.254,.399*W,2.998,.672,0x9a7051)
    box(W*.565,H-.171,-2.93,W*.87,.237,6.838,marfil)
    g.mosaico(W*.772,1.634,-.262,.456*W,3.29,0xebb499,'ladrillo',2.252,1.455)
    box(.772*W,1.629,-1.092,.456*W,3.235,1.611,0x9f715f)
    for(const f of [.172,.371,.555])box(W*f,5.164,.106,.081,2.662,.074,0xb78c66)
  }
  const testero=g.plano(W*.126,-6.312,W*.126,-.581)
  if(!detalle)testero.mosaico(testero.W/2,4.871,.057,testero.W,3.247,0xe7ad96,'ladrillo',2.319,1.321)
  ventana(testero,detalle,testero.W*.68,5.057,1.923,1.559,0xc5ae80,'visillo',.087,4)
  const costado=g.plano(W*.161,-.595,W*.161,.039)
  ventana(costado,detalle,.307,5.137,.518,2.392,0x958064,'visillo',.028,2)
  for(let i=0;i<2;i++){
    const x=W*(.269+.193*i)
    ventana(g,detalle,x,5.14,.169*W,2.358,0xbca47e,'visillo',.105,3)
    if(detalle)for(const s of lados)panel(x,5.129+s*.29,.194,W*.163,.051,0x704f38)
  }
  ventana(g,detalle,W*.789,5.071,.218*W,1.437,marfil,'visillo',-.508,4)
  ventana(g,detalle,W*.791,1.873,.22*W,1.933,carbon,'visillo',-.229,5)
  if(detalle)rejas(g,W*.79,1.872,-.074,.223*W,1.927,carbon)
  cancela(g,detalle,W*.433,W*.568,2.354,carbon,.277,true)
  zaguancito(g,detalle,0,W*.433,0xe8e1d3,carbon,2.374,W*.433)
}

function tiendaOblitas(g,detalle){
  const {W,H,box,panel}=g
  const f=.721*W
  if(!detalle){
    g.mosaico(W/2,(H+3.136)/2,.058,W,H-3.136,0xf1c4ad,'ladrillo',2.114,1.358)
    g.band(3.167,.186,.216,0xafa593)
    g.band(H-.053,.139,.472,marfil)
    box(.097*W,H*.5,.081,.207,H,.118,0xa39885)
    panel(f,1.532,.083,W*.363,2.794,0xc3c7a4,'abarrotes')
    panel(f,1.179,.098,W*.274,1.928,0x956634,'afiches')
    box(f,2.911,.359,W*.427,.128,.861,0x637a6c,.174)
  }
  ventana(g,detalle,.324*W,4.912,W*.313,1.697,carbon,'oficina',.094,4)
  ventana(g,detalle,.837*W,4.888,.264*W,1.656,nogal,'visillo',.094,4)
  if(detalle){
    g.ring(.942*W,3.618,.199,0,0,.284,0xba4335)
    g.label('Coca',.942*W,3.635,.211,.376,.112,cal)
    rejas(g,W*.857,1.474,.184,.122*W,2.621,carbon)
  }
}

export const jardinesPagador={oscurosOblitas,tiendaOblitas,casaHastialBlanca,lucarnasPagador,rosaDePagador,piedraCentral,balconTigo}
