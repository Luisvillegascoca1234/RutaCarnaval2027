import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const cobre=0xa36d36,nogal=0x624336,rojo=0xb13a32,azul=0x264473

function autopartesOruro(g,detalle){
  const {W,H,box,band,panel,label}=g
  if(!detalle){
    zocalo(g,.871,0xa78f73,'cemento')
    band(H-.233,.199,.112,0xb89a72)
    band(4.174,.058,.074,0x9a8374)
    box(W*.105,(H+4.047)/2,.488,W*.21,H-4.047,.952,0xe8d7b2)
    panel(W*.404,3.058,.065,W*.195,.553,azul)
    panel(W*.861,3.041,.07,W*.219,.658,0xc3503f)
  }else{
    label('AUTOPARTES',W*.404,3.191,.078,W*.184,.189,cal)
    label('ORURO',W*.404,2.963,.079,W*.152,.22,0xf6bd7e)
    label('AUTOREPUESTOS',W*.861,3.165,.098,W*.194,.207,cal)
    label('P&G',W*.86,2.901,.099,W*.088,.26,azul)
    g.panel(W*.161,2.179,.159,.324,.392,cal)
    label('5246',W*.161,2.183,.166,.276,.117,azul)
  }
  for(const [x,w,h] of [[.107,.147,3.453],[.404,.18,2.618],[.62,.089,3.109]])
    vano(g,detalle,W*x,W*w,h,0x825431,'madera',0xc7995d)
  vano(g,detalle,W*.856,W*.196,2.579,cobre,'repuestos')
  for(const [x,w] of [[.104,.186],[.416,.161],[.611,.091],[.786,.102],[.929,.103]]){
    ventana(g,detalle,W*x,5.59,W*w,1.354,cobre,'visillo',x<.2?.987:.033,4)
  }
}

// Dos casas de revoque de similar altura. A la de la derecha le
// corresponde el mirador sobre la puerta del garaje.
function casasRevoquePagador(g,detalle){
  const {W,H,p,box,band,panel}=g
  if(p.mirador){
    if(!detalle){
      zocalo(g,.674,0x747473,'cemento')
      box(W*.318,(H+3.371)/2,.252,W*.636,H-3.371,.499,0xe6dfcf)
      band(H-.075,.17,.718,0x816444)
      for(const f of [.025,.38,.618])box(W*f,3.363,.236,.192,.388,.495,0xdacfb8)
    }
    vano(g,detalle,W*.201,W*.274,2.616,nogal,'cochera',0x714a43)
    vano(g,detalle,W*.914,W*.116,2.608,nogal,'madera',0x64413c)
    for(const x of [.468,.702]){
      ventana(g,detalle,x*W,1.889,W*.147,1.615,nogal,'visillo',.042,2)
      if(detalle)g.grille(x*W,1.889,.17,W*.147,1.614,.335,hierro)
    }
    for(const x of [.188,.513,.805])ventana(g,detalle,W*x,5.493,W*.199,1.433,nogal,'visillo',x<.616?.531:.039,3)
    return
  }
  if(!detalle){
    zocalo(g,.663,0x999080,'cemento')
    band(H-.116,.175,.106,0xb39d81)
    panel(W*.839,1.93,.037,W*.126,1.838,0x9c6856,'cortinaMetal')
  }else{
    g.panel(W*.312,1.943,.029,.796,.448,0xe1dac7,'afiches')
    garabato(g,W*.191,W*.428,1.201,0x9f5b50,.045)
    g.label('EMBRAGUES',W*.569,2.347,.126,W*.177,.144,rojo,.052)
  }
  for(const x of [.126,.569]){
    const b=W*(x<.2?.113:.18)
    vano(g,detalle,W*x,b,2.703,nogal,'madera',0x824b41)
    ventana(g,detalle,W*x,5.116,b*1.221,1.371,nogal,'visillo',.041,3)
  }
}

function nogalPagador(g,detalle){
  const {W,H,panel,box,line,plano}=g
  const berenjena=0x89414a
  if(!detalle){
    zocalo(g,.821,0x9c7553,'baldosa')
    box(W/2,(H+3.364)/2,.303,W,H-3.364,.583,0xd98c51)
    for(const y of [3.579,6.635,H-.246])g.band(y,.175,.934,berenjena)
    for(const x of [.053,.48,.936])panel(x*W,(H+4.157)/2,.672,W*.071,H-4.156,0x9e907e,'piedra')
  }
  for(const i of [0,1]){
    const x=W*(i?.728:.257),w=W*(i?.391:.356)
    if(!detalle){
      box(x,1.572,.079,w,2.831,.099,0x855135)
      g.frame(x,1.572,.176,w,2.828,cal,.05)
    }else{
      // Dibujo de listón en espina, con un medallón de seis lados por hoja.
      for(let j=0;j<2;j++){
        const u=x+w*(j-.5)*.5
        for(const s of lados)for(let k=0;k<6;k++)for(const a of lados){
          const y=1.594+a*(.211+.213*k)
          line(u,y,u+s*w*.239,y-a*.221,.141,.031,0xb47949)
        }
        g.ring(u,1.59,.157,.19,.29,.047,0xc99155,6)
      }
      for(const s of lados)box(x+s*.074,1.384,.179,.043,.291,.064,hierro)
    }
    for(const j of [0,1]){
      const y=5.268+j*3.097,d=i?.985:.66
      if(!detalle)box(x,y,(d+.451)/2,w,2.03,d-.451,0x775646)
      ventana(g,detalle,x,y,w*.981,1.847,0x604939,'espejo',d+.042,5)
      if(i){
        for(const s of lados){
          const a=x+s*w*.499
          const cara=plano(a,.606,a,d+.012)
          if(!detalle)cara.panel(cara.W/2,y,.021,cara.W,1.887,0x988f82,'espejo')
        }
      }
    }
  }
  ventana(g,detalle,W*.486,1.836,W*.111,1.885,nogal,'visillo',.049,2)
  if(detalle)g.grille(W*.486,1.831,.179,W*.111,1.854,.274,hierro)
}

function accesoriosOcre(g,detalle){
  const {W,H,panel}=g
  if(!detalle){
    zocalo(g,.613,0x7b5548,'cemento')
    g.band(H-.828,.094,.117,cal)
  }
  vano(g,detalle,W*.197,W*.178,2.609,cal,'madera',0x603936)
  vano(g,detalle,W*.543,W*.303,2.613,cal,'repuestos')
  if(detalle)for(const s of lados){
    const x=W*(.54+s*.261)
    panel(x,1.686,.197,W*.145,1.317,cal)
    for(let i=0;i<5;i++)for(const a of lados)
      g.box(x+a*.171,1.219+i*.226,.224,.276,.145,.053,s<0?hierro:i%2?rojo:0xe5ae36)
  }
}

function boutiqueAuto(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.617,0xc3b8a4,'cemento')
    box(W/2,(H+3.189)/2,.417,W,H-3.189,.803,0xe08642)
    for(const x of [.031,.358,.712,.954])box(x*W,(H+3.093)/2,.451,.244,H-3.075,.942,cal)
    panel(W*.187,1.891,.052,W*.194,1.901,0xb1ab9d,'cortinaMetal')
    box(W*.487,2.921,.119,W*.46,.623,.155,azul)
    panel(W*.487,2.921,.201,W*.446,.567,cal)
  }else{
    g.label('BOUTIQUE DEL AUTOMÓVIL',W*.487,2.992,.219,W*.421,.224,rojo)
    g.label('DEPO    SUZUKI      TOYOTA    NISSAN',W*.487,2.787,.221,W*.408,.106,azul)
  }
  vano(g,detalle,W*.538,W*.21,2.586,cal,'cortinaMetal',0xb3aea8)
  vano(g,detalle,W*.837,W*.169,2.827,cal,'madera',0xe7dfcc)
  for(const [x,b] of [[.201,.252],[.531,.263],[.839,.18]])ventana(g,detalle,x*W,5.388,b*W,1.817,0x988b7b,'espejo',.846,3)
}

function portonTejaPagador(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,1.079,0xa48e75,'piedra')
    panel(W*.265,1.729,.039,W*.481,3.197,0x704334,'cochera')
    box(W*.265,H+.165,.102,W*.537,.183,.924,0xa75331,.269)
  }else for(let x=.273;x<W*.524;x+=.213)
    box(x,H+.255,.113,.121,.117,.932,0xc2774e,.269)
}

// Los miradores de esta casa abrazan el muro cortina de la escalera.
// El saliente de cada vano se forma con dos paños a distinta pendiente.
function espejosAuto(g,detalle){
  const {W,H,box,panel,line,plano}=g
  const vino=0x8b4d39
  if(!detalle){
    panel(W*.497,(H+3.227)/2,.372,W*.321,H-3.199,0x9cafa6,'espejo')
    box(W/2,H-.257,.312,W,.488,.624,0xd7ab73)
    g.band(H-.085,.108,.735,vino)
    panel(W*.374,2.933,.109,W*.286,.549,0xc87745)
  }else{
    for(let i=0;i<6;i++)panel(W*.497,3.357+1.048*i,.401,W*.307,.037,0x493831)
    g.label('ACCESORIOS',W*.374,2.932,.123,W*.247,.254,hierro)
    g.arch(W*.815,2.714,.154,W*.134,.223,.054,hierro,0x744731,15,.061)
    for(let x=.69*W;x<W*.95;x+=.179)panel(x,1.563,.122,.031,2.702,hierro)
    box(W*.542,.698,.385,.661,1.141,.453,0xb58961)
    for(const s of lados)box(W*(.105+s*.083),1.12,.339,.061,2.138,.412,0x60574f)
    for(let i=0;i<4;i++){
      const x=W*(.107+.132*i),y=2.217-.285*i
      g.ring(x,y,.427,.273,.126,.058,0x4b4642)
      for(const s of lados)line(x+s*.244,y,x+s*.286,y-.684,.429,.047,hierro)
    }
  }
  for(const f of [.169,.829])for(const a of lados){
    const cara=plano(W*(f+Math.min(a,0)*.166),a<0?.458:1.104,W*(f+Math.max(a,0)*.166),a>0?.458:1.104)
    const b=cara.W
    if(!detalle){
      cara.box(b/2,(H+3.175)/2,-.592,b+.015,H-3.175,1.18,0xe4c38d)
      for(const y of [3.527,6.675]){
        cara.band(y,.669,.021,0xdeb073)
        for(const s of lados)cara.band(y+.311*s,.059,.053,vino)
      }
    }
    for(const y of [5.186,8.319])ventana(cara,detalle,b*.5,y,b-.098,2.274,0x9c876c,y>7?'visillo':'espejo',.043,2)
  }
  vano(g,detalle,W*.814,W*.271,2.671,nogal,'cochera',0x985833)
  for(const f of [.122,.387])vano(g,detalle,W*f,W*.22,2.569,nogal,'repuestos')
}

// A Ríos le corresponde solamente el paño anterior a la ochava de
// Brayhan. Sus ventanas son rasantes y el mirador arranca en la esquina.
function riosPagador(g,detalle){
  const {W,H,box,panel}=g
  const m=W*.452,gris=0x46433e
  if(!detalle){
    zocalo(g,3.062,0xaf9171)
    zocalo(g,.969,0x514a41,'baldosa',.027)
    box(m/2,(H+3.322)/2,.354,m,H-3.322,.716,0xdeb477)
    for(const y of [3.294,4.958,6.963])box(m/2,y,.445,m,.123,.849,cal)
    panel(m*.5,5.968,.746,m,1.867,0xdacbc9,'ladrillo')
    panel(.626*W,3.406,.181,1.69,.79,0x3788a5)
    panel(W*.837,2.015,.054,W*.222,1.745,0x774339,'madera')
  }else{
    for(let j=0;j<7;j++){
      const y=.134+.436*j
      panel(W*.5,y,.034,W,.036,cal)
      for(let x=.339*(j%2);x<W;x+=.648)panel(x,y+.213,.037,.026,.438,cal)
    }
    g.label('AUTOPARTES',W*.626,3.612,.197,1.541,.149,cal)
    g.label('RÍOS',W*.626,3.356,.199,1.097,.274,cal)
    for(const s of lados)g.ring(W*.626+s*.631,3.258,.2,.102,.093,.041,gris)
  }
  vano(g,detalle,m/2,m*.626,2.902,nogal,'madera',0x9f5747)
  vano(g,detalle,W*.613,W*.132,2.886,nogal,'madera',0x9d614e)
  ventana(g,detalle,m/2,5.927,m*.805,1.847,cal,'visillo',.774,5)
  ventana(g,detalle,W*.739,5.684,W*.251,1.609,gris,'visillo',.035,3)
}

export const puertasPagador={
  riosPagador,
  autopartesOruro,casasRevoquePagador,nogalPagador,accesoriosOcre,
  boutiqueAuto,portonTejaPagador,espejosAuto,
}
