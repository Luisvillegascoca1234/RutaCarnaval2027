import { miradorCurvo } from './edificiosOctubre'
import { ventana, balcon } from './carpinteria'
import { plantaBaja } from './localesCentro'

const cal=0xf0ece4, ceniza=0xc9c5ba, sillar=0xaba799, ocre=0x857b60, granito=0x8b8984
const nogal=0x623932, metal=0x333538, oro=0xb18d51, carmin=0xad4331, persiana=0x965a4e
const lados=[-1,1]
const {PI,cos,sin}=Math

// Federación Universitaria Local. En la calle Cochabamba alternan puertas
// y ventanas de madera, con lunetos de forja. Arriba las ventanas van de
// dos en dos, salvo en la ochava donde se reúnen tres sobre la entrada.
function federacion(g,detalle){
  const {W,H,p,box,panel,band,label,arch,line}=g
  const n=p.ejes||1, b=W/n
  if(!detalle) {
    band(.658,1.165,.062,granito)
    band(1.29,.123,.183,sillar)
    for(const y of [4.817,8.72,H-.376]){
      band(y-.118,.228,.162,ceniza)
      band(y+.063,.134,y<6?.236:.442,cal)
    }
    band(H-.121,.202,.55,ceniza)
    if(p.ochava)panel(W*.284,1.617,.107,.485,.816,cal,'afiches')
  }else{
    for(let i=0;i<7;i++)panel(W/2,1.579+i*.454,.018,W,.027,sillar)
    if(p.ochava){
      label('FEDERACIÓN',W/2,4.384,.149,W*.593,.18,metal)
      label('UNIVERSITARIA LOCAL',W/2,4.103,.149,W*.807,.198,metal)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    const portal=p.ochava||i===n-2 || (p.calle==='6 DE OCTUBRE'&&i>0)
    const y=3.067,h=portal?2.869:1.763
    const a=portal?.937:.813
    if(!detalle){
      panel(x,y-h/2,.088,2*a,h,0xe2bdbd,'madera')
      arch(x,y,.266,a,.781,.159,ceniza,0x322e2c,16,.177)
      for(const k of lados)box(x+k*(a+.079),y-h/2,.138,.158,h,.276,ceniza)
      if(!portal)box(x,1.324,.137,2.036,.162,.243,granito)
      else box(x,.199,.219,2.136,.191,.46,sillar)
    }else{
      for(let i=1;i<10;i++)line(x,y,x+a*.981*cos(i*PI/10),y+.763*sin(i*PI/10),.152,.033,p.ochava?nogal:ceniza)
      if(p.ochava)for(let j=0;j<7;j++){
        const t=PI*(j+.5)/7
        g.ring(x+.647*cos(t),y+.59*sin(t),.179,.099,.111,.024,persiana,10)
      }
      panel(x,y,.127,2*a,.057,nogal)
    }
    const k=p.ochava?3:2, w=p.ochava?.729:.774
    for(const [ii,h] of [6.898,10.372].entries()){
      for(let j=0;j<k;j++){
        const xx=x+(j+.5-k/2)*(w+.411)
        ventana(g,detalle,xx,h,w,ii?1.706:2.027,nogal,'cortina')
        if(!detalle)arch(xx,h+(ii?.858:1.023),.151,w*.596,.274,.082,sillar,cal,9,.087)
      }
      if(!detalle)box(x,h-(ii?.969:1.123),.135,k*(w+.421)+.07,.136,.24,ceniza)
    }
    if(detalle&&!p.ochava&&i%3===1)g.lamp(x+b*.391,3.921,.621)
  }
}

function casonaCochabamba(g,detalle){
  const {W,H,p,band,box,panel}=g
  const n=p.ejes||1,b=W/n
  if(!detalle){
    band(.66,1.058,.039,0x93836e)
    band(4.181,.153,.211,ceniza)
    for(let i=0;i<=n;i++){
      const x=.161+(W-.322)*i/n
      box(x,6.509,.107,.291,4.479,.224,ceniza)
      box(x,H-.872,.123,.491,.682,.313,nogal)
    }
    band(H-.669,.176,.286,nogal)
    band(H-.342,.387,.449,ceniza)
    band(H-.083,.171,.535,nogal)
  }else{
    for(let i=0;i<n*8;i++)box((i+.5)*W/(n*8),H-.229,.476,.14,.171,.187,0x864832)
  }
  plantaBaja(g,detalle,p.locales,4.137)
  for(let j=0;j<n;j++){
    const x=(j+.5)*b
    ventana(g,detalle,x,5.983,1.382,2.795,nogal,'cortina',.041,2)
    if(j%2===1||p.ochava)balcon(g,detalle,x,4.437,Math.min(2.083,b-.239),ceniza,true,.634)
    else if(detalle)g.railing(x,4.531,.226,1.537,.856,granito,true)
    if(!detalle){
      g.frame(x,5.989,.219,1.507,2.962,0xd4c5b0,.101,.244)
      box(x,7.57,.202,2.061,.139,.426,0x7d4a34)
    }
  }
}

function biblioteca(g,detalle){
  const {W,H,p,box,panel,band,ring,grille}=g
  const centro=W*.483, rosa=0xda977f
  plantaBaja(g,detalle,p.locales,3.555)
  if(!detalle){
    band(.388,.571,.192,rosa)
    band(3.496,.173,.544,0x8b4135)
    band(H-.109,.224,.839,carmin)
    box(centro,6.886,.549,2.866,6.864,.582,0xefd5b3)
    box(centro,7.532,.869,1.243,1.261,.075,0x8c5842)
    ring(centro,7.52,.93,0,0,.625,0x794939,18)
    ring(centro,7.52,.951,.447,.447,.141,oro,18)
  }else{
    for(let i=0;i<16;i++){
      const a=i*PI/8
      ring(centro+.512*cos(a),7.52+.512*sin(a),.966,.044,.042,.028,nogal,6)
    }
    g.label('UTO',centro,7.518,.948,.761,.249,cal)
    box(W*.22,3.1,.34,4.2,.96,.12,0xd22f2b)
    g.label('SINTRA',W*.22,3.1,.42,3.6,.68,cal)
    grille(W*.191,1.665,.214,W*.263,2.357,.412,ceniza)
  }
  for(const k of lados){
    const b=W*.328,x=centro+k*(1.552+b/2)
    if(!detalle){
      for(let j=0;j<4;j++)panel(x+b*((j+.5)/4-.5),6.891,.487,b/4,6.549,0xe5cbb0,k===1?'cortina':'espejo')
      for(let y=3.581;y<10;y+=3.289)box(x,y,.226,b,.172,.483,0x824639)
      box(x+k*(b*.5+.111),5.198,.24,.242,10.223,.493,carmin)
    }else{
      for(let j=0;j<5;j++)panel(x+b*(j/4-.5),6.883,.519,.043,6.563,0x67524a)
      for(let k=1;k<4;k++)panel(x,3.576+1.623*k,.521,b,.034,0x69574e)
    }
  }
}

export function antena(g,detalle,x,y){
  const {box,plano}=g
  const h=10.736
  if(!detalle){
    for(const k of lados)for(const l of lados)box(x+k*.461,y+h/2,-2.14+l*.463,.061,h,.067,ceniza)
    box(x,y+h+.915,-2.143,.082,1.856,.081,metal)
  }else{
    for(const k of lados){
      const paño=plano(x+k*.461,-2.597,x+k*.461,-1.677)
      for(let j=0;j<10;j++){
        const y1=y+j*h/10
        box(x,y1,-2.14+k*.461,.973,.042,.039,cal)
        for(const u of lados){
          g.line(x+.461*u,y1,x-.461*u,y1+h/10,-2.139+k*.461,.035,cal)
          paño.line(0,y1,paño.W,y1+h/10,0,.035,cal)
        }
      }
    }
  }
}

// Facultad de Ciencias Económicas, Financieras y Administrativas. El
// ala de los paños verticales está al este del acceso de Cochabamba 444.
function fcefa(g,detalle){
  const {W,H,p,band,box,panel,frame,ring,label}=g
  const b=W*.299, ala=W-b
  const eje=b+2.336
  if(!detalle) {
    band(.336,.439,.17,granito)
    const m=Math.ceil(W/2.37)
    for(let i=0;i<m;i++){
      const a=(i+.5)*W/m
      for(let j=0;j<2;j++)panel(a,1.379+j*2.517,.035,W/m,2.542,j?0xcfc8b7:0xaaa8a0,'piedra')
    }
    box(b+ala/2,4.514,.241,ala,1.204,.539,ceniza)
    box(b+ala/2,3.896,.234,ala,.127,.617,cal)
    for(const y of [5.143,8.509,11.899,H-.154])box(b+ala/2,y,.31,ala,.161,.758,cal)
    panel(eje,1.803,.073,2.735,3.268,0x2d2521)
    panel(eje,1.769,.077,2.434,2.998,0x5c4b37,'oficina')
    frame(eje,1.803,.339,2.736,3.268,0xc0a78b,.219,.346)
    box(eje,3.654,.307,3.49,.122,.716,cal)
    ring(eje,3.997,.557,.006,.006,.471,0x922e29,18)
    ring(eje,3.997,.586,.395,.395,.099,cal,18)
    for(const s of lados)box(eje+s*.811,1.768,.118,.086,3.171,.077,nogal)
    for(let i=0;i<2;i++)box(eje,.166+i*.127,.406-i*.114,3.056,.141,.721-i*.247,granito)
  }else{
    const texto='FACULTAD DE CIENCIAS ECONÓMICAS FINANCIERAS Y ADMINISTRATIVAS'
    label(texto,b+ala*.557,4.476,.566,ala*.836,.449,0x62533e)
    label(texto,b+ala*.557-.016,4.522,.569,ala*.836,.448,0xd5bf90)
    label('UTO',eje,4.12,.595,.623,.165,cal)
    label('F E',eje,3.862,.594,.56,.188,cal)
    label('444',eje+1.71,3.563,.471,.51,.202,0x426250)
  }
  antena(g,detalle,b*.398,H)
  for(let i=0;i<4;i++){
    const x=b*(i+.5)/4
    if(!detalle){
      box(x,H-.158,.297,b/4,.196,.554,cal)
      box(x,9.477,.128,b/4-.251,10.668,.239,0xdbc8ae)
      for(let k=0;k<3;k++)frame(x,4.948+3.229*k,.378,b/4-.841,.785,cal,.122,.146)
    }
    for(let j=0;j<3;j++)ventana(g,detalle,x,6.552+j*3.218,b/4-.605,2.211,0x645248,'cortina',.26,2)
  }
  const n=Math.round(ala/.896)
  for(let j=0;j<3;j++){
    const y=6.429+j*3.39,h=j===2?1.907:2.355
    for(let i=0;i<n;i++){
      const x=b+(i+.5)*ala/n
      if(!detalle){
        const color=j===2?0xeaf2e7:i>n*.5?0xe1ded1:0xc59189
        panel(x,y,.336,ala/n,h,color,j===2?'cristal':'visillo')
      }else{
        panel(x-ala/(2*n),y,.383,.044,h,cal)
        if(i%4===0){
          panel(x,y-h*.26,.389,ala/n,.051,ceniza)
          panel(x,y-h*.446,.388,ala/n,.066,metal)
          box(x,y-h*.482,.476,ala/n,.041,.248,cal)
        }
      }
    }
    if(detalle)for(const y1 of [-.134,.283])panel(b+ala/2,y+y1*h,.405,ala,.043,cal)
  }
  for(const [inicio,ancho,n] of [[0,b,4],[b+4.475,ala-4.475,9]]){
    for(let i=0;i<n;i++){
      const x=inicio+(i+.5)*ancho/n,h=1.602,B=ancho/n*.696
      ventana(g,detalle,x,2.463,B,h,nogal,'cortina',.081,3)
      if(detalle){
        ring(x,2.448,.225,.379,.539,.033,persiana,16)
        for(const k of lados)ring(x+k*B*.316,2.679,.22,.164,.392,.028,persiana)
      }
    }
  }
}

function fundacion(g,detalle){
  const {W,H,panel,box,band,label,line}=g
  const n=Math.ceil(W/4.877),b=W/n
  if(!detalle){
    box(W/2,3.044,-2.281,W,.324,5.44,0x827660)
    band(.876,1.699,.275,0xafa68f)
    for(let i=0;i<n;i++){
      const x=b*(i+.5)
      panel(x,1.152,.296,b,2.151,0xc4b498,'metal')
      panel(x,1.243,.31,b,.813,0x43844c)
      box(i*b+.286,H*.5,.248,.465,H,.473,0xae9e88)
      box(i*b+.286,H*.52,-4.55,.471,H+.114,.497,0x9d8f7b)
      panel(x,2.589,.076,b,.782,0x3b2d23)
    }
  }else{
    for(let i=0;i<n;i++) {
      const x=i*b+.276
      for(let j=0;j<5;j++){
        panel(x+(j-2)*.084,H+.473,.195,.027,1.282,metal)
        panel(x+b*.5,H-.564+j*.067,.141,b,.024,metal)
      }
      for(let j=0;j<9;j++)line(x+j*b/9,H-.524,x+(j+.419)*b/9,H-.267,.154,.028,metal)
      for(let a=x+.224;a<x+b-.123;a+=.688){
        box(a,2.519,.293,.089,.973,.101,0x976743)
        for(const s of lados)line(a,2.29,a+s*.419,2.919,.323,.069,0x88623e)
      }
      label(i%2?'FRENTE':'F A',x+b*.43,1.274,.325,b*.824,1.084,cal)
      label(i%2?'FRENTE':'F A',x+b*.43,1.266,.333,b*.789,.968,carmin)
    }
  }
}

function esquinaFacultad(g,detalle){
  const {W,H,p,panel,box,band}=g
  const n=p.ochava?1:Math.round(W/3.928), b=W/n
  if(!detalle){
    band(.647,1.104,.124,0xc58369)
    for(const y of [4.273,7.532,H-.146])band(y,.182,.246,ceniza)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(p.ochava)for(let j=0;j<2;j++)miradorCurvo(g,detalle,.016,W-.016,4.186+j*3.239,3.237,.816,cal,'visillo',.664)
    for(let j=0;j<(p.ochava?1:3);j++){
      const h=j?1.981:2.42
      const a=j===0?b*.675:b*.831
      const y=j?5.985+(j-1)*3.118:2.658
      ventana(g,detalle,x,y,a,h,j?0x816443:nogal,j===1?'cortina':'visillo',.125,j===0?3:5)
      if(!detalle&&j)box(x,y-1.378,.083,b-.057,.617,.153,j===2?0xebdfce:ceniza)
      if(detalle&&j<2){
        for(let k=1;k<13;k++)panel(x+(k/13-.5)*a,y,.235,.029,h+.044,metal)
        panel(x,y+.329,.239,a,.037,metal)
      }
    }
  }
}
export const edificiosUniversidad={federacion,casonaCochabamba,biblioteca,fcefa,fundacion,esquinaFacultad,mutual,coralCochabamba,avenidaCochabamba}

function mutual(g,detalle) {
  const {W,H,p,box,band,panel,label,ring,railing}=g
  const rojo=0xb73137,vino=0x6e2126,dorado=0xa18146
  const a=W*.5
  if(!detalle){
    band(3.851,.68,.419,rojo)
    band(4.278,.242,.482,vino)
    if(p.ochava){
      panel(a,1.832,.061,W*.722,3.404,0xbca988,'oficina')
      for(const k of lados)box(a+W*.308*k,1.79,.098,.249,3.379,.169,dorado)
      box(a,4.843,.543,W,.619,.184,0x373342)
      box(a,5.463,.533,W*.648,.631,.182,0x373342)
      box(a,6.018,.495,1.441,.883,.204,vino)
      g.arch(a,6.451,.592,.688,.32,.031,vino,vino,14,.019)
    }
  }else{
    railing(a,4.332,.381,W,.967,metal)
    if(p.ochava){
      label('EL PROGRESO',a,4.849,.644,W*.931,.403,0xf3d598)
      label('MUTUAL',a,5.503,.639,W*.556,.379,0xf3d598)
      label('A&P',a,6.206,.604,1.176,.494,cal)
      for(let j=-3;j<4;j++)panel(a+j*.36,2.292,.093,.039,2.137,metal)
    }
  }
  if(p.ochava)return
  if(!detalle)box(a,2.124,-2.218,W,4.258,4.419,p.color)
  const n=Math.round(W/3.77),b=W/n,principal=p.calle==='COCHABAMBA'
  for(let j=0;j<n;j++){
    const x=(j+.5)*b
    ventana(g,detalle,x,2.021,b*.691,2.528,metal,'visillo',.06,3)
    if(detalle){
      const h=2.531
      for(let i=1;i<17;i++)panel(x+(i/17-.5)*b*.726,2.017,.18,.044,h,dorado)
      for(let i=0;i<6;i++)panel(x,.924+.447*i,.177,b*.741,.033,dorado)
    }
  }
  const d=principal?-3.469:-2.428
  if(!detalle){
    box(a,(H+4.219)/2,d-2.99,W,H-4.16,5.98,0xe0d3b7)
    box(a,5.918,d-.08,W,3.304,.284,rojo)
    box(a,H-.123,d-.107,W+.368,.139,.623,vino)
    box(a,4.268,d/2,W,.231,-d,granito)
    box(a,H*.487,d+.024,.634,H*.981,.209,ceniza)
    if(principal)box(a,H+.537,d-.937,2.19,1.084,2.314,ocre)
  }
  const lienzo=g.plano(0,d+.119,W,d+.119)
  for(let j=0;j<n;j++){
    const x=(j+.5)*b, pequeño=j===Math.floor(n/2)
    for(let k=0;k<3;k++) {
      ventana(lienzo,detalle,x,6.359+3.081*k,b*(pequeño?.274:.662),1.791,nogal,'cortina',.066,pequeño?1:3)
      if(!detalle&&k&&!pequeño)lienzo.panel(x,5.081+3.081*k,.093,b*.655,.824,0xdfbd9e,'ladrillo')
    }
  }
  if(principal)antena(g,detalle,a,H+.586)
}

function coralCochabamba(g,detalle){
  const {W,H,p,box,band}=g,verde=0x296151
  if(!detalle){
    band(.589,.953,.054,verde)
    for(let y=1.113;y<H-.88;y+=.579)band(y,.048,.077,cal)
    band(H-.728,.489,.083,verde)
    band(H-.433,.111,.128,cal)
    band(H-.291,.16,.224,ceniza)
    band(H-.149,.172,.392,cal)
  } else for(let a=.234;a<W;a+=.493)box(a,H-.543,.23,.096,.114,.276,verde)
  plantaBaja(g,detalle,p.locales,3.478)
}

function avenidaCochabamba(g,detalle){
  const {W,p,H,panel,band,box}=g
  const n=p.ejes||1,b=W/n
  plantaBaja(g,detalle,p.locales,3.459)
  if(!detalle){
    band(3.641,.267,.293,ceniza)
    band(7.081,.177,.262,cal)
    band(H-.159,.218,.187,ceniza)
    for(const k of lados)box(W/2+k*(W/2-.312),6.997,.088,.576,6.631,.171,0x71463c)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    for(let j=0;j<2;j++)ventana(g,detalle,x,5.861+j*3.053,b*.793,1.574,0x713e36,'cristal',.082,4)
    if(detalle)panel(x,5.838,.167,b*.773,.043,persiana)
  }
}
