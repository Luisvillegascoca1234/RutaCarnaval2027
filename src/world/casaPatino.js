// Dos edificios contiguos de la Casa de la Cultura. El lienzo de
// Soria se divide en el cambio de revoco del levantamiento de OSM.
// Medidas de molduras y altura estimadas desde el nivel de calle.
const marfil=0xefe3ce,cal=0xfff5dd,relieve=0xd6c5aa,gris=0x95846d
const hierro=0x3e4440,bronce=0x86755c,terracota=0xc7795c
const lados=[-1,1],{sin,cos,PI}=Math

function mensula({box,ring,panel},a,y,detalle){
  if(!detalle){
    box(a,y-.126,.631,.308,.243,.744,marfil)
    box(a,y-.536,.391,.283,.754,.457,relieve)
    box(a,y-.961,.286,.199,.128,.249,marfil)
    return
  }
  for(const k of lados) {
    ring(a+.087*k,y-.311,.846,.076,.086,.038,cal)
    panel(a+.123*k,y-.591,.644,.049,.422,marfil)
  }
  ring(a,y-.714,.681,.093,.101,.023,cal,8)
  ring(a,y-.714,.689,.002,.002,.054,marfil,8)
  box(a,y-.827,.624,.111,.149,.152,cal)
}

function balaustrada(g,x,b,y,detalle){
  const {box,round}=g
  if(!detalle){
    for(const [alto,altoPieza,ancho,salida,c] of [[-.134,.227,.063,.946,relieve],[.047,.155,.117,1.059,cal],[.198,.166,.046,.979,marfil]]){
      box(x,y+alto,salida*.5,b+ancho,altoPieza,salida,c)
    }
    for(const k of lados){
      box(x+k*(b*.5-.103),y+.543,.913,.222,.587,.228,relieve)
      box(x+k*(b*.5-.098),y+.879,.61,.212,.121,.82,marfil)
    }
    box(x,y+.892,.946,b+.058,.143,.242,cal)
  }else{
    const n=Math.round((b-.303)/.192)
    for(let i=0;i<n;i++){
      const u=x+(b-.413)*((i+.5)/n-.5)
      const poste=(a,b,r,t)=>round(u,y+a,y+b,.937,r,marfil,t,6)
      poste(.25,.337,.079,.055)
      poste(.337,.536,.062,.042)
      poste(.536,.649,.042,.075)
      poste(.649,.816,.075,.047)
    }
    box(x,y+.794,.942,b,.051,.184,relieve)
  }
  for(const k of lados)mensula(g,x+k*(b/2-.189),y-.234,detalle)
}

function columna(g,x,detalle){
  const {box,round,ring,panel}=g
  const fuste=(a,b,r,t,c)=>round(x,a,b,.182,r,c,t,12)
  if(!detalle){
    box(x,1.122,.228,.717,.451,.499,marfil)
    fuste(1.321,1.529,.341,.292,relieve)
    fuste(1.516,10.99,.279,.231,marfil)
    fuste(10.888,11.247,.259,.399,relieve)
    box(x,11.319,.26,.846,.171,.646,cal)
    return
  }
  for(const y of [1.417,1.542,5.867,6.137,10.926])box(x,y,.259,.638,.071,.509,relieve)
  for(let j=-3;j<=3;j++){
    const a=.436*j
    const p=(d,r,h)=>[x+r*sin(a+d),h,.182+r*cos(a+d)]
    g.quad(p(-.044,.284,1.61),p(.044,.284,1.61),p(.044,.24,10.857),p(-.044,.24,10.857),0xccbda6)
  }
  for(const k of lados){
    ring(x+k*.298,11.165,.628,.073,.074,.037,cal)
    g.line(x,10.846,x+.21*k,11.152,.595,.091,marfil)
    g.line(x,10.96,x+.169*k,11.238,.609,.056,cal)
  }
  panel(x,11.083,.617,.081,.246,cal)
}

function forja(g,x,y,b){
  const {line,panel,ring}=g
  for(let i=-2;i<=2;i++)panel(x+b*i*.226,y,.171,.031,2.928,hierro)
  for(const k of lados)for(const s of lados){
    for(const j of [-1,0,1]){
      const a=x+k*b*.244,h=y+j*.952
      const t=a+s*.158
      ring(t,h+.209,.187,.127,.129,.024,bronce,9)
      line(a,h-.422,t+s*.137,h+.189,.185,.029,bronce)
      ring(t,h-.263,.184,.085,.083,.022,hierro,9)
    }
  }
}

function vano(g,x,b,detalle,puerta,centro,museo) {
  const {panel,frame,arch,line,box,quad,ring}=g
  const w=b*.466,h=puerta?4.012:3.139,y=4.32-h*.5
  const piedra=museo?0xb7977f:marfil
  if(!detalle){
    panel(x,y,.045,w,h,puerta?0x7b6b55:0x737969,puerta?'porton':'cristal')
    frame(x,y,.235,w,h,museo?0xe7ad7c:marfil,.213,.246)
    arch(x,4.237,.252,w/2,.264,.177,museo?0xf2ba8a:marfil,0x3c3a35,11)
    panel(x,7.82,.064,b*.401,3.07,0x877c76,'visillo')
    frame(x,7.84,.259,b*.419,3.134,piedra,.296,.264)
    box(x,9.794,.206,b*.664,.213,.412,relieve)
    if(centro)arch(x,9.824,.34,b*.285,.529,.141,cal,relieve)
    else{
      quad([x-b*.319,9.853,.263],[x+b*.319,9.853,.263],[x,10.434,.263],[x,10.434,.263],piedra)
      for(const k of lados)line(x,10.431,x+k*b*.34,9.844,.394,.143,cal)
    }
  }else{
    forja(g,x,2.736,w)
    panel(x,7.936,.109,.065,2.883,0x504641)
    for(const h of [7.698,8.269])panel(x,h,.12,b*.417,.068,0x504641)
    if(centro){
      ring(x,10.014,.401,.137,.158,.061,cal)
      for(const s of lados)g.line(x+s*.235,9.963,x+s*.491,10.09,.426,.077,cal)
    }
    if(puerta)for(const s of lados)box(x+s*.085,1.31,.222,.037,.263,.082,bronce)
  }
  balaustrada(g,x,b*.622,5.991,detalle)
}

function remate(g,detalle){
  const {W,H,box,arch,ring}=g
  const x=W/2
  if(!detalle){
    box(x,H+1.347,-.648,W,2.792,1.591,terracota)
    for(const s of lados)box(x+s*(x-.287),H+1.366,.227,.484,2.864,.354,marfil)
    box(x,H+2.791,-.47,W+.287,.171,2.016,marfil)
    arch(x,H+2.856,.392,W*.248,.874,.192,relieve,terracota,16)
    ring(x,H+1.454,.178,0,0,.583,0x4c3e34,24)
    ring(x,H+1.454,.271,.554,.554,.214,marfil,24)
  }else{
    ring(x,H+1.454,.293,.49,.49,.091,relieve,24)
    for(const s of lados){
      box(x+s*(x-.284),H+2.59,.319,.598,.123,.301,cal)
      box(x+s*(x-.289),H+.203,.321,.592,.109,.286,cal)
    }
  }
}
export function patino(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  const n=p.ejes||1,b=W/n
  if(!detalle){
    const bajo=Math.ceil(W/2.169)
    for(let i=0;i<bajo;i++)panel((i+.5)*W/bajo,.61,.036,W/bajo,1.085,gris,'piedra')
    band(1.17,.154,.368,gris)
    band(5.91,.253,.277,relieve)
    band(6.128,.112,.342,cal)
    for(const [y,h,d] of [[11.462,.183,.362],[11.781,.162,.43],[12.274,.227,.539],[12.471,.129,.685]])band(y,h,d,marfil)
    if(!p.ochava)band(H+.187,.458,.32,p.color)
  }else{
    for(let i=0;i<n*12;i++)box((i+.5)*W/(n*12),12.107,.387,.127,.184,.213,marfil)
    for(let y=1.584;y<11.49;y+=.536)panel(W/2,y,.017,W,.014,p.museo?0x9c7a66:0xa96755)
  }
  for(let i=0;i<=n;i++)columna(g,.237+(W-.474)*i/n,detalle)
  for(let i=0;i<n;i++){
    const acceso=p.ochava||p.accesos?.includes(i)
    vano(g,(i+.5)*b,b,detalle,acceso,i===Math.floor(n/2),p.museo)
  }
  if(p.ochava)remate(g,detalle)
  if(detalle&&p.museo){
    const x=b*2.871
    box(x,3.281,.154,1.041,.541,.138,0xc69e51)
    label('Casa de la',x,3.383,.246,.829,.124,hierro)
    label('Cultura',x,3.184,.246,.738,.161,hierro)
  }
}
