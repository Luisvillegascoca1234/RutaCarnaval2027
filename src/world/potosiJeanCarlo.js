import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { colgante, letrasVerticales, guarda, localHundido } from './potosiCasas'

const rojo=0xac3336, azul=0x245682, amarillo=0xe3b153, verde=0x2e533f
const crema=0xeee5d6,tierra=0xc39271, madera=0x743d30, cobre=0x9f6441, perla=0xe1dfcc

function escaparate(g,x,y,d,b){
  const {box,panel,ring}=g
  panel(x,y,d,b,1.137,0x243232)
  g.frame(x,y,d+.091,b,1.133,0xc5c2b7,.042,.082)
  for(let j=0;j<3;j++){
    const h=y-.411+.347*j,n=Math.max(2,Math.round(b/.232))
    box(x,h,d+.057,b,.039,.098,0xa8b5b8)
    for(let i=0;i<n;i++)ring(x+b*((i+.5)/n-.5),h+.124,d+.011,.046,.074,.022,(i+j)%2?amarillo:perla)
  }
}

function joyasEsquina(g,detalle){
  const {W,box,panel,label}=g,x=.501*W
  localHundido(g,detalle,x,.62*W,2.815,'optica',0x82473b)
  if(!detalle){
    panel(x,3.556,.183,.746*W,.98,0x5294a6,'espejo')
    box(x,3.556,.087,.761*W,1.007,.173,0x847978)
    return
  }
  for(const s of lados){
    for(let i=0;i<4;i++)box(x+s*(.291*W+i*.03),1.548,.289,.021,2.764,.057,madera)
    const u=x+s*W*.421
    letrasVerticales(g,'JOYERÍA',u+.013,2.101,.034,1.956,.234,amarillo)
    letrasVerticales(g,'JOYERÍA',u,2.115,.048,1.954,.208,azul)
    label('COMPRO',u,.863,.054,.436,.094,rojo)
    label('ORO',u,.723,.058,.387,.124,rojo)
    escaparate(g,x+s*.734,1.023,.115,.363)
    for(let j=0;j<4;j++)g.ring(x+s*(.276+.199*j),3.398+j*.074,.223,.097,.124,.027,j%2?perla:amarillo)
  }
  guarda(g,'Joyas',x,3.786,.249,1.237,.237,rojo)
  label('ORO Y PLATA',x,3.51,.266,1.194,.118,perla)
  escaparate(g,x,.756,.089,1.025)
}

// Las dos joyerías del costado de Mier tienen cajas de luz de frente
// curvo. Las letras siguen una cara plana en el centro de la caja.
function rotuloCurvo(g,x,y,b,h,c,t,color){
  const {quad,label}=g
  const p=(k,s)=>[x+b*(k/12-.5),y+s*h/2,.066+.346*Math.sin(k*Math.PI/12)]
  for(let i=0;i<12;i++){
    quad(p(i,-1),p(i+1,-1),p(i+1,1),p(i,1),c)
    for(const s of lados){
      const q=k=>[p(k,s)[0],y+s*h/2,.019]
      quad(p(i,s),p(i+1,s),q(i+1),q(i),0x797268)
    }
  }
  label(t,x,y+.087,.424,.879*b,.187,color)
  label('ORO Y PLATA',x,y-.13,.431,.783*b,.106,color)
}

function plateriasMier(g,detalle){
  const {W,box,panel,label}=g
  const a=.137*W,b=.372*W,c=.601*W,x=W*.892
  if(!detalle){
    zocalo(g,.591,0x887768)
    panel(a,2.17,.023,.273*W,3.369,0xe1b845,'estuco')
    panel(.435*W,1.907,.024,.309*W,2.894,cal,'estuco')
    panel(W*.861,1.641,.026,W*.264,2.697,0xc28d75,'ladrillo')
    panel(c,1.934,.029,2.357,2.942,0x333a39)
  }
  vano(g,detalle,W*.042,.82,2.013,0x94552c,'madera',0xd49149)
  vano(g,detalle,a+.66,1.471,2.544,0x816437,'cortinaMetal',0x4285b4)
  localHundido(g,detalle,b,1.744,2.648,'optica',0x423934)
  vano(g,detalle,c,1.364,2.62,0x746f5d,'madera',cal)
  vano(g,detalle,.741*W,1.142,2.39,0x977650,'madera',0xe7c68d)
  localHundido(g,detalle,x,1.521,2.607,'optica',madera)
  if(!detalle)return
  box(W*.276,2.317,.134,.092,4.572,.143,0xa44536)
  label('JOYERÍA RELOJERÍA',a,3.339,.069,2.597,.201,azul)
  label('SANDY',a+.171,2.992,.079,1.625,.328,azul)
  for(const [i,t] of ['JOYERÍA','ORO Y PLATA','TROFEOS','MEDALLAS'].entries())letrasVerticales(g,t,a-.85+.199*i,1.641,.087,1.889,.128,i%2?azul:rojo)
  letrasVerticales(g,'JOYERÍA',a+1.622,1.617,.099,1.972,.174,rojo)
  panel(b,2.437,.136,1.681,.479,0xc1c2b9,'cortinaMetal')
  rotuloCurvo(g,b,3.013,1.867,.584,cal,'JOYERÍA BERRIOS',0x993b3a)
  rotuloCurvo(g,c,3.088,1.823,.696,verde,'CORONA DE ORO',amarillo)
  label('JOYERÍA',c,2.462,.136,1.181,.144,hierro)
  for(const s of lados){
    letrasVerticales(g,'JOYERÍA',b+s*1.146,1.701,.094,2.162,.306,rojo)
    letrasVerticales(g,'JOYERÍA',c+s*.914,1.656,.096,2.167,.269,amarillo)
    g.ring(c+s*.963,3.067,.097,.111,.112,.025,amarillo)
    for(let i=0;i<3;i++)g.line(c+s*.963,3.137,c+s*.963+(i-1)*.122,3.248,.103,.032,amarillo)
  }
  escaparate(g,b,.888,.113,1.314)
  escaparate(g,x,.817,.116,1.276)
  panel(x,2.237,.107,1.277,.778,0x642d26)
  for(const [i,t] of ['COMPRO','ORO'].entries())label(t,x,2.362-i*.295,.133,1.039,.207,amarillo)
  label('383',x,3.077,.053,.473,.162,cobre)
  g.lamp(.968*W,3.227,.355)
  garabato(g,W*.278,W*.316,1.231,0x766258,.061)
  for(let i=0;i<14;i++)desconchon(g,.645*W+g.r()*.279*W,3.273+g.r()*.914,.32,.24,.044,0xbbb099)
}

function articulos(g,x,y,d,b,ls){
  for(const [i,t] of ls.entries())g.label(t,x,y-.211*i,d,b,.124,[rojo,azul,verde,cobre,verde][i%5])
}

function jeanCarloPotosi(g,detalle){
  const {W,H,p}=g
  if(p.ochava||p.calle==='ADOLFO MIER'){
    if(!detalle){
      g.band(H-.089,.136,.217,perla)
      g.band(H-.312,.059,.117,0xcbbda3)
    }
    if(p.ochava)joyasEsquina(g,detalle)
    else plateriasMier(g,detalle)
    return
  }

  // Hundimiento progresivo frente al cruce. Termina contra el tramo
  // azul perpendicular. El cartel de Tigo mira directamente a Mier.
  const fondo=1.918,f=g.plano(0,0,W,-fondo),lado=g.plano(W,-fondo,W,0)
  const {panel,label,box}=f
  const x=W*.476,q=W*.858
  if(!detalle){
    f.panel(f.W/2,H/2,.014,f.W,H,0xd7c4a5,'estuco')
    f.band(H-.089,.136,.217,perla)
    f.band(H-.312,.059,.117,0xcbbda3)
    g.quad([0,H,0],[W,H,-fondo],[W,H,-7.074],[0,H,-7.074],0x918478)
    g.box(W*.5,H*.5,-4.613,W,H,4.821,0xb9a890)
    g.quad([0,.117,0],[W,.117,0],[W,.117,-fondo],[0,.117,0],0xc4b7a6)
    lado.panel(fondo*.5,H*.501,.037,fondo,H,0x345396,'estuco')
    panel(x,1.796,.029,4.109,3.271,cal,'estuco')
    panel(x,.329,.046,4.109,.324,rojo)
    panel(q,1.759,.041,2.109,3.225,0x454043)
  }
  localHundido(f,detalle,x,1.991,2.422,'ropa',0x724b3e)
  vano(f,detalle,q,1.447,2.463,0x777067,'cortinaMetal',0xddd6bf)
  if(!detalle)return
  lado.ring(fondo*.5,3.836,.088,0,0,.373,rojo,27)
  lado.label('Habla a',fondo*.21,3.157,.077,.625,.168,cal)
  lado.label('Bs 1',fondo*.295,2.681,.073,.941,.664,cal)
  lado.label('tigo',fondo*.5,1.536,.081,1.529,.591,cal)
  for(const s of lados){
    const u=x+s*1.579
    label('JEAN CARLO',u,3.009,.07,.916,.191,rojo)
    for(const [i,t] of [...'SPORT'].entries())guarda(f,t,u-.371+i*.185,2.771,.071,.155,.229,[rojo,azul,amarillo,verde,azul][i])
    articulos(f,u,2.329,.091,.871,s===1?['UNIFORMES','DEPORTIVOS','ROPA DE TRABAJO','CHAQUETAS','OVEROL','DEPORTIVOS']:['TODO EN DEPORTES','ESPECIALIDAD EN','INDUSTRIAL','ROPA TÉRMICA','POLAR Y NYLON','ELÁSTICOS'])
    letrasVerticales(f,'JOYERÍA',q+.931*s,1.558,.098,2.145,.182,cal)
  }
  label('JOYAS',q,3.044,.081,1.714,.286,cal)
  box(x,3.138,.367,1.863,.822,.713,0x938a79)
  panel(x,3.142,.736,1.778,.742,0xc6b69a,'estuco')
  label('SPORT',x,3.137,.753,1.618,.339,0xa2947c)
  panel(x,2.357,.247,1.935,.366,0xe3daca,'cortinaMetal')
  for(let i=0;i<16;i++)desconchon(f,W*.019+g.r()*W*.151,.521+.673*g.r(),.327,.156,.041,tierra)
}

// Ventana semicircular sobre los accesos consecutivos a Lucy Deporte
// y Palacio Textiles. El vidrio se divide en gajos desde un pivote.
function arcoLucy(g,detalle,x,b,h,color,material='cortinaMetal'){
  if(!detalle){
    g.arch(x,h+.132,.169,b*.511,b*.368,.043,color,0x354245)
    g.panel(x,h/2+.147,.067,b,h,material==='cortinaMetal'?0x4f90bf:0xbbaca2,material)
    for(const s of lados)g.box(x+s*b*.527,h*.5+.141,.092,.069,h,.188,color)
    return
  }
  for(let i=0;i<=8;i++){
    const a=i*Math.PI/8
    g.line(x,h+.154,x+b*.509*Math.cos(a),h+.147+b*.356*Math.sin(a),.183,.031,color)
  }
  g.box(x,h+.092,.116,b,.098,.124,color)
  g.box(x,h-.106,.088,b,.279,.089,0x665142)
  g.ring(x,h+.127,.186,0,0,.123,color)
}

function lucyDeporte(g,detalle){
  const {W,H,box,panel,label,band}=g
  const a=W*.168,b=W*.462,c=W*.689,t=W*.888
  if(!detalle){
    zocalo(g,.897,0x999384,'cemento')
    band(H-.075,.152,.171,cal)
    band(H-.421,.062,.087,perla)
    panel(a,2.079,.029,3.524,3.721,0x2465a2,'estuco')
    panel(a,.429,.036,4.656,.619,azul)
    panel(t,2.002,.033,2.273,3.157,0xede3ce,'estuco')
  }
  arcoLucy(g,detalle,a,1.483,2.425,azul)
  arcoLucy(g,detalle,b,1.553,2.502,0x49738c)
  arcoLucy(g,detalle,t,1.422,2.574,0x673d34,'telas')
  vano(g,detalle,c,2.332,2.706,0x705442,'cortinaMetal',0xb4a796)
  if(!detalle)return
  guarda(g,'LUCY DEPORTE',a,3.576,.069,3.211,.324,crema,amarillo)
  const lista=[['BANDEJAS EN','PELTRE','TROFEOS','MEDALLAS','NACIONALES','IMPORTADOS','GRABADOS','ARTÍCULOS','DEPORTIVOS'],['PLAQUETAS','EN VIDRIO','MADERA','CON ESTUCHES','COMPUTARIZADOS','VENTAS','POR MAYOR','Y MENOR']]
  for(const [i,col] of lista.entries())for(const [j,txt] of col.entries())label(txt,a+(i-.5)*2.539,2.89-j*.231,.09,.876,.153,[rojo,cal,amarillo,amarillo,cal][j%5])
  for(let i=0;i<3;i++)panel(c,.561+.479*i,.088,2.319,.239,[azul,0xb65c7a,amarillo][i])
  label('6025',c,2.682,.093,.534,.181,hierro)
  box(c,3.584,.316,2.725,1.219,.601,0x453536)
  panel(c,3.584,.625,2.672,1.151,0x422f34,'telas')
  panel(c,3.534,.637,1.558,.972,0x322326)
  label('Monte',c,3.737,.654,1.165,.246,crema)
  label('Carlo',c,3.386,.657,1.226,.247,crema)
  colgante(g,c-1.481,3.783,.982,1.58,0x322831,(f,x,y,d)=>{
    f.panel(x,y,d,.943,1.531,0x90575c,'ropa')
    f.label('MONTE CARLO',x,y-.617,d+.012,.901,.117,cal)
  })
  box(t,3.594,.214,1.556,.994,.427,0x176280)
  panel(t,3.55,.443,1.482,.91,0xafbfba,'telas')
  label('PALACIO TEXTILES',t,3.908,.459,1.419,.139,crema)
  garabato(g,a+1.987,b-1.081,1.469,rojo,.051)
  box(.371*W,3.784,.084,.188,.281,.148,0x877b67)
  for(let i=0;i<7;i++)g.ring(W*.385+i*.029,3.701+i*.084,.166,.128,.236,.009,hierro)
}
export const esquinaJeanCarlo={jeanCarloPotosi,lucyDeporte}
