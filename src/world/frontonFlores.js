import { cal, lados, vano, garabato, zocalo, nogal, hierro } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { tapialEntel } from './paseoPotosi'

const azul=0x19669a, marfil=0xebe4d3

function oculosVenecia(g,detalle){
  const {W,H,band,box,panel,ring,label}=g
  if(!detalle){
    zocalo(g,.788,0x938e80,'cemento')
    band(4.282,.169,.132,0xa19685)
    box(W*.782,4.658,-2.192,W*.436,2.467,4.381,marfil)
    box(W*.782,5.893,-2.098,W*.44,.134,4.587,0xb3a491)
    for(const u of [.302,.574]){
      ring(W*u,3.774,.033,0,0,.231,u<.5?0x405042:0x43404b,18)
      ring(W*u,3.774,.09,.219,.231,.071,0x68605a,18)
    }
    panel(W*.806,3.448,.014,1.058,.59,0xcab4a2,'ladrillo')
  }else{
    label('NULO ES NULO',W*.262,2.184,.037,3.876,.331,0x4b7979)
    label('¡MAYORÍA MANDA!',W*.269,1.746,.04,4.278,.307,0x467576)
    garabato(g,W*.063,W*.334,1.066,0x96856a,.047)
  }
  ventana(g,detalle,W*.822,4.303,W*.282,1.025,0x684b3f,'cristal',.119,4)
  vano(g,detalle,W*.601,1.087,2.466,nogal,'malla',0x837060)
  vano(g,detalle,W*.821,1.261,2.732,0x9e9282,'cortinaMetal',0x68584f)
}

// Rótulos pintados en la tienda. El escaparate se conserva cerrado
// como en la foto de agosto, con las dos hojas de tablas claras.
function veneciaFlores(g,detalle){
  const {W,H,panel,box,label,ring,line,band}=g
  const color=0xcb4d28,azul=0x254583,amarillo=0xeebe43
  if(!detalle){
    band(H-.128,.157,.189,0xb49878)
    band(3.943,.093,.166,0xd5bd99)
    panel(W*.331,1.993,.022,W*.662,3.834,color)
    panel(W*.829,1.996,.022,W*.342,3.831,marfil)
    band(.369,.551,.054,0x59802c)
    for(let i=0;i<12;i++)ring(.345+i*(W-.69)/11,.593,.056,0,0,.404,0x648528,14)
  }
  for(const u of [.32,.664]){
    ventana(g,detalle,W*u,4.552,1.557,1.221,0x774937,'visillo',.071,3)
    if(detalle)g.grille(W*u,4.552,.213,1.533,1.261,.462,hierro)
    vano(g,detalle,W*(u-.084),.972,2.393,0x904c2e,'madera',0xffddac,.113)
  }
  vano(g,detalle,W*.952,.503,1.993,0x713b31,'madera',marfil,.111)
  if(!detalle)return
  label('MADISON',W*.324,3.522,.077,W*.62,.65,cal)
  label('En la escuela y la oficina',W*.385,3.031,.077,W*.514,.132,azul)
  label('LIBRERÍA VENECIA',W*.246,2.795,.085,W*.453,.268,cal)
  label('ACRILEX',W*.86,3.416,.081,W*.229,.33,0x28457a)
  const carteles=[['STABILO',0x984022],['WINNER',0x407240],['UHU',0xe7bd43],['monami',0xb93133],['LÍDER',0x275476],['PILOT',0x234688]]
  for(const [i,[s,c]] of carteles.entries()){
    const x=W*(.786+(i%2-.5)*.141),y=2.681-Math.floor(i/2)*.498
    panel(x,y,.073,W*.139,.451,c)
    label(s,x,y,.095,W*.131,.211,i===2?hierro:cal)
  }
  for(const [i,col] of [azul,0x518342,amarillo].entries()){
    const x=W*(.427+i*.049)
    line(x,1.027,x-.253+i*.303,2.121,.093,.149,col)
    box(x,1.344,.095,.155,.159,.074,marfil)
  }
  const x=W*.103
  for(let i=0;i<8;i++)ring(x+.429*Math.cos(i*.773),1.908+.419*Math.sin(i*.773),.08,0,0,.171,i%2?amarillo:azul)
  ring(x,1.921,.093,0,0,.374,cal)
  for(const k of lados)ring(x+.114*k,2.036,.097,0,0,.04,hierro)
  ring(x,1.862,.1,0,0,.099,0x99261b)
  line(x-.138,1.704,x+.126,1.709,.122,.053,0xb84724)
}

function dovelasFlores(g,detalle){
  const {W,H,arch,band,box,line}=g
  const x=W*.24,madera=0x723936
  if(!detalle){
    zocalo(g,.931,0x9c8e76)
    band(H-.068,.11,.149,marfil)
    arch(x,2.757,.18,.756,.653,.26,cal,0x6d5644,16)
    for(const k of lados)box(x+k*.891,1.435,.109,.249,2.741,.203,cal)
  }else{
    for(const k of lados)for(let j=0;j<6;j++)box(x+k*.893,.359+j*.442,.22,.255,.021,.021,madera)
    for(let j=0;j<=6;j++){
      const a=j*Math.PI/6,u=Math.cos(a),v=Math.sin(a)
      line(x,2.751,x+u*.752,2.751+v*.653,.142,.043,madera)
      line(x+u*.749,2.751+v*.651,x+u*1.012,2.751+v*.911,.194,.028,madera)
    }
    g.lamp(x,2.934,.271)
  }
  vano(g,detalle,x,1.464,2.571,madera,'porton',0xad8877)
  vano(g,detalle,W*.739,1.111,2.523,marfil,'madera')
}

function fajaFlores(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    for(let i=0;i<2;i++){
      panel(W*(i+.5)/2,2.961,.012,W/2,5.916,0x8a8376,'cemento')
      for(let j=0;j<3;j++)panel(W*(i+.5)/2,6.907+2.086*j,.797,W/2,2.095,0xedd1c3,'ladrillo')
    }
    box(W/2,(6+H)/2,.383,W,H-6,.776,0xb66546)
    for(const y of [3.394,5.846,8.933,H-.241])band(y,.273,y<4?.132:.836,0x8b8076)
    for(const k of lados)box(W*.5+k*(W/2-.13),.495*H,.373,.252,H,.822,0x908477)
    for(let i=0;i<3;i++)box(W*(.15+i*.375),H+.546,-.003,.046,1.255,.044,0x624734)
  }
  for(let j=0;j<2;j++)ventana(g,detalle,W/2,j?7.984:4.601,W-.601,j?1.652:1.912,hierro,'espejo',j?.827:.087,5)
  vano(g,detalle,W*.195,1.117,2.923,nogal,'metal',0xb96549,.08)
  vano(g,detalle,W*.676,W*.495,3.018,0x65584c,'cortinaMetal',0xbdbbb2,.084)
}

function entradaFronton(g,detalle){
  const {W,H,box,quad,panel,label}=g
  const muro=g.plano(0,0,W-1.667,0)
  if(!detalle){
    box((W-1.661)/2,H/2,-.154,W-1.661,H,.314,0xf5eee1)
    box(W-.134,H/2,-.154,.269,H,.314,0xeadfca)
    box(W-.835,H-.359,-.081,1.677,.724,.427,0xe2ddd0)
    box(W-.862,.143,-4.088,2.161,.09,8.223,0xcabfa7)
    box(W-.847,1.598,-7.783,2.347,3.096,.278,marfil)
    for(const k of lados)box(W-.963+k*.721,1.486,-3.96,.154,2.814,7.69,0xede8d8)
    // Caja del frontón y muro lateral escalonado, visibles desde la esquina.
    const x=W+16.832
    box(x-6.871,.168,-19.646,13.741,.091,30.821,0x9f897c)
    box(x-6.871,4.462,-34.861,13.742,8.949,.426,0xb9a38a)
    box(x,3.69,-19.612,.382,7.337,31.011,0xbfa58e)
    box(x-1.792,2.621,-4.406,3.622,5.148,.378,0xb39881)
    quad([x,7.263,-34.692],[x,7.263,-4.172],[x,7.361,-4.172],[x,9.065,-34.692],0xb39881)
    for(let j=0;j<=9;j++)box(x,7.811+.092*j,-4.28-3.406*j,.072,2.226,.078,0x5d544a)
    for(let i=0;i<2;i++)box(x,8.551-i*.362,-19.609,.034,.043,30.731,hierro,-.026)
  }else{
    for(const [s,x,y,b] of [['ASOCIACIÓN DE PELOTA',.584,3.552,.469],['DE MANO',.449,3.237,.188],['ORURO',.743,3.237,.142]]){
      label(s,W*x,y,.099,b*W,.274,0x2b2421)
    }
    garabato(g,W*.023,W*.198,1.023,0x4b4441,.069)
    panel(W-.834,1.526,-7.599,1.306,2.843,0x384855,'malla')
  }
  tapialEntel({...muro,H},detalle)
}

function portonFronton(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W*.597
  if(!detalle){
    panel(x,1.503,.088,3.265,2.839,0xaab3ab,'metal')
    for(let i=0;i<=4;i++)box(x+(i-2)*.817,1.509,.116,.051,2.855,.058,0x846748)
    for(const y of [.517,1.554,2.523])box(x,y,.131,3.276,.048,.056,0x866d4c)
    panel(W*.883,1.784,.079,W*.239,2.437,0xefe8d4)
    g.quad([x+1.629,2.96,.152],[W,2.96,.152],[W-.964,2.113,.152],[x+1.629,1.445,.152],azul)
  }else{
    panel(x+2.519,2.415,.165,1.43,.884,marfil)
    label('ALOJAMIENTO',x+2.519,2.676,.171,1.311,.161,0x3c4242)
    label('DE VEHÍCULOS',x+2.519,2.161,.171,1.231,.141,0x863e35)
    panel(x+2.505,2.438,.177,.778,.187,0xa86f55)
    for(const k of lados)g.ring(x+2.513+k*.243,2.323,.183,0,0,.063,hierro)
  }
  if(!detalle)box(x,2.98,.103,3.256,H-2.926,.124,0xe3dfd2)
}

export const frontonFlores={oculosVenecia,veneciaFlores,dovelasFlores,fajaFlores,entradaFronton,portonFronton}
