import { ventana } from './carpinteria'
import { cajaLuz, letrasVerticales } from './potosiCasas'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cubiertaOchava } from './cubiertaOchava'

const azul=0x2d5481,rojo=0xae3231,negro=0x362d26,oro=0xdd9835,crema=0xe7ddc6,
  nuez=0x76422f,verde=0x41725b, plomo=0x8b8277

// El tablero detrás de la cortina queda en sombra. El expositor se
// apoya en el umbral, con las muestras de tarjetas dispuestas en filas.
export function expositor(g,x,y,d,b,h,n=3){
  g.box(x,y,d,b,h,.087,0x5a4c42)
  const m=Math.round(n*h/b)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=x+b*((i+.5)/n-.5),v=y+h*((j+.5)/m-.5)
    const c=[0xc99876,0xabc0ba,0xf2e3bc,0xbca3a2][(i+2*j)%4]
    g.panel(u,v,d+.052,b/n-.024,h/m-.016,c)
    g.panel(u,v+h/m*.219,d+.059,b/n*.803,h/m*.29,i%2?rojo:azul)
    g.panel(u,v-h/m*.112,d+.059,b/n*.678,h/m*.09,negro)
  }
}

function sandovalPagador(g,detalle){
  const {W,label,box,panel}=g
  const a=W/2,b=W*.438
  cubiertaOchava(g,detalle,true,true,0xa35434,0x88462e)
  vano(g,detalle,a,b,2.591,0xc89c7a,'libros',0x766c63,.051)
  if(!detalle){
    g.band(4.062,.192,.603,0x923a2a)
    box(a,2.091,.187,b,1.216,.119,0x8d2922)
    return
  }
  for(let i=0;i<12;i++)panel(a,1.525+i*.098,.252,b,.025,0xaa4c3b)
  for(const [j,t] of ['IMPRENTA','SANDOVAL'].entries()){
    const y=3.515-j*.459
    label(t,a+.025,y-.029,.049,W*.817,.381,rojo)
    label(t,a,y,.068,W*.817,.381,azul)
  }
  for(const [k,list] of [['TARJETAS','TRABAJOS','EN OFFSET','FACTURAS','RECIBOS'],['VOLANTES','AFICHES','SOBRES','CALENDARIOS','BANNERS']].entries()){
    const x=W*(k?.869:.131)
    for(const [i,t] of list.entries())label(t,x,2.569-.298*i,.073,W*.214,.201,0xaa6328)
  }
  expositor(g,a,.627,.189,b-.095,.886,4)
}

function prestigioPagador(g,detalle){
  const {W,H,band,panel,label,box}=g
  const a=W*.271,b=W*.684
  vano(g,detalle,a,W*.318,2.492,crema,'libros',0x78685e,.063)
  vano(g,detalle,b,W*.226,2.538,crema,'libros',0x94826d,.063)
  vano(g,detalle,W*.904,.624,1.968,plomo,'porton',0xab5c58,.079)
  if(!detalle){
    zocalo(g,.402,0x907966,'cemento')
    for(const [y,h,d] of [[H-.132,.132,.165],[H-.48,.276,.119],[H-1.249,.119,.108]])band(y,h,d,crema)
    panel(a,3.229,.087,W*.504,1.143,cal)
    panel(b,3.229,.087,W*.303,1.143,0x263245)
    return
  }
  for(const [x,y,w] of [[a,2.168,W*.317],[b,2.49,W*.226]]){
    const h=2.716-y
    box(x,y+h/2,.181,w,h,.067,0x8b6959)
    for(let i=0;i<h/.091;i++)panel(x,y+.091*i,.227,w,.016,0x5b403c)
  }
  label('PRESTIGIO',a,3.499,.103,W*.418,.265,0x67a89b)
  label('IMPRENTA',a,2.989,.105,W*.465,.353,0x67a89b)
  for(const s of lados){
    g.line(b+s*.322,3.272,b,3.663,.116,.081,s===1?0xbf703c:cal)
    const x=b+s*.819
    panel(x,1.616,.115,.271,1.986,azul)
    for(let i=0;i<7;i++)panel(x,1.961+i*.093,.127,.219,.022,cal)
  }
  label('GRÁFICA',b,3.142,.118,1.191,.227,crema)
  label('OFFSET',b,2.871,.118,.884,.127,cal)
  expositor(g,a-.142,.561,.131,W*.223,.708)
  cajaLuz(g,W*.812,1.524,.152)
}

function lagunasPagador(g,detalle){
  const {W,H,label,box,panel}=g
  const x=W*.343
  if(!detalle){
    zocalo(g,.693,plomo,'piedra')
    g.band(3.739,.483,.291,0xbd9167)
    g.band(H-.128,.217,.368,0x895035)
    for(const y of [3.834,7.398,H-.41])g.band(y,.103,.226,0xc28651)
    for(const f of [.03,.627,.962])box(W*f,H/2,.122,.164,H-.153,.239,0xd7aa77)
    panel(x,3.306,.279,W*.592,1.284,cal)
    panel(.807*W,3.282,.264,W*.315,1.251,0xebac46)
  }
  for(const y of [4.981,8.377]){
    ventana(g,detalle,W*.328,y,W*.507,1.521,nuez,'visillo',.065,4)
    ventana(g,detalle,W*.797,y,W*.254,1.521,nuez,'visillo',.065,3)
  }
  vano(g,detalle,x,W*.456,2.491,0xb78c63,'cortinaMetal',0xd2a376,.054)
  vano(g,detalle,.798*W,.988,2.459,nuez,'madera',0xe5b28c,.044)
  if(!detalle)return
  for(const f of [.089,.601]){
    panel(f*W,1.468,.215,.19,2.374,cal)
    letrasVerticales(g,'IMPRENTA',f*W,1.47,.227,2.248,.173,azul)
  }
  for(const [i,t] of ['TRÍPTICOS','TARJETAS','REVISTAS','VOLANTES','BANNERS','ADHESIVOS'].entries()){
    panel(W*.088,3.805-i*.172,.293,.067,.069,rojo)
    label(t,W*.182,3.809-i*.171,.302,W*.157,.118,negro)
  }
  label('GRÁFICA',W*.448,3.561,.306,W*.314,.247,azul)
  label('LAGUNAS',W*.438+.018,3.115,.303,W*.352,.349,verde)
  label('LAGUNAS',W*.438,3.144,.318,W*.352,.35,0xc37614)
  for(const [i,c] of [azul,oro,rojo].entries())g.ring(.307*W+.052*i,3.729-i*.082,.323,0,0,.073,c,9)
  panel(.501*W,2.743,.308,.244*W,.143,azul)
  label('DISEÑO E IMPRESIÓN',.501*W,2.747,.314,.222*W,.078,cal)
  for(const s of lados)g.line(.737*W+s*.179,2.769,.737*W,3.132,.275,.061,rojo)
  g.line(.737*W-.191,2.772,.737*W+.191,2.772,.275,.058,rojo)
  panel(W*.959,2.568,.235,.193,.381,cal,'afiches')
}

export const imprentasAyacucho={sandovalPagador,prestigioPagador,lagunasPagador}
