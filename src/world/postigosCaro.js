import { ventana } from './carpinteria'
import { cajaLuz,tejado } from './potosiCasas'
import { cal,garabato,hierro,lados,vano } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { losasOchava } from './losasOchava'

const carbon=0x373b40, hueso=0xdbd4c9, gris=0x85827b, azul=0x3e5e82
const siena=0xb3855e, madera=0x955738, turquesa=0x43898a, tiza=0xede3d3

// Las tres piezas altas dan a Caro. En la ochava queda una sola
// carpintería de seis paños sobre la puerta de chapa. En Soria el
// cuerpo de dos pisos termina antes de la entrada del galpón blanco.
function casaBlancaCaro(g,detalle){
  const {W,H,p,box,panel}=g
  const lado=p.calle==='SORIA GALVARRO', chaflan=p.ochava
  const {losa}=losasOchava(g,chaflan||lado,chaflan||!lado,.388)
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,cal,'estuco',4.227,3.973)
    losa(3.642,.094,.081,hueso,0)
    losa(3.887,.112,.049,gris,0)
    losa(H-.332,.263,.106,hueso,0)
    losa(H-.181,.361,.158,0x585048,0)
    losa(H-.065,.499,.138,0xb6b1a2,0)
  }else{
    const n=Math.ceil(W/.625)
    for(let i=0;i<n;i++)box((i+.5)*W/n,H-.249,.196,.081,.124,.436,0x604e41)
  }
  const n=chaflan||lado?1:3
  for(let j=0;j<n;j++){
    const x=W*(j+.501)/n, b=Math.min(W*.663,j===1?2.468:j===0?1.963:1.674)
    if(!detalle){
      panel(x,5.687,.042,b+.191,1.419,0x574e41)
      panel(x,5.563,.063,b,1.117,0xa79776,'visillo')
      box(x,4.949,.164,b+.307,.158,.337,0x827567)
    }else{
      const hojas=Math.ceil(b/.586)
      for(let i=0;i<=hojas;i++)panel(x+b*(i/hojas-.5),5.564,.102,.073,1.133,0x71644e)
      panel(x,5.821,.106,b,.069,0x574e41)
    }
  }
  if(chaflan){
    vano(g,detalle,W/2,1.964,2.991,carbon,'porton',0x67696c)
    if(detalle){
      panel(W/2+.266,1.839,.174,.439,.563,0x948d84,'afiches')
      g.line(W/2-.741,1.021,W/2-.377,1.579,.17,.039,hueso)
    }
    return
  }
  if(!lado)vano(g,detalle,W*.139,1.431,2.917,carbon,'metal',0x55575a)
  for(const f of lado?[.516]:[.49,.839]){
    const x=f*W,b=lado?2.117:1.934
    ventana(g,detalle,x,1.829,b,1.384,carbon,'cristal',.061,3)
    if(detalle){
      for(let k=-4;k<=4;k++)box(x,1.853+k*.143,.193,b+.032,.063,.103,carbon)
      for(const s of lados)box(x+.264*s,1.839,.164,.031,1.365,.049,carbon)
    }
  }
  if(detalle&&!lado){
    panel(W*.847,3.059,.042,.96,.418,azul)
    g.label('CALLE',W*.847,3.15,.061,.43,.093,cal)
    g.label('CARO',W*.847,2.978,.061,.633,.152,cal)
    garabato(g,.593*W,.702*W,.759,0x728395)
    box(.061*W,H/2,.108,.054,H,.071,gris)
    for(let i=0;i<4;i++)g.ring(.061*W,3.794+i*.085,.231,.204-i*.017,.201,.019,carbon,10)
  }
}

function muroBlancoSoria(g,detalle){
  const {W,H,p,band,panel}=g
  const zaguán=p.garaje
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xeae8df,'estuco',3.674,3.709)
    band(H-.473,.141,.079,p.tejas?cal:0xc1c0bc)
    band(H-.164,.131,.183,gris)
    if(!p.tejas)band(H-.059,.094,.247,0x918979)
  }
  if(p.tejas)tejado(g,detalle,{alto:.751,fondo:2.947,d:.417,tono:0xaa6341})
  const a=p.tejas?W*.582:W*.486,b=zaguán?W-.427:p.tejas?1.248:1.712
  vano(g,detalle,a,b,zaguán?3.128:2.827,zaguán?gris:carbon,zaguán?'cochera':'metal',zaguán?0xa3a7a4:0x4f4541)
  if(!detalle)return
  if(!zaguán)garabato(g,.083*W,.263*W,.372,0x474543,.049)
  if(p.tejas){
    g.ring(a,3.477,.034,0,0,.158,hierro)
    g.ring(a,3.477,.041,.144,.139,.024,0xd7c481)
  }else if(!zaguán){
    panel(a+b*.782,2.881,.071,.438,.188,0xa59685)
    garabato(g,a+b*.716,W-.264,.866,0x565652,.051)
    g.label('NO FIJAR CARTELES',W*.753,1.056,.045,1.244,.119,hierro)
  }
}

// Cerca de la esquina se suceden dos portones de madera, una puerta
// bajo el volado y el local del 553 con listones de sección inclinada.
function portonesArenaCaro(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(H-.173,.292,.748,0xc78571)
    box(W/2,(H+3.223)/2,.253,W,H-3.527,.531,0xe4d5ad)
    band(3.506,.071,.677,0xc9bb9e)
    band(3.402,.063,.731,hueso)
    for(const a of [.069,W*.484,W-.088])box(a,5.416,.531,.132,3.716,.232,cal)
  }else cajaLuz(g,W*.419,1.758)
  for(const [f,b,n] of [[.202,.328,2],[.698,.477,4]]){
    const x=f*W,w=b*W
    ventana(g,detalle,x,5.526,w,1.963,madera,'visillo',.552,n+1)
    if(!detalle)panel(x,1.642,.061,w,2.939,0xb59171,'madera')
    for(let j=0;j<n;j++){
      const a=x+w*((j+.5)/n-.5)
      if(!detalle){
        panel(a,2.352,.089,w/n-.082,1.114,0x76716a,'cristal')
        continue
      }
      g.grille(a,2.334,.143,w/n-.122,1.01,.289,0xb99588)
      for(const y of [.661,1.362])g.frame(a,y,.146,w/n-.198,.521,siena,.046,.074)
    }
  }
}

function listonesDel553(g,detalle){
  const {W,H,panel,box,band}=g
  const x=W*.484
  puertaVieja(g,detalle,x,1.37,2.773,0x5c3d32,.037,3)
  if(!detalle){
    g.mosaico(W/2,1.741,.014,W,3.304,0xdea777,'estuco',2.719,3.021)
    band(.469,.728,.049,0x9f816c)
    band(H-.103,.216,.521,turquesa)
    box(W/2,(H+3.103)/2,.155,W,H-3.214,.359,0xe1c597)
    band(3.097,.214,.492,turquesa)
    panel(.899*W,1.531,.061,1.117,2.734,0x635451,'abarrotes')
    return ventanas553(g,false)
  }
  ventanas553(g,true)
  const n=Math.ceil((H-3.344)/.235)
  for(let j=0;j<n;j++){
    const y=3.224+(j+.5)*(H-3.346)/n
    box(W/2,y,.353,W,.235,.077,j%4===1?0xdec5a6:0xd2b592,.136)
  }
  box(x+.53,(H+3.11)/2,.45,.024,H-3.16,.065,0xa69381)
  g.ring(x,3.552,.461,.213,.127,.029,0xb09355,16)
  panel(x,3.553,.464,.388,.204,0x484e41)
  g.label('553',x,3.554,.472,.303,.128,cal)
  garabato(g,.758*W,.822*W,.932,azul,.061)
  box(W*.908,2.742,.337,1.397,.082,.79,0x728690,.139)
}

function ventanas553(g,detalle){
  const {W,box}=g
  for(const [f,b] of [[.216,W*.313],[.688,1.127]]){
    const x=f*W
    ventana(g,detalle,x,1.896,b,1.343,turquesa,'visillo',.054,4)
    if(!detalle)box(x,1.107,.277,b+.203,.211,.612,turquesa)
    else for(let j=0;j<7;j++)box(x,1.368+j*.188,.207,b+.014,.039,.071,0x6c3941)
  }
}
export const postigosJuntoASoria={casaBlancaCaro,muroBlancoSoria,portonesArenaCaro,listonesDel553}
