import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'

const rojo=0x883331,arena=0xd7bea2,cal=0xe7ddcc, marfil=0xecd9b5,bronce=0x705242,
  pardo=0x896953, piedra=0xada08e,hierro=0x333a40,azul=0x2d587d,gris=0x6f6e69
const lados=[-1,1], {cos,sin,PI}=Math

// El rótulo del viejo cine sobresale más que el balcón. Se lee desde
// ambos sentidos de la 6, incluso después de cambiar el uso de la sala.
function cartel(g,detalle,x){
  const {box,label,panel}=g
  const d=2.148
  if(!detalle) {
    for(const y of [7.96,11.38])box(x,y,1.254,.082,.094,2.391,hierro)
    box(x,9.743,d,.188,5.856,.942,0x652823)
    box(x,12.655,1.568,.201,.86,2.749,rojo)
    for(const s of lados)box(x,9.743,d+s*.421,.203,5.887,.048,pardo)
    panel(x,9.668,d+.474,.144,5.746,0x713330)
  }else{
    for(const s of lados){
      const angulo=-s*PI/2
      label('TEATRO',x+s*.111,12.66,1.568,2.533,.574,cal,angulo)
      for(const [i,c] of [...'IMPERIO'].entries()){
        const y=11.861-i*.742
        label(c,x+s*.112,y-.021,d+.02,.712,.585,bronce,angulo)
        label(c,x+s*.135,y,d,.71,.594,cal,angulo)
      }
    }
  }
}

// Tragaluz con montantes radiales. La vidriera interior tiene otro
// cerco concéntrico y un rectángulo de apertura en el centro.
function abanico(g,detalle,x,y,d,r,h,base,interior=false) {
  const {arch,box,line,panel}=g
  const n=interior?8:10, color=interior?cal:0xc3baa4
  if(!detalle){
    arch(x,y,d,r,h,interior?.141:.084,pardo,0x484746,24,.156)
    panel(x,(y+base)/2,d-.138,r*2,y-base,0x89979f,'cristal')
    box(x,base-.071,d-.06,r*2+.236,.132,.341,interior?0x489481:pardo)
    box(x,y,d,r*2,.072,.098,color)
  }else{
    const radio=interior?.675:0
    if(radio)arch(x,y,d+.021,r*radio,h*radio,.087,color,null,28,.042)
    for(let j=1;j<n;j++) {
      const t=PI*j/n,u=r*cos(t),v=h*sin(t)
      line(x+radio*u,y+radio*v,x+u,y+v,d+.021,interior?.078:.032,color)
    }
    for(let j=-2;j<3;j++) {
      const u=(j*.255)*r
      const top=radio?y+h*Math.sqrt(radio**2-(u/r)**2):y
      box(x+u,(base+top)*.5,d-.039,interior?.061:.042,top-base,.059,color)
    }
    if(interior) {
      box(x,y+.522,d-.014,r*1.269,.064,.057,color)
      for(const s of lados) {
        box(x+s*r*.396,y-.021,d-.023,.061,1.105,.07,color)
        box(x+s*r*.895,y-.271,d+.018,.064,.557,.07,color)
      }
    }
  }
}

function cornisa(g,detalle,y) {
  const {band,W,box}=g
  if(!detalle){
    for (const [h,t,v,c] of [[0,.083,.161,cal],[.117,.112,.232,marfil],[.334,.11,.184,pardo],[.643,.11,.436,arena],[.778,.153,.492,cal],[.932,.136,.584,arena],[1.104,.187,.642,marfil]])band(y+h,t,v,c)
  }else{
    const n=Math.round(W/.701)
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n
      box(x,y+.516,.269,.113,.22,.348,bronce)
      box(x,y+.432,.352,.159,.099,.226,pardo)
      for(const k of lados)box(x+k*.178,y+.299,.179,.097,.123,.119,arena)
    }
  }
}

function pilastra(g,detalle,x,ancho){
  const {box,panel,ring,frame}=g
  const b=ancho
  if(!detalle){
    box(x,6.96,.321,b,11.616,.652,arena)
    box(x,1.043,.368,b+.169,1.851,.748,piedra)
    box(x,1.952,.39,b+.187,.126,.816,pardo)
    box(x,12.556,.38,b+.213,.28,.774,cal)
    const t=g.plano(x-b/2-.043,.683,x+b/2+.043,.683)
    cornisa(t,false,12.626)
    panel(x,7.371,.656,b*.593,9.693,cal)
    panel(x,9.707,.665,b*.588,4.845,bronce)
    panel(x,9.339,.669,b*.433,4.577,cal)
  }else{
    frame(x,7.351,.711,b*.585,9.781,pardo,.047,.036)
    for(const s of lados) {
      panel(x+s*b*.221,9.314,.727,.071,4.253,pardo)
      box(x+s*b*.239,13.933,.433,.19,.574,.479,bronce)
    }
    box(x,11.672,.703,.521,.797,.122,marfil)
    ring(x,11.688,.78,.193,.287,.056,cal,20)
    for(let k=0;k<10;k++) {
      const b=.207-.013*k
      box(x,11.127-k*.278,.767,b,.214,.119,bronce)
      ring(x,11.127-k*.278,.832,b*.48,.079,.023,pardo,8)
    }
    g.arch(x,2.573,.74,b*.268,.149,.041,cal,pardo,12,.031)
    const t=g.plano(x-b/2-.043,.683,x+b/2+.043,.683)
    cornisa(t,true,12.626)
  }
}

function arcoSuperior(g,detalle,x,b){
  const {arch,box,quad}=g
  const y=13.098,h=1.342
  if(!detalle) {
    box(x,12.368,.207,b*2,1.479,.404,arena)
    arch(x,y,.337,b,h,.095,arena,arena,32,.175)
    for(const [r,d,a,c] of [[-.842,.38,.193,marfil],[-.649,.436,.134,arena],[-.306,.533,.124,marfil],[-.176,.66,.089,pardo],[-.054,.773,.131,cal],[.068,.879,.085,marfil]]){
      arch(x,y,d,b+r,h+r,a,c,null,36,d-.153)
    }
    const pt=(i,d)=>[x+(b+.148)*cos(i*PI/36),y+(h+.148)*sin(i*PI/36),d]
    for(let i=0;i<36;i++){
      quad(pt(i,.879),pt(i+1,.879),pt(i+1,-.202),pt(i,-.202),pardo)
      quad([x,y,-.202],pt(i+1,-.202),pt(i,-.202),[x,y,-.202],arena)
    }
  }else {
    for(let i=1;i<26;i++) {
      const t=i*PI/26
      box(x+(b-.179)*cos(t),y+(h-.149)*sin(t),.599,.096,.117,.27,bronce)
    }
  }
}

export function puestoDulces(g,detalle,x,color){
  const {box,panel,r,round}=g
  if(!detalle){
    box(x,.636,.371,1.373,1.041,.737,color)
    box(x,1.558,.102,1.364,.929,.162,color)
    panel(x,1.553,.202,1.34,.864,0xe5c490,'abarrotes')
    for (const s of lados)box(x+.638*s,1.556,.636,.038,.925,.042,hierro)
    box(x,2.091,.466,1.559,.081,.968,gris,.124)
    box(x,1.078,.403,1.416,.081,.806,0xbdaf90)
  }else{
    const paquetes=[0xe39531,0xc2392a,0x295db0,0xebddbe,0xf6c03a,0xaa5834,0x359059]
    for(let i=0;i<10;i++){
      const a=x-.601+.13*i
      const n=1+Math.floor(3*r())
      for(let j=0;j<n;j++){
        const y=1.887-.196*j
        box(a,y,.666,.127,.178,.039,paquetes[Math.floor(r()*7)],r()*.472)
        panel(a,y+.047,.721,.093,.036,cal)
      }
      const d=.512+.174*r()
      box(a,.995,d,.12,.264,.191,paquetes[(i*3)%7],-.37)
    }
    for(const s of lados){
      round(x+s*.487,.118,.824,.836,.147,0xf1dabe,.198)
      for(let i=0;i<4;i++)box(x+s*.491+(i-1.5)*.084,.832,.833,.066,.251,.067,paquetes[i],i*.124-.18)
    }
  }
}

function ala(g,detalle,signo,m) {
  const {W,panel,box}=g
  const t=signo===1?g.plano(W-m,0,W,0):g.plano(0,0,m,0)
  const eje=signo===1?W:0
  const dentro=W*.5+signo*W*.279, fuera=eje-signo*W*.081
  if(!detalle) {
    t.band(.81,1.443,.044,piedra)
    t.band(1.58,.143,.137,pardo)
    t.band(7.141,.086,.134,cal)
    t.band(7.265,.056,.169,marfil)
    t.band(12.918,.118,.277,arena)
    t.band(13.163,.16,.358,marfil)
    panel(fuera,1.831,.076,2.582,3.478,0xa27670,'cortinaMetal')
    box(fuera,3.721,.071,2.706,.168,.135,pardo)
    box(fuera,4.029,.066,2.687,.411,.147,arena)
    box(dentro,1.987,.186,1.777,.173,.356,pardo)
  }else{
    for(const s of lados){
      box(dentro+.331*s,4.051,.324,.051,3.989,.06,cal)
      box(dentro+.236*s,9.258,.157,.041,2.247,.063,cal)
    }
    rejas(g,dentro,4.041,.32,1.388,3.88,cal)
    for(let j=0;j<14;j++)panel(dentro,2.17+.264*j,.334,1.427,.029,cal)
    for(let j=0;j<7;j++)panel(fuera,4.241+.237*j,.232,2.616,.024,gris)
    for(let j=0;j<11;j++)panel(fuera-1.281+j*.259,4.907,.239,.023,1.381,gris)
    const a=W*.5+signo*.351*W
    box(a,11.886,.326,.211,.603,.374,bronce)
    g.ring(a,11.912,.524,.062,.082,.039,pardo)
  }
  cornisa(t,detalle,11.033)
  abanico(g,detalle,dentro,5.347,.253,.731,.892,2.137)
  abanico(g,detalle,fuera,5.212,.181,1.327,.736,4.202)
  for(const a of [dentro,fuera]){
    ventana(g,detalle,a,9.126,1.326,2.194,cal,'oficina',.064,3)
    if(detalle){
      for(let i=0;i<4;i++)panel(a,8.467+i*.373,.159,1.332,.035,cal)
      box(a,7.993,.187,1.548,.103,.287,pardo)
    }
  }
  puestoDulces(g,detalle,W*.5+signo*.274*W,signo<0?0x2c4338:0x265e9d)
}

function entrada(g,detalle,x,rx) {
  const {box,panel,frame,label}=g
  const b=2*rx-.619
  if(!detalle){
    // Seis gradas bajo el alero, portón plegable y contrapuerta de madera.
    for(let j=0;j<6;j++){
      const u=(6-j)*.214
      box(x,.214+.18*j,u/2,2*rx,.192,u,piedra)
      box(x,.289+.18*j,u,2*rx,.044,.051,0xc1ad8f)
    }
    panel(x,2.933,.053,b,3.441,0x805b4b,'madera')
    frame(x,2.934,.247,b,3.475,arena,.249,.315)
    box(x,4.917,.689,2*rx,.247,1.364,arena)
    box(x,5.442,1.333,b+2.433,1.71,.204,0x27445b)
    panel(x,5.442,1.446,b+2.361,1.603,0x6f99af,'lona')
    box(x,6.715,.349,2*rx,.227,.667,marfil)
    panel(x,6.983,.062,2*rx,.599,bronce)
    box(x,7.374,.218,2*rx,.138,.529,cal)
  }else{
    const n=31
    for(let j=0;j<=n;j++){
      const u=x+(j/n-.5)*b
      box(u,2.942,.207,.037,3.405,.055,rojo)
      if(j===n)continue
      for(let i=0;i<3;i++)for(const s of lados){
        const a=u+(1-s)*b/(2*n),v=u+(1+s)*b/(2*n)
        g.line(a,1.359+1.13*i,v,1.809+1.13*i,.239,.031,0x97504a)
      }
    }
    for(let i=0;i<=18;i++)box(x+(i-9)*rx/9,7.026,.212,i%3===0?.114:.046,.634,.242,marfil)
    const a=x+.637
    g.ring(x-b*.552,5.51,1.47,.469,.433,.038,marfil,24)
    g.ring(x-b*.552,5.51,1.461,.018,.018,.393,0x435d62,24)
    for(let j=0;j<3;j++)g.line(x-b*.552-.298,5.332+j*.145,x-b*.552+.318,5.332+j*.145,1.476,.094,[cal,0xe3b449,0x579645][j])
    label('A LA CASA DE DIOS',a,5.967,1.467,b+1.078,.386,cal)
    label('DIOS ESTÁ SANANDO A LOS ENFERMOS',a,5.53,1.47,b+.88,.26,marfil)
    label('PORQUE NADA ES IMPOSIBLE PARA DIOS',a,5.163,1.47,b+.891,.202,cal)
    label('NUEVO PACTO',a,4.882,1.47,2.446,.169,marfil)
  }
}

function teatroImperio(g,detalle) {
  const {W,box}=g, a=W/2, r=W*.133, p=W*.065
  for(const s of lados) {
    ala(g,detalle,s,a-r-p)
    pilastra(g,detalle,a+s*(r+p/2),p)
  }
  entrada(g,detalle,a,r)
  abanico(g,detalle,a,8.624,.314,r-.127,2.481,7.521,true)
  arcoSuperior(g,detalle,a,r+.144)
  cartel(g,detalle,a)
  if(!detalle) {
    box(a,12.99,.058,2*r,.653,.57,arena)
    // Caseta azul, cerrada junto a la persiana del ala norte.
    box(W*.936,1.091,.414,1.448,1.922,.829,0x17518d)
    box(W*.936,2.073,.449,1.567,.127,.926,0x326498)
    box(W*.936,1.03,.856,.04,1.716,.049,0x406683)
  }
}

function costadoImperio(g,detalle){
  const {W,H,p,band,box,panel}=g
  const n=Math.ceil(W/2.632)
  if(!detalle){
    for(let i=0;i<n;i++)panel((i+.5)*W/n,.844,.019,W/n,1.516,0xac9881,'piedra')
    band(1.589,.103,.113,pardo)
    band(H-.094,.154,.297,marfil)
    if(H>7){
      band(7.147,.084,.156,marfil)
      if(p.vestibulo){
        box(W*.269,3.523,.612,3.881,.149,1.267,0xc3ae96)
        for(let i=-1;i<=1;i++)box(W*.269+i*1.388,3.281,.377,.132,.416,.743,0xb7a38e,-.314)
        panel(W*.487,3.891,.064,.531,.549,0x614a39)
      }
    }
    if(!p.vestibulo&&H<5)panel(W*.146,1.709,.053,2.453,3.169,0x8c5e47,'porton')
  } else{
    if(p.vestibulo) {
      panel(W-1.079,2.208,.088,1.254,1.694,0xcead97,'afiches')
      box(W-.273,7.152,.981,.049,.041,1.969,hierro)
      g.round(W-.273,6.774,7.171,1.956,.113,cal,.179)
    }
    for(let j=0;j<Math.round(W/6);j++){
      const x=W*(j+.313)/Math.round(W/6),y=.981+g.r()
      g.ring(x,y,.069,.167,.39,.039,gris)
      g.line(x-.34,y-.141,x+.424,y+.306,.077,.044,gris)
      g.line(x-.151,y+.431,x+.287,y-.326,.075,.052,pardo)
    }
  }
}
export const imperio={teatroImperio,costadoImperio}
