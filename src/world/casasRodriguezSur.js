import { ventana } from './carpinteria'
import { cal, hierro, lados, puertaVieja, vidrios, blanco } from './octubreNortePiezas'
import { garabato, vano, zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { tejado, cajaLuz } from './potosiCasas'
import { lajas, calamina, prohibido } from './rodriguezPiezas'

const rosado=0xf6ddd2, palo=0x8e5437, acero=0x414143, miel=0xa27652
const piedra=[0x977451,0x94745c,0xb19377,0xab8f6c,0xa88259]

function verja(g,detalle,x,b,y,h,d,color){
  const {box,panel}=g
  if (!detalle) {
    for(const u of [.182,h*.278,h-.104])box(x,y+u,d,b,.054,.061,color)
    for(const s of lados)box(x+s*b*.492,y+h/2,d,.079,h,.077,color)
    box(x,y+.264,d,b,.52,.047,color)
  } else {
    const n=Math.ceil(b/.141)
    for(let j=0;j<=n;j++) {
      const a=x+b*(j/n-.5)
      panel(a,y+h/2,d+.022,.034,h+.073,color)
      g.line(a,y+h,a+.028,y+h+.121,d+.02,.021,color)
    }
    box(x,y+h/2,d,.042,h,.079,color)
    prohibido(g,x-.252,y+h*.69,d+.081)
  }
}

function balconesRosa(g,detalle) {
  const { W,H,box,panel }=g
  const paso=W*.293, b=paso-.403
  if (!detalle) {
    g.band(H-.866,.158,.242,0xd59874)
    panel(W*.937,1.675,.052,W*.126,3.067,0x846e61)
  } else garabato(g,.663*W,.824*W,1.416,0xb0807a,.33)
  for(let j=0;j<3;j++){
    const x=paso*(j+.5), k=j===2?1:-1
    ventana(g,detalle,x,1.892,b-.342,1.679,palo,'visillo',.069,4)
    ventana(g,detalle,x,4.624,b-.471,2.133,miel,'visillo',.071,4)
    if(!detalle) {
      for(const s of lados)box(x+s*(b/2+.066),3.024,.094,.376,6.048,.264,rosado)
      box(x,j===2?1.097:1.282,.221,j===2?b:b*.313,j===2?1.901:1.639,.167,rosado)
      box(x,3.083,.391,b+.352,.163,.818,rosado)
      box(x+k*b*.144,3.682,.797,b*.684,1.138,.132,rosado)
      box(x-k*b*.45,3.641,.41,.117,1.128,.863,rosado)
      box(x,6.626,.266,b*.777,.997,.162,rosado)
    } else {
      rejas(g,x,1.876,.172,b-.33,1.701,acero)
      for(let i=0;i<6;i++) panel(x-k*b*.308,3.241+.152*i,.808,b*.299,.027,acero)
      for(const s of lados)box(x+s*b*.407,6.617,.203,.085,1.069,.481,cal)
      if(j!==2)for(let i=0;i<5;i++)panel(x+paso/2,6.32+.16*i,.264,paso-b*.813,.032,acero)
    }
  }
  verja(g,detalle,W*.933,W*.126,.13,2.819,.083,hierro)
}

function patioRosa(g,detalle) {
  const { W,box,panel }=g
  const b=.53*W
  if(!detalle) {
    box(b/2,1.649,-.131,b,3.298,.308,0xdacdb8)
    box(b/2,3.352,-.018,b+.132,.125,.591,cal)
    box(W/2,4.76,-10.614,W,9.52,5.191,0xcb8370)
    box(W*.89,3.622,-3.583,W*.227,7.243,6.928,rosado)
    box(W*.589,2.584,-7.613,W*.414,5.16,1.653,0xe3a492)
    box(W*.601,.121,-4.266,W*.788,.052,8.668,0xc6b7a5)
    for(const y of [4.948,7.721]) {
      panel(W*.529,y,-7.982,W*.42,1.757,0xe5d9ce,'visillo')
      box(W*.512,y-1.022,-7.52,W*.544,.173,1.617,cal)
    }
    for (let j=0;j<5;j++)box(W*(.359+.062*j),8.723,-7.439,.143,.153,1.624,cal)
  } else {
    for(let j=0;j<6;j++) {
      const n=j%2?7:6
      for(let i=0;i<n;i++)panel((i+.5)*b/n,.357+.515*j,.043,b/n-.059,.463,0x83817b,'cemento')
    }
    cajaLuz(g,W*.058,1.841)
    g.railing(W*.463,3.992,-6.841,W*.289,.751,hierro)
  }
  verja(g,detalle,(W+b)/2,W-b,.135,2.714,.058,hierro)
}

function calaminaSalmon(g,detalle) {
  const {W,box,panel}=g
  calamina(g,detalle,0xbb695c,0xe7a48b,5.296,1.927,.559)
  const x=.586*W
  if(!detalle) {
    zocalo(g,.945,0xafa388)
    for (const f of [.237,.667])panel(W*f,1.793,.03,.564,3.277,0x9a8567,'piedra')
    panel(x,1.799,.073,2.907,3.027,0xb68c61,'cemento')
    box(x+1.336,1.587,.127,.254,2.936,.146,0xf2e0b9)
    box(x+1.226,1.068,.159,.476,.101,.166,0xe6d3b1)
  } else {
    lajas(g,0,W,.147,.829,.022,piedra,.449)
    for(const s of lados) {
      const u=x+s*1.214
      box(u,.82,.246,.041,1.443,.051,acero)
      g.line(u,1.431,x+.225,.966,.253,.036,acero)
    }
    cajaLuz(g,W*.207,1.403,.127)
    prohibido(g,W*.119,2.351,.191)
  }
  vano(g,detalle,W*.112,3.109,2.774,0x823f39,'cochera',0xb15c54)
  puertaVieja(g,detalle,x-.536,1.235,2.826,miel,.081)
  for (const f of [.309,.456,.746,.9]) {
    const a=W*f
    ventana(g,detalle,a,1.946,2.363,1.742,miel,'visillo',.047,3)
    if(detalle) {
      for(let i=-5;i<=5;i++)box(a+i*.234,1.951,.178,.023,1.911,.018,acero)
      for(let j=0;j<4;j++)panel(a,1.217+.486*j,.193,2.62,.028,acero)
    }
  }
  if(!detalle){
    // Reparaciones en calamina sin pintar sobre el faldón rosado.
    for(const [a,b] of [[.19,.24],[.67,.162]]) {
      const p=(x,t)=>[W*x,3.449+t*1.927,.559-t*5.296]
      g.quad(p(a,.343),p(a+b,.343),p(a+b,.979),p(a,.979),0xaba69a)
    }
    box(W*.776,5.327,-4.76,.432,1.177,.53,0x95513c)
    box(W*.776,5.936,-4.76,.56,.105,.664,0x704b3d)
  }
}

function pasoMiradores(g,detalle) {
  const {W,box}=g
  if(!detalle) {
    box(W/2,.13,-5.379,W,.049,10.874,0xa99e89)
    box(W/2,10.111,-13.764,W,20.222,5.941,0xbfb6a4)
    for(const s of lados)box(W/2+s*(W/2-.121),1.816,-4.736,.24,3.633,9.527,cal)
    for(let i=0;i<6;i++)g.panel(W/2,2.307+3.11*i,-10.72,2.647,1.376,0xb6c1be,'cortina')
  }
  verja(g,detalle,W/2,W-.414,.147,2.949,.083,0x374746)
}

// Los dos miradores giran hacia el eje de la caja de escalera. Comparten
// antepechos y cotas a pesar del cambio mínimo de dirección del bordillo.
function miradoresRodriguez(g,detalle) {
  const {W,H,p,box,panel}=g
  const oeste=p.alaOeste
  const puntos=oeste?[[.216,.07],[1.064,.711],[W-.158,.711]]:[[.169,.711],[W-1.174,.711],[W-.273,.07]]
  const borde=0x70635a
  if(!detalle) {
    zocalo(g,.688,0xb7aea2,'baldosa')
    box(W/2,H+.041,.314,W,.274,1.708,0xe7dfca)
    for(const u of [.126,W-.128])box(u,H/2+.138,.094,.238,H-.262,.195,0xbfb8af)
    panel(W/2,1.968,.04,W-.641,2.518,0xf6ede2,'cortinaMetal')
    box(W/2,3.243,.104,W-.569,.163,.279,0x847865)
    box(W/2,3.522,.083,W-.444,.437,.193,0xada391)
    box(W/2,3.876,.323,W,.172,.812,0xe2d5c3)
  }
  for(let j=0;j<2;j++){
    const f=g.plano(...puntos[j],...puntos[j+1])
    if(!detalle) {
      f.panel(f.W/2,(H+3.926)/2,0,f.W,H-3.926,oeste?0xd4cbbd:0xdbd4ca,'cemento')
      f.band(H-.127,.215,.066,borde)
    }
    for(let i=0;i<7;i++){
      const y=5.431+i*2.968
      if(!detalle) {
        f.panel(f.W/2,y,.024,f.W,1.297,0xd4d5ce,'visillo')
        for(const s of lados)f.band(y+.721*s,.137,.089,borde)
      } else {
        const n=f.W>2?4:2
        for(let k=0;k<=n;k++)f.panel(k*f.W/n,y,.038,.039,1.291,borde)
        f.panel(f.W/2,y+.353,.043,f.W,.027,borde)
      }
    }
  }
  const x=oeste?W-.158:.169
  if(!detalle)box(x,(H+3.94)/2,.347,.168,H-3.94,.724,0xcfc9bc)
  if(!oeste)return
  // El costado blanco se ve a lo largo de la cubierta de la casa baja.
  const t=g.plano(W,-.03,W,-12.754)
  for(let i=0;i<7;i++)for (const f of [.188,.451,.794]) {
    ventana(t,detalle,t.W*f,5.431+i*2.968,f<.6?2.373:3.84,1.245,borde,'visillo',.054,4)
  }
}

function vanoArqueado(g,detalle,x,y,b,h,barrotes) {
  ventana(g,detalle,x,y,b,h,0x916140,'visillo',.047,4)
  if(!detalle) {
    g.arch(x,y+h/2,.159,b/2,.246,.096,0xc79076,0xb0a897,14,.09)
  } else {
    g.frame(x,y,.152,b,h,0xbe8872,.081,.093)
    g.panel(x,y+h/2+.098,.138,.041,.234,palo)
    if (barrotes)rejas(g,x,y,.181,b,h,hierro)
  }
}

function balconesArco(g,detalle) {
  const {W,H,box,panel}=g
  if (!detalle) {
    zocalo(g,.826,0xb0967d,'baldosa')
    g.band(H-.043,.132,.273,cal)
    panel(.756*W,1.562,.077,1.414,2.896,0x57473c,'madera')
    box(.761*W,1.52,.18,.236,2.798,.347,cal)
  }
  for (const f of [.084,.62,.879])puertaVieja(g,detalle,W*f,1.147,2.788,miel,.086)
  vanoArqueado(g,detalle,W*.323,1.991,2.431,1.381,true)
  for(let j=0;j<4;j++) {
    const y=3.229+j*3.114
    for (const f of [.142,.535,.851])vanoArqueado(g,detalle,W*f,y+1.471,f<.7?2.813:2.125,1.578)
    const x=W*.334, b=.659*W
    if(!detalle){
      box(x,y,.453,b,.241,1.01,cal)
      box(x,y+.358,.941,b,.518,.134,blanco)
      panel(.344*W,y+1.411,.169,1.182,2.51,0xca9b6b,'madera')
      for (const s of lados)box(x+s*b*.49,y+.332,.454,.124,.638,.879,cal)
    } else {
      for(let i=0;i<4;i++)box(x,y+.654+i*.147,.952,b-.121,.026,.039,acero)
      for(let j=0;j<7;j++)box(x+b*(j/6-.5),y+.874,.951,.035,.526,.042,acero)
      for(const s of lados)box(x+s*b*.49,y+1.085,.472,.037,.041,.98,acero)
      box(x,y+1.515,.213,.037,.174,.09,palo)
    }
  }
  if(!detalle) {
    box(.33*W,H-.136,.53,W*.672,.278,1.213,cal)
    for(const s of lados) {
      const a=.333*W, b=a+s*.332*W
      g.quad([a,H-.04,1.031],[b,H-.04,1.031],[b,H+.181,1.031],[a,H+.77,1.031],cal)
      g.line(a,H+.79,b,H+.2,1.043,.122,0xb48d76)
    }
  }
}

function puertaTejada(g,detalle) {
  const { W,H,box }=g
  if (!detalle) {
    box(W/2,.114,-4.07,W,.063,8.218,0xb8a990)
    box(W/2,3.24,-8.584,W,6.48,1.448,0x9b826a)
    for(const s of lados) {
      const u=W/2+s*(W/2-.278)
      box(u,H/2,-.163,.536,H,.467,cal)
      box(u,.572,.098,.589,.934,.486,0x8f7a65)
    }
  } else for(const s of lados) {
    const u=W/2+s*(W/2-.278)
    for (let j=0;j<13;j++) {
      const r=.43*(g.r()-.5)
      g.quad([u-.033,1.049,.129],[u+.035,1.049,.129],[u+r,1.347+g.r()*.342,.281],[u+r,1.373,.281],j%2?0x718b48:0x547541)
    }
  }
  tejado(g,detalle,{fondo:1.134,alto:.479,d:.519,tono:0xbf6750})
  verja(g,detalle,W/2,W-1.053,.132,2.776,-.39,0x242c31)
}

export const casasRodriguezSur = {
  balconesRosa, patioRosa, calaminaSalmon, pasoMiradores, miradoresRodriguez, balconesArco, puertaTejada,
}
