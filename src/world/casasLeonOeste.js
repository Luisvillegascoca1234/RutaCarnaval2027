import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {cal,nogal,hierro,garabato,vano,zocalo} from './potosiNorteCasas'

function casaFajasLeon(g,detalle){
  const {W,H,box,band,panel}=g
  const paso=W/3
  if(!detalle){
    for(const y of [3.657,6.764,H-.09])band(y,.191,.386,0xf4e7d0)
    zocalo(g,.884,0x9e8d77)
    for(let i=0;i<=3;i++){
      const a=.176+i*(W-.352)/3
      box(a,H*.5,.138,.351,H,.286,0xfff5e3)
      box(a,1.716,.199,.454,3.219,.181,0xe6dece)
    }
    panel(.501*W,2.857,.18,paso*.576,.514,0xd6c7ac,'afiches')
  }else{
    box(.501*W,3.187,.147,paso*.618,.083,.313,cal)
    garabato(g,W*.724,W*.815,1.479,0x755135)
  }
  for(let j=0;j<3;j++){
    const a=paso*(j+.5)
    for(const y of [5.44,8.598]){
      const b=paso*.577
      ventana(g,detalle,a,y,b,1.87,nogal,y>8?'cortina':'visillo',.057,3)
      if(detalle&&y>8)g.railing(a,7.694,.191,b+.138,.841,0x5c4532)
    }
    vano(g,detalle,a,j===1?paso*.578:1.31,2.973,nogal,j===1?'cristal':'madera')
  }
}

function galeriaLeon(g,detalle){
  const {W,H,panel,box,band}=g
  const ocre=0xb98c62
  if(!detalle){
    band(H-.174,.167,.594,0x855342)
    band(3.612,.515,.327,0xceb899)
    band(4.153,1.118,.265,0xd5a976)
    for(const k of [.021,.502,.979])box(W*k,H*.5,.153,.423,H,.346,0xf3e1c0)
    box(W/2,4.691,.239,W,.114,.273,0xe4cba3)
    for(const x of [.167,.643])panel(W*x,1.832,.036,.226*W,2.281,0x85746a,'malla')
  }else{
    for(const x of [.167,.643])rejas(g,W*x,1.818,.169,.226*W,2.272,0x584133)
    for(let i=0;i<31;i++)box(W*(i+.5)/31,H-.316,.289,.119,.145,.733,nogal)
    for(let j=0;j<2;j++)g.railing((j+.5)*W/2,4.757,.326,W*.45,.392,0x894439)
  }
  for(const a of [.37,.853])vano(g,detalle,W*a,1.299,2.886,ocre)
  for(const a of [.255,.741])ventana(g,detalle,W*a,5.689,W*.437,2.027,0x6e452b,'visillo',.049,6)
}

// El alero de teja de la casa contigua al almacén ha cedido sobre dos
// dinteles. La pendiente de la canal y los cabios siguen esa curva.
function aleroHundido(g,detalle){
  const {W,H,panel,box,quad,frame,line,r}=g
  const base=a=>H+.116-.453*Math.sin(Math.PI*a)-.093*Math.sin(4*Math.PI*a)
  if(!detalle){
    zocalo(g,.863,0x937660)
    box(W/2,(H-.757)*.5,-3.234,W,H-.757,6.46,0x987658)
    for(let i=0;i<6;i++)panel(W*(i+.5)/6,H*.437,.018,W/6,H*.871,i%3?0xc59163:0xd3ae84,'estuco')
    for(let i=0;i<20;i++){
      const a=i/20,b=(i+1)/20,x=W*a,X=W*b,y=base(a),Y=base(b)
      quad([x,H-.955,0],[X,H-.955,0],[X,Y+.1,0],[x,y+.1,0],0xc4946e)
      for(const [d,D] of [[-.391,3.484],[3.484,6.911]]){
        const h=(k,s)=>base(s)+(k===3.484?1.136:.112)
        quad([x,h(d,a),-d],[X,h(d,b),-d],[X,h(D,b),-D],[x,h(D,a),-D],0xaa6342)
      }
      line(x,y,X,Y,.199,.137,0x754932)
    }
  }else{
    for(let i=0;i<64;i++) {
      const a=(i+.5)/64,x=W*a,y=base(a)
      box(x,y+.112,.348,.159,.117,.352,i%7?0xb77248:0x87583e,-.236)
      if(i%3===2)box(x,y-.023,.193,.143,.144,.543,0x714832,-.159)
    }
    for(let i=0;i<12;i++){
      const x=r()*W,y=1.352+r()*2.537
      panel(x,y,.04,.277+r()*.47,.162+r()*.132,0xa8805c,'piedra')
    }
    garabato(g,.067*W,.178*W,1.423,0xa75632,.079)
    for(const k of [.845,.89,.955]){
      const x=k*W
      box(x,.49,.163,.409,.958,.317,0x9c7455)
      panel(x,.367,.324,.422,.516,0xb49269,'piedra')
    }
  }
  for(const f of [.149,.363,.592,.795]){
    const x=f*W
    if(f===.795){
      if(!detalle)panel(x,1.716,.078,1.607,2.932,0xa87c57,'piedra')
    }else vano(g,detalle,x,1.496,2.896,0x8e633d,'madera',f===.363?0xca9c4b:0xb09c7b,.087)
    if(!detalle)frame(x,1.624,.191,1.746,3.003,0xdcb998,.209,.19)
    else box(x,3.269,.146,2.274,.137,.292,0x935d3d)
  }
}

function enrejadaLeon(g,detalle){
  const {W,H,box,panel,p,band}=g
  const alta=p.h>6
  const ventanas=alta?[.114,.381,.635,.876]:[]
  const puertas=alta?[.177,.57,.861]:[.517]
  const c=0x847158
  if(!detalle){
    zocalo(g,1.027,p.zocalo||0xb4a18a,p.zocalo?'azulejos':'piedra')
    band(H-.179,.174,.47,alta?0x785847:0xbcb39d)
    band(1.115,.063,.069,0xb0987c)
    if(alta)band(3.701,.231,.078,0xb4a18a)
    for(const k of [.072,.216,.369,.634,.879,.964]){
      const x=W*k
      panel(x,H-.556-g.r()*1.193,.031,.279+g.r()*.43,.775,0xac947a,'piedra')
    }
  }else{
    for(const x of [.259,.739]){
      box(x*W,2.522,.069,.29,.482,.156,0x7d756b)
      box(x*W,2.583,.152,.188,.176,.036,0x494335)
    }
    garabato(g,W*.053,W*.312,1.168,0x796453,.078)
  }
  for(const a of ventanas)ventana(g,detalle,a*W,5.437,a===.114||a===.635?1.12:2.641,1.46,0x5b4135,'visillo',.077,3)
  for(const a of puertas){
    const x=a*W,b=alta?a===.861?1.42:2.643:W*.541
    vano(g,detalle,x,b,2.836,c,'cortinaMetal',0x827565,.076)
    if(detalle){
      rejas(g,x,1.562,.225,b,2.728,hierro)
      for(const y of [.424,1.48,2.47])g.grille(x,y,.236,b,.334,.239,hierro)
    }
  }
}

export const casasLeonOeste={casaFajasLeon,galeriaLeon,aleroHundido,enrejadaLeon}
