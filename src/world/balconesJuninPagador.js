import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, letrasVerticales } from './potosiCasas'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'

const nogal=0x56392c, pino=0x894731
const tiza=0xebe1cb, marfil=0xe9d2a6, gris=0x978a7d, azul=0x284774, rojo=0xb33e37

// Barrotes de hierro curvados hacia la calle en el piso de la vidriería.
function balconForjado(g,x,y,b,c){
  const {box,quad,ring}=g
  for(const t of [.121,.752,.863])box(x,y+t,.344,b,.038,.034,c)
  box(x,y+.947,.347,b+.082,.044,.067,0x9d886c)
  const n=Math.round(b/.155)
  const puntos=[[0,.321],[.185,.399],[.328,.412],[.517,.348],[.641,.341],[.935,.341]]
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    for(let k=1;k<puntos.length;k++){
      const [a,d]=puntos[k-1],[v,z]=puntos[k]
      quad([u-.012,y+a,d],[u+.012,y+a,d],[u+.012,y+v,z],[u-.012,y+v,z],c)
    }
    if(i<n)ring(u+b/(2*n),y+.809,.357,b/(2*n)-.018,.052,.012,c,8)
  }
  for(const s of lados)for(const t of [.937,.107])box(x+s*b/2,y+t,.209,.041,.042,.279,c)
}

function puertaAlta(g,detalle,x,y,b,c,forja=false){
  const {panel,box,frame}=g
  const h=2.483
  if(!detalle){
    panel(x,y+h*.5,.049,b+.113,h+.122,0x514338)
    panel(x,y+h*.5,.065,b,h,c)
    panel(x,y+1.537,.089,b-.12,1.676,0xd5d7d1,'visillo')
    box(x,y-.066,.165,b+.278,.146,.375,tiza)
    return
  }
  frame(x,y+h*.5,.156,b,h,c,.056,.173)
  for(let k=-1;k<=1;k++)panel(x+k*b/4,y+1.527,.123,.041,1.723,c)
  for(const v of [1.24,1.849])panel(x,y+v,.125,b-.096,.041,c)
  if(forja)balconForjado(g,x,y,b+.026,cal)
  else{
    g.railing(x,y,.432,b+.111,.967,hierro)
    for(const s of lados)box(x+s*(b+.111)/2,y+.967,.236,.049,.066,.414,hierro)
    box(x,y+.974,.425,b+.163,.072,.071,nogal)
  }
}

function lanaJunin(g,detalle){
  const {p,W,H,box,panel,band}=g
  const pag=p.calle==='PAGADOR'
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,marfil,'estuco',4.083,2.921)
    zocalo(g,.638,0x71594b,'piedra',.025)
    band(3.911,.147,.212,tiza)
    band(H-.302,.109,.168,marfil)
    band(H-.176,.133,.286,tiza)
    band(H-.024,.159,.631,0xa7472d)
  }else for(let a=.157;a<W;a+=.573)box(a,H-.145,.313,.062,.105,.603,nogal,.165)
  if(p.ochava){
    const x=W/2
    puertaAlta(g,detalle,x,4.107,1.468,nogal)
    vano(g,detalle,x,1.811,2.612,nogal,'telas',0x867d70,.063)
    if(!detalle)return
    panel(x,2.622,.131,1.742,.317,0x894832,'cortinaMetal')
    for(const s of lados){
      box(x+s*.814,1.314,.214,.197,2.313,.124,0x693623)
      g.grille(x+s*.827,1.311,.287,.153,2.276,.079,0xbb8460)
    }
    for(let j=0;j<9;j++)for(let i=0;i<2;i++){
      const y=.231+j*.241,u=x+.291+i*.233
      const c=[0x9d2544,0xc13771,0x765781,0x3862a2,0x258586,0xd0c444,0x409757,0xeee3c4,rojo][j]
      g.round(u,y,y+.224,.144,.113,c,.113,9)
      panel(u,y+.133,.257,.216,.066,c)
    }
    return
  }
  if(pag){
    const x=W*.607
    puertaAlta(g,detalle,x,4.119,Math.min(W*.508,1.556),nogal)
    vano(g,detalle,x,W*.446,2.589,nogal,'cristal',0x6e5544,.09)
    if(!detalle)return
    g.grille(x,1.451,.247,W*.523,2.677,.277,0x7c422f)
    for(let i=-4;i<=4;i++)panel(x+i*W*.063,1.44,.238,.029,2.674,0x643524)
    garabato(g,.053*W,.278*W,.872,0x68513d,.065)
    panel(.195*W,2.489,.084,.453,.267,0x325369)
    g.label('JUNÍN',.195*W,2.489,.102,.409,.121,cal)
    return
  }
  for(const f of [.153,.478,.823])puertaAlta(g,detalle,W*f,4.117,1.489,nogal)
  vano(g,detalle,W*.138,1.728,2.565,gris,'cortinaMetal',0x968372)
  puertaVieja(g,detalle,W*.468,1.624,2.57,0x663622,.073,3)
  if(!detalle){
    box(W*.844,1.59,.049,1.512,1.384,.072,0x603a2d)
    box(W*.844,.863,.102,1.62,.137,.196,0x564236)
    return
  }
  panel(W*.844,1.589,.097,.03,1.393,0x4d2f25)
  box(W*.926,2.232,.132,.064,3.498,.072,0x6a4a39)
  for(const [a,b,c] of [[.013,.082,0x543e34],[.225,.391,rojo],[.541,.744,0x49423f],[.641,.761,rojo],[.929,.997,nogal]])
    garabato(g,W*a,W*b,c===rojo?1.232:.886,c,.046)
}

function muestraVidrio(g,x,b,y,h,d,alto){
  const {box,panel}=g
  box(x,y+h/2,d,b,h,.109,0xbfc5bc)
  panel(x,y+h/2,d+.061,b-.089,h-.127,0xbad3d5,'espejo')
  const n=alto?2:4
  for(let i=0;i<=n;i++)box(x+b*(i/n-.5),y+h/2,d+.084,.047,h,.053,0xd7d7c9)
  for(let i=0;i<=3;i++)box(x,y+h*i/3,d+.084,b,.046,.054,cal)
  for(const s of lados)box(x+b*.441*s,.237,d,.058,.309,.384,0x7a7164)
}

function vidrieriaJhoana(g,detalle){
  const {W,H,p,box,label,band,panel,r}=g
  const pag=p.calle==='PAGADOR'
  if(!detalle){
    g.mosaico(W/2,H*.5,.012,W,H,pag&&!p.ochava?0xe6e4da:0xe2dbcc,'estuco',4.898,2.736)
    zocalo(g,.917,0x999291,'piedra',.029)
    band(4.261,.139,.194,tiza)
    band(H-.881,.097,.137,0xe0d6c5)
    band(H-.041,.101,.223,cal)
  }else{
    for(let i=0;i<W*4;i++){
      const h=.042+r()**2*.963
      panel(.047+r()*(W-.094),4.178-h/2,.022,.012+.029*r(),h,i%3?0xbeafa1:0xd3c6b5)
    }
  }
  const ejes=p.ochava?[.5]:pag?[.087,.254,.411,.644,.855]:[.214,.48,.75]
  for(const f of ejes)puertaAlta(g,detalle,W*f,4.447,1.231,pag&&!p.ochava&&f<.5?cal:pino,true)
  if(p.ochava){
    const x=W/2
    vano(g,detalle,x,1.842,2.442,0xa28b77,'espejo',0x614d41,.055)
    if(!detalle)return
    for(const [j,t] of ['VIDRIERÍA','JHOANA'].entries()){
      const y=3.661-j*.613,b=j?W*.672:W*.902
      label(t,x+.036,y-.038,.057,b,.482,0xba955a)
      label(t,x,y,.085,b,.493,j?azul:rojo)
    }
    for(const s of lados){
      const u=x+s*1.288
      panel(u,2.191,.067,.551,1.53,cal)
      letrasVerticales(g,s<0?'VIDRIOS':'ALUMINIO',u,2.181,.085,1.381,.328,rojo)
      muestraVidrio(g,u,.761,.256,1.51,.382,true)
    }
    panel(x,2.675,.097,2.133,.17,0xe0dccd,'cortinaMetal')
    return
  }
  if(!pag){
    for(const f of [.16,.421,.772])vano(g,detalle,W*f,f>.6?2.12:1.521,2.612,gris,f<.4?'cortinaMetal':'madera',f<.4?0xd0cfce:0x997164)
    if(detalle){
      panel(.418*W,3.171,.046,2.613,.98,0xb3b6ab)
      label('VIDRIOS',.418*W,3.202,.055,2.393,.353,0x779198)
    }
    return
  }
  vano(g,detalle,W*.095,1.997,2.521,gris,'cristal')
  vano(g,detalle,W*.251,2.127,2.551,gris,'cortinaMetal',0xd0cdc8)
  vano(g,detalle,W*.416,1.338,2.812,cal,'madera',0xb39f84,.064)
  for(const f of [.659,.798]){
    const x=f*W
    vano(g,detalle,x,2.349,2.461,gris,f<.7?'espejo':'cortinaMetal',f<.7?0x5a6460:0xd0d1cf)
    if(f<.7){
      if(!detalle)box(x,1.946,.119,2.361,1.442,.081,0xaaa9a4)
      if(detalle)panel(x,1.946,.177,2.348,1.439,0xc3c0bb,'cortinaMetal')
    }
  }
  for(const f of [.072,.241])ventana(g,detalle,W*f,3.391,1.634,1.012,cal,'visillo',.039,4)
  if(!detalle)return
  const rotulo=.729*W
  panel(rotulo,2.969,.045,.282*W,.686,0x789192)
  panel(rotulo,2.879,.058,.28*W,.427,0xc3b594)
  label('VIDRIERÍA JERUSALÉN',rotulo,2.906,.069,W*.271,.316,0x819194)
  for(const [j,lista] of [['VIDRIOS','SIMPLES','DOBLES','TRIPLES','CORTES'],['ESPEJOS','A MEDIDA','MARCOS','COLOCADO A','DOMICILIO']].entries()){
    const x=W*(j?.924:.542)
    panel(x,1.863,.053,1.147,1.574,0x8faaa8)
    panel(x,1.863,.067,.982,1.432,0xb9b7a7)
    for(const [k,t] of lista.entries())label(t,x,2.429-k*.284,.083,.922,.178,k%2?0xb38572:0x779091)
  }
  muestraVidrio(g,W*.928,1.861,.264,.841,.31,false)
  box(W*.415,3.318,.136,1.964,.915,.211,0x2c4863)
  g.ring(W*.415,3.567,.263,0,0,.119,0xe5bc69)
  for(let i=0;i<3;i++)panel(W*.415,3.278-i*.104,.25,1.661-i*.247,.045,0xbdb189)

  panel(W*.082,2.866,.113,2.282,.683,0x7e826a)
  panel(W*.093,2.833,.124,.486,.439,cal,'afiches')
  g.ring(W*.731,3.013,.197,0,0,.194,rojo,16)
  cajaLuz(g,W*.334,1.729)
}

export const balconesJuninPagador={lanaJunin,vidrieriaJhoana}
