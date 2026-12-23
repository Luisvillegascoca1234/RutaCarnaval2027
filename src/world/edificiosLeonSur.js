import {ventana} from './carpinteria'
import {banderola,plantaBaja} from './localesCentro'

const blanco=0xf2f0e7, metal=0x665e57, plata=0xb9bec0, teja=0xb26851, arena=0xe2d5b9
const cruz=0xc4262c, verde=0x87b035, grafito=0x383336
const lados=[-1,1]

// Los dos edificios de la esquina muestran el ladrillo hueco entre
// las plantas. No continúa por los dinteles de hormigón ni bajo el local.
function entrepisos(g,detalle,base,c) {
  if(detalle)return
  const {W,H,band,panel}=g
  const n=Math.ceil(W/2.44),m=Math.ceil((H-base)/2.3)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
    panel(W*(i+.5)/n,base+(H-base)*(j+.5)/m,.014,W/n,(H-base)/m,c,'ladrillo')
  band(H-.113,.226,.308,arena)
}

function ciemLeon(g,detalle) {
  const {W,box,panel,band,label,p,railing}=g
  const x=W/2
  entrepisos(g,detalle,6.841,0xeeddd5)
  if(!detalle) {
    band(1.711,3.377,.035,blanco)
    panel(x,5.174,.038,W,3.412,0xa79c8c,'cemento')
    for(const y of [3.602,6.741,10.01,13.489])band(y,.173,.143,0xb4a48a)
  }
  if(!p.ochava) {
    if(p.locales.length)plantaBaja(g,detalle,p.locales,3.602)
    const n=Math.max(2,Math.round(W/4.15))
    for(let j=0;j<n;j++)for(let k=0;k<4;k++){
      ventana(g,detalle,W*(j+.5)/n,5.37+k*3.437,W/n*.792,k===0?2.17:1.776,k?0x674133:metal,k%2?'visillo':'cortina',.069,4)
    }
    if(!detalle)band(6.788,.234,.419,arena)
    else railing(x,4.018,.295,W-.4,.959,metal)
    return
  }
  // Tres paños en abanico bajo la tribuna de la esquina.
  for(const [a,b,d,e] of [[0,.278,0,.453],[.278,.722,.453,.453],[.722,1,.453,0]]) {
    const t=g.plano(W*a,d,W*b,e)
    const w=t.W
    const central=a===.278
    if(!detalle) {
      t.band(1.745,3.462,.051,blanco)
      t.panel(w/2,central?1.617:2.101,.068,w-.191,central?2.825:1.826,cruz,'cortinaMetal')
      t.band(3.512,.138,.197,arena)
      t.band(4.027,.961,.161,0x9d9687)
      t.band(4.535,.106,.208,metal)
      t.band(6.719,.201,.509,0xa2988e)
    } else {
      t.label('Coca-Cola',w/2,central?1.564:2.017,.084,w*.803,.254,blanco)
      t.railing(w/2,4.51,.201,w,.744,grafito)
    }
    ventana(t,detalle,w/2,5.589,w-.167,1.893,metal,'cortina',.061,central?4:3)
  }
  if(!detalle) {
    box(x,12.134,.249,W*.458,10.681,.498,teja)
    box(x,17.404,.373,W*.572,.161,.845,arena)
    for(const y of [8.681,12.085,15.528]){
      for(const s of lados)box(x+s*W*.317,y-1.039,.182,W*.146,.671,.461,0xb87758)
      for(const h of [y-1.077,y+1.02])box(x,h,.263,W*.463,.118,.608,arena)
    }
    for(const s of lados)box(x+s*W*.216,12.136,.514,.094,10.354,.184,arena)
    box(x,6.893,.795,W*.755,1.243,.123,0x8fb3d1)
    box(x,4.119,.733,W*.42,1.073,.12,0xb0322a)
    panel(x+W*.114,4.12,.797,W*.197,1.065,0xe2d465)
  }else {
    label('C.I.E.M.',x,7.102,.878,W*.646,.554,0x104375)
    label('CENTRO INTEGRAL DE ESPECIALIDADES MÉDICAS',x,6.631,.881,W*.718,.125,0x183858)
    label('Coca-Cola',x-W*.099,4.082,.81,W*.197,.166,blanco)
    for(const [j,t] of ['SUPER','PANCHO'].entries())label(t,x+W*.113,4.232-j*.237,.813,W*.18,.155,grafito)
  }
  for(const y of [8.681,12.085,15.528]) {
    ventana(g,detalle,x,y,W*.399,1.919,0x764331,'visillo',.524,4)
    for(const s of lados)ventana(g,detalle,x+s*W*.361,y,W*.218,1.861,0x794d3f,'cortina',.046,2)
  }
}

function popularLeon(g,detalle){
  const {W,p,band,box,panel,label}=g
  entrepisos(g,detalle,3.396,0xfff0e5)
  if(!detalle) {
    band(1.746,3.391,.013,0xe4d7cb)
    band(.476,.735,.034,0xa6958a)
    band(3.409,.283,.497,0xc4b8a2)
  }
  const x=W/2
  if(p.ochava) {
    if(!detalle) {
      panel(x,1.658,.051,W*.603,3.03,0xdbd8cc,'botica')
      box(x,3.428,.509,W-.198,.905,.174,blanco)
      for(const s of lados)box(x+s*W*.382,1.604,.122,W*.127,3.202,.249,blanco)
      panel(W*.162,3.482,.611,.464,.15,cruz)
      panel(W*.162,3.482,.612,.144,.473,cruz)
    }else {
      label('FARMACIA',x+.142,3.606,.618,W*.603,.367,cruz)
      label('LA POPULAR',x+.132,3.226,.621,W*.525,.215,0x1d5485)
      for(const s of lados)for(const [j,t] of [...'FARMACIA'].entries())label(t,x+s*W*.382,2.761-j*.288,.251,.219,.203,cruz)
      banderola(g,W*.977,5.414,'FARMACIA','blanco',true)
      banderola(g,W*.952,3.668,'LA POPULAR','azul',false,2.114)
    }
  }else if(p.locales.length)plantaBaja(g,detalle,p.locales,3.47)
  const n=p.ochava?1:Math.max(2,Math.round(W/5.826))
  for(let k=0;k<n;k++){
    const a=W*(k+.5)/n,b=W/n,d=k%2===1?.428:.164
    if(!detalle) {
      box(a,10.429,d/2,b-.103,13.845,d,0xce8467)
      const jn=Math.ceil(b/2.26)
      for(let j=0;j<jn;j++)for(let i=0;i<6;i++)
        panel(a-b/2+(j+.5)*b/jn,4.661+i*2.289,d+.016,(b-.094)/jn,2.292,0xfff1ec,'ladrillo')
      box(a,17.593,d/2,b,.294,d+.619,arena)
    }
    for(let j=0;j<4;j++){
      const y=5.339+j*3.526
      const ancho=b-.49
      ventana(g,detalle,a,y,ancho,j===0?2.617:2.104,j===0?0x84553b:arena,j===0?'oficina':j===2?'visillo':'cortina',d+.042,Math.ceil(ancho/.978))
      if(!detalle)box(a,y+1.195,d+.087,b-.081,.15,.182,arena)
      if(detalle&&j===1)g.railing(a,y-1.005,d+.254,ancho,.816,metal)
    }
  }
}

function arrieta(g,detalle){
  const {W,H,box,panel,label,frame,quad}=g
  // Frente curvo continuo. Las placas de color siguen la misma directriz
  // del vidrio, con juntas en las que se interrumpen los parasoles.
  const d=t=>.071+3.15*t*(1-t)
  const cortes=[0,.058,.175,.279,.433,.487,.612,.747,.806,.925,.955,1]
  const placas=[
    [.058,.279,4.424,6.188,0x96b557],[.279,.433,6.687,9.659,0x1258a5],
    [.487,.747,3.709,9.196,0xe1ded3],[.806,.925,6.576,8.877,0xbc2e3b],
  ]
  for(let i=1;i<cortes.length;i++){
    const l=cortes[i-1],r=cortes[i],m=(l+r)/2
    const t=g.plano(W*l,d(l),W*r,d(r)),a=t.W/2
    if(!detalle) {
      const piedra=l===0||r===1
      t.panel(a,6.622,0,t.W,6.131,piedra?blanco:0x9faeba,piedra?null:m<.442?'oficina':'verde')
      t.band(3.533,.545,.116,blanco,-.104)
      t.band(10.256,1.274,.087,blanco,-.073)
      for(const [a,b,y,h,c] of placas)if(m>a && m<b)
        t.box(t.W/2,(y+h)*.5,.102,t.W+.02,h-y,.179,c)
      for (const y of [3.276,H])quad([l*W,y,.002],[r*W,y,.002],[r*W,y,d(r)],[l*W,y,d(l)],0xd4d1c9)
    } else {
      for(let j=0;j<8;j++){
        const y=3.841+j*.826
        if(!placas.some(([a,b,z,u])=>m>a&&m<b&&y>z&&y<u))
          t.box(a,y,.062,t.W,.054,.123,plata)
      }
      t.panel(.012,6.723,.035,.04,5.779,metal)
      for(const y of [3.681,10.116,10.585])t.panel(a,y,.029,t.W,.017,plata)
    }
  }
  if(!detalle) {
    for(const [a,b,door] of [[.072,.442],[.523,.719,true],[.758,.96]]) {
      const x=(a+b)*W/2,ancho=(b-a)*W,y=door?1.572:1.716
      panel(x,y,.037,ancho,door?2.736:2.435,0xb8c0bf,door?'cristal':'oficina')
      frame(x,y,.115,ancho,door?2.736:2.435,grafito,.061,.106)
      box(x,2.918,.133,ancho,.206,.176,metal)
    }
    box(W*.621,.201,.208,W*.231,.191,.416,grafito)
    panel(W*.258,1.134,.061,W*.361,1.406,0xcfded6)
    panel(W*.796,.846,.074,W*.071,.18,0x9cbb47)
  }else{
    panel(W*.203,1.706,.096,.048,2.369,metal)
    panel(W*.618,1.603,.115,.034,2.69,plata)
    box(W*.643,1.447,.157,.034,.523,.102,plata)
    label('COLEGIO JAUZEL ARRIETA',W*.322,1.294,.081,W*.224,.172,0x175d57)
    label('EDUCACIÓN CON CALIDAD',W*.323,.624,.082,W*.223,.107,0x175d57)
    for(let j=0;j<4;j++)panel(W*.323,1.043-j*.081,.083,W*(.193-j*.008),.018,0x408d76)
    for(let j=0;j<16;j++)panel(W*(.287+j*.0089),5.061,d(.287+j*.0089)+.028,.023,2.418,blanco)
  }
}

function mosaicosSeis(g,detalle) {
  const {W,H,panel,box,p}=g
  plantaBaja(g,detalle,p.locales,3.545)
  const d=.624
  if(!detalle) {
    box(W/2,(3.52+H)/2,d/2,W,H-3.52,d,0xa68f79)
    const n=Math.ceil(W/2.31)
    for(let j=0;j<3;j++)for(let k=0;k<n;k++)
      panel((k+.5)*W/n,3.52+(j+.5)*(H-3.52)/3,d+.013,W/n,(H-3.52)/3,0xc5c2b1,'piedra')
    const tonos=[0xb3bec1,0xe5c38f,0xd2abab,0xc6c1aa,0x87a8bc,0xe5d0cb,0xe6d9bc]
    panel(W*.478,7.444,d+.02,W*.808,5.406,blanco)
    for(let j=0;j<6;j++)for(let k=0;k<11;k++)
      panel((.074+(k+.5)*.808/11)*W,4.742+(j+.5)*.901,d+.028,W*.073-.037,.848,tonos[(j*2+k+k*j)%tonos.length])
  }
  for(const [a,b] of [[.077,.165],[.278,.493],[.631,.881],[.934,.986]])for(const y of [5.571,9.282]) {
    const x=W*(a+b)/2,w=W*(b-a)
    if(!detalle) {
      panel(x,y,d+.053,w,1.803,0xd9dbd6,'oficina')
      box(x,y-.948,d+.091,w+.118,.093,.198,metal)
    }else{
      for(let j=1;j<4;j++)panel(x,y-.901+j*.451,d+.081,w,.059,plata)
      const n=Math.ceil(w/.846)
      for(let j=0;j<=n;j++)panel(W*a+w*j/n,y,d+.079,.046,1.803,blanco)
    }
  }
}

function obraImperio(g,detalle) {
  const {W,box,panel,band,r}=g
  if(!detalle) {
    panel(W/2,1.842,.014,W,3.521,0xb7b2a2,'metal')
    band(.27,.321,.04,0x857367)
    box(W*.296,4.451,-5.132,W*.575,.286,9.783,0x979184)
    box(W*.299,4.19,-.522,W*.58,.332,.478,0x8e8578)
  }
  for(let j=0;j<4;j++){
    const a=W*(.132+j*.26)
    if(!detalle)box(a,2.347,-.762,.414,4.581,.552,0xa09788)
    else for(let i=0;i<6;i++)box(a-.197+i*.076,4.917+r()*.14,-.776,.025,.991+r()*.683,.025,0x694a38)
  }
  if(detalle) {
    for(let j=0;j<13;j++){
      const x=W*(j+.5)/13
      box(x,.27,.043,.042,.236,.048,0x785239)
      panel(x,1.849,.038,.039,3.487,0x817c75)
      for(let k=0;k<2;k++)if(r()>.393)
        panel(x+(k-.5)*.551,1.467+r()*1.553,.045,.452,.278+r()*.46,0xd2cebb,'afiches')
    }
  }
}

function vivaCentro(g,detalle) {
  const {W,H,box,panel,band,label,arch}=g
  const x=W/2
  if(!detalle) {
    band(1.777,3.46,.05,0xdad3be)
    band(3.6,.282,.349,0x736043)
    band(4.023,.504,.168,blanco)
    panel(x,1.768,.059,W*.192,3.201,0x839f9c,'cristal')
    panel(x-.318,1.768,.072,W*.139,3.236,0x181a16)
    for(let k=0;k<3;k++)box(x,.188+.139*k,.294-.079*k,W*.198,.139,.582-.146*k,0x6d776c)
    box(x,3.446,.452,W*.263,.834,.25,0x534638)
    panel(x,3.479,.589,W*.237,.739,0x414229)
    panel(W*.232,2.316,.069,W*.247,2.317,blanco)
    panel(W*.77,2.224,.067,W*.23,2.334,0xc2d5d3,'celulares')
    arch(x,13.267,.902,W*.121,.956,.176,blanco,0x314b4c)
  }else{
    label('VIVA',x,3.435,.608,W*.239,.611,verde)
    label('VIVA',W*.223,2.726,.094,W*.147,.248,verde)
    g.ring(W*.153,1.702,.073,.001,.001,.542,verde,16)
    g.ring(W*.178,1.453,.076,.309,.309,.031,blanco,16)
    label('RECARGAS',W*.727,3.21,.078,W*.107,.119,cruz)
    for(let k=0;k<11;k++)panel(W*.771,1.178+k*.206,.097,W*.23,.038,metal)
  }
  for(const s of lados){
    if(!detalle) {
      box(x+s*W*.12,8.816,.19,.14,10.227,.455,blanco)
      box(x+s*W*.103,1.846,.147,W*.038,3.391,.292,0x7b6747)
      panel(x+s*W*.435,1.791,.079,W*.09,3.236,0xb4a983,'cortinaMetal')
      box(x+s*W*.396,1.786,.173,.174,3.325,.354,0x958158)
      for(let j=0;j<3;j++){
        const a=x+s*W*(.254+j*.04)
        box(a,9.165,.182,W*.024,10.153,.341,0x264955)
        box(a-s*W*.015,9.165,.232,.106,10.156,.499,blanco)
      }
      for(const a of [.169,.406])for(let j=0;j<3;j++) {
        const y=5.865+j*3.276
        panel(x+s*W*a,y,.031,W*.095,2.088,0x686868,'visillo')
        g.frame(x+s*W*a,y,.228,W*.095,2.088,blanco,.129,.215)
      }
      box(x+s*W*.312,H+.217,.017,W*.378,.68,.323,0x868780)
    }else {
      for(let j=0;j<20;j++) {
        const a=x+s*W*(.131+j*.0181)
        for(const y of [4.4,7.653,10.925,14.06])panel(a,y,.059,.023,.694,0xaea89e)
        panel(a,H+.217,.192,.026,.665,plata)
      }
    }
  }
  const cortes=[[.383,.151],[.445,.794],[.5,.898],[.555,.794],[.617,.151]]
  for(let j=1;j<cortes.length;j++){
    const [a,b]=cortes[j-1], [c,d]=cortes[j]
    const t=g.plano(a*W,b,c*W,d)
    if(!detalle) {
      t.panel(t.W/2,8.559,.007,t.W+.004,9.528,j===3?0x669da1:0x9bc8c5,'verde')
      t.panel(.014,8.566,.023,.053,9.511,0x345459)
    }else {
      for(let k=1;k<=9;k++)t.panel(t.W/2,3.817+.964*k,.019,t.W,.035,0x87a7a6)
    }
  }
}

function cafeSeis(g,detalle) {
  const {W,box,panel,label,frame,plano}=g
  plantaBaja(g,detalle,g.p.locales,3.662)
  if(!detalle){
    for(const t of [.025,.233,.651])box(W*t,1.89,.125,.202,3.587,.25,0xa33128)
    panel(W*.427,1.647,.148,W*.327,2.847,0x605457,'cristal')
    panel(W*.5,5.334,.043,W*.96,2.681,0xa9b6b7,'oficina')
    frame(W*.5,5.334,.145,W*.96,2.681,blanco,.136,.12)
    box(W*.507,3.917,.219,W*.335,.957,.251,0x202126)
    panel(W*.506,10.363,.093,W*.252,6.808,0x96adb8,'espejo')
    for(let k=1;k<3;k++)panel(W*(.38+k*.084),10.362,.125,.042,6.808,0x657276)
    for(const [a,b,l,r] of [[.194,.237,.043,.78],[.237,.355,.78,.78],[.355,.379,.78,.043]]) {
      const t=plano(a*W,l,b*W,r)
      for(const y of [8.746,12.091]){
        t.panel(t.W/2,y,.015,t.W,2.859,0x99a1a5,'oficina')
        t.box(t.W/2,y-1.045,.055,t.W,.101,.118,0x5e453b)
        t.box(.013,y,.049,.086,2.895,.092,0x754a39)
      }
    }
    for(const y of [7.083,10.453,13.847]){
      for(const a of [.29,.701]){
        box(W*a,y,.409,W*.175,.367,.846,0xe2d3bb)
        box(W*a,y+.186,.451,W*.181,.075,.941,blanco)
        box(W*a,y+.056,.452,W*.181,.048,.911,0x967657)
      }
      box(W*.862,y,.071,W*.277,.393,.221,blanco)
    }
  }else{
    g.grille(W*.427,1.647,.221,W*.324,2.824,.34,plata)
    label('Wii',W*.481,3.916,.371,W*.147,.511,blanco)
    g.ring(W*.596,3.872,.362,.003,.003,.292,blanco,16)
    panel(W*.586,3.892,.376,.161,.044,grafito)
    panel(W*.586,3.892,.376,.044,.165,grafito)
    for(const s of lados)panel(W*.604,3.884+s*.06,.371,.065,.065,s>0?cruz:verde)
    for(let i=1;i<7;i++)panel(W*.506,6.963+i*.963,.135,W*.252,.044,0x618093)
  }
  for(const y of [8.747,12.086]){
    for(const a of [.105,.883])ventana(g,detalle,W*a,y,W*.149,2.113,0x805141,'visillo',.062,3)
    if(!detalle){
      panel(W*.701,y,.035,W*.127,2.864,0x62564d,'cristal')
      panel(W*.701,y-.909,.773,W*.151,.867,0x588698,'verde')
      box(W*.701,y-.48,.794,W*.152,.062,.068,plata)
    }
  }
}

export const edificiosLeonSur={ciemLeon,popularLeon,arrieta,mosaicosSeis,vivaCentro,cafeSeis,obraImperio}
