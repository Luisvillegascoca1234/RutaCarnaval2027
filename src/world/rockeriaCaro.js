import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'

const pino=0x6e4630, negro=0x30292c, acero=0x4a4342, rojo=0xc04d49
const piedra=0x97887d, plomo=0xa49988, marron=0x824038

// El contorno de la guitarra queda separado del fondo, con el cuello
// bajo el texto pequeño, las clavijas y la boca en lugar de la O.
function guitarra(g,x,y){
  const {box,panel,line,label,ring}=g
  box(x,y,.131,3.244,1.134,.149,acero)
  panel(x,y,.218,3.203,1.111,cal)
  panel(x,y,.233,3.163,1.073,0x45343a)
  const perfil=[[-.294,.128],[-.174,.211],[-.328,.397],[-.555,.444],[-.749,.368],
    [-.863,.367],[-1.026,.443],[-1.193,.461],[-1.348,.414],[-1.443,.317],[-1.5,.118],
    [-1.466,-.157],[-1.391,-.359],[-1.246,-.451],[-1.012,-.428],[-.827,-.351],
    [-.687,-.331],[-.526,-.422],[-.294,-.411],[-.207,-.288],[.815,-.284],
    [1.027,-.218],[1.108,-.116],[1.022,.004],[.711,.13],[.622,.064],[-.304,.057]]
  for(let i=1;i<perfil.length;i++){
    const [a,b]=perfil[i-1],[c,d]=perfil[i]
    line(x+a,y+b,x+c,y+d,.242,.022,cal)
  }
  for(let j=0;j<5;j++)ring(x+.718+j*.063,y+.128-.025*j,.248,.003,.003,.018,cal,7)
  label('CAFÉ - PUB',x+.948,y+.349,.247,1.062,.127,rojo)
  const a=x-1.013
  ring(a,y-.146,.246,0,0,.167,cal,20)
  ring(a,y-.146,.251,0,0,.102,negro,20)
  ring(a,y-.146,.26,.118,.118,.013,piedra,18)
  label('R',a-.323,y-.121,.257,.262,.378,rojo)
  label('CKERÍA',x+.098,y-.119,.26,1.816,.363,cal)
  label('C',x-.652,y-.119,.27,.299,.369,rojo)
}

function rockeriaCaro(g,detalle){
  const {W,H,box,panel,band}=g
  const eje=.472*W
  for(const [j,f] of [.173,.481,.812].entries())
    ventana(g,detalle,f*W,5.448,W*(j===2?.157:.186),1.541,negro,'cortina',.064,2)
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0x4d9082,'estuco',3.798,3.922)
    band(.493,.857,.045,0x424743)
    band(H-.292,.098,.134,0x335e56)
    band(H-.118,.141,.262,0x477564)
    panel(.167*W,1.859,.057,W*.192,1.363,negro,'cristal')
    box(W*.167,1.116,.153,W*.212,.159,.324,0xb2a598)
    panel(eje,1.568,.039,1.989,2.841,0x302628)
    panel(W*.812,1.552,.071,1.637,2.788,negro,'metal')
    box(W*.812,3.013,.194,1.898,.127,.419,0x549786)
    return
  }
  for(const [j,f] of [.173,.481,.812].entries()){
    const x=f*W,b=W*(j===2?.157:.186)
    panel(x,5.611,.144,b,.041,acero)
    box(x,4.572,.119,b+.179,.168,.273,hierro)
  }
  g.grille(eje,1.371,.156,1.981,2.339,.384,acero)
  for(let k=-5;k<=5;k++)box(eje+k*.187,1.584,.124,.037,2.807,.042,acero)
  for(const y of [2.641,2.811,2.947])box(eje,y,.134,1.981,.036,.056,acero)
  for(const s of lados){
    g.line(.813*W-.722,1.676,.813*W,1.676+s*.726,.126,.043,acero)
    g.line(.813*W+.722,1.676,.813*W,1.676+s*.726,.126,.043,acero)
  }
  rejas(g,.167*W,1.861,.158,W*.193,1.347,acero)
  guitarra(g,eje-.082,3.628)
  box(eje+.055,4.541,.241,.047,.261,.413,negro)
  box(eje+.049,4.716,.439,.383,.192,.134,acero,.32)
  for(let j=0;j<8;j++){
    const t=j/8,k=(j+1)/8
    g.line(eje+1.566+t*1.123,3.103-.064*Math.sin(t*Math.PI),eje+1.566+k*1.123,3.103-.064*Math.sin(k*Math.PI),.096,.013,negro)
  }
  box(.724*W,5.546,.106,.059,4.142,.068,0xccc2af)
  cajaLuz(g,W*.971,1.102)
}

function cornisaDeLadrillo(g,detalle){
  const {W,H,box,panel,band}=g
  const x=W*.493
  if(!detalle){
    g.mosaico(W/2,H-.838,.024,W,1.662,0xe2b4a0,'ladrillo',2.351,1.306)
    band(H-.044,.089,.141,pino)
    band(H-1.604,.149,.139,pino)
    band(.331,.488,.037,0xb35651)
    box(x,3.164,.219,1.771,.157,.432,0xaba7a1)
    for(const f of [.078,.342,.624,.928]){
      const a=f*W
      g.mosaico(a,1.893,.068,.203,3.56,0xc89274,'ladrillo',.349,.937)
    }
  }else{
    for(const [h,n] of [[H-.097,45],[H-1.568,42]]){
      for(let i=0;i<n;i++)box(W*(i+.5)/n,h,.143,.151,.192,.131,i%3?0xa56548:0xb7785c)
    }
    cajaLuz(g,W*.627,1.452,.146)
    garabato(g,.384*W,.43*W,1.461,0x3e4a5b)
  }
  puertaVieja(g,detalle,x,1.367,2.814,pino,.048,3)
  for(const f of [.205,.782]){
    const a=W*f,b=W*.213
    ventana(g,detalle,a,1.932,b,1.44,pino,'visillo',.056,3)
    if(detalle){
      rejas(g,a,1.932,.159,b,1.459,marron)
      panel(a,2.501,.173,b,.247,hierro)
      box(a,1.152,.145,b+.271,.151,.264,plomo)
    }
  }
}

function puertasDeTablasCaro(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    g.mosaico(W/2,1.424,.019,W,2.749,0xb9b6ab,'estuco',3.351,2.737)
    g.mosaico(W/2,.304,.036,W,.491,0x988779,'piedra',2.131,.647)
    band(H-.522,.141,.126,plomo)
    band(H-.365,.142,.198,0xe3ddd0)
    band(H-.101,.134,.249,pino)
  }else{
    garabato(g,W*.369,W*.52,.887,0x758996,.047)
    garabato(g,W*.104,W*.207,1.461,0x6a7a95,.048)
    for(const f of [.665,.702])cajaLuz(g,W*f,1.182,.096)
    box(.713*W,2.916,.078,.048,4.021,.051,acero)
  }
  for(const [i,f] of [.126,.311,.594,.862].entries()){
    const x=W*f,b=i===0?1.208:1.527
    if(!detalle){
      panel(x,1.658,.056,b+.108,3.01,0x433734)
      panel(x,1.421,.082,b,2.529,0xb36553,'metal')
      panel(x,2.922,.082,b,.436,0x654f47,'cristal')
    }else{
      for(let j=0;j<9;j++)panel(x+(j-4)*b/9,1.404,.111,.018,2.557,marron)
      for(const s of [-1,0,1])box(x+s*b*.263,2.923,.137,.044,.446,.057,marron)
      box(x,2.693,.101,b,.068,.116,marron)
      g.ring(x+b*.384,1.332,.15,.043,.043,.012,0xcfb466)
    }
  }
}
export const comerciosRockeria={rockeriaCaro,cornisaDeLadrillo,puertasDeTablasCaro}
