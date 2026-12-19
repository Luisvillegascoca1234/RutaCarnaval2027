import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'

const burdeos=0x823b33,oro=0xc5984c,gris=0xa29b8b,azul=0x2b5e8d,papel=0xe0daca

// Las hiladas se leen de lejos. La junta vertical a media traba y las
// manchas de piedra aparecen al acercarse a las casas o a la tapia.
function juntas(g,detalle,y0,h,paso,color){
  const {W,panel}=g
  const n=Math.ceil(h/paso),alto=h/n
  for(let i=0;i<n;i++){
    const y=y0+alto*i
    if(!detalle)panel(W*.5,y,.011,W,.023,color)
    else for(let x=(i%2?.613:1.202);x<W;x+=1.206)panel(x,y+alto*.5,.014,.021,alto,color)
  }
}

// Pintura de la esquina. La composición de cintas, rombos y máscara
// del carnaval es original. Respeta la división en tres paños del muro.
function muralVelasco(g,detalle){
  const {W,H,box,panel,line,ring,quad}=g
  const verde=0x488c72,celeste=0x6cc1c3,rojo=0xba4945,negro=0x343738
  if(!detalle){
    g.band(H-.239,.473,.173,oro)
    zocalo(g,.418,0x6b675e)
    panel(W/2,2.13,.029,W,3.198,0xbab09d,'estuco')
    panel(W*.61,2.146,.032,W*.27,3.127,0xc99244)
    panel(W*.872,2.146,.032,W*.256,3.127,0x6d887d)
    for(const f of [.019,.472,.744,.991])box(W*f,2.004,.053,.174,3.89,.188,gris)
    return
  }
  const cinta=(pts,t,d,c)=>{
    for(let k=1;k<pts.length;k++)line(...pts[k-1],...pts[k],d,t,c)
  }
  // Trazos anchos y filetes del paño oeste.
  for(let j=0;j<5;j++){
    const x=1.45+1.911*j,y=1.427+.106*(j%2)
    const p=[[x-.776,y-.249],[x+.914,y+1.392],[x+.316,y+.16],[x-.157,y+1.603],[x-.735,y+1.188],[x+.043,y-.436],[x+.803,y+.295]]
    for(const [i,c] of [rojo,negro,j%2?0xbac9bd:celeste].entries())cinta(p,.624-i*.15,.063+i*.004+j*.014,c)
    for(let k=0;k<3;k++)line(x+.046+k*.092,y+.229,x+.296+k*.092,y+.547,.146,.026,cal)
  }
  const x=W*.608,y=1.922
  for(const s of lados){
    const ala=[[x+s*.407,y+.558],[x+s*1.597,y+1.391],[x+s*2.171,y+1.013],[x+s*1.322,y+.484],[x+s*1.651,y-.592],[x+s*.402,y-.917]]
    for(const [j,c] of [negro,rojo,papel,verde].entries())cinta(ala,.614-j*.159,.076+j*.006,c)
    ring(x+s*.624,y+.068,.111,.001,.001,.599,negro)
    ring(x+s*.624,y+.068,.116,.149,.149,.334,papel)
    ring(x+s*.624,y+.068,.122,.001,.001,.172,rojo)
    line(x+s*.132,y+.257,x+s*1.136,y+.692,.138,.171,negro)
    line(x+s*.684,y-.668,x+s*.896,y-1.078,.145,.132,papel)
    const a=W*.87
    for(const [i,c] of [negro,0x95b365,0x43774c,oro].entries()){
      const r=2.412-i*.448
      quad([a,y-1.314,.096+i*.004],[a+s*r,y+.892,.096+i*.004],[a+s*r*.564,y+1.243,.096+i*.004],[a,y+.36,.096+i*.004],c)
    }
  }
  ring(x,y-.466,.119,.001,.001,.359,rojo)
  for(let i=-3;i<=3;i++)panel(x+.152*i,y-.926,.139,.093,.297,cal)
}

function fabricaPiedra(g,detalle){
  const {H,band}=g
  juntas(g,detalle,.15,H-.28,.414,0xd4ceba)
  if(!detalle){
    zocalo(g,.679,0x8d806e,'piedra',.021)
    g.panel(g.W/2,.871,.039,g.W,.106,0xd0c6b1)
    band(H-.144,.161,.426,0x74624e)
    band(H-.31,.164,.211,0xbaa98f)
  }else for(let x=.196;x<g.W;x+=.733)g.box(x,H-.247,.177,.112,.146,.455,0x6d5646)
}

function miradorMadera(g,detalle,x){
  const {box,panel,plano}=g
  const b=4.162,r=b/2,vuelo=1.014
  if(!detalle){
    box(x,5.811,vuelo/2,b,3.013,vuelo,0x784133)
    for(const y of [4.311,5.144,7.174,7.476])box(x,y,.553,b+.227,.104,1.156,0x593a2e)
    box(x,7.652,.565,b+.364,.115,1.235,0x82573d,-.162)
    for(const s of lados){
      box(x+s*1.628,4.078,.361,.235,.39,.687,0xb59977)
      box(x+s*1.628,4.167,.537,.295,.196,.953,0xac987f)
    }
  }
  const paño=(t,n)=>{
    for(let i=0;i<n;i++){
      const a=(i+.5)*t.W/n,paso=t.W/n
      if(!detalle){
        t.panel(a,6.158,.015,paso-.091,1.848,0xddd4c4,'visillo')
        t.panel(a,4.757,.013,paso-.135,.514,0x8b543d)
      }else{
        t.frame(a,4.757,.044,paso-.248,.394,0xbc8960,.044,.039)
        t.panel(a,6.109,.053,.036,1.826,0x704431)
        for(const y of [5.691,6.365,6.769])t.panel(a,y,.055,paso,.046,0x704431)
      }
    }
  }
  paño(plano(x-r,vuelo,x+r,vuelo),6)
  paño(plano(x-r,0,x-r,vuelo),2)
  paño(plano(x+r,vuelo,x+r,0),2)
  if(detalle)for(let j=-5;j<=5;j++)panel(x+j*.367,7.341,1.036,.109,.144,0xaf7552)
}

function miradorVelascoSur(g,detalle){
  const {W,box,panel,label}=g
  fabricaPiedra(g,detalle)
  if(!detalle){
    g.band(4.13,.197,.225,0xccbfa7)
    g.band(7.91,.112,.128,0xbdae94)
  }
  miradorMadera(g,detalle,W*.483)
  for(const f of [.059,.177,.295,.66,.786,.911]){
    const x=W*f
    ventana(g,detalle,x,6.174,1.382,2.071,burdeos,'cortina',.059)
    if(!detalle){
      g.frame(x,6.174,.137,1.533,2.282,0xccbfa8,.164,.167)
      box(x,7.481,.098,2.268,.134,.244,0xd1c2a4)
      panel(x,4.688,.047,1.699,.481,0xbeaf98)
      panel(x,4.683,.055,1.449,.336,0x978573)
    }else for(const s of lados)box(x+s*.519,7.346,.088,.125,.218,.186,0xd3c4a4)
  }
  vano(g,detalle,W*.483,3.608,3.541,hierro,'cochera',0x575651,.073)
  for(const [f,b] of [[.083,2.717],[.218,2.742],[.325,1.663],[.645,1.519]]){
    vano(g,detalle,W*f,b,3.097,burdeos,b>2?'cortinaMetal':'madera',b>2?0xaca89d:0xd08e81,.053)
  }
  for(const f of [.775,.922]){
    const x=W*f
    if(!detalle){
      panel(x,1.698,.089,3.026,3.012,0x413932)
      panel(x,2.772,.092,2.981,.948,0x92958f,'cortinaMetal')
      for(let j=0;j<5;j++){
        const c=[0xe6d3bd,0x7399a5,0xc17b7c,0xd7d2b7,0x8c909b][j]
        panel(x-.132,.45+j*.367,.093,2.127,.357,c,'baldosa')
      }
    }
  }
  if(!detalle){
    box(W*.215,3.484,.174,2.967,.52,.189,0x30769b)
    box(W*.833,3.619,.139,4.117,.529,.235,0xd5c789)
    for(const [f,c] of [[.825,0x88a4bb],[.853,0xd6a394]]){
      box(W*f,1.174,.292,.729,2.008,.394,c,.091)
      panel(W*f,1.192,.577,.622,1.721,c,'baldosa')
    }
  }else{
    banderola(g,W*.273,4.348,'INTERNET','azul',false,1.608)
    banderola(g,W*.871,4.221,'COLCHONES','rojo',false,1.488)
    label('INTERNET',W*.219,3.474,.282,2.461,.333,cal)
    label('COLCHONES',W*.833,3.606,.269,3.662,.358,burdeos)
    for(const f of [.825,.853])g.frame(W*f,1.179,.587,.655,1.833,papel,.033,.044)
  }
}

function medianeraVelasco(g,detalle){
  const {W,panel,box}=g
  fabricaPiedra(g,detalle)
  vano(g,detalle,W*.293,1.458,2.918,nogal,'madera',0xbf9a82,.067)
  ventana(g,detalle,W*.756,2.148,1.164,1.336,nogal,'cortina',.057)
  ventana(g,detalle,W*.396,4.826,1.334,1.941,burdeos,'cortina',.058)
  if(!detalle){
    box(W*.396,3.729,.113,1.846,.147,.299,0xb6a587)
    panel(W*.574,1.765,.066,.737,1.05,0xece1c4,'afiches')
  }else{
    rejas(g,W*.756,2.151,.167,1.193,1.311,hierro)
    garabato(g,W*.038,W*.182,1.22,0x735d4e,.075)
  }
}

function arcosVelascoSur(g,detalle){
  const {W,box,line,arch,panel}=g
  fabricaPiedra(g,detalle)
  if(!detalle)g.band(3.791,.175,.152,0xcfbda1)
  const n=Math.round(W/3.776)
  for(let k=0;k<n;k++){
    const x=(k+.5)*W/n,b=1.373,y=6.144
    if(!detalle){
      arch(x,y,.152,b/2,.674,.237,0xd1c3a7,0x53534b,14,.086)
      box(x,y+.789,.16,.237,.312,.107,0xb9a98f)
      for(const s of lados)box(x+s*(b+.229)/2,y-.989,.066,.225,2.007,.16,0xc8b99c)
      box(x,4.086,.081,b+.677,.159,.212,0xd4c5ab)
      panel(x,5.151,.066,b,1.943,0xe6dbc1,'cortina')
      box(x,3.254,.077,2.328,.192,.223,0xcebaa1)
    }else{
      for(let j=1;j<6;j++)line(x,y,x+.681*Math.cos(Math.PI*j/6),y+.674*Math.sin(Math.PI*j/6),.098,.047,nogal)
      panel(x,5.141,.099,.057,1.939,nogal)
      for(const h of [6.128,5.582,4.739])panel(x,h,.108,b,.064,nogal)
    }
    if(k===1||k===5){
      ventana(g,detalle,x,1.897,1.264,1.721,nogal,'visillo',.059)
      if(detalle)rejas(g,x,1.895,.158,1.252,1.735,nogal)
    }else{
      vano(g,detalle,x,k===3?2.157:1.637,2.992,nogal,k===3?'porton':'madera',0xcca286,.064)
      if(!detalle)panel(x,2.786,.115,1.524,.569,0x826852,'malla')
    }
  }
}

function ladrilloEstacion(g,detalle){
  const {W,H,p,panel,box}=g
  const n=p.bodega?3:2,b=W/n
  const base=3.512,piso=(H-base)/3
  if(!detalle){
    for(let i=0;i<n;i++){
      const x=(i+.5)*b
      for(let j=0;j<7;j++)panel(x,H*(j+.5)/7,.021,b,H/7,0xe8d2be,'ladrillo')
    }
    for(let j=0;j<4;j++)g.band(base+piso*j-.127,.253,.226,gris)
    for(let i=0;i<=n;i++)box(.137+(W-.274)*i/n,H/2,.059,.274,H,.196,gris)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(p.bodega&&i===1){
      if(!detalle){
        panel(x,1.483,.179,b-.174,2.798,cal,'abarrotes')
        toldo(g,x,3.212,b-.078,0xddd8c5,false,1.002)
      }
    }else vano(g,detalle,x,b-.717,2.992,i?hierro:nogal,i?'cortinaMetal':'porton',i?0xbac2bb:0xebbc86,.072)
    for(let j=0;j<3;j++){
      const y=base+piso*(j+.471),d=p.bodega?j===1?.184:.621:.766
      if(!detalle){
        box(x,y,d/2,b-.279,piso-.731,d,0x785444)
        box(x,y-piso*.383,d/2,b-.083,.183,d+.162,gris)
      }
      ventana(g,detalle,x,y+.093,b-.538,piso-.988,0x654236,(i+j)%3?'cristal':'cortina',d+.024,3)
    }
  }
}

function puertasAnden(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,H/2,-.226,W,H,.434,0xbeb2a3)
    g.band(H-.083,.184,.214,0x9a7961)
    zocalo(g,.542,0x9e8171)
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,1.944,.02,W/3,2.601,0xe4ded1,'estuco')
  }else garabato(g,W*.256,W*.471,1.133,0x675d59,.069)
  vano(g,detalle,W*.696,2.916,2.725,nogal,'porton',0xb78665,.042)
  vano(g,detalle,W*.169,1.416,2.581,nogal,'madera')
}

function tiendaEscolar(g,detalle){
  const {W,box,panel,label}=g
  const x=W*.177,azafran=0xf0bd4c
  if(!detalle){
    box(x,1.657,.038,4.284,3.072,.126,0xb53032)
    panel(x,1.422,.136,2.41,2.528,cal,'libros')
    panel(x,2.883,.129,3.291,.447,cal)
    for(const s of lados)panel(x+s*1.116,1.424,.166,.288,2.521,0xc1c6bd,'cortinaMetal')
    box(W*.752,1.159,.404,W*.081,2.052,.694,0x335d8a)
    box(W*.752,2.265,.413,W*.091,.159,.841,azul,.097)
    panel(W*.752,1.265,.762,W*.068,1.627,cal,'abarrotes')
  }else{
    for(const [j,c] of [...'MADISON'].entries())label(c,x-1.695,2.387-j*.302,.128,.265,.243,cal)
    label('MATERIAL ESCOLAR',x,2.881,.161,2.991,.229,burdeos)
    for(const s of lados)g.grille(x+s*1.119,1.423,.174,.272,2.503,.134,cal)
    for(let k=0;k<4;k++){
      const a=x+1.493+k*.136
      g.line(a,1.127,a+.11,2.348,.126,.121,[azul,azafran,0x7da373,papel][k])
      g.line(a+.11,2.34,a+.122,2.439,.13,.074,0xf2d593)
    }
    for(let i=-1;i<=1;i++)panel(W*.752+i*.436,1.271,.773,.033,1.858,azul)
  }
}

function tapiaFerroviaria(g,detalle){
  const {W,H,p,panel,box}=g
  if(!detalle){
    box(W/2,H/2,-.333,W,H,.653,0xc4b6a2)
    g.band(H-.097,.171,.172,0xb3957a)
    zocalo(g,.547,0xad8971,'piedra',.021)
    for(let k=0;k<8;k++)panel(W*(k+.5)/8,1.832,.006,W/8,2.371,p.segundo?0xd5c9b4:0xdcd1be,'estuco')
    for(const f of [.021,.501,.978])box(W*f,1.57,.014,.274,3.148,.143,0xb69c84)
    // Techo largo de chapa del depósito, por detrás del muro de vía.
    const y=p.tienda?4.213:p.segundo?4.794:5.081
    if(!p.retornoVias)deposito(g,y)
  }
  function deposito({W,box,p},y){
    box(W/2,y/2,-10.326,W-.04,y,8.371,0xa69681)
    box(W/2,y+.548,-8.03,W+.024,.158,4.812,p.segundo?0x89776c:0x9c8775,.232)
    box(W/2,y+.548,-12.666,W+.024,.158,4.812,0x9d9282,-.232)
  }
  juntas(g,detalle,.711,2.342,.387,0xb29f8a)
  const hojas=p.tienda?[.391,.579,.883]:p.segundo?[.114,.352,.73,.924]:[.057,.292,.627,.868]
  for(const [k,f] of hojas.entries()){
    const x=W*f,b=k===2?1.792:1.246
    vano(g,detalle,x,b,2.286,nogal,k%2?'madera':'cortinaMetal',k%2?0xb48f76:p.tienda?0x577382:0x71847d,.079)
    if(!detalle){
      box(x,2.536,.086,b+.439,.164,.279,0xe5d5be)
      box(x+b/2+.344,1.903,.067,.311,.411,.187,0x80786c)
    }else{
      panel(x+b/2+.348,1.993,.174,.193,.116,hierro)
      if(k===1||k===3)panel(x-.097,2.354,.141,.696,.141,0x433e39,'malla')
    }
  }
  if(p.tienda)tiendaEscolar(g,detalle)
  if(detalle){
    garabato(g,W*.443,W*.485,1.174,0x847862,.065)
    if(p.segundo){
      garabato(g,W*.172,W*.289,1.191,0x6f7574,.064)
      garabato(g,W*.783,W*.838,1.146,0x9a6d61,.067)
      panel(W*.604,1.744,.071,1.264,1.561,0xebddbd,'afiches')
    }
  }
}

export const fachadasVelascoEstacion={
  muralVelasco,miradorVelascoSur,medianeraVelasco,arcosVelascoSur,
  ladrilloEstacion,puertasAnden,tapiaFerroviaria,
}
