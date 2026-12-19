import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, vano } from './potosiNorteCasas'
import { colgante, guarda, letrasVerticales, localHundido } from './potosiCasas'

const piedra=0xb3a188, nogalClaro=0x745144, maiz=0xe3bb55, verde=0x2e744c
const rojo=0xb73532, marfil=0xe7ddc7, azul=0x203859, olivo=0x8b8469

// El peto macizo y el intradós giran sobre la tienda de computación.
// Las dos alas de la casa prolongan la plataforma por el costado.
function balconEsquina(g,detalle,arriba){
  const {W,p,box,panel}=g
  const potosi=p.calle==='POTOSÍ'
  const y=arriba?9.845:6.548
  const b=p.ochava?W+.653:arriba?.763:.944
  const x=p.ochava?W/2:potosi?b/2:W-b/2
  const d=arriba?.929:.818
  if(!detalle){
    box(x,y,d/2,b,.191,d,piedra)
    box(x,y-.143,d*.432,b-.145,.137,d*.866,0xaa947b)
    box(x,y+.494,d-.113,b,.854,.221,piedra)
    panel(x,y+.494,d+.004,b,.852,0xe1c39b,'piedra')
    box(x,y+.949,d-.123,b+.044,.117,.297,olivo)
    if(!p.ochava){
      const u=potosi?b-.096:W-b+.096
      box(u,y+.494,d*.468,.176,.852,d*.945,piedra)
      box(u,y+.949,d*.468,.219,.121,d*.981,olivo)
    }
  }else if(arriba&&p.ochava){
    const u=W/2
    g.quad([u-.322,y+.284,d+.022],[u+.322,y+.284,d+.022],[u+.565,y+.79,d+.022],[u-.565,y+.79,d+.022],0xd3ae68)
    for(let j=-2;j<=2;j++)g.line(u+j*.103,y+.301,u+j*.196,y+.751,d+.029,.018,0xa58553)
  }
}

function fachadaSillares(g,detalle){
  const {W,H,p,panel,box,band}=g
  const potosi=p.calle==='POTOSÍ',ochava=p.ochava
  const n=ochava?1:potosi?7:3,alto=10.377
  if(!detalle){
    for(let j=0;j<4;j++){
      for(let i=0;i<n;i++){
        panel((i+.5)*W/n,(j+.5)*alto/4,.017,W/n,alto/4,0xd3c6af,'piedra')
      }
    }
    panel(W/2,(H+alto)/2,.017,W,H-alto,0xe5e0d5,'estuco')
    band(alto,.136,.19,olivo)
    band(H-.047,.083,.159,olivo)
    band(3.162,.069,.038,0x9b866d)
  }
  const vanos=ochava?[[.5,1.644]]:potosi?
    [[.069,1.783],[.208,1.797],[.341,1.726],[.46,1.312],[.568,1.072],[.681,1.232],[.833,1.482],[.929,2.166]]:
    [[.199,1.633],[.512,1.688],[.811,1.596]]
  for(const [i,[u,b]] of vanos.entries()){
    const x=u*W,vidrio=potosi&&!ochava&&i===6
    if(vidrio){
      if(!detalle){
        panel(x,7.417,.049,b,4.919,0x94948b,'azulejos')
        box(x,4.887,.124,b+.108,.098,.224,piedra)
        box(x,10.04,.313,b+.345,.578,.761,piedra)
      }else{
        for(let k=1;k<7;k++)panel(x+b*(k/7-.5),7.419,.066,.016,4.917,0xa69e88)
        for(let t=5.002;t<9.864;t+=.23)panel(x,t,.066,b,.016,0xa69e88)
      }
    }
    for(let j=0;j<3;j++){
      if(vidrio&&j<2)continue
      const y=[5.155,8.284,11.195][j],h=[1.186,1.027,.869][j]
      const marco=j===2?nogalClaro:nogal
      ventana(g,detalle,x,y,b,h,marco,j===2?'cristal':'visillo',.057,Math.round(b/.586))
      if(!detalle){
        box(x,y-h/2-.092,.092,b+.237,.119,.244,0xb0a48a)
        box(x,y+h/2+.085,.101,b+.229,.111,.195,piedra)
      }
    }
  }
  for(const arriba of [true,false])balconEsquina(g,detalle,arriba)
}

function globeSystem(g,detalle){
  const {W,box,panel,label}=g
  const x=W/2,b=1.818
  if(!detalle){
    panel(x,1.938,.042,W,2.362,marfil,'estuco')
    panel(x,1.475,.057,b,2.629,0xc7c7bc,'espejo')
    box(x,3.137,.421,W+.642,.118,1.009,0xbeb199)
    box(x,3.717,.115,1.679,.637,.183,rojo)
    return
  }
  g.frame(x,1.472,.142,b,2.635,0xc6c3b5,.057,.118)
  for(const y of [.758,2.236])box(x,y,.103,b,.049,.056,0xb4b4a9)
  box(x,1.489,.103,.046,2.648,.056,0xb4b4a9)
  label('GLOBE  SYSTEM',x,2.958,.081,1.922,.176,hierro)
  label('COMPUTADORAS',x,3.849,.223,1.512,.141,cal)
  label('GLOBE SYSTEM',x-.138,3.612,.228,1.193,.118,azul)
  g.ring(x+.59,3.625,.236,0,0,.144,azul)
  label('GS',x+.592,3.633,.249,.234,.093,cal)
  for(const s of lados){
    const u=x+1.333*s
    const palabras=s>0?['LG','acer','ASUS','RECARGA','DE','TONER']:['Canon','DELL','EPSON','Samsung','COPIAS','DVDs']
    palabras.forEach((t,j)=>label(t,u,2.633-j*.305,.079,.584,.188,[0xac3837,0x354e77,0x373339,0x285181,rojo,rojo][j]))
  }
}

function joyasDanna(g,detalle){
  const {W,box,panel,label}=g
  const a=.204*W,x=.51*W,k=.829*W
  if(!detalle){
    panel(W*.343,1.941,.039,W*.686,2.374,0xc33036,'estuco')
    panel(W*.843,1.941,.039,W*.314,2.374,0xe4dac0,'estuco')
    panel(a,1.784,.053,1.967,1.841,0x927463,'cortinaMetal')
    panel(k,1.833,.054,1.845,1.955,0xbead94,'celulares')
    box(.47*W,3.817,.099,2.363,1.226,.134,0xc1d1d2)
    box(W-.481,3.116,.312,.999,.108,.759,marfil)
  }
  localHundido(g,detalle,x,1.834,2.468,'optica',rojo,.16)
  if(!detalle)return
  for(let i=0;i<7;i++){
    const t=k+(i-3)*.27
    box(t,1.844,.106,.022,1.941,.042,hierro)
  }
  for(const y of [1.219,1.791,2.347])box(k,y,.106,1.842,.026,.047,hierro)
  for(const s of lados){
    if(s<0)letrasVerticales(g,'JOYERÍA',a+s*1.279,1.751,.079,1.877,.35,cal)
    letrasVerticales(g,'JOYERÍA',x+s*1.284,1.743,.082,1.948,.345,cal)
    for(let j=0;j<6;j++)box(x+s*(.817+.054*j),1.448,.212,.034,2.769,.058,0x872829)
  }
  letrasVerticales(g,'FOTOCOPIAS',W-.213,1.763,.069,1.987,.219,rojo)
  guarda(g,'JOYAS',a,2.933,.061,2.21,.241,cal,maiz)
  guarda(g,'Danna Hennessy',x,2.929,.06,2.842,.208,maiz,hierro)
  const t=.47*W
  g.frame(t,3.817,.207,2.324,1.21,rojo,.045,.048)
  label('Joyas',t+.62,4.214,.187,.884,.262,rojo)
  guarda(g,'Danna',t+.479,3.762,.189,1.256,.334,0xdda053,0x853924)
  for(const s of lados){
    const a=t-.611+.134*s
    g.ring(a,4.185,.193,0,0,.157,0xab885b)
    g.ring(a,4.129,.199,0,0,.122,0xe6c797)
    g.ring(a,3.846,.196,0,0,.224,s>0?cal:0x5088a9)
    for(const k of lados)g.line(a+.068*k,3.737,a+.078*k+.076*s,3.528,.194,.081,0xb6a180)
  }
}

// Dos talleres de orfebrería con letreros pintados a ambos lados de la
// puerta, una caja de escalera de pavés y un local de ropa deportiva.
function joyeriasParis(g,detalle){
  const {W,box,panel,label}=g
  const perla=W*.294,paris=W*.713,sport=W*.919
  if(!detalle){
    panel(W*.067,1.941,.042,.134*W,2.344,0xe9e1ce,'estuco')
    panel(W*.067,1.751,.066,1.981,1.984,0xebd4ae,'celulares')
    box(.481,3.118,.283,.997,.109,.704,marfil)
    panel(perla,1.914,.047,4.418,2.417,verde,'estuco')
    panel(paris,1.913,.047,3.942,2.413,rojo,'estuco')
    panel(W*.436,1.792,.058,1.961,1.945,0xb07055,'cortinaMetal')
    panel(W*.919,1.883,.045,3.916,2.431,0xead894,'estuco')
    box(sport,3.479,.122,2.956,1.118,.162,azul)
    box(perla,2.946,.106,1.763,.573,.184,0x205940)
    box(paris,3.49,.092,1.972,.792,.149,rojo)
  }
  for(const u of [.158,.563])vano(g,detalle,W*u,1.539,2.569,0x786652,'cortinaMetal',0x895c49,.067)
  for(const [x,b] of [[perla,1.646],[paris,1.59],[.815*W,1.23]])vano(g,detalle,x,b,2.554,nogal,'madera',0xb19b86,.068)
  localHundido(g,detalle,sport,2.544,2.746,'ropa',0x996837,.183)
  if(!detalle)return
  letrasVerticales(g,'FOTOCOPIAS',.243,1.728,.081,2.039,.226,rojo)
  for(let j=0;j<6;j++)box(W*.067,1.115+j*.27,.134,1.961,.022,.041,hierro)
  for(const s of lados)box(W*.067+s*.491,1.737,.136,.024,1.956,.047,hierro)
  label('JOYERÍA',perla,3.06,.217,1.411,.115,cal)
  label('PERLA',perla,2.854,.217,1.363,.189,0xe7d4a5)
  label('JOYERÍA',paris,3.654,.192,1.661,.212,cal)
  label('PARIS',paris,3.312,.192,1.182,.23,marfil)
  for(const s of lados){
    const u=perla+1.716*s,t=paris+1.47*s
    letrasVerticales(g,'JOYERÍA',perla+s*1.079,1.779,.093,2.042,.257,maiz)
    letrasVerticales(g,'JOYERÍA',paris+s*1.046,1.795,.086,1.927,.217,cal)
    const items=s>0?['Venta de','Aretes','para bebés','Anillos de','Promoción','Aros para','Matrimonio','Se compra','Oro']:['Venta de','Trofeos y','Medallas','Deportivas','Plaquetas','en Vidrio','y Peltre','Se compra','Plata']
    items.forEach((a,i)=>label(a,u,2.631-.217*i,.08,.836,.139,(i<3)===(s>0)?maiz:cal))
    g.ring(u,2.964,.08,.151,.094,.032,maiz)
    label('COMPRO',t,3.008,.086,.788,.114,cal)
    label('ORO',t,2.832,.086,.411,.114,cal)
    if(s>0)panel(t,1.747,.083,.673,1.881,0x728fc1,'afiches')
    else{
      g.ring(t,1.893,.087,.196,.133,.044,maiz)
      g.ring(t,1.625,.087,.153,.165,.041,maiz)
    }
  }
  for(let i=0;i<6;i++)box(.815*W-.527+.211*i,2.572,.148,.025,.331,.042,marfil)
  const u=sport-1.618,t=sport+1.616
  const items=['DEPORTIVOS','POLERAS','SUBLIMADOS','ESTAMPADOS','GORRAS','MALETINES','ACCESORIOS']
  items.forEach((a,i)=>label(a,u,2.671-i*.257,.076,.599,.112,[rojo,azul,hierro][i%3]))
  letrasVerticales(g,'BORDADOS',t,1.817,.072,2.077,.314,rojo)
  label('KADMIEL',sport+.216,3.735,.224,2.263,.251,0xb2d5ec)
  label('Poleras y cortos',sport-.461,3.371,.221,1.513,.102,cal)
  label('Ropa deportiva',sport-.439,3.167,.222,1.392,.094,cal)
  g.ring(sport-1.091,3.717,.241,0,0,.185,cal)
  g.ring(sport-1.091,3.717,.248,0,0,.087,hierro,5)
  for(let i=0;i<3;i++)panel(sport+.52+.302*i,3.226,.224,.165,.147,i===1?rojo:marfil)
  colgante(g,sport-1.429,4.686,1.369,.876,azul,(f,x,y,d)=>{
    f.label('KADMIEL',x,y+.147,d,1.202,.211,0x84bce3)
    f.label('DEPORTES',x,y-.157,d,1.055,.123,cal)
  })
}

function sillaresParis(g,detalle){
  fachadaSillares(g,detalle)
  if(g.p.ochava)globeSystem(g,detalle)
  else if(g.p.calle==='POTOSÍ')joyeriasParis(g,detalle)
  else joyasDanna(g,detalle)
}

export const esquinaParis={sillaresParis}
