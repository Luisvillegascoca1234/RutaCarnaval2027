import { cal, hierro, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { cajaLuz, tejado } from './potosiCasas'

const sillar=0xab9983, cemento=0xc6b7a2, marron=0x8a5840, oxido=0x894334

function tapiaAromaPagador(g,detalle) {
  const {W,H,p,box,panel}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.013,W,H,p.color,'estuco',4.485,3.529)
    zocalo(g,.456,0xa59883,'piedra',.026)
    g.band(H-.058,.124,.217,0xc7b9a5)
    if(!p.ochava&&!p.retorno){
      box(W*.462,2.67,-6.589,.843*W,5.316,3.448,0xe6d8c5)
      box(W*.319,2.996,-8.678,.381*W,5.993,3.759,0xeae4d7)
    }
  }
  if(p.ochava||p.retorno){
    if(detalle) {
      garabato(g,.261,W-.367,.874,0x7d8981,.048)
      garabato(g,.39,W*.61,1.726,0x978588,.047)
    }
    return
  }
  for(const [f,b,h] of [[.265,1.067,2.427],[.74,3.192,2.571]]){
    const x=f*W
    vano(g,detalle,x,b,h,marron,'cochera',0xac5141,.073)
    if(!detalle){
      for(const s of lados)g.mosaico(x+s*(b*.5+.282),h*.5+.149,.074,.492,h+.13,sillar,'piedra',1.239,1.58)
      box(x,h+.301,.098,b+1.031,.219,.299,sillar)
    }else{
      for(const s of lados)for(let j=0;j<6;j++)panel(x+s*(b*.5+.282),.237+h*j/6,.099,.467,.026,cal)
    }
  }
  if(detalle){
    for(const [a,b] of [[.034,.201],[.328,.472],[.522,.621],[.861,.982]])garabato(g,W*a,W*b,1.113,0x75524a,.041)
    garabato(g,W*.33,W*.454,1.622,0x7e989b,.042)
    garabato(g,W*.542,W*.606,1.697,0x463e3b,.042)
    cajaLuz(g,W*.963,1.23,.083)
    g.line(W*.076,2.796,W*.063,.513,.051,.016,0x927f70)
    g.line(W*.606,2.906,W*.647,1.583,.055,.016,0x927f70)
  }
}

// Tienda de barrio bajo la misma chapa que el muro sin revoque.
// Hay una banderola redonda entre la publicidad de telefonía y el vano.
function tiendaAbuelo(g,detalle) {
  const {W,box,panel,label}=g
  tejado(g,detalle,{metal:1,alto:1.065,d:.681})
  if(!detalle){
    zocalo(g,.945,sillar)
    panel(.298*W,2.893,.031,W*.518,1.133,0x78473a)
    panel(.296*W,1.634,.032,W*.506,1.281,0x478abb)
    panel(.673*W,3.266,.034,.196*W,.598,0xf5e5d1)
    box(.755*W,2.627,.107,.389*W,.242,.297,0xe4d9b8)
    box(.931*W,2.424,.105,.139,2.465,.098,0x6c5c54)
  }
  vano(g,detalle,.747*W,1.488,2.35,oxido,'abarrotes',0xdcb58b,.083)
  if(detalle) {
    label('Ron',.292*W,3.177,.049,W*.116,.18,cal)
    label('ABUELO',.298*W,2.816,.052,W*.406,.409,cal)
    label('entel',W*.28,1.535,.051,W*.282,.384,cal)
    g.line(.332*W,1.889,.501*W,2.228,.055,.062,0xce7637)
    label('punto',W*.673,3.368,.056,W*.139,.157,0xb7392c)
    label('entel',W*.673,3.169,.053,W*.144,.199,0x33668f)
    g.ring(W*.552,2.786,.285,0,0,.199,0x283d82)
    label('tigo',W*.552,2.784,.298,.313,.151,cal)
    for(const s of lados)panel(W*.744+s*.945,1.372,.094,.374,1.83,cal,'afiches')
    cajaLuz(g,.952*W,1.907,.201)
    g.quad([W*.871,3.778,.182],[W*.959,3.746,.182],[W*.943,3.298,.512],[W*.903,3.263,.471],0x922b29)
  }
}

function puertaObraPagador(g,detalle) {
  const {W,H,box,panel}=g
  const ocre=0xb19067
  if(!detalle){
    box(W*.362,H*.5,-.227,W*.724,H,.453,ocre)
    g.mosaico(W*.362,H*.5,.01,W*.724,H,ocre,'estuco',2.425,2.128)
    box(W*.86,1.081,-.181,W*.28,2.162,.341,0xb56c51)
    g.mosaico(W*.86,1.081,.033,W*.28,2.162,0xcdac99,'ladrillo',2.07,1.305)
    box(W/2,2.115,-4.457,W,4.23,4.916,0xb26f56)
    for(const h of [3.942,5.202])box(W/2,h,-3.234,W,.197,3.463,0x9e8970)
    for(let j=0;j<6;j++)box(W*(j+.5)/6,4.515,-1.856,.082,1.772,.081,marron)
  }else{
    for(let j=0;j<10;j++){
      const x=W*(.031+.074*j),h=H-.192+g.r()*.328
      box(x,h,-.221,.316,.483,.517,ocre)
    }
    for(const j of [0,1])cajaLuz(g,W*(.53+j*.092),1.43,.079)
    panel(W*.317,2.672,.136,.647,.162,0x67543c)
    for(const f of [.157,.357,.914])g.round(f*W,4.835,6.103,-1.803,.019,hierro)
  }
  vano(g,detalle,.318*W,1.236,2.471,0x503b2b,'porton',0x524538)
}

function medianeraAbuelo(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle) {
    box(W/2,H/2,-5.258,W,H,3.974,0xd89464)
    box(W/2,3.391,-2.942,W,.198,1.347,cemento)
    box(W/2,H-.081,-3.001,W,.147,1.685,cemento)
    for(const s of lados)box(W*(.5+s*.476),H/2,-2.118,.183,H,4.326,0x968d7e)
    box(W/2,3.76,-2.864,W,.803,.137,0xd39e79)
    box(W/2,1.431,-.116,W,2.866,.158,0x864334)
    panel(W/2,1.432,-.032,W-.171,2.694,0xa14b37,'metal')
  }else{
    for(let i=0;i<37;i++)panel(W*(i+.5)/37,1.49,.018,.029,2.647,0x4b342b)
  }
  ventana(g,detalle,W*.634,5.197,W*.561,1.628,hierro,'cristal',-3.215,4)
}

function patioFlores(g,detalle) {
  const {W,box,panel}=g
  if(!detalle){
    box(W/2,.141,-4.693,W,.063,9.422,0x887963)
    box(W/2,3.552,-.094,W,.437,.517,cemento)
    for(const s of lados){
      const x=W*(.5+.478*s)
      box(x,1.777,-.164,.328,3.56,.542,cemento)
      box(x,1.787,-4.751,.146,3.463,8.644,0xbaab96)
    }
    box(W/2,1.591,-9.291,W,3.182,.192,0xd9bca1)
    box(W/2,3.126,-9.259,W,.184,1.91,0x976249,-.186)
    panel(.642*W,1.68,-9.159,W*.49,2.467,0x4c3b2f)
  }else{
    cajaLuz(g,W-.163,1.654,.146)
    for(const s of lados)g.line(.47*W,3.358,.47*W+s*1.506,.258,-8.462,.073,marron)
    for(let i=0;i<29;i++)box(W*(i+.5)/29,3.296,-9.245,.114,.078,1.879,i%2?0xbd8358:0xab7151,-.176)
    g.round(.248*W,3.593,4.422,-8.748,.491,hierro)
  }
}

// Figura pintada a mano al costado de Flores. El ojo, el hocico y las
// placas de color ocupan el mismo plano que el resto del muro.
function muralFlores(g,detalle){
  const {W,H,box,panel,quad,ring,line}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.026,W,H,0x533950,'estuco',3.852,3.884)
    for(let j=0;j<21;j++)box(W*(j+.5)/21,H+.033,.016,W/22,.086,.523,0x9e7560)
    for(let j=0;j<18;j++){
      const x=(j+.5)*W/18
      const h=1.272+.83*g.r()
      panel(x,H-.333,.03,W/18,.697,0xa44263)
      panel(x,h*.52,.031,W/18,h,0x386075)
    }
  }
  const pt=(x,y,d)=>[W*x,H*y,d]
  const segmento=(k,r)=>pt(.536+r*.209*Math.cos(k),.546+r*.331*Math.sin(k),.061)
  if(!detalle) {
    for(let i=0;i<15;i++){
      const a=i*.192-1.42
      quad(segmento(a,.421),segmento(a,1),segmento(a+.191,1),segmento(a+.191,.421),i%2?0xcc9066:0xc2815c)
    }
    quad(pt(.407,.842,.066),pt(.571,.829,.066),pt(.361,.424,.066),pt(.299,.417,.066),0xd09c7d)
    ring(W*.493,H*.746,.072,0,0,.375,0x93607a,16)
  }else{
    for(let j=0;j<21;j++){
      const x=g.r()*W
      line(x,H*.943,x+.017,H*(.512+g.r()*.279),.047,.082+g.r()*.155,j%2?0x682649:0x873556)
    }
    for(let i=0;i<16;i++){
      const a=i*.192-1.42
      line(...segmento(a,.416).slice(0,2),...segmento(a,1).slice(0,2),.067,.028,0x79362d)
    }
    ring(W*.493,H*.746,.084,0,0,.26,0xe4b7ab)
    ring(W*.512,H*.75,.089,0,0,.195,0x805869)
    ring(W*.478,H*.761,.096,0,0,.052,cal)
    line(W*.31,H*.434,W*.456,H*.711,.093,.052,0xb08381)
    line(W*.385,H*.492,W*.468,H*.642,.095,.048,0xceaa8a)
    line(W*.719,H*.459,W*.637,H*.245,.093,.05,0xad755c)
    for(const h of [.536,.307]){
      line(W*.625,H*h,W*.48,H*(h+.07),.083,.129,0xe3bb91)
      line(W*.48,H*(h+.07),W*.43,H*(h-.072),.085,.091,0xca9167)
      for(const a of [-1,0,1])line(W*.43,H*(h-.072),W*(.405+a*.019),H*(h-.134),.086,.021,0xd8a37b)
    }
    for(let j=0;j<8;j++)g.arch((j+.5)*W/8,.178,.089,W*.071,.322,.044,0x382332,0x686478,9,.012)
    garabato(g,W*.071,W*.317,2.792,0x342438,.088)
    panel(.186*W,2.459,.099,.326,.157,0x4d4552)
    g.label('05',W*.186,2.461,.103,.264,.116,cal)
  }
}

export const patioPagador={tapiaAromaPagador,tiendaAbuelo,puertaObraPagador,medianeraAbuelo,patioFlores,muralFlores}
