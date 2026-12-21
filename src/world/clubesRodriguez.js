import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, kiosco, puertaVieja, tigo } from './octubreNortePiezas'
import { zocalo, garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puntoUnion } from './pisoUnion'
import { saliente } from './rodriguezPiezas'

const palido = 0xece4d5
const verde = 0x23503e, azul = 0x253e82, lima = 0xacc643, granate = 0x793735

function viva(g,x,y,d,b,c) {
  const punto=(u,v)=>[x+b*u, y+b*v]
  for (const [u,v,t,w] of [[-.49,.086,-.379,-.063],[-.379,-.063,-.239,.09],[-.259,-.063,-.147,.098],[-.072,.038,.017,-.063],[.017,-.063,.139,.097],[.154,-.063,.299,.093],[.299,.093,.461,-.063]]) {
    g.line(...punto(u,v),...punto(t,w),d,.049*b,c)
    g.ring(...punto(u,v),d,0,0,.024*b,c,8)
    g.ring(...punto(t,w),d,0,0,.024*b,c,8)
  }
  g.ring(...punto(.31,-.032),d,0,0,.027*b,c,10)
  g.label('estás vivo',x+.193*b,y-.154*b,d+.012,.538*b,.07*b,0x52534a)
}

// Hiladas de piedra y juntas pintadas. En la sede NTC se distinguen
// por el verde oscuro de la argamasa a la altura de la escalera.
function enlosado(g,a,b,alto,d,junta,paso=.477) {
  const {panel,r}=g
  const n=Math.ceil(alto/(paso*.666))
  panel((a+b)/2,.102+alto/2,d,b-a,alto,junta)
  const color=[0xa39785,0xa08c77,0x947c63,0x958575,0x87745f,0xa08a72]
  for (let j=0;j<n;j++) {
    for (let x=a;x<b;) {
      const t=Math.min(b,x+paso*(x===a&&j%2?.551:.804+.421*r()))
      if(t-x>.045)panel((x+t)/2,.102+(j+.5)*alto/n,d+.008,t-x-.029,alto/n-.031,color[Math.floor(r()*color.length)],'estuco')
      x=t
    }
  }
}

function reynoDeDios(g,detalle) {
  const { W, H, panel, box, band, label }=g
  const x=.745*W
  if (!detalle) {
    g.mosaico(W/2,1.785,.013,W,3.515,0xc5ac90,'piedra',2.517,1.946)
    band(3.576,.209,.301,0xc9904f)
    band(H-.081,.162,.41,0xb1987a)
    panel(x,1.357,.062,1.774,2.497,0xe2c19b,'botica')
    g.frame(x,1.356,.168,1.831,2.473,granate,.097)
  } else {
    enlosado(g,0,W,3.382,.022,0xf1e9d7,.596)
    for (let i=0;i<94;i++) {
      const a=W*(.236+.735*g.r()), h=.037+g.r()**2*.318
      const y=4.091+.548*(g.r()-.5), b=.043+g.r()*.261
      g.quad([a-b,y,.023],[a,y-h,.023],[a+b,y+.031,.023],[a+.024,y+h*.71,.023],i%3?0xc47c56:0xb1644b)
    }
    g.grille(x,1.394,.197,1.763,2.443,.363,0xc9a064)
    for (const s of lados) box(x+s*.238,1.369,.195,.049,2.476,.043,0xaa824e)
    cajaLuz(g,W*.557,1.778,.079)
    panel(W*.158,2.269,.192,.31,.162,0xa18447)
    label('526',W*.158,2.269,.197,.249,.107,cal)
    saliente(g,W*.641,4.037,2.14,1.031,0x333c80,t=>{
      t.panel(t.W/2,4.04,.006,2.051,.951,0x495898)
      t.label('FARMACIA',t.W/2,4.213,.014,1.951,.428,cal)
      t.label('REYNO DE DIOS',t.W/2,3.779,.016,1.946,.174,0x99d565)
      t.panel(t.W/2,3.412,.008,.739,.249,cal)
      t.label('TURNO',t.W/2,3.418,.016,.667,.157,0xc73536)
    })
  }
  puertaVieja(g,detalle,W*.167,1.394,2.487,granate,.059,3)
  ventana(g,detalle,.435*W,1.948,1.356,1.277,granate,'visillo',.061,3)
  if (detalle) rejas(g,.435*W,1.949,.173,1.356,1.278,granate)
  for (const f of [.179,.502,.824]) {
    ventana(g,detalle,W*f,5.366,2.212,1.265,0x8f5240,'cortina',.039,5)
    if (detalle) panel(W*f,5.178,.116,2.213,.039,granate)
  }
}

function tapialCarrito(g,detalle) {
  const { W, H, box, panel }=g
  const x=W*.754
  if (!detalle) {
    zocalo(g,.866,0xad9878)
    g.mosaico(W/2,(H+1)/2,.008,W,H-1,palido,'estuco',3.668,3.11)
    panel(x,1.652,.057,2.118,2.993,0x17463f,'metal')
    g.frame(x,1.652,.201,2.187,3.121,cal,.127,.223)
  } else {
    box(x,1.669,.091,.034,2.967,.084,0x303a35)
    panel(x-.418,1.912,.099,.191,.32,0xefe3d4)
    tigo(g,.438*W,2.734,.035,.654)
    garabato(g,.103,1.283,1.34,0x72928c,.031)
    cajaLuz(g,W*.543,1.386,.118)
  }
  ventana(g,detalle,.201*W,2.708,.854,.499,0x626146,'visillo')
  kiosco(g,detalle,.353*W,.252,0x349864,0x335886)
  if(detalle) for (const s of lados) g.ring(.353*W+s*.519,.315,.771,0,0,.187,0x49423b)
}

function escudoNTC(g,x,y,d) {
  const p=(a,b)=>[x+a,y+b,d]
  // Barra superior con dos escalones y el pico del escudo por debajo.
  g.quad(p(-.638,.448),p(.638,.448),p(.583,-.522),p(-.592,-.522),cal)
  g.quad(p(-.592,-.522),p(.583,-.522),p(0,-.713),p(0,-.713),cal)
  for (let i=-1;i<=1;i++) {
    const a=.339*i, bajo=t=>-.699+.296*Math.abs(t)
    g.quad(...[[a-.083,.433],[a+.083,.433],[a+.083,bajo(a+.083)],[a-.083,bajo(a-.083)]].map(([u,v])=>[x+u,y+v,d+.009]),verde)
  }
  for (const s of lados) {
    g.line(x+s*.621,y+.427,x+s*.581,y-.512,d+.017,.061,verde)
    g.line(x+s*.58,y-.512,x,y-.721,d+.017,.083,verde)
  }
  for (const [w,v] of [[1.244,.846],[1.466,.766],[1.614,.689]]) {
    g.panel(x,y+v,d+=.006,w,.277,verde)
    g.panel(x,y+v-.031,d+=.005,w-.127,.228,cal)
  }
  g.panel(x,y+.761,d+.008,1.096,.345,cal)
  g.panel(x,y+.481,d+.009,1.566,.066,verde)
  g.label('NTC',x,y+.713,d+.018,1.019,.277,verde)
}

function clubNTC(g,detalle) {
  const {W,H,box,panel,p}=g
  const x = W*.495
  if (!detalle) {
    panel(x,2.004,.062,1.232,2.326,0x348569,'cemento')
    g.frame(x,2.004,.158,1.245,2.356,0xe4dbca,.108)
    box(x,3.493,.271,2.908,.128,.722,cal)
    for(let j=0;j<4;j++) box(x,.208+j*.172,.526-j*.116,3.203-.272*j,.179,.758-j*.017,0x948578)
    g.band(H-.042,.116,.298,0xc8c0af)
  } else {
    escudoNTC(g,x,4.327,.085)
    for(let j=0;j<8;j++)for(const s of lados) {
      const y=1.231+.167*j
      g.line(x,y,x+s*.555,y-.353,.084,.019,verde)
    }
    g.ring(x,2.926,.218,0,0,.095,0xd98423)
    g.ring(x-.134,2.85,.188,0,0,.143,0x957352)
  }
  for(const s of lados) {
    const a=x+s*1.73, t=s<0?g.plano(0,.371,a,.371):g.plano(a,.371,W,.371)
    const alto=s<0?H+.355:H+.144
    if(!detalle) {
      t.box(t.W/2,alto/2,-.18,t.W,alto,.378,p.color)
      t.band(4.159,.102,.076,verde)
      t.band(.803,1.416,.036,0x928577)
      t.band(alto-.075,.143,.076,0xd1cbbb)
    } else {
      enlosado(t,0,t.W,1.386,.042,verde,.449)
      tigo(t,t.W*.51,4.821,.051,.577)
    }
    for (const f of s<0?[.246,.801]:[.425]) {
      const k=f*t.W
      ventana(t,detalle,k,2.793,1.836,1.246,verde,'cortina',.057,3)
      if (detalle) for(let j=-3;j<=3;j++)t.panel(k,2.793+j*.171,.151,1.835,.035,verde)
    }
    if (s>0) {
      t.ring(t.W*.87,3.354,.041,0,0,.332,0x193c33,16)
      if (detalle) {
        t.ring(t.W*.87,3.354,.057,.311,.311,.035,verde,16)
        for(const f of lados)t.panel(t.W*.87+f*.091,3.354,.062,.023,.59,hierro)
      }
    }
    // Las dos jambas giran hacia la puerta que queda al fondo.
    const curva=i=>[a-s*.583*Math.sin(i*Math.PI/12),.371*Math.cos(i*Math.PI/12)]
    for (let i=0;i<6;i++) {
      const k=g.plano(...curva(s>0?i+1:i),...curva(s>0?i:i+1))
      if (!detalle) {
        k.panel(k.W/2,alto/2,0,k.W,alto,p.color)
        k.band(.803,1.416,.036,0x938575)
        k.band(4.159,.102,.075,verde)
      } else for (let j=0;j<5;j++)k.panel(k.W/2,.105+j*.277,.043,k.W,.028,verde)
    }
  }
}

function medianeraClub(g,detalle) {
  const {W,H,box,panel,band}=g
  if (!detalle) {
    g.mosaico(W/2,(H+1.116)/2,.013,W,H-1.116,0xeccec1,'ladrillo',2.874,2.702)
    zocalo(g,1.064,0x998573,'cemento',.017)
    for (const y of [3.238,5.901]) band(y,.162,.051,0xbb8870)
    for (const f of [.024,.464,.913]) box(W*f,H/2,.038,.227,H,.151,0x9d6653)
    band(H-.012,.132,.157,0xb5a591)
    box(W*.681,.474,.196,W*.244,.763,.398,0x95816e)
  } else {
    for(const f of [.152,.365,.681,.826])garabato(g,W*f,W*f+1.527,1.334,0x644131,.051)
    for(let i=0;i<6;i++)panel(W*(.586+.041*i),.637,.398,.626,.246,0xb4997c,'cemento')
  }
}

// El costado de la farmacia cierra el hueco entre Rodríguez y el primer
// pabellón del parque. Llegar hasta su testero, sin cambiar ni el volumen
// de la cancha ni la terraza, las bancas y los senderos del jardín.
function lateralFarmacia(g,detalle) {
  const {W,w}=g, [x,,z]=g.pt(W,0,.43)
  const [X,Z]=puntoUnion(97.452,42.348)
  const u=X-x,v=Z-z
  const t=g.plano(W,.43,W-u*w.u-v*w.v,.43+u*w.v-v*w.u)
  const b=t.W
  if(!detalle) {
    t.box(b/2,2.58,-.829,b,5.16,1.664,cal)
    t.panel(b*.655,2.983,.018,b*.69,4.319,lima)
    zocalo(t,.795,0x96826b,'piedra',.023)
    t.band(5.172,.107,.098,0x818786)
    t.panel(b*.444,1.746,.051,.791,2.298,0x433527,'abarrotes')
    t.panel(b*.729,1.872,.059,1.924,2.56,0xeeeade,'metal')
    t.frame(b*.729,1.883,.135,1.935,2.592,0x73664f,.063)
  } else {
    viva(t,b*.155,2.93,.052,b*.238,lima)
    viva(t,b*.914,2.796,.052,b*.139,cal)
    t.label('BAÑO',b*.444,3.791,.057,.806,.306,cal)
    t.label('PÚBLICO',b*.444,3.401,.058,1.306,.287,cal)
    t.label('CLUB ATLÉTICO NACIONAL',b*.732,4.552,.057,3.672,.288,cal)
    t.label('C.A.N.',b*.732,3.984,.059,1.879,.439,cal)
    t.box(b*.729,1.886,.082,.048,2.56,.066,hierro)
    for (const f of [.368,.578,.865]) t.panel(b*f,1.756,.052,.484,.551,0xb8bf81,'afiches')
  }
}

function farmamundo(g,detalle) {
  const { W,H,panel,box,line,label }=g
  const x=W*.472, d=.43
  lateralFarmacia(g,detalle)
  if (!detalle) {
    box(W/2,H/2,d/2,W,H,d,0xbca889)
    panel(W*.291,2.241,d+.012,W*.582,3.201,0xe9e6d9,'estuco')
    panel(W*.791,2.241,d+.015,W*.418,3.201,lima)
    panel(W*.864,4.494,d+.012,W*.272,1.215,0xf8dbbd,'ladrillo')
    zocalo(g,.697,0xb09d89,'cemento',d+.023)
    panel(x,1.773,d+.042,1.348,2.308,0x32272a)
    panel(x,1.62,d+.057,1.168,1.871,0xcca98e,'botica')
    g.frame(x,1.779,d+.175,1.382,2.264,cal,.084,.158)
    for(let k=0;k<3;k++)box(x,.218+k*.173,d+.237-.081*k,2.157-.284*k,.18,.79-.154*k,0xa99c88)
    panel(W*.218,2.007,d+.045,1.279,1.178,0xe4cba6,'afiches')
    g.frame(W*.218,2.007,d+.129,1.282,1.183,0x8e7f61,.061)
  } else {
    viva(g,W*.803,2.357,d+.064,W*.268,cal)
    label('FARMACIA',W*.232,3.407,d+.052,W*.394,.573,0x22522e)
    panel(x+.154,3.49,d+.061,.247,.423,0x22522e)
    g.quad([x-.127,3.367,d+.062],[x+.439,3.367,d+.062],[x+.154,3.111,d+.062],[x+.154,3.111,d+.062],0x22522e)
    for (let i=-4;i<=4;i++) panel(x+i*.141,2.836,d+.19,.037,.214,cal)
    const puerta=g.plano(x+.486,d+.056,x+.707,d+.541)
    for(let j=0;j<=8;j++)puerta.panel(puerta.W/2,.689+.247*j,.011,puerta.W,.046,cal)
    for(let j=0;j<=2;j++)puerta.box(puerta.W*j/2,1.703,.016,.038,2.094,.05,cal)
    g.box(x-.777,1.217,d+.311,.267,1.514,.217,cal)
    for(const [i,c] of [...'FARMACIA'].entries()) label(c,x-.777,1.838-i*.176,d+.427,.159,.156,azul)
    garabato(g,W*.099,W*.325,1.108,0x446471,d+.094)
    line(W*.633,.153,W*.633,H-.093,d+.072,.057,0x786757)
    saliente(g,W*.633,4.059,1.937,1.075,0xe8acab,t=>{
      t.frame(t.W/2,4.059,.046,t.W-.107,.988,cal,.048,.052)
      t.label('FARMACIA',t.W/2,4.337,.027,1.633,.235,verde)
      t.label('FARMAMUNDO',t.W/2,4.033,.028,1.782,.233,verde)
      t.panel(.462,3.773,.023,.32,.091,verde)
      t.panel(.462,3.773,.024,.092,.26,verde)
    })
  }
}

export const clubesRodriguez = { reynoDeDios, tapialCarrito, clubNTC, medianeraClub, farmamundo }
