import { ventana } from './carpinteria'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { cajaLuz, colgante, letrasVerticales, guarda, localHundido } from './potosiCasas'

const vino=0x713934, crema=0xe7d8ba, azul=0x28467a, mora=0x554267
const acero=0x948c86, arena=0xccac78, rojo=0xae3534, bandera=[rojo,0xe1b838,0x187255]

function rejaDeCuadros(g,x,y,b,h,c){
  const n=Math.floor(b/.126)
  for(let j=0;j<n;j++)g.box(x+b*((.5+j)/n-.5),y,.199,.021,h,.035,c)
  for(let i=0;i<4;i++)for(const s of lados)g.panel(x,y+h*(i/4-.367)+.045*s,.235,b,.029,c)
}

function cremaSalinas(g,detalle){
  const {W,H,box,panel,band,line}=g
  if(!detalle){
    zocalo(g,1.114,0x845c51)
    band(H-.99,.092,.123,0xeedfc7)
    band(H-.816,.129,.187,crema)
    band(H-.724,.078,.268,cal)
    band(H-.081,.119,.221,crema)
  }
  const x=.215*W,a=.721*W
  ventana(g,detalle,x,2.293,1.539,2.461,0x693c32,'visillo',.042,4)
  localHundido(g,detalle,a,1.671,3.298,'ropa',0x934b32)
  if(!detalle)return
  for(const u of [x,a]){
    const h=u===x?2.59:3.425
    for(const s of lados){
      box(u+s*.987,3.572-h/2,.061,.178,h,.131,0xe9dbc7)
      for(let j=1;j<7;j++)panel(u+s*.987,3.572-h*j/7,.144,.191,.013,0xbdaa92)
    }
    for(let i=-4;i<=4;i++)line(u+.206*i,3.589,u+.266*i,4.386,.091,.014,0xbda383)
  }
  rejaDeCuadros(g,x,2.281,1.546,2.417,0x61342b)
  box(a,2.785,.207,1.684,.073,.117,0x633b2c)
  panel(a,3.124,.177,1.633,.617,0xa5a294,'cristal')
  for(const s of lados){
    const f=g.plano(a+s*.709,.237,a+s*.444,.582)
    f.panel(f.W/2,1.469,.071*s,f.W,2.591,0xd77c60,'madera')
    f.frame(f.W/2,1.469,.126*s,f.W-.047,2.582,0x843924,.06,.066)
    box(a+s*.28,3.113,.211,.053,.591,.062,nogal)
  }
  box(.126,H*.458,.165,.107,H*.92,.146,acero)
}

function imprentaSalinas(g,detalle){
  const {W,H,panel,band,box,label,ring}=g
  const a=.098*W,b=.269*W,c=.915*W
  if(!detalle){
    zocalo(g,.672,0x928475,'cemento')
    band(2.725,.044,.089,crema)
    band(H-.901,.133,.172,crema)
    band(H-.033,.079,.097,0xbda580)
  }
  vano(g,detalle,a,1.497,2.703,0xddd8c9,'madera',0xa17b62)
  vano(g,detalle,b,1.176,2.499,0xc7bbaa,'madera',0x8f735e)
  vano(g,detalle,c,2.487,2.513,0xebe3d0,'porton',0x886145)
  for(const i of [.456,.697]){
    const x=i*W
    ventana(g,detalle,x,1.864,1.261,1.549,0x5d3933,'cortina',.055,3)
    if(detalle)rejaDeCuadros(g,x,1.862,1.288,1.557,0x58352a)
  }
  if(!detalle)return
  rejaDeCuadros(g,b,1.496,1.106,2.186,hierro)
  ring(c,2.004,.118,0,0,.342,0xefe4c9,27)
  label('E',c,2.008,.131,.37,.461,rojo)
  g.line(c-.245,1.691,c+.237,2.336,.157,.035,hierro)
  label('GARAJE',c,2.583,.141,.886,.147,crema)
  label('PROHIBIDO',c,1.468,.155,.686,.117,crema)
  panel(a,3.311,.179,2.444,1.137,0xe4dac6,'estuco')
  label('IMPRENTA',a,3.647,.197,2.274,.292,0x265882)
  guarda(g,'SALINAS',a,3.312,.197,2.207,.284,azul,0xe9c869)
  label('OFFSET FULL COLOR    TIPOGRAFÍA',a,3.059,.204,2.268,.097,hierro)
  label('POTOSÍ   1640   ORURO',a,2.891,.219,2.076,.092,hierro)
  cajaLuz(g,a+1.365,1.231)
  box(a+1.072,H*.461,.191,.117,H*.922,.167,0x9b3030)
  colgante(g,b+.421,3.379,1.114,1.205,0xdfcfb8,(f,x,y,d)=>f.panel(x,y,d,.905,.974,0xb4a797,'estuco'))
  garabato(g,W*.526,W*.61,1.213,hierro)
  for(let i=0;i<24;i++){
    const x=W*g.r()
    desconchon(g,x,i%2?2.752:3.875,.105+g.r()*.629,.086+g.r()*.369,.036,0xaa9071)
  }
}

// Cinta vertical sobre el vidrio azul. El viento separa la tela de la
// fachada en la mitad inferior, donde se forman tres pliegues.
function enseña(g,x,a,b,d,ancho){
  const pt=(t,f)=>[x+(f-.5)*ancho+.275*Math.sin(5*t+.333*f)-.23*t,
    b+t*(a-b)+.171*Math.sin(4.5*f+1.67*t)*t,d+.14*Math.sin(8*f+4*t)+.185*Math.cos(10*t)+.16*Math.sin(23*t)]
  for(let i=0;i<21;i++)for(let j=0;j<6;j++){
    const a=i/21,b=(i+1)/21,q=j/6,r=(j+1)/6
    g.quad(pt(a,q),pt(a,r),pt(b,r),pt(b,q),bandera[Math.floor(j/2)])
  }
}

function emblema(g,x,y,d,r){
  const {ring,line}=g, color=0x58a4a7
  ring(x,y,d,r*.844,r*.943,.046,cal,23)
  ring(x,y,d+.005,r*.82,r*.913,.037,color,23)
  const espiral=(X,Y,R,c)=>{
    const p=i=>[X+R*i*Math.cos(.307*i)/18,Y+R*i*Math.sin(i*.307)/17]
    for(let j=2;j<21;j++)line(...p(j),...p(j+1),d+.019,.027*j/7,c)
  }
  espiral(x+.117*r,y-.196*r,.507*r,color)
  espiral(x-.045*r,y+.36*r,.295*r,cal)
}

function verja(g,a,b,h,d){
  const {box,ring,line}=g,n=Math.ceil((b-a)/.152),m=Math.ceil((b-a)/.693)
  for(let i=0;i<=n;i++)box(a+(b-a)*i/n,h/2+.122,d,.028,h,.039,azul)
  for(const y of [.124,.703,h-.063,h+.119])box((a+b)/2,y,d,(b-a)+.037,.043,.038,azul)
  for(let i=0;i<m;i++){
    let u=a+(b-a)*i/m,v=u+(b-a)/m
    line(u,.133,v,.703,d+.021,.019,azul)
    line(u,.703,v,.133,d+.021,.019,azul)
    ring((u+v)/2,h+.239,d,.097,.083,.022,azul)
    box(u,h/2+.149,d,.051,h+.187,.051,0x2a3f5a)
  }
}

function clinicaSocavon(g,detalle){
  const {W,H,panel,box,label}=g
  const A=.771*W,x=A/2,cristal=A-1.697
  const gris=0xb6b1a4,margen=.829
  if(!detalle){
    box(x,H*.5,-4.787,A,H,7.594,0xb4a79b)
    box(x,(H+3.376)/2,-.325,A,H-3.376,1.029,gris)
    box(x,H+.191,-2.597,A-.779,.389,5.202,0xddd9ce)
    box(A+(W-A)/2,1.482,-7.945,W-A,2.951,.241,0x938776)
    box(A+(W-A)/2,.127,-3.884,W-A,.077,7.882,0x9e968f)
    panel(A+(W-A)/2,1.48,-7.813,W-A-.171,2.691,0x708299,'metal')
    for(const s of lados){
      panel(x+s*(A-margen)/2,(H+3.377)/2,.226,margen,H-3.39,gris,'azulejos')
      box(x+s*(x-.119),1.739,-.311,.243,3.46,1.137,0x615d69)
    }
    for(let i=0;i<5;i++)panel(margen+cristal*(i+.5)/5,(H+4.421)/2,.243,cristal/5+.003,H-4.421,i===2?0x2c71bf:0x96aebe,'espejo')
    panel(x+.487,(H+4.421)/2,.254,1.751,H-4.421,0x235499)
    box(x,4.202,.362,A-.863,1.539,.687,gris)
    panel(x,4.202,.714,A-1.003,1.456,mora)
    box(x,1.752,-1.095,A-.411,3.232,.546,azul)
    panel(A*.509,1.776,-.795,1.952,3.292,0x4c4a46,'cristal')
    for(const s of lados){
      const u=x+.07+s*2.011
      panel(u,2.069,-.792,1.848,2.669,0xd3d1c7,s>0?'oficina':'visillo')
      box(u,.447,-.62,1.992,.706,.503,0x394d78)
    }
    panel(.921,1.754,-.776,1.444,3.146,0xe9dbcd,'botica')
    panel(.921,3.038,-.759,1.444,.587,0x455e7c,'cortinaMetal')
    enseña(g,x+.618,4.995,H+.358,.852,1.771)
    for(let i=0;i<3;i++)box(x,.144+i*.079,-.128-i*.234,2.112,.131,.283,0x988f85)
    return
  }
  for(let i=1;i<6;i++)panel(margen+cristal*i/6,(H+4.937)/2,.28,.027,H-4.937,0x45617a)
  for(let y=5.021;y<H;y+=.986)panel(x,y,.284,cristal,.021,0x48657c)
  for(let i=0;i<4;i++)box(x+.056+(i-1.5)*.999,1.799,-.697,.057,3.283,.112,0x43527a)
  for(let i=0;i<17;i++)panel(A*.222+i*.112,2.103,-.754,.027,2.617,0x8e8c7a)
  for(let i=0;i<29;i++)panel(A*.615+i*.09,1.891,-.728,.021,2.747,0x495c79)
  label('CLÍNICA',x-2.235,4.561,.729,3.437,.498,cal)
  label('VIRGEN DEL SOCAVÓN',x-1.301,3.941,.729,5.306,.498,cal)
  label('S.R.L.',x+2.011,3.91,.729,1.057,.358,cal)
  panel(x+.942,4.352,.739,2.807,.047,crema)
  emblema(g,x+3.354,4.17,.744,.633)
  emblema(g,A*.791,2.066,-.574,.478)
  for(const [l,r,h] of [[0,x-1.085,2.358],[x+1.225,A,2.358],[A,W,2.982]])verja(g,l,r,h,.099)
  for(const s of lados)verja(g.plano(x+s*1.139,.08,x+s*1.139,-.634),0,.707,2.364,0)
  const u=A+(W-A)*.549
  panel(u,2.062,.141,.543,.635,cal)
  label('E',u,2.062,.167,.286,.417,rojo)
  g.line(u-.236,1.81,u+.246,2.295,.177,.033,hierro)
  colgante(g,.269,5.856,.594,2.383,0xe5dfcc,(f,q,y,d)=>letrasVerticales(f,'FARMACIA',q,y,d,2.267,.441,0x1c3273),1.398)
  colgante(g,.269,4.269,1.731,.671,0xede7d9,(f,q,y,d)=>f.label('UNIÓN',q,y,d,1.512,.362,azul),.421)
}

function estampadosPotosi(g,detalle){
  const {W,H,panel,box,band,label}=g
  const amarillo=0xd2ab62,celeste=0x196b8a
  if(!detalle){
    zocalo(g,.893,0xc09662,'cemento')
    band(H-.109,.172,.237,crema)
    band(H-.712,.181,.23,crema)
    for(const i of [.038,.353,.627,.956]){
      box(i*W,H-.38,.075,.276,.66,.159,crema)
      box(i*W,H-.693,.147,.573,.143,.212,crema)
    }
  }else{
    for(let q=.087;q<W;q+=.226)panel(q,.562,.028,.112,.812,crema)
    box(.342*W,3.715,.152,.073,7.126,.125,0x4e4b44)
  }
  for(const f of [.137,.284,.501,.713,.874]){
    const x=f*W,b=f===.501?2.34:1.977
    ventana(g,detalle,x,5.592,b-.217,1.201,vino,f===.501?'cortina':'visillo',.052,4)
    if(!detalle){
      box(x,4.241,.047,b,1.282,.105,0xedd4aa)
      for(const s of lados)box(x+s*b*.504,5.143,.103,.154,3.114,.221,0xc9a067)
      box(x,6.55,.076,b,.527,.159,0xd8b278)
    }
  }
  const a=W*.137,c=W*.494,b=W*.87
  if(!detalle){
    panel(a,2.252,.063,2.273,1.819,0xad6664,'cortinaMetal')
    g.frame(a,2.252,.172,2.293,1.843,crema,.127,.187)
    box(a,1.302,.109,2.452,.162,.203,0xa77d52)
  }
  for(const f of [.283,.718]){
    const x=f*W
    vano(g,detalle,x,1.216,2.956,0xe8daba,'madera',f>.5?0x73503b:0xb3584e)
    if(!detalle)continue
    for(let i=-1;i<=1;i++)panel(x+.387*i,2.815,.093,.322,.394,0x50625c)
    for(const s of lados)for(let i=0;i<3;i++)g.frame(x+.288*s,.559+i*.776,.117,.451,.633,0x64372c,.053,.036)
  }
  vano(g,detalle,c,3.338,2.985,0x57423f,'cochera',0xb0615e)
  vano(g,detalle,b,2.118,2.967,0xd0dfcf,'cortinaMetal',0xe5e8e3)
  if(!detalle)return
  for(const s of lados)g.grille(c+s*.824,2.929,.196,1.306,.32,.279,hierro)
  panel(c-.408,2.344,.211,.597,.532,cal)
  label('E',c-.408,2.347,.228,.287,.341,hierro)
  g.line(c-.631,2.18,c-.114,2.508,.239,.021,rojo)
  label('GARAJE',c-.398,1.968,.202,.584,.097,cal)
  const u=W*.635
  panel(u,2.209,.089,.652,1.994,celeste)
  letrasVerticales(g,'ESTAMPADOS',u-.17,2.208,.111,1.721,.229,amarillo)
  letrasVerticales(g,'SUBLIMADOS',u+.121,2.441,.115,1.327,.101,amarillo)
  cajaLuz(g,u+.142,1.601,.112)
  for(const [i,t] of ['POLERAS','GORRAS','CHAMARRAS','CHOMPAS','DEPORTIVOS','OTROS'].entries())label(t,W*.768,2.885-.281*i,.143,.61,.114,i%2?rojo:0x17628b)
  box(b,3.987,.264,2.162,.942,.469,azul)
  panel(b,3.987,.514,2.162,.924,0x8eadaa,'telas')
  panel(b,4.069,.517,1.463,.772,0x236e91)
  guarda(g,'RTX',b,4.101,.528,1.376,.41,azul)
  label('ESTAMPADOS',b,3.732,.565,1.721,.096,cal)
  label('RTX',b,1.767,.177,1.772,.514,0x195d9f)
  panel(b,1.411,.178,1.829,.044,0x195d9f)
  garabato(g,.014*W,.185*W,.433,hierro,.044)
  garabato(g,.212*W,.229*W,1.911,0x31685a)
  const t=.549*W
  box(t,5.318,.317,.075,2.889,.097,nogal,.198)
  enseña(g,t-.227,4.421,6.379,.743,.518)
}

function galeriaSucre(g,detalle){
  const {W,H,box,panel,label,band}=g
  const sal=.777,bronze=0x915548,azulejo=0xcf9982
  if(!detalle){
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,1.753,.033,W/4,3.511,azulejo,'baldosa')
    zocalo(g,.929,0xb55839,'baldosa',.055)
    box(W/2,(H+3.564)*.5,sal*.5,W,H-3.564,sal,0x986959)
    band(H,.193,sal+.111,0xd9c6b3)
    band(3.361,.157,.219,crema)
    const lateral=g.plano(0,-5.823,0,0)
    lateral.panel(lateral.W*.5,7.148,.026,lateral.W,5.403,0xe0c591,'estuco')
    for(const y of [6.574,6.733,9.644])lateral.panel(lateral.W*.5,y,.043,lateral.W,.079,0x8b6250)
  }
  for(const f of [g.plano(0,sal,W,sal),g.plano(0,0,0,sal),g.plano(W,sal,W,0)]){
    const n=Math.ceil(f.W/.554),b=f.W/n
    for(const [y,h,o] of [[5.639,2.078,3.636],[8.718,1.817,6.883]]){
      if(!detalle){
        for(let i=0;i<4;i++)f.panel(f.W*(i+.5)/4,o+.452,.022,f.W/4,.88,azulejo,'baldosa')
        f.panel(f.W/2,y,.023,f.W,h,0x4b3834)
        f.band(o,.132,.052,bronze)
        f.band(o+.868,.123,.077,bronze)
        for(let i=0;i<n;i++)f.panel(b*(i+.5),y,.035,b-.041,h-.047,y>7?0xbaa18d:0xabadb0,y>7?'visillo':'espejo')
      }else{
        for(let i=0;i<=n;i++)f.box(b*i,y,.065,.038,h,.064,bronze)
        for(const t of [-.273,.142,.312])f.box(f.W/2,y+t*h,.083,f.W,.03,.059,bronze)
        for(let i=1;i<n;i+=3)f.frame(b*(i+.5),y+h*.16,.151,b-.084,h*.617,0x773e37,.029,.027)
      }
    }
  }
  for(const u of [.199,.665]){
    const x=u*W
    if(!detalle){
      panel(x,1.946,.076,1.845,2.228,0xc76238)
      g.frame(x,1.946,.202,1.852,2.228,0x624035,.061,.094)
      box(x,.843,.131,2.066,.122,.224,bronze)
    }else{
      for(let j=0;j<3;j++){
        const y=1.011+j*.508
        box(x,y,.121,1.762,.024,.129,acero)
        for(let i=0;i<5;i++){
          if(g.r()<.156)continue
          const a=x+(i-2)*.334,b=.186+g.r()*.093,h=.217+.183*g.r()
          panel(a,y+h/2,.101,b,h,g.r()<.518?0x364456:cal)
          panel(a,y+h*.629,.113,b*.782,h*.526,0xbbcccb,'celulares')
        }
      }
      panel(x,2.871,.148,1.867,.468,cal,'cortinaMetal')
    }
  }
  localHundido(g,detalle,W*.423,1.208,2.959,'cristal',0x49342e)
  vano(g,detalle,W*.895,.841,2.978,0x73483a,'madera',0x9e6959,.075)
  if(!detalle)return
  label('6186',W*.895,2.426,.121,.5,.129,crema)
  for(const s of lados)for(let j=0;j<(s>0?2:1);j++)panel(W*.423+.231*s,2.224-j*.415,.139,.35,.277,cal,'afiches')
  for(const x of [.092,.529*W,W-.086]){
    box(x,6.721,.896,.107,6.417,.114,0xabbcc1)
    box(x,3.504,.508,.105,.103,.819,0xb3c1bf)
    box(x,1.832,.147,.107,3.429,.096,0x9fadaf)
  }
  colgante(g,.355*W,4.146,1.819,.826,0x184073,(f,x,y,d)=>{
    f.label('GEELAND SRL',x,y+.161,d,1.552,.179,cal)
    f.label('ELÉCTRICA Y ELECTRÓNICA',x,y-.063,d,1.45,.081,crema)
    f.panel(x,y-.309,d,1.781,.134,0xcadddc)
    for(let i=0;i<6;i++)f.panel(x-.746+i*.284,y-.305,d+.012,.207,.063,i%3?azul:rojo)
  },.883)
}

function anuncioFermar(g,x,b){
  const {box,panel,label,ring}=g,y=3.513
  box(x,y,.439,b,.688,.328,0x888b86)
  panel(x,y,.614,b-.036,.661,0x1f6374)
  guarda(g,'Fermar',x-.041,y-.068,.658,b*.318,.309,0xb73f4b)
  label('Sport',x+.291,y+.159,.657,b*.263,.134,cal)
  for(const s of lados){
    const u=x+s*b*.347
    for(let i=-1;i<=1;i++){
      const q=u+i*b*.083
      ring(q,y+.147,.632,0,0,b*.032,i===-1?0xd37a74:0x8baab6)
      panel(q,y-.123,.641,b*.069,.152,i===1?crema:0x243345)
      g.line(q-b*.029,y-.077,q+b*.029,y-.111,.657,.022,cal)
    }
  }
}

function costadoFermar(g,detalle){
  const {W,H,panel,box,label}=g
  const u=.211*W
  for(const f of [.105,.274,.434])vano(g,detalle,f*W,1.792,2.916,0xe5e2d7,'cortinaMetal',f>.14?0xc7bfad:0x947b6c)
  vano(g,detalle,.576*W,1.146,2.433,cal,'madera',0xd7a257)
  ventana(g,detalle,.889*W,1.971,1.537,2.018,cal,'ropa',.063,1)
  if(!detalle)return
  panel(.105*W,3.413,.086,1.789,.554,cal)
  label('INSTITUTO DE DACTILOGRAFÍA',.105*W,3.564,.099,1.681,.118,0x29445c)
  label('10 DE FEBRERO',.105*W,3.408,.099,1.518,.134,0xb23e36)
  box(.274*W,3.292,.207,1.786,.918,.406,crema)
  label('Fermary',.274*W,3.314,.425,1.472,.292,0x45445b)
  cajaLuz(g,.646*W,.737)
  box(.63*W,H/2,.124,.111,H,.142,0x6b403a)
  garabato(g,u-.494,u+.338,1.553,hierro,.067)
  garabato(g,W*.816,W*.849,1.391,crema,.064)
  anuncioFermar(g,W*.804,4.985)
}

function esquinaTiendaPotosi(g,detalle){
  const {W,H,panel,box,p}=g
  const lateral=p.calle==='SUCRE'
  const x=W*(lateral?.742:.527),b=lateral?1.967:W*.596
  localHundido(g,detalle,x,b,3.202,'ropa',cal)
  if(lateral)costadoFermar(g,detalle)
  if(!detalle){
    panel(x,3.084,.281,b,.419,0xcbc0a7,'cortinaMetal')
    if(!p.ochava)box(lateral?W-.104:.104,H/2,.155,.131,H,.15,lateral?0x694734:0xa43530)
    g.band(H-.144,.109,.497,0x60442d)
    return
  }
  if(p.ochava)anuncioFermar(g,.5*W,.928*W)
  for(const y of [H+.146,H+.673])box(W/2,y,.374,W,.042,.049,hierro)
  for(let a=.098;a<W;a+=.174){
    panel(a,H+.481,.378,.027,1.219,hierro)
    g.line(a,H+.444,a+.147,H+.752,.391,.021,hierro)
  }
  desconchon(g,W-.331,.102,.571,.651,.036,0x826756,true)
  desconchon(g,.327,.102,.335,.371,.036,0x93735d)
}
export const casasClinica={cremaSalinas,imprentaSalinas,clinicaSocavon,estampadosPotosi,galeriaSucre,esquinaTiendaPotosi}
