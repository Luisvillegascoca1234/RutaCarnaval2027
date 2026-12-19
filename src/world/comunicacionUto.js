// Frente histórico de la Facultad de Ciencias de la Comunicación Social
// sobre Soria Galvarro. El eje de la portada separa dos alas de cuatro
// ventanas. La galería se apoya en pares de ménsulas y balaustres torneados.
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const cal=0xf4ead6,arena=0xd9bea2, ocre=0xbd7858, blanco=0xf5eee3, nogal=0x543833
const hierro=0x443d38, lados=[-1,1]
const {sin,cos,PI}=Math

function cartela(g,x,ancho,d) {
  const {box,quad,plano}=g
  const perfil=[[4.3,.081],[4.53,.218],[4.841,.251],[5.08,.419],[5.358,.781],[5.591,d],[5.746,d]]
  const p=(i,s)=>[x+s*ancho*.5,perfil[i][0],perfil[i][1]]
  for(let j=1;j<perfil.length;j++){
    for(const s of lados){
      const a=p(j-1,s),b=p(j,s)
      quad([a[0],a[1],.024],a,b,[b[0],b[1],.024],arena)
    }
    quad(p(j-1,-1),p(j-1,1),p(j,1),p(j,-1),cal)
  }
  for(const s of lados){
    const lateral=plano(x+s*(ancho*.5+.006),0,x+s*(ancho*.5+.006),d)
    lateral.ring(d*.61,5.484,.029,.106,.124,.08,cal)
    lateral.line(.191,4.882,.428,5.484,.021,.121,cal)
  }
  box(x,4.627,.193,ancho+.052,.117,.288,arena)
}
function columna({box,round},x){
  const piedra=0x9a8d7b
  box(x,.397,1.016,.534,.644,.546,0x7b6d5a)
  for(const [a,h,r,R,c] of [
    [.706,.837,.311,.298,piedra],[.838,.993,.266,.274,arena],
    [.98,4.838,.238,.191,piedra],[4.836,4.983,.212,.244,0x816d53],
    [4.983,5.12,.251,.289,piedra]
  ])round(x,a,h,1.016,r,c,R,12)
  box(x,5.311,1.016,.599,.466,.563,arena)
  for(const y of [5.136,5.545])box(x,y,1.016,.693,.097,.684,cal)
}
function remate(g,x,b){
  const {arch,ring,box,quad,round,label,flag}=g
  box(x,14.173,-.312,2*b,2.32,2.84,0xdc9877)
  const R=b-.623
  arch(x,14.534,1.357,R,1.483,.286,cal,0xd8a37b,30,.289)
  arch(x,14.534,1.482,R+.244,1.711,.133,arena,null,28,.147)
  for(let j=0;j<15;j++)box(x+(R+.096)*cos(j*PI/14),14.534+1.572*sin(j*PI/14),1.468,.122,.132,.252,blanco)
  ring(x,14.882,1.355,.671,.671,.121,arena,24)
  ring(x,14.882,1.37,.001,.001,.685,cal,24)
  label('UTO',x,14.867,1.4,1.169,.491,nogal)
  // Cubierta metálica retranqueada, con nervaduras finas y pináculos.
  for(let j=0;j<4;j++){
    const q=(i,a,y)=>[x+Math.SQRT2*a*cos((i+.5)*PI*.5),y,-1.799+Math.SQRT2*a*sin((i+.5)*PI*.5)]
    quad(q(j,b,15.193),q(j+1,b,15.193),q(j+1,b-.725,16.885),q(j,b-.725,16.885),0xb0b4b6)
    const [a,,d]=q(j,b-.725,16.885)
    round(a,16.789,17.839,d,.053,arena,.011)
    for(let i=0;i<10;i++){
      const p=(t,l,h)=>q(j,l,h).map((n,k)=>n+(q(j+1,l,h)[k]-n)*t)
      quad(p(i/10,b+.021,15.205),p(i/10+.011,b+.021,15.205),p(i/10+.011,b-.693,16.883),p(i/10,b-.693,16.883),0xd4d5d0)
    }
  }
  box(x,16.898,-1.799,2*b-1.39,.134,2*b-1.39,0xc4c2ba)
  box(x,12.768,1.451,.064,4.163,.064,0x8d7a61,-.398)
  flag(x,14.17,2.089,1.734,1.172,[0xc22c34,0xf9cc4b,0x358857])
}
function portada(g,detalle,b){
  const {W,box,arch,panel,round,label,railing,frame}=g
  const x=W*.5
  ventana(g,detalle,x,8.302,2.243,3.632,nogal,'visillo',.394,4)
  ventana(g,detalle,x,11.947,2.243,2.128,nogal,'oficina',.394,4)
  if(!detalle){
    box(x,7.656,.193,2*b,15.219,.377,0xda9370)
    box(x,1.887,.396,2.604,3.546,.029,0x493331)
    panel(x,1.702,.461,2.526,3.096,0xe2c6b2,'porton')
    arch(x,3.246,.623,1.309,1.284,.19,cal,nogal)
    arch(x,3.24,.628,1.19,1.172,.119,nogal,0x574341)
    box(x,5.815,.789,2*b+.265,.287,1.692,0xcfbba4)
    box(x,6.032,.85,2*b+.299,.137,1.766,cal)
    for(const s of lados) {
      const a=x+s*(b-.557)
      box(a,10.436,.781,.929,8.761,.761,0xebb99a)
      box(a,6.603,1.017,1.121,1.058,.803,0xd39470)
      box(a,7.101,.94,1.226,.136,1.109,0xc8886e)
      box(a,14.541,.607,1.339,.44,1.452,cal)
      for(const k of lados)columna(g,x+s*(b-.619)+k*.302)
    }
    arch(x,13.108,.646,1.204,.821,.164,arena,0x493730)
    remate(g,x,b)
    return
  }
  for(const s of lados){
    const a=x+s*(b-.557)
    for(let i=0;i<18;i++)box(a,7.413+i*.397,1.074,.987,.384,.24,0xefc2a5)
    for(const h of [5.599,5.832,5.986])box(x,h,1.654,b*2+.336,.061,.152,cal)
    box(a,5.509,.894,1.233,.113,1.321,cal)
    for(let i=0;i<3;i++)round(x+s*(1.184+i*.152),6.135,6.945,1.479,.061,cal,.089)
    for(let i=0;i<5;i++){
      const a=x+s*(.118+.213*i)
      const h=1.151*Math.sqrt(1-((a-x)/1.208)**2)
      box(a,3.244+h*.5,.579,.045,h,.046,0x896049)
    }
  }
  railing(x,11.04,.603,2.357,.707,hierro,true)
  box(x,6.676,1.505,3.283,.886,.117,0xddd8cd)
  frame(x,6.676,1.585,3.198,.859,0x574c43,.039)
  label('INTERNET',x,6.889,1.582,2.889,.331,0x214c71)
  label('COM. SOC.',x,6.541,1.589,1.971,.229,0xa2393a)
  label('2° PISO',x,6.323,1.589,1.014,.12,0x8b2926)
}
export function comunicacion(g,detalle){
  const {W,H,box,band,panel,round,arch,railing}=g
  const b=Math.min(2.93,W*.109),ala=W*.5-b, paso=ala/4
  if(!detalle) {
    band(.667,1.237,.073,0x70574a)
    for(let j=0;j<9;j++)band(1.428+j*.482,.037,.076,arena)
    for(const [y,h,d,c] of [[5.786,.226,.969,arena],[5.961,.127,1.022,cal],[6.889,.15,.941,0xcf765e],[9.917,.124,.094,arena],[13.321,.151,.166,cal],[13.681,.253,.285,arena],[13.883,.139,.414,cal],[H-.104,.235,.45,cal]])band(y,h,d,c)
    band(H+.382,.819,.174,0xa95641)
    band(H+.821,.104,.241,cal)
  }
  for(const k of lados)for(let j=0;j<4;j++){
    const x=k===1?W-(j+.5)*paso:(j+.5)*paso
    const hueco=paso*(j===0?.68:.522)
    ventana(g,detalle,x,8.029,hueco,3.313,nogal,'oficina',.076,3)
    ventana(g,detalle,x,11.43,hueco,2.085,nogal,'visillo',.076,3)
    const y0=j===0?.123:1.19,h=3.24-y0
    if(!detalle){
      const color=j===0?nogal:0x584d4a
      panel(x,y0+h/2,.106,hueco,h,0x95877f,j===0?'madera':'metal')
      arch(x,3.24,.267,hueco/2,.813,.115,cal,color)
      arch(x,12.479,.234,hueco/2,.631,.126,cal,nogal)
      for(const s of lados){
        const a=x+s*(hueco/2+.057)
        box(a,y0+h/2,.166,.117,h,.194,cal)
        box(a,11.535,.091,.137,2.396,.162,arena)
        box(x+s*(paso/2-.137),6.459,.719,.241,.861,.432,0xc37559)
      }
    }else{
      rejas(g,x,y0+h/2,.227,hueco,h,hierro)
      railing(x,10.42,.307,hueco+.086,.625,hierro,true)
      for(const s of lados){
        const a=x+s*(paso/2-.184)
        cartela(g,a,.229,.764)
        box(a,12.908,.138,.353,.721,.116,cal)
        panel(a,12.932,.221,.227,.513,0xc38f69)
      }
      for(let i=-4;i<=4;i++){
        const a=x+i*(paso-.192)/9
        round(a,6.012,6.419,.801,.087,arena,.046,6)
        round(a,6.416,6.572,.801,.058,cal,.103,6)
        round(a,6.562,6.84,.801,.099,cal,.049,6)
        if(i%2===0)box(a,13.619,.267,.136,.286,.249,cal)
      }
      if(j<2) {
        arch(x,H+.764,.252,.474,.32,.107,cal,0xb8624d)
        box(x,H+.679,.239,.129,.452,.098,cal)
      }
    }
  }
  portada(g,detalle,b)
}
