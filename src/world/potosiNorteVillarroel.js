import { rotonda } from './esquinaCircular'
import { ventana } from './carpinteria'
import { toldo } from './localesCentro'
import { cal, hierro, nogal, lados, garabato, vano, zocalo } from './potosiNorteCasas'

function vanosOblitas(g,detalle){
  const {W,H,p,box,band}=g
  if(!detalle){
    zocalo(g,.56,0xa69984)
    band(H-.084,.165,.139,cal)
  }
  const n=p.ochava?1:Math.max(2,Math.round(W/4.289))
  for(let i=0;i<n;i++){
    const x=W*(i+.487)/n,b=Math.min(1.709,W/n*.596)
    ventana(g,detalle,x,4.672,b,.878,cal,'oficina',.048,3)
    if(i===n-1){
      vano(g,detalle,x,b*.871,2.62,cal,'metal',0xedebe5)
      if(detalle)for(const s of lados)box(x+.253*s,1.412,.124,.412,.186,.044,0xa6a39a)
    }
    else{
      ventana(g,detalle,x,1.875,b,1.153,cal,'visillo',.042,3)
      if(detalle)for(let j=-3;j<=3;j++)box(x,1.913+j*.162,.161,b,.039,.056,cal)
    }
  }
}

// El remate está cubierto por una hilada de tejas. La pérdida del
// revoque descubre una fábrica irregular de ladrillo de tierra secada al sol.
function tierra(g,x1,x2,y1,y2,detalle){
  const {panel,r}=g
  if(!detalle){
    panel((x1+x2)/2,(y1+y2)/2,.018,x2-x1,y2-y1,0x76624a,'estuco')
    return
  }
  const filas=Math.round((y2-y1)/.157),alto=(y2-y1)/filas
  for(let j=0;j<filas;j++){
    let x=x1
    while(x<x2-.041){
      const b=Math.min(x2-x,x===x1&&j%2?.137:.244+r()*.205)
      panel(x+b/2,y1+(j+.5)*alto,.033,b-.023,alto*(.807+.13*r()),
        [0x977e5f,0x9c856a,0x8b7457,0x8f765f][Math.floor(4*r())])
      x+=b
    }
  }
}

function piedraOblitas(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,.873,0xa28a6d)
    for(const x of [.026,.347])for(let j=0;j<2;j++)panel(W*x,1.03+1.756*j,.022,.50,1.775,0xb39d7e,'piedra')
    band(H-.068,.159,.157,cal)
    band(3.746,.129,.164,0xe2d8bd)
    for(const [a,b,h] of [[0,.221,.596],[.221,.427,1.047],[.427,.669,1.23],[.669,.724,.881],[.932,1,.895]])panel(W*(a+b)/2,H-h/2-.099,.021,W*(b-a),h,0xd5b499,'ladrillo')
  }
  for(const [a,b] of [[.095,.691],[.187,.978],[.284,.69],[.545,1.119],[.795,1.813]]){
    ventana(g,detalle,W*a,4.607,b,1.119,nogal,'cortina',.048,b>.904?3:2)
    if(detalle)g.frame(W*a,4.607,.165,b+.127,1.231,0xf1e5c8,.054,.147)
  }
  for(const [a,b] of [[.536,1.227],[.792,1.362]])vano(g,detalle,W*a,b,2.424,nogal)
  vano(g,detalle,W*.186,W*.272,3.173,0x834337,'cochera',0x9e4843)
  if(detalle)for(const x of [.337,.748])box(W*x,5.097,.153,.052,2.635,.051,0x806145)
}

// Interpretación gráfica de la tapia en blanco y negro. Silueta original
// de un cóndor sobre una cinta de rombos en los dos laterales.
function estencilOblitas(g,detalle){
  const {W,H,quad,panel,box}=g
  const negro=0x27272d,gris=0xd1d0c8
  if(!detalle){
    zocalo(g,.829,0x9e8b72)
    panel(W/2,2.165,.016,W-.148,2.434,negro)
    panel(W/2,2.165,.023,W*.589,2.415,gris)
    box(W/2,H-.094,.048,W,.186,.29,0xb7997b)
    return
  }
  const ala=(a,b,c,d,tono)=>quad(...[a,b,c,d].map(([x,y])=>[x*W,y,.037]),tono)
  ala([.34,.983],[.426,2.497],[.72,2.027],[.786,.983],negro)
  ala([.658,2.307],[.48,2.412],[.294,2.944],[.705,3.297],negro)
  ala([.473,2.312],[.422,2.589],[.587,2.445],[.693,2.011],negro)
  ala([.385,2.912],[.248,2.698],[.219,2.357],[.416,2.535],negro)
  g.ring(.457*W,2.837,.051,.069,.051,.066,gris)
  g.line(.473*W,2.784,.576*W,2.955,.062,.052,gris)
  for(const s of lados)for(let j=0;j<4;j++){
    const x=W*(.5+s*.389),y=1.237+j*.589
    for(const t of lados){
      g.line(x+t*.236,y,x,y-.271,.052,.069,0xd9c6a5)
      g.line(x+t*.236,y,x,y+.271,.052,.069,0xd9c6a5)
    }
    g.panel(x,y,.054,.123,.132,gris)
  }
  for(let j=0;j<4;j++)g.line(W*.404+j*.267,1.232,W*.341+j*.312,1.837,.053,.084,gris)
}

function adobeVillarroel(g,detalle){
  const {W,H,p,box,panel,label}=g
  const pared=0xd3a494
  if(p.ochava){
    const {paño,pasos,losa}=rotonda(g)
    if(!detalle)losa(H-.071,.119,.184,0x88684d)
    for(let j=0;j<pasos;j++){
      const parte=paño(j),b=parte.W
      if(!detalle){
        parte.panel(b/2,H/2,.004,b,H,pared,'estuco')
        parte.panel(b/2,.549,.016,b,.906,0xb08772,'piedra')
        if(j<7)parte.panel(b/2,1.512,.019,b,.857,0xa4b29d,'afiches')
      }
      if(j>=8)tierra(parte,0,b,1.637+.073*(j%3),3.412+Math.sin(j)*.225,detalle)
    }
    return
  }
  const calle=p.calle==='POTOSÍ'
  if(!detalle){
    zocalo(g,.919,0xaf8c7d)
    for(let i=0;i<4;i++)panel((i+.5)*W/4,(H+.86)/2,.009,W/4,H-.872,pared,'estuco')
    g.band(H-.089,.151,.199,0x8e6f55)
    if(calle){
      box(.299*W,3.973,.076,.598*W,.133,.256,0xb99d83)
      box(.799*W,3.316,.076,.402*W,.133,.227,0xb99d83)
    }
  }
  if(!calle){
    if(detalle){
      garabato(g,W*.467,W-.435,1.141,0x69765f)
      for(let i=0;i<4;i++)panel((.431+.134*i)*W,1.598,.027,.684,.78,0xa9b7a6,'afiches')
    }
    return
  }
  tierra(g,0,W*.597,4.022,H+.581,detalle)
  tierra(g,W*.603,W,3.379,H-.101,detalle)
  if(!detalle)box(.299*W,H+.609,-.127,W*.598,.084,.499,0x806449)
  if(detalle)for(let x=.056;x<W*.594;x+=.157)box(x,H+.659,-.121,.113,.055,.533,0xb38e65)
  for(const [a,b,base] of [[.121,1.02,.491],[.412,1.114,.627],[.745,1.003,.611]]){
    const x=W*a,h=2.601-base
    if(!detalle){
      panel(x,base+h/2,.063,b+.127,h+.094,0x4d3933)
      panel(x,base+h/2,.074,b,h,0xfff1db,'madera')
      for(let j=0;j<3;j++)box(x,.143+(base-.143)*(j+.5)/3,.163,b+.174,(base-.143)/3,.875-j*.219,0xc4b29c)
      continue
    }
    g.frame(x,base+h/2,.176,b+.034,h+.049,0x735345,.067,.125)
    box(x,base+h/2,.086,.028,h,.046,0x543830)
    box(x+.147,1.367,.115,.097,.079,.085,0x9d8766)
  }
  if(!detalle)return
  for(const [s,nombre] of [[-1,'LIBRERÍA'],[1,'ANILLADOS']]){
    const x=.412*W+s*.768
    box(x,1.717,.063,.289,1.857,.128,cal)
    for(let j=0;j<nombre.length;j++)label(nombre[j],x,1.721+((nombre.length-1)/2-j)*1.75/nombre.length,.148,.234,.169,0x275c96)
    garabato(g,x-.883,x-.356,1.21,0x564138)
  }
  for(const x of [.238,.573,.806])panel(W*x,1.644,.026,.523,.477,0xbcc4ae,'afiches')
  garabato(g,.846*W,.96*W,1.168,hierro)
}

const dorado=0xe5aa54
const blanco=0xf4e6ca
function fronton(g,x,b,d,conVidrio,detalle){
  const {H,quad,line,box}=g
  const y=H-.137,alto=.892*b/4.472,medio=b/2
  if(!detalle){
    quad([x-medio,y,d],[x,y+alto,d],[x+medio,y,d],[x-medio,y,d],conVidrio?0x847d65:dorado)
    for(const s of lados){
      const a=x+s*medio
      quad([a,y-.018,d],[a,y+ .139,d],[x,y+alto+.139,d],[x,y+alto-.018,d],blanco)
      quad([a,y+.139,d],[a,y+.139,-3.09],[x,y+alto+.139,-3.09],[x,y+alto+.139,d],0xa9573e)
      quad([a,y,d],[a,y,-3.09],[x,y+alto,-3.09],[x,y+alto,d],blanco)
      line(x,y+alto,a,y,d+.019,.141,cal)
      line(x,y+alto+.103,a,y+.103,d+.031,.061,0x954c35)
    }
    return
  }
  if(conVidrio){
    box(x,y+.5*alto,d+.027,.061,alto,.063,0x674d38)
    box(x,y,d+.021,b,.071,.152,blanco)
  }
  for(let s=-1;s<=1;s+=2)for(let a=.07;a<medio;a+=.146){
    box(x+s*a,y+alto*(1-a/medio)+.151,d-.669,.074,.056,1.392,0xbe6a48)
  }
}

function mirador(g,x,b,detalle){
  const {box,plano}=g
  const a=x-b/2,z=x+b/2
  const puntos=[[a,0],[a+.514,.644],[z-.514,.644],[z,0]]
  if(!detalle){
    box(x,4.575,.316,b-1.021,.741,.651,dorado)
    box(x,6.893,.316,b-1.021,.817,.651,dorado)
  }
  for(let i=0;i<3;i++){
    const lienzo=plano(...puntos[i],...puntos[i+1]),w=lienzo.W
    if(!detalle){
      lienzo.panel(w/2,5.768,.012,w,3.096,dorado)
      for(const y of [4.193,4.521,4.803,6.745])lienzo.band(y,.045,.056,blanco)
      lienzo.band(7.161,.176,.088,blanco)
    }
    const n=i===1?3:1
    for(let j=0;j<n;j++)ventana(lienzo,detalle,w*(j+.5)/n,5.817,w/n-.127,1.591,0xba995a,'visillo',.073,2)
    if(detalle){
      for(let k=0;k<8;k++)lienzo.box(w/2,5.016+k*.218,.216,w,.026,.024,0x8b7654)
      for(const s of lados)lienzo.box(w*(.5+s*.454),5.779,.211,.031,1.559,.031,0x796347)
    }
  }
}

function congelador(g,x,b,aro,detalle){
  const {panel,box,ring,label}=g
  const azul=0x294b96,c=aro?0xf6ca31:azul
  if(!detalle){
    box(x,.521,.533,b,.736,.676,c)
    box(x,.901,.541,b+.044,.111,.699,0xc5d8d6)
    box(x,1.054,.253,b,.277,.106,azul)
    return
  }
  for(const s of lados){
    box(x+b*.228*s,.964,.596,b*.431,.035,.498,0x8cbac3)
    box(x+b*.419*s,.166,.759,.07,.113,.086,hierro)
    if(!aro)panel(x+b*.326*s,.596,.889,b*.223,.448,0xe6bea0,'frutas')
  }
  if(aro){
    for(const [i,t] of [azul,0x1469a0,0x399b54,0xf0a228,0xdf663c].entries())ring(x,.545,.884,.071*i,.062*i,.074,t,18)
  }else{
    ring(x,.522,.885,0,0,.254,0xf9b619)
  }
  label('HELADOS',x,.536,.9,b*.582,.133,cal)
  label('HELADOS',x,1.056,.313,b*.782,.135,cal)
}

function vidriera(g,x,b,h,detalle){
  const {box}=g
  ventana(g,detalle,x,.987+h/2,b,h,0xcfb677,'visillo',.049,4)
  if(detalle){
    for(let i=0;i<6;i++)box(x+b*(i-2.5)/6,.983+h/2,.172,.027,h,.032,hierro)
    for(let a=.232;a<h;a+=.318)box(x,.988+a,.17,b,.027,.028,0x6e624b)
  }
}

function heladeriaVillarroel(g,detalle){
  const {W,H,box,panel,label,band,p}=g
  const esquina=p.ochava,calle=p.calle==='POTOSÍ'
  if(!detalle){
    panel(W/2,.496,.013,W,.944,0x9d4335,'estuco')
    for(let y=.968;y<6.031;y+=.421)band(y,.039,.031,blanco)
    band(2.912,.144,.181,blanco)
    band(4.047,.174,.274,blanco)
    band(H-.107,.259,.652,cal)
    box(W/2,H+.033,-2.387,W,.082,6.077,0xa05036)
  }
  if(esquina){
    fronton(g,W/2,W+.939,.943,false,detalle)
    for(const f of [.151,.852]){
      vidriera(g,W*f,W*.219,2.747,detalle)
      ventana(g,detalle,W*f,5.818,W*.204,1.523,0xdab671,'visillo',.084,3)
    }
    ventana(g,detalle,W/2,5.828,W*.372,1.572,0xdab671,'visillo',.084,4)
    vano(g,detalle,W/2,W*.378,2.822,0x98683f,'abarrotes',0x9f978e)
    if(!detalle){
      toldo(g,W/2,2.984,W*.491,0xcc3a35,true,1.066)
      box(W/2,2.291,1.012,W+.167,.498,.102,0x194a91)
    }else for(let j=0;j<8;j++){
      const x=(j+.5)*W/8
      g.ring(x,2.293,1.083,.173,.158,.039,blanco)
      label('PIL',x,2.292,1.095,W/8*.77,.168,cal)
      panel(x,2.095,1.083,.35,.077,0xcf373b)
    }
    congelador(g,.165*W,W*.263,true,detalle)
    congelador(g,.832*W,W*.263,false,detalle)
    return
  }
  if(!calle){
    // En Villarroel se ven el escaparate enrejado, el zaguán y la
    // ventana angosta de la escalera justo antes del primer mural.
    const verde=0x45683e
    for(const f of [.136,.386]){
      vidriera(g,W*f,W*.206,2.628,detalle)
      if(detalle)panel(W*f,1.902,.162,W*.187,1.306,0xdddad3,'afiches')
    }
    ventana(g,detalle,W*.858,2.234,W*.139,.963,verde,'cortina',.049,2)
    ventana(g,detalle,W*.924,5.872,W*.074,2.177,verde,'oficina',.063,1)
    vano(g,detalle,W*.644,W*.248,2.941,0x514538,'metal',0x5b4638)
    if(!detalle){
      box(W*.489,5.681,.279,W*.837,2.997,.571,p.color)
      box(W*.487,7.183,.379,W*.889,.186,.923,cal)
      for(const t of [4.451,4.837])box(.49*W,t,.576,.824*W,.038,.045,blanco)
      box(.645*W,3.764,.169,.258*W,.089,.359,cal)
    }else{
      g.grille(W*.642,1.597,.222,W*.24,2.859,.292,hierro)
      g.grille(W*.862,2.238,.174,W*.146,.977,.217,hierro)
      for(const s of lados){
        box(W*.645+s*W*.049,1.729,.244,.027,2.547,.037,hierro)
        box(W*.645+s*W*.093,1.729,.244,.027,2.547,.037,hierro)
      }
      garabato(g,W*.208,W*.376,.472,0x623a36,.053)
      garabato(g,W*.789,W*.91,.539,0x47433d,.053)
      for(let i=0;i<7;i++){
        const x=.053*W+i*.438
        panel(x,2.265,.787,.44,.454,0x347859)
        label('MALTÍN',x,2.253,.806,.388,.111,0xe9cb84)
      }
      box(.053*W+.438*3,2.265,.753,3.078,.476,.052,verde)
      for(const x of [.044*W,.053*W+.438*6])box(x,2.493,.411,.027,.054,.716,verde)
    }
    for(const [f,b] of [[.169,.169],[.369,.193],[.633,.274]])
      ventana(g,detalle,W*f,5.832,W*b,1.432,verde,'visillo',.591,3)
    return
  }
  for(const f of [.306,.731]){
    mirador(g,f*W,.327*W,detalle)
    fronton(g,f*W,.388*W,.867,true,detalle)
  }
  for(const f of [.087,.515,.938])ventana(g,detalle,f*W,5.783,W*(f===.938?.113:.071),1.493,0xc7ab6d,'visillo',.075,2)
  for(const f of [.148,.365])vidriera(g,f*W,1.61,1.737,detalle)
  vidriera(g,W*.931,W*.096,2.577,detalle)
  vano(g,detalle,W*.528,W*.081,2.431,nogal)
  vano(g,detalle,W*.741,W*.123,2.597,0x81543a,'abarrotes',0x82705e)
  ventana(g,detalle,W*.741,3.256,W*.123,.824,0xaa8651,'oficina',.04,5)
  congelador(g,.643*W,W*.092,false,detalle)
  congelador(g,.837*W,W*.092,true,detalle)
  if(!detalle)return
  for(const s of lados){
    const x=W*(.738+s*.05)
    panel(x,2.845,.213,1.102,.368,s>0?0x3588c7:0x234986)
    label(s>0?'ENTEL':'tigo',x,2.848,.242,.847,.198,cal)
    panel(W*(.742+s*.08),1.775,.184,.383,.681,s>0?0xba253f:0x297bb6,'afiches')
  }
  for(const f of [.097,.476]){
    box(W*f,1.482,.194,.09,2.813,.094,0xbcb7a5)
    box(W*f+.283,5.094,.215,.104,4.231,.113,0xcac4b1)
    g.line(W*f,2.846,W*f+.283,3.105,.224,.085,0xd2c8bb)
  }
  panel(W*.929,1.544,.202,W*.084,.762,0xede2d9,'afiches')
  garabato(g,.246*W,.287*W,1.168,0x7b4130,.072)
}

export const casasVillarroel={adobeVillarroel,heladeriaVillarroel,vanosOblitas,piedraOblitas,estencilOblitas}
