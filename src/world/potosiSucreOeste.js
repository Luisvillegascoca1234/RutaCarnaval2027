import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { cajaLuz, tejado, letrasVerticales, guarda, chapas, colgante, localHundido } from './potosiCasas'

const azul=0x285477, rojo=0xb53637, cian=0x649cac, amarillo=0xe6b739, bronce=0x947147
const piedra=0xbcae92, plata=0xc7c4b9
const tonosPiedra=[0xc6b194,0xc6b499,0xb9a283,0xc3b397,0xcab69c]

// Los dos dibujos de la veterinaria no ocupan el ancho de la pared.
// El schnauzer queda bajo el disco de sol y el perro marrón asoma de la tina.
function mascotas(g,x,y,u,v){
  const {line,ring,quad}=g, ceniza=0x54585b, blanco=0xe6e3cd
  for(let i=0;i<19;i++){
    const a=i*Math.PI*2/19
    const p=(t,r)=>[x+r*Math.cos(t),y+r*Math.sin(t),.063]
    quad(p(a,.676),p(a+.173,.834),p(a+.334,.676),[x,y,.063],amarillo)
  }
  line(x-.275,y-.562,x+.582,y-.334,.069,.099,cian)
  for(const s of lados){
    const a=x+.264*s
    line(a,y+.044,a+.044*s,y-.328,.073,.142,ceniza)
    line(a+.023*s,y-.202,a+.047*s,y-.329,.079,.11,blanco)
    line(a+.051*s,y-.326,a+.051*s-.126,y-.361,.08,.094,blanco)
  }
  line(x+.349,y+.037,x+.474,y+.146,.086,.052,ceniza)
  line(x-.282,y+.111,x+.289,y+.07,.087,.319,ceniza)
  ring(x-.31,y+.224,.09,0,0,.21,ceniza)
  line(x-.302,y+.341,x-.202,y+.494,.096,.083,ceniza)
  line(x-.403,y+.178,x-.563,y+.154,.097,.149,blanco)
  line(x-.351,y+.165,x-.333,y-.135,.1,.143,blanco)
  ring(x-.39,y+.253,.106,0,0,.03,hierro)
  ring(x-.54,y+.194,.107,0,0,.045,hierro)
  for(let i=0;i<11;i++){
    const a=i*.651
    ring(x+.234*Math.cos(a),y+.103*Math.sin(a)+.091,.099,0,0,.025,hierro)
  }
  ring(u,v-.376,.065,0,0,.296,cian)
  ring(u,v+.172,.067,0,0,.274,bronce)
  for(const s of lados){
    line(u+.201*s,v+.332,u+.276*s,v+.147,.069,.139,0x655034)
    ring(u+.108*s,v+.211,.072,0,0,.052,blanco)
    ring(u+.113*s,v+.192,.077,0,0,.031,hierro)
  }
  ring(u,v+.108,.078,0,0,.077,hierro)
  quad([u-.219,v-.339,.082],[u+.226,v-.337,.082],[u+.394,v-.043,.082],[u-.39,v-.023,.082],0xe5a24c)
  for(let i=0;i<7;i++)ring(u-.3+i*.1,v-.02+i%2*.076,.085,0,0,.071,blanco)
  for(const s of lados)ring(u+.131*s,v-.086,.09,0,0,.061,bronce)
}

function veterinariaPotosi(g,detalle){
  const {W,panel,box,label}=g
  const verde=0x488565,b=1.422,x=.52*W
  if(!detalle){
    zocalo(g,.874,0x99886f)
    g.band(4.174,.256,.473,0xd1cbb9)
    g.band(4.324,.104,.575,plata)
    panel(x,1.531,.05,b,2.786,0x382e28)
    panel(x,1.759,.064,b,2.201,verde,'cortinaMetal')
    panel(x,3.024,.06,b,.315,0x3a5248,'cristal')
    for(const s of lados){
      panel(x+s*(b/2+.298),2.027,.078,.58,2.325,azul)
      panel(x+s*1.751,1.232,.077,1.484,.732,azul)
    }
    box(x,3.566,.163,2.229,.675,.283,0x527d61)
  }
  vano(g,detalle,W*.917,.702,2.731,0x503231,'madera',0x733d35)
  if(!detalle)return
  for(const s of lados){
    g.box(x+s*(b/2+.027),1.662,.146,.054,3.021,.193,0x5b725e)
    letrasVerticales(g,s>0?'PELUQUERÍA':'VETERINARIA',x+s*(b/2+.298),2.055,.088,2.215,.418,cal)
    letrasVerticales(g,s>0?'PELUQUERÍA':'VETERINARIA',x+s*(b/2+.298),2.055,.106,2.154,.344,rojo)
  }
  guarda(g,'BAÑOS',x-1.813,1.264,.098,1.197,.396,rojo)
  guarda(g,'CANINA',x+1.758,1.237,.1,.857,.326,rojo)
  label('ROYAL CANIN',x,3.591,.338,1.776,.206,rojo)
  label('VETERINARIA',x,3.383,.338,1.652,.106,cal)
  for(let i=-2;i<=2;i++){
    g.line(x+i*.054,3.74,x+i*.087,3.824,.337,.017,rojo)
    g.ring(x+i*.087,3.824,.337,0,0,.029,rojo)
  }
  label('EMERGENCIAS',.196*W,3.798,.091,1.312,.145,rojo)
  label('PASE',W*.215,1.861,.131,.441,.179,rojo)
  cajaLuz(g,.284*W,1.858)
  cajaLuz(g,.063*W,1.083)
  mascotas(g,.143*W,2.818,.797*W,2.257)
  const a=.806*W
  g.ring(a,3.439,.073,0,0,.305,rojo)
  g.ring(a,3.439,.077,0,0,.284,cian)
  g.ring(a,3.44,.083,0,0,.186,plata)
  for(const s of lados){
    g.line(a+s*.081,3.491,a+s*.145,3.63,.084,.084,plata)
    g.ring(a+s*.076,3.458,.087,0,0,.032,hierro)
  }
}

function aleroPotosi(g,detalle){
  const {W,box,panel}=g
  tejado(g,detalle,{metal:.44,alto:1.664})
  if(!detalle)zocalo(g,.898,0xaa997d)
  vano(g,detalle,W*.182,1.524,2.732,0x815446,'cortinaMetal',0x9c5548)
  vano(g,detalle,W*.888,1.171,2.838,cal,'madera',0xd3885d)
  const x=W*.562
  localHundido(g,detalle,x,1.782,2.742,'abarrotes',0x527563)
  if(!detalle){
    box(x,3.068,.647,2.454,.087,1.414,0xb4aaa3,.113)
    panel(x-.996,1.616,.292,.342,2.676,0x70847c,'afiches')
    return
  }
  for(let i=-8;i<=8;i++)box(x+i*.147,3.124,.647,.048,.049,1.391,cal,.113)
  box(x,2.975,1.328,2.538,.073,.069,cal)
  garabato(g,W*.675,W*.796,1.74,0x734335)
  garabato(g,W*.297,W*.425,1.318,0x7d4134)
  cajaLuz(g,W*.241,1.994)
}

// Tres arcos rebajados. La hilada de imposta continúa en dovelas con
// clave saliente, salvo el vano central, cerrado con reja y cortina.
export function jambas(g,x,b,desde,fin,ancho,d=.181,n=7){
  for(const s of lados)for(let i=0;i<n;i++){
    const a=ancho+(i%2?.052:0),h=(fin-desde)/n
    g.box(x+s*(b+a)*.5,desde+h*(i+.5),d*.54,a,h-.013,d,tonosPiedra[(i+(s+1)*2)%5])
  }
}

function portadaArco(g,detalle,x,b,y,r,antepecho,c){
  const {box,panel,line,quad}=g
  const reja=antepecho>.491, alto=y-antepecho,centro=antepecho+alto/2
  if(!detalle){
    panel(x,centro,.054,b,alto,c,reja?'visillo':'madera')
    box(x,antepecho-.007,.131,b+.692,.157,.349,0xb4a18d)
    for(const s of lados)box(x+s*(b+.283)/2,centro,.066,.283,alto,.104,piedra)
    g.arch(x,y,.181,b*.5,r,.301,piedra,0x514034,14)
    return
  }
  jambas(g,x,b,antepecho,y,.302)
  for(let i=0;i<=6;i++){
    const t=i*Math.PI/7, clave=i===3, det=clave?.107:.027
    const k=(a,u,d)=>[x+Math.cos(a)*(b*.5+u),y+Math.sin(a)*(r+u),d]
    const a=t+.009,f=t+Math.PI/7-.009,w=.294+det,q=.215+det*.423
    quad(k(a,0,q),k(f,0,q),k(f,w,q),k(a,w,q),tonosPiedra[i%5])
    quad(k(a,w,q),k(f,w,q),k(f,w,.009),k(a,w,.009),0x877a69)
    if(clave)for(const h of [a,f])quad(k(h,0,q),k(h,w,q),k(h,w,.184),k(h,0,.184),0x7f6d60)
  }
  box(x,y,.113,b,.109,.113,nogal)
  for(let i=1;i<=4;i++){
    const a=i*Math.PI/5
    line(x,y,x+b*.5*Math.cos(a),y+r*Math.sin(a),.133,.052,nogal)
  }
  if(reja){
    for(let i=-2;i<=2;i++)box(x+b*i/5.12,centro,.192,.03,alto,.035,hierro)
    for(const s of lados)box(x,centro+s*.194*alto,.196,b,.039,.063,hierro)
  }else{
    box(x,centro,.106,.054,alto,.089,nogal)
    for(const s of lados)for(let j=0;j<2;j++)g.frame(x+b*.241*s,antepecho+alto*(j?.69:.193),.112,b*.367,alto*(j?.527:.29),0x745445,.039,.063)
  }
}

function tresPortadasPotosi(g,detalle){
  const {W,H,box,quad}=g, t=2.231, a=.194*W
  if(!detalle){
    zocalo(g,1.212,0x8a7a66)
    for(const [l,r] of [[0,W*.153-1.03],[W*.153+1.03,W*.847-1.03],[W*.847+1.03,W]])box((l+r)/2,1.318,.077,r-l,.117,.172,0x9f8e74)
    g.band(H-.053,.115,.179,0x8c7258)
    quad([a,H-.087,.024],[W,H-.087,.024],[W,H+t,.024],[a,H-.087,.024],0xb59873)
    quad([W,H,0],[W,H,-3.893],[W,H+t,0],[W,H,0],0x9f886a)
    g.line(a,H-.135,W,H+t-.027,.039,.119,0x945943)
    for(const x of [.154,.831])g.panel(W*x,.847,.052,1.41,1.372,0x5f4640,'madera')
  }
  portadaArco(g,detalle,W*.153,1.382,3.075,.373,.151,0xaa8172)
  portadaArco(g,detalle,W*.522,1.213,3.202,.397,1.373,0xe0a46d)
  portadaArco(g,detalle,W*.847,1.328,3.075,.39,.151,0x985942)
  const u=.702*W
  if(!detalle){
    g.panel(u,H+.521,.063,1.286,.921,0x725d56,'madera')
    box(u,H+.078,.159,1.451,.095,.26,piedra)
  }else{
    for(let i=-3;i<=3;i++)box(u+i*.183,H+.521,.111,.042,.947,.064,0x4e4237)
    cajaLuz(g,.292*W,2.291)
    box(.283*W,3.571,.102,.038,2.17,.056,0x665951)
    for(const p of [.047,.738])g.ring(p*W,3.34,.081,0,0,.087,0x715b35)
    for(let j=0;j<9;j++)desconchon(g,W*(.204+j*.089),H+.057,.533,.084+j*.113,.032,0xab8967,j>3)
    desconchon(g,.674*W,1.469,.531,1.389,.021,0xa99076)
  }
}


function relevoRojoPotosi(g,detalle){
  const {W,H,box,panel,line}=g
  const blanco=0xf4f1ea, carmin=0xa52337, gris=0x87878a
  const d=.876,a=W*.086,b=W*.727,x=a+b*.559,l=b*.124
  const y=3.409
  const patio=a+b
  if(!detalle){
    box(a+b/2,H/2,-4.446,b,H,8.821,0xae907a)
    for(const muro of [g.plano(a,-8.833,a,0),g.plano(patio,0,patio,-8.833)]){
      for(let i=0;i<3;i++)for(let j=0;j<5;j++){
        muro.panel(muro.W*(i+.5)/3,H*(j+.5)/5,.017,muro.W/3,H/5,0xd8c1a8,'ladrillo')
      }
      for(let i=0;i<3;i++)muro.box(1.333+i*3.253,H*.5,.042,.193,H,.062,0xb9ad99)
      for(const y of [3.347,7.089,9.922,12.797])muro.band(y,.209,.105,0xb6a78e)
    }
    panel(a+b/2,y*.492,.021,b-.467,y-.343,0xb9b0a8,'malla')
    for(const u of [a+.192,a+b*.534,patio-.192])box(u,y*.5,.129,.378,y,.566,0xb2aea3)
    box(a+b/2,y+.206,d*.457,b,.412,d*.957,gris)
    box(a+b*.283,H/2+y/2,d*.4,b*.568,H-y,d*.976,blanco)
    box(a+b*.068,H/2+y/2,d*.421,b*.137,H-y,d*.998,gris)
    box(a+b*.251,y+.615,d*.508,b*.501,1.232,d+.028,gris)
    box(a+b*.756,y+.644,d*.559,b*.512,1.282,d+.05,carmin)
    box(x,H/2+y/2,d*.578,l,H-y,d,carmin)
    box(a+b*.627,H/2+y/2,.391,.146,H-y,d+.136,blanco)
    box(patio-.066,H/2+y/2,.184,.126,H-y,.632,blanco)
    box(a+b/2,H-.182,.447,b+.143,.376,1.052,blanco)
    panel((patio+W)/2,1.568,.032,W-patio,3.135,0xd6a881,'ladrillo')
    panel(a/2,1.596,.033,a,3.186,0xb7806d,'porton')
    box(.298*W,2.814,.337,.079,2.852,.097,nogal)
  }
  for(let j=0;j<3;j++){
    const v=4.632+j*2.834
    const w=b*.231
    ventana(g,detalle,a+b*.254,v+1.221,w,2.449,0xd4d0c9,'espejo',d-.047,2)
    ventana(g,detalle,a+b*.772,v+1.084,w*1.132,2.206,plata,'espejo',.092,2)
    if(!detalle){
      box(a+b*.819,v+2.453,.463,b*.367,.688,1.051,blanco)
      box(a+b*.665,v+1.11,.453,b*.079,2.22,d+.132,blanco)
      if(j)box(a+b*.831,v+.387,.899,b*.231,.836,.144,blanco)
      box(a+b*.949,v-.019,.534,b*.106,.201,d,blanco)
    }else{
      for(const s of [-1,0,1])panel(a+b*.254,v+1.28+.54*s,d+.017,w,.034,plata)
      for(let k=0;k<4;k++)box(a+b*.952,v+.182*k+.17,.918,b*.109,.032,.049,hierro)
      box(patio-.061,v+.438,.918,.046,.967,.051,hierro)
    }
  }
  if(detalle){
    // El entramado blanco corre sólo sobre las dos fajas de color.
    for(const [lo,hi] of [[3.532,5.955],[6.393,8.773],[9.349,11.241],[12.638,11.96]]){
      line(x-l/2,lo,x+l/2,hi,d+.111,.042,cal)
      line(x+l/2,lo+.302,x-l/2,hi-.214,d+.117,.043,cal)
    }
    for(const s of lados)line(a+b*.501,y+.635+s*.629,patio,y+.644-s*.631,d+.119,.043,blanco)
    box(a+b*.501,H/2+y*.51,d+.187,.131,H-y,.078,blanco)
  }
  chapas(g,detalle,a,patio,3.078,.562,true)
  chapas(g,detalle,patio,W,2.742,.303,true)
}

function farmaciaSanMartin(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    zocalo(g,.403,0xb1aa9f)
    band(H-.888,.104,.186,0xe2cdab)
    band(H-.473,.762,.101,0xd7bea0)
    band(H-.058,.126,.211,0xc4a880)
  }
  const x=W*.527
  vano(g,detalle,W*.234,1.072,2.649,0x936c4f,'madera',0xcc8365)
  vano(g,detalle,x,2.049,3.024,0x633c2b,'madera',0xb86b54)
  localHundido(g,detalle,W*.827,.964,2.561,'botica',0x97948b)
  if(!detalle)return
  for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)g.frame(x+i*.278,.531+j*.727,.144,.214,.606,0x834938,.023,.033)
  for(const t of [.234,.527,.827]){
    const y=t===.527?3.372:3.017
    box(W*t,y,.073,.165,.124,.101,0x7f715d)
  }
  for(const s of lados)cajaLuz(g,W*.389+s*.203,1.934)
  const verde=0x167d68
  colgante(g,W*.883,4.517,.483,2.93,cal,(f,a,y,d)=>{
    letrasVerticales(f,'FARMACIA',a,y,d,2.865,.352,verde)
    f.panel(a+.303,y-.483,d,.139,.408,0xb53832)
    letrasVerticales(f,'TURNO',a+.303,y-.48,d+.014,.367,.103)
    f.box(a,y-1.598,d-.088,1.49,.326,.202,verde)
    f.label('SAN MARTÍN',a,y-1.598,d+.021,1.399,.236,cal)
  },.569)
  garabato(g,.088,W*.151,.864,0x926953)
  garabato(g,W*.663,W*.772,1.449,0x432f31)
  garabato(g,W*.892,W-.143,1.322,0xb65947)
  g.label('TE EXTRAÑO',W*.71,1.18,.075,.936,.198,0x563d39)
}

function menorPotosi(g,detalle){
  const {W}=g
  tejado(g,detalle,{d:.499,fondo:3.171,alto:1.469,tono:0x9b715d})
  vano(g,detalle,.316*W,1.263,2.041,0x735549,'cortinaMetal',0x916e53)
  if(!detalle){
    g.panel(.667*W,1.482,.023,.653*W,2.953,0xcbb792,'estuco')
    return
  }
  for(let i=0;i<10;i++){
    const t=i*2.436
    desconchon(g,W*(.62+.183*Math.sin(t)),.297+1.363*Math.abs(Math.cos(t)),.532+.433*g.r(),.344+.463*g.r(),.036+.0012*i,i%3?0xad9474:0x89a198)
  }
  cajaLuz(g,.534*W,1.469)
  garabato(g,W*.629,W*.873,1.147,0x75604b,.077)
}

function azulejos(g,x,y,d,b,h,color){
  const {panel}=g
  panel(x,y,d,b,h,color)
  const n=Math.round(b/.268),m=Math.round(h/.263)
  for(let i=1;i<n;i++)panel(x+b*(i/n-.5),y,d+.012,.013,h,0x6b7361)
  for(let i=1;i<m;i++)panel(x,y+h*(i/m-.5),d+.013,b,.013,0x6b7361)
}

function torreOpticaPotosi(g,detalle){
  const {W,H,box,band,panel,label}=g
  const metal=0x4f7648,tinta=0x175751,cristal=0x353636,sombra=0x312a29
  const d=.793,y=3.713,m=W*.477,n=W*.815,b=W*.341
  if(!detalle){
    box(W/2,H/2,-4.887,W,H,6.976,0xaba18c)
    box(W/2,(H+y)/2,-2.842,W,H-y,5.72,metal)
    for(const s of lados){
      const x=W*(.5+.459*s)
      box(x,y/2,-.726,.081*W,y,1.719,sombra)
      panel(x,y/2,.146,.081*W,y,0x62605c,'azulejos')
    }
    box(W/2,.236,-.704,W,.231,1.627,0xada091)
    for(let i=0;i<3;i++)panel(W*(.201+i*.301),2.014,-1.29,W*.297,3.348,0x787261,i===1?'optica':'cristal')
    band(y+.095,.193,1.218,0x335336,-.611)
    box(W*.156,y+(H-y)/2,d*.479,.274*W,H-y,d,metal)
    panel(W*.156,y+(H-y)/2,d,.262*W,H-y-.584,0x636361,'espejo')
    box(n,(H+y)/2,.217,.324*W,H-y,.555,metal)
    box(m,H-3.48,.377,.349*W,6.962,d+.092,tinta)
    box(m,y+.582,d,.318*W,1.175,.181,tinta)
    box(m,H-.133,.416,.362*W,.265,d+.215,tinta)
    box(W*.116,H+.528,-1.459,W*.227,1.201,3.186,metal)
    panel(W*.116,H+.474,.147,W*.173,.652,0x8b8b83,'visillo')
    for(const f of [.286,.655]){
      box(f*W,y+(H-y)/2,.283,.068*W,H-y,.73,metal)
    }
  }
  ventana(g,detalle,m,5.477,b*.476,1.634,bronce,'cristal',.027,2)
  for(let i=0;i<3;i++){
    const t=5.612+i*2.922
    ventana(g,detalle,n,t,.264*W,2.026,cristal,i===1?'cortina':'visillo',.515,2)
    if(i>0)ventana(g,detalle,m,t,.274*W,1.846,cristal,i===2?'visillo':'cortina',d+.049,2)
  }
  if(!detalle)return
  for(let i=-1;i<=1;i++)box(W*.154+i*.343,H-4.141,d+.072,.136,7.814,.138,metal)
  for(const t of [7.661,10.731,13.672])panel(.16*W,t,d+.029,.273*W,.068,metal)
  for(let i=0;i<3;i++)azulejos(g,m,[4.445,7.105,9.985][i],i?d+.038:d+.108,b*.923,i?1.062:1.229,tinta)
  azulejos(g,m,H-.574,d+.138,b,1.14,tinta)
  azulejos(g,n,H-.631,.512,.313*W,1.232,tinta)
  for(let i=-4;i<=4;i++)for(let j=0;j<=2;j++)panel(n+i*.268,4.054+j*2.921,.519,.024,.904,0x384f37)
  for(const a of [.296,.695]){
    box(W*a,1.955,-.129,.198,3.561,.463,0x4a4341)
    for(const t of [1.21,1.86,2.517,3.124])panel(W*a,t,.116,.201,.029,plata)
  }
  panel(W*.35,3.019,.164,.707,.273,0x212124)
  label('ÓPTICA',W*.35,3.025,.173,.64,.149,cal)
  for(const s of lados){
    const x=W*(.5+.312*s)
    box(x,.396,-.292,.243*W,.318,.546,0x918362)
    for(let i=-4;i<=4;i++){
      box(x+i*.176,1.258,.093,.029,2.055,.031,plata)
      g.line(x+i*.162,.466,x+i*.185,.833+g.r()*.211,-.123,.139,i%3?0x526437:0x64723b)
    }
    for(const y of [.618,1.972])box(x,y,.094,1.665,.045,.051,plata)
  }
  const a=W-.629
  panel(a,2.696,.27,1.169,.704,cal)
  panel(a,2.923,.278,1.164,.252,0xe0b23c)
  for(const [t,v,c] of [['LIBRERÍA',2.91,rojo],['PAPELERÍA',2.684,azul],['A · B · C',2.471,rojo]])label(t,a,v,.291,1.038,.17,c)
  colgante(g,W*.726,1.783,.243,1.38,0xe4ba6a,(f,x,t,d)=>letrasVerticales(f,'LIBRERÍA',x,t,d,1.332,.129,azul))
}

function estudiosPotosi(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,1.055,0xb1a49e,'cemento')
    box(W*.197,H/2,.135,W*.394,H,.274,0xbaa897)
    g.band(H-.086,.16,.371,0x847260)
    box(W*.688,3.419,.067,W*.618,.127,.139,0xa69a89)
  }
  for(const [a,b] of [[.133,1.927],[.313,.538],[.486,1.113],[.648,.537],[.846,1.913]]){
    const x=a*W,d=a<.394?.318:.034
    ventana(g,detalle,x,5.821,b,1.914,0xe9e4dc,'visillo',d,b>1.8?3:b>.634?2:1)
    if(a<.45||a>.54){
      ventana(g,detalle,x,1.953,b,1.631,0x81413a,'oficina',d,b>1.43?3:1)
      if(detalle){
        for(let i=-3;i<=3;i++)box(x,1.953+i*.229,d+.123,b,.031,.036,0x834b44)
        for(let i=-1;i<=1;i++)box(x+b*i*.322,1.953,d+.118,.041,1.637,.036,0x76554b)
      }
    }
    if(detalle)box(x,4.842,d+.091,b+.172,.107,.25,0xc6beb5)
  }
  localHundido(g,detalle,.486*W,1.186,2.866,'oficina',0xa59a83)
  if(!detalle)return
  for(const s of lados){
    const x=.505*W+s*.921
    panel(x,1.86,.36,.447,2.484,cal)
    letrasVerticales(g,s<0?'ESTUDIOS':'HORARIOS',x,1.862,.372,2.329,.326,0x936442)
  }
  garabato(g,W*.748,W*.942,.448,0x54413e)
  cajaLuz(g,W*.347,2.037,.376)
  for(let i=0;i<8;i++)desconchon(g,W*(.582+.049*i),3.164,.44,.254+.124*g.r(),.021,0xb0a49a)
}

export const desdeSucreOeste={veterinariaPotosi,aleroPotosi,tresPortadasPotosi,relevoRojoPotosi,farmaciaSanMartin,menorPotosi,torreOpticaPotosi,estudiosPotosi}
