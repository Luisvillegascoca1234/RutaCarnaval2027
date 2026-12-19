import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, vano, garabato } from './potosiNorteCasas'

const concreto=0xafa596, ladrillo=0xae6046
const base=4.442, piso=3.156

// Pilares huecos de ladrillo. El trasdós queda abierto y se ve el
// encofrado del otro lado por los orificios circulares.
function ojo(g,x,y,d,r,color=concreto,espesor=.144){
  const n=16
  const punto=(i,radio,z)=>{
    const a=i*2*Math.PI/n
    return [x+radio*Math.cos(a),y+radio*Math.sin(a),z]
  }
  for(let i=0;i<n;i++){
    const a=punto(i,r,d),b=punto(i+1,r,d)
    g.quad(a,b,punto(i+1,r+espesor,d),punto(i,r+espesor,d),color)
    g.quad(a,b,punto(i+1,r,d-.226),punto(i,r,d-.226),0x64584c)
  }
}

function aparejo(g,a,b,y,h,d,tinta=0xf4c2ae){
  if(b<=a||h<=0)return
  const n=Math.ceil((b-a)/2.655),m=Math.ceil(h/2.58)
  g.box((a+b)/2,y+h/2,d-.101,b-a,h,.194,ladrillo)
  for(let j=0;j<m;j++)for(let i=0;i<n;i++)
    g.panel(a+(b-a)*(i+.5)/n,y+h*(j+.5)/m,d,(b-a)/n,h/m,tinta,'ladrillo')
}

function perforado(g,x,b,y,r,d){
  // Cuatro trapecios entre el perímetro del vano y la pieza cuadrada.
  const n=20
  function punto(i,cuadro,z){
    const a=Math.PI*.25+i*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a)
    const radio=cuadro?b/(2*Math.max(Math.abs(c),Math.abs(s))):r
    return [x+c*radio,y+s*radio,z]
  }
  for(let i=0;i<n;i++){
    const a=punto(i,false,d),b=punto(i+1,false,d)
    g.quad(a,b,punto(i+1,true,d),punto(i,true,d),i%3?ladrillo:0xb3674e)
    g.quad(a,b,punto(i+1,false,d-.193),punto(i,false,d-.193),0x743e2f)
  }
}

function zaguánObra(g,detalle){
  const {W,p,box,band,panel}=g
  const avenida=p.calle!=='POTOSÍ'
  if(!detalle){
    band(base-.062,.194,.464,concreto)
    band(.326,.449,.093,0xab9b8b)
    if(!p.ochava&&!avenida){
      const n=Math.round(W*.55/.767)
      for(let j=0;j<n;j++)panel(W*(.079+.55*(j+.5)/n),1.92,.143,W*.55/n,3.684,j%3?0x7d7e77:0x7e8581,'metal')
    }
  }
  const huecos=p.ochava?[[.5,.451]]:avenida?[[.294,.264],[.594,.129,'metal'],[.828,.232]]:[[.042,.054],[.73,.114],[.902,.11]]
  for(const [f,s,t] of huecos){
    const a=f*W, b=s*W
    vano(g,detalle,a,b,3.167,0x746755,t||'cortinaMetal',t?0x723b30:0xe2e4e1,.107)
    if(detalle){
      for(let x=a-b*.49;x<a+b*.495;x+=.089)box(x,3.252,.169,.019,.212,.022,hierro)
      for(const q of lados){
        const x=a+q*b*.662
        box(x,4.096,.21,.159,.412,.461,concreto)
        box(x,4.237,.35,.231,.169,.465,concreto)
      }
    }
  }
  if(!detalle){
    const n=p.ochava?1:avenida?3:6
    for(let i=0;i<n;i++)panel(W*(i+.5)/n,3.809,.059,W/n*.888,.347,0x413a34)
  }
}

// La profundidad de las losas de Potosí alcanza la medianera que asoma
// detrás de la llantería. En las otras caras sólo se completa el giro.
function esqueleto(g,detalle){
  const {W,H,p,box,panel}=g
  const largo=p.calle==='POTOSÍ'&&!p.ochava
  const n=largo?6:p.ochava?1:2
  const fondo=largo?11.94:p.ochava?4.115:5.322
  const d=p.ochava?.326:largo?.314:.31
  for(let j=0;j<=4;j++){
    const y=base+j*piso
    if(!detalle){
      const a=j===4&&largo?.45*W:0
      box((W+a)/2,y,(d-fondo)/2,W-a,.212,fondo+d,0x716253)
      box((W+a)/2,y,d-.083,W-a,.219,.189,concreto)
      if(j<4&&!largo)panel(W/2,y+piso/2,-fondo+.147,W*.906,piso-.213,0x754539,'ladrillo')
      box((W+a)/2,y-.155,-1.457,W-a,.186,.341,0x8e8174)
      if(j===4&&largo)box(.868,y,-1.5,1.736,.189,3.287,concreto)
    }else{
      for(let i=.225;i<W;i+=.472){
        if(j===4&&largo&&i>1.73&&i<.45*W)continue
        box(i,y-.143,-1.391,.059,.101,3.318,0x493e33)
      }
    }
    if(detalle||j===4)continue
    for(let i=0;i<=n;i++){
      const x=.184+(W-.368)*i/n
      if(j===3&&largo&&x>1.74&&x<.45*W)continue
      box(x,y+piso/2,-.862,.312,piso,.324,0x716153)
      if(!p.ochava)box(x,y+piso/2,-3.424,.368,piso,.35,0x857666)
    }
    if(largo){
      panel(W/2,y+1.474,-fondo+.18,W,piso,0x80493b,'ladrillo')
      for(const i of [2,4]){
        box(W*i/n,y+piso/2,-7.343,.157,piso,8.919,0x954e37)
        g.plano(W*i/n,-11.691,W*i/n,-2.865).panel(4.414,y+1.557,.098,8.826,piso,0xac8277,'ladrillo')
      }
    }
  }
  if(!largo)return
  if(!detalle){
    const pared=g.plano(0,-fondo,0,0)
    aparejo(pared,0,fondo,0,H-2.543,.018,0xffd2bd)
    for(let i=0;i<4;i++)pared.box(.193+(fondo-.386)*i/3,(H-2.47)/2,.04,.226,H-2.47,.164,concreto)
    for(let j=0;j<4;j++)pared.band(base+j*piso,.207,.125,concreto)
  }else{
    for(let i=0;i<4;i++)for(const s of lados)box(.183+s*.105,H-1.389,-.193-(fondo-.386)*i/3,.039,2.859,.043,0x614231)
    for(let x=W*.449;x<W;x+=2.671)box(x,H+.384,-.856,.036,1.563,.043,0x614231)
  }
}

function frentePotosi(g,detalle){
  const {W,box}=g, paso=W/4
  if(detalle)return
  for(let j=0;j<4;j++){
    const y=base+piso*j+.096
    for(let i=0;i<4;i++){
      const a=paso*i,b=a+paso,d=.494-i%2*.171
      if(j===3&&i<2){
        aparejo(g,a,b,y,i?.802:1.074,d)
        continue
      }
      aparejo(g,a,b,y,i%2?.923:.849,d)
      const h=piso-.179
      for(const s of lados){
        const q=s<0?a:b,ancho=paso*.118
        const ojoLateral=s<0&&i%2===0||s>0&&i===3
        const pieza=ojoLateral?1.092:ancho
        const x=q-s*pieza/2
        if(j===3&&!ojoLateral)continue
        aparejo(g,x-pieza/2,x+pieza/2,y+.713,h-.713-(ojoLateral?pieza:0),d+.02)
        if(ojoLateral){
          if(j<2)perforado(g,x,pieza,y+h-pieza/2,.366,d+.023)
          else{
            aparejo(g,x-pieza/2,x+pieza/2,y+h-pieza,pieza,d+.024)
            g.ring(x,y+h-.511,d+.048,0,0,.321,0xd9c6b3,12)
          }
        }
      }
      if(i%2===0)box(a+paso*.502,y+.615,d,.09,.544,.392,0xb16e57)
    }
  }
}



function frenteFlores(g,detalle){
  const {W,box}=g
  const a=W*.553
  if(!detalle){
    for(let j=0;j<4;j++){
      const y=base+piso*j+.09,h=piso-.19,b=.92
      aparejo(g,a,W,y,.786,.339)
      aparejo(g,a,a+.838,y+.779,h-.779,.34)
      aparejo(g,W-b,W,y+.779,h-.779-b,.34)
      if(j<2)perforado(g,W-b/2,b,y+h-b/2,.331,.34)
      else{
        aparejo(g,W-b,W,y+h-b,b,.34)
        g.ring(W-b/2,y+h-.443,.36,0,0,.289,cal)
      }
      aparejo(g,0,.866,y,h,.365)
      if(j===1||j===3){
        aparejo(g,.86,a,y,.602,.375)
        aparejo(g,.86,1.236,y+.561,h-.561,.38)
        aparejo(g,a-1.368,a-.817,y+.561,h-.561,.38)
      }
    }
    for(let j=0;j<2;j++){
      const y=base+.839+j*piso
      const eje=a*.559
      for(const s of lados){
        for(let k=0;k<=4;k++){
          const h=y+1.545-.258*k,x=eje+s*(.276+k*.275)
          box(x,h,.283,.387,.139,.378,concreto)
          if(k!==4)box(x+s*.138,h-.129,.282,.108,.258,.379,concreto)
        }
        box(eje+1.386*s,y+.195,.26,.257,.477,.417,concreto)
      }
      box(eje,y+1.545,.283,.644,.144,.378,concreto)
    }
    const muro=g.plano(W,-.124,W,-26.619)
    for(let j=0;j<5;j++){
      const y=j===0?0:base+piso*(j-1),h=j?piso:base
      aparejo(muro,0,muro.W,y,h,.018,0xe6ae98)
      muro.band(y+h-.096,.211,.101,0xa79986)
      for(let i=0;i<6;i++){
        const x=.09+muro.W*i/6
        muro.box(x,y+h/2,.047,.193,h,.215,concreto)
        if(j&&i>0){
          muro.panel(x+2.228,y+h-.891,.047,1.416,.438,0x372f29)
          muro.box(x+2.228,y+h-1.132,.092,1.513,.063,.221,0x936450)
        }
      }
    }
  }else{
    const fondo=26.62
    for(let i=0;i<=6;i++){
      for(const s of lados)box(W-.049,18.063,-.087-i*(fondo-.171)/6+s*.079,.024,2.27,.024,hierro)
      if(i===6)continue
      const lado=g.plano(W,-.087-i*(fondo-.171)/6,W,-.087-(i+1)*(fondo-.171)/6)
      for(const s of lados)lado.line(2.211*(1+s),16.781,2.211*(1+s)+1.248*(-s),18.219,.013,.074,nogal)
    }
  }
}

function frenteAros(g,detalle){
  const {W,box,quad}=g,centro=W/2
  const d=.454
  if(!detalle){
    aparejo(g,0,W,base+.088,.466,d)
    for(const s of lados){
      const x=centro+s*W*.42
      aparejo(g,x-.427,x+.427,base+.527,2*piso-.643,d)
      aparejo(g,x-.427,x+.427,base+2*piso+.097,2*piso-.159,d)
      const a=centro+s*W*.213
      for(let i=0;i<3;i++){
        const y=base+.932+i*1.267
        const b=.637+.169*i
        perforado(g,a,b,y+.616,.238+.036*i,d+.035)
        aparejo(g,a-b/2,a+b/2,y,.623-b/2,d+.032)
        aparejo(g,a-b/2,a+b/2,y+.616+b/2,.661-b/2,d+.032)
      }
      const cima=base+2*piso-.103
      quad([a-.591,base+4.699,d],[a+.591,base+4.699,d],[a+.826,cima,d],[a-.826,cima,d],ladrillo)
      box(centro+s*.814,base+3*piso,d,.102,2*piso,.243,concreto)
    }
    g.arch(centro,base+.616,d+.187,.563,.459,.127,concreto,undefined,14,.258)
    g.arch(centro,base+2.128,d+.187,.563,.481,.127,concreto,undefined,14,.258)
    const paso=piso*2/3
    const desde=base+2*piso
    for(let i=0;i<3;i++){
      const y=desde+(i+.5)*paso
      ojo(g,centro,y,d+.217,.496,concreto,.161)
      for(const s of lados)box(centro,y+s*.847,d+.087,.168,.469,.277,concreto)
    }
  }else{
    for(const s of lados){
      for(let i=0;i<3;i++)box(centro+s*.861,base+1.376+1.307*i,d+.026,.154,.187,.336,concreto)
      box(centro+s*.806,base+2.32,d+.046,.091,3.473,.275,concreto)
    }
  }
}

function obraAros(g,detalle){
  zaguánObra(g,detalle)
  esqueleto(g,detalle)
  if(g.p.ochava)frenteAros(g,detalle)
  else if(g.p.calle==='POTOSÍ')frentePotosi(g,detalle)
  else frenteFlores(g,detalle)
}

function casaZincFlores(g,detalle){
  const {W,box,plano,quad}=g
  const arenisca=0xb8a180,cubierta=0xcac5b7
  const pb=-2.218,arista=pb-3.127,remate=W*.743
  const d=-.064
  if(!detalle){
    box(W/2,2.052,pb-2.913,W,4.104,5.826,0xdfd9c7)
    box((W+remate)/2,3.341,pb-2.748,W-remate,6.682,5.503,0xd5b77e)
    box((W+remate)/2,6.305,pb+.004,W-remate,.154,.273,0xc8a575)
    box(.49,1.814,-.431,.98,3.616,1.041,arenisca)
    box(W/2,.668,d,W,1.218,.251,arenisca)
    quad([0,4.04,pb+.583],[remate,4.04,pb+.583],[remate,5.659,arista],[0,5.659,arista],cubierta)
    quad([0,5.659,arista],[remate,5.659,arista],[remate,4.04,pb-6.293],[0,4.04,pb-6.293],0x9b998b)
    for(const a of [0,remate])quad([a,4.01,pb+.523],[a,5.659,arista],[a,4.033,pb-6.286],[a,4,pb-6.291],0xd6c6ac)
    const n=Math.ceil(W/2.813)
    for(let i=0;i<n;i++)g.panel(W/n*(i+.5),.694,.085,W/n,1.178,0xc1926f,'piedra')
    for(const f of [.018,.18,.262,.472,.528,.71,.885,.99]){
      box(W*f,1.263,d,.302,2.38,.392,0xbda688)
      box(W*f,2.471,d,.442,.092,.483,0xdfcaae)
    }
    for(const f of [.221,.5]){
      g.panel(W*f,1.132,.132,W*.05,2.089,0x9b5c3c,'metal')
      box(W*f,1.102,.137,W*.051,.096,.132,0x735140)
    }
  }else{
    g.railing(W*.5,1.227,.07,W-.496,1.051,0x613e31)
    for(let x=.136;x<remate;x+=.167)box(x,4.874,(arista+pb+.583)/2,.026,.029,4.031,0xabaa9e,-.411)
  }
  const vivienda=plano(0,pb,W,pb)
  for(const f of [.126,.334,.4,.604,.831]){
    ventana(vivienda,detalle,f*W,2.429,1.323,1.253,0x6c3e31,'cortina',.037,2)
    if(detalle)rejas(vivienda,f*W,2.429,.112,1.342,1.272,hierro)
  }
  ventana(vivienda,detalle,W*.837,4.765,1.858,1.166,0x673d2c,'visillo',.073,3)
  for(const f of [.219,.5,.932])vano(vivienda,detalle,W*f,.925,2.644,nogal)
}

function piedraFlores(g,detalle){
  const {W,H,box,band,panel}=g,gris=0x938b75
  if(!detalle){
    band(H-.994,.431,.054,cal)
    band(3.319,.212,.683,0xcdbfa8)
    g.arch(W/2,H-.173,.068,W*.267,.842,.127,gris,gris,16,.042)
    box(W/2,1.664,.039,3.086,3.106,.101,0x342829)
    panel(W/2,4.471,.071,3.222,.933,0x9dbc88,'frutas')
  }else{
    for(let j=0;j<17;j++){
      const y=.088+j*.338
      if(y<=H-1.248||y>=H-.752)panel(W/2,y,.058,W,.024,cal)
      for(let x=.302*(j%2);x<W;x+=.605)panel(x,y+.169,.059,.025,.338,cal)
    }
    g.grille(W/2,1.683,.155,3.046,2.967,.159,0x82523f)
  }
  for(const s of lados){
    const x=W*(.5+.307*s)
    ventana(g,detalle,x,3.768,.912,2.058,0x583d32,'cortina',.069,1)
    if(detalle)rejas(g,x,3.768,.154,.954,2.078,hierro)
  }
}

function retiroFlores(g,detalle){
  const {W,H,band,box,p}=g
  if(p.tapia){
    vano(g,detalle,W*.183,2.744,3.265,0x49433a,'cortinaMetal',0x554a40)
    if(!detalle)band(.653,1.033,.03,0xae8b63)
    else{
      garabato(g,W*.351,W*.741,1.15,0x204346,.051)
      garabato(g,W*.665,W*.847,1.363,0x634830,.05)
    }
    return
  }
  if(!detalle){
    band(.603,.952,.038,0xc39962)
    band(H-.922,.107,.172,0xa48b71)
    band(H-.056,.106,.323,0xcbb686)
    box(W/2,.113,.701,W,.133,1.448,0xc2b398)
  }else{
    g.railing(W/2,.16,1.261,W,1.47,hierro)
    for(const a of [0,.204,.44,.566,.816,1])box(W*a,.951,1.252,.063,1.831,.074,hierro)
  }
  for(const s of lados){
    const x=W*(.5+.273*s)
    ventana(g,detalle,x,2.047,.884,1.582,cal,'visillo',.067,2)
    if(detalle)rejas(g,x,2.047,.167,.908,1.587,0x744b37)
  }
  vano(g,detalle,W*.499,1.147,2.797,cal)
}

export const obraSargento={obraAros,casaZincFlores,piedraFlores,retiroFlores}
