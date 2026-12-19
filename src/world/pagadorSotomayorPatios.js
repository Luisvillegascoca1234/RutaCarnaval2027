import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, nogal, hierro, lados, vano } from './potosiNorteCasas'
import { sillares, mata } from './aldanaPiedra'
import { faldon } from './pagadorSotomayorCubiertas'

const ocre=0xe2b672, teja=0xb7664c, hueso=0xefe5cc
const granito=[0xb9a88b,0xa19b8c,0xd6cbb9,0xcebfac,0xc4ac95]
const bandera=[0xbd282b,0xe4b622,0x228449]

// El cerramiento se apoya en la línea de parcela. La casa queda detrás
// de las plantas y de una entrada de servicio o un garaje.
function antejardin(g,detalle,a,b,x,c,h,reja,extra={}) {
  const {box,panel,line,p}=g,d=p.retiro-.122
  const l=x-.557,r=x+.557
  for(const [u,v] of [[a,l],[r,b]]){
    const w=v-u,m=(u+v)/2
    if(!detalle){
      box(m,h/2,d-.068,w,h,.264,c)
      box(m,h-.014,d-.058,w,.083,.338,extra.capa||0xccbfb0)
      box(m,.224,d-.046,w,.447,.291,extra.zocalo||0x9c826f)
      for(const t of [h+.047,h+.623])box(m,t,d,w,.033,.041,reja)
    }else{
      if(extra.piedra)sillares(g,u,v,.121,h-.173,granito,d+.067,.27)
      if(extra.azulejo){
        const n=Math.ceil(w/1.842)
        for(let i=0;i<n;i++)panel(u+w*(i+.5)/n,h/2+.061,d+.078,w/n,h-.183,c,'azulejos')
      }
      if(extra.rectangulos){
        const n=Math.ceil(w/.587)
        for(let j=0;j<n;j++){
          const z=u+(j+.5)*w/n
          g.frame(z,h+.349,d+.035,w/n-.167,.431,reja,.022,.033)
          line(z-w/n*.496,h+.063,z-w/n*.496,h+.698,d,.027,reja)
        }
      }else{
        const n=Math.ceil(w/.146)
        for(let j=1;j<n;j++){
          const t=u+j*w/n
          panel(t,h+.389,d,.034,.761,reja)
          if(extra.ornamento)g.ring(t,h+.647,d+.016,.064,.093,.018,reja,8)
        }
      }
    }
    const n=Math.max(1,Math.round(w/2.897))
    if(!detalle)for(let j=0;j<=n;j++){
      const t=u+.116+(w-.232)*j/n
      box(t,h/2+.401,d-.058,.213,h+.798,.323,extra.pilar||c)
      box(t,h+.789,d-.048,.289,.106,.393,extra.capa||0xddcdb4)
      if(extra.remate)g.round(t,h+.842,h+1.032,d-.061,.083,extra.remate,.038,7)
    }
  }
  if(!detalle){
    box(x,.193,d-.011,1.121,.196,.413,0x9c8a77)
    panel(x,.287+h*.349,d,1.039,h*.691,reja,'metal')
    for(const t of [.366,h+.374,h+.637])box(x,t,d,1.073,.039,.049,reja)
    if(extra.portada){
      for(const s of lados)box(x+s*.635,1.345,d-.048,.243,2.677,.318,c)
      box(x,2.514,d-.051,1.477,.231,.326,c)
      faldon(g,x-.834,x+.834,2.662,d+.189,.882,.253,extra.portada,true)
    }
  }else{
    for(let i=0;i<8;i++)box(x+(i-3.5)*.131,h*.418+.568,d+.023,.033,h*.839+.637,.042,reja)
    box(x+.357,1.171,d+.047,.145,.037,.074,0xd7c297)
  }
}

function ventanaBaja(g,detalle,x,b,c=nogal,d=.059) {
  ventana(g,detalle,x,1.876,b,1.314,c,'cortina',d,3)
  if(detalle)rejas(g,x,1.869,d+.125,b+.031,1.336,hierro)
}

function seto(g,detalle,x,d,h,radio){
  if(!detalle){
    g.round(x,.106,h-.173,d,.071,0x766047,.041,6)
    for(const s of [-1,0,1])g.round(x+s*radio*.556,h*.396,h-.198*Math.abs(s),d,radio*.696,s===0?0x69744f:0x78805e,.263,7)
  }else{
    mata(g,x,h*.78,d,radio,radio*1.134)
    for(let j=0;j<16;j++)g.line(x,h*.477,x+(g.r()-.5)*2.342*radio,h*(.762+g.r()*.371),d+.418,.021,0x8c7853)
  }
}

function chalet(g,detalle,blanca){
  const {W,H,p,box}=g,d=p.retiro
  const c=blanca?0xece6dc:0x8da9a3,reja=blanca?0x70433c:0xece4d2
  const x=W*(blanca?.563:.417),a=blanca?W*.359:W*.446
  if(!detalle){
    box(W/2,H/2,-3.594,W,H,7.181,c)
    box(W/2,.438,.021,W,.843,.084,blanca?0xbcab9b:0xb3b6a3)
    faldon(g,0,W,H-.109,.446,4.127,1.409,blanca?0xcabbaa:0xb2afa2,true)
    faldon(g,0,W,H-.124,-7.523,-3.843,1.422,0xa8998d,true)
    for(const t of [.016,W-.016])g.quad([t,H-.048,.022],[t,H+1.286,-3.667],[t,H-.048,-7.175],[t,H-.048,-7.175],c)
    faldon(g,a-1.176,a+1.215,H-.361,.913,1.717,.512,0xb8af9f,true)
    if(!blanca)faldon(g,W-.934-1.012,W-.076,2.438,.644,.795,.197,0x9e9a8f,true)
  }
  vano(g,detalle,a,.991,2.503,0x70442f)
  vano(g,detalle,W*.88,1.017,2.183,nogal)
  for(const f of [.149,.657])ventanaBaja(g,detalle,f*W,1.542)
  antejardin(g,detalle,0,W,x,blanca?0xf0e8dc:0xd3c9b3,blanca?1.194:1.282,reja,
    blanca?{rectangulos:true,zocalo:0x855247,capa:0xa66c5b}:{piedra:true,portada:0xd2c8b8})
  if(!blanca){
    for(const [f,alto,r] of [[.134,2.531,1.227],[.237,2.208,.859],[.688,2.463,.883]])seto(g,detalle,W*f,d-.923,alto,r)
    if(!detalle){
      // Cactus columnar junto al muro de ladrillo de la obra.
      for(let i=0;i<7;i++){
        const u=W-.253-.106*i
        g.round(u,.111,1.661+g.r()*.987,.891,.076,0x637743,.051,7)
      }
    }
  }
}

function casaGris(g,detalle){
  const {W,H,p,box}=g,d=p.retiro
  const c=0xdbddd7
  if(!detalle){
    box(W/2,H/2,-3.318,W,H,6.632,c)
    box(W*.821,H/2,d*.472,W*.358,H,d*.943,c)
    box(W/2,H*.723,d*.348,W,3.578,d*.697,c)
    box(W/2,H-.149,d*.455,W,.341,d*1.132,0xe3dfd2)
    for(const x of [W*.441,W*.481]){
      box(x,1.716,.096,.212,.307,.124,0x81786f)
      g.panel(x,1.74,.163,.169,.147,0x494540)
    }
    g.panel(.822*W,.67,d*.943+.022,W*.354,1.222,0xb35f50,'azulejos')
  }
  for(const f of [.164,.464,.806])ventana(g,detalle,W*f,5.081,1.754,1.419,0x956947,'visillo',f>.7?d*.944+.047:d*.698+.051,4)
  for(const f of [.349,.538])vano(g,detalle,W*f,.965,2.41,nogal)
  ventanaBaja(g,detalle,W*.837,1.691,0x8c6148,d*.943+.049)
  ventanaBaja(g,detalle,W*.159,1.41)
  antejardin(g,detalle,0,W*.642,W*.379,0xbe6759,1.229,0x985544,{capa:0xe3c5b5,ornamento:true,azulejo:true})
  seto(g,detalle,W*.149,d-.858,2.315,.823)
}

function casaLadrillo(g,detalle){
  const {W,H,p,box,panel}=g,d=p.retiro,x=W*.158
  if(!detalle){
    box(W/2,H/2,-3.285,W,H,6.56,0xd7a568)
    box(W/2,H*.724,.547,W,3.174,1.111,teja)
    box(W/2,H-.209,.553,W,.529,1.286,0xd5b086)
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,4.801,1.117,W/5,2.823,0xebc0ac,'ladrillo')
    for(let j=0;j<=5;j++)box(.064+(W-.128)*j/5,4.994,1.193,.164,3.014,.171,0xc17050)
    box(x,1.412,d/2,W*.309,2.833,d-.128,0xd1a671)
    faldon(g,0,W*.326,2.797,d+.16,2.211,.432,0xb26e50)
  }
  vano(g,detalle,x,2.698,2.539,0xd0c8ad,'metal',0xe9e6cc,d-.023)
  vano(g,detalle,W*.644,1.021,2.496,nogal)
  for(const f of [.445,.836])ventanaBaja(g,detalle,W*f,1.529)
  for(let i=0;i<5;i++)ventana(g,detalle,W*(i+.5)/5,5.147,W*.161,1.477,hueso,'visillo',1.149,4)
  antejardin(g,detalle,W*.317,W,W*.641,0xb87660,.827,0xeae2ce,{portada:0xb8664d,pilar:0xd1a468})
  if(detalle)for(let j=0;j<5;j++){
    const t=W*(.352+j*.121)
    g.round(t,.159,.659,.772,.162,0xb17555,.271,7)
    mata(g,t,.859,.814,.412,.343)
  }
}

function taller(g,detalle){
  const {W,H,p,box,panel}=g,d=p.retiro
  if(!detalle){
    box(W/2,H/2,-3.291,W,H,6.573,0x799988)
    faldon(g,0,W,H-.059,.524,3.997,1.096,0xa87958,true)
    box(W*.681,1.364,d-.954,W*.638,2.681,1.71,teja)
    box(W*.112,.738,d-.123,W*.224,1.418,.164,teja)
    panel(W*.115,.754,d-.031,W*.219,1.302,0xe3bca9,'ladrillo')
    for(let i=0;i<3;i++)panel(W*(.467+.21*i),1.359,d-.077,W*.211,2.694,0xe5b49d,'ladrillo')
    box(W*.672,2.729,d-.722,W*.657,.153,2.011,0xaf9d85)
    for(const t of [.029,.229,.361,.973])box(W*t,1.379,d-.079,.181,2.699,.176,0xb3a898)
    for(const s of lados)box(W*.292+s*.61,1.285,d-.035,.066,2.437,.074,0x634f40)
  }
  ventanaBaja(g,detalle,W*.148,1.663)
  vano(g,detalle,W*.303,.991,2.393,nogal)
  vano(g,detalle,W*.731,1.144,2.157,0x8f877e,'metal',0xaaa69d,d-.036)
  if(detalle){
    for(let j=0;j<9;j++)box(W*.239+.129*j,1.277,d,.028,2.354,.039,hierro)
    for(const y of [.231,2.139])box(W*.297,y,d,1.213,.053,.049,hierro)
    for(let i=0;i<6;i++)panel(W*.731,.489+.291*i,d+.018,.904,.032,0x7b746e)
  }
}

// Gabletes emparejados, molduras escalonadas sobre el mirador y
// ochavos en las hojas del portón de garaje.
function hastiales(g,detalle){
  const {W,H,p,box,panel,quad,line}=g,d=p.retiro
  const color=0xe2bd80,rojizo=0x9a5640
  if(!detalle){
    box(W/2,H/2,-3.867,W,H,7.722,color)
    box(W/2,4.809,.581,W,3.412,1.178,ocre)
    box(W/2,3.257,.554,W,.285,1.271,0xe5c587)
    for(const y of [1.429,1.693,4.315,5.991,6.274])box(W/2,y,y<3?.031:1.171,W,.084,.062,rojizo)
    box(W*.178,1.587,d/2,W*.356,3.179,d-.131,0xe2b578)
    box(W*.177,3.279,d*.552,W*.357,.193,d*1.132,0xe2cb9a)
    for(const s of lados){
      box(W*.179+s*2.917,1.514,d-.068,.304,3.02,.241,cal)
      box(W*.526+s*1.596,4.779,1.278,.385,3.454,.302,hueso)
    }
  }
  for(const f of [.173,.812]){
    const x=W*f,b=4.397
    if(!detalle){
      quad([x-b/2,H-.109,1.207],[x+b/2,H-.109,1.207],[x,H+.936,1.207],[x,H+.936,1.207],color)
      for(const s of lados){
        const t=x+s*b/2
        quad([x,H+.929,1.358],[x,H+.929,-2.567],[t,H-.063,-2.567],[t,H-.063,1.358],0xb18361)
        for(const [dy,c] of [[.01,rojizo],[-.141,cal],[-.267,0xd8996a]])line(t,H-.054+dy,x,H+.918+dy,1.388,.106,c)
      }
    }
    ventana(g,detalle,x,5.186,2.318,1.663,cal,'cortina',1.234,5)
    if(detalle)for(let j=-2;j<=2;j++)panel(x+j*.449,5.189,1.324,.067,1.697,cal)
  }
  for(const [f,b,h,y] of [[.334,1.399,1.119,5.219],[.503,2.693,1.521,5.131],[.668,1.412,.766,5.42]])
    ventana(g,detalle,W*f,y,b,h,cal,'visillo',1.211,4)
  vano(g,detalle,W*.175,5.027,2.699,0x704633,'metal',0x975f41,d-.023)
  if(detalle)for(const s of lados){
    const x=W*.175+s*1.194
    for(const k of [0,.096]){
      const anillo=Array.from({length:8},(_,i)=>{
        const ang=Math.PI*(i+.5)/4
        return [x+(1.028-k)*Math.cos(ang),1.507+(1.216-k)*Math.sin(ang)]
      })
      for(let i=0;i<8;i++)line(...anillo[i],...anillo[(i+1)%8],d+.126,.057,k?cal:0xe2a45d)
    }
  }
  for(const f of [.402,.722,.913])ventanaBaja(g,detalle,W*f,1.597,cal)
  for(const f of [.516,.808])vano(g,detalle,W*f,1.029,2.43,rojizo)
  antejardin(g,detalle,W*.356,W,W*.801,0xceab88,1.039,0x774738,{piedra:true,pilar:cal,remate:0xd1b183})
  if(!detalle){
    box(W*.812,4.332,1.391,2.376,.039,.041,0x715840)
    for(let i=0;i<3;i++)panel(W*.812,4.146-.344*i,1.391,2.203,.349,bandera[i])
    for(let j=0;j<3;j++)box(W*.521,.154+j*.152,.923-j*.241,2.172,.214,1.773-j*.475,0xbdb09a)
  }else{
    for(let i=0;i<8;i++)panel(W*.812+(i-3.5)*.257,3.82,1.432,.023,.936,0xc8b27e)
    g.ring(W*.812,3.807,1.439,.15,.143,.048,0xc58b4e)
  }
}

export function patioPagadorNorte(g,detalle){
  const {p,W,box}=g,d=p.retiro
  if(!detalle){
    box(W/2,.084,d*.5,W,.137,d,0xb59c82)
    for(const s of lados)box(W/2+s*(W/2-.066),.994,d*.491,.126,1.939,d*.98,p.color)
  }
  switch(p.tipo){
    case 'blanca':return chalet(g,detalle,true)
    case 'seto':return chalet(g,detalle,false)
    case 'gris':return casaGris(g,detalle)
    case 'ladrillo':return casaLadrillo(g,detalle)
    case 'taller':return taller(g,detalle)
    case 'hastiales':return hastiales(g,detalle)
  }
}
