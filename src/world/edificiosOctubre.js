import { alzadosReinaSeis } from './octubreCentroReina'
import { alerosCentroOctubre } from './octubreCentroAleros'
import { girosMurguiaSeis } from './octubreCentroMurguia'
import { casonasCentroOctubre } from './octubreCentroCasona'
import { cierreTorre, columnaTorre, quinuaTown, entradaColegioSeis, mosaicoObispado, fachadasColegioOctubre } from './octubreCentroColegio'
import { ganaderoOctubre } from './octubreCentroGanadero'
import { mierOctubre, encofradoSeis } from './octubreCentroMier'
import { metroOctubre } from './octubreCentroMetro'
import { juninOctubre } from './octubreCentroJunin'
import { galeriaOctubre } from './octubreCentroGaleria'
import { joyasOctubre } from './octubreCentroJoyas'
import { banderola, plantaBaja, toldo } from './localesCentro'
import { ventana } from './carpinteria'
import { puerta } from './octubreSurOficios'
import { prismaOptica, esquinasSucreSeis } from './octubreCentroSucre'
import { dolphinVictoria } from './octubreCentroDolphin'
import { houston, edificiosHidalgo } from './octubreCentroHidalgo'
import { tiendasOctubre } from './octubreCentroOpticas'

const cal=0xf5f0e5, marfil=0xebe2cd, piedra=0x988974, hierro=0x3c3b39,
  azul=0x234678, vino=0x823337, metal=0xb4b1a3
const lados=[-1,1]

// 6 de Octubre entre Ayacucho y Junín. Paños opacos a ambos lados del
// ingreso, dos puertas bajo la misma marquesina y banda azul del SIN.
function impuestos(g,detalle){
  const {W,H,box,band,panel,label}=g
  const n=8,paso=W/n
  if(!detalle) {
    band(3.443,.202,.792,0xdce0de)
    band(.46,.85,.097,0x595b5c)
    band(3.914,.951,.289,0x1b4972)
    band(3.544,.132,.34,0x859fa9)
    band(H-.094,.211,.192,cal)
  } else {
    label('IMPUESTOS NACIONALES',W*.46,3.966,.314,8.62,.445,cal)
    label('GERENCIA DISTRITAL ORURO',W*.816,3.944,.312,4.39,.216,cal)
    g.ring(W*.222,3.943,.317,.283,.317,.039,cal,16)
    label('i',W*.222,3.936,.33,.131,.405,cal)
  }
  for(let i=0;i<n;i++) {
    const x=paso*(i+.5), b=paso*.782
    if(i===1||i===2||i===5||i===6)ventana(g,detalle,x,6.022,b,2.127,cal,'oficina',.061,3)
    const entrada=i===2||i===5
    if(!detalle){
      panel(x,1.816,.113,b,3.164,0x484f52)
      panel(x,entrada?1.64:2.067,.142,b-.186,entrada?2.951:1.98,0xeee9e0,entrada?'cristal':'oficina')
      if(entrada)box(x,.166,.213,b+.331,.106,.574,0x797d7c)
    }else{
      for(const j of [-1,0,1])panel(x+j*b*.424,1.818,.175,.061,3.028,metal)
      if(!entrada)panel(x,1.651,.174,b-.187,.091,azul)
    }
  }
}

// Club Oruro. Las costillas blancas en voladizo no tienen la misma altura
// en los dos cuerpos: las centrales bajan hasta la piedra del zócalo.
function club(g,detalle) {
  const {W,H,panel,box,band,label}=g
  const n=13, b=(W-2.47)/n, crema=0xf3ebda
  if(!detalle){
    band(.573,1.05,.177,0x867363)
    band(4.302,.154,.276,crema)
    band(H-.108,.202,.446,0xdfd0ba)
    box(W*.364,H-.673,.289,W*.728,1.068,.652,0xa54e47)
    box(W*.765,H-.253,.377,W*.307,.879,.765,crema)
  }else{
    for(let i=.25;i<W;i+=.557)panel(i,.592,.187,.014,.889,0x5e5349)
    panel(W*.33,4.813,.103,1.33,.722,0x914341)
    box(W*.742,4.752,.651,5.723,.727,.167,crema)
    label('CLUB ORURO',W*.742,4.742,.757,5.157,.39,0xb39150)
  }
  for(let i=0;i<=n;i++){
    const x=1.76+b*i, alto=i>5 && i<11, ingreso=i===8 || i===9
    const y0=alto?.574:3.59
    if(!detalle) {
      if(i<n) {
        panel(x+b/2,ingreso?2.09:2.548,.051,b*.849,ingreso?3.84:2.831,0x625653,'cristal')
        if(i<5)panel(x+b/2,6.798,.054,b*.838,.784,0xdaba89,'cristal')
        else panel(x+b/2,6.685,.059,b*.718,4.207,0x945c4c,'cristal')
        box(x+b/2,i<5?6.366:4.563,.182,b,.113,.391,crema)
        box(x+b/2,i<5?7.29:8.86,.221,b,.199,.471,0x9d4840)
      }
      box(x,(y0+H)/2,.261,alto?.518:.238,H-y0,.584,crema)
      box(x,H-.494,.459,alto?.524:.271,1.219,.772,crema)
      box(x,y0+.433,.385,alto?.557:.276,.877,.693,alto?piedra:crema)
      if(ingreso)box(x+b/2,.208,.332,b,.196,.631,0x867767)
    }else if(i<n) {
      for(const s of lados) panel(x+b*(.5+s*.254),2.46,.091,.039,2.625,0x4c3532)
      if(i>=5)panel(x+b/2,6.731,.096,.052,4.132,0x49352c)
      if(i===2 || i===3)g.ring(x+b/2,5.29,.099,.279,.316,.061,marfil,6)
    }
  }
  if(!detalle)toldo(g,W-2.413,3.45,4.54,0xae3a36,true)
  if(detalle)g.lamp(.773,3.74,.098)
}

function tigo(g,detalle) {
  const {W,H,panel,box,band,label,arch}=g
  const paso=W/6
  if(!detalle) {
    band(.382,.548,.114,0x516d96)
    band(H-.17,.346,.17,0xc0a174)
    band(H-.496,.186,.223,0xdec79f)
  }
  for(let i=0;i<6;i++) {
    const x=paso*(i+.5)
    if(i%2===0){
      ventana(g,detalle,x,6.83,paso*.594,2.137,0x7b5640,'cortina',.026,3)
      if(i!==2)puerta(g,detalle,x,paso*.613,2.786,0xe6e4dd,cal,.069)
      if(!detalle){
        if(i===2)panel(x,2.145,.044,paso*.67,4.013,cal,'libros')
        if(i===0)panel(x,3.462,.175,paso*.925,1.011,0xc54c39)
      }
      else {
        if(i===0){
          label('GRUPO MILCAR',x,3.575,.189,paso*.817,.265,cal)
          label('FRAMEGO',x,3.171,.194,paso*.636,.149,cal)
        }else {
          for(const s of lados)arch(x,4.74,.089,paso*.316,.876*s,.01,0x2f4988,0x2f4988,13,.02)
          label('tigo',x,4.727,.109,paso*.517,.51,cal)
        }
      }
    } else if(!detalle){
      const b=paso*.63,azul=0x486698
      panel(x,5.66,.058,b,6.04,azul)
      arch(x,2.64,.095,b/2,-1.046,.03,azul,azul,12,.02)
    }else {
      label('tigo',x,2.656,.111,1.47,.492,cal)
      for(let j=0;j<12;j++)panel(x-paso*.3+j*paso*.053,5.79,.067,.019,5.91,0x607a99)
    }
    if(!detalle)box(x-paso/2+.133,4.74,.096,.229,8.77,.204,0xd2b385)
  }
  if(detalle){
    banderola(g,3.361,4.18,'FRAMEGO LTDA.','marino',false,1.98)
    for(const a of [W*.216,W*.837])g.lamp(a,3.933,.234)
  }
}

function obras(g,detalle){
  if(g.p.retiro && g.p.estilo==='obra' && g.p.calle==='6 DE OCTUBRE')return encofradoSeis(g,detalle)
  const {W,H,p,panel,box,band}=g
  const solar=p.estilo==='solarObra'
  const b=W/(solar?9:4)
  if(!detalle) {
    if(solar) {
      for(let i=0;i<9;i++) {
        const y=5.3+2.14*Math.cos(i*2)
        box(b*(i+.5),y/2,-2.84,b+.08,y,1.43,0xbb9a78)
        panel(b*(i+.5),y*.544,-2.107,b*.834,y*.89,0xdbcbae,'estuco')
      }
      for(let i=0;i<3;i++)box(W*(.2+.28*i),3.6,-1.28,.21,7.2,2.56,0xb7a28d)
    }else {
      for(let i=0;i<5;i++) {
        const y=i*H/5
        band(y+.139,.242,.291,0xaba398)
        for(let j=0;j<4;j++)panel((j+.5)*b,y+H/10,.037,b-.213,H/5-.276,0x796456,(i+j)%3?'ladrillo':'cortina')
      }
      for(let i=0;i<=4;i++)box(.198+i*(W-.396)/4,H*.5,.162,.361,H,.367,0xa8a397)
    }
    for(let i=0;i<W;i+=1.24) {
      const ancho=Math.min(1.24,W-i),h=2.66+.096*Math.sin(i*3)
      panel(i+ancho*.5,h*.5+.072,.362,ancho,h,i%4<1?0x807867:0x69675d,'metal')
    }
  } else {
    for(let i=.12;i<W-1.3;i+=1.667) {
      panel(i+.559,1.72+.196*Math.cos(i),.38,1.19,1.55,0xcebea5,'afiches')
      if(!solar)box(i,H+.667,.04,.024,1.647,.023,0x7e563e)
    }
  }
}

// Mirador continuo rematado en dos cuartos de cilindro. Las caras se
// trazan en el sentido del recorrido, de modo que también refleje el giro.
export function miradorCurvo(g,detalle,l,r,y,h,d,c,tipo='cortina',vidrio=.64){
  const {panel,quad,box}=g
  const radio=Math.min(d,(r-l)*.31)
  const punto=(a,s)=>[s===-1?l+radio-radio*Math.cos(a):r-radio+radio*Math.cos(a),d-radio+radio*Math.sin(a)]
  const puntos=[]
  for(let i=0;i<7;i++)puntos.push(punto(i*Math.PI/12,-1))
  for(let i=6;i>=0;i--)puntos.push(punto(i*Math.PI/12,1))
  const zocalo=y+h*(1-vidrio)*.817, dintel=y+h*.921
  const paño=([x1,d1],[x2,d2],y1,y2,col,t=0)=>quad([x1,y1,d1+t],[x2,y1,d2+t],[x2,y2,d2+t],[x1,y2,d1+t],col)
  for(let k=1;k<puntos.length;k++){
    const a=puntos[k-1],b=puntos[k]
    if(!detalle) {
      paño(a,b,y,zocalo,c)
      paño(a,b,dintel,y+h,c)
      if(k===7) {
        const ancho=b[0]-a[0],n=Math.max(1,Math.round(ancho/2.18))
        for(let j=0;j<n;j++)panel(a[0]+(j+.5)*ancho/n,(dintel+zocalo)*.5,d,ancho/n,dintel-zocalo,0xffffff,tipo)
      }else paño(a,b,zocalo,dintel,tipo==='espejo'?0x37566b:0x827b69)
      quad([a[0],y,0],[b[0],y,0],[b[0],y,b[1]],[a[0],y,a[1]],c)
      quad([a[0],y+h,0],[b[0],y+h,0],[b[0],y+h,b[1]],[a[0],y+h,a[1]],c)
    }else{
      paño(a,b,zocalo-.08,zocalo+.04,hierro,.019)
      paño(a,b,dintel-.02,dintel+.06,hierro,.021)
      if(k%2===1)box(a[0],(zocalo+dintel)/2,a[1]+.011,.049,dintel-zocalo,.05,hierro)
    }
  }
  if(detalle)for(let x=l+radio+.7;x<r-radio;x+=.723)panel(x,(zocalo+dintel)/2,d+.02,.042,dintel-zocalo,hierro)
}

function contraloria(g,detalle){
  const {W,H,box,panel,band,label,flag,line}=g
  const d=.193, base=4.19,h=(H-base)/3
  if(!detalle) {
    band(base/2,base,.104,cal)
    band(base-.349,.781,.683,0xc9c9bd)
    panel(W*.145,1.79,.125,W*.246,3.159,0xffffff,'porton')
    panel(W*.511,1.996,.127,W*.389,3.243,0xffffff,'cristal')
    panel(W*.841,1.917,.129,W*.251,3.583,0xffffff,'espejo')
    for(let j=0;j<3;j++)box(W*.513,.17+.116*j,.405-.12*j,W*.381,.134,.824-.248*j,0xa9a092)
    for(let j=0;j<3;j++) {
      const a=base+h*j
      for(let i=0;i<8;i++)panel(W*(i+.5)/8,a+h/2,d,W/8,h,0xa6d5ff,'espejo')
      box(W*.5,a+h-.236,.275,W,.487,.416,0x373d4c)
      box(j%2?.54:W-.54,a+h*.5,.262,1.08,h,.371,0x444859)
    }
    line(W*.664,base+.115,W*.262,H+.241,.516,1.577,0xc3c6c3)
    line(W*.64,base+.123,W*.239,H+.203,.538,.286,0x56595a)
  } else {
    for(let i=1;i<16;i++)panel(i*W/16,base+h*1.5,d+.015,.022,h*3,0x283a44)
    label('CONTRALORÍA GENERAL DEL ESTADO',W*.568,base-.238,.71,W*.53,.285,cal)
    label('B O L I V I A',W*.575,base-.527,.709,W*.491,.139,cal)
    g.ring(W*.254,base-.324,.71,.397,.396,.062,azul,20)
    label('CGE',W*.253,base-.315,.713,.633,.217,azul)
    for(const x of [W*.273,W*.723]){
      box(x,3.543,.839,.039,2.498,.041,metal)
      flag(x,4.288,.871,x<W*.5?-.761:.761,.968,x<W*.5?[0xc2342b,0xe3bc32,0x267449]:[0xbe313d,0xb14278,0x5e749a,0x449054,0xdda72d])
    }
    for(let i=0;i<8;i++){
      if(i===4)continue
      const b=W/8,x=(i+.5)*b
      g.railing(x,.132,.854,b,2.36,marfil)
      box(x-b/2,1.31,.865,.063,2.434,.06,marfil)
      for(let s of lados)for(let j=0;j<3;j++)line(x+s*b*.47,.234+j*.203,x,.884+j*.203,.89,.027,marfil)
    }
  }
}

function obispado(g,detalle) {
  const {W,H,box,panel,band}=g, b=W/6
  if(!detalle){
    band(H-.136,.192,.169,cal)
    band(H-1.086,.112,.157,cal)
    band(.366,.529,.126,0x8f7765)
  }
  for(let i=0;i<6;i++) {
    const x=(i+.5)*b
    if(!detalle) {
      box(i*b+.361,H*.5,.044,.846,H,.137,0x9f3e31)
      for(let j=0;j<5;j++)panel(i*b+(j+.5)*b/5,1.201,.159,b/5-.008,1.968,j%4?0xe4c8a6:0xd4af8d,'baldosa')
      panel(x+.323,2.914,.149,b-.833,1.56,0xd4baaa,'malla')
    }else {
      for(let j=-1;j<=1;j++)box(x+.318+j*.562,2.908,.17,.053,1.561,.036,vino)
      box(x+.324,3.258,.165,b-.776,.065,.044,vino)
      box(x+.328,2.095,.195,b-.665,.085,.166,vino)
      panel(i*b,1.122,.186,.032,2.083,vino)
    }
  }
  if(detalle)mosaicoObispado(g,b)
}

function torre(g,detalle){
  const {W,H}=g
  const alto=(H-4.1)/10
  cierreTorre(g,detalle)
  for(let i=0;i<10;i++){
    const y=4.1+alto*i
    miradorCurvo(g,detalle,W*.685,W,y,alto,1.02,0x597483,'espejo',.957)
    columnaTorre(g,detalle,miradorCurvo,i,y,alto)
  }
}

function ojo(g,detalle){
  if(g.p.calle==='6 DE OCTUBRE')return quinuaTown(g,detalle)
  const {W,H,band,panel,arch,ring}=g
  plantaBaja(g,detalle)
  if(!detalle) {
    band(H-.25,.227,.29,marfil)
    for(const s of lados)arch(W*.824,5.964,.154,.679,.68*s,.099,marfil,0x4e4e46,16)
    for(let j=1;j<25;j++)panel(W/2,3.437+j*.15,.021,W,.014,0x968d7e)
  }else{
    ring(W*.824,5.964,.173,.679,.678,.111,marfil,16)
    panel(W*.824,5.964,.195,.058,1.325,hierro)
  }
  for(const a of [.178,.486])ventana(g,detalle,W*a,5.985,1.882,1.325,0x6f6154,'cristal')
}

function prismas(g,detalle){
  if(g.p.estilo==='prisma')return prismaOptica(g,detalle,miradorCurvo)
  dolphinVictoria(g,detalle,miradorCurvo)
}

export const edificiosOctubre = {
  ...alzadosReinaSeis,
  ...alerosCentroOctubre,
  ...girosMurguiaSeis,
  ...casonasCentroOctubre,
  ...fachadasColegioOctubre, ...esquinasSucreSeis, ...edificiosHidalgo, ...tiendasOctubre,
  ...ganaderoOctubre,
  ...mierOctubre,
  ...metroOctubre,
  ...juninOctubre,
  ...galeriaOctubre,
  ...joyasOctubre,
  entradaObispado,giroTorre,impuestos, club, tigo, solarObra:obras, obra:obras, houston,
  contraloria, obispado, torreSucre:torre, portada:entradaColegioSeis, ojo,
  prisma:prismas, dolphin:prismas,
}

function entradaObispado(g,detalle){
  const {W,H,box,panel,label,band,line}=g
  const a=W*.5
  if(!detalle) {
    band(.416,.635,.188,0x98795d)
    band(H-.14,.154,.231,cal)
    box(a,1.752,.079,W*.801,3.31,.226,0x614237)
    panel(a,1.76,.212,W*.775,3.223,0xab6553,'malla')
    panel(a,3.107,.223,W*.731,.424,marfil)
    for(const s of lados){
      const x=a+s*W*.408
      box(x,1.815,.163,.147,3.515,.401,marfil)
      box(x,3.329,.263,.288,.132,.317,cal)
      box(x,1.027,.232,.218,1.923,.322,0xb59a79)
    }
    box(a,3.747,.158,W*.963,.833,.441,0x8f8375)
    g.quad([.12,4.16,.376],[W-.12,4.16,.376],[a,4.74,.376],[a,4.74,.376],0x978b7b)
  } else {
    for(const s of lados){
      line(a,4.848,a+s*W*.479,4.109,.519,.202,cal)
      line(a,4.946,a+s*W*.49,4.18,.523,.061,0xa44233)
      box(a+s*W*.425,3.843,.418,.131,.637,.149,cal)
      for(let i=0;i<4;i++)panel(a+s*W*.408,.417+i*.416,.402,.079,.257,i%2?0x695244:0xe1c9a8)
    }
    box(a,3.531,.427,W*.871,.158,.144,cal)
    label('OBISPADO',a,3.706,.521,W*.57,.336,cal)
    label('6298',a,3.117,.231,.479,.112,0x5b412b)
    for(let k=-6;k<=6;k++)panel(a+k*W*.062,1.728,.244,.036,3.241,hierro)
    g.grille(a,1.521,.272,W*.749,2.69,.269,hierro)
    for(const y of [.211,1.58,2.865,3.301])box(a,y,.264,W*.761,.043,.049,hierro)
  }
}

function giroTorre(g,detalle){
  const {W,H,band,panel,box}=g
  if(!detalle){
    band(4.044,.472,.861,cal)
    panel(W*.5,2.174,.055,W,4.247,0x463b33)
    for(const s of lados)box(W*(.5+s*.427),2.057,.174,.362,3.949,.424,0x9a8b76)
    box(W*.5,.426,.237,W,.667,.735,0x8e806e)
    for(let i=0;i<4;i++)box(W*.5,.193+i*.164,.677-i*.126,W*(.727-.069*i),.189,1.345-i*.244,0xb5a58f)
    for(let i=0;i<7;i++){
      const h=1.874+.093*Math.sin(i*5.89)
      panel(W*(i+.5)/7,.742+h/2,.61,W/7+.016,h,0xbfa98b,'metal')
    }
    for(let i=0;i<10;i++)panel(W/2,4.1+(i+.5)*(H-4.1)/10,.328,W,(H-4.1)/10,0x97cfdd,'espejo')
    for(let i=0;i<4;i++)box(W*i/3,H/2+2.048,.441,.075,H-4.1,.304,0x597982)
  }else{
    for(let i=1;i<=10;i++)band(4.1+i*(H-4.1)/10,.037,.375,0x404f5c)
    for(let i=0;i<6;i++){
      panel(W*(i+.5)/6,1.451+.071*Math.cos(i*3.981),.633,W/6-.022,1.079,0xcbdeef,'afiches')
      if(i!==0&&i!==5)panel(W*(i+.5)/6,2.193,.638,W/6-.026,.431,0xcacccb,'afiches')
    }
  }
}
