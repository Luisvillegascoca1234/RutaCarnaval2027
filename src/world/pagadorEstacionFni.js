import { kioscosJulio } from './casasBallivian'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import { cal, hierro, nogal, lados, zocalo, vano } from './potosiNorteCasas'

const guindo=0x863f3b, oscuro=0x602e2d, crema=0xe7d9c0, piedra=0xa78265
const tinta=0x234573, metal=0x8f897d, oro=0xe7b34c

// Los faldones del 3 de Julio concurren en la ochava. Las limatesas
// siguen la bisectriz para que el alero no se meta en el paño vecino.
function cubiertaJulio(g,detalle){
  const {W,H,p,box,quad,band}=g
  const giro=p.ochava, pagador=p.calle==='PAGADOR'
  const izq=giro||pagador,der=giro||!pagador
  const a=izq?-.298:0,b=der?W+.298:W
  const corte=giro?W/2:2.194, i=izq?corte:0,j=der?W-corte:W
  const y=H+1.834,z=-3.82
  if(!detalle){
    quad([a,H,.672],[b,H,.672],[j,y,z],[i,y,z],0xa19b90)
    quad([a,H,.672],[b,H,.672],[W,H,-.43],[0,H,-.43],0x654d3c)
    if(!giro){
      quad([i,y,z],[j,y,z],[j,H,-7.751],[i,H,-7.751],0x948d80)
      for(const x of [i,j])quad([x,H,-7.751],[x,y,z],[x,H,.672],[x,H,-7.751],0x9f8c74)
      box((i+j)/2,y,z,j-i,.12,.235,0x7a7169)
    }
    box((a+b)/2,H-.056,.662,b-a,.116,.113,0x656059)
    band(H-.153,.165,.154,0x9d623b)
    return
  }
  const n=Math.ceil(W/.699)
  for(let k=0;k<n;k++){
    const x=W*(k+.5)/n
    box(x,H-.087,.29,.094,.156,.688,0x77523b)
    if(giro)continue
    const d=.026
    const top=Math.min(1,izq?x/corte:1,der?(W-x)/corte:1)
    const h=H+.007+top*(y-H),r=.672+top*(z-.672)
    quad([x-d,H+.008,.672],[x+d,H+.008,.672],[x+d,h,r],[x-d,h,r],0x827d72)
  }
}

// El ala a Pagador conserva la placa junto al zaguán y una segunda
// entrada estrecha hacia Aldana. Al sur sólo continúa la serie de rejas.
function casonaBallivian(g,detalle){
  const {W,H,p,panel,box,label,frame}=g
  const principal=p.calle==='PAGADOR'&&!p.ochava
  const ejes=p.ochava?[.5]:principal?[.049,.136,.224,.311,.446,.581,.668,.756,.843,.946]:[.101,.34,.547,.799]
  cubiertaJulio(g,detalle)
  if(!detalle){
    zocalo(g,.702,0x8e5041)
    g.band(.82,.086,.09,0x804335)
    for(let y=1.042;y<H-.184;y+=.431)panel(W/2,y,.008,W,.022,0xb37840)
  }
  for(const [k,f] of ejes.entries()){
    const x=W*f
    if(principal&&k===4){
      if(!detalle){
        box(x,1.812,.055,2.514,3.527,.094,cal)
        panel(x,1.761,.114,2.13,3.087,0x302824)
        box(x,.205,.219,2.496,.112,.423,0x827165)
        for(const s of lados){
          panel(x+s*2.871,3.123,.099,3.314,.872,0xf5ebd4)
          panel(x+s*.972,1.794,.152,.241,3.118,0x98634f,'madera')
        }
        panel(x-1.719,2.211,.122,.827,.448,0x353333)
      }else{
        label('U.T.O.',x,3.383,.116,1.17,.197,tinta)
        label('FACULTAD NACIONAL',x-2.871,3.31,.127,3.077,.256,tinta)
        label('DE INGENIERÍA',x-2.871,2.977,.127,2.631,.242,tinta)
        label('INGENIERÍA DE SISTEMAS',x+2.871,3.31,.127,3.094,.215,tinta)
        label('E INFORMÁTICA',x+2.871,2.977,.127,2.749,.26,tinta)
        label('EDIFICIO',x-1.719,2.28,.137,.49,.066,cal)
        label('3 DE JULIO',x-1.719,2.12,.137,.753,.088,oro)
      }
    }else if(principal&&k===8){
      vano(g,detalle,x,1.686,3.041,nogal,'madera')
      if(detalle)banderola(g,x-.968,3.347,'INTERNET LUKA-PUNKU','azul',false,1.485)
    }else{
      const b=p.ochava?1.13:1.322
      ventana(g,detalle,x,2.192,b,2.252,nogal,'cortina')
      if(!detalle){
        frame(x,2.192,.139,b+.062,2.293,cal,.139,.141)
        box(x,3.443,.085,b+.521,.135,.197,cal)
      }else{
        rejas(g,x,2.191,.17,b,2.236,hierro)
        for(let j=-3;j<=3;j++)panel(x+j*.165,3.769,.051,.024,.472,0xb47540)
      }
    }
  }
  if(!principal&&!p.ochava)kioscosJulio(g,detalle)
  if(!principal&&!p.ochava)for(const f of [.744,.814]){
    const x=W*f
    if(!detalle)box(x,.704,.376,1.361,1.128,.73,0x24548a)
    else{
      box(x,1.295,.386,1.407,.127,.762,0x396799)
      for(const s of lados)panel(x+s*.492,.716,.753,.047,1.133,0x9c9777)
    }
  }
}

function baseFni(g,detalle){
  if(detalle)return
  zocalo(g,.921,piedra)
  g.panel(g.W/2,1.04,.036,g.W,.093,guindo)
  g.band(5.085,.11,.192,guindo)
  g.band(5.32,.234,.352,guindo)
  g.band(5.45,.093,.478,oscuro)
}

function pilastra(g,x,h=5.306){
  g.box(x,h/2,.035,.332,h,.219,guindo)
  for(const y of [1.018,h-.503,h-.178])g.box(x,y,.093,.437,.134,.257,oscuro)
}

export function arcoFni(g,detalle,x,puerta=false,b=1.454){
  const {panel,box,arch,line}=g
  const y=3.723, alto=puerta?.719:.39, pie=puerta?.306:1.284
  const vidrio=puerta?0x48372c:0x6a6761
  if(!detalle){
    arch(x,y,.158,b/2,alto,.195,guindo,vidrio,12)
    for(const s of lados){
      box(x+s*(b+.195)/2,(y+pie)/2,.069,.197,y-pie,.182,guindo)
      box(x+s*(b+.195)/2,y,.12,.344,.139,.198,guindo)
    }
    box(x,y,.117,b,.079,.129,oscuro)
    box(x,y+alto+.096,.166,.249,.291,.114,oscuro)
    box(x,pie-.078,.074,b+.541,.167,.247,guindo)
    if(puerta)box(x,.192,.231,b+.641,.13,.467,0x938569)
    panel(x,(y+pie)/2,.041,b,y-pie,puerta?0xc29678:0xe6ded1,puerta?'madera':'visillo')
    return
  }
  for(let j=1;j<6;j++){
    const a=Math.PI*j/6
    line(x,y,x+Math.cos(a)*b/2,y+Math.sin(a)*alto,.116,.037,nogal)
  }
  panel(x,(y+pie)/2,.087,.086,y-pie,nogal)
  if(!puerta){
    panel(x,3.109,.086,b,.092,nogal)
    rejas(g,x,(y+pie)/2,.169,b,y-pie,0x423a38)
  }else for(const s of lados){
    g.frame(x+s*b*.241,1.756,.094,b*.363,2.412,0x794332,.047,.062)
    box(x+s*.106,1.49,.139,.049,.237,.103,0xc19c5d)
  }
}

function fniBallivian(g,detalle){
  const {W,p,ring}=g, pagador=p.calle==='PAGADOR'
  const n=p.ochava?1:p.alaSur?Math.round(W/3.31):!pagador?9:11
  baseFni(g,detalle)
  const puerta=pagador&&!p.alaSur&&n>1
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n,entrada=puerta&&i===7
    arcoFni(g,detalle,x,entrada,entrada?2.232:p.ochava?1.332:1.449)
    if(!detalle &&(p.ochava||i===0||i===n-1))pilastra(g,i===0?.209:W-.209)
    if(detalle&&entrada)for(const s of lados){
      ring(x+s*1.775,3.546,.093,.001,.001,.237,guindo,16)
      ring(x+s*1.775,3.546,.097,.12,.12,.064,crema,16)
    }
  }
  if(!detalle&&p.ochava)pilastra(g,W-.209)
}

// El ingreso se retranquea en tres paños. La puerta principal queda
// centrada al fondo de la escalinata, entre las dos alas oblicuas.
function portadaFni(g,detalle){
  const {W,H,box,plano}=g
  const x=W/2,fondo=2.761,r=2.638
  const centro=plano(x-r,-fondo,x+r,-fondo)
  const alas=[plano(0,0,x-r,-fondo),plano(x+r,-fondo,W,0)]
  if(!detalle){
    box(x,.086,-fondo/2,W,.179,fondo+.009,0xd4bf9b)
    box(x,2.709,-fondo-2.921,W,5.438,5.846,crema)
    box(x,H/2,-fondo-1.46,r*2,H,2.92,crema)
    for(const s of lados){
      const a=x+s*r,b=s>0?W:0
      g.quad([a,5.465,-fondo],[b,5.465,0],[b,5.465,-fondo],[a,5.465,-fondo],metal)
      g.quad([a,5.432,-fondo],[b,5.432,0],[b,5.432,-fondo],[a,5.432,-fondo],crema)
    }
    for(let k=0;k<5;k++)box(x,.232+k*.155,-fondo+(1.843-k*.32)/2,4.237-.198*k,.157,1.843-k*.32,0xa4957b)
    // Sigla incrustada en las losetas del descanso.
    const trazo=(i,j,a,b)=>box(x+i,.182,-.463+j,a,.015,b,guindo)
    for(const t of [[-1.05,0,.124,.686],[-.787,-.282,.568,.121],[-.845,0,.401,.099],[-.259,0,.116,.687],[.327,0,.116,.687],[.921,0,.116,.687]])trazo(...t)
    for(let k=0;k<8;k++)trazo(-.232+.077*k,-.263+.075*k,.146,.146)
  }
  for(const t of alas){
    if(!detalle){
      t.panel(t.W/2,2.738,0,t.W,5.476,crema,'cemento')
      for(const a of [.205,t.W-.205])pilastra(t,a)
    }
    baseFni(t,detalle)
    arcoFni(t,detalle,t.W/2,false,1.821)
  }
  const {panel,arch,label,ring,line}=centro
  if(!detalle){
    for(const a of [.265,2*r-.265])pilastra(centro,a,H-.112)
    centro.band(H-.179,.302,.333,guindo)
    centro.band(H-.463,.12,.192,oscuro)
    centro.band(5.343,.125,.24,guindo)
    arch(r,3.877,.245,1.291,1.094,.217,guindo,0x3a312c,18,.161)
    panel(r,2.373,.073,2.597,3.048,0x312825)
    for(const s of lados){
      centro.box(r+s*1.416,2.39,.106,.232,3.086,.278,guindo)
      panel(r+s*1.083,2.396,.113,.432,2.918,0xab8361,'madera')
      for(let k=0;k<3;k++)panel(r+s*1.943,2.271+.557*k,.063,.67,.391,tinta)
    }
    ring(r,6.318,.075,.001,.001,.668,tinta,16)
    return
  }
  for(let i=1;i<9;i++)line(r,3.877,r+Math.cos(Math.PI*i/9)*1.291,3.877+Math.sin(Math.PI*i/9)*1.094,.137,.055,nogal)
  for(const s of lados){
    line(r+s*.284,6.307,r-s*.267,6.729,.111,.052,oro)
    line(r+s*.397,6.641,r+s*.174,6.814,.116,.101,oro)
    for(let k=0;k<3;k++)for(let i=-1;i<=1;i++)panel(r+s*1.943,2.27+.557*k+.077*i,.073,.439-.086*Math.abs(i),.025,cal)
  }
  ring(r,6.318,.099,.569,.569,.049,oro,18)
  label('FNI',r,6.113,.136,.799,.286,cal)
  label('UNIVERSIDAD TÉCNICA DE ORURO',r,5.554,.104,3.943,.156,guindo)
}

export const edificiosFni={casonaBallivian,fniBallivian,portadaFni}
