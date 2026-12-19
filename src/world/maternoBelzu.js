import { ventana } from './carpinteria'
import { garabato, zocalo } from './potosiNorteCasas'
import { cal, blanco, lados } from './octubreNortePiezas'
import { tejado } from './octubreNorteSanGerardo'
import { rejas } from './edificiosPagador'

const verde=0x275347, reja=0x507148, piedra=0xa89886, carmin=0x733b2d
const verdeCNS=0x337478
const {sin,cos,PI}=Math

function verja(g,detalle,antigua=false){
  const {W,box,panel}=g
  const n=Math.round(W/(antigua?2.997:2.468))
  if(!detalle){
    box(W/2,.551,-.163,W,.872,.341,piedra)
    box(W/2,.965,-.125,W,.121,.439,0xc0ac9b)
    for(let i=0;i<=n;i++){
      const x=.165+(W-.33)*i/n
      box(x,1.535,-.093,.331,1.207,.39,0xded4c5)
      box(x,2.142,-.093,.41,.082,.438,antigua?piedra:verde)
      box(x,2.19,-.093,.244,.05,.261,piedra)
    }
    const m=Math.ceil(W/2.819)
    for(let i=0;i<m;i++)panel((i+.5)*W/m,.53,.018,W/m,.817,0xb4a28d,'piedra')
    box(W/2,.228,-1.78,W,.304,3.279,antigua?0x797747:0x93886f)
    for(const y of [1.188,2.179])box(W/2,y,-.146,W,.046,.053,reja)
    return
  }
  for(let j=0;j<n;j++){
    const paso=(W-.33)/n,a=.165+j*paso
    const m=Math.round(paso/.157)
    for(let i=1;i<m;i++){
      const x=a+paso*i/m
      const h=1.521+.062*Math.sin(.75*x)
      panel(x,.983+h/2,-.139,.035,h,reja)
      if(antigua)g.quad([x-.036,h+.971,-.139],[x+.036,h+.971,-.139],[x,h+1.067,-.139],[x,h+1.067,-.139],reja)
    }
    if(antigua)panel(a,1.55,.107,.316,1.084,0xf2ebe4,'estuco')
  }
}

function pabellonMaterno(g,detalle){
  const {W,H,box,panel}=g,d=-4.17,paso=W/7
  if(!detalle){
    box(W/2,H/2,d-5.11,W,H,10.22,0xd7debf)
    for(const h of [3.562,6.908,10.397]){
      box(W/2,h,d+.082,W,.72,.167,verde)
      box(W/2,h+.374,d+.138,W,.092,.34,cal)
    }
    box(W/2,H+.253,d-4.914,W+.162,.151,10.993,0x487369)
    box(W/2,H+.115,d+.198,W+.304,.251,.928,cal)
    for(const x of [.135,W-.135])box(x,H/2,d+.074,.247,H,.219,verde)
    for(let i=1;i<19;i++){
      const x=7.31+i*.499
      panel(x,1.51+.262*sin(i*.34),-1.12,.514,1.962,0x629459,'lona')
    }
  }
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    const y=2.214+3.332*j,x=(i+.5)*paso
    ventana(g,detalle,x,y,paso-.278,1.782,cal,'visillo',d+.153,4)
    if(!detalle)box(x+paso*.214,y,d+.251,.169,1.927,.226,0xe6e3d8)
    if(detalle)panel(x,y+.522,d+.262,paso-.322,.047,0xfaf6f3)
  }
  verja(g,detalle)
  // Pilares recién encofrados junto a las obras de 2015.
  for(let i=0;i<5;i++){
    const x=.307+1.413*i,h=3.883+.036*cos(i)
    if(!detalle){
      box(x,h/2+.269,-.534,.251,h,.274,0xa57952)
      box(x,h+.257,-.534,.098,1.374,.084,0x5d524a)
    }else{
      for(let j=0;j<7;j++)box(x,.62+j*.516,-.532,.402,.119,.332,0xb89469)
      for(const s of lados)box(x+.107*s,3.72,-.481,.023,2.482,.029,0x675644)
      g.line(x-.282,1.979,x+1.369,3.16,-.351,.076,0x956442)
    }
  }
  if(!detalle)for(const y of [2.859,3.526])box(3.23,y,-.349,6.58,.132,.121,0xb18a62)
}

// Las iniciales están dispuestas como en las insignias circulares de la CNS.
function emblema(g,x,y,d,r) {
  g.ring(x,y,d,0,0,r*.96,0xe3e6dc,18)
  g.ring(x,y,d+.011,r*.91,r*.91,r*.061,verdeCNS,18)
  g.label('C',x,y+.438*r,d+.017,r*.621,r*.533,verdeCNS)
  g.label('NS',x,y-.176*r,d+.019,r*1.381,r*.682,verdeCNS)
  for(const lado of lados)g.panel(x+lado*r*.328,y-.971*r,d+.02,r*.331,r*.482,lado<0?0x856153:verdeCNS)
}



// Los cuerpos de la puerta tienen distinta profundidad. La rampa lateral y
// la escalera se encuentran en el umbral, bajo las dos ménsulas en V.
function hospitalMaterno(g,detalle){
  const {W,H,box,quad,panel,label,plano}=g
  const x=W*.521,d=-4.168,a=3.135,L=W-a
  if(!detalle){
    box(W/2,.137,d/2,W,.193,-d,0xb5ac9b)
    box(a+L/2,H/2,d-6.437,L,H,12.874,blanco)
    box(a+L/2,H-.021,d-5.973,L+.415,.191,13.937,cal)
    box(a+L/2,H+.127,d-6.172,L+.512,.122,14.398,verde)
    box(a/2,1.86,d+.293,a,3.391,.142,0x5c8555)
    for(let i=0;i<23;i++)box((i+.5)*a/23,1.86,d+.39,.04,3.377,.099,0x77936a)
    for(const u of [a+.193,a+4.097,W-8.527,W-3.277,W-.149]){
      box(u,H/2,d+.153,.578,H-.077,.405,verde)
    }
    box((W+a)/2,3.57,d+.117,L,.37,.277,verde)
    box((W+a)/2,6.887,d+.097,L,.311,.298,cal)
    box(a+2.063,2.158,d+.193,4.137,4.068,.538,piedra)
    for(let i=0;i<2;i++)panel(a+2.064,1.154+i*2.029,d+.467,4.127,2.032,0xc0a998,'piedra')
    box(a+2.09,4.776,d+.176,3.431,1.093,.345,0x598074)
    panel(a+2.053,5.839,d+.197,3.381,1.339,0xa5b4b0,'oficina')
    for(const y of [5.14,6.523])box(a+2.081,y,d+.274,3.559,.14,.397,cal)
    for(let i=0;i<6;i++)box(a-.081,H/2,d-.18-2.43*i,.226,H-.203,.489,verde)
    for(let j=0;j<2;j++)for(let i=0;i<5;i++){
      const costado=plano(a,d-2.41*(i+1),a,d-2.41*i)
      costado.panel(1.235,5.473+j*3.354,.032,1.768,1.759,0xaaaf9e,'oficina')
      costado.box(1.235,4.5+j*3.357,.062,1.916,.105,.127,piedra)
    }
    box(x,2.125,d+.123,3.826,3.289,.438,verde)
    panel(x,2.217,d+.356,2.874,2.523,0x78898a,'cristal')
    panel(x,1.753,d+.37,2.757,.124,0xae332b)
    for(const s of lados)box(x+s*1.594,2.225,d+.369,.382,2.551,.103,0x16372a)
    box(x,2.226,d+.376,.033,2.441,.045,0x272f35)
    box(x,.512,-2.726,3.311,.799,2.883,piedra)
    for(let i=0;i<5;i++){
      const h=.793-i*.151
      box(x,.135+h/2,-1.354+.294*i,3.307,h,.318,0xc5bdb1)
      box(x,.139+h,-1.311+.294*i,3.394,.049,.334,cal)
    }
    // Rampa perpendicular al giro de las gradas.
    const izq=x-1.652
    quad([a,.206,-1.646],[izq,.908,-1.646],[izq,.908,-3.531],[a,.206,-3.531],0xbcb4ac)
    quad([a,.179,-1.646],[izq,.179,-1.646],[izq,.903,-1.646],[a,.206,-1.646],piedra)
    box(x,4.186,-1.689,6.913,.227,4.946,0xf7f2e9)
    box(x,4.963,.749,6.703,1.363,.159,blanco)
    box(x,4.392,.842,6.728,.12,.049,verdeCNS)
    for(const s of lados){
      const u=x+s*1.842
      box(u,3.998,-1.727,.304,.181,5.173,verde)
      box(u,2.14,-.716,.283,3.744,.264,verde)
      box(u,2.196,-2.025,.26,4.347,.242,verde,.627)
    }
    // Cabina con ventanillas de atención en dos caras.
    const q=x+3.189
    box(q,1.596,-1.977,2.477,2.951,3.951,0xf8f7ee)
    box(q,2.923,-1.874,2.505,.234,4.207,verde)
    box(q,3.16,-1.954,2.721,.182,4.366,cal)
    box(q,.326,-1.977,2.523,.324,4.012,verde)
    box(q,1.544,.116,2.118,.124,.297,verde)
    panel(q,2.175,.03,2.09,1.14,0xe4e6db)
    for(const s of lados)box(q+s*1.176,1.556,-.036,.188,2.794,.218,verde)
  }else{
    for(let i=0;i<17;i++)panel(a+.435+i*.205,5.841,d+.234,.016,1.329,0xd4d9c9)
    for(let j=0;j<7;j++)panel(a+2.052,5.172+j*.212,d+.235,3.354,.017,0xcddbc6)
    box(a+.032,5.389,d+.43,.105,H,.115,0xbfa679)
    const u=x-1.731
    g.line(a,.972,u,1.669,-1.646,.043,0x578259)
    for(let i=0;i<4;i++){
      const k=i/3
      box(a+(u-a)*k,.601+.704*k,-1.646,.044,.799,.049,0x477549)
    }
    for(const s of lados)for(const y of [-.778,-2.69])box(x+s*.72,4.031,y,.097,.077,.112,0x635849)
    label('HOSPITAL MATERNO INFANTIL',x,5.354,.842,3.956,.268,verdeCNS)
    label('CHICHU WARMISPAJ Y WAWASPAJ WUASI',x,5.012,.844,4.617,.249,verdeCNS)
    label('JUAN LECHIN OQUENDO',x,4.681,.844,2.436,.151,verdeCNS)
    for(const s of lados)emblema(g,x+s*2.785,5.089,.841,.373)
    for(let j=-1;j<=1;j++){
      emblema(g,x+3.184+j*.696,2.281,.047,.303)
      const lateral=plano(x+1.952,-3.866,x+1.952,-.056)
      lateral.panel(1.854,2.266,.029,3.473,1.146,cal)
      emblema(lateral,1.815+j*1.093,2.262,.055,.374)
    }
    panel(a*.756,2.994,d+.452,.318,.343,cal)
    label('!',a*.756,2.996,d+.46,.267,.234,0x843e34)
  }
  for(const y of [5.821,9.175]){
    for(let i=0;i<4;i++)ventana(g,detalle,W-7.716+1.219*i,y,.943,1.886,cal,'cortina',d+.178,2)
    ventana(g,detalle,W-1.609,y,2.263,1.825,cal,'visillo',d+.177,3)
  }
  ventana(g,detalle,W-1.961,2.212,3.341,1.923,cal,'visillo',d+.171,5)
  verja(plano(x+4.482,0,W,0),detalle)
}

function tanqueMaterno(g,detalle){
  const {W,H,box,panel,round,line}=g
  const q=W*.599,x=W*.687,d=-12.938
  const piedra=0xbcaa92,borde=0x9a8569
  if(!detalle){
    zocalo(g,.938,0x4b746d,'estuco')
    box(W/2,H+.042,-3.82,W,.096,7.715,0xaca99a)
    panel(q,1.826,.032,1.761,2.842,0x433635)
    panel(q,1.988,.039,1.582,1.114,0xac6354)
    box(q,.348,.089,1.883,.171,.251,0xa49988)
    box(q,1.814,.061,.067,2.818,.072,0xa06a5a)
    // La tapa, las cartelas y el fuste se ven por encima de la tapia.
    round(x,0,10.438,d,.426,piedra,.367,16)
    round(x,9.975,11.648,d,.382,piedra,1.131,16)
    round(x,11.584,11.796,d,2.192,borde,2.194,24)
    round(x,11.796,13.421,d,2.117,piedra,2.117,28)
    round(x,13.421,13.643,d,2.224,borde,2.264,28)
    round(x,13.642,13.881,d,2.244,piedra,.008,28)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      const costilla=g.plano(x,d,x+2.317*cos(a),d+2.317*sin(a))
      for(const s of lados){
        costilla.quad([.272,9.727,s*.109],[2.311,11.419,s*.109],[2.311,11.761,s*.109],[.272,11.761,s*.109],piedra)
      }
      costilla.quad([.272,9.727,-.109],[.272,9.727,.109],[2.311,11.419,.109],[2.311,11.419,-.109],borde)
      costilla.box(2.298,11.593,0,.044,.349,.222,piedra)
    }
    return
  }
  for(const s of lados){
    for(const y of [.926,2.862])for(const t of lados)line(q+.426*s-.387,y-.321*t,q+.426*s+.387,y+.321*t,.064,.032,0x965e58)
    panel(q+s*.471,2.118,.055,.39,.641,0x5488b1,'afiches')
    box(q+s*.124,1.879,.106,.052,.263,.075,0x583d35)
  }
  for(let i=0;i<42;i++){
    const a=i*2*PI/42
    round(x+cos(a)*2.12,11.792,13.467,d+sin(a)*2.12,.023,borde,.023,4)
  }
  for(const [a,b,y] of [[.46,q-1.456,1.603],[q+1.084,W-.382,1.51],[.28,4.092,.693]])garabato(g,a,b,y,0x48443c,.047)
  for(const s of lados){
    g.ring(W*.161+s*.299,1.812,.067,.198,.328,.047,0x38453e)
    g.ring(W*.161+s*.228,1.765,.071,0,0,.134,0x424b44)
  }
  g.label('TE AMO',W*.161,1.153,.068,1.853,.431,0x63786c)
}

// Sala antigua revestida de cal. La galería acristalada comparte los
// faldones y las molduras de la fachada que dobla hacia 6 de Octubre.
function pabellonAntiguo(g,detalle){
  const {W,H,box,panel,quad,plano}=g
  const a=5.19,b=24.184,frente=-3.422,d=-2.527
  verja(g,detalle,true)
  tejado(g,detalle,a-.098,W+.043,H,-2.776,4.347,1.89,1.592)
  if(!detalle){
    box((W+a)/2,H/2,frente-4.172,W-a,H,8.344,cal)
    box((W+a)/2,.981,frente+.055,W-a,1.396,.144,verde)
    box((W+a)/2,1.603,frente+.163,W-a,.121,.227,0x61856c)
    box((b+a)/2,.913,d-.869,b-a,1.279,1.914,verde)
    box((b+a)/2,1.516,d-.551,b-a,.138,1.334,0xd8c8b6)
    box((b+a)/2,3.301,d-.511,b-a,3.418,1.028,0xe7d2ae)
    box((b+a)/2,4.819,d-.562,b-a,.193,1.391,carmin)
    box((b+a)/2,4.384,d-.531,b-a,.139,1.338,carmin)
    box(a,3.057,frente-.951,.254,3.753,1.731,verde)
    for(let i=0;i<12;i++){
      const x=a+((i+.5)/12)*(b-a)
      panel(x,3.069,d+.033,1.418,2.531,0xe3d3bf,i%3===0?'cortina':'cristal')
      box(x-.731,3.181,d+.036,.134,3.178,.127,i%4===0?cal:carmin)
      box(x,3.898,d+.067,1.524,.069,.088,carmin)
      box(x,1.792,d+.073,1.537,.081,.104,carmin)
    }
    // La silueta del frontis desciende en dos curvas junto a los pináculos.
    const cx=20.2
    for(const s of lados){
      const point=(i,t)=>{
        const x=i/15
        return [cx+s*x*3.816,i===0?7.824+t:7.69-1.336*(1-cos(x*PI))*.5+t,d-.317]
      }
      for(let i=0;i<15;i++){
        const p=point(i,0),q=point(i+1,0)
        quad([p[0],4.938,p[2]],[q[0],4.938,q[2]],q,p,cal)
        quad(p,q,point(i+1,.124),point(i,.124),0xece2d2)
      }
      box(cx+3.718*s,5.887,d-.462,.276,2.161,.353,cal)
      box(cx+3.718*s,7.074,d-.463,.168,.318,.182,cal)
    }
    box(cx,7.703,d-.375,.225,.726,.357,cal)
    box(cx,8.242,d-.367,.083,.783,.077,0x75533c)
    box(cx,8.414,d-.367,.407,.079,.092,0x75533c)
  }else{
    for(let i=0;i<12;i++){
      const x=a+((i+.5)/12)*(b-a)
      for(const s of lados)panel(x+s*.259,3.061,d+.083,.051,2.556,carmin)
      panel(x,3.081,d+.087,1.488,.044,carmin)
    }
    for(let v=a;v<W;v+=.504)box(v,H-.218,-3.052,.103,.131,.813,0x947554,-.337)
  }
  tejado(g,detalle,a-.111,b+.177,4.979,d+.456,1.246,.632,.654)
  const lateral=plano(b,d,b,frente)
  if(!detalle)lateral.panel(lateral.W*.5,3.026,.036,lateral.W,2.454,carmin,'madera')
  for(let i=0;i<6;i++){
    const x=b+(W-b)*(i+.49)/6,puerta=i===2||i===4
    if(puerta){
      if(!detalle){
        panel(x,2.523,frente+.133,1.631,3.448,0xab6953,'madera')
        panel(x,4.009,frente+.164,1.514,.513,0xd4c3ad,'visillo')
        box(x,.452,frente+.235,1.873,.638,1.051,0xbaab94)
        box(x,.302,frente+.692,2.166,.317,.794,piedra)
      }else g.frame(x,2.466,frente+.166,1.578,3.58,carmin,.097,.155)
    }else ventana(g,detalle,x,3.111,1.636,2.214,carmin,'cortina',frente+.119,3)
    if(detalle)rejas(g,x,3.156,frente+.263,1.611,2.137,0x6f3d2f)
  }
}
export const maternoBelzu={pabellonMaterno,hospitalMaterno,tanqueMaterno,pabellonAntiguo,costadoMaterno}

function costadoMaterno(g,detalle) {
  const {W,H,box,panel,plano}=g
  const u=W-4.448
  if(!detalle){
    const b=W-8.697
    box(W-u+b/2,H*.5,-4.148,b,H,8.096,0xd7debf)
    box(W-u+b/2,H+.03,-4.36,b+.161,.209,9.482,cal)
    box(W-u+b/2,H+.241,-4.36,b+.189,.221,9.66,verde)
    for(const y of [3.346,6.633,10.021])box(W-u+b/2,y,-.067,b,.581,.317,verde)
    box(W-2.22,2.08,-2.326,4.439,4.174,4.711,0xe4c184)
    box(W-2.277,4.241,-2.017,4.654,.119,4.441,0xbcb5a7,-.121)
    panel(W-2.294,1.604,.09,1.682,2.962,0xa97651,'madera')
    panel((W-u)/2,1.535,.038,W-u,2.838,0x41663b,'cochera')
    for(const x of [W-u-.106,.117])box(x,1.69,-.185,.218,3.377,.424,verde)
    for(let i=0;i<21;i++)box(.238+i*.193,1.514,.068,.038,2.726,.008,0x547048)
  }
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    ventana(g,detalle,6.131+i*3.493,2.043+j*3.367,2.603,1.47,cal,'cortina',-.013,4)
  }
  verja(plano(4.511,0,W-4.441,0),detalle)
}
