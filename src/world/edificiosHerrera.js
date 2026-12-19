import { persianasSanLuis, rodimport } from './pagadorHerrera'
import { plantaBaja } from './localesCentro'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const lados=[-1,1],cal=0xf3efe4,negro=0x383734,rojo=0xb0322d,metal=0x8c8b7e

// El taller se reconoce por la losa de viguetas a la vista. Hay un murete
// de ladrillo sin revocar entre los pilares, sobre los negocios amarillos.
function sanLuis(g,detalle){
  const {W,H,p,panel,box,band,label}=g
  const n=p.ochava?1:Math.round(W/4.269),b=W/n
  if(!detalle){
    band(1.861,3.561,.018,0xd48c30)
    band(H-.129,.258,1.227,0xa49179)
    band(5.559,3.562,.012,0x544943)
    for(let i=0;i<n;i++){
      const x=(i+.5)*b
      panel(x,4.302,.246,b,1.49,0xf9eee2,'ladrillo')
      panel(x,5.683,.147,b,1.213,0x302a27)
      box(x-b*.5+.141,5.431,.334,.261,3.83,.452,0xa29075)
    }
  }else{
    for(let a=.151;a<W;a+=.631)box(a,H-.311,.706,.126,.171,1.551,0x795943)
    for(const k of lados)box(W/2,H-.23,.494+k*.554,W,.247,.185,0x786553)
  }
  if(p.ochava){
    if(!detalle){
      panel(W/2,1.578,.066,W*.528,2.874,0xc9b69f,'cortinaMetal')
      g.frame(W/2,1.597,.155,W*.55,2.913,0xbb7338)
      for(const s of lados)panel(W*(.5+.382*s),1.997,.067,W*.162,1.894,0xd5c3b1,'cortinaMetal')
      box(W/2,3.404,.329,W-.176,.911,.155,cal)
      panel(W/2,3.414,.416,W*.459,.828,0x7eac79)
    }else{
      label('AUTOMOTIVOS',W/2,3.561,.431,W*.427,.147,cal)
      label('FABALS',W/2,3.282,.432,W*.411,.224,0x3b5c45)
      for(const k of lados)label('FELIPE',W*(.5+k*.344),3.413,.435,W*.164,.186,rojo)
    }
  }else if(p.calle==='PAGADOR'){
    persianasSanLuis(g,detalle)
  }else{
    plantaBaja(g,detalle,p.locales,3.533)
  }
}

// Los ventanales giran con la curva de los dos edificios que enmarcan
// Herrera por el este. Cada ventana queda en el plano de su propio vano.
function esquinaHerrera(g,detalle){
  const {W,H,p,panel,band,label,box,quad,plano}=g
  const dorada=p.estilo==='doradaHerrera'
  const n=p.ochava?2:Math.max(2,Math.round(W/4.367)),b=W/n
  const pares=dorada?2:1
  const color=p.color,d=i=>p.ochava?.414+.864*Math.sin(i*Math.PI/n):.414
  const alto=(H-3.502)/pares
  if(!detalle){
    band(1.799,3.42,.021,dorada?0xddd6c6:cal)
    if(!dorada)band(.384,.522,.044,0x4d5253)
  }
  for(let i=0;i<n;i++){
    const f=plano(i*b,d(i),(i+1)*b,d(i+1))
    const B=f.W
    if(!detalle){
      f.panel(B/2,(H+3.477)/2,.012,B+.014,H-3.477,color,'cemento')
      for(const h of [3.483,H])quad([i*b,h,0],[i*b,h,d(i)],[(i+1)*b,h,d(i+1)],[(i+1)*b,h,0],color)
      f.band(H-.065,.13,.191,cal)
      if(dorada){
        for(const s of lados)f.box(B*(.5+s*.45),(H+4.138)/2,.091,.134,H-4.13,.199,cal)
      }
    }
    for(let j=0;j<pares;j++){
      const y=3.549+alto*(j+.531)
      ventana(f,detalle,B*.5,y,B*.733,alto*.558,dorada?cal:0x686f69,'visillo',.04,4)
      if(dorada && detalle)f.frame(B/2,y+.019,.257,B*.382,alto*.571,cal,.061,.207)
    }
  }
  if(!p.ochava){
    if(dorada&&p.calle==='PAGADOR')return rodimport(g,detalle)
    plantaBaja(g,detalle,p.locales,3.38)
    return
  }
  if(!detalle){
    panel(W/2,1.542,.085,W*.542,2.747,cal,dorada?'ferreteria':'madera')
    g.frame(W/2,1.571,.167,W*.55,2.781,0x655245)
  }
  if(!dorada) {
    if(detalle){
      label('LIQUID',W/2,3.217,.143,1.014,.233,rojo)
      for(const k of lados){
        const x=W*(.5+.382*k)
        g.line(W/2+k*.624,3.222,W/2,3.432,.132,.036,0x344f80)
        g.line(W/2+k*.624,3.222,W/2,2.989,.132,.036,0x344f80)
        label('3M',x,2.144,.125,W*.198,.399,rojo)
        label('Kidde',x,2.518,.124,W*.18,.184,rojo)
        panel(x,1.432,.153,W*.163,.388,cal,'afiches')
        for(let j=0;j<4;j++)g.line(x-.476+j*.224,.118,x-.326+j*.224,.695,.08,.087,cal)
      }
    }
  }else{
    // Mezcladora naranja tras los vidrios de la ferretería.
    if(detalle){
      const centro=W*.5
      const seccion=(k,radio,d)=>[centro+radio*Math.cos(k*Math.PI/10),1.52+radio*Math.sin(k*Math.PI/10),d]
      for(let k=0;k<20;k++){
        const t=k<9?0xe69426:0xba5c13
        quad(seccion(k,.634,.192),seccion(k+1,.634,.192),seccion(k+1,.411,.363),seccion(k,.411,.363),t)
        quad([centro,1.52,.181],seccion(k,.411,.364),seccion(k+1,.411,.364),[centro,1.52,.181],0x654527)
      }
      g.ring(centro,1.52,.38,.402,.402,.074,0xf8ae37,20)
      box(centro,.706,.169,1.392,.069,.143,0xe08e21)
      box(centro-.792,1.447,.163,.384,.496,.209,0xc7671b)
      for(const s of lados){
        g.ring(centro+s*.652,.464,.168,.189,.208,.119,negro)
        g.line(centro+s*.656,.504,centro-s*.246,1.328,.176,.08,0xee9123)
        box(centro+s*.886,1.546,.412,.039,2.798,.064,metal)
      }
      panel(centro,1.878,.421,W*.539,.032,cal)
    }
  }
}

function tigoHerrera(g,detalle){
  const {W,H,band,box,panel,label}=g
  const azul=0x365599
  if(!detalle){
    band(H-.091,.151,.141,0x938377)
    panel(W*.505,1.59,.028,W*.24,2.989,0x7f8680,'cochera')
    g.frame(W*.505,1.59,.134,W*.24,2.989,0x595952)
    for(const k of lados)box(W*(.505+k*.129),H/2,.137,.149,H,.261,azul)
  }else{
    for(const k of lados){
      const x=W*(.51+k*.276)
      label('tigo',x,1.95,.036,W*.149,1.032,cal)
      for(let i=0;i<18;i++){
        const a=i*Math.PI/18,b=(i+1)*Math.PI/18
        g.line(x+.804*Math.cos(a),1.55-.354*Math.sin(a),x+.804*Math.cos(b),1.55-.354*Math.sin(b),.039,.044,cal)
      }
      for(let j=0;j<3;j++)g.ring(x-1.365+.134*j,2.25-.135*j,.038,.088,.081,.062,[rojo,0x94bb5c,cal][j])
    }
    label('Bs 1',W*.085,1.937,.089,W*.094,.611,cal)
  }
}

function salud(g,detalle){
  const {W,H,panel,band,box,label}=g,n=3,b=W/n
  const agua=0x2f948a,azul=0x235082
  if(!detalle){
    band(1.821,3.517,.012,agua)
    band(.534,.842,.034,0xa7a994)
    band(3.577,.417,.894,cal)
    band(H-.209,.36,.946,cal)
    for(let i=0;i<n;i++){
      const x=b*(i+.5)
      panel(x,1.482,.069,b*.523,2.708,0x865947,i===1?'madera':'cristal')
      if(i!==1)panel(x,1.552,.13,b*.551,1.842,0x7c9fce,'afiches')
      box(x,(H+3.813)/2,.356,b,H-3.813,.716,0xc4aa93)
      for(const k of lados)panel(x+k*b*.25,5.576,.73,b*.5,3.575,0xf0e4db,'ladrillo')
    }
    box(W/2,3.006,.396,W*.451,1.086,.731,azul)
  }else{
    for(const i of [0,2])rejas(g,b*(i+.5),1.482,.191,b*.542,2.716,cal)
    const x=W*.321
    for(const k of [0,1]){
      panel(x,2.983,.785,k?.234:.731,k?.778:.25,0x268945)
      panel(x,2.983,.8,k?.169:.654,k?.724:.176,0x6dc082)
    }
    label('CLÍNICA LA SALUD',W*.543,3.037,.796,W*.318,.35,cal)
    for(const s of lados) {
      const a=W*(.5+s*.232)
      panel(a,2.023,.161,1.279,.792,azul)
      label('MEDICINA',a,2.178,.181,1.116,.163,cal)
      label('GENERAL',a,1.909,.181,1.128,.213,cal)
    }
  }
  for(let i=0;i<n;i++)ventana(g,detalle,(i+.5)*b,5.457,b*.653,2.266,0x6b463c,'visillo',.769,4)
}

function mora(g,detalle){
  const {W,H,p,band,box,panel,plano,label,quad}=g
  const n=p.ochava?1:Math.round(W/4.208),b=W/n
  if(!detalle){
    for(let i=0;i<n*2;i++)panel(W*(i+.5)/(n*2),1.788,.024,W/(n*2),3.353,0x203246,'azulejos')
    for(let i=0;i<n;i++) {
      const x=(i+.5)*b
      panel(x,1.622,.078,b*.654,2.945,0xdadad7,'cortinaMetal')
      panel(x,4.433,.04,b-.19,1.481,0xc2cbce,'cristal')
    }
    band(3.292,.297,.256,cal)
  }
  if(p.ochava && detalle){
    const a=W*.524
    g.ring(a,3.638,.502,.063,.063,.622,0xb75a4a,30)
    g.ring(a,3.638,.509,.683,.683,.059,cal,30)
    label("BEAR'S",a,3.955,.537,1.047,.223,cal)
    label('LOUNGE',a,3.316,.536,1.008,.201,cal)
    g.ring(a,3.639,.551,.178,.148,.057,cal)
    for(const k of lados)g.ring(a+k*.181,3.736,.546,.072,.062,.032,cal)
  }
  const pag=p.calle==='VELASCO GALVARRO'
  const quiebre=p.ochava?[[0,.846],[W,.846]]:
    [[0,.846],[W*.223,.846],[W*.267,.396],[W*.344,.396],[W*.386,.846],[W*.773,.846],[W*.816,.402],[W,.402]]
  const vertices=pag&&!p.ochava?quiebre.map(([x,d])=>[W-x,d]).reverse():quiebre
  for(let i=1;i<vertices.length;i++){
    const [a,d]=vertices[i-1],[b,e]=vertices[i]
    const f=plano(a,d,b,e),B=f.W,alto=(H-5.237)/3
    if(!detalle){
      for(const h of [5.237,H])quad([a,h,0],[b,h,0],[b,h,e],[a,h,d],cal)
    }
    for(let j=0;j<3;j++){
      const h=5.237+j*alto
      if(!detalle){
        f.panel(B/2,h+alto*.5,0,B+.012,alto+.011,cal)
        const m=Math.max(1,Math.round(B/2.48))
        for(let k=0;k<m;k++)f.panel((k+.5)*B/m,h+alto*.515,.028,B/m+.005,alto*.566,0xcecbc0,'visillo')
      }else{
        for(let x=.02;x<B;x+=.913)f.panel(x,h+alto*.515,.06,.041,alto*.563,0x695846)
        for(const k of lados)f.panel(B*.5,h+alto*(.515+k*.284),.065,B,.057,0x705c4d)
      }
    }
  }
}

// Local de fotocopias y el edificio de ladrillo con paños de vidrio
// azul que se pliegan sobre su entrada en la esquina de Velasco.
function copiasHerrera(g,detalle){
  const {W,H,p,panel,band,box,quad,plano,label}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/4.583)),b=W/n
  if(!detalle){
    band(1.813,3.477,.024,p.ochava?0x89be3c:cal)
    band(.458,.739,.096,0x9e8e7e)
    for(let i=0;i<n;i++)for(let j=0;j<3;j++)for(const k of lados)
        panel(b*(i+.5+k*.25),3.551+(j+.5)*2.471,.241,b/2,2.475,0xffe8d4,'ladrillo')
    band(3.639,.284,.465,metal)
    band(H-.42,.334,.573,0xba7053)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(p.ochava){
      if(!detalle) {
        panel(x,1.598,.168,b*.527,2.882,0x75983b,'malla')
        g.frame(x,1.598,.23,b*.527,2.882,0x528731)
      }else{
        for(const s of lados)panel(x+b*s*.383,1.812,.133,.653,1.279,cal,'afiches')
        label('FOTOCOPIAS',x,3.279,.136,b*.824,.224,0x41577a)
      }
      for(let j=0;j<2;j++){
        const y=5.818+3.331*j
        const lados=[[.031,.306],[.232,.969],[.768,.969],[.969,.306]]
        for(let k=1;k<4;k++){
          const [a,d]=lados[k-1],[b,e]=lados[k]
          const f=plano(a*W,d,b*W,e)
          if(!detalle){
            f.panel(f.W/2,y,.041,f.W,1.965,cal,j?'cortina':'espejo')
            for(const h of [y-.976,y+.976])quad([a*W,h,0],[b*W,h,0],[b*W,h,e],[a*W,h,d],metal)
            f.band(y-1.002,.146,.167,cal)
          }else for(let x=0;x<f.W;x+=.828)f.panel(x,y,.118,.037,1.962,negro)
        }
      }
    }else {
      if(!detalle) {
        box(x-b*.472,7.269,.389,.31,7.154,.727,0xb86442)
        panel(x,1.592,.125,b*.659,2.862,0x6b8987,'malla')
      }
      for(let j=0;j<2;j++)ventana(g,detalle,x,5.818+3.331*j,b*.616,1.896,cal,'cortina',.302,4)
    }
  }
}

function casaHerrera(g,detalle){
  const {W,H,p,panel,band,box}=g
  const n=p.ochava?1:Math.round(W/3.913),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++){
      panel(b*(i+.5),.722,.028,b,1.188,0x988762,'piedra')
      panel(b*(i+.5),4.611,.691,b,1.598,0xf5d1b8,'ladrillo')
      panel(b*(i+.5),6.603,.695,b,2.496,0xad8445,'cemento')
    }
    band(3.794,.219,.886,cal)
    band(H-.119,.198,.926,0x70402b)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,6.34,b-.269,1.985,0x69412c,'visillo',.722,5)
    if(!p.ochava&&i===n-1){
      if(!detalle)panel(x,1.549,.131,b*.671,2.882,0xd79f82,'madera')
    }else{
      ventana(g,detalle,x,2.233,b*.753,1.558,cal,'cortina',.085,4)
      if(detalle)g.grille(x,2.233,.217,b*.771,1.591,.571,cal)
    }
    if(!detalle)box(x,3.647,.447,.167,.295,.812,cal)
  }
}

function torreHerrera(g,detalle){
  const {W,H,box,p,panel,band}=g
  const azul=p.azul
  const n=azul?6:5,alto=(H-3.718)/n
  plantaBaja(g,detalle)
  if(!detalle){
    band(3.519,.371,.919,azul?0xca956d:0xbf6748)
    for(let i=0;i<4;i++)for(let j=0;j<n;j++){
      const x=W*(i+.5)/4, y=3.63+(j+.5)*alto
      panel(x,y,.444,W/4,alto,0xf3dfcb,'ladrillo')
    }
    for(const k of lados)box(W*(.5+k*.487),H*.5+1.715,.197,.211,H-3.362,.599,0xa69684)
    band(H-.118,.261,.751,0x887866)
  }
  if(azul){
    for(let j=0;j<n;j++){
      const y=3.731+(j+.498)*alto
      if(!detalle){
        box(W*.5,y,.607,W-.317,2.028,.419,0x263e60)
        for(let k=0;k<5;k++)panel(W*(.5+.191*(k-2)),y,.825,W*.19,1.871,0x5086cc,'espejo')
      }else for(let i=0;i<9;i++)panel(W*(.5+.106*(i-4)),y,.856,.038,1.826,0x212e40)
    }
  }else{
    for(let j=0;j<n;j++){
      const y=3.668+(j+.513)*alto
      for(let i=0;i<2;i++)ventana(g,detalle,W*(.508+i*.292),y,W*.223,1.797,0x874934,'visillo',.494,4)
      if(!detalle){
        panel(W*.194,y,.917,W*.283,alto,0xe5d9c3,'espejo')
        for(const k of lados)box(W*(.194+k*.142),y,.699,.124,alto,.628,0x9c5f42)
      }else{
        panel(W*.194,y,.949,.047,alto,negro)
        for(const k of lados)panel(W*.194,y+k*alto*.243,.946,W*.289,.054,negro)
      }
    }
  }
}

export const edificiosHerrera={
  sanLuis,doradaHerrera:esquinaHerrera,blancaHerrera:esquinaHerrera,
  tigoHerrera, salud, mora, copiasHerrera, casaHerrera, torreHerrera
}
