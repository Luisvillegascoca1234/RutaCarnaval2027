import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, zocalo, vano, garabato } from './potosiNorteCasas'

// Recreación original para la tapia violeta de Potosí. Dos animales del
// altiplano enmarcan las letras. Todo es pintura en el plano de la pared.
function mural(g,a,b) {
  const {line,quad}=g
  const oscuro=0x3a3346,gris=0x8d8890,luz=0xcdc4bd
  function ovalo(x,y,rx,ry,color,d,giro=0) {
    const u=Math.cos(giro),v=Math.sin(giro)
    const p=t=>[x+u*rx*Math.cos(t)-v*ry*Math.sin(t),y+v*rx*Math.cos(t)+u*ry*Math.sin(t),d]
    for(let j=0;j<12;j++)quad([x,y,d],p(Math.PI*j/6),p(Math.PI*(j+1)/6),[x,y,d],color)
  }
  function trazo(puntos,d,ancho,color){
    for(let i=1;i<puntos.length;i++)line(...puntos[i-1],...puntos[i],d,ancho,color)
  }
  const x=a+1.55,y=1.36
  ovalo(x,y,.85,.949,oscuro,.053,-.29)
  ovalo(x-.07,y+.14,.767,.83,gris,.054,-.28)
  ovalo(x+.246,y-.114,.601,.77,oscuro,.055)
  for(let i=0;i<7;i++){
    const h=(i-3)*.204,r=.795*Math.sqrt(1-h*h)
    const curva=[[x-r-.07,y+h+.26],[x-.489,y+h+.059],[x+.13,y+h-.145]]
    trazo(curva,.056,.084,oscuro)
    trazo(curva,.057,.029,luz)
  }
  ovalo(x+.283,2.192,.247,.411,oscuro,.058,.285)
  ovalo(x+.48,2.04,.474,.238,gris,.059,-.28)
  ovalo(x+.814,1.909,.127,.107,oscuro,.060)
  ovalo(x+.48,2.074,.059,.07,oscuro,.061)
  ovalo(x+.491,2.096,.021,.018,cal,.062)
  trazo([[x+.25,.788],[x+1.354,1.545]],.061,.127,oscuro)
  ovalo(x+.39,.884,.421,.264,0xb38667,.062,.404)
  ovalo(x+.49,.92,.124,.106,oscuro,.063)
  trazo([[x+.198,.744],[x+1.417,1.584]],.064,.026,0xf0d589)
  for(let i=0;i<3;i++)line(x+1.212+i*.074,1.607+i*.05,x+1.346+i*.074,1.388+i*.05,.065,.035,oscuro)
  const x2=b-1.891
  for(const [r,color,d] of [[.159,oscuro,.053],[.09,0xe3a892,.054]])trazo([[x2-.317,.45],[x2+.658,.434],[x2+1.066,.624],[x2+.86,1.087],[x2+1.305,1.353]],d,r,color)
  ovalo(x2,.946,.654,.802,oscuro,.055,.159)
  ovalo(x2-.063,1.056,.541,.631,gris,.056,.199)
  ovalo(x2-.294,1.049,.31,.501,luz,.057,.439)
  for(const t of lados){
    ovalo(x2-.121+t*.196,2.11,.156,.428,oscuro,.056,t*-.39)
    ovalo(x2-.121+t*.196,2.105,.073,.338,0xd49791,.057,t*-.39)
  }
  ovalo(x2-.191,1.739,.532,.404,gris,.058,.182)
  ovalo(x2-.594,1.631,.338,.191,luz,.059)
  ovalo(x2-.891,1.689,.086,.069,oscuro,.06)
  ovalo(x2-.454,1.823,.084,.079,oscuro,.061)
  ovalo(x2-.479,1.856,.03,.029,cal,.062)
  for(let i=0;i<3;i++)line(x2-.641,1.612,x2-1.204,1.487+.11*i,.062,.018,oscuro)
  // Letras quebradas, perfiles desplazados y luces pintadas a pincel.
  const o=[[.02,.14],[.19,.72],[.46,.95],[.91,.82],[.869,.285],[.367,0],[.02,.14]]
  const r=[[.046,0],[.174,.858],[.814,1],[.944,.692],[.15,.464],[1,-.076]]
  const u=[[.121,.964],[0,.184],[.318,.045],[.847,.316],[1,1.07]]
  const ancho=(b-a-6.713)/5
  for(const [i,letra] of [o,r,u,r,o].entries()){
    const base=a+3.254+i*ancho,alto=1.247+i%2*.231
    const pts=letra.map(([s,t])=>[base+ancho*(s+.16*t),.838+t*alto])
    trazo(pts,.056,.344,oscuro)
    trazo(pts,.057,.218,0x2b6b64)
    trazo(pts.map(([x,y])=>[x-.035,y+.051]),.058,.069,0x6db2a1)
    line(base+.123,.915,base+.021,.339+.071*i,.059,.032,0x286761)
  }
}

// Una misma casa aparece sobre la tapia de Lira y desde Potosí.
// Los faldones convergen en la cumbrera de la casa exenta.
function jardinQuirquincho(g,detalle) {
  const {W,H,plano,panel,box,quad}=g
  const puerta=W*.438, inicio=puerta+.443
  const x1=2.85, x2=puerta-1.025, d1=-4.63, d2=-18.55
  if(!detalle){
    panel((inicio+W)/2,H/2,.025,W-inicio,H,0x985e82,'estuco')
    box(W/2,H-.019,.057,W,.119,.281,0xb0967c)
    box(puerta,H+.07,.213,1.742,.083,1.009,0xe1dcca,.256)
    panel(puerta,1.342,.052,.847,2.409,0x847e75,'metal')
    box(puerta*.497,.236,.025,puerta,.243,.071,0x96876c)
    box((x1+x2)/2,3.784,(d1+d2)/2,x2-x1,7.568,d1-d2,0xa99b89)
    const x=(x1+x2)/2
    const a=[x1-.552,7.532,d1+.612], b=[x2+.552,7.532,d1+.612]
    const c=[x2+.552,7.532,d2-.606], e=[x1-.552,7.532,d2-.606]
    const r=[x,9.102,d1-3.71],s=[x,9.102,d2+3.782]
    quad(a,b,r,r,0xc2775d)
    quad(b,c,s,r,0xb16756)
    quad(c,e,s,s,0xc57964)
    quad(e,a,r,s,0xce8165)
    box(x,9.125,(s[2]+r[2])/2,.167,.178,r[2]-s[2],0x944835)
    box(x1+1.86,8.733,d1-3.31,.29,1.191,.294,0x827362)
    box(x1+1.86,9.356,d1-3.31,.513,.098,.526,0x6f6656)
  }else{
    for(let x=puerta-.87;x<puerta+.86;x+=.136)box(x,H+.103,.209,.033,.058,1.046,cal,.256)
    garabato(g,1.451,4.36,1.012,0x746452)
    garabato(g,7.84,10.28,1.255,0x746452)
    mural(g,inicio,W)
    box(2.436,3.526,.129,.039,2.122,.045,0x656868)
    g.flag(2.453,4.437,.157,1.1,.746,[0xbc3932,0xe7b637,0x218361])
  }
  for(const [paño,n] of [[plano(x1,d1,x2,d1),2],[plano(x1,d2,x1,d1),3],[plano(x2,d1,x2,d2),3]]){
    if(!detalle)paño.band(7.467,.183,.557,0x8b513f)
    for(let j=0;j<2;j++)for(let i=0;i<n;i++){
      const x=(i+.5)*paño.W/n,y=2.142+3.469*j
      ventana(paño,detalle,x,y,1.535,1.707,cal,'visillo',.061,2)
      if(!detalle)paño.frame(x,y,.163,1.572,1.771,cal,.163,.187)
    }
  }
}

// La casa verde conserva las líneas de imposta incluso entre las ventanas.
// Los dos vanos centrales se leen como una sola carpintería alargada.
function rayasLira(g,detalle){
  const {W,H,panel,band,box}=g
  if(!detalle){
    zocalo(g,1.378,0xd2ba9f,'azulejos')
    band(H-.121,.193,.367,cal)
    for(let k=0;k<9;k++)band(1.482+.548*k,.049,.047,cal)
    band(3.391,.201,.108,0xa0c3a5)
  }
  vano(g,detalle,W*.244,1.041,2.777,cal,'cochera',0xfff6d8,.065)
  vano(g,detalle,W*.899,W*.168,2.815,cal,'metal',0xfff8e2,.063)
  for(const [i,[x,b]] of [[.106,1.52],[.351,.939],[.517,2.17],[.687,1.021],[.879,1.438]].entries()){
    ventana(g,detalle,x*W,5.042,b,1.243,cal,'cortina',.069,3)
    if(!detalle)for(const s of lados)panel(x*W+s*(b/2+.166),5.044,.058,.341,1.272,0x526f69,'metal')
    if(i===4)continue
    ventana(g,detalle,x*W,2.234,b,1.393,cal,'cortina',.072,3)
    if(detalle)rejas(g,x*W,2.237,.198,b,1.367,0xefe5cf)
  }
  if(detalle){
    box(W*.763,2.177,.126,.334,.56,.092,hierro)
    panel(W*.763,2.192,.177,.291,.266,0xd8c8ae)
    panel(W*.895,2.492,.116,.492,.503,cal)
    g.ring(W*.895,2.497,.127,.181,.181,.033,0xbd393d,16)
    g.line(W*.895-.126,2.623,W*.895+.126,2.373,.132,.031,0xbd393d)
  }
}

function huariLira(g,detalle){
  const {W,H,box,band,panel,label,line}=g
  if(!detalle){
    zocalo(g,.715,0x918168)
    band(H-.227,.32,.145,cal)
  }else{
    const x=W*.154
    // Rótulo pintado sobre el muro, sin caja de luz.
    const camino=[[0,-.59],[.652,.041],[.041,.704],[-.602,.114],[-.043,-.476],[.376,.04],[0,.448],[-.314,.08],[.017,-.188],[.162,.023]]
    for(let i=1;i<camino.length;i++)line(x+camino[i-1][0],2.956+camino[i-1][1],x+camino[i][0],2.956+camino[i][1],.036,.064,0xd1bd78)
    label('HUARI',W*.288,3.033,.043,W*.214,.669,0xe5a49f)
    label('Pureza de origen',W*.291,2.508,.042,W*.192,.138,0xe4e3d4)
    garabato(g,x-.27,x+1.462,1.354,0xa5aeb0)
    box(W*.512,3.473,.052,.744,1.224,.081,0x242528)
    panel(W*.512,3.526,.098,.629,.896,cal,'afiches')
    box(W*.471,3.936,.447,.071,.69,.893,0xd4ccb5)
    for(const s of lados)label('HUARI',W*.471+.04*s,3.941,.466,.793,.167,0x573732,Math.PI/2*s)
    panel(W*.928,2.213,.035,1.01,.763,cal)
    for(const [k,t] of ['PROHIBIDO','ORINAR','MULTA 50 Bs','GAMO'].entries())label(t,W*.928,2.467-.166*k,.047,.899,.113,k===2?0x183246:0x983c3f)
  }
  vano(g,detalle,W*.498,1.118,2.389,0x433332,'madera',0x9c8c83)
  vano(g,detalle,W*.741,3.02,2.948,0x463537,'cochera',0x765748)
}


// Portones de madera bajo un mirador acristalado. El paño central
// se adelanta en tres caras, con dos franjas de antepecho.
function miradorLira(g,detalle){
  const {W,H,p,box,quad,panel,band}=g
  const maiz=0xb89361, alero=0xe9dfc7
  const niveles=[4.872,7.791]
  if(!detalle){
    box(W*.665,6.376,.35,W*.126,6.708,.7,maiz)
    box(W*.829,6.244,.212,W*.296,6.162,.424,p.color)
    band(3.113,.184,.421,alero)
    // Hastial sobre el dormitorio de la derecha.
    const inicio=W*.702,fin=W-.059,medio=(inicio+fin)/2
    quad([inicio,H-.57,.429],[fin,H-.57,.429],[medio,H+.291,.429],[medio,H+.291,.429],p.color)
    for(const x of [inicio,fin]){
      quad([x,H-.557,.677],[medio,H+.303,.677],[medio,H+.303,-2.437],[x,H-.557,-2.437],0xa45a46)
      g.line(x,H-.557,medio,H+.303,.68,.161,alero)
    }
    for(let i=0;i<2;i++){
      panel(W*.664,niveles[i],.71,.333,1.331,0x3a332e)
      box(W*.165,3.678+3.074*i,.12,.989,.187,.284,alero)
    }
  }
  for(const [x,b] of [[.174,.293],[.412,.156],[.551,.08],[.828,.274]]){
    vano(g,detalle,x*W,b*W,2.872,0xa57851,b>.261?'porton':'madera',0xffede0)
    if(detalle)for(let j=1;j<b*W/.55;j++)box(x*W-b*W/2+j*.55,1.46,.104,.071,2.482,.043,0x805038)
  }
  for(const y of niveles) {
    ventana(g,detalle,W*.844,y,W*.207,1.608,hierro,'cortina',.437,4)
    ventana(g,detalle,W*.167,y,W*.263,1.547,hierro,'cristal',.049,4)
    const puntos=[[.306,.05],[.395,.694],[.579,.694],[.624,.338]]
    for(let i=1;i<puntos.length;i++){
      const [u,v]=puntos[i-1], [a,b]=puntos[i]
      const f=g.plano(u*W,v,a*W,b)
      ventana(f,detalle,f.W/2,y,f.W-.079,1.576,hierro,'cortina',.028,i===2?3:1)
      if(!detalle){
        f.box(f.W/2,y-1.323,-.258,f.W+.017,1.03,.568,p.color)
        f.box(f.W/2,y+.962,-.271,f.W+.017,.451,.627,maiz)
      }
    }
  }
}

// Casa de dos alas bajo chapa ondulada, metida en el patio. Se ven los
// hastiales y el oratorio por encima del cerramiento de FERTEL.
function chaletLira(g,detalle){
  const {W,H,panel,box,quad,plano,label}=g
  const muro=0xc59450, chapa=0x737576, nogal=0x443834
  const garage=W*.243, deposito=W*.804
  if(!detalle){
    box((garage+deposito)/2,H/2,-.071,deposito-garage,H,.348,muro)
    box((garage+deposito)/2,.207,.118,deposito-garage,.263,.109,0x443a34)
    box(garage/2,3.188,.341,garage+.187,.146,1.32,chapa,.627)
    panel(garage/2,1.423,.084,garage,2.71,0x574135,'metal')
    panel((deposito+W)/2,1.767,.084,W-deposito,3.39,0x3c5452,'metal')
    panel((deposito+W)/2,2.829,.117,W-deposito,1.043,0x274972)
    for(const [x,b,base] of [[.233,.251,-5.92],[.615,.201,-6.87]]){
      // Dos volúmenes perpendiculares a la calle.
      const c=x*W,B=b*W,h=5.232
      box(c,h/2,base-4.467,B,h,8.93,muro)
      const a=c-B/2-.441,f=c+B/2+.441
      const alto=h+1.946
      quad([a,h,base],[f,h,base],[c,alto,base],[c,alto,base],muro)
      for(const x of [a,f]){
        const l=[x,h-.06,base+.503],r=[c,alto,base+.503]
        quad(l,r,[c,alto,base-8.939],[x,h-.06,base-8.939],chapa)
        g.line(x,h-.067,c,alto,base+.509,.185,cal)
        for(let z=base-8.64;z<=base+.5;z+=.261)g.line(x,h-.048,c,alto+.022,z,.055,0xb7b5a8)
      }
      const paño=plano(c-B/2,base,c+B/2,base)
      paño.box(B/2,5.146,.072,2.176,1.058,.162,cal)
      paño.arch(B/2,4.79,.235,.63,.765,.113,cal,muro)
      paño.lamp(B/2,6.143,.188)
    }
    box(W*.437,2.64,-12.24,W*.551,5.28,7.63,0xc29353)
    box(W*.431,5.512,-9.449,W*.613,.119,2.784,chapa,-.544)
  }else{
    const x=(deposito+W)/2,b=W-deposito
    label('FERTEL',x+.282,2.939,.135,b-.99,.439,cal)
    label('IMPORTACIONES Y REPRESENTACIONES',x+.314,2.491,.135,b-.835,.092,cal)
    g.ring(deposito+.455,2.849,.14,.181,.191,.084,cal)
    label('MADISON',deposito+b*.333,1.83,.118,b*.518,.334,cal)
    label('TELF. 52-40212',deposito+b*.314,1.144,.118,b*.472,.169,cal)
    for(let x=.149;x<garage;x+=.173){
      box(x,1.454,.157,.058,2.706,.083,0x282829)
      box(x,3.23,.302,.05,.077,1.321,0xbabcb6,.627)
    }
    for(let i=0;i<3;i++)for(let k=0;k<28;k++){
      const alto=.253+.16*Math.cos(Math.PI*2*k/28)
      box(garage+(i+k/28)*(deposito-garage)/3,H+alto/2,.016,.027,alto,.04,nogal)
    }
  }
  for(const x of [0,.723*garage,garage,(2*garage+deposito)/3,(garage+2*deposito)/3,deposito,W-.087]){
    const h=x<garage?2.798:4.061
    if(!detalle){
      box(x,h/2,.139,.327,h,.384,cal)
      box(x,h,.137,.401,.092,.47,cal)
      g.round(x,h,h+.186,.139,.135,cal,.064,8)
    }else for(let j=.416;j<h;j+=.484)panel(x,j,.334,.322,.022,0x8f826b)
  }
  for(const [x,d] of [[.233,-5.92],[.615,-6.87]]){
    ventana(g,detalle,W*x,4.154,1.879,1.272,cal,'cristal',d+.346,5)
    if(detalle)rejas(g,W*x,4.154,d+.451,1.882,1.291,cal)
  }
}

function diagonalesLira(g,detalle){
  const {W,H,p,panel,box,line}=g
  const naranja=0xd28554, oscuro=0xa55240
  if(!detalle){
    zocalo(g,.529,0x8b4a3a,'azulejos')
    panel(W*.437,2.671,.017,W*.826,1.616,naranja)
    box(W/2,1.757,-3.804,W,3.514,7.498,p.color)
    box(W*.614,4.79,-3.634,W*.763,3.321,7.744,p.color)
    box(W*.614,H-.068,-3.634,W*.773,.154,7.882,0x9e7965)
    box(W*.118,3.623,-3.796,W*.229,.162,7.483,0x978277)
    box(W*.614,H-.11,.173,W*.798,.271,.674,naranja)
    g.band(3.551,.247,.488,naranja)
    for(let x=.52;x<W;x+=.553)panel(x,3.55,.495,.019,.243,cal)
    for(let x=W*.356;x<W-.7;x+=W*.151)line(x,3.63,x+.681,4.594,.291,.338,naranja)
  }
  for(const [i,x] of [.059,.161,.636].entries()){
    vano(g,detalle,x*W,i===1?W*.127:1.055,2.782,0x603431,'metal',0x823e32)
  }
  for(let j=0;j<2;j++)for(const [i,k] of (j?[.336,.468,.629,.769,.902]:[.352,.502,.74,.886]).entries()){
    const x=k*W,b=i%2===0?1.349:1.887,d=j?.241:.029,y=j?5.139:1.949
    ventana(g,detalle,x,y,b,1.437,hierro,'visillo',d,3)
    if(!detalle){
      for(const s of lados){
        const a=x+s*(b/2+.047)
        box(a,y+.204*s,d+.15,.122,1.196,.312,oscuro)
        line(a,y-.407*s,a-.51*s,y-.841*s,d+.298,.162,oscuro)
      }
      box(x-.221,y-.821,d+.111,b-.37,.124,.21,oscuro)
    }else if(!j)for(let k=0;k<8;k++){
      const a=x+b*(k/7-.5)
      line(a-.149,y-.684,a,y-.411,.283,.029,hierro)
      line(a,y-.411,a,y+.428,.283,.029,hierro)
      line(a,y+.428,a+.149,y+.713,.283,.029,hierro)
    }
  }
}

function verjasLira(g,detalle){
  const {W,H,p,box}=g
  const d=p.retiro,tono=0xb6a48f
  const n=5,b=W/n
  for(let i=0;i<3;i++){
    const x=W*(i+.5)/3
    ventana(g,detalle,x,H-.99,1.368,.889,hierro,'cristal',.039,3)
    if(i!==1)ventana(g,detalle,x,2.242,1.682,1.243,hierro,'visillo',.041,3)
    else vano(g,detalle,x,1.525,2.424,0x645044,'porton')
  }
  if(!detalle)g.band(H-.085,.132,.271,cal)
  for(let i=0;i<=n;i++){
    const x=.117+(W-.234)*i/n
    if(!detalle){
      box(x,1.139,d,.314,2.156,.32,tono)
      box(x,2.238,d,.389,.087,.389,cal)
      if(i<n&&i!==2)g.panel((i+.5)*b,.573,d+.083,b,.912,tono,'piedra')
    }
    if(i===n)continue
    if(detalle)rejas(g,(i+.5)*b,1.566,d+.103,b,1.064,hierro)
    if(!detalle&&i===2)g.panel(W/2,.543,d+.063,b,.959,0x584944,'metal')
  }
}

export const casasLira={jardinQuirquincho,rayasLira,huariLira,miradorLira,chaletLira,diagonalesLira,verjasLira}
