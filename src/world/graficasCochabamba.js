import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'
import { puertaVieja } from './octubreNortePiezas'

const plomo=0x74665a, ocre=0xd59938, vino=0x9c3830, azul=0x264f73, cielo=0x79bec0, papel=0xe9e1cb
const nogal=0x643025, bermejo=0xb52d28

function piedras(g,detalle,rojas){
  const {W,panel}=g
  if(!detalle){
    zocalo(g,.896,rojas?0x97463f:0x897864,'cemento',.021)
    g.band(1.033,.113,.095,rojas?papel:0xb5a179)
    return
  }
  const n=Math.round(W/.842)
  panel(W/2,.564,.036,W,.029,papel)
  for(let i=0;i<2;i++)for(let k=0;k<n;k++)panel((k+.379*i)*W/n,.344+i*.438,.036,.029,.431,papel)
}

function puertaImpacto(g,detalle){
  const {W,box,panel,label}=g
  const x=W/2
  vano(g,detalle,x,1.332,2.62,0xdcc7a6,'libros',0x574235,.079)
  if(!detalle){
    box(x,3.539,.18,W*.918,.841,.348,0x716346)
    panel(x,3.525,.365,W*.899,.796,0x9b7d41)
    return
  }
  panel(x,2.426,.138,1.287,.422,0x40332b,'cristal')
  for(let j=-1;j<=1;j++)box(x+.312*j,2.431,.164,.042,.462,.053,nogal)
  box(x,2.177,.189,1.334,.061,.122,0x583e2e)
  panel(x+.35,1.192,.146,.562,1.917,0x9a704e,'madera')
  for(const s of lados){
    const a=x+s*.821
    for(let j=0;j<6;j++)panel(a,.374+j*.451,.208,.251,.423,j%2?0xbaa47d:0xb29f7f,'piedra')
  }
  label('Gigantografías',x,3.757,.377,W*.816,.211,cal)
  for(let j=0;j<4;j++)label('Impacto',x-.011*j,3.324+.018*j,.383+.031*j,W*.84,.447,j===3?bermejo:0x6a2721)
  for(const s of lados)box(x+s*W*.437,3.343,.481,.097,.421,.296,bermejo)
}

function lateralImpacto(g,detalle){
  const {W,box,panel,label}=g
  const a=.187*W
  vano(g,detalle,a,1.447,2.574,0xe0ddd2,'cortinaMetal',0xc07c6f,.064)
  for(const [f,tile] of [[.458,'cortinaMetal'],[.766,'madera']]){
    const x=f*W
    if(!detalle){
      panel(x,1.968,.044,1.724,1.701,tile==='madera'?0xac6857:0xc07669,tile)
      box(x,1.088,.108,1.971,.12,.227,0xddc9ac)
    }else{
      g.frame(x,1.982,.172,1.724,1.684,papel,.098,.174)
      for(let j=-5;j<=5;j++)panel(x+j*.148,2.687,.115,.075,.17,0x754c3b)
      if(tile==='madera')panel(x,1.924,.094,.061,1.491,nogal)
    }
  }
  if(!detalle)return
  cajaLuz(g,.048*W,1.587,.097)
  g.ring(a,1.914,.109,.154,.151,.042,papel)
  label('E',a,1.919,.111,.101,.143,papel)
  g.line(a-.129,2.062,a+.132,1.778,.113,.034,papel)
  for(let i=0;i<4;i++)g.line(W*(.33+.15*i),3.064,W*(.33+.15*i),4.332,.042,.014,0xc9b6a9)
  // Lona desvaída sobre el postigo de madera.
  const x=W*.741, b=W*.367
  box(x,3.176,.272,b,1.875,.142,hierro)
  panel(x,3.176,.357,b-.097,1.796,0xeeddd6)
  panel(x+.146*b,3.534,.377,.574*b,.882,0xc08d88,'afiches')
  for(const [s,c] of [[-1,0xb8abb3],[1,0xb97372]]){
    g.ring(x+s*b*.308,3.712,.393,0,0,.115,c)
    g.line(x+s*b*.308,3.619,x+s*b*.341,3.145,.401,.18,c)
  }
  label('Gigantografías',x,3.034,.415,b*.784,.171,plomo)
  label('Impacto',x,2.661,.417,b*.77,.412,0xa45a6c)
  box(x,2.343,.371,b,.132,.021,0x625453)
  label('IMPRESIÓN   PUBLICIDAD',x,2.349,.389,b*.825,.096,cal)
}

function imprentaLuz(g,detalle){
  const {W,box,panel,label}=g
  const x=.666*W, b=W*.655
  puertaVieja(g,detalle,.838*W,1.797,2.552,nogal,.083,3)
  if(!detalle){
    panel(.452*W,1.845,.064,1.491,1.446,0xcfc0ab,'libros')
    box(x,3.193,.085,b,1.284,.154,azul)
    return
  }
  g.frame(.452*W,1.845,.179,1.491,1.446,0x917055,.083,.171)
  panel(.452*W,1.71,.098,1.48,.051,0x653c28)
  panel(x,3.193,.176,b-.111,1.167,papel)
  garabato(g,.18,.289*W,1.561,0xb38c72,.064)
  label('IMPRENTA',x-b*.24,3.214,.198,b*.441,.405,azul)
  label('LUZ',x+b*.306,3.214,.202,b*.263,.417,0xbc7c17)
  label('TRABAJOS EN IMPRENTA   OFFSET FULL COLOR',x,2.824,.204,b*.921,.162,hierro)
  const u=x+.059*b
  for(const [j,c] of [cielo,ocre,vino].entries()){
    const a=j*2.094
    g.line(u+.15*Math.sin(a),3.204-.15*Math.cos(a),u+.353*Math.sin(a+1.241),3.201-.353*Math.cos(a+1.241),.214,.106,c)
    const v=x+b*(.168+j*.114)
    for(let k=0;k<4;k++)g.line(v-.117*Math.cos(k*.785),3.594-.121*Math.sin(k*.785),
      v+.117*Math.cos(k*.785),3.594+.121*Math.sin(k*.785),.184,.017,c)
  }
  panel(W*.642,1.409,.095,.226,2.28,papel)
  letrasVerticales(g,'IMPRENTA',W*.642,1.404,.109,2.175,.198,azul)
  colgante(g,.222*W,3.239,1.204,.722,0xe3b963,(f,a,y,d)=>{
    f.label('IMPRENTA',a,y+.136,d,1.097,.193,azul)
    f.label('LUZ',a,y-.137,d,.689,.283,vino)
  })
}

function impactoCochabamba(g,detalle){
  const {p,W,H}=g
  const pag=p.calle==='PAGADOR'
  cubiertaOchava(g,detalle,!pag||p.ochava,pag||p.ochava,0xab7051,0x9d594b)
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,pag&&!p.ochava?0xebe5e0:p.color,'estuco',3.779,2.385)
    g.band(H-.418,.091,.19,pag&&!p.ochava?0xd6cdb8:0xc4976e)
  }
  piedras(g,detalle,pag&&!p.ochava)
  if(p.ochava)puertaImpacto(g,detalle)
  else if(pag)lateralImpacto(g,detalle)
  else imprentaLuz(g,detalle)
}

function graficaQuipus(g,detalle){
  const {W,H,box,panel,label}=g
  const x=.316*W, b=.617*W
  piedras(g,detalle,false)
  vano(g,detalle,x,1.654,2.443,0xdad0bf,'libros',0xe9ece8,.057)
  vano(g,detalle,.827*W,1.241,2.312,0xd1b997,'madera',0xa27d69,.056)
  if(!detalle){
    g.band(H-.724,.112,.089,papel)
    g.band(H-.057,.114,.141,0xb9926e)
    box(x,3.203,.092,b,1.342,.168,vino)
    return
  }
  panel(x,3.203,.183,b-.103,1.246,cal)
  label('ARTES GRÁFICAS',x+.076*b,3.612,.203,b*.714,.202,0xb77a24)
  for(let i=0;i<2;i++)label('Quipus',x-i*.026,3.212+.037*i,.211+i*.026,b*.878,.528,i?0x245c85:hierro)
  label('Somos Profesionales',x,2.803,.204,b*.866,.212,vino)
  for(const [j,lista] of [['SERIGRAFÍA','GIGANTOGRAFÍAS','BANNERS','AFICHES','CARTILLAS','VOLANTES','BOLETINES'],['TARJETAS','PERSONALES','MEMBRETES','RECIBOS','FACTURAS','INVITACIONES','CERTIFICADOS']].entries()){
    const u=x+(j-.5)*b*.731
    panel(u,1.353,.077,b*.241,2.263,papel)
    lista.forEach((s,i)=>label(s,u,2.364-i*.169,.091,b*.202,.111,vino))
  }
  for(const s of lados)panel(.827*W+s*.277,1.838,.129,.417,.792,0xce9787,'afiches')
  cajaLuz(g,W*.083,1.099,.105)
  box(W-.099,2.74,.111,.073,4.846,.067,0x896143)
}

export const graficasCochabamba={impactoCochabamba,graficaQuipus}
