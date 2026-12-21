import { losasOchava } from './losasOchava'
import { cal, lados, hierro, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'

const hormigon=0xd6c9b1,crudo=0x9b9383,caravista=0xd8af98,barro=0xab6346,
  porcelana=0xb76d58,marco=0x67543c,azul=0x204781,verde=0x799f28,tablon=0x82603e
const base=5.571, entrepiso=2.836, saliente=.734

function frente(g){
  const corte=g.p.ochava, junin=g.p.calle==='JUNÍN'
  return {...losasOchava(g,corte||junin,corte||!junin,.40403),corte,junin}
}

function pisoBajo(g,detalle,t){
  const {W,box,panel,label}=g
  const {paño,losa,corte,junin}=t
  const alto=2.941
  if(!detalle){
    g.mosaico(W/2,alto/2,.016,W,alto,porcelana,'baldosa',1.782,1.702)
    losa(alto+.077,.622,.154,crudo)
    losa(base,saliente,.234,hormigon)
  }
  const f=paño(.584)
  if(!detalle){
    f.panel(f.W/2,4.204,0,f.W,2.423,0xae9d84)
    f.band(3.225,.426,.082,0x8b857a)
  }else{
    const n=Math.round(f.W/.123)
    for(let i=0;i<n;i++)f.panel(f.W*(i+.5)/n,3.225,.086,.031,.426,0xb7ab99)
  }
  const n=corte?1:Math.round(W/4.1)
  for(let i=0;i<n;i++){
    const w=f.W/n
    ventana(f,detalle,w*(i+.5),4.375,w-.226,1.511,marco,corte||junin||i===0?'oficina':'visillo',.047,Math.round(w/.756))
  }
  if(corte){
    vano(g,detalle,W*.5,W*.798,2.541,marco,'malla',0x987661,.054)
    if(detalle){
      g.grille(W/2,1.451,.159,W*.731,2.509,.239,hierro)
      for(let j=-4;j<=4;j++)panel(W/2+j*.309,1.447,.174,.028,2.554,hierro)
    }
    return
  }
  if(junin){
    for(const [i,f] of [.164,.356,.585,.847].entries()){
      const x=f*W,b=W*[.206,.119,.215,.18][i]
      vano(g,detalle,x,b,2.414,marco,i===0?'malla':i===1?'madera':i===2?'ropa':'cortinaMetal',0xd9bfa6,.066)
      if(detalle&&i===0)g.grille(x,1.338,.166,b,2.341,.213,hierro)
    }
    if(!detalle)panel(W*.592,1.479,.043,.778*W,2.886,0xc9bfaf)
    else{
      const x=.087*W
      box(x,.51,.336,.657,.779,.481,0x427745)
      for(const s of lados)g.ring(x+.261*s,.193,.507,0,0,.113,hierro,8)
      for(let j=0;j<5;j++){
        const a=x+.139*(j-2),h=2.057-.304*(j%2)
        box(a,h*.5+.452,.295,.029,h,.027,tablon)
        g.flag(a,h+.037,.356+j*.026,.627,.369,
          j%2?[0x36844c,cal,0x36844c]:[0xab2828,0xe1b327,0x287643])
      }
    }
    return
  }
  const porton=.484*W
  puertaVieja(g,detalle,porton,1.886,2.551,0x835023,.065)
  for(const [f,b,m] of [[.104,2.074,'ropa'],[.297,1.968,'cristal'],[.68,1.945,'oficina'],[.885,2.384,'abarrotes']]){
    vano(g,detalle,W*f,b,2.366,marco,m,0xd1ba98,.089)
  }
  if(!detalle){
    box(W*.687,2.728,.138,.607*W,.451,.246,verde)
    return
  }
  for(let i=0;i<11;i++){
    const x=W*(.411+i*.056)
    g.ring(x,2.682,.276,0,0,.161,i%2?0x633778:cal,11)
    label(i%2?'10':'VIVA',x,2.695,.286,.246,.097,i%2?cal:verde)
  }
  for(const f of [.241,.361,.817]){
    g.ring(W*f,2.732,.159,0,0,.191,azul,11)
    label('tigo',W*f,2.732,.171,.313,.122,cal)
  }
  const a=W*.105
  box(a,.394,.393,2.415,.517,.642,0xbe9a6a)
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const x=a+(i-2)*.446,y=.852+j*.471
    const c=[0x893553,azul,0xbf6446,0xc99733,verde][(j+i)%5]
    box(x,y,.367,.358,.396,.282,c)
    g.ring(x,y+.173,.386,.097,.099,.026,hierro,8)
    panel(x,y-.066,.518,.318,.144,0x322e2d)
  }
}

function pretil(g,x,b,y,d,h){
  g.box(x,y+h/2,d-.098,b,h,.191,barro)
  g.mosaico(x,y+h/2,d+.006,b,h,caravista,'ladrillo',2.166,1.351)
}

function balconObra(g,detalle,t,i,y){
  const {W,box,panel}=g
  const {paño,losa,corte,junin}=t
  if(!detalle){
    losa(y+entrepiso,saliente,.218,hormigon)
    const fondo=paño(-2.873)
    fondo.panel(fondo.W/2,y+1.364,.011,fondo.W,2.822,0x978577,'cemento')
    fondo.panel(fondo.W*.511,y+1.106,.038,.923,2.151,0x5f5142)
  }
  if(corte){
    const f=paño(saliente-.046)
    if(!detalle){
      for(const x of [.08,f.W-.08])f.box(x,y+1.338,-.121,.234,2.704,.286,hormigon)
      if(i===2)pretil(f,f.W/2,f.W,y,.028,.849)
    }
    return
  }
  if(detalle)return
  // El primer vano que da al cruce sigue sin antepecho. Los balcones
  // de los extremos y el central vuelan más allá de la losa continua.
  const balcones=junin?[[.34,.224],[.757,.304]]:[[.125,.238],[.613,.287],[.877,.211]]
  for(const [f,b] of balcones){
    const a=f*W,w=W*b,d=i===1&&f<.5?.937:1.116
    box(a,y-.096,d/2,w+.034,.188,d,hormigon)
    pretil(g,a,w,y,d,i===1?.837:.926)
    for(const s of lados){
      const x=a+s*(w/2-.082)
      box(x,y+.411,d*.339,.158,.826,d*1.18,barro)
      const lateral=g.plano(x+.084*s,-.229,x+.084*s,d)
      lateral.mosaico(lateral.W/2,y+.411,0,lateral.W,.822,caravista,'ladrillo',2.032,1.221)
    }
  }
  if(i===2){
    const f=paño(saliente-.086)
    pretil(f,f.W/2,f.W,y,.024,.794)
  }
  const ejes=junin?[.139,.311,.532,.792,.992]:[.011,.233,.486,.696,.832]
  for(const [j,f] of ejes.entries()){
    const x=W*f
    const blanco=junin?j===0:j===4
    const b=blanco?.261:j%2?.529:.873
    const d=blanco?.641:.394
    box(x,y+1.332,(d-2.904)/2,b,2.662,2.904+d,blanco?hormigon:barro)
    if(!blanco)g.mosaico(x,y+1.332,d+.013,b,2.662,caravista,'ladrillo',2.266,1.595)
  }
  const x=W*(junin?.637:.359)
  const b=W*(junin?.192:.238)
  pretil(g,x,b,y,.387,2.626)
  for(const k of lados)panel(x+k*b*.207,y+1.618,.425,.953,1.029,0x4f4138)
}

function obraJunin(g,detalle){
  const {W,H,box}=g,t=frente(g)
  pisoBajo(g,detalle,t)
  if(!t.corte&&!detalle){
    // Cerrar las medianeras de ladrillo sin prolongarlas a través de
    // la esquina. El fondo de la obra se ve sobre las tiendas bajas.
    const s=t.junin?1:-1,x=t.junin?W:0
    const lateral=g.plano(x,-8.304,x,.697)
    lateral.mosaico(lateral.W/2,H/2,0,lateral.W,H,caravista,'ladrillo',2.189,1.493)
    for(let i=0;i<=3;i++)lateral.box(lateral.W/2,base+i*entrepiso-.111,.015,lateral.W,.213,.126,crudo)
    for(const f of [.028,.449,.916])lateral.box(lateral.W*f,H/2,0,.218,H,.193,crudo)
    box(W/2+s*1.679,H/2,-5.557,W-3.358,H,5.588,barro)
  }
  for(let i=0;i<3;i++)balconObra(g,detalle,t,i,base+i*entrepiso)
  const f=t.paño(saliente)
  if(!detalle){
    t.losa(H+.986,1.211,.11,tablon,-.985)
    f.band(H+.056,.129,.162,crudo)
    const n=Math.max(2,Math.round(f.W/1.729))
    for(let j=0;j<=n;j++)f.box(f.W*j/n,H+.556,.073,.068,.955,.068,tablon)
    if(t.corte){
      for(const s of lados){
        const a=f.W*(.5+s*.471)
        f.box(a,H+1.594,.091,.137,1.316,.143,hormigon)
        f.line(a,H+2.213,f.W/2,H+2.689,.102,.114,hormigon)
      }
    }
    return
  }
  for(let x=.147;x<f.W;x+=.443){
    f.box(x,H+.457,.161,.053,1.261,.05,tablon,.693)
    f.box(x,H+.898,-.103,.085,.076,1.223,tablon)
    if(x%1.329<.452)f.box(x,H+1.289,-.24,.022,.656,.019,0x594436)
  }
}

export const esquinaJuninVelasco={obraJunin}
