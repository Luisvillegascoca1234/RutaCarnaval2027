import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato, vano, zocalo, cipres } from './potosiNorteCasas'
import { grafiti } from './potosiNorteCancha'

const granito = 0xaa9983, teja = 0x9d5341, ocre = 0xb69b75, marco = 0xc5ae84
const carbon = 0x282936, azul = 0x334e72, carmin = 0xa23d41

// Tres paños pintados, separados por las puertas de madera. Composición
// propia de siluetas, letras y torres en las gamas de los murales de 2015.
function perfil(g,x,y,r,tono){
  const p=(u,v,d)=>[x+u*r,y+v*r,d]
  const forma=(a,b,c,d,color,z)=>g.quad(p(...a,z),p(...b,z),p(...c,z),p(...d,z),color)
  const trazo=(u,v,a,b,d,w,c)=>g.line(x+u*r,y+v*r,x+a*r,y+b*r,d,w*r,c)
  g.ring(x,y,.041,.069*r,.159*r,r,tono,16)
  g.ring(x,y+.117,.047,0,0,.815*r,carbon)
  forma([-.536,-.118],[-.513,.416],[.292,.509],[.476,-.192],0xb9c3c3,.054)
  forma([-.536,-.118],[-.257,-.466],[.218,-.533],[.476,-.192],0x8896a0,.055)
  forma([-.487,.529],[.431,.645],[.853,.524],[-.842,.211],carbon,.059)
  forma([-.732,.526],[-.137,.965],[.389,.809],[.552,.427],0x454554,.058)
  for(const s of lados){
    trazo(s*.131,.211,s*.338,.293,.064,.147,carbon)
    trazo(s*.161,.202,s*.313,.226,.065,.056,cal)
    trazo(s*.096,-.254,s*.314,-.189,.062,.041,carbon)
    trazo(s*.196,-.403,s*.674,-.575,.067,.132,carbon)
  }
  trazo(-.032,.185,-.126,-.037,.064,.047,carbon)
  trazo(-.125,-.076,.074,-.097,.066,.031,carbon)
}

function alegoria(g,a,b) {
  const {panel,ring,line,quad}=g, w=b-a
  panel((a+b)/2,2.128,.027,w,2.387,0xa4a2a2,'cemento')
  const x=a+w*.353
  const y=2.064
  for(let j=0;j<7;j++) {
    const u=a+w*(j+.5)/7
    ring(u,y-.484,.034,.467,.451,.035,0x706c7f,12)
    ring(u+.122,y+.632,.036,.419,.328,.052,j%2?carmin:carbon)
    line(u-.453,y+.537,u+.372,y+.947,.039,.197,carbon)
    line(u-.372,y+.554,u+.201,y+.834,.043,.071,0xad686b)
  }
  ring(x,y+.036,.047,0,0,.234,carbon)
  ring(x+.019,y+.017,.049,0,0,.146,0xb3714b)
  quad([x-.239,y-.163,.052],[x+.129,y-.134,.052],[x+.239,y-.981,.052],[x-.28,y-.902,.052],0x663e40)
  for(const s of lados){
    line(x+.136*s,y-.247,x+s*.518,y-.639,.057,.146,carmin)
    line(x+s*.518,y-.639,x+.687*s,y-.262,.056,.134,carmin)
    line(x+.673*s,y-.334,x+s*.688,y-.157,.062,.073,0xe0c48c)
  }
  const u=a+w*.733
  for(const s of lados){
    const v=u+.341*s
    panel(v,2.044,.053,.223,.558,0xce9356)
    panel(v,2.143,.059,.098,.166,carbon)
    quad([v-.147,2.326,.061],[v+.142,2.326,.061],[v,2.684,.061],[v,2.684,.061],0x78433d)
    line(v,2.581,v,2.769,.064,.023,carbon)
    line(v-.062,2.696,v+.062,2.696,.066,.021,carbon)
  }
  for(let j=0;j<7;j++){
    const v=u-.564+j*.217,h=1.265+.214*g.r()
    g.ring(v,h,.073,0,0,.059,carbon,8)
    for(const s of lados)line(v,h-.036,v+.037*s,1.002,.071,.035,carbon)
  }
}

function murosPintadosVillarroel(g,detalle) {
  const {W,H,box,band,panel}=g
  const puertas=[[.197,1.114],[.536,1.722],[.732,.963]]
  if(!detalle){
    zocalo(g,.882,0x827366)
    band(H-.047,.132,.274,0x756452)
    for(let j=0;j<3;j++)band(.263+j*.326,.019,.023,0xbaa88d)
    box(W*.738,H+.196,-2.346,W*.529,.107,5.122,0x8b7761,-.089)
  }else{
    for(let j=0;j<3;j++)for(let x=.187+j*.527;x<W;x+=.927)box(x,.218+j*.321,.027,.012,.309,.014,0xcfc0a8)
    for(let x=.069;x<W;x+=.183)box(x,H+.038,.076,.083,.053,.425,0x907865)
    perfil(g,W*.091,2.923,.844,azul)
    grafiti(g,.419,W*.141,[0x3c6b90,0x8394b1,0x97b3ce])
    alegoria(g,W*.231,W*.487)
    grafiti(g,W*.616,W*.679,[0xbc7462,0xc67053])
    perfil(g,W*.818,2.578,.66,0x805e58)
    grafiti(g,W*.788,W*.903,[0x884844,0xc6836e,0x787277])
    garabato(g,W*.882,W*.996,1.196,0x373b50,.067)
    panel(W*.638,2.177,.092,.298,.431,0x98856b)
    g.frame(W*.638,2.177,.124,.298,.431,hierro,.026,.025)
  }
  for(const [f,b] of puertas){
    vano(g,detalle,W*f,b,2.492,0xe6d6bb,'madera',0xa07158,.077)
    if(detalle)for(const k of lados)box(W*f+k*.064,1.346,.174,.044,.042,.059,0xc79a5f)
  }
  ventana(g,detalle,W*.921,2.311,1.356,1.061,0xe5d5be,'cortina',.088,3)
  if(detalle) {
    for(let j=0;j<7;j++)box(W*.921,1.864+.154*j,.228,1.394,.031,.034,hierro)
    g.label('457',W*.189,2.23,.171,.228,.116,cal)
  }
}

function portonDiagonal(g,detalle,x,b,grande) {
  const {box,panel,line}=g, h=grande?2.987:2.81
  if(!detalle){
    panel(x,h/2+.112,.039,b,h,0x885336,'madera')
    for(const s of lados)box(x+s*(b/2+.098),h/2+.09,-.055,.217,h+.264,.437,0x746f5f)
    const plano=g.plano(x-b*.551,.654,x+b*.551,.654)
    const largo=b*.551
    for(const s of lados){
      const u=largo*(1+s)
      plano.quad([u,h+.178,.09],[largo,h+.613,.09],[largo,h+.613,-1.253],[u,h+.178,-1.253],0x957363)
      plano.quad([u,h+.127,-.512],[largo,h+.573,-.512],[largo,h+.119,-.512],[u,h+.119,-.512],0x87583e)
      plano.line(u,h+.171,largo,h+.627,.118,.091,0xe1d8c6)
    }
  }else{
    for(const s of lados){
      const ancho=b/2
      for(let j=0;j<h+ancho;j+=.169){
        const v=Math.max(0,j-h),u=Math.min(j,ancho)
        line(x+s*v,h+.116-j+v,x+s*u,h+.116-j+u,.057,.148,Math.floor(j/.166)%2?0x8b5739:0x805638)
      }
      for(const y of [.417,h-.421])box(x+s*(ancho-.165),y,.115,.337,.093,.062,hierro)
      for(let v=.06;v<ancho;v+=.114)box(x+s*v,h+.645-v*.435/(ancho*1.102),.179,.059,.067,1.217,0xb3917a)
    }
    box(x,h/2+.134,.068,.051,h,.044,0x533e32)
    garabato(g,x-.513,x+.496,1.372,0xbaa554,.118)
  }
}

function casaRojaVillarroel(g,detalle) {
  const {W,H,box,panel,quad}=g
  const tono=0x9f443b
  if(!detalle){
    zocalo(g,.534,0x8b7e6a)
    for(const zona of [[0,W*.061],[W*.061,W*.629],[W*.629,W]]){
      const [a,b]=zona,n=Math.ceil((b-a)/3.29)
      for(let i=0;i<n;i++)panel(a+(b-a)*(i+.5)/n,1.648,.024,(b-a)/n,2.101,0xe7cebf,'ladrillo')
    }
    box(W/2,1.368,-.142,W,2.728,.259,0xa0604e)
    coronacion(g,0,2.772,W,.184)
    cipres(g,W*.229,-2.617,8.328,1.944)
    cipres(g,W*.819,-2.221,7.271,1.671)
    // Cuerpo bajo tras el patio, con una galería de dos columnas en
    // el entrante y dos alas cubiertas por faldones de chapa.
    box(W*.461,H/2,-9.097,W*.743,H,4.756,tono)
    for(const f of [.201,.721]){
      const x=W*f,w=W*.224
      box(x,H/2,-5.263,w,H,3.021,tono)
      const a=x-w*.57,b=x+w*.57
      quad([a,H,-3.442],[b,H,-3.442],[x+.213,H+.992,-6.447],[x-.213,H+.992,-6.447],0xc2b7a2)
      for(const v of [a,b])quad([v,H,-3.441],[v,H,-9.029],[x,H+1.012,-6.641],[x,H+.996,-6.445],0xaea491)
      box(x,H-.052,-3.561,w+.597,.101,.232,0xe6d6c0)
    }
    box(W*.464,H-.317,-5.368,W*.301,.184,2.992,0xd6c7bb)
    for(const f of [.381,.547])box(W*f,H/2,-4.171,.193,H-.389,.191,cal)
  }else{
    for(const [a,b,y,c] of [[.111,.232,1.141,0x554a4e],[.187,.291,1.944,0x673d38],[.29,.506,1.504,0x32615a],[.65,.786,1.159,0x503534],[.843,.944,1.558,0x585551]])garabato(g,W*a,W*b,y,c,.039)
    for(let i=0;i<3;i++)g.ring(W*(.663+i*.019),1.544,.041,.341,.461,.016,0x4f413c,12)
    panel(W*.166,.985,.046,.379,.55,0xc4b8a7)
    g.frame(W*.166,.985,.093,.354,.534,0xa59c92,.029,.055)
  }
  for(const f of [.144,.257,.648,.784]){
    ventana(g,detalle,W*f,3.551,1.729,1.646,cal,'visillo',-3.673,4)
  }
  for(const f of [.416,.546])ventana(g,detalle,W*f,3.11,1.913,2.205,cal,'cortina',-6.682,3)
  portonDiagonal(g,detalle,W*.056,2.713,true)
  portonDiagonal(g,detalle,W*.566,1.39,false)
}

function coronacion(g,a,y,b,d) {
  g.box(a+b/2,y,-.024,b,.087,d+.242,0x97725c)
  const n=Math.ceil(b/.243)
  for(let j=0;j<n;j++)g.box(a+b*(j+.5)/n,y+.046,.014,.138,.089,d+.269,0xa98876)
}

// Segunda casa de Villarroel. El portón marrón da al garaje, al otro lado de
// la tapia una puerta estrecha y las ventanas corridas miran al paseo.
function portonBlancoVillarroel(g,detalle) {
  const {W,H,box,panel}=g
  const puerta=W*.894, porton=W*.102
  if(!detalle){
    zocalo(g,.597,granito)
    box(W/2,1.478,-.151,W,2.956,.264,0xae9c84)
    box(W/2,2.931,-.006,W+.042,.141,.496,marco)
    box(W*.569,H/2,-6.422,W*.832,H,6.451,0xe2dfd1)
    box(W*.582,H-.068,-5.846,W*.868,.156,6.88,0x989181)
    box(W*.538,4.211,-3.112,W*.528,.472,1.691,0xf4ebdb)
    box(W*.537,5.46,-2.952,W*.493,2.639,1.362,0xe1d3be)
    box(W*.552,6.91,-2.723,W*.557,.221,1.798,0x886847)
    cipres(g,W*.226,-2.508,10.27,1.609)
    for(const u of [puerta-.766,puerta+.766]){
      box(u,1.647,.055,.331,3.211,.437,cal)
      panel(u,1.612,.283,.309,3.186,0xe7dcca,'piedra')
    }
    box(puerta,3.166,.107,1.903,.244,.652,0xe0d7bf)
  }else{
    for(const [u,v,h] of [[.247,.474,1.293],[.297,.617,1.911],[.591,.798,1.342]])garabato(g,W*u,W*v,h,0x69858a,.062)
    g.grille(porton,1.486,.21,2.988,2.718,.163,0x532c23)
    panel(W*.792,1.769,.092,.277,.329,0x977b5b)
    g.ring(W*.894,3.141,.463,0,0,.079,hierro,9)
    for(const k of lados)box(W*.541+k*W*.154,4.297,-2.328,.093,.821,.086,0x968462)
  }
  vano(g,detalle,puerta,1.173,2.821,0xb6aa93,'madera',0x744837)
  vano(g,detalle,porton,2.989,2.741,0x815040,'metal',0xa36c58)
  ventana(g,detalle,W*.532,5.681,W*.446,1.344,0x786049,'visillo',-2.192,7)
  ventana(g,detalle,W*.718,3.571,W*.148,.741,cal,'cristal',-3.101,2)
}

function rejaPaseo(g,detalle,n,puerta,porton,bajo=false) {
  const {W,box,panel}=g
  const b=W/n, piedra=bajo?0xb49a79:0xa39982
  const forja=0x383831,z=bajo?1.727:1.239,h=bajo?3.556:3.145
  for(let i=0;i<=n;i++){
    const x=.154+(W-.308)*i/n
    if(!detalle){
      const alto=h+.189
      box(x,alto*.5,-.145,.332,alto,.426,piedra)
      panel(x,alto*.5,.074,.327,alto,0xe1d2b3,'piedra')
      box(x,alto+.043,-.124,.431,.176,.523,0xc2af8d)
    }
    if(i===n)continue
    const u=(i+.5)*b
    const garaje=i===porton, peaton=i===puerta
    if(!detalle){
      if(garaje){
        panel(u,1.58,-.022,b-.251,2.961,forja)
        box(u,1.532,-.094,b-.232,2.944,.117,forja)
        box(u,3.058,-.072,b,.102,.128,0x202a25)
      }else if(!peaton){
        box(u,z/2,-.187,b-.195,z,.277,piedra)
        panel(u,z/2,.011,b-.311,z,0xc3b099,'piedra')
        box(u,z,-.111,b-.125,.127,.374,piedra)
      }else{
        const a=u-b*.47
        box(a+.481,1.459,-.096,.917,2.68,.111,forja)
        box(a+1.035,h*.5,-.121,.196,h,.298,piedra)
        panel(a+1.035,1.461,.039,.129,.236,0xe6d7bc)
        box(a+1.061+(b-1.29)*.5,z/2,-.124,b-1.156,z,.251,piedra)
      }
      box(u,h,-.127,b-.183,.094,.157,forja)
    }else{
      const alto=garaje?2.804:h-z-.042
      const y=garaje?1.602:z+.041+alto/2
      const f=Math.floor((b-.354)/.137)
      for(let j=0;j<f;j++)box(u+((j+.397)/f-.5)*(b-.34),y,.015,.044,alto,.05,forja)
      for(const k of lados)box(u,y+alto*.417*k,.034,b-.296,.048,.059,0x464535)
      if(garaje)box(u,1.638,.071,.052,2.968,.073,0x1c241e)
    }
  }
}

function cercaPiedraVillarroel(g,detalle) {
  const {W,H,box}=g
  const d=-6.827
  rejaPaseo(g,detalle,7,1,6)
  if(!detalle){
    box(W*.491,H/2,d-3.325,W*.874,H,6.609,cal)
    box(W*.502,H,d-3.326,W*.931,.206,7.54,0xb9a78e)
    box(W*.417,4.769,d+.316,W*.724,1.618,.902,0xe0d3b7)
    box(W*.623,5.657,d+.497,W*.239,3.065,1.201,0xe8e6d8)
    box(W*.461,3.011,d+.731,W*.803,.196,1.893,marco)
    for(const f of [.111,.353,.779])box(W*f,1.671,d+1.415,.288,3.019,.344,granito)
    for(let j=0;j<6;j++){
      const x=W*(j+.506)/7
      box(x,1.064,-1.024,W*.143,1.746,1.162,j%2?0x5e6848:0x596844)
    }
    for(const [f,h] of [[.108,6.338],[.174,4.52],[.478,3.518],[.829,3.301]])cipres(g,W*f,-2.114,h,1.554)
  }
  for(const f of [.137,.288,.413,.612,.816]) {
    const central=f===.612
    ventana(g,detalle,W*f,central?6.073:5.803,W*(central?.141:.113),1.549,0x696257,'cortina',d+(central?1.179:.841),4)
    ventana(g,detalle,W*f,1.954,W*.119,1.744,nogal,'verde',d+.067,3)
  }
  if(detalle){
    g.panel(W*.815,1.328,.042,.307,.397,0xb2ab92)
    g.frame(W*.815,1.328,.088,.307,.397,0x7c7159,.041,.076)
  }
}

function hastial(g,detalle,x,b,d,y,h,fondo) {
  const {box,quad,line}=g
  if(!detalle){
    box(x,y*.5,d-fondo*.5,b,y,fondo,0xe4dcd0)
    quad([x-b/2,y,d],[x+b/2,y,d],[x,y+h,d],[x,y+h,d],0xe9dfcd)
    for(const k of lados){
      const a=x+k*(b*.5+.497)
      quad([a,y-.14,d+.617],[x,y+h+.099,d+.617],[x,y+h+.099,d-fondo],[a,y-.14,d-fondo],teja)
      line(a,y-.186,x,y+h+.061,d+.633,.198,0xe2d4b8)
      line(a,y-.085,x,y+h+.164,d+.646,.109,0x754339)
    }
  }else{
    for(const k of lados)for(let j=.172;j<fondo;j+=.329)
      line(x+k*(b*.5+.495),y-.087,x,y+h+.179,d+.625-j,.066,0xb4684d)
  }
}

function jardinHastialesVillarroel(g,detalle){
  const {W,box}=g
  rejaPaseo(g,detalle,8,4,1,true)
  const x=W*.668,d=-6.778
  hastial(g,detalle,x,W*.505,d,6.857,2.113,7.086)
  hastial(g,detalle,W*.747,W*.289,d+1.619,6.711,1.578,4.401)
  hastial(g,detalle,W*.281,W*.437,d+1.273,3.956,1.159,6.716)
  if(!detalle){
    box(x,7.824,d-1.241,.436,2.634,.515,0xc6a27e)
    box(x,9.213,d-1.241,.494,.143,.571,0xa29987)
    box(W*.81,7.801,d-2.429,.037,5.776,.046,0x85817b)
    box(W*.81,10.176,d-2.429,2.736,.031,.036,0x85817b)
    for(let j=0;j<7;j++)box(.81*W+(j-3)*.382,10.199,d-2.434,.032,.029,.571+.117*j,0x85817b)
    for(const [f,h] of [[.251,3.718],[.453,5.973],[.523,5.51],[.872,3.88],[.949,6.738]])cipres(g,f*W,-2.938,h,1.487)
  }
  for(const f of [.491,.541,.672,.759,.839]){
    const r=f>.6?1.678:.068
    ventana(g,detalle,W*f,5.633,W*(f>.6?.056:.039),1.638,marco,'visillo',d+r,3)
    ventana(g,detalle,W*f,2.356,W*.042,1.674,marco,'verde',d+r,2)
  }
  for(const f of [.201,.293,.396])ventana(g,detalle,f*W,2.453,W*.087,1.796,nogal,'visillo',d+1.341,3)
}

export const paseoVillarroel={
  murosPintadosVillarroel,casaRojaVillarroel,portonBlancoVillarroel,cercaPiedraVillarroel,jardinHastialesVillarroel
}
