import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato, vano, zocalo } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'

const maiz=0xd9b475, verde=0x38725c

// La calle lateral se ve desde los dos cruces. El hastial ocre y la
// caja de vidrio verde del extremo occidental se reconocen desde Potosí.
function hastialRodriguez(g,detalle){
  const {W,H,box,panel,quad}=g
  const fondo=10.67,saliente=.967,falde=1.017
  if(!detalle){
    zocalo(g,.531,0x9f9c71)
    box(W/2,4.649,saliente/2,W,3.026,saliente,maiz)
    box(W/2,H-.068,.389,W,.128,1.713,verde)
    for(const x of [0,W]){
      quad([x,H,.956],[x,H,-fondo],[x,H+1.163,-5.036],[x,H,.956],maiz)
    }
    for(const [a,b] of [[1.174,-5.036],[-fondo-.229,-5.036]])
      quad([-.193,H,a],[W+.182,H,a],[W+.182,H+1.172,b],[-.193,H+1.172,b],0x7c7569)
    panel(W*.333,.706,.043,W*.66,1.134,0x89a78a,'estuco')
    box(W*.624,1.582,.077,.172,3.054,.158,verde)
    box(W*.199,1.581,.091,.157,3.067,.153,verde)
    g.round(W*.653,H+.385,H+1.658,-4.572,.538,0x3e5677,.538,13)
    g.round(W*.653,H+1.611,H+1.696,-4.572,.546,0x273d5c,.542,13)
  }
  // Las dos hojas del costado se abren al patio de la tapia anterior.
  const lateral=g.plano(0,-fondo,0,0)
  for(const x of [.306,.597])ventana(lateral,detalle,fondo*x,4.829,1.531,1.306,verde,'visillo',.087,2)
  const ventanal=g.plano(0,-1.603,0,saliente)
  ventana(ventanal,detalle,ventanal.W/2,4.941,ventanal.W-.13,1.987,verde,'visillo',.064,4)
  ventana(g,detalle,W*.211,4.941,W*.404,1.982,verde,'visillo',falde,6)
  ventana(g,detalle,W*.757,4.945,W*.345,1.423,verde,'visillo',falde,4)
  vano(g,detalle,W*.343,1.142,2.789,verde,'metal',0x69946d)
  vano(g,detalle,W*.833,1.393,2.83,nogal,'madera',0xb28667)
  for(const f of [.105,.507])ventana(g,detalle,W*f,1.992,W*.152,1.281,verde,'visillo',.084,2)
  if(!detalle){
    // Astas de las dos matrículas consecutivas, inclinadas hacia el eje.
    const colores=[0xc43b30,0xe6be34,0x317b42]
    for(const [x,h] of [[.398,4.827],[.761,3.262]]){
      const lado=g.plano(W*x,.767,W*x,2.638)
      lado.line(.294,h,1.426,h+1.089,.029,.053,nogal)
      lado.flag(1.419,h+1.083,0,.847,1.115,colores)
    }
  }
}

function pilastrasRodriguez(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.794,0xa59177)
    g.band(H-.089,.217,.546,0xb98a5c)
    g.band(3.159,.187,.38,0xae8364)
    for(const f of [.194,.622,.947])box(W*f,4.864,.104,.136,H-2.928,.204,0xa15d4c)
    panel(W*.066,3.66,.032,W*.111,H-.423,0x827368,'cemento')
  }
  vano(g,detalle,W*.469,1.638,2.758,0x88553d)
  for(const x of [.415,.79])ventana(g,detalle,W*x,4.894,W*.172,1.686,0x754237,'visillo',.067,2)
  ventana(g,detalle,W*.803,2.041,1.031,1.26,verde,'visillo',.058,2)
}

function galeriaRodriguez(g,detalle){
  const {W,H,box,panel}=g
  const d=-3.652,crema=0xf4d7a5
  if(!detalle){
    // Se ve la medianera de ladrillo por encima de las dos casas bajas.
    box(W*.618,H/2,d-5.323,W*.758,H,10.662,0xc77f58)
    const lateral=g.plano(W,d,W,d-10.645)
    for(let j=0;j<3;j++){
      const y=(j+.5)*H/3
      for(let i=0;i<3;i++)lateral.panel(1.777+i*3.55,y,.031,3.55,H/3,0xe7c4ad,'ladrillo')
      lateral.panel(5.32,y+H/6-.12,.042,10.641,.181,0x9e7c66)
    }
    box(W*.487,H/2,d-5.448,W*.92,H-.916,9,0xa69d91)
    box(W*.489,.095,d*.5,W,.077,-d,0x9a8e7a)
    for(const [a,b] of [[0,.343],[.545,.752]]){
      const x=(a+b)*W/2,w=(b-a)*W
      box(x,.567,-.082,w,1.117,.193,0xbd936d)
      panel(x,.626,.036,w,1.026,0xcaa979,'piedra')
      box(x,1.184,.013,w,.103,.314,0xe3c195)
      for(const u of [a,b])box(W*u,1.368,-.053,.167,2.664,.194,0x978061)
    }
    box(W*.878,1.383,-.187,W*.247,2.744,.346,0xb89d83)
    box(W*.868,2.851,-.039,W*.266,.092,.618,0x9f693f,-.253)
  }
  if(detalle)for(const [a,b] of [[0,.343],[.545,.752]])g.railing(W*(a+b)/2,1.231,.032,W*(b-a),1.222,0x3e6852,true)
  vano(g,detalle,W*.445,W*.187,2.529,verde,'metal',0x779b79,-.09)
  vano(g,detalle,W*.481,W*.191,2.819,nogal,'madera',0xcb9d78,d+.071)
  for(const [a,b] of [[.313,.184],[.609,.358]]){
    const x=W*(a+b*.5),w=W*b,k=w*.223
    const puntos=[[x-w*.5,d],[x-w*.5+k,d+1.132],[x+w*.5-k,d+1.132],[x+w*.5,d]]
    for(let i=1;i<puntos.length;i++){
      const f=g.plano(...puntos[i-1],...puntos[i])
      const ancho=f.W
      if(!detalle){
        f.panel(ancho/2,6.383,.034,ancho,H-3.192,0xba855a,'estuco')
        for(const y of [3.409,5.18,6.802,8.333,H-.162])f.box(ancho/2,y,.044,ancho+.059,.156,.206,crema)
        for(const y of [4.177,7.435]){
          if(i===2){
            const n=w>3.5?5:3
            for(let j=0;j<n;j++)for(const h of lados)f.ring(ancho*(j+.5)/n,y+.176*h,.066,0,0,.085,0x69463c,6)
          }
        }
      }
      for(const y of [5.96,9.002])ventana(f,detalle,ancho/2,y,ancho-.131,1.219,0x654637,'cortina',.082,Math.ceil(ancho/.61))
    }
  }
}

function bajaRodriguez(g,detalle){
  const {W,H,p,panel,box}=g
  const roja=p.roja
  if(!detalle){
    zocalo(g,.929,roja?0xb09d85:0xb49f8c)
    g.band(H-.058,.107,.172,0xe6d5b5)
    if(roja){
      box(.243*W,2.046,.039,.109,H-.286,.087,0x988970)
      box(W*.11,2.948,.079,1.402,.171,.233,0xd99b75)
    }
  }else{
    if(roja)desconchon(g,W*.73,.92,W*.138,1.377,.039,0xab816b)
    const x=W*(roja?.755:.909)
    box(x,.742,.066,.312,.548,.119,0x877665)
    panel(x,.742,.135,.216,.417,0xc5bcb3)
    if(!roja){
      box(.941*W,H*.493,.05,.086,H-.147,.07,0xa49881)
      box(.922*W,1.953,.091,.33,.376,.149,0x6e6252)
    }
  }
  if(roja)vano(g,detalle,.126*W,1.187,2.691,0x9f7758,'madera',0xe1bd91)
  vano(g,detalle,W*(roja?.885:.789),1.037,2.763,roja?0x63513e:0xc78a51,'madera',roja?0x987b5a:0xffb561)
  const x=W*(roja?.539:.247)
  ventana(g,detalle,x,1.98,1.651,1.356,0xd4c4a1,'visillo',.046,2)
  if(detalle)g.grille(x,1.971,.160,1.627,1.392,.194,0xbfad8b)
}

function cocheraRodriguez(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,H/2,-2.631,W,H,1.551,0xd5c5b1)
    for(const x of [.05,W-.049])box(x,H/2,-1.03,.096,H,2.068,0xeee9de)
    box(W/2,.134,-.953,W,.046,1.901,0xa39380)
    box(W/2,3.063,-1.713,W,.112,.955,0x655143,-.419)
    panel(W/2,2.892,-1.839,W,.683,0x302f29)
  }else{
    for(let i=0;i<6;i++)box(W/2,2.881+i*.082,-1.225-i*.145,W,.036,.044,0x9c8066)
    for(let j=0;j<8;j++)panel(W*(j+.5)/8,2.747,-1.703,W/8-.066,.228,0xe2ddd2)
    for(let j=0;j<11;j++)panel(W*.5,.437+j*.191,-1.721,W*.928,.016,0x5c3522)
  }
  vano(g,detalle,W*.5,W-.189,2.429,0x653c2a,'madera',0xb97852,-1.785)
}

// Azotea en el pequeño predio contiguo a PROMED. La perfilería sobresale
// por encima del parapeto y deja a la vista el tanque verde.
function tanqueRodriguez(g,detalle){
  const {W,H,box}=g
  const hierro=0x5d5244, ocre=0xc6af86
  if(!detalle){
    zocalo(g,.916,0x8e7f6d)
    g.band(H-.064,.117,.182,ocre)
    g.round(W*.648,H-.319,H+1.098,-1.431,.693,0x378c66,.688,15)
    g.round(W*.648,H+1.098,H+1.208,-1.431,.731,0x236f58,.513,15)
    for(const d of [-.119,-3.612])for(const f of [.048,.491,.953])box(W*f,H+.728,d,.066,1.513,.057,hierro)
    box(W/2,H+1.462,-1.916,W,.058,3.739,0xe7d7b7)
  }else{
    for(const h of [H+.637,H+1.432])box(W/2,h,-.069,W,.043,.036,hierro)
    for(let k=0;k<7;k++)box(W*(k+.5)/7,H+1.421,-1.91,.039,.051,3.616,hierro)
    for(let j=0;j<17;j++)box(W*(j+.5)/17,H-.029,.139,.233,.131,.161,0xbf795c)
  }
  vano(g,detalle,W*.762,1.178,2.722,nogal,'madera',0x995447)
  ventana(g,detalle,W*.435,4.821,1.648,1.308,0xb29772,'visillo',.047,2)
  if(detalle)g.grille(W*.435,4.821,.168,1.645,1.307,.366,0x5b5646)
}

function aleroRodriguez(g,detalle){
  const {W,H,box,quad,panel}=g
  const teja=0xab6246
  if(!detalle){
    zocalo(g,1.283,0xa69883)
    for(const [a,b] of [[0,W*.543-.593],[W*.543+.593,W*.812-.593],[W*.812+.593,W]])
      box((a+b)/2,1.348,.067,b-a,.102,.142,0xd5c9b1)
    g.band(H-.153,.149,.223,0x624e3f)
    // Borde irregular del paño rojizo bajo la teja.
    const p=(t,y,d)=>[W*(.253+.57*t),y,d]
    for(let j=0;j<11;j++){
      const a=j/11,b=(j+1)/11
      const borde=t=>p(t,H-.711-.21*Math.sin(t*3.1416),.988+.151*Math.sin(t*5.9))
      quad(p(a,H-.264,.762),p(b,H-.264,.762),borde(b),borde(a),j%2?0xc87961:0xd18367)
    }
    box(W/2,H+.491,-2.862,W+.049,.193,7.37,teja,-.244)
  }else{
    const n=Math.round(W/.246)
    for(let j=0;j<n;j++){
      const x=(j+.5)*W/n
      box(x,H-.138,-.157,.159,.211,2.187,j%2?0xc68363:0xb87658,-.247)
      if(j%3===1)box(x,H-.358,.283,.094,.141,.783,0x845d43)
    }
    for(const x of [.313,.636,.72])desconchon(g,x*W,1.997,.622,.619,.044,0x92806d)
    panel(W*.911,2.167,.059,.219,.311,0x917e67)
  }
  for(const x of [.543,.812])vano(g,detalle,W*x,1.031,2.464,nogal,'madera',0xb09072)
  ventana(g,detalle,W*.218,1.984,1.283,1.191,0x857361,'visillo',.061,2)
  if(detalle)for(let j=0;j<6;j++)box(W*.218+(j-2.5)*.201,1.974,.16,.035,1.138,.039,0x614d39)
}

function blancoRodriguez(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.623,0x654b4b,'cemento')
    g.band(4.917,3.154,.556,0xf1eadc)
    g.band(H-.117,.179,.638,0x835139)
    g.band(3.304,.162,.62,0xbb9f79)
    panel(W*.281,H-.797,.586,W*.442,1.212,0x524336,'madera')
  }else{
    for(const f of [.019,.501,.942])box(W*f,4.984,.623,.088,3.194,.137,0xa29b81)
    for(let i=0;i<16;i++)box(W*(i+.5)/16,H-.273,.48,.084,.089,.571,nogal)
  }
  for(const f of [.23,.704]){
    const x=W*f
    ventana(g,detalle,x,4.916,W*.289,1.447,hierro,'visillo',.625,4)
    if(f>.5){
      ventana(g,detalle,x,1.979,W*.27,1.387,hierro,'visillo',.051,3)
      if(detalle)g.grille(x,1.979,.184,W*.273,1.389,.295,hierro)
    }else vano(g,detalle,x,W*.315,2.835,0x483936,'porton',0x7a6656)
  }
}

function esquinaCruda(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    for(let j=0;j<3;j++)panel(W/2,(j+.5)*H/3,.028,W,H/3,0xe5c2ad,'ladrillo')
    for(const y of [3.281,6.146,H-.089])g.band(y,.194,.162,0x9b8172)
    for(const f of [.038,.508,.966])box(W*f,H/2,.064,.176,H,.122,0x9a8374)
    panel(W*.215,4.661,.084,W*.117,.509,0x3c3930)
    panel(W*.724,4.668,.084,W*.145,.598,0x3c3930)
  }
  vano(g,detalle,W*.702,W*.333,2.92,0x693b31,'metal',0x935447)
  ventana(g,detalle,W*.257,2.119,1.122,1.246,0x805643,'visillo',.086,2)
  for(const u of [.259,.729])ventana(g,detalle,W*u,7.784,W*.232,1.276,0x6d493b,'cortina',.115,2)
}

function vueloRodriguez(g,detalle){
  const {W,H,box,panel}=g
  const dorado=0xe4c599,rojo=0xa34f46
  if(!detalle){
    zocalo(g,.887,0xc36b60,'cemento')
    g.band(2.819,.293,.227,rojo)
    box(W*.5,3.148,.189,W,.432,.429,rojo)
    for(const [a,b,d] of [[0,.392,1.146],[.392,.609,.467],[.609,1,.925]]){
      const w=(b-a)*W,x=(a+b)*W*.5
      box(x,(H+3.268)/2,d*.5,w,H-3.227,d,dorado)
      box(x,H-.516,d*.5,w,.166,d+.253,0xd9aa79)
      box(x,H-.668,d*.5,w,.072,d+.307,0x935043)
      for(const f of [a,b])box(W*f,5.237,d,.122,2.347,.143,0xa25844)
    }
    box(.161*W,1.427,.101,.231,2.579,.287,cal)
    for(const x of [.377,.853])panel(W*x,1.451,.036,.483,2.679,0xd8b688,'cemento')
  }else{
    box(W*.429,H*.5,.521,.059,H+.214,.062,0x74463a)
    for(const x of [.052,.29,.68,.944])box(x*W,H-.779,1.045,.107,.136,.426,0x754334)
  }
  for(const [x,b,d] of [[.116,.124,1.154],[.294,.126,1.154],[.493,.104,.481],[.712,.129,.94],[.887,.123,.94]]){
    ventana(g,detalle,x*W,5.043,b*W,1.561,0x863e32,'visillo',d+.034,3)
    if(detalle)g.frame(x*W,5.042,d+.175,b*W+.098,1.693,0xcb925b,.069,.095)
  }
  for(const x of [.352,.507,.767]){
    ventana(g,detalle,x*W,1.823,W*.124,1.338,nogal,'visillo',.076,3)
    if(detalle){
      g.grille(x*W,1.822,.162,W*.124,1.341,.276,0x723f3a)
      g.frame(x*W,1.821,.194,W*.124+.081,1.408,0xedce94,.082,.126)
    }
  }
  vano(g,detalle,W*.093,1.421,2.534,0x804a3a,'madera',0xc69a7b)
  vano(g,detalle,W*.915,1.168,2.716,0x664839,'metal',0xc49478)
  if(detalle)garabato(g,.13*W,.269*W,.41,0x7d453a,.071)
}

export const desdePotosiRodriguez={hastialRodriguez,pilastrasRodriguez,galeriaRodriguez,bajaRodriguez,
  cocheraRodriguez,tanqueRodriguez,aleroRodriguez,blancoRodriguez,esquinaCruda,vueloRodriguez}
