import { ventana } from './carpinteria'
import { cal, hierro, lados, garabato, vano, nogal } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const pardo=0x9f8b75, junta=0xded8c5, hierroBlanco=0xe8e3d9, cubierta=0xd9c8a1
const piedra=[0xaa997c,0x9c896f,0xb3a38b,0x998c78,0xb0a289]

// En Pagador la junta clara sigue la pendiente de los sillares. Las
// ventanas del sótano y las del ala alta llevan rejas distintas.
function canteria(g,a,b,y=0,h=.908) {
  const filas=Math.max(2,Math.round(h/.39))
  g.panel((a+b)/2,y+h/2,.052,b-a,h,junta)
  for(let j=0;j<filas;j++){
    const n=Math.ceil((b-a)/.512)+j%2
    for(let k=0;k<n;k++){
      const x=a+(b-a)*(k+.5)/n
      const c=piedra[Math.floor(g.r()*piedra.length)]
      const u=(b-a)/n-.03
      const v=y+j*h/filas+.023,w=v+h/filas-.036
      const s=(g.r()-.5)*.062
      g.quad([x-u/2,v,.061],[x+u/2,v,.061],[x+u/2+s,w,.061],[x-u/2+s,w,.061],c)
    }
  }
}

function aula(g,detalle,x,y,b,h,horizontales) {
  ventana(g,detalle,x,y,b,h,cal,'visillo',.047,Math.ceil(b/.539))
  if(!detalle)return
  const t=horizontales?.163:.468
  for(let j=-1;j<=1;j++)g.panel(x+j*b*.406,y,.147,.028,h,hierroBlanco)
  for(let i=t*.47;i<h;i+=t)g.panel(x,y-h/2+i,.151,b,.027,hierroBlanco)
  g.frame(x,y,.178,b,h,hierroBlanco,.037,.096)
}

// Dos naves contiguas. En los huecos del perfil se ve el cielo entre
// las costillas, desde la vereda de las casas de los hastiales.
function naves(g,detalle) {
  const {quad,box,line}=g
  for(const [x,d,luz,h] of [[4.584,-11.127,16.518,9.526],[21.05,-12.551,16.414,9.757]]) {
    const n=20
    const u=i=>x+luz*(i/n-.5)
    const y=i=>h-2.886*(2*i/n-1)**2
    const p=(i,t)=>[u(i),y(i),d-t]
    for(let j=0;j<n;j++){
      if(!detalle){
        quad(p(j,0),p(j+1,0),p(j+1,23),p(j,23),j%3?cubierta:0xeee0bb)
        line(u(j),y(j),u(j+1),y(j+1),d+.012,.119,0x7e5040)
        line(u(j),y(j)-.583,u(j+1),y(j+1)-.583,d,.081,0x7a533d)
        if(j===0||j===n-1){
          const a=u(j?j+1:0)
          for(let k=0;k<5;k++)box(a,(y(0)-.168)/2,d-5.697*k,.179,y(0)-.168,.215,0x805441)
          box(a,y(0)-.173,d-11.448,.236,.185,23.108,0x8b614c)
        }
      }else{
        for(let k=0;k<4;k++){
          const t=d-5.296*k
          line(u(j),y(j)-.532,u(j+.51),y(j+.51),t,.038,0x8d5c43)
          line(u(j+.51),y(j+.51),u(j+1),y(j+1)-.529,t,.038,0x8d5c43)
          if(k)line(u(j),y(j)-.547,u(j+1),y(j+1)-.547,t,.061,0x86533f)
        }
      }
    }
  }
}

function portonCancha(g,detalle) {
  const {W,box,panel}=g
  const x=W*.761,b=W*.317
  naves(g,detalle)
  if(!detalle){
    box(W*.286,2.243,-.17,W*.572,4.453,.304,pardo)
    box(W*.286,4.498,-.027,W*.574,.134,.483,0xc1b69d)
    box(x,1.975,-.129,b,3.911,.195,0x9b3334)
    for(const s of lados){
      const z=x+s*(b/2+.308)
      box(z,2.224,-.113,.616,4.446,.331,pardo)
      box(z,4.481,-.053,.683,.12,.514,pardo)
    }
    panel(x,2.121,.043,b,3.815,0xad4543,'metal')
    panel(x+.913,1.363,.085,.891,2.443,0xa78069,'madera')
    box(x,4.161,-.011,b+.163,.076,.277,hierro)
  }else{
    canteria(g,0,W*.552)
    for(const s of lados)canteria(g,x+s*(b/2+.308)-.303,x+s*(b/2+.308)+.303,0,4.373)
    garabato(g,.079*W,.456*W,1.47,0x6b533d,.054)
    box(x,2.112,.109,.053,3.802,.067,0x89342f)
    g.frame(x+.913,1.364,.133,.89,2.452,0x74352e,.072,.045)
    for(let j=0;j<8;j++)panel(x+b*(j/7-.5),4.042,.085,.043,.251,hierro)
    panel(.467*W,2.789,.064,.299,.17,0x315e76)
    panel(.477*W,2.79,.074,.216,.059,cal)
  }
}

function lateralAulas(g,detalle) {
  const {W,H,box,panel}=g
  // El gimnasio contiguo cierra con un paño ciego algo más bajo.
  const a=.492*W
  if(!detalle){
    box(a/2,3.079,-5.188,a,6.157,10.376,0x9e8b74)
    box(a/2,6.121,-.06,a,.179,.492,0xae9c84)
    box((a+W)/2,H/2,-6.716,W-a,H,13.384,pardo)
    box((a+W)/2,H-.042,-.157,W-a,.128,.629,junta)
    g.mosaico(a/2,3.072,.013,a,6.098,0xa5927e,'cemento',5.2,4.111)
    g.mosaico((a+W)/2,H/2,.015,W-a,H,0xa08e7b,'cemento',5.718,3.936)
    for(const f of [a+.156,W-.448])box(f,H/2,.07,.087,H,.103,0x918675)
    box((a+W)/2,3.353,.057,W-a,.036,.058,junta)
  }else{
    canteria(g,0,W)
    cajaLuz(g,W*.947,1.435)
    for(const f of [.015,.234,.414,.731])garabato(g,W*f,W*(f+.113),1.197,0x624338,.065)
    for(let i=0;i<38;i++){
      const x=W*(.286+(g.r()-.5)*.068), y=4.193+(g.r()-.5)*.639
      panel(x,y,.045,.037+g.r()*.119,.066,0xbaae97)
    }
  }
  for(const [j,f] of [.596,.724,.913].entries()){
    aula(g,detalle,W*f,5.306,j===2?2.206:1.799,1.204,true)
    if(j<2)aula(g,detalle,W*f,2.301,1.817,1.536,true)
  }
  const testero=g.plano(W,-.051,W,-13.401)
  if(!detalle){
    testero.quad([0,H,.023],[testero.W,H,.023],[6.529,H+1.005,.023],[6.529,H+1.005,.023],pardo)
    for(const s of lados)testero.line(6.529,H+1.014,s<0?0:testero.W,H,.059,.119,junta)
  }
  for(const f of [.121,.367,.61,.861])aula(testero,detalle,testero.W*f,5.308,1.71,1.238,true)
}

function tapiaAulas(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    box(W/2,H/2,-.194,W,H,.37,pardo)
    g.band(H-.071,.154,.162,junta)
    box(W/2,4.504,-10.116,W,9.008,4.831,0x9c8b79)
    box(W/2,9.011,-9.347,W,.127,3.862,junta)
    box(W*.779,7.643,-7.683,.19*W,2.353,.488,0x635244)
  }else{
    canteria(g,0,W)
    garabato(g,W*.07,W*.203,1.49,0x594738,.033)
    garabato(g,W*.418,W*.531,1.26,0x764a3e,.036)
    g.railing(.58*W,6.019,-6.491,W*.731,.962,junta)
  }
  for(const k of [.137,.367,.608])ventana(g,detalle,k*W,7.56,W*.166,1.89,junta,'oficina',-7.648,4)
}

function aulasDelSemaforo(g,detalle){
  const {W,H,box,panel}=g
  const a=W*.244
  if(!detalle){
    box(a/2,2.123,-.167,a,4.246,.301,pardo)
    box((a+W)/2,H/2,-4.878,W-a,H,9.732,pardo)
    g.mosaico((a+W)/2,H/2,.011,W-a,H,0xa3917f,'cemento',4.21,4.141)
    box((a+W)/2,H-.041,.038,W-a,.127,.186,junta)
    box(a/2,4.211,.02,a,.142,.244,junta)
    box((a+W)/2,3.932,.056,W-a,.058,.097,junta)
  }else{
    canteria(g,0,W,.041,1.096)
    garabato(g,.126*W,.374*W,1.494,0x584436,.039)
    panel(a*.654,3.197,.077,.681,.287,0xd6a039)
    g.line(a*.654-.233,3.19,a*.654+.244,3.19,.09,.061,hierro)
    for(const s of lados)g.line(a*.654+.113,3.19+.097*s,a*.654+.244,3.19,.092,.052,hierro)
  }
  for(let j=0;j<3;j++){
    const x=a+(W-a)*(j+.5)/3,b=(W-a)*.248
    aula(g,detalle,x,2.763,b,2.201,true)
    aula(g,detalle,x,6.128,b,1.982,false)
  }
  const retorno=g.plano(W,-.031,W,-9.741)
  for(const x of [1.624,4.831,8.02])aula(retorno,detalle,x,6.138,2.28,1.963,false)
}

// Desde el cruce con Pagador sólo se ve en escorzo el cuerpo blanco de
// tres alturas. La fila baja se prolonga a lo largo de Oblitas.
function alaOblitas(g,detalle){
  const {W,H,box,p}=g
  const n=p.ejes,pisos=p.pisos,b=W/n
  if(!detalle){
    g.mosaico(W/2,.727,.024,W,1.286,0xb27c70,'piedra',2.393,1.428)
    g.band(H-.079,.163,.567,0xc5c1b6)
    for(let j=1;j<pisos;j++)g.band(H*j/pisos,.125,.154,0xd2cec2)
    if(p.ingreso!=null)box(b*(p.ingreso+.5),3.407,.323,W*.195,.158,.854,0x774638)
  }
  for(let i=0;i<n;i++)for(let j=0;j<pisos;j++){
    const x=b*(i+.5)
    if(i===p.ingreso&&!j){
      vano(g,detalle,x,b*.719,3.094,nogal,'madera',0x753e36)
      continue
    }
    const y=2.283+(H/pisos)*j
    ventana(g,detalle,x,y,b*.577,1.746,0x47342b,'oficina',.043,4)
    if(detalle){
      for(let k=-3;k<=3;k++)g.panel(x,y+.211*k,.151,b*.579,.026,hierro)
      for(const s of lados)g.panel(x+s*.56,y,.162,.024,1.727,hierro)
    }
  }
}

export const lateralJesusMaria={portonCancha,lateralAulas,tapiaAulas,aulasDelSemaforo,alaOblitas}
