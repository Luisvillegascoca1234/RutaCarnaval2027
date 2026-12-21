import { ventana } from './carpinteria'
import { cajaLuz, colgante } from './potosiCasas'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { calamina } from './rodriguezPiezas'

const hueso=0xe9e1cd, sombra=0xa79780, ocre=0xba8254, azul=0x215496

// Postigos de madera enrasados con los de la ventana contigua.
function postigos(g,detalle,x,y,b,h,filas) {
  const {box,panel,frame}=g
  if(!detalle) {
    panel(x,y,.061,b+.12,h+.115,0x694833)
    box(x,y,.073,b,h,.038,0xccbd9f)
    return
  }
  frame(x,y,.174,b,h,cal,.068,.188)
  for(const s of lados){
    const eje=x+s*b/4
    for(let i=0;i<filas;i++){
      const alto=h/filas
      const centro=y-h*.5+(i+.5)*alto
      frame(eje,centro,.146,b*.5-.161,alto-.183,hueso,.072,.077)
      panel(eje,centro,.103,b*.5-.181,alto-.185,0xf0e6cf,'estuco')
      panel(eje,centro-alto/2+.108,.112,b*.5-.167,.035,sombra)
    }
  }
}

function jerusalenPagador(g,detalle){
  const {W,H,box,panel,band,label,r}=g
  calamina(g,detalle,0xb5b6ae,0x8c918c,4.247,.969,.522)
  if(!detalle){
    g.mosaico(W*.091,H/2,.017,W*.182,H,0xe9d7b4,'estuco',2.879,3.348)
    zocalo(g,.844,0xb57a52,'cemento',.024)
    band(1.003,.071,.047,hueso)
    band(H-.177,.167,.198,ocre)
    box(.998*W,5.497,.083,.082,2.155,.108,0x865038)
  }else{
    for(let j=0;j<136;j++){
      const x=.083+W*.173*r(),y=.512+5.278*r()
      panel(x,y,.033,.231*r()+.024,.208*r()+.012,j%4?0xb6a286:0xc6ab8a)
    }
    for(const [a,b] of [[.241,.439],[.488,.96]]){
      const y=H-.281
      for(let j=0;j<8;j++)g.line(W*(a+(b-a)*j/8),y-.131*Math.sin(j*Math.PI/8),
        W*(a+(b-a)*(j+1)/8),y-.131*Math.sin((j+1)*Math.PI/8),.262,.019,0x5c483c)
    }
    cajaLuz(g,W*.571,1.287,.116)
    panel(W*.975,2.666,.089,.281,.167,0x44605e)
    label('1159',W*.975,2.666,.101,.242,.11,cal)
    g.line(.568*W,1.497,.553*W,3.112,.042,.024,sombra)
    g.line(.553*W,3.112,.553*W,H-.161,.043,.019,sombra)
  }
  for(const [f,b,n,c] of [[.139,1.382,3,0x794632],[.225,1.137,2,hueso],[.464,2.539,5,hueso],[.827,2.293,4,hueso]])
    ventana(g,detalle,f*W,5.167,b,1.594,c,'visillo',.057,n)

  vano(g,detalle,W*.109,1.317,2.601,hueso,'cristal',0x514538,.086)
  postigos(g,detalle,W*.262,1.421,1.529,2.527,3)
  vano(g,detalle,W*.444,1.688,2.601,hueso,'abarrotes',0xa49688,.081)
  postigos(g,detalle,W*.716,1.799,1.722,1.503,2)
  postigos(g,detalle,W*.895,1.479,1.564,2.637,3)
  if(!detalle)return
  for(const f of [.109,.444]){
    const a=f*W-(f===.109?.627:.811)
    const hoja=g.plano(a-.194,.543,a,.181)
    hoja.box(hoja.W/2,1.436,0,hoja.W,2.558,.056,hueso)
    hoja.panel(hoja.W/2,1.722,.037,hoja.W-.07,1.861,0x979485,'cristal')
  }
  const t=.262*W
  panel(t,2.567,.147,1.47,.228,0x5a5049,'cristal')
  box(t,3.229,.118,1.904,1.102,.141,azul)
  label('tigo',t,3.29,.209,1.032,.489,hueso)
  for(let i=0;i<10;i++){
    const a=(k)=>[t+(k-5)*.097,2.937+.0055*(k-5)**2]
    g.line(...a(i),...a(i+1),.209,.038,cal)
  }
  colgante(g,.453*W,3.625,1.364,.896,0xece1c2,(f,x,y,d)=>{
    f.label('JERUSALÉN',x,y+.122,d,1.259,.246,0x9d4134)
    f.label('COMERCIAL',x,y+.322,d,.731,.092,hierro)
    for(let i=0;i<3;i++)f.panel(x,y-.112-i*.082,d,.986-i*.181,.032,sombra)
  },.329)
}

function persianaPagador(g,detalle){
  const {W,H,panel,box}=g
  const x=W*.688,b=W*.487
  if(!detalle){
    g.mosaico(W/2,H/2,.024,W,H,0xe8b7a3,'ladrillo',2.751,2.455)
    zocalo(g,.279,0xab907e,'cemento',.034)
    g.band(H-.188,.123,.099,0xb27157)
    g.band(H-.039,.071,.139,0x8d503d)
    g.band(3.558,.224,.053,0xf3e1c6)
    panel(x,1.702,.065,b,3.103,0x494343,'ferreteria')
    box(x,2.667,.136,b,1.266,.128,cal)
    return
  }
  g.frame(x,1.715,.261,b,3.151,cal,.134,.259)
  for(let i=0;i<16;i++)panel(x,2.062+i*.079,.214,b,.014,0xb7b0a4)
  box(x,2.009,.217,b,.059,.053,0x89867e)
  box(x-.041,.158,.156,b+.093,.135,.428,0xe6caab)
  for(let i=0;i<3;i++){
    const y=.543+i*.445
    box(x+.287,y,.171,b-.781,.047,.27,cal)
    for(let k=0;k<4;k++)box(x-.16+k*.267,y+.148,.157,.241,.251,.144,k%2?hueso:0xcbd4d1)
  }
  for(const s of lados)box(x+.287+s*(b-.788)/2,.924,.171,.034,1.416,.248,cal)
  box(W-.055,3.413,.197,.032,1.977,.039,hierro)
}

export const casaJerusalen={jerusalenPagador,persianaPagador}
