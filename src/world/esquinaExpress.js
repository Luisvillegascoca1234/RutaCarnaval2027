import { ventana } from './carpinteria'
import { cal, hierro, nogal, lados, vano, garabato, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { saliente } from './rodriguezPiezas'

const rojo=0xbb302d, ladrillo=0xe4a889, cemento=0x988b78, amarillo=0xe3aa35, azul=0x244375

// El ventanal ancho está sobre el local de la ochava. La banderola
// amarilla cuelga de la cara de Oblitas, a la derecha del ingreso.
function cafeExpress(g,detalle){
  const {W,H,p,box,band,panel}=g
  const oblitas=p.calle==='OBLITAS',d=.406, x=W/2
  if(!detalle){
    box(x,(H+5.384)/2,d/2,W,H-5.384,d,ladrillo)
    g.mosaico(x,(H+5.399)/2,d+.011,W,H-5.399,ladrillo,'ladrillo',2.611,1.432)
    band(5.423,.231,d+.035,cemento)
    band(8.372,.174,d+.031,cemento)
    band(H-.048,.094,d+.081,0xa66d51)
    box(.119,(H+5.399)/2,d,.232,H-5.399,.123,cemento)
    if(p.ochava){
      box(x,1.379,.032,W*.824,2.555,.084,0x211f1d)
      panel(x,1.351,.088,W*.772,2.392,0x8d9a82,'abarrotes')
      panel(x,1.398,.098,.83,2.452,0x332a21)
    }else if(!oblitas){
      // Remate estrecho de calamina y medio piso sobre la terraza.
      box(x,10.365,-1.978,W,2.79,4.054,0x9b5c40)
      g.mosaico(x,10.449,.089,W,2.718,0xe39f7e,'ladrillo',2.344,1.447)
      box(x,11.885,-1.777,W+.293,.159,4.471,0x87654f)
      for(const s of lados)box(x+s*W*.461,10.741,.118,.171,2.126,.166,cemento)
      panel(.392*W,1.277,.071,.456*W,.866,0xb67937,'estuco')
      g.ring(.398*W,1.264,.094,.817,.532,.14,0xc78336)
    }
  }
  const n=oblitas?2:1
  for(let j=0;j<n;j++){
    ventana(g,detalle,W*(j+.5)/n,7.026,W*(p.ochava?.861:oblitas?.355:.563),1.739,
      0x705442,p.ochava?'visillo':'oficina',.457,p.ochava?5:4)
  }
  if(!p.ochava&&!oblitas)ventana(g,detalle,W*.631,10.802,W*.511,1.11,nogal,'visillo',.128,4)
  if(p.ochava){
    ventana(g,detalle,W*.497,4.052,W*.54,1.243,nogal,'visillo')
    if(!detalle)return
    for(const s of lados){
      const a=x+.415*s*W
      box(a,1.365,.141,.098,2.501,.138,0x3d3c36)
      for(let i=0;i<4;i++)panel(a+s*.094,1.536-.286*i,.224,.217,.247,i%2?0xaea529:0x3b873e,'afiches')
    }
    box(x,4.874,.207,W*.616,.096,.433,0xa79876)
  }
  if(detalle&&oblitas){
    saliente(g,W*.238,3.987,2.543,1.188,amarillo,f=>{
      f.label('CAFÉ BURGUER',f.W/2,4.29,.024,2.322,.26,0x9d3625)
      f.label('EXPRESS',f.W/2,3.924,.029,1.993,.341,azul)
      f.label('Pedidos',f.W/2,3.578,.029,1.176,.163,0x874329)
    })
    garabato(g,W*.046,W*.417,.769,0x705a45,.072)
  }
}

function persianasTaller(g,detalle) {
  const {W,H,panel,box}=g
  const acero=0x737770,gris=0xafa89b,oscuro=0x393c38
  if(!detalle){
    g.band(H-.097,.193,.256,gris)
    g.band(3.254,.166,.219,0x9f9480)
    for(const f of [.023,.318,.984])box(W*f,H*.502,.082,.149,H,.167,0x958a78)
    for(const f of [.028,.326,.978])box(W*f,H+.521,.045,.064,1.218,.072,oscuro)
    box(W*.653,H+1.097,.037,W*.648,.071,.083,oscuro)
    panel(W*.617,1.539,.085,W*.436,2.71,0x564b2e,'ferreteria')
    panel(W*.699,1.609,.105,W*.264,2.865,0x204637)
  }
  vano(g,detalle,.161*W,.272*W,3.054,0xa4712a,'cortinaMetal',0xefa523)
  vano(g,detalle,.489*W,.22*W,2.876,acero,'metal',0xbac0bd,.134)
  if(!detalle)return
  for(let i=0;i<13;i++)panel(.489*W,.309+i*.214,.223,.213*W,.023,0x464d4e)
  panel(.14*W,2.405,.239,.427,.264,cal)
  g.label('VENTANAS',W*.647,2.227,.181,1.095,.126,amarillo)
  g.label('SERVICIO',W*.753,1.726,.183,1.117,.121,amarillo)
  g.label('DE ALUMINIO',W*.647,2.009,.181,1.099,.122,amarillo)
  g.label('DE VIDRIO',W*.749,1.514,.181,1.106,.121,0x4c9448)
  g.label('TEMPLADO',W*.746,1.325,.182,1.123,.124,0x589348)
  box(.697*W,1.519,.176,.051,2.655,.052,gris)
  for(let j=0;j<4;j++)panel(W*.701,2.604-j*.589,.159,W*.253,.024,acero)
  // Escaleras y bastidores de la cerrajería apoyados en el muro.
  for(const [f,n,c] of [[.87,5,0x8e4f32],[.927,6,oscuro]]){
    for(const s of lados)g.line(W*f-1.481+s*.241,.189,W*f+s*.241,3.267,.236,.082,c)
    for(let i=0;i<n;i++){
      const x=W*f-1.333+1.332*i/n
      g.line(x-.27,.434+i*2.859/n,x+.25,.434+i*2.859/n,.241,.046,c)
    }
  }
  box(W*.838,1.441,.312,.111,2.596,.086,oscuro)
  box(W*.773,2.708,.318,.142*W,.076,.092,oscuro)
}

function circuloTigo(g,x,y,d){
  g.ring(x,y,d,0,0,.277,azul,18)
  g.label('tigo',x,y,d+.008,.414,.124,cal)
  g.line(x-.083,y-.104,x+.044,y-.149,d+.013,.022,cal)
  g.line(x+.044,y-.149,x+.142,y-.088,d+.013,.021,cal)
}

function ventaRojaPagador(g,detalle){
  const {W,H,panel,box}=g
  const x=W*.344
  if(!detalle){
    zocalo(g,.729,0xb19780)
    g.band(.754,.761,.031,rojo)
    for(const y of [1.171,1.27])g.band(y,.055,.043,rojo)
    g.band(H-.095,.147,.299,0x9b8c7c)
    panel(x,1.581,.055,W*.421,2.832,0xc4bbb2,'abarrotes')
    panel(x,1.015,.067,W*.411,1.358,0xe7dfac,'afiches')
    box(x,2.969,.341,W*.513,.162,.683,0xea5041)
    panel(x,2.903,.698,W*.513,.317,rojo)
  }
  for(const k of [.234,.756])ventana(g,detalle,W*k,4.246,W*.246,1.063,nogal,'visillo',.037,3)
  vano(g,detalle,W*.878,W*.176,2.621,rojo,'cortinaMetal',0xdd6540)
  if(detalle){
    for(let i=0;i<3;i++)g.label('Coca-Cola',x+W*.167*(i-1),2.921,.716,.158*W,.173,cal)
    g.ring(.678*W,1.952,.086,0,0,.539,rojo,20)
    g.label('Coca-Cola',W*.678,1.969,.094,.885,.144,cal)
    circuloTigo(g,.629*W,3.284,.112)
    g.frame(x,1.559,.143,W*.417,2.795,0x667968)
    box(x,1.531,.13,.054,2.739,.058,0x516454)
    for(const y of [1.316,2.019])box(x,y,.133,W*.432,.051,.063,0x9e9877)
    cajaLuz(g,.762*W,1.471)
  }
}

// Dos locales independientes. En la parte turquesa sólo la ventanilla
// está enrejada. La puerta del local contiguo queda bajo una lona.
function tiendasTaquina(g,detalle) {
  const {W,H,box,panel}=g
  const verde=0x78aaa2, gris=0x948575, anil=0x556b65,x=W*.633
  if(!detalle){
    g.mosaico(W*.711,H/2+.042,.017,W*.578,H-.131,verde,'estuco',3.738,2.899)
    zocalo(g,.771,0xb4a17f,'piedra',.029)
    g.band(H-.043,.107,.212,0xc7bfae)
    panel(x,3.119,.076,.244*W,1.166,anil)
    panel(.154*W,1.507,.057,W*.156,2.723,0xc8aa88,'abarrotes')
    panel(.139*W,1.556,.068,W*.073,2.654,0x342f27)
    box(.153*W,2.943,.269,W*.227,.114,.662,0xde792e)
  }
  puertaVieja(g,detalle,.347*W,W*.107,2.479,0x8d4637,.065)
  ventana(g,detalle,x,1.822,W*.219,1.336,gris,'visillo',.061,3)
  vano(g,detalle,.877*W,W*.143,2.529,gris,'madera',0x659486,.091)
  if(detalle){
    g.label('TAQUIÑA',x,3.302,.092,W*.228,.251,0xe8d395)
    g.label('TAQUIÑA',x,3.302,.101,W*.218,.204,0xc64f34)
    g.label('EXPORT',x,2.998,.1,W*.133,.119,cal)
    g.label('Date el gusto',x,2.778,.102,.195*W,.134,0xe7caad)
    for(let i=0;i<6;i++)panel(x,1.213+.227*i,.193,.232*W,.026,cal)
    for(const k of [.264,.472,.786])cajaLuz(g,k*W,1.791,.106)
    for(const k of [.048,.261])box(k*W,2.123,.063,.028,2.39,.033,hierro)
    circuloTigo(g,W*.067,2.618,.384)
    garabato(g,W*.014,W*.058,1.371,gris,.101)
  }
}

export const esquinaExpress={cafeExpress,persianasTaller,ventaRojaPagador,tiendasTaquina}
