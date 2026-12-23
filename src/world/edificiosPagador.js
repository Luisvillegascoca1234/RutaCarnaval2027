import { marca } from './carpinteria'
import { HIERRO } from './materia'
import { cristoVienePagador } from './pagadorCristoViene'
import { esquinasHerreraPagador } from './pagadorHerrera'
import { miradoresPagador, bajosCorreas } from './pagadorMiradores'
import { puertasPagador } from './pagadorPuertas'
import { repuestosPagador } from './pagadorRepuestos'
import { alzadosPiazza, bajosTorreMurguia } from './pagadorPiazza'
import { casasMurguiaPagador } from './pagadorMurguia'
import { galeriasPagador, bajosUniverso } from './pagadorOccidente'
import { puestosCampero, baseGalaxia } from './pagadorMercado'
import { laboratoriosPagador } from './pagadorLaboratorios'
import { fotosPagador } from './pagadorFotos'
import { fachadasArenales, entradaArenales } from './pagadorArenales'
import { vidrieriasPagador } from './pagadorVidrierias'
import { imprentasPagador } from './pagadorImprentas'
import { comercialPagador } from './pagadorComercial'
import { ferreteriasPagador } from './pagadorFerreterias'
import { talleresPagador } from './pagadorTalleres'
import { balcon, ventana, alero } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { miradorCurvo } from './edificiosOctubre'
import { local } from './predios'

const cal=0xf1ede3, hierro=0x373937, nogal=0x5d4130, rojo=0xad3d2a
const lados=[-1,1]

export function rejas(g,x,y,d,b,h,c=hierro) {
  const {panel}=g
  const n=Math.ceil(b/.157)
  c=marca(HIERRO,c)
  for(let j=0;j<=n;j++)panel(x+b*(j/n-.5),y,d,.025,h,c)
  for(const f of [-.47,0,.47])panel(x,y+f*h,d+.006,b,.038,c)
}

function zocalo(g,h,c,tile='piedra') {
  const {W,panel}=g
  const n=Math.ceil(W/2.61)
  for(let i=0;i<n;i++)panel(W*(i+.5)/n,h/2+.096,.01,W/n,h,c,tile)
}

function escuela(g,detalle) {
  const {W,H,p,box,band,panel,label}=g
  const n=p.ejes||Math.round(W/4.8),f=Math.max(1,Math.round(H/3.877)), paso=W/n, alto=H/f
  const marco=p.marco||0xe3ded1
  if(!detalle){
    zocalo(g,.944,0xa59480)
    band(H-.117,.186,.293,marco)
    for(let i=1;i<f;i++)band(i*alto,.173,.122,p.color)
    for(let i=0;i<=n;i++)box(.154+(W-.308)*i/n,H*.5,.074,.295,H,.151,p.color)
  }
  for(let j=0;j<f;j++)for(let i=0;i<n;i++){
    const x=(i+.5)*paso, y=alto*(j+.556), b=paso*.694
    if(j===0 && i===p.puerta){
      if(!detalle) {
        panel(x,1.564,.029,b,2.893,0xbb9080,'porton')
        g.frame(x,1.564,.177,b,2.89,marco,.138)
        box(x,3.342,.179,b+.53,.452,.391,p.color)
      }else {
        label(p.rotulo,x,3.348,.391,b+.353,.236,0x544337)
        rejas(g,x,2.743,.169,b,.44,marco)
      }
    }else{
      ventana(g,detalle,x,y,b,alto*.443,marco,'oficina',.043,4)
      if(detalle)rejas(g,x,y,.146,b,alto*.442,marco)
    }
  }
}

function cercaColegio(g,detalle){
  const {W,H,box,frame,panel,band}=g
  const L=Math.min(3.71,W*.351), a=W*.454
  if(!detalle){
    zocalo(g,.767,0x88776d)
    band(H-.092,.191,.217,0xb1a697)
    panel(a,1.509,.027,L,2.886,0xb46257,'cochera')
    frame(a,1.517,.194,L,2.865,0xb2a28e,.258,.261)
    for(const s of lados) {
      const x=a+s*(L/2+.216)
      box(x,1.742,.166,.501,3.483,.464,0xa59783)
      box(x,3.481,.174,.614,.162,.605,cal)
    }
  }else {
    rejas(g,a,2.728,.084,L,.472,0x6d3d31)
    for(const s of lados)for(let k=0;k<8;k++)panel(a+s*(L/2+.216),.461+k*.385,.404,.502,.024,0x5d5144)
  }
}

export function seto(g,a,b,d,alto){
  const {r,quad}=g
  // Ramas y hojas agrupadas en pequeños mechones entre dos planos de reja.
  for(let x=a+.117;x<b-.08;x+=.231+r()*.24){
    const y=alto*(.484+r()*.53)
    const c=[0x4c642e,0x45542d,0x6c7032,0x3b502d][Math.floor(r()*4)]
    const h=d+.081*r()
    quad([x-.195,.294,h],[x+.234,.392,h],[x+.184,y-.254,h+.122],[x-.143,y,h-.048],c)
    for(const t of lados){
      const color=t<0?0x7e833c:0x47632d
      quad([x,y-.395,h],[x+.24*t,y-.27,h+.083],[x+.31*t,y+.023,h+.146],[x,y-.153,h+.023],color)
    }
  }
}

function jardin(g,detalle) {
  const {H,W,p,panel,frame,box,r}=g
  const color=p.marco||0x893e30, b=W/Math.round(W/4.43)
  if(!detalle){
    if(p.color===0xc97953){
      for(let x=b*.25;x<W;x+=b/2)for(let j=0;j<3;j++)
        panel(x,H*(j+.5)/3,.006,b/2,H/3,0xefded2,'ladrillo')
    }
    zocalo(g,.79,0x999185)
    panel(W*.157,1.563,.078,W*.243,2.903,0xab5342,'cochera')
    frame(W*.157,1.569,.221,W*.246,2.901,0xdfcea8,.164,.24)
    for(let x=.191;x<W;x+=b)box(x,1.553,.308,.307,3.078,.521,0x9d7157)
  }
  for(let x=b/2;x<W;x+=b)for(let j=x<b?1:0;j<2;j++){
    ventana(g,detalle,x,H*(j+.564)/2,b*.613,1.625,color,'visillo',.063,3)
  }
  if(detalle){
    seto(g,W*.294,W-.105,.214,2.76+r()*.249)
    rejas(g,W*.647,1.789,.486,W*.679,1.92,0x7d392b)
    for(const y of [.915,2.658])box(W*.647,y,.485,W*.682,.089,.072,color)
  }
}

function fortaleza(g,detalle) {
  const {W,H,box,band,panel}=g
  const b=W/4, alto=(H-3.59)/4
  plantaBaja(g,detalle)
  if(!detalle) {
    zocalo(g,3.519,0x67615c,'baldosa')
    for(let i=0;i<=4;i++)box(.204+i*(W-.408)/4,H*.5+1.727,.251,.461,H-3.42,.53,i===2?0xc78d72:0xe49889)
  }
  for(let j=0;j<4;j++){
    const y=3.59+j*alto
    if(!detalle) {
      band(y+.435,.796,.33,j===2?0xd9806c:0xe5997b)
      band(y+.912,.132,.434,0x805145)
      band(y+alto-.227,.414,.42,0xc07661)
    }
    for(let i=0;i<4;i++)ventana(g,detalle,b*(i+.5),y+1.91,b-.479,1.876,nogal,'cortina',.34,5)
  }
  if(detalle) {
    banderola(g,W*.646,8.339,'FORTALEZA','amarillo',true)
    banderola(g,W*.645,6.275,'SAUNAS','azul')
    g.label('CENTRO DEPORTIVO FORTALEZA',W*.48,4.02,.37,W*.673,.399,0x492e28)
  }
}
function correas(g,detalle){
  const {W,H,panel,band,box}=g
  const alto=(H-4.263)/4
  bajosCorreas(g,detalle)
  for(let i=0;i<4;i++){
    const y=3.821+alto*i
    if(!detalle){
      band(y+.267,.521,.854,0xcf8287)
      band(y+.598,.145,.853,cal)
      band(y+alto-.113,.217,.849,cal)
      for(let k=0;k<8;k++)panel(W*(k+.5)/8,y+alto*.558,.781,W/8-.027,alto*.718,0xb7d5ba,'verde')
      for(const a of [.356,.93])panel(a*W,y+alto*.562,.804,.063,alto*.734,0x437972)
    }else{
      for(let j=1;j<16;j++)panel(W*j/16,y+alto*.558,.81,.045,alto*.711,0x426161)
      panel(W/2,y+alto*.758,.817,W,.053,0x416465)
      for(const j of [0,1])g.frame(W*.408,y+1.081+j*.78,.948,.487,.532,cal,.053,.106)
    }
  }
  if(!detalle){
    for(const x of [.117,W*.38,W*.601,W-.117])box(x,(H+3.714)/2,.444,.237,H-3.708,.893,cal)
    box(W*.41,(H+3.718)/2,.484,W*.054,H-3.696,.851,0xb56671)
    panel(W*.513,(H+4.289)/2,.832,W*.143,H-4.977,0xa8c7b3,'verde')
    band(H-.351,.674,.861,cal)
    for(let i=0;i<12;i++)panel(W*(i+.5)/12,H-.286,.873,W*.068,.361,0x709885,'espejo')
  }
}

function construccion(g,detalle){
  const {W,H,box,panel,band,w,p}=g
  const n=Math.max(1,Math.round(W/4.85)),b=W/n, base=3.614, f=Math.round((H-base)/3.49),h=(H-base)/f
  if(p.costadoMural){
    if(!detalle){
      for(let j=0;j<6;j++)panel(W/2,.37+j*.594,.077,W,.581,0xb1a596,'cemento')
      panel(W*.886,1.701,.114,W*.228,3.222,0xc17756,'ladrillo')
    }
  }else if(p.locales.length)plantaBaja(g,detalle)
  else if(!detalle){
    for(let i=0;i<n;i++) {
      panel((i+.5)*b,1.812,.059,b-.27,3.472,0xa8876d,i===0?'cochera':'ladrillo')
    }
  }
  if(!detalle) {
    band(base,.539,.876,0xac9f8e)
    for(let j=0;j<f;j++){
      const y=base+h*j
      band(y+h-.121,.272,.909,0xb0a393)
      for(let i=0;i<n;i++){
        const x=b*(i+.5)
        panel(x,y+h*.5,.044,b,h-.239,0x43382f)
        panel(x,y+h*.574,.052,b*.48,h*.56,0x282420)
        panel(x,y+h*.633,.055,b*.297,h*.333,0x89725e,'ladrillo')
        const alto=p.costadoMural?1.019:i===0&&j===0?.94:(i*7+j+w.seed)%4?h*.423:h-.326
        for(const s of lados)panel(x+s*b*.243,y+alto/2,.732,b*.486,alto,p.ochava||p.costadoMural?0xc4b5a6:0xf6e6dd,p.estilo==='talleresHerrera'||j===0&&!p.costadoMural?'ladrillo':'cemento')
        box(x,y+alto-.008,.744,b,.079,.181,0x9b8f7d)
      }
    }
    for(let i=0;i<=n;i++)box(.131+i*(W-.264)/n,H/2+1.752,.525,.272,H-2.895,.661,0xb2a797)
  }else {
    if(p.rombos)for(let i=0;i<n;i++)
      g.grille((i+.5)*b,base+.809,.893,b-.283,1.539,.57,cal)
    for(let i=0;i<=n;i++)for(const s of lados)box(.15+i*(W-.3)/n+s*.077,H+.741,.51,.021,1.526,.023,0x644832)
    for(let j=0;j<f;j++)for(let i=0;i<n;i+=2)box((i+.672)*b,base+(j+.5)*h,.329,.104,h,.108,0x74604e)
  }
}

function bancoUnion(g,detalle){
  const {W,H,p,panel,box,label,band}=g
  const azul=0x1e3762, oro=0xf6ca53, acera=p.calle==='PAGADOR'
  const n=Math.max(2,Math.round(W/3.84)),b=W/n
  if(!detalle) {
    zocalo(g,.942,0x666460,'baldosa')
    band(3.77,1.12,.551,azul)
    band(3.195,.107,.574,0xbb2a36)
    band(4.396,.136,.647,cal)
    band(H-.183,.294,.697,cal)
    for(let j=0;j<=n;j++)box(.167+(W-.334)*j/n,6.45,.241,.315,4.08,.567,cal)
  }
  for(let j=0;j<n;j++){
    const x=(j+.5)*b
    for(const s of lados)ventana(g,detalle,x+s*b*.172,6.414,b*.303,2.531,0x534c49,'oficina',.064,2)
    if(j===(acera?n-1:0)){
      if(!detalle){
        panel(x,1.616,.037,b-.267,2.982,0x95aec0,'cristal')
        g.frame(x,1.616,.351,b-.397,2.941,azul,.162,.362)
        box(x+.111,1.342,.172,1.048,1.825,.301,azul)
        panel(x+.111,1.594,.333,.758,.748,0x17232b)
        panel(x+.111,1.574,.34,.541,.418,0x8cc0c9)
      }else{
        label('CAJERO 24 H',x,2.772,.205,b*.582,.172,cal)
        g.lamp(x+b*.344,2.66,.411)
      }
    }else if(j===0 || j===n-1) {
      if(!detalle)panel(x,1.671,.031,b-.284,3.078,0x756e60,'cochera')
    }else{
      ventana(g,detalle,x,2.135,b*.866,1.163,0x525962,'oficina',.029,4)
      if(detalle)rejas(g,x,2.139,.118,b*.867,1.192,0x585a55)
    }
  }
  if(detalle) {
    const x=W*(acera?.69:.331)
    label('BANCO UNIÓN',x,3.797,.581,Math.min(W*.477,6.682),.51,oro)
    const marca=x-Math.min(3.459,W*.261)
    for(const dx of [-.12,.12]){
      g.line(marca+dx-.15,3.492,marca+dx+.153,4.046,.584,.125,oro)
    }
  }
}

function torreCaro(g,detalle) {
  const {W,H,box,panel,band}=g
  plantaBaja(g,detalle,[local('INCERPAZ','ferreteria','rojo',{bandera:'INCERPAZ'}),local('','pasaje'),local('','ferreteria')])
  const h=(H-3.62)/6
  for(let j=0;j<6;j++){
    const y=3.62+h*j
    miradorCurvo(g,detalle,W*.276,W*.724,y,h,.995,cal,'verde',.676)
    for(const s of lados){
      const x=W*(.5+s*.364)
      if(!detalle) {
        for(const k of lados)panel(x+W*k*.054,y+h*.5,.545,W*.108-.022,h-.047,0xcee8ed,'verde')
        for(const k of lados)box(x+W*k*.11,y+h*.5,.353,.162,h,.723,cal)
      }else {
        for(const k of [-1,0,1])panel(x+W*k*.053,y+h*.5,.563,.047,h,0x335458)
        panel(x,y+.831,.565,W*.22,.065,0x335458)
      }
    }
  }
  if(!detalle) {
    band(3.487,.197,.683,cal)
    band(H,.241,.847,cal)
  }
}

// Saracho. La entrada no está en el centro del largo de la escuela.
// Los dos volúmenes de vidrio y las aulas se repiten a cada lado.
function saracho(g,detalle) {
  const {W,H,box,panel,band,line,quad,label,ring}=g
  const centro=W*.424, b=4.33, granate=0xa9322c, bronce=0xd6a94d
  const ladrillo=(a,w,y,h,d)=>{
    const n=Math.ceil(w/2.69)
    for(let i=0;i<n;i++)panel(a+(i+.5)*w/n,y+h*.5,d,w/n,h,0xffe7d9,'ladrillo')
  }
  if(!detalle){
    for(let j=0;j<6;j++)ladrillo(0,W,H*j/6,H/6,.006)
    band(.411,.563,.28,0x746556)
    for(const y of [3.898,8.335,H-.282])band(y,.728,.374,granate)
  }
  for(const [a,f] of [[0,centro-b],[centro+b,W]]){
    const n=Math.round((f-a)/4.7), paso=(f-a)/n
    if(!detalle){
      box((a+f)/2,.321,.568,f-a,.424,.188,0x948c80)
      for(const h of [.554,2.331])box((a+f)/2,h,.612,f-a,.064,.069,hierro)
    }else{
      rejas(g,(a+f)/2,1.442,.611,f-a,1.867)
      for(let x=a+.117;x<f;x+=.164)quad([x,2.31,.603],[x+.031,2.31,.603],[x+.031,2.573,.759],[x,2.573,.759],hierro)
      seto(g,a,f,.33,1.035)
    }
    for(let i=0;i<n;i++){
      const x=a+(i+.5)*paso
      ventana(g,detalle,x,2.646,paso-.363,1.18,0x8d8475,'oficina',.038,6)
      if(detalle)rejas(g,x,2.654,.156,paso-.31,1.262)
      if(i===1 || i===n-2){
        if(!detalle){
          box(x,8.342,.363,paso,8.959,.644,0x465763)
          for(let j=0;j<4;j++)for(const t of lados)
            panel(x+t*paso*.249,4.007+2.184*(j+.5),.706,paso*.496,2.163,j===0?0xe5e1cf:0xbfcbda,'espejo')
        }else{
          for(let j=1;j<6;j++)panel(x+(j/6-.5)*paso,8.337,.73,.022,8.777,0x314252)
          for(let j=0;j<7;j++)panel(x,4.028+j*1.459,.731,paso,.033,0x303941)
        }
      }else for(const y of [6.832,11.768])ventana(g,detalle,x,y,paso-.21,1.916,0x5a4637,'cristal',.084,5)
    }
  }
  const L=centro-b,R=centro+b
  const puntos=[[L-.72,.431],[L+.64,.431],[L+1.64,1.18],[R-1.64,1.18],[R-.64,.431],[R+.72,.431]]
  const cara=(a,d,y,h,t,c)=>quad([a[0],y,a[1]+t],[d[0],y,d[1]+t],[d[0],y+h,d[1]+t],[a[0],y+h,a[1]+t],c)
  if(!detalle){
    for(const x of [L,R])box(x,6.51,.36,.389,13,.728,0x9f8764)
    panel(centro,1.858,.041,2*b-.172,3.458,0x292321)
    panel(centro,1.816,.051,b*1.28,2.627,0xaa9e7a,'cristal')
    panel(centro,2.151,.059,b*.671,1.781,0xf3d3a2,'visillo')
    for(const s of lados){
      quad([centro+s*(b-.183),.127,.312],[centro+s*b*.443,.721,.083],[centro+s*b*.443,2.797,.083],[centro+s*(b-.183),3.53,.312],0xceb18a)
      for(let i=0;i<3;i++)box(centro+s*b*(.536+i*.181),1.774,.112+i*.076,.139,2.236+.396*i,.163,0xb59a77)
    }
    quad([L+.172,.13,.326],[R-.172,.13,.326],[centro+b*.446,.732,.09],[centro-b*.446,.732,.09],0x9a7763)
    quad([L+.172,3.527,.323],[R-.172,3.527,.323],[centro+b*.446,2.757,.09],[centro-b*.446,2.757,.09],0xe4c49b)
    box(centro,3.818,.317,b*2,.587,.714,granate)
    for(const y of [4.212,8.728]) {
      box(centro,y,.491,2*b+.745,.192,1.197,0xab6d58)
      panel(centro,y+1.84,.128,b*1.88,3.63,0xf9d6b4,'cristal')
      const nivel=y>8
      for(let i=0;i<puntos.length-1;i++){
        const a=puntos[i],d=puntos[i+1]
        cara(a,d,y-.263,.477,0,granate)
        cara(a,d,y+.212,nivel?.72:1.069,-.083,0xbe795a)
        cara(a,d,y+(nivel?.929:1.275),.081,.006,0xd8ae86)
        if(nivel){
          cara(a,d,y+1.012,2.918,-.102,0x415c6d)
          cara(a,d,y+3.924,.667,0,granate)
          quad([a[0],y-.295,a[1]],[d[0],y-.295,d[1]],[d[0],y-.584,d[1]+.716],[a[0],y-.584,a[1]+.716],0xc58c40)
          cara(a,d,y-.647,.075,.713,hierro)
        }
      }
    }
    ladrillo(L+1.64,2*b-3.28,4.427,1.041,1.102)
    for(const x of [L+.014,R-.014])for(let i=0;i<3;i++)panel(x,4.958+3.264*i,.753,.456,3.209,0xccc8c4,'espejo')
  }else{
    label('COLEGIO NACIONAL JUAN MISAEL SARACHO',centro,3.785,.699,6.463,.216,0xf2c379)
    label('941',centro,3.585,.699,.36,.101,0xdbae57)
    rejas(g,centro,3.161,.631,b*2-.333,.678,0x302824)
    for(const s of lados){
      for(let i=0;i<26;i++){
        const x=i/26*(b-.136),h=2.181+.56*x/(b-.136)
        panel(centro+x*s,.182+h/2,.618,.034,h,0x292321)
      }
      line(centro,2.347,centro+s*(b-.168),2.903,.635,.061,hierro)
      line(centro,.149,centro+s*.891,2.237,.661,.17,0xc8322a)
      box(centro+s*.748,2.151,.663,.546,.191,.073,granate)
      ring(centro+s*1.779,4.967,1.124,.222,.276,.052,0x494341)
      for(let i=1;i<4;i++)panel(centro+s*i*.835,11.171,1.097,.051,2.904,0x403934)
    }
    panel(centro,1.404,.67,1.057,.176,granate)
    panel(centro,4.969,1.186,.604,.812,0xc64435)
    label('M',centro,5.015,1.193,.526,.466,0x29241d)
    label('SARACHO',centro,4.657,1.193,.482,.079,0x29241d)
    box(centro,4.267,1.216,.171,.141,.338,0xe7ddce)
    // El cóndor y las plumas del remate se leen de perfil desde Montesinos.
    for(const s of lados){
      const ala=(x,y,d)=>[centro+x*s,H+y,d]
      quad(ala(0,-.633,1.177),ala(.157,.073,1.12),ala(1.28,1.116,1.225),ala(1.257,.297,1.432),bronce)
      for(let i=0;i<5;i++) {
        const y=1.184-.186*i
        quad(ala(.88,y-.475,1.3),ala(1.04,y-.106,1.267),ala(2.04-i*.045,y+.081,1.43),ala(1.73,y-.113,1.53),i%2?0x78512d:bronce)
      }
    }
    box(centro,H-.478,1.337,.409,1.085,.344,0x795530)
    box(centro,H+.174,1.524,.281,.27,.497,0xcaa466)
  }
}

function boston(g,detalle){
  const {W,H,box,band,quad,line,label,panel}=g
  const a=W*.511
  if(!detalle){
    zocalo(g,1.169,0x49423d,'baldosa')
    panel(W/2,1.319,.016,W,.113,cal)
    for(const y of [2.164,3.091,5.01,H-.983])panel(W/2,y,.017,W,.027,cal)
    band(4.018,.138,.222,cal)
    for(const s of lados){
      const x=a+s*.819
      box(x,1.799,.195,.211,3.176,.383,cal)
      for(const y of [1.369,3.34])box(x,y,.216,.337,.135,.423,cal)
      box(x,.692,.202,.476,1.211,.412,0x423b38)
    }
    quad([a-1.388,3.395,.361],[a+1.388,3.395,.361],[a,4.034,.361],[a,4.034,.361],cal)
    for(const s of lados)line(a+s*1.37,3.394,a,4.073,.423,.129,0xa8633c)
    for(let k=0;k<6;k++)box(a+(k-2.5)*.221,.154,.182,.219,.123,.395,k%2?0xbc8e4c:0x264275)
    panel(.798*W,3.524,.141,W*.183,.624,0x346b87)
  }else{
    label('1159',a,3.607,.411,.549,.14,nogal)
    label('gacel',W*.801,3.536,.18,W*.137,.284,cal)
    const x=W*.362
    banderola(g,x,5.072,'GRAN BOSTÓN','naranja',false,2.452)
    banderola(g,x,6.734,'RESIDENCIAL','naranja',true,1.451,2.403)
    for(const s of lados)line(a+s*.817,1.477,a+s*.817,3.242,.399,.043,0xaa9b81)
  }
  for(let j=0;j<3;j++){
    const x=W*(j+.5)/3
    ventana(g,detalle,x,5.66,1.723,1.79,cal,'visillo',.088,6)
    if(detalle){
      g.arch(x,6.232,.194,.847,.274,.063,cal,null,10,.034)
      for(const y of [5.096,5.466,5.893])panel(x,y,.177,1.738,.033,cal)
    }
  }
  plantaBaja(g,detalle,g.p.locales,3.174)
  alero(g,detalle,0xe0d5b8)
}

function pintados(g,detalle) {
  const {W,H,p,panel,box,label,frame}=g
  const fotos=p.locales.some(q=>/FOTO|COLOR/.test(q.nombre))
  const imprenta=p.locales.some(q=>/IMPRENTA|OFFSET/.test(q.nombre))
  const n=p.locales.length, b=W/n
  if(!detalle) {
    zocalo(g,.661,0xb28d64)
    g.band(H-.137,.183,.236,0xcdbfa8)
  }
  for(const [i,k] of p.locales.entries()){
    const x=b*(i+.5), letras=fotos?0x273858:0x992e26
    const hueco=b*(i===2?.37:.576)
    if(!detalle){
      panel(x,1.543,.028,hueco+.118,2.815,0x43312a)
      panel(x,1.548,.046,hueco,2.758,0xefdecf,k.material)
      panel(x,2.709,.062,hueco,.42,0xc6b5a1,'cortinaMetal')
      const color=fotos?[0xd2ac62,0xc28036,0xe5d7bb,0x554539,0xa7a492][i%5]:0xefe3d1
      if(k.nombre)panel(x,3.397,.042,b-.213,.911,color)
    }else{
      frame(x,1.522,.113,hueco,2.753,0x956438,.066,.159)
      if(k.nombre) {
        const tinta=fotos&&i===3?0xafd758:letras
        label(k.nombre,x,3.533,.068,b-.414,.32,tinta)
        label(fotos?'AL INSTANTE':imprenta?'OFFSET':'DOBLES Y TRIPLES',x,3.175,.068,b*.728,.231,fotos?cal:0x423d36)
        if(k.bandera)banderola(g,x+b*.39,3.116,k.bandera,k.tinta)
      }
      for(const s of lados){
        const x0=x+s*(b+hueco)/4
        if(i===2 || (i===0 && s<0))panel(x0,1.57,.067,b*.173,1.759,0xe5d799,'afiches')
        else {
          const palabra=fotos?'FOTOS':imprenta?'COPIAS':'VIDRIOS'
          for(let j=0;j<palabra.length;j++)label(palabra[j],x0,2.737-j*.252,.061,.262,.213,j%2?letras:0x223f7a)
        }
      }
      if(i!==2) {
        box(x-hueco*.224,.754,.354,hueco*.461,1.281,.539,0x875732)
        panel(x-hueco*.224,.746,.631,hueco*.43,1.177,0xffefdf,'afiches')
      }
    }
  }
}

function esquinaVerde(g,detalle) {
  const {W,H,p,panel,band,box}=g
  const n=Math.max(1,Math.round(W/4.11)),b=W/n
  if(!detalle) {
    zocalo(g,1.182,0x709480,'estuco')
    band(1.391,.092,.146,cal)
    band(H-.17,.161,.154,cal)
  }
  for(let i=0;i<n;i++){
    if(i===1 && !p.ochava) {
      if(!detalle)panel((i+.5)*b,1.719,.048,b*.715,3.126,0x538564,'porton')
      else box((i+.5)*b,3.334,.109,b*.782,.187,.244,cal)
    }else {
      ventana(g,detalle,(i+.5)*b,2.434,b*.848,1.452,cal,'verde',.067,5)
      if(detalle)rejas(g,(i+.5)*b,2.43,.172,b*.836,1.489,0x355c42)
    }
  }
}
function escorpions(g,detalle){
  const {W,H,panel,band,label,box}=g
  const b=W/5
  if(!detalle) {
    zocalo(g,.839,0x999383,'estuco')
    band(H-.075,.122,.161,cal)
    panel(b*4.386,3.57,.054,b*1.144,.989,0xeebb4a)
  }else{
    label('VIDRIERÍA',b*4.386,3.789,.074,b*.842,.239,0x272e28)
    label('SCORPIONS',b*4.386,3.364,.074,b*1.083,.361,0x272e28)
  }
  for(let j=0;j<5;j++){
    const x=b*(j+.5)
    if(j%2){
      ventana(g,detalle,x,1.947,1.027,1.948,nogal,'cristal',.037)
      if(detalle)panel(x,1.478,.085,.797,.697,0xd9865b,'afiches')
    }else if(!detalle){
      panel(x,1.595,.044,1.394,2.833,0xe7d9cd,['libros','madera','ferreteria'][j/2])
      panel(x,2.787,.065,1.332,.361,0xb3917f,'cristal')
    }else{
      g.frame(x,1.594,.144,1.406,2.841,0xe8dec6,.054,.127)
      box(x,2.571,.083,1.39,.063,.109,nogal)
    }
    if(detalle && j===4)for(const s of lados){
      panel(x+.936*s,1.683,.062,.339,2.586,0x487480)
      for(const [i,c] of [...'VIDRIOS'].entries())label(c,x+.942*s,2.753-.335*i,.084,.247,.255,0xe5ac3d)
      box(x+.954*s,.801,.414,.161,1.19,.758,0x866342)
      panel(x+.954*s,.81,.806,.157,1.18,cal,'espejo')
    }
  }
}

// Arenales, 5843. Tres miradores facetados independientes. Las molduras
// de la crujía de la derecha se quiebran en la dirección contraria.
function arenales(g,detalle){
  const {W,H,box,panel,quad,round}=g
  entradaArenales(g,detalle)
  const y0=4.081,h=(H-y0)/6
  const modulos=[[.03,.287],[.314,.64],[.654,.986]]
  if(!detalle) {
    zocalo(g,3.881,0xeac6ae,'baldosa')
    g.band(3.978,.29,.796,0xd8a29b)
    g.band(H-.058,.178,.923,cal)
  }else {
    banderola(g,W*.311,6.086,'ARENALES','marino',true)
    seto(g,.042*W,.079*W,.313,2.563)
    seto(g,.209*W,.251*W,.313,2.739)
  }
  for(let j=0;j<6;j++){
    const y=y0+j*h
    for(const [i,mod] of modulos.entries()){
      const l=W*mod[0],r=W*mod[1], b=r-l
      if(!j&&i===1){
        balcon(g,detalle,(l+r)/2,y,b,cal,true,.967)
        ventana(g,detalle,(l+r)/2,y+h*.496,b*.793,h*.763,nogal,'cortina')
        continue
      }
      const a=l+(i===0?.456:i===1?.883:b*.412),c=r-(i===0?.467:i===1?.062:b*.328)
      const puntos=i===2?[[l,.281],[l+b*.359,.281],[l+b*.5,.936],[l+b*.639,.281],[r,.281]]
        :[[l,.196],[a,.915],[c,.915],[r,.176]]
      const filo=i===2?0xbb786f:0xe9bfb6
      for(let k=0;k<puntos.length-1;k++){
        const [x,d]=puntos[k],[X,D]=puntos[k+1]
        const tira=(y0,y1,t,col)=>quad([x,y0,d+t],[X,y0,D+t],[X,y1,D+t],[x,y1,d+t],col)
        if(!detalle) {
          tira(y,y+.696,0,cal)
          tira(y+.631,y+.771,.058,filo)
          tira(y+h-.201,y+h,0,cal)
          if(i===2)g.plano(x,d,X,D).panel(Math.hypot(X-x,D-d)/2,y+(h+.584)/2,.013,Math.hypot(X-x,D-d),h-.963,0xd1d0cc,'verde')
          else if(k===1)panel((x+X)/2,y+(h+.584)/2,d,X-x,h-.963,0xebe0ce,'cortina')
          else tira(y+.726,y+h-.188,-.014,i===2?0x63534f:0x73756c)
          quad([x,y,0],[X,y,0],[X,y,D],[x,y,d],cal)
          quad([x,y+h,0],[X,y+h,0],[X,y+h,D],[x,y+h,d],cal)
        }else{
          for(let m=0;m<3;m++)box(x+(X-x)*m/3,y+h/2+.276,d+(D-d)*m/3+.024,.043,h-.882,.041,nogal)
          tira(y+h*.795,y+h*.795+.041,.017,nogal)
        }
      }
      if(detalle && i===0)for(const x of [a+.053,c-.053]) {
        round(x,y+.778,y+h-.316,1.034,.074,cal)
        for(let k=0;k<3;k++)box(x,y+h-.226-k*.103,1.027,.202+k*.041,.113,.235,cal)
      }
    }
  }
}

// El costado de Campero tiene calamina roja continua. Las lonas quedan
// a alturas distintas según el puesto. Los géneros y los cajones asoman
// por debajo de la tela y por los espacios entre dos toldos.
function campero(g,detalle) {
  const {W,H,p,w,r,box,quad,panel}=g
  const b=W/Math.round(W/3.062), offset=p.lonas==='rojas'?0:p.lonas==='blancas'?1:2
  const telas=[[0xd25453,0xc85663,0xdc8b80,0xeecec2],[0xeae3db,0xdfdaca,0xfff7ef,0xdee5ef],[0x356093,0xe2d9ce,0xc14e49,0xf1e1c8]][offset]
  const objetos=[0x94643e,0x617d37,0xb63d2f,0xeabb49,0xa15336,0xedcf98,0x9bad53]
  if(!detalle) {
    box(W/2,H+.025,-3.693,W,.134,7.47,0x887875)
    box(W/2,H+.139,.164,W,.072,1.917,0xaa4339,.206)
    box(W/2,H+.004,1.062,W,.087,.151,0x933c31)
    box(W/2,H+.763,-.636,W,.044,.058,0xcabaa9)
  }else for(let x=.08;x<W;x+=.157)box(x,H+.177,.16,.035,.033,1.929,0xbb6653,.206)
  if(p.rubros)return puestosCampero(g,detalle)
  for(let i=0;i<Math.round(W/b);i++){
    const x=b*(i+.5), id=(w.seed+i*31)>>>0
    const color=telas[id%4]
    const abierto=i===6&&offset===2 || i===4&&offset===1
    if(!detalle) {
      panel(x,H*.5,.019,b-.095,H-.093,0xe4d6be,'cortinaMetal')
      panel(x,1.264,.039,b-.227,2.284,0xe3d3be,abierto?'malla':offset===0?'frutas':i%3?'telas':'abarrotes')
      box(x-b*.491,1.764,.109,.099,3.476,.273,0xbba98e)
      box(x-b*.49,3.937,-.637,.046,.862,.046,0xd9c9b6)
      if(!abierto){
        box(x,.427,.454,b*.843,.734,.761,id%2?0x986440:0x657594)
        panel(x,.459,.841,b*.828,.627,0xfaefe0,i%2?'telas':'frutas')
        box(x,.807,.465,b*.913,.079,.849,0x78523e)
      }
    }
    const vuelo=offset===0?1.251:1.109
    const y=offset===0?2.42:2.957
    if(abierto) {
      if(detalle)g.label('MERCADO CAMPERO',x,2.961,.041,b-.15,.214,0x3a3732)
      continue
    }
    const fin=offset===0?.86+.423*r():1.007+r()*.731
    const perfil=k=>{
      const a=k/6, seno=Math.sin(Math.PI*a)
      const X=x+(a-.5)*(b-.069)
      const f=.074*seno+.039*Math.sin(a*7+id)
      return [[X,2.936,.146],[X,y-f,vuelo],[X+(a-.411)*.054,fin-.167*seno+.159*f,vuelo+.135+f]]
    }
    if(!detalle) {
      for(let k=0;k<6;k++){
        const a=perfil(k),q=perfil(k+1)
        quad(a[0],q[0],q[1],a[1],color)
        quad(a[1],q[1],q[2],a[2],color)
        quad([a[2][0],a[2][1]-.038,a[2][2]],a[2],q[2],[q[2][0],q[2][1]-.038,q[2][2]],0xc8aca2)
      }
    }else {
      box(x-b/2+.068,1.328,vuelo-.026,.043,2.587,.043,0x5d514c)
      box(x,y,vuelo,b,.039,.048,0x5d514c)
      for(let k=0;k<3;k++){
        const X=x+(k-1)*b*.282
        const c=objetos[(i+k*3)%objetos.length]
        box(X,.322,1.014,b*.264,.381,.517,0x966039)
        panel(X,.291,1.281,b*.253,.317,0xd0aa8f,i%2?'lona':'frutas')
        for(let j=0;j<4;j++)box(X+(j-1.5)*.158,.568+.096*r(),.99,.164,.194+r()*.12,.322,c,r()*.301)
      }
    }
  }
}

function galaxia(g,detalle){
  const {W,H,box,panel,band,quad,label}=g
  const azul=0x1e405d, antracita=0x284455, oro=0xd7b078, crema=0xece2cd
  const h=(H-3.626)/9
  baseGalaxia(g,detalle)
  if(!detalle) {
    band(3.565,.156,.779,antracita)
    band(H-.13,.225,.734,crema)
    // La medianera mira a Bolívar y se lee casi completa por encima de
    // Rexcell. El nombre grande en el costado es independiente del acceso.
    box(.053,H/2,-3.57,.243,H,7.004,crema)
    box(W*.288,H/2,.132,W*.166,H,.276,antracita)
    box(W*.51,H*.5+1.832,.353,.69,H-3.572,.738,azul)
  }
  for(let i=0;i<9;i++){
    const y=3.626+i*h
    miradorCurvo(g,detalle,.04,W*.248,y,h,1.459,crema,'espejo',i?.667:.94)
    miradorCurvo(g,detalle,W*.363,W*.526,y,h,1.218,azul,'espejo',1)
    if(i<2)miradorCurvo(g,detalle,W*.54,W*.805,y,h,1.133,azul,'espejo',.937)
    if(!detalle){
      panel(W*.309,y+h*.5,.309,W*.107,h-.014,0xa4998d,'azulejos')
      for(const [u,v] of [[.546,.788],[.805,1]]){
        if(i<2&&u<.8)continue
        const d=u<.8?.763:.366
        box(W*(u+v)/2,y+h*.499,d/2,W*(v-u),h,d,crema)
        panel(W*(u+v)/2,y+h*.562,d+.015,W*(v-u)-.117,h*.657,0xcbdbe5,'espejo')
        box(W*(u+v)/2,y+h*.206,d,W*(v-u)+.067,.146,.295,antracita)
        for(let k=0;k<4;k++)panel(W*(u+(v-u)*k/4),y+h*.553,d+.036,.059,h*.685,antracita)
      }
    } else {
      for(const x of [.249,.366,.534,.801,.993])box(W*x,y+h*.5,.221,.089,h,.497,azul)
      for(let k=0;k<3;k++)box(-.073,y+h/2,-1.03-k*2.34,.018,h-.047,2.319,crema)
    }
  }
  if(detalle){
    const vertical=(word,x,y,dy,d,c,turn=0)=>{
      for(const [i,ch] of [...word].entries())label(ch,x,y-dy*i,d,dy*.847,dy*.793,c,turn)
    }
    vertical('GRAN GALAXIA',-.097,30.742,1.961,-4.035,0x183b5c,Math.PI/2)
    vertical('HOTEL',-.1,30.312,2.854,-1.653,0x1f4668,Math.PI/2)
    vertical('GRAN GALAXIA',W*.31,24.597,1.671,.355,oro)
    banderola(g,W*.731,5.16,'ZENS','negro',false,2.195)
    label('1582',W*.107,3.2,.332,1.139,.23,oro)
    for(let i=0;i<3;i++) {
      box(W*.811,15.4+i*h,.982,.053,.076,1.739,0xb7a381)
      g.flag(W*.811,14.989+i*h,1.779,1.22,.78,i===1?[0xad2425,0xe9bd29,0x16815a]:[0xa92b2e])
    }
  }
}

function universo(g,detalle){
  const {W,H,band}=g,n=Math.round(W/4.029),b=W/n
  if(!detalle)band(H-.587,.163,.303,0xe6c58e)
  for(let j=0;j<n;j++)ventana(g,detalle,b*(j+.5),H*.695,1.213,1.991,nogal,'visillo',.029,2)
  bajosUniverso(g,detalle,b,n,Math.floor(n*.472),rejas)
  alero(g,detalle,nogal)
}

function torreMurguia(g,detalle) {
  const {W,H,p,panel,box,band}=g
  const ochava=p.ochava, alto=(H-3.984)/8, oro=0xd79b54
  bajosTorreMurguia(g,detalle)
  if(!detalle){
    band(3.728,.538,.669,cal)
    band(H-.168,.275,.668,oro)
  }
  for(let i=0;i<8;i++){
    const y=3.984+i*alto
    if(ochava)miradorCurvo(g,detalle,.163,W-.163,y,alto,.746,0x725339,'cortina',1)
    else if(!detalle){
      const n=Math.ceil(W/3.154)
      for(let j=0;j<n;j++)panel((j+.5)*W/n,y+alto*.57,.318,W/n-.037,alto*.669,0xe0edff,'espejo')
      band(y+.244,.651,.511,cal)
      band(y+alto-.117,.242,.511,cal)
    }
    if(detalle && !ochava)for(let x=1.097;x<W;x+=.863)panel(x,y+alto*.57,.352,.053,alto*.697,0x374d60)
  }
  if(!detalle)for(const s of lados)box(W/2+s*(W/2-.151),H/2+1.927,.312,.328,H-3.776,.792,oro)
}

export const edificiosPagador={
  escuela,cercaColegio,jardin,fortaleza,correas,talleresHerrera:construccion,construccion,
  ...repuestosPagador,...puertasPagador,...miradoresPagador,
  ...esquinasHerreraPagador,...cristoVienePagador,
  ...talleresPagador,...ferreteriasPagador,...comercialPagador,
  ...imprentasPagador,...vidrieriasPagador,...fachadasArenales,...fotosPagador,
  ...laboratoriosPagador,...galeriasPagador,...casasMurguiaPagador,...alzadosPiazza,
  bancoUnion,saracho,torreCaro,boston,pintados,esquinaVerde,escorpions,arenales,
  campero,galaxia,universo,torreMurguia,giroMurguia:torreMurguia
}
