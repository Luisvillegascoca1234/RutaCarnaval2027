import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { colgante, letrasVerticales } from './potosiCasas'

const lacre=0x903929,azul=0x19487b,marfil=0xe7dbc8,sombra=0x987758,verde=0x2f6858

// Las molduras pasan por encima de cuatro vanos diferentes. El segundo
// acceso de San Bernardo es una vidriera a ras de la fachada rosada.
function sanBernardoPotosi(g,detalle){
  const {W,H,panel,band,box,label}=g
  if(!detalle){
    band(.552,.838,.039,0xafa393)
    for(let j=0;j<5;j++){
      const y=2.652+.476*j
      band(y-.015,.083,.073,sombra)
      band(y+.02,.065,.115,marfil)
    }
    band(H-.455,.363,.275,0xbb8a61)
    band(H-.178,.191,.384,0xcf976d)
    band(H-.052,.111,.469,0x977154)
  }else{
    for(let i=.257;i<W;i+=.395){
      box(i,H-.36,.311,.118,.193,.212,0xc78860)
      box(i,H-.444,.342,.116,.081,.172,0x9e724f)
    }
    for(let i=0;i<5;i++){
      const x=.131+(W-.262)*i/4
      box(x,H-.596,.202,.177,.836,.428,0xa77b53)
      box(x,H-.427,.279,.268,.132,.417,0xc79672)
    }
  }
  for(const [i,f] of [.105,.377,.669,.9].entries()){
    const x=f*W,b=i===3?1.854:1.671
    vano(g,detalle,x,b,2.883,lacre,['oficina','libros','botica','cristal'][i],0xd1c6bf,.118)
    if(!detalle){
      box(x,3.073,.095,b+.508,.235,.208,0xe2d6bd)
      if(i!==3)panel(x,3.413,.11,b+.035,.456,0x7e412f,'madera')
      box(x,i===2?3.936:3.272,.274,b+.466,i===2?.729:.517,.264,i===2?azul:cal)
    }else{
      for(const s of lados){
        const t=x+s*(b/2+.171)
        box(t,3.406,.171,.149,.664,.238,marfil)
        if(i!==3)box(t,1.574,.222,.216,2.755,.114,lacre)
      }
      if(i===0||i===1){
        label(i===0?'INTERNET':'LIBRERÍA',x,3.412,.431,b+.085,.123,i?lacre:azul)
        label('FOTOCOPIAS',x,3.212,.432,b+.181,.209,i?azul:lacre)
        panel(x-b*.65,1.586,.317,.312,2.233,i?azul:hierro)
        letrasVerticales(g,'FOTOCOPIAS',x-b*.65,1.586,.329,2.138,.267,i?cal:0xf07b2b)
      }
      if(i===2){
        label('SAN BERNARDO',x+.231,4.063,.418,1.343,.187,marfil)
        label('VETERINARIA',x+.231,3.823,.423,1.373,.164,0xedb457)
        const a=x-.691
        g.ring(a,3.919,.418,.241,.253,.023,marfil)
        g.ring(a,3.931,.423,0,0,.171,0xb78860,9)
        g.ring(a,3.839,.427,.005,0,.123,cal,9)
        for(const s of lados){
          g.ring(a+s*.154,3.978,.432,0,.034,.059,0x45342a,8)
          g.ring(a+s*.058,3.923,.43,0,0,.024,hierro,6)
        }
        g.ring(a,3.864,.441,.014,.005,.026,hierro)
      }
    }
  }
}

function copycentroMaria(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,.794,0xb3a589,'piedra',.019)
    band(H-.214,.146,.196,0xb67f6a)
    band(H-1.258,.138,.127,0xc1937c)
    panel(W*.233,2.775,.136,W*.301,.12,0x8c7162)
  }else{
    garabato(g,.519*W,.728*W,1.613,0x564136,.028)
    g.grille(W*.201,2.611,.176,W*.278,.345,.473,0xbf9b83)
    panel(W*.149,1.862,.152,.527,.421,0xe4d6d9,'afiches')
    box(.763*W,3.362,.347,.043,1.014,.728,hierro)
  }
  vano(g,detalle,W*.199,W*.297,2.612,0x624738,'porton',0x775c51,.085)
  ventana(g,detalle,W*.495,2.074,1.39,1.681,0x81513c,'oficina',.031,3)
  puertaVieja(g,detalle,W*.839,1.711,2.909,0x6d3829,.088)
  if(!detalle)return
  panel(W*.891,1.364,.201,.751,2.383,0x221f1d)
  panel(W*.789,1.613,.209,.383,.553,0xe6e5dd)
  for(const v of [g.plano(W*.762,.08,W*.819,.694),g.plano(W*.819,.694,W*.918,.089)]){
    const x=v.W/2
    v.box(x,3.544,0,v.W,.81,.053,marfil)
    v.panel(x,3.374,.037,v.W-.055,.414,verde)
    v.label('COPYCENTRO',x,3.464,.047,v.W*.907,.094,cal)
    v.label('MARÍA',x,3.271,.048,v.W*.859,.174,cal)
    for(let i=0;i<4;i++)v.line(v.W*(.094+.207*i),3.668,v.W*(.253+.207*i),3.887,.053,.091,azul)
  }
}

function casitaMaria(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.572,0xb39268)
    g.band(H-.091,.118,.276,0xb5977a)
    g.band(H-.277,.213,.169,0xecd5ae)
    box(W*.543,2.912,.021,1.822,.312,.143,0xb1aaa0)
  }else{
    garabato(g,.146*W,.387*W,1.483,0x55483d)
    garabato(g,.718*W,.934*W,1.274,hierro)
    panel(W*.545,2.464,.198,.287,.441,cal)
  }
  puertaVieja(g,detalle,W*.541,1.466,2.605,0x65483a,.078)
  for(const f of [.288,.764]){
    const a=f*W
    ventana(g,detalle,a,4.943,1.981,1.674,0xd5c1ad,'visillo',.027,3)
    if(detalle)for(const j of lados)panel(a+j*.342,4.942,.134,.049,1.674,0x6d4137)
  }
}

function colegioBolivia(g,detalle){
  const {W,H,panel,band,box,label,quad}=g
  const x=.537*W
  const fondo=0x315446
  if(!detalle){
    band(.524,.876,.058,fondo)
    band(.973,.059,.079,0x154033)
    band(4.714,.076,.148,0xcdc3af)
    band(H-.093,.142,.174,0xccbb99)
    quad([x-.323,H-.931,.027],[x+.323,H-.931,.027],[x,H-.338,.027],[x,H-.338,.027],0x5e5649)
    panel(x,1.712,.068,2.725,3.154,0x231d17)
    panel(x-.296,1.747,.082,.678,2.842,0x9c8561)
    box(x,.161,.201,2.698,.127,.347,0xb4a58c)
  }else{
    for(let k=0;k<15;k++)panel(W*(k+.5)/15,2.799,.021,.018,3.491,0xc1bcaa)
    panel(W/2,3.12,.022,W,.019,0xbbbaa8)
    box(x-.144,4.698,.39,.024,.188,.782,hierro)
    box(x-.171,5.656,.792,.034,2.214,.046,hierro)
    for(let i=0;i<8;i++)panel(x-.174,5.406+i*.151,.812,.083,.152,i%2?verde:0xd9b44a)
    label('COLEGIO BOLIVIA',x,4.033,.089,5.686,.454,0x214137)
    g.ring(x,3.597,.107,0,0,.104,0x63543e)
    for(const s of lados){
      const a=x+s*1.097
      box(a,1.721,.107,.728,3.216,.133,0x1f473b)
      for(let j=0;j<4;j++)g.frame(a,.572+j*.748,.215,.613,.59,fondo,.039,.032)
    }
    garabato(g,W*.027,W*.269,1.298,0x4a453e,.067)
    garabato(g,W*.174,W*.388,.631,0xe7d4ad,.087)
    garabato(g,W*.796,W*.848,1.492,0xb88947,.062)
  }
  for(const [f,b] of [[.099,2.312],[.306,2.21],[.476,1.375],[.595,1.392],[.752,1.989],[.917,1.904]]){
    const a=W*f
    ventana(g,detalle,a,5.976,b,1.296,fondo,'oficina',.049,b>1.541?4:2)
  }
  for(const f of [.094,.312,.738]){
    const a=W*f
    ventana(g,detalle,a,2.311,2.344,1.29,fondo,'cristal',.039,3)
    if(detalle)for(let j=0;j<6;j++)panel(a,1.731+.233*j,.18,2.268,.064,fondo)
  }
  vano(g,detalle,W*.916,1.616,2.727,fondo,'libros',0xa49d85,.089)
  if(detalle)colgante(g,W*.972,2.114,.484,1.771,azul,(v,a,y,d)=>{
    letrasVerticales(v,'FOTO',a,y,d,1.525,.338,0xeec655)
  })
}

export const copycentroPotosi={sanBernardoPotosi,copycentroMaria,casitaMaria,colegioBolivia}
