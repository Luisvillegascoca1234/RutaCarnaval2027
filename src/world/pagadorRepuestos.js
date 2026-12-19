import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const rojo=0xb12f2a,azul=0x324b70,nogal=0x603e32

// Pagador, acera de poniente entre León y 1 de Noviembre. La base de
// sillares de la esquina sigue por la ochava, donde abre el primer local.
function sillarPagador(g,detalle){
  const {W,p,box,panel,band}=g
  if(!detalle){
    zocalo(g,3.135,0x9e977a)
    band(3.635,.178,.197,cal)
    band(7.561,.185,.182,cal)
    if(p.ochava)band(7.297,.093,.162,0xd1b77d)
  }else{
    const n=Math.max(2,Math.round(W/.98)),b=W/n
    for(let j=0;j<=7;j++){
      const y=.117+j*.441
      panel(W*.5,y,.022,W,.033,cal)
      if(j!==7)for(let k=0;k<n;k++)panel((k+(j%2)*.5)*b,y+.221,.023,.032,.437,cal)
    }
  }
  const n=p.ochava?1:8,b=W/n
  for(let i=0;i<n;i++){
    const x=b*(i+.5),w=b*.647
    ventana(g,detalle,x,5.528,w,1.443,0x613535,'visillo',.034,3)
    if(detalle)g.frame(x,5.509,.157,w+.135,1.559,cal,.058,.088)
  }
  const vino=0x923c3c
  if(p.ochava){
    vano(g,detalle,W/2,1.589,2.921,nogal,'repuestos')
    return
  }
  for(const [x,w] of [[.041,.055],[.266,.071],[.934,.084]])
    vano(g,detalle,W*x,W*w,2.989,nogal,'porton',vino)
  for(const [x,w] of [[.147,.091],[.769,.108]])
    if(!detalle)panel(W*x,2.112,.041,W*w,1.941,vino,'porton')
  for(const f of [.539,.656])ventana(g,detalle,W*f,2.105,W*.091,1.832,nogal,'visillo',.044,4)
  vano(g,detalle,W*.397,W*.09,2.957,nogal,'repuestos')
  if(detalle){
    const ganchos=g.plano(W*.439,.157,W*.47,.871)
    const a=ganchos.W
    ganchos.box(a/2,1.325,.011,a,2.22,.065,cal)
    for(let i=0;i<4;i++){
      const u=(i+.5)*a/4
      ganchos.panel(u,1.754,.054,.042,.879,hierro)
      ganchos.panel(u,.764,.061,.059,.633,hierro)
      for(const y of [1.551,.769])ganchos.box(u,y,.068,.092,.227,.055,0x303033)
    }
    box(W*.316,5.482,.063,.044,4.029,.041,cal)
    box(W*.149,1.167,.091,W*.094,.124,.216,0x988571)
  }
}

function azulejosRojos(g,detalle){
  const {W,H,panel,box,quad}=g
  const aluminio=0xb8b8ae,d=.799
  if(!detalle){
    zocalo(g,3.372,0xcb322d,'azulejos')
    box(W/2,(H+3.426)/2,d/2,W,H-3.426,d,0xbeb5a7)
    for(const f of [.038,.511,.965]){
      box(W*f,3.404,.377,.263,.429,.741,0xa79785)
      box(W*f,(H+3.458)/2,d+.054,W*.071,H-3.458,.132,aluminio)
    }
    panel(W*.423,1.955,.026,W*.202,1.845,aluminio,'cortinaMetal')
    box(W*.423,1.037,.084,W*.207,.092,.181,0x968574)
  }else{
    const x=W*.771
    quad([x-.435,1.493,.079],[x+.435,1.493,.079],[x,2.315,.079],[x,2.315,.079],rojo)
    g.ring(x,1.748,.092,.243,.238,.027,cal)
    garabato(g,W*.209,W*.34,1.691,azul,.039)
    for(const s of lados)box(x+s*.729,.17,.453,.294,.106,1.081,0x9e9489,-.116)
  }
  vano(g,detalle,W*.123,W*.122,2.92,aluminio,'madera',cal)
  vano(g,detalle,W*.771,W*.286,2.909,aluminio,'cortinaMetal',0xddd8c8)
  for(const s of lados)for(const i of [0,1]){
    const x=W*(.5+s*.224),y=5.406+3.123*i
    ventana(g,detalle,x,y,W*.381,1.692,i?aluminio:nogal,'visillo',d+.026,7)
    if(detalle)for(const a of [-1,0,1])panel(x+a*W*.106,y+.313,d+.101,W*.052,.051,i?aluminio:nogal)
  }
}

// Jacinto tiene dos puertas distintas bajo un paño enrejado. La banda
// pintada de la planta baja continúa en vertical junto al escaparate.
function jacintoPagador(g,detalle){
  const {W,H,panel,box,band,label}=g
  const ladrillo=0xa64e36,vuelo=.936
  if(!detalle){
    band(2.119,4.062,.016,0xe9e3d7)
    band(H-.186,.184,1.11,ladrillo)
    box(W/2,(H+4.172)/2,vuelo/2,W,H-4.172,vuelo,0xf3dfad)
    for(const x of [.047,.953])box(x*W,(H+4.113)/2,.524,W*.094,H-4.112,1.042,ladrillo)
    for(const x of [.215,.708]){
      panel(W*x,3.765,.028,W*(x<.5?.392:.527),.837,0x755345,'visillo')
      panel(W*x,2.943,.074,W*(x<.5?.399:.531),.739,cal)
    }
  }else{
    label('AUTO REPUESTOS JAPONESES',.218*W,3.13,.092,W*.361,.141,azul)
    label('JACINTO',.218*W,2.883,.094,W*.361,.321,rojo)
    label('NGK    DENSO',.218*W,2.595,.092,W*.278,.123,rojo)
    for(const [i,t] of ['NPC','NPR','RIK'].entries()){
      const x=W*(.503+.117*i)
      g.ring(x,2.939,.098,.014,.014,.254,[hierro,0xd4993a,rojo][i])
      label(t,x,2.945,.112,.419,.137,cal)
    }
    for(const [i,t] of ['TOYO','KYB'].entries()){
      const y=3.103-.302*i
      panel(W*.864,y,.099,W*.148,.25,i?azul:rojo)
      label(t,W*.864,y,.119,W*.129,.201,cal)
    }
    for(const [j,t] of ['TOYOTA','NISSAN'].entries())for(const [i,letra] of [...t].entries())
      label(letra,W*(.057+.336*j),2.363-.209*i,.133,.154,.182,j?azul:rojo)
    for(let x=.213;x<W-.213;x+=.149)panel(x,3.781,.106,.023,.878,hierro)
    panel(W*.365,.734,.441,.462,1.165,0x2a6692)
    for(let k=0;k<4;k++)box(W*.365,.329+.264*k,.471,.397,.147,.05,hierro)
  }
  vano(g,detalle,W*.22,W*.251,2.385,cal,'repuestos')
  vano(g,detalle,W*.622,W*.258,2.431,cal,'oficina')
  vano(g,detalle,W*.87,W*.124,2.479,cal,'cortinaMetal',0xd8d5c9)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const x=(j+.5)*W/3,y=5.695+3.063*i
    ventana(g,detalle,x,y,W*.197,1.564,nogal,'visillo',vuelo+.029,2)
    if(detalle){
      g.arch(x,y+.719,vuelo+.147,W*.109,.412,.092,ladrillo,0x654336,12,.082)
      g.box(x,y-.921,vuelo+.147,W*.235,.103,.126,ladrillo)
    }
  }
}

function vinoPagador(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W*.5,(H+3.637)/2,.427,W,H-3.637,.829,0x7b3645)
    for(const f of [.042,.468,.969])box(f*W,(H+3.846)/2,.824,W*.071,H-3.842,.192,0xd8b899)
    for(let i=0;i<6;i++)panel(W/2,.45+i*.577,.031,W,.031,0x864536)
  }else for(let i=0;i<3;i++)box(W*.641,.378+i*.413,.362,.639,.386,.465,i===2?rojo:0xa97c45)
  for(const f of [.213,.514,.792]){
    const b=W*(f===.514?.123:.253)
    vano(g,detalle,W*f,b,2.656,nogal,f===.514?'madera':'repuestos',f===.514?0x6b3f2f:cal)
    if(!detalle)panel(W*f,3.184,.041,b,.533,0x644637,'espejo')
    else for(let x=W*f-b/2;x<W*f+b/2;x+=.117)panel(x,3.184,.061,.025,.528,hierro)
  }
  for(const s of lados)for(const i of [0,1,2])ventana(g,detalle,W*(.5+s*.252),5.393+i*3.042,W*.383,1.813,0x603637,'visillo',.867,5)
}

function americaPagador(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    for(const f of [.164,.499,.833]){
      box(W*f,(H+3.616)/2,.424,W*.33,H-3.616,.824,0xaa6b4f)
      panel(W*f,(H+3.614)/2,.842,W*.339,H-3.61,0xe3a586,'ladrillo')
      box(W*(f-.135),3.633,.364,.198,.389,.764,0x958371)
    }
    zocalo(g,3.414,0xc28d73,'ladrillo')
    panel(W*.168,2.883,.097,W*.301,.843,0x41765d)
    panel(W*.501,2.851,.114,W*.209,.543,cal)
  }else{
    label('AUTOMOTIVOS',W*.168,3.139,.117,W*.257,.146,cal)
    label('AMÉRICA',W*.168,2.882,.118,W*.259,.295,0xf4a794)
    label('REPUESTOS Y ACCESORIOS',W*.168,2.569,.118,W*.268,.098,cal)
    label('CONSULTORIO',W*.501,2.964,.131,W*.195,.141,0x2b624e)
    label('DENTAL',W*.501,2.758,.137,W*.183,.152,0x2b624e)
    for(let x=.368*W;x<W*.651;x+=.109)panel(x,1.773,.099,.036,3.174,0x844a3a)
    box(W*.946,.929,.348,.756,1.553,.055,0xd4b177)
    for(let i=0;i<3;i++)for(const s of lados)g.ring(W*.946+s*.182,.481+i*.416,.386,.102,.133,.079,hierro,8)
  }
  vano(g,detalle,W*.166,W*.268,2.443,0x864437,'cortinaMetal',0x994b43)
  vano(g,detalle,W*.501,W*.286,3.221,nogal,'porton',0x794637)
  vano(g,detalle,W*.834,W*.237,2.718,nogal,'repuestos')
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)
    ventana(g,detalle,W*(i+.5)/3,5.261+3.074*j,W*.211,1.524,nogal,'visillo',.87,3)
}

export const repuestosPagador={
  sillarPagador,azulejosRojos,jacintoPagador,vinoPagador,americaPagador,
}
