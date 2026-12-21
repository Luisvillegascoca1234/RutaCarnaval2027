import { rejas } from './edificiosPagador'
import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, colgante, tejado } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'

const ciruela=0x804745, tierra=0x9d715e, cobre=0x915438, polvo=0xbab097, pardo=0x6a4a36

function cartelSalon(g,x,y){
  colgante(g,x,y,.988,.796,0x745891,(f,x,y,d)=>{
    f.panel(x,y+.197,d,.97,.354,0xb65377)
    f.label('Salón de belleza',x,y+.247,d+.012,.905,.127,0xf9d59d)
    f.label('Estética',x+.144,y-.043,d+.012,.609,.087,cal)
    f.label('Cosmetología',x+.152,y-.189,d+.012,.611,.092,cal)
    f.ring(x-.316,y-.139,d+.011,0,0,.151,0x633d31,17)
    f.ring(x-.292,y-.152,d+.014,0,0,.108,0xe4b299,12)
  })
}

function salonNoviembre(g,detalle){
  const {W,H,panel,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xe6ddc6,'estuco',1.752,1.874)
    zocalo(g,.778,0x97675a,'cemento',.021)
    band(.972,.08,.092,0x84564c)
    band(3.393,.084,.089,0x9e8167)
    band(H-.095,.165,.186,0xb79f89)
  }else{
    for(const f of [.058,.346,.539,.608,.815]){
      panel(W*f,H-.841,.037,.022,1.672,0x967f6c)
    }
    g.box(W*.779,4.329,.119,.033,1.209,.058,0x727061)
    g.box(W*.779,3.685,.165,.143,.142,.126,hierro)
    cajaLuz(g,W*.301,1.469,.097)
    cartelSalon(g,.414*W,3.341)
    const a=W*.651
    g.ring(a,2.993,.173,0,0,.146,0x3b4334)
    g.label('379',a,2.991,.182,.216,.117,0xe9d596)
  }
  ventana(g,detalle,W*.137,1.994,1.607,1.296,ciruela,'visillo',.058,3)
  if(detalle){
    rejas(g,W*.137,1.993,.189,1.547,1.287,ciruela)
    for(let j=-2;j<=2;j++)panel(W*.137,1.953+j*.187,.2,1.637,.063,ciruela)
  }
  puertaVieja(g,detalle,W*.64,1.563,2.611,ciruela,.031)
  for(const [f,b,c] of [[.467,1.604,0x9c6840],[.877,2.136,0x8e8983]]){
    const x=W*f
    vano(g,detalle,x,b,2.711,ciruela,'madera',c,.084)
    if(detalle){
      const marco=f===.467?ciruela:hierro
      g.grille(x,1.512,.216,b,2.711,.198,marco)
      const n=Math.ceil(b/.196)
      for(let i=0;i<=n;i++)panel(x+(i/n-.5)*b,1.515,.227,.055,2.727,marco)
    }
  }
}

function antenaNoviembre(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.007,W,H,0xdc9a81,'estuco',2.462,2.622)
    g.mosaico(W*.5,1.75,.014,W,3.323,0xf5ebd8,'azulejos',2.83,2.815)
    zocalo(g,.971,0xcd8b6f,'baldosa',.027)
    band(3.334,.192,.107,cal)
    band(5.291,.119,.15,cal)
    band(H-.062,.128,.249,cal)
  }else{
    const x=W*.904
    box(x,H+.816,-.386,.026,2.117,.032,hierro)
    for(let j=0;j<3;j++){
      const y=H+1.023+j*.414
      box(x,y,-.386,1.48-j*.154,.024,.031,hierro)
      for(const s of lados)box(x+s*(.689-.077*j),y+.05,-.386,.022,.12,.028,hierro)
    }
    panel(W*.421,.571,.141,.388,.512,hierro,'malla')
  }
  for(const f of [.144,.823])vano(g,detalle,f*W,1.131,2.591,ciruela,'madera',0x6c5855,.06)
  ventana(g,detalle,W*.475,2.017,1.655,1.326,pardo,'visillo',.037)
  if(detalle)rejas(g,W*.475,2.012,.171,1.671,1.341,hierro)
  for(const [f,b] of [[.164,1.372],[.495,1.632],[.824,1.154]]){
    const x=W*f
    ventana(g,detalle,x,4.314,b,1.312,pardo,'visillo',.082,2)
    if(!detalle)box(x,3.558,.176,b+.227,.194,.408,cal)
  }
}

// El alero de calamina al este se enlaza con la puerta diagonal de
// Pagador. En la casa verde las tejas llegan hasta la canaleta.
function tejasNoviembre(g,detalle){
  const {W,H,p,band,box,panel}=g
  if(p.verde)tejado(g,detalle,{alto:1.553,tono:0xb2684a,d:.592,cano:0xa48e76})
  else cubiertaOchava(g,detalle,true,false,0xa18770,0x756960,{chapa:true,alto:.584})
  if(!detalle){
    g.mosaico(W*.5,H*.5,.009,W,H,p.color,'estuco',2.216,2.563)
    zocalo(g,p.verde?1.056:.742,p.verde?0xb1ae8d:0xad7d67,'cemento',.019)
    band(H-.261,.272,.368,0xb3a388)
    band(H-.401,.103,.229,0xe9dfc3)
    if(p.verde)band(H-.077,.128,.597,cal)
    else band(3.481,.104,.119,0xddd2bc)
  }
  for(const f of p.verde?[.194,.827]:[.244,.872]){
    const x=W*f,b=p.verde?1.814:1.629
    ventana(g,detalle,x,2.073,b,1.361,cobre,'visillo',.059,3)
    if(!detalle)g.frame(x,2.073,.079,b+.109,1.501,p.verde?cal:polvo,.091,.09)
    else{
      rejas(g,x,2.063,.186,b,1.348,pardo)
      for(let j=-2;j<=2;j++)panel(x,2.073+j*.224,.216,b,.053,pardo)
    }
  }
  const x=W*(p.verde?.486:.584)
  puertaVieja(g,detalle,x,1.194,2.778,p.verde?ciruela:cobre,.066,4)
  if(!detalle)g.frame(x,1.527,.092,1.354,2.816,p.verde?cal:polvo,.118,.071)
  if(detalle){
    g.ring(x-.122,3.262,.086,0,0,.098,0xb19741)
    if(!p.verde){
      panel(x,3.03,.084,.779,.276,0x352c29)
      for(let j=-2;j<=2;j++)panel(x+j*.157,3.03,.106,.044,.281,pardo)
      cajaLuz(g,x-1.605,1.329,.067)
      box(x+1.164,2.781,.084,.04,3.078,.054,tierra)
    }
  }
}

export const casasDelSalon={salonNoviembre,antenaNoviembre,tejasNoviembre}
