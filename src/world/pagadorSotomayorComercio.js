import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { toldo } from './localesCentro'
import { cal, nogal, lados, hierro, vano, zocalo } from './potosiNorteCasas'
import { faldon } from './pagadorSotomayorCubiertas'

const vino=0x903b34, frio=0x8b979b, rojo=0xbd312c

function rotuloTigo(g,x,y,d,k){
  const {line,ring}=g
  for(const [dx,dy,r,c] of [[-1.126,.064,.107,rojo],[-.941,-.113,.173,0x89ae5b],[-.797,.064,.199,0xe5e6d3]])
    ring(x+dx*k,y+dy*k,d,.001,.001,r*k,c)
  const punto=q=>{
    const r=k*(.781-.049*Math.sin(3*q+.63))
    return [x+r*Math.cos(q),y+r*.877*Math.sin(q)]
  }
  for(let i=0;i<30;i++)line(...punto(Math.PI*i/15),...punto(Math.PI*(i+1)/15),d+.021,.039*k,cal)
  const trazo=(a,b,c,h)=>line(x+a*k,y+b*k,x+c*k,y+h*k,d+.032,.056*k,cal)
  trazo(-.374,.114,-.374,-.08)
  trazo(-.374,-.08,-.298,-.08)
  trazo(-.453,.057,-.294,.057)
  trazo(-.214,.073,-.214,-.092)
  trazo(-.214,.137,-.214,.188)
  for(const a of [-.014,.261])ring(x+a*k,y,d+.029,.065*k,.065*k,.047*k,cal)
  trazo(.075,.044,.075,-.132)
  trazo(.075,-.132,.013,-.184)
  trazo(.013,-.184,-.088,-.17)
  trazo(.16,.159,.27,.195)
  trazo(.27,.195,.341,.146)
}

function kioscosPagadorNorte(g,detalle){
  const {W,H,panel,box,label,ring}=g
  const a=W*.481,x=W*.723,azul=0x3756a1
  if(!detalle){
    zocalo(g,.686,0xbeb4a1)
    panel(a/2,H*.58,.031,a,H*.838,azul,'cemento')
    panel((a+W)/2,.515,.034,W-a,.889,0xc43e38,'azulejos')
    panel((a+W)/2,1.153,.035,W-a,.107,rojo)
    panel(W*.255,1.267,.093,.023,1.088,azul)
    faldon(g,0,W,H-.038,.391,3.647,.823,0x91887d)
    g.quad([0,H+.782,-3.256],[W,H+.782,-3.256],[W,H,-7.63],[0,H,-7.63],0x897f74)
    for(const u of [0,W])g.quad([u,H,-.034],[u,H+.782,-3.256],[u,H,-7.63],[u,H,-7.63],0x968d7f)
    for(const u of [W*.563,W*.912]){
      g.round(u,H+.542,H+1.741,-4.818,.551,0x3f4641,.532)
      box(u,H+1.739,-4.818,.767,.033,.751,0x343d39)
    }
    toldo(g,x,2.917,1.886,rojo,false,.879)
    panel(x,1.451,.063,1.352,2.569,0x393c3c)
    panel(x,1.496,.078,1.233,2.294,0xcdc9bf,'abarrotes')
    for(const u of [x-.621,x,x+.621])box(u,1.506,.124,.046,2.321,.051,0x67625b)
    for(const u of [x+.977,W*.906])ring(u,2.123,.053,.002,.002,.269,rojo,16)
  }else{
    rotuloTigo(g,W*.154,2.872,.047,.927)
    for(const s of [-1,0,1])label('Coca-Cola',x+s*.601,2.546,.901,.58,.109,cal)
    for(const u of [x+.977,W*.906])label('Coca',u,2.117,.063,.463,.112,cal)
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)box(W*.548+(i-1.5)*.179,.38+j*.523,.163,.039,.039,.048,0xf6d896)
    panel(W*.826,1.783,.064,.572,.496,0xc9a896,'afiches')
  }
  vano(g,detalle,W*.319,.876,2.241,0x34467f,'madera',0x848eea,.071)
  if(!detalle)panel(W*.319,1.291,.091,.864,2.216,0x374f8d,'cemento')
  vano(g,detalle,W*.436,.637,2.051,0x5c5241,'madera',0xceb49a,.064)
  vano(g,detalle,W*.548,.794,2.143,nogal,'madera',0xffdbaa,.065)
}

function almacenPagadorNorte(g,detalle){
  const {W,H,panel,band,ring}=g,x=W*.726
  if(!detalle){
    for(let j=0;j<3;j++)panel(W*(j+.5)/3,2.857,.017,W/3,5.657,0xefdcbf,'azulejos')
    band(H-.061,.122,.271,0x82544b)
    band(3.064,.081,.064,cal)
    zocalo(g,.652,0xb7ad93,'piedra',.028)
    panel(x,1.502,.073,1.068,2.566,0x5b4936)
    panel(x,1.172,.087,.976,1.886,0xf2d3bb,'abarrotes')
    panel(x,1.786,.097,.911,1.174,0xd56774,'afiches')
    ring(x,2.961,.129,.001,.001,.242,0x2d468d)
  }else g.label('tigo',x,2.959,.149,.407,.156,cal)
  for(const f of [.209,.699])ventana(g,detalle,W*f,4.594,1.219,.949,0x905940,'visillo',.047,3)
  vano(g,detalle,W*.159,.863,2.464,nogal)
}

function farmaciaBelen(g,detalle){
  const {W,H,panel,label,box}=g,x=W*.646
  const ladrillo=0xc37860,reja=0x81898a
  if(!detalle){
    for(let j=0;j<3;j++)panel(W*(j+.5)/3,1.878,.011,W/3,3.679,0xc2836a,'azulejos')
    box(W/2,6.617,.363,W,H-3.658,.836,0xc48d77)
    for(const y of [3.727,6.573,H-.118])box(W/2,y,.438,W,.207,.838,0xe3b88c)
    for(const u of [.826,W*.439,W*.579]){
      panel(u,3.138,.061,.912,.178,0x423f3b)
      for(const s of lados)panel(u+.248*s,3.138,.079,.022,.176,0x917a63)
    }
    panel(x,1.446,.046,1.886,2.471,0xb3ac9f,'cortinaMetal')
    for(const [a,b] of [[1.051,2.65],[W-.587,W-.066]]){
      box((a+b)/2,.322,.675,b-a,.423,.352,0xad553e)
      panel((a+b)/2,.33,.858,b-a,.411,0xe7c1aa,'ladrillo')
    }
    for(const u of [.044,W-.046])box(u,1.255,.424,.087,2.476,.858,ladrillo)
    box(x,4.355,.913,2.27,1.07,.174,0x2e718e)
    panel(x,4.344,1.008,2.19,1.012,0x90c9d9)
    for(let i=-1;i<=1;i++)box(x+i*.987,1.214,.698,.061,2.193,.073,reja)
  }else{
    for(const [a,b] of [[1.038,2.561],[W-.543,W-.079]])rejas(g,(a+b)/2,1.423,.778,b-a,1.911,reja)
    for(let j=0;j<14;j++)box(x+(j-6.5)*.135,1.395,.726,.038,2.412,.049,reja)
    g.grille(x,1.567,.754,1.832,1.964,.234,0x606d72)
    for(let j=0;j<8;j++){
      const q=j-3.5
      label('FARMACIA'[j],x+q*.242,4.677-.014*q*q,1.025,.23,.205,vino)
    }
    label('NIÑO DE BELÉN',x,4.09,1.022,1.911,.197,0x963836)
    label('AL SERVICIO DE SU SALUD',x,3.927,1.034,1.471,.069,cal)
    g.ring(x,4.399,1.031,.137,.137,.039,0x5c9b85)
    panel(x,4.399,1.035,.201,.063,cal)
    panel(x,4.399,1.035,.061,.199,cal)
    for(const [j,c] of [...'TURNO'].entries())label(c,x-1.027,4.723-j*.157,1.032,.108,.123,0x3e6383)
  }
  for(const y of [5.64,8.306])for(const f of [.269,.737])ventana(g,detalle,W*f,y,2.039,1.613,0x6c5147,'visillo',.821,4)
  vano(g,detalle,W*.112,.847,2.503,vino,'madera',0xe68f74)
  vano(g,detalle,W*.367,.728,2.489,frio,'cortinaMetal',0xacb3b7)
}

function galeriaPagadorNorte(g,detalle){
  const {W,H,box,panel}=g,a=3.194,b=W-a
  if(!detalle){
    zocalo(g,.624,0x999283)
    box(a+b/2,4.643,.326,b,3.681,.711,0xe9ca91)
    for(let i=0;i<5;i++)panel(a+b/2,3.012+i*.219,.701,b,.023,0x9a7c51)
    box(W/2,H-.051,.143,W,.133,1.34,0x984c36)
    panel(a+b/2,5.253,.711,b-.198,1.934,0xf4f5ec,'visillo')
    for(let j=0;j<4;j++)panel(a+b*(j+.5)/4,5.243,.726,(b-.214)/4,1.929,0xffffff,j===1?'cortina':'visillo')
    box(a+.061,4.678,.733,.092,3.581,.075,0x925443)
  }else{
    for(let j=0;j<=20;j++)panel(a+.102+(b-.203)*j/20,5.241,.744,j%5?.033:.077,1.927,cal)
    for(const y of [4.288,5.117,5.877,6.228])panel(a+b/2,y,.753,b-.201,.056,cal)
    rejas(g,W*.879,1.356,.226,1.746,2.437,0x6b4643)
    for(const s of lados)g.ring(W*.879+s*.314,1.122,.237,.14,.141,.032,0x754836)
  }
  vano(g,detalle,a*.53,a-.618,2.875,0x90584f,'metal',0xbc7768)
  ventana(g,detalle,a*.442,5.164,1.353,1.136,cal,'visillo',.066,3)
  for(const f of [.391,.67]){
    ventana(g,detalle,W*f,1.817,1.319,1.083,0x8b5742,'visillo',.075,3)
    if(detalle)rejas(g,W*f,1.821,.185,1.369,1.147,hierro)
  }
  vano(g,detalle,W*.523,.786,2.269,cal,'madera',cal)
  if(!detalle)panel(W*.523,1.287,.087,.794,2.27,0xe9e7d9,'cemento')
  vano(g,detalle,W*.877,1.638,2.406,nogal,'madera',0xffdf99)
}

function cocheraSargento(g,detalle){
  const {W,H,box,panel,p}=g
  if(!detalle){
    panel(W/2,H-.637,.048,W,1.263,0xe0b395,'ladrillo')
    box(W/2,2.841,.021,W,.307,.251,0x9b9186)
    box(W-.197,3.881,.027,.206,2.471,.185,0x998e7d)
    for(const s of lados)g.round(W-.197+.081*s,5.048,5.659,.024,.018,hierro,.018,5)
    if(p.ochava)panel(W/2,1.828,.056,W-.127,1.092,0xe6d5b9,'estuco')
  }else if(p.ochava){
    for(const [i,t] of ['CAMIONES','MICROS','AUTOS'].entries())g.label(t,W/2,2.183-i*.335,.083,W-.189,.213,0x92584d)
  }else{
    g.label('4593',.578,2.476,.129,.722,.161,hierro)
    for(let i=1;i<=14;i++)panel(W*i/15,1.389,.106,.034,2.466,0x8f8a80)
    for(const y of [.427,2.247])box(W/2,y,.119,W-.251,.046,.04,0x928e85)
  }
  if(!detalle&&!p.ochava)panel(W/2,1.388,.058,W-.154,2.637,0xe6e2d4,'cemento')
}

export const comercioPagadorSotomayor={kioscosPagadorNorte,almacenPagadorNorte,farmaciaBelen,galeriaPagadorNorte,cocheraSargento}
