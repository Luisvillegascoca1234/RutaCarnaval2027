import { cal, lados, vano, garabato, nogal } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const vino=0x78352d, cacao=0x654f32,verde=0x3d603e,oro=0xdbb455,ocre=0x9b8542
function meson(g,detalle,x,b) {
  const {box,panel}=g
  const z=1.988
  if(!detalle){
    panel(x,z,.057,b,1.572,0x3c2523)
    panel(x,z-.143,.081,b-.257,1.133,0xb4adae,'oficina')
    box(x,z-.838,.208,b+.059,.125,.491,vino)
    box(x,z+.401,.12,b,.582,.174,0x71332d)
    for(const k of lados)box(x+k*(b-.088)/2,z,.067,.172,1.596,.121,vino)
    return
  }
  for(let i=0;i<5;i++)box(x+(b-.391)*(i/4-.5),z-.192,.161,.072,1.029,.052,cal)
  for(let i=0;i<5;i++)box(x,z+.641-i*.095,.216,b-.132,.026,.027,0x9c6358)
  for(const k of lados)box(x+k*(b/4-.067),z-.623,.166,b*.391,.108,.074,0xe0d7c4)
}

// Pinturas planas sobre la cal. La puerta asimétrica y las dos
// ventanillas quedan entre los anuncios de las variedades de la fábrica.
function harasic(g,detalle) {
  const {W,H,box,panel,band,ring,label,quad,line}=g
  const x=W*.495
  if(!detalle){
    band(.598,1.004,.044,vino)
    band(H-.049,.106,.173,0x99866f)
    box(x,1.436,.036,1.736,2.828,.159,cacao)
    for(const k of lados)box(x+k*.631,1.317,.067,.238,2.355,.148,0x5e352c)
  }
  vano(g,detalle,x,1.371,2.519,0x754b34,'madera',0xd7ab83,.141)
  for(const f of [.652,.865])meson(g,detalle,W*f,W*.101)
  const a=W*.21,b=W*.373,c=W*.719
  if(!detalle){
    panel(a,3.141,.054,b+.222,3.955,cal)
    panel(a,3.141,.073,b+.133,3.848,cacao)
    panel(a,4.456,.077,b,1.115,0xc86538)
    panel(a,3.192,.078,b,1.409,0x463e29)
    panel(a,1.868,.079,b,1.263,verde)
    panel(c,4.059,.042,W*.204,2.359,0x8d702e)
    panel(c,4.059,.059,W*.196,2.271,0x458c91)
    panel(c+.608,4.059,.069,W*.138,2.271,0xc09d54)
    quad([W*.842,4.349,.058],[W*.932,3.241,.058],[W*.961,4.357,.058],[W*.868,5.421,.058],cacao)
    return
  }
  const texto=(s,f,y,b,h,col=cal,d=.113)=>label(s,W*f,y,d,b*W,h,col)
  for(const k of lados)box(a+k*b*.51,3.146,.112,.073,3.858,.045,0xf4e0c9)
  texto('CHOCOLATE',.235,4.663,.242,.557)
  texto('DE LA FÁBRICA SUCESORES',.234,4.146,.264,.23)
  texto('HARASIC LTDA.',.236,3.499,.264,.674)
  texto('ORURO',.241,2.829,.146,.437)
  texto('TRADICIONAL',.229,2.149,.243,.538)
  texto('100 AÑOS AL SERVICIO DEL PAÍS',.232,1.61,.258,.216)
  for(const [h,t] of [[1.053,oro],[.965,0x4882a2]]){
    const x=W*.075
    quad([x-h*.734,3.94,.131],[x+h*.734,3.94,.131],[x+h*.588,3.071-h*.292,.131],[x,2.115+.33*(1-h),.131],t)
    quad([x-h*.734,3.94,.133],[x,3.122,.133],[x,2.115+.33*(1-h),.133],[x-h*.667,2.845,.133],t)
  }
  const escudo=W*.075
  for(const k of lados){
    line(escudo+.899*k,3.608,escudo+.833*k,2.459,.16,.107,oro)
    line(escudo+.833*k,2.457,escudo,2.007,.163,.098,oro)
    line(escudo,3.495,escudo+.584*k,3.016,.164,.148,cal)
  }
  ring(escudo,3.691,.166,0,0,.146,oro)
  for(const [f,y] of [[.073,4.412],[.906,4.441]]){
    const t=f>.5?-1:1
    line(f*W-.979,y-.481*t,f*W+.979,y+.481*t,.178,.688,cacao)
    for(let j=-2;j<=2;j++){
      const x=W*f+j*.376
      line(x-.119*t,y+j*.181+.268,x+.119*t,y+j*.181-.268,.193,.043,0x96744f)
    }
  }
  texto('FÁBRICA',.498,4.28,.178,1.003,cacao)
  texto('CALIDAD',.429,1.42,.052,.248,cacao)
  texto('CHOCOLATE',.749,4.951,.121,.304,cacao)
  texto('HARASIC',.749,4.462,.134,.486)
  texto('ORURO',.749,4.021,.091,.251)
  texto('EXTRA FINO',.749,3.656,.121,.295,cacao)
  texto('ESPECIAL FAMILIAR',.749,3.224,.125,.17)
  g.arch(W*.654,3.801,.126,.544,.644,.084,0x6e5d3a,oro,13,.016)
  box(W*.654,3.739,.132,1.347,.133,.079,0x755d2f)
  ring(W*.762,1.91,.107,0,0,.647,cal,22)
  ring(W*.762,1.91,.136,.569,.569,.027,0x955049,22)
  ring(W*.762,1.91,.166,0,0,.43,verde,22)
  line(W*.745,1.722,W*.78,2.119,.181,.274,0xdcaf4e)
  texto('ORURO',.762,1.928,.041,.125,cacao,.192)
  const x0=.958*W
  for(let j=0;j<20;j++){
    const v=i=>[x0+(i%2?.732:.875)*Math.cos(i*Math.PI/10),1.984+(i%2?.731:.853)*Math.sin(i*Math.PI/10),.069]
    quad([x0,1.985,.069],v(j),v(j+1),[x0,1.985,.069],ocre)
  }
  for(const [j,t] of ['100%','PURO','CACAO'].entries())texto(t,.958,2.31-j*.326,.053,.25)
  // Un vendedor con gorra saluda junto a la entrada.
  const p=.571*W
  line(p,1.183,p,2.131,.092,.667,0xf7e8c9)
  for(const k of lados){
    line(p+.315*k,2.082,p,1.483,.129,.143,0x467491)
    line(p+.201*k,2.024,p+.52*k,1.937-k*.256,.125,.154,0xce996b)
  }
  ring(p,2.541,.138,0,0,.387,0xe2b070,16)
  g.arch(p,2.721,.169,.427,.335,.05,0x61484a,0x8b6342,13,.021)
  line(p-.598,2.618,p+.429,2.818,.175,.119,0x68492e)
  for(const k of lados)ring(p+k*.115,2.524,.19,0,0,.046,0x332523)
  line(p-.107,2.366,p+.059,2.337,.196,.038,0x97604a)
}

function tapiaHarasic(g,detalle){
  const {W,H,p,band,box}=g
  if(!detalle){
    band(H-.057,.128,.183,0xa08968)
    band(.618,1.091,.045,p.oeste?0xb0a08c:vino)
    if(p.oeste)box(W-.457,H/2,.116,.914,H,.234,0xcebdab)
    else for(const u of [.728,.983])box(W*u,H*.483,.106,.223,H*.947,.239,0xe0d6bd)
  }
  if(p.oeste){
    vano(g,detalle,W*.873,1.431,2.673,0x706960,'cortinaMetal',0x907c6a)
    if(detalle){
      garabato(g,W*.163,W*.436,1.286,0x927061,.053)
      garabato(g,W*.568,W*.749,.791,0x9c5850,.059)
    }
  }else{
    vano(g,detalle,W*.859,3.392,3.452,0x603229,'metal',0x843f34,.082)
    ventana(g,detalle,W*.187,3.548,1.59,.534,0x594133,'oficina')
    if(detalle){
      rejas(g,W*.187,3.548,.132,1.648,.571,nogal)
      garabato(g,W*.166,W*.351,.758,0xe0d9c8,.07)
      g.lamp(W*.425,4.313,.11)
    }
  }
}

export const fabricaHarasic={harasic,tapiaHarasic}
