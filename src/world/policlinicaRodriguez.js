import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { calamina, lajas, prohibido } from './rodriguezPiezas'

const cedro=0x6b422f, lacre=0x802938, burdeos=0x542738, marfil=0xf4e7df

function portonPoliclinica(g, detalle) {
  const { W,H,box,panel,label }=g
  vano(g,detalle,W/2,W-.731,3.368,0x55575a,'metal',0x415365)
  if(!detalle) {
    box(W/2,H-.159,.403,W,.147,1.025,0x939794,.203)
    return
  }
  for (let j=.076;j<W;j+=.151)box(j,H-.097,.41,.038,.052,1.059,0xc8c9c7,.203)
  box(W/2,1.899,.128,.068,3.306,.086,0x383f42)
  panel(W/2,2.517,.196,.49,.797,0xd8ad59)
  label('GARAJE',W/2,2.721,.21,.421,.081,hierro)
  prohibido(g,W/2,2.432,.208)
}

function bodegaPoliclinica(g,detalle) {
  const {W,H,box,panel}=g
  const x=W*.829
  if (!detalle) {
    zocalo(g,.571,0x958678)
    g.mosaico(W*.324,1.976,.017,W*.648,2.86,0xc4b6a9,'estuco',3.746,2.721)
    box(x,H/2+.614,.061,W*.342,H+1.227,.251,0xe6cba3)
    box(x,H+1.22,.316,W*.37,.149,.791,0xb7a083)
    box(.32*W,H-.021,.124,W*.64,.107,.478,0xc9ac89)
    box(x,1.614,.174,2.307,2.973,.127,0x77503f)
    panel(x,1.643,.248,2.168,2.793,0xe6c39d,'abarrotes')
    box(W*.32,3.223,.333,.648*W,.067,.883,0xb0a497,.264)
  } else {
    for(let a=.11;a<W*.646;a+=.197)box(a,3.266,.333,.038,.051,.884,0x827567,.264)
    for(const s of lados) {
      panel(x+s*.766,1.116,.262,.572,1.494,0xef7454,'afiches')
      g.grille(x+s*.798,1.642,.293,.566,2.702,.224,cedro)
    }
    cajaLuz(g,.502*W,2.442,.18)
    box(.103*W,4.108,.284,.073,.044,.57,hierro)
    g.ring(.103*W,4.357,.567,.231,.238,.024,hierro)
  }
  for(const f of [.154,.478,.819]) {
    const alto=f>.7, y=alto?5.556:4.947
    ventana(g,detalle,W*f,y,2.06,1.237,cedro,'cortina',alto?.217:.042,4)
    if (!detalle) box(W*f,y+.68,.271,2.479,.096,.691,0x9c9586,.166)
  }
  ventana(g,detalle,W*.218,1.924,1.732,1.49,cedro,'visillo')
  if(detalle)rejas(g,W*.218,1.924,.166,1.729,1.49,cedro)
  for(const f of [.422,.566])puertaVieja(g,detalle,W*f,1.093,2.768,cedro)
}

// Yucas plantadas a un costado del corredor de la clínica. Cada corona
// tiene dos niveles de hojas que se ven por la abertura del portón.
function yuca(g,x,d,h) {
  g.round(x,.131,h,d,.101,0x726042,.075,7)
  for(let j=0;j<26;j++) {
    const a=j*2.4, r=.403+g.r()*.436, b=.36+g.r()*.39
    const p=(t,w,y)=>[x+t*r*Math.cos(a)-w*Math.sin(a),h+y,d+t*r*Math.sin(a)+w*Math.cos(a)]
    const c=[0x6c8239,0x829044,0x495f37,0x849159][j%4]
    g.quad(p(0,0,0),p(.443,-.053,b*.6),p(1,0,j%2?-.28:b),p(.443,.053,b*.63),c)
  }
}

function policlinicaOruro(g, detalle) {
  const {W,box,panel,label}=g
  const a=W*.216,b=W*.545,x=(a+b)/2
  if (!detalle) {
    for (const [lo,hi,h] of [[0,a,3.981],[b,W,3.826]]) {
      const u=(lo+hi)/2
      box(u,h/2,-.221,hi-lo,h,.445,marfil)
      box(u,.599,-.216,hi-lo,1.042,.479,lacre)
      box(u,h-.034,-.197,hi-lo,.155,.555,0xb16849)
    }
    box(x,3.861,-.207,b-a+.511,.517,.721,marfil)
    box(b*.531,4.21,-.173,b+.764,.134,2.118,0xba6755,.172)
    box(b*.531,4.088,.871,b+.783,.162,.088,0x985340)
    // Hay luz al fondo del patio. El corredor es interior a la manzana.
    box(W/2,3.681,-14.41,W,7.362,4.27,0xe0c9b0)
    box(W*.124,2.161,-6.31,W*.248,4.326,12.461,0xd4a387)
    box(W*.841,2.163,-6.309,W*.318,4.326,12.461,0xeee3cf)
    box(x,.099,-6.074,b-a+2.852,.099,12.419,0x928b80)
    box(x+.59,.128,-6.042,2.141,.089,12.382,0xd0c5b9)
    for (let i=0;i<3;i++) {
      const u=W*(.29+.191*i)
      panel(u,1.613,-12.2,1.546,2.76,0x6d4935,'madera')
      panel(u,5.13,-12.2,1.546,1.673,0xe4dccf,'visillo')
    }
    for (let i=0;i<5;i++)box(W*.289,.389,-2.002-i*2.119,.793,.468,1.881,0xad7556)
    // Hoja corredera a medio abrir con chapa plegada en el tercio bajo.
    box(a+(b-a)*.303,.621,.05,(b-a)*.606,1.009,.061,0xc3c7c0)
    for (let j=0;j<=16;j++)box(a+(b-a)*.606*j/16,1.683,.069,.048,3.081,.067,0xe0e4db)
    box(a+(b-a)*.49,1.527,.1,.767,.212,.026,0xcbc9bc)
    for (const y of [.247,1.19,3.023])box(a+(b-a)*.302,y,.061,(b-a)*.608,.064,.093,0xd3d8d0)
  } else {
    for (let i=0;i<5;i++) yuca(g,W*.32,-1.988-2.123*i,2.37+g.r()*.724)
    for (let i=0;i<15;i++) {
      panel(a+(b-a)*(.024+i*.04),.631,.109,.039,.981,0xa7aaa8)
      box(x+.59,.174,-.411-.773*i,2.133,.008,.018,0x817f72)
    }
    for(let i=.084;i<b+.563;i+=.209) {
      box(i,4.297,-.178,.089,.076,2.146,0xd8846e,.172)
      g.arch(i,4.081,.925,.056,.049,.037,0xdb9278,0x65382d,6,.041)
    }
    for(let i=b+.382;i<W-.153;i+=.274)panel(i,3.792,.086,.022,.152,0xe2b9a1)
    const u=W*.104
    for (const s of lados) {
      panel(u+s*.265,3.039,.051,.473,1.716,burdeos)
      panel(u+s*.51,3.041,.059,.881,.806,burdeos)
    }
    panel(u+.112,3.01,.077,1.197,.312,marfil)
    panel(u+.106,3.018,.086,.838,.102,burdeos)
    label('POLICLÍNICA ORURO',x,3.877,.17,b-a-.189,.264,burdeos)
    label('Policlínica',W*.729,3.201,.056,W*.274,.358,burdeos)
    label('CENTRO MÉDICO',W*.732,2.881,.057,W*.265,.117,burdeos)
    g.ring(b+.279,3.841,.195,0,0,.139,0xa72c2e)
    label('INTI',b+.279,3.841,.203,.198,.083,cal)
  }
}

const tonos=[0xbd9d79,0xaa8860,0x967b56,0xad755e,0x976a57,0xb18765,0xb1a280,0xc3aa8b]
function puertaTablas(g,detalle,x,b,h,garaje) {
  const {box,panel,quad}=g
  const subida=garaje?.412:.175
  const arco=t=>h+subida*Math.sin(Math.PI*t)
  if (!detalle) {
    panel(x,h/2+.124,.044,b,h-.104,0xb48555,'madera')
    g.arch(x,h,.401,b/2,subida,.089,0xa28860,0xaa7043,18,.334)
    for(const s of lados)box(x+s*(b/2+.028),h/2,.233,.053,h,.343,0x927258)
    box(x,.126,.223,b,.122,.784,0xa29380)
  } else {
    const n=garaje?18:8
    for(let j=0;j<n;j++) {
      const p=(k,t)=>[x+b*(k/n-.5),t?arco(k/n):.137,.089]
      quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),[0xc4915d,0xc38d53,0xba8150,0xcf995c][j%4])
      panel(x+b*(j/n-.5),arco(j/n)/2+.071,.097,.013,arco(j/n)-.141,0x704328)
    }
    if(garaje) {
      for (const s of lados)box(x+.219*s,1.684,.128,.045,.266,.086,0x44312a)
      prohibido(g,x+.246,2.521,.121)
    } else {
      panel(x+.183,2.406,.114,.243,.11,hierro)
      g.label('567',x+.183,2.406,.121,.194,.081,0xffdb84)
    }
  }
}

function hamburguesa(g,x,y,d) {
  g.arch(x,y+.254,d,.955,.443,.054,cal,0xe3a66a,16,.009)
  for (const [dy,w,h,c] of [[-.491,1.817,.227,0xc78650],[-.321,1.863,.106,0x75933c],[-.211,1.778,.128,0xab4634],[-.043,1.926,.221,0x65402b],[.151,1.876,.133,0xf5ca6b]]) {
    g.panel(x,y+dy,d+.009,w,h,c)
    for(const s of lados)g.ring(x+s*w*.484,y+dy,d+.011,0,0,h*.485,c,8)
  }
  for(let j=0;j<16;j++) {
    const u=g.r()-.5, v=y+.329+.286*g.r()*(1-2*Math.abs(u))
    g.line(x+u*1.524,v,x+u*1.524+.049,v+.027,d+.016,.023,0xffdf9e)
  }
}

// El rótulo es una sola lona. Se sujeta en los dos paños aunque cambie
// la alineación de la pared detrás de la puerta grande.
function cartelParri(g) {
  const { box,label,panel }=g
  const y=4.486,d=.758
  box(5.861,y,d-.067,11.392,1.589,.121,0x293c64)
  for (const s of lados)box(5.861,y+s*.782,d,11.43,.049,.048,cal)
  for (const x of [.211,2.953,5.372,6.512,10.936,11.515]) {
    box(x,y-.256,d+.043,.048,2.049,.048,hierro)
    box(x,y+.54,.407,.048,.041,.734,hierro)
  }
  hamburguesa(g,1.589,y,d+.058)
  label('K',3.23,y,d+.077,.758,1.195,0xe34433)
  label('CHURRASQUERÍA',9.014,y+.582,d+.076,2.67,.179,cal)
  for(const [x,w,h,t] of [[5.094,2.661,.528,'PARRI'],[8.697,3.769,.496,'BURGUER']]) {
    label(t,x+.028,y+.087,d+.061,w,h,0x31272a)
    label(t,x,y+.128,d+.072,w,h,0xffdf97)
  }
  label('é Buena Hamburguesa',5.523,y-.279,d+.071,3.493,.179,0xf6bb75)
  label('PARRILLA RESTAURANT',9.343,y-.281,d+.074,3.362,.162,cal)
  label('La primera, la única en Oruro',7.351,y-.595,d+.069,5.459,.15,0xf2ddab)
  panel(10.311,3.613,.648,.031,.181,hierro)
}

function parriBurguer(g,detalle) {
  const { W, H, p, box, panel }=g
  const garaje=p.garaje, x=W*(garaje?.376:.333), b=garaje?3.112:1.095, h=garaje?2.696:2.557
  calamina(g,detalle,0xb86752,0xd39b81,4.143,1.064,.86)
  for (const [a,z,y] of [[0,x-b/2,0],[x+b/2,W,0],[x-b/2,x+b/2,h]]) {
    if (!detalle) panel((a+z)/2,(H+y)/2,.342,z-a,H-y,0xc3ae8b,'piedra')
    else lajas(g,a,z,y,H-y,.354,tonos,.364)
  }
  // Tapar el espacio entre la curva del dintel y el corte horizontal.
  const punto = (i,t) => [x+b*(i/18-.5),h+(t?(garaje?.412:.175)*Math.sin(i*Math.PI/18):0),.372]
  if(!detalle)for(let j=0;j<18;j++)g.quad(punto(j,0),punto(j+1,0),punto(j+1,1),punto(j,1),0xaf774a)
  puertaTablas(g,detalle,x,b,h,garaje)
  if (!garaje) {
    if (detalle) cartelParri(g)
    else {
      g.round(W*.569,4.274,6.845,-2.742,.137,0xb66f48)
      box(W*.569,6.861,-2.742,.329,.069,.323,0x653b2e)
    }
  }
}

export const policlinicaRodriguez = { portonPoliclinica, bodegaPoliclinica, policlinicaOruro, parriBurguer }
