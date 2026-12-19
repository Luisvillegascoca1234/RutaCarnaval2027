import { ventana } from './carpinteria'
import { cal, hierro, nogal, lados, cipres, garabato, vano, zocalo } from './potosiNorteCasas'

const ocre=0xe4a175, crema=0xe1d1b7, vidrio=0x214842

// Geometría de las rejas de los tres garajes. Las hojas se encuentran
// en una cruceta horizontal con un entramado inclinado a ambos lados.
function rejaTorre(g,detalle,x,b,d=.092){
  const {box,line,panel}=g
  const h=2.842
  if(!detalle){
    panel(x,1.612,d,b+.103,3.073,0x543733)
    panel(x,1.857,d+.019,b,h-.524,0x98c49c,'verde')
    panel(x,.505,d+.023,b,.714,0x5a4038,'metal')
    return
  }
  const tono=0xc17645
  g.frame(x,1.817,d+.103,b,2.274,tono,.076,.123)
  const n=Math.floor(b/.213)
  for(let k=0;k<=n;k++){
    const a=x+b*(k/n-.5)
    const dy=.536*(1-Math.abs(2*k/n-1))
    for(const s of lados)box(a,1.793+s*(.938-dy*.513),d+.091,.054,.455+dy,.032,tono)
  }
  box(x,1.821,d+.073,.087,2.247,.063,tono)
  for(const y of [1.703,1.858])box(x,y,d+.119,b,.091,.061,tono)
  for(const j of lados)for(const s of lados){
    line(x,1.834,x+b*.389*j,1.834+.993*s,d+.138,.088,tono)
    line(x+b*.327*j,1.838,x+b*.471*j,1.838+.568*s,d+.144,.076,tono)
  }
}

function cristalTorre(g,detalle,a,b,y,h,d,n){
  const {box,panel}=g
  const w=b-a
  if(!detalle){
    panel((a+b)/2,y,d,w+.077,h+.098,0x4a3231)
    panel((a+b)/2,y,d+.021,w,h,0xf4fffe,'verde')
    return
  }
  for(let k=1;k<n;k++)box(a+w*k/n,y,d+.054,.044,h,.048,0x3b3631)
  box((a+b)/2,y-h/2,d+.063,w+.069,.088,.086,0x724338)
}

function esquinaEspejo(g,detalle,a,b,d){
  const {H,box,panel}=g
  const w=b-a,x=(a+b)/2
  const n=9,base=3.528,paso=(H-.579-base)/n
  if(!detalle){
    box(x,(base+H-.507)/2,d/2,w,H-base-.46,d,vidrio)
    for(let j=0;j<n;j++)panel(x,base+(j+.5)*paso,d+.013,w,paso,j%2?0xb4d7ea:0xc1ddec,'verde')
    box(x,H-.325,d/2,w,.679,d+.064,crema)
    for(let i=0;i<=n;i++)box(x,base+paso*i,d+.048,w,.073,.073,0x1f3d42)
    return
  }
  const hojas=Math.ceil(w/1.03)
  for(let i=0;i<=hojas;i++)box(a+w*i/hojas,(H+base)/2-.26,d+.061,.054,H-base-.517,.059,0x23424a)
  for(let i=0;i<n;i++)for(const t of [.342,.69])panel(x,base+paso*(i+t),d+.084,w,.043,0x224344)
}

// El muro lateral blanco que asoma por encima del chalet es más profundo
// que los predios bajos. Las dos ranuras verticales ordenan sus ventanas.
function norteTorre(g,detalle){
  const {H,p}=g
  const fondo=p.fondo-.077,paño=g.plano(-.028,-fondo,-.028,0)
  if(!detalle){
    paño.box(fondo*.5,H*.5,-.145,fondo,H,.353,0xf2eee5)
    paño.box(fondo*.516,H-.801,-.026,fondo*.394,1.596,.177,0xe3e0d6)
  }
  for(let j=0;j<9;j++){
    const y=5.338+2.967*j
    for(const [a,b] of [[.224,.575],[.756,.833]]){
      if(!detalle){
        paño.panel(fondo*(a+b)*.5,y,.077,fondo*(b-a),2.676,0xcda97c)
        paño.box(fondo*(a+b)*.5,y-1.259,.133,fondo*(b-a)+.144,.24,.249,cal)
      }
      cristalTorre(paño,detalle,fondo*a+.099,fondo*b-.117,y+.076,1.321,.114,b-a>.175?4:2)
    }
  }
}

function torreAromaPotosi(g,detalle){
  const {W,H,box,panel,p,band}=g
  const potosi=p.calle==='POTOSÍ',esquina=p.ochava
  const cota=3.558
  if(!detalle){
    panel(W/2,.407,.014,W,.711,0x724635,'cemento')
    for(const y of [.815,1.729,2.637])panel(W/2,y,.025,W,.034,0x9d633f)
    band(3.268,.491,.754,crema)
    band(H-.117,.249,.526,0xb77761)
    if(!esquina){
      // La azotea se corta al sesgo en cada extremo de la ochava.
      const d=p.fondo||14,recorte=Math.min(5.413,d*.44)
      g.quad([0,H,.059],[W,H,.059],[potosi?W-recorte:W,H,-d],[potosi?0:recorte,H,-d],0xb9b3a6)
    }
  }
  if(esquina){
    esquinaEspejo(g,detalle,-.315,W+.317,.706)
    rejaTorre(g,detalle,W*.5,W*.597)
    if(!detalle)box(W/2,H-.119,-.389,W+.445,.221,2.523,0xe0cbaa)
    return
  }
  if(potosi){
    norteTorre(g,detalle)
    for(let j=0;j<3;j++)rejaTorre(g,detalle,W*(.145+j*.277),W*.236)
    if(detalle)garabato(g,.856*W,.939*W,1.529,0x774636)
  }else{
    // La medianera que se distingue al subir desde Pagador es encalada
    // y sólo se abre en la caja vertical de la escalera, hacia el fondo.
    if(!detalle){
      const ancho=p.fondo
      const m=g.plano(W,0,W,-ancho)
      m.box(ancho/2,H/2,.013,ancho,H,.066,0xe5e2d7)
      m.box(ancho*.517,H+.354,-.06,ancho*.781,.878,.143,0xdfdbce)
      for(let i=0;i<8;i++)m.panel(ancho*.821,5.282+i*2.985,.061,.493,1.55,0x51656b)
    }
    rejaTorre(g,detalle,W*.256,W*.237)
    rejaTorre(g,detalle,W*.844,W*.243)
    vano(g,detalle,W*.481,1.423,2.624,0x9c552e,'malla',0x9f866b)
    cristalTorre(g,detalle,W*.547,W*.675,1.954,2.03,.052,4)
    if(detalle){
      panel(W*.608,2.142,.143,.461,.32,cal)
      g.label('AVISO',W*.608,2.201,.153,.347,.102,hierro)
    }
  }
  esquinaEspejo(g,detalle,potosi?W-.786:0,potosi?W:.794,.432)
  const columnas=potosi?
    [[0,.067,.411,crema],[.067,.289,.41,ocre],[.289,.374,.772,crema],[.374,.727,.377,ocre],[.727,.816,.771,crema],[.816,1-.786/W,.412,ocre]]:
    [[.794/W,.139,.427,ocre],[.139,.259,.765,crema],[.259,.449,.33,ocre],[.449,.681,.689,ocre],[.681,1,.539,crema]]
  const a=potosi?.334:.209
  if(!detalle)for(const [l,r,s,c] of columnas){
    box((l+r)*W*.5,(H+cota)/2-.089,s/2,(r-l)*W,H-cota-.177,s,c)
  }
  const h=(H-.538-cota)/9
  for(let i=0;i<9;i++){
    const y=cota+(i+.514)*h
    if(potosi){
      cristalTorre(g,detalle,W*.077,W*.228,y+.037,1.471,.435,3)
      cristalTorre(g,detalle,W*.384,W*.541,y,1.477,.408,3)
      cristalTorre(g,detalle,W*.555,W*.714,y,1.477,.408,3)
      cristalTorre(g,detalle,W*.73,W*.808,y+.09,.702,.825,2)
    }else{
      for(const [l,r,d] of [[.26,.447,.371],[.457,.657,.724],[.729,.952,.575]]){
        cristalTorre(g,detalle,W*l,W*r,y,1.477,d,3)
      }
    }
    cristalTorre(g,detalle,W*(a-.036),W*(a+.036),y+.082,.726,.823,2)
    if(!detalle){
      for(const [l,r,s] of columnas)panel(W*(l+r)/2,cota+i*h,s+.017,(r-l)*W,.036,0xb27559)
      const tramos=potosi?[[.374,.727,.412]]:[[.26,.447,.368],[.446,.66,.719],[.728,.953,.572]]
      for(const [l,r,d] of tramos){
        panel(W*(l+r)/2,y-1.029,d,W*(r-l),.352,crema)
        panel(W*(l+r)/2,y-1.069,d+.012,W*(r-l),.089,0x975c53)
      }
    }
  }
  if(detalle&&potosi){
    g.ring(W*.163,8.496,.769,.021,.111,.399,0xb7bcb9,16)
    g.line(W*.145,7.917,W*.167,8.472,.852,.048,0x626265)
    g.label('tigo',W*.163,8.596,.814,.521,.146,0x183162)
  }
  if(!potosi)for(const x of [W*.254,W*.678])box(x,H*.5,.844,.071,H-.156,.081,0xb6b3ad)
}

// En Champagne la piedra del zócalo está colocada a la vista con juntas
// oscuras y la de los antepechos forma escalones de varios colores.
function laja(g,detalle,a,b,base,h,d,escalones=false){
  const {panel,r}=g
  if(!detalle){
    panel((a+b)/2,base+h/2,d,b-a,h,0x685651,'piedra')
    return
  }
  const colores=[0x9e7963,0xbd9678,0xaa9780,0x875f4c,0x8e8e7d,0x6a6c66,0xc9ad81,0x9b6959]
  const filas=Math.ceil(h/.322),alto=h/filas
  for(let j=0;j<filas;j++){
    let x=a
    while(x<b-.038){
      const w=Math.min(b-x,escalones?.182:.256+r()*.295),y=base+j*alto
      const c=colores[Math.floor(r()*colores.length)]
      if(escalones){
        const p=(j+Math.round((x-a)/.182))%5
        panel(x+w/2,y+alto/2,d+.014,w-.008,alto-.005,colores[p])
      }else{
        const paso=r()*.095
        g.quad([x+.011,y+.012,d+.013],[x+w-.011,y+.009,d+.013],
          [x+w-.014-paso,y+alto-.017,d+.013],[x+.009,y+alto-.01,d+.013],c)
      }
      x+=w
    }
  }
}

function ventanaChampagne(g,detalle,x,y,b,h,barrotes,d=.074){
  ventana(g,detalle,x,y,b,h,cal,'cortina',d,Math.round(b/.484))
  if(detalle&&barrotes){
    g.grille(x,y,d+.142,b,h,.474,cal)
    g.frame(x,y,d+.121,b,h,cal,.049,.091)
  }
}

function champagnePotosi(g,detalle){
  const {W,H,p,panel,box,band,label}=g
  if(!detalle){
    for(const y of [1.652,3.862,6.511,8.123,H-.146])band(y,.103,y<3?.036:.077,0xeaddc0)
    band(H-.012,.149,.399,cal)
  }
  laja(g,detalle,0,W,.086,1.506,.018)
  if(p.ochava){
    laja(g,detalle,0,W,1.586,1.303,.021)
    vano(g,detalle,W/2,1.36,2.694,nogal,'porton')
    ventanaChampagne(g,detalle,W/2,5.271,1.517,.966,false)
    ventanaChampagne(g,detalle,W/2,8.469,W*.756,.631,false)
    for(const s of lados){
      const x=W/2+s*.888
      g.line(x,2.891,W/2,3.761,.165,.173,cal)
      if(!detalle)g.quad([x,2.919,.217],[W/2,3.831,.217],[W/2,3.831,-.223],[x,2.919,-.223],0x9d5e42)
    }
    return
  }
  if(p.calle!=='POTOSÍ'){
    for(const f of [.169,.423,.812])ventanaChampagne(g,detalle,W*f,5.219,2.058,1.075,false)
    ventanaChampagne(g,detalle,W*.166,2.654,1.927,1.226,true)
    ventanaChampagne(g,detalle,W*.448,2.877,1.867,.507,false)
    ventanaChampagne(g,detalle,W*.617,4.098,.787,4.39,true)
    ventanaChampagne(g,detalle,W*.376,8.384,1.3,.49,false)
    vano(g,detalle,W*.928,W*.116,2.751,0x904d40,'cortinaMetal',0xb8715b)
    if(detalle){
      garabato(g,W*.333,W*.579,1.951,0x553332,.052)
      g.arch(W*.617,6.342,.167,.646,.421,.126,cal)
      for(const f of [.083,.552])box(W*f,4.639,.167,.075,8.845,.087,cal)
    }
    return
  }
  for(const f of [.094,.316,.834])ventanaChampagne(g,detalle,W*f,2.689,f>.6?2.387:1.893,1.222,true)
  for(const f of [.137,.813])ventanaChampagne(g,detalle,W*f,5.085,1.035,.956,false)
  ventanaChampagne(g,detalle,W*.799,8.135,.95,1.123,false)
  const x=W*.541
  if(!detalle){
    for(const s of lados)panel(x+1.363*s,2.461,.029,.444,1.497,0x9d7c62,'piedra')
    box(x-.874,4.984,.429,W*.387,2.291,.857,0xcf9a55)
    box(x-.874,6.189,.438,W*.394,.129,1.077,cal)
    box(x,3.574,.424,2.89,.587,.82,cal)
  }else{
    label('Champagne',x,3.584,.853,2.742,.347,0x25614b)
    for(const s of lados){
      box(x+1.461*s,3.574,.424,.034,.581,.777,0xbb302b)
      label('Coca-Cola',x+s*1.488,3.571,.424,.758,.141,cal,s*Math.PI/2)
    }
    for(const f of [.379,.672])box(W*f,7.631,.193,.07,2.807,.088,cal)
  }
  laja(g,detalle,x-.874-W*.193,x-.874+W*.193,3.91,.838,.871,true)
  ventanaChampagne(g,detalle,x+.386,5.297,1.663,.995,false,.884)
  ventanaChampagne(g,detalle,x-1.845,5.073,1.193,1.367,false,.884)
  vano(g,detalle,x,2.489,2.976,0x51392d,'porton',0xd19d66)
}

function verdeAromaPotosi(g,detalle){
  const {W,H,p,box,panel}=g
  const chaflan=p.ochava,calle=p.calle==='POTOSÍ'
  const n=chaflan?1:calle?3:6
  if(!detalle){
    zocalo(g,1.216,0x8b756c)
    g.band(H-.076,.146,.211,0xc67d5f)
    g.band(3.872,.08,.151,0xc0d5a1)
    for(const y of calle?[5.984]:[3.595,5.625]){
      const b=W*(calle?.66:.879)
      panel(W/2,y,.023,b,.373,0x845540)
      box(W/2,y+.21,.083,b,.076,.187,0xb4ca92)
    }
  }
  if(chaflan||calle){
    const x=chaflan?W/2:W*.238
    vano(g,detalle,x,chaflan?1.964:1.329,2.957,nogal,'madera')
    if(!detalle)for(let j=0;j<3;j++)box(x,.191+j*.171,.365-j*.141,chaflan?2.098:1.537,.175,.743-j*.211,0x9a9991)
    if(detalle&&!chaflan){
      panel(W*.394,2.891,.123,.503,.348,0x484034)
      g.label('ORURO',W*.394,2.911,.129,.426,.087,cal)
    }
  }
  for(let i=0;i<n;i++){
    const x=W*(.139+.722*i/Math.max(n-1,1))
    const a=chaflan?W/2:calle?W*(.232+i*.269):x
    ventana(g,detalle,a,4.943,chaflan?1.821:Math.min(1.318,W/n*.563),calle?1.361:.921,nogal,'visillo',.065,2)
    if(!chaflan&&(!calle||i)){
      const b=calle?1.371:1.083
      ventana(g,detalle,a,2.493,b,1.011,nogal,'cortina',.065,2)
      if(detalle)for(let j=-2;j<=2;j++)box(a,2.486+.207*j,.211,b,.049,.053,nogal)
    }
  }
}

function celosiaAroma(g,detalle){
  const {W,H,box,panel,quad,p}=g
  const calle=p.calle==='POTOSÍ'
  const n=calle?5:7
  if(!detalle){
    zocalo(g,.962,0x98877b)
    g.band(2.899,.118,.178,cal)
    for(let j=0;j<=n;j++)box(W*j/n,1.882,.071,.192,2.024,.145,0xdccfbb)
  }
  for(let j=0;j<n;j++){
    const b=W/n,x=(j+.5)*b
    if(!calle&&j===0){
      const h=t=>2.992+.368*(1-Math.sin(2*Math.PI*t)**2)
      if(!detalle){
        box(x,1.509,.091,b-.139,2.82,.121,0xe5e1d9)
        for(const a of [.087,b-.087])box(a,1.701,.113,.279,3.37,.236,0xb5aa98)
        for(let i=0;i<16;i++){
          const a=b*i/16,v=b*(i+1)/16
          quad([a,2.813,.132],[v,2.813,.132],[v,h((i+1)/16),.132],[a,h(i/16),.132],0xe4dfd5)
        }
      }else{
        for(let i=0;i<=27;i++){
          const t=i/27,h1=h(t)+.199
          box(.18+t*(b-.36),h1/2,.186,.028,h1,.033,cal)
        }
        for(const a of [.25,.75])for(const s of lados){
          g.line(a*b,2.68,(a+s*.25)*b,1.644,.218,.041,cal)
          g.line(a*b,.544,(a+s*.25)*b,1.644,.218,.041,cal)
        }
      }
    }else if(!calle&&j===1){
      if(!detalle)panel(x,1.473,.041,b-.175,2.765,0xc29973,'estuco')
    }else if(calle&&j===2){
      vano(g,detalle,x,b-.212,2.856,0xbda58b,'metal',0xf9eee0)
      if(detalle)for(const s of lados)g.line(x+.391*s,1.996,x,2.339,.098,.053,cal)
    }else if(!detalle){
      panel(x,1.93,.031,b-.125,1.836,0xb36149,'cemento')
    }else{
      // Ladrillo calado de cuatro huecos alternados entre pilastras.
      const m=Math.max(6,Math.round(b/.158))
      for(let t=0;t<m;t++)for(let k=0;k<11;k++){
        const u=x-b/2+.151+(b-.293)*(t+(k%2)*.41)/m
        const y=1.103+.161*k
        const d=.047
        quad([u-.067,y,d],[u,y+.066,d],[u+.067,y,d],[u,y-.067,d],k%3?0x4d332e:0x604137)
      }
      for(let i=0;i<14;i++)box(x+b*((i+.5)/14-.5),3.075,.069,.019,.252,.028,hierro)
    }
  }
  if(!calle){
    if(!detalle){
      for(const [a,h] of [[.193,5.989],[.657,7.271],[.793,5.992]])cipres(g,W*a,-1.915,h,1.924)
      box(.376*W,H/2,-6.509,.347*W,H,4.709,0xcf7864)
      box(.375*W,H,-6.539,.389*W,.254,5.857,cal)
      box(.375*W,H+.17,-6.539,.394*W,.117,5.953,0xab6b54)
      for(let j=0;j<18;j++)panel(.376*W,.522+j*.386,-4.131,.346*W,.029,0x924f44)
      for(let j=0;j<19;j++)box(W*.212,.292+j*.382,-4.117,.554-j%2*.121,.375,.262,cal)
    }
    for(const x of [.257,.322,.452,.515])ventana(g,detalle,W*x,5.818,.846,1.711,cal,'visillo',-4.086,2)
    return
  }
  const muro=0xcf7864,d=-3.929
  if(!detalle){
    box(W*.584,H/2,d-4.844,W*.847,H,9.633,muro)
    box(W*.578,H,d-4.893,W*.939,.265,10.538,cal)
    box(W*.578,H+.165,d-4.893,W*.963,.133,10.703,0xb36348)
    box(W*.433,H+.687,d-2.737,.636,1.265,.567,cal)
    box(W*.433,H+1.297,d-2.737,.782,.095,.724,muro)
    box(W*.612,4.422,d+.546,1.507,.197,1.202,cal)
    for(let j=0;j<18;j++)panel(W*.587,.522+j*.386,d,W*.853,.026,0x924f44)
    for(let j=0;j<19;j++)box(W*.161,.292+j*.382,d,.573-j%2*.121,.375,.324,cal)
  }else{
    for(let j=0;j<8;j++)g.round(W*.612-.664+j*.189,4.469,5.241,d+1.117,.047,cal,.069,8)
    box(W*.612,5.248,d+1.128,1.579,.107,.186,cal)
    g.ring(W*.611,5.727,d+.059,0,0,.342,0x4f6869,8)
    g.ring(W*.611,5.727,d+.063,.342,.344,.068,cal,8)
  }
  for(const f of [.259,.38,.796])ventana(g,detalle,W*f,5.794,.833,1.521,cal,'visillo',d+.051,2)
  const lateral=g.plano(W*.161,d-9.561,W*.161,d)
  for(const x of [1.16,2.38,5.722,6.961])ventana(lateral,detalle,x,5.802,.958,1.519,cal,'visillo',.069,2)
}

export const casasAroma={torreAromaPotosi,champagnePotosi,verdeAromaPotosi,celosiaAroma}
