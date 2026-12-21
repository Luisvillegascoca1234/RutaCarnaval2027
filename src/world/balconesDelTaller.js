import { balcon, ventana } from './carpinteria'
import { cal, garabato, lados, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const roble=0x744337, forja=0x4b3932, arena=0xbda789

// Las puertas altas entre el CIEM y la tienda comparten la banderola
// semicircular. Bajo las balconeras, el arco central es más ancho.
function puertaDeArco(g,detalle,x,b,h,color,marco){
  const {arch,box,line,ring}=g
  const y=h+.156,a=b*.5,r=b*.317
  if(!detalle){
    box(x,h/2+.154,.061,b,h,.077,color)
    box(x,.15,.144,b+.164,.126,.279,0x8d8372)
    for(const j of lados)box(x+j*(a+.09),.126+h/2,.085,.172,h+.066,.171,marco)
    arch(x,y,.174,a,r,.173,marco,0x332e27,16)
    box(x,y,.111,b,.102,.11,color)
  }else{
    for(const s of lados){
      const u=x+s*a*.5
      for(let k=0;k<4;k++){
        const alto=[.652,.469,1.061,.336][k]
        const v=[.608,1.28,2.163,2.921][k]
        g.frame(u,v,.13,a-.192,alto,color,.046,.049)
        g.line(u-a*.5+.103,v+alto*.5,u+a*.5-.093,v+alto*.5,.133,.031,0x493b30)
      }
      box(x+s*.089,1.188,.127,.043,.137,.066,0xa68058)
    }
    box(x,h/2+.134,.128,.046,h,.068,color)
    arch(x,y,.137,a-.088,r-.072,.028,0x946e42,null,14,0)
    for(const s of lados){
      ring(x+s*a*.451,y+r*.382,.115,a*.146,r*.177,.029,0xa07b50)
      line(x+s*a*.66,y+.015,x+s*a*.278,y+r*.712,.138,.028,0x986a45)
    }
    line(x,y+.039,x,y+r,.124,.031,0xa77f51)
    ring(x,y+r*.613,.134,.062,.06,.024,0xbb9461)
  }
}

function portadasGrises(g,detalle){
  const {W,H,box,band}=g
  const piedra=0x948d7a,gris=0x827f70
  if(!detalle){
    g.mosaico(W/2,H*.5,.009,W,H,0xdedbd0,'estuco',3.253,2.721)
    zocalo(g,.588,piedra)
    band(.736,.102,.113,0xaba38c)
    band(H-.061,.122,.274,gris)
    band(H-.816,.122,.247,piedra)
    band(H-1.023,.321,.127,0xb2a997)
    for(const x of [.158,W*.499,W-.158])box(x,2.538,.049,.31,4.011,.098,piedra)
  }else{
    for(let j=1;j<=7;j++)band(.667+.439*j,.019,.023,0xb8ab95)
    garabato(g,.718*W,.944*W,1.014,0xaf685e,.033)
    garabato(g,.048*W,.231*W,1.539,0x90765a,.035)
    cajaLuz(g,.499*W,1.458,.148)
    g.line(.067,4.351,W-.067,4.296,.149,.029,forja)
  }
  puertaDeArco(g,detalle,W*.286,1.439,2.989,roble,piedra)
  puertaDeArco(g,detalle,W*.719,1.361,2.976,0x543932,gris)
}

// Rótulos pintados a mano que quedan entre los tres vanos con arco.
// El cuarto acceso, mucho más bajo, es la puerta del almacén.
function pinturas(g,x,u){
  const {label,panel,line,ring}=g
  const azul=0x365b78,arena=0xe2caa8,rojo=0xab4936,blanco=0xeedbc2
  panel(x,3.294,.03,2.657,1.041,0xd5c2a6,'estuco')
  label('Detergentes',x-.35,3.667,.043,1.912,.242,azul)
  label('Super',x-.419,3.393,.043,.966,.218,forja)
  label('leen',x-.386,3.106,.052,1.463,.411,0x3a3736)
  label('leen',x-.413,3.138,.06,1.406,.366,0xe4ac57)
  ring(x+.876,3.369,.044,.001,.001,.409,azul,9)
  for(let j=0;j<9;j++){
    const t=j*Math.PI*2/9
    line(x+.281*Math.cos(t)+.876,3.369+.281*Math.sin(t),x+.515*Math.cos(t)+.876,3.369+.515*Math.sin(t),.047,.154,azul)
  }
  label('MÁS',x+.876,3.476,.065,.544,.164,cal)
  label('LIMPIO',x+.876,3.283,.066,.731,.164,cal)
  panel(u,2.513,.033,1.919,2.467,arena,'estuco')
  label('SERVICIO TÉCNICO',u,3.457,.047,1.872,.199,rojo)
  for(const [y,c] of [[2.673,0xe3ba73],[1.786,0x45808a]]){
    panel(u,y,.044,1.89,.837,c)
    for(let j=-4;j<=4;j++)line(u+j*.166-.18,y+.378,u+j*.166+.203,y-.378,.051,.033,0xd5be9c)
  }
  ring(u,2.808,.058,0,0,.229,blanco)
  for(const s of lados){
    ring(u+.155*s,2.957,.062,0,0,.083,forja)
    ring(u+.093*s,2.813,.064,.007,.028,.048,forja)
  }
  label('Panda',u,2.495,.069,1.323,.291,rojo)
  ring(u,1.799,.058,.215,.003,.319,0xd66738,16)
  label('TAMPICO',u,1.801,.069,1.112,.21,blanco)
}

function balconesDelTaller(g,detalle){
  const {W,H,box,band,panel,arch}=g
  const caliza=0xcfb99e
  const x=W*.388
  if(!detalle){
    g.mosaico(W/2,H*.5,.007,W,H,0xd3bea6,'estuco',3.38,2.731)
    g.mosaico(W*.201,H*.5,.012,W*.402,H,0xe6d4c0,'estuco',3.986,2.837)
    zocalo(g,.571,0x988877,'piedra',.024)
    band(.706,.084,.125,arena)
    for(const [a,b,c] of [[.07,.141,.199],[.837,.073,.238],[.957,.176,.321],[1.154,.102,.188]])band(H-a,b,c,caliza)
    for(const f of [.024,.979])box(W*f,6.748,.063,.34,3.746,.125,caliza)
    panel(x,1.558,.049,2.111,2.896,0xbaa180,'baldosa')
    panel(x,1.338,.061,1.493,2.361,0x48403d)
    panel(x,1.381,.076,1.329,2.228,0xa7a095,'abarrotes')
    box(x,.143,.174,1.641,.131,.342,0x867469)
  }else{
    for(let j=1;j<20;j++){
      const y=j*.443
      if(y>4.118&&y<4.844)continue
      g.line(.033*W,y,.968*W,y-.027,.028,.012,0xb79f86)
    }
    for(const j of lados){
      const a=x+j*.697
      box(a,1.369,.176,.091,2.417,.203,roble)
      panel(a,1.307,.291,.168,2.214,0xc7a57d,'madera')
    }
    box(x+.784,1.019,.388,.248,1.732,.492,0xb39057)
    const cartel=g.plano(x+.658,.638,x+.658,.162)
    cartel.panel(cartel.W/2,1.041,.006,cartel.W,1.649,0xd7bc70)
    for(let j=0;j<8;j++)cartel.label('SERVICIO'[j],cartel.W/2,1.724-j*.185,.017,.186,.148,forja)
    cajaLuz(g,x-1.112,1.529,.093)
    pinturas(g,x,W*.708)
    g.lamp(.154,3.263,.934)
    box(.154,3.418,.111,.127,.588,.226,forja)
    garabato(g,W*.181,W*.295,1.712,0x526e6a,.048)
    garabato(g,W*.193,W*.295,1.16,0xa4675e,.049)
    g.line(.016,4.064,W*.398,3.729,.198,.022,forja)
    g.line(W*.398,3.729,W-.017,4.114,.197,.022,forja)
    g.line(W*.303,H-.38,W*.296,4.289,.211,.031,forja)
  }
  for(const [f,b,tono] of [[.104,1.491,0x573737],[.552,1.664,0x275983],[.87,1.521,0x93422e]]){
    const a=f*W
    puertaDeArco(g,detalle,a,b,3.069,tono,0xb39f88)
    const nogal=f<.2?0x52362f:0x7b3b28
    ventana(g,detalle,a,6.153,1.145,2.392,nogal,'cristal',.082,3)
    balcon(g,detalle,a,4.772,1.707,arena,true,.536)
    if(!detalle){
      panel(a,5.323,.103,1.169,.834,nogal)
      arch(a,7.367,.192,.607,.365,.164,caliza,nogal,15)
      for(const j of lados)box(a+j*.689,6.141,.073,.136,2.479,.138,caliza)
    }else{
      for(const y of [5.745,6.211,6.923])panel(a,y,.159,1.164,.051,nogal)
      g.line(a,7.346,a,7.721,.123,.049,forja)
      g.line(a-.515,7.465,a+.515,7.465,.132,.061,forja)
      box(a,5.659,.49,1.771,.062,.121,forja)
      for(const s of lados)g.ring(a+s*.604,5.226,.513,.132,.211,.025,0x805538)
    }
  }
}

export const balconesSeisLeon={portadasGrises,balconesDelTaller}
