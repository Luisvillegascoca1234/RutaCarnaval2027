import {banderola} from './localesCentro'
import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'
import {abierto} from './centroObstaculos'
import { cespedVivo } from './jardinFachada'
import {ferbo,lanas} from './lanasVelasco'
export {abierto}

const cal=0xf3eee2, blanco=0xe8e7df, gris=0x8d8982, metal=0x464441, nogal=0x653e32
const rojo=0xb34738, azul=0x254269, verde=0x2d594a
const lados=[-1,1]

function ventanasAzules(g,detalle){
  const {W,H,box,panel,band,arch,quad}=g
  if(!detalle){
    band(.594,.939,.061,0x938375)
    band(H-.283,.478,.343,0xba755a)
    band(H-.066,.102,.409,cal)
    quad([W*.32,H,.111],[W*.68,H,.111],[W*.5,H+1.053,.111],[W*.5,H+1.053,.111],0xb56a50)
    for(const k of lados){
      g.line(W*(.5+k*.186),H,W*.5,H+1.065,.162,.096,nogal)
      g.ring(W*.5,H+.37,.159,.165,.228,.038,0xc9ac71)
    }
  }else for(let i=0;i<20;i++)panel(W*(i+.5)/20,H-.293,.38,.108,.081,0x874e39)
  for(let i=0;i<5;i++){
    const x=W*(.1+.2*i), b=i===2?1.699:i===0||i===4?2.167:1.247
    const puerta=i===2, y=3.576
    if(!detalle){
      panel(x,puerta?1.957:2.42,.07,b,puerta?3.225:2.312,0xa5a9b7,puerta?'madera':'cortina')
      arch(x,y,.159,b/2,.227,.119,cal,0x363941)
      if(puerta)for(let j=0;j<3;j++)box(x,.154+j*.105,.249,b+.32,.122,.698-j*.146,gris)
      else box(x,1.205,.117,b+.281,.146,.279,gris)
    }else{
      g.frame(x,puerta?1.963:2.416,.162,b,puerta?3.211:2.289,azul)
      panel(x,2.931,.18,b,.098,azul)
      if(puerta)panel(x-b*.221,2.61,.189,.369,.278,blanco)
      else rejas(g,x,2.428,.183,b,2.327,azul)
    }
  }
}

// Tendido de lona sobre una mesa de mercadería. El faldón tiene dos
// caídas distintas y se pliega alrededor de la esquina del bastidor.
function tenderete(g,x,b,i,color){
  const {panel,box,quad}=g
  const l=x-b*.5,f=x+b*.5, d=1.12, h=2.094+.051*Math.sin(i)
  for(const a of [l,f])box(a,1.133,d,.038,2.021,.041,metal)
  box(x,.696,.568,b,.092,.873,0x67412c)
  box(x,.382,.443,b-.069,.588,.724,0x79684a)
  panel(x,.397,.842,b-.06,.593,0xc6c6b9,i%2?'telas':'lona')
  panel(x,1.271,.201,b-.147,1.527,0xf4ede1,i%2?'ropa':'telas')
  for(let j=0;j<5;j++){
    const a=l+b*j/5,q=a+b/5
    const y=h-.097*Math.sin(j*.574)
    quad([a,2.386,.042],[q,2.386,.042],[q,y,d],[a,y,d],color)
    quad([a,y,d],[q,y,d],[q,y-.244+.098*Math.sin(j+i),d+.08],[a,y-.263,d+.078],color)
    for(const s of [0,1])box(a+b*.092,.769+s*.132,.586,b*.183,.115,.533,[0x36588c,0xb4483a,0xc29548,0x8aa763,0xf4eedb][(i+j+s)%5])
  }
}

function feriaCalamina(g,detalle){
  const {W,H,box,panel,band,label}=g
  const n=Math.ceil(W/1.124),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++){
      const x=b*(i+.5),h=H-.123+.086*Math.sin(i*2)
      panel(x,h/2+.111,.039,b,h,i%3?0xc0c1b6:0xd7d7cc,'metal')
      box(x-b*.493,h/2+.111,.074,.058,h,.038,gris)
    }
    band(2.647,.08,.117,gris)
    box(W/2,H-.042,-3.582,W,.159,7.334,0x948877)
    box(W*.417,H+.673,-3.472,W*.79,.136,5.621,0x918578,-.183)
    panel(W*.903,1.283,.088,1.57,2.28,cal)
    panel(W*.903,1.34,.118,1.327,.77,0xb4b3a9,'repuestos')
    box(W*.903,.967,.273,1.358,.08,.564,gris)
  }else{
    label('RELOJERÍA',W*.903,2.096,.142,1.449,.313,0x943a38)
    for(let i=0;i<10;i++)tenderete(g,W*(.053+i*.066),W*.058,i,[0xece4d6,0x394d70,0x926a5f,0xa19aa2][i%4])
    for(let j=0;j<3;j++)panel(W*(.713+j*.022),1.981,.09,.672,.463,cal,'afiches')
  }
}

function transito(g,detalle){
  const {W,H,band,panel,box,quad,arch,label}=g
  const marco=0xefe7d6, verde=0x457757, b=W/7
  if(!detalle){
    band(.664,1.04,.021,0x79796d)
    for(const y of [4.028,H-.412,H-.127])band(y,.152,.234,marco)
    for(let i=0;i<7;i++){
      const x=b*(i+.5)
      if(i===3)continue
      for(const y of [2.171,5.861]){
        panel(x,y,.087,b*.534,1.854,marco,'visillo')
        g.frame(x,y,.143,b*.544,1.862,marco,.079)
        panel(x,y,.152,.074,1.799,verde)
        panel(x,y+.18,.156,b*.572,.079,verde)
      }
    }
    const x=W*.5
    box(x,H/2,.18,b*1.519,H,.572,marco)
    panel(x,1.893,.506,b*1.164,3.534,0x503a2c,'porton')
    arch(x,3.61,.642,b*.584,.654,.181,marco,0x45352a)
    quad([x-b,H,.495],[x+b,H,.495],[x,H+1.57,.495],[x,H+1.57,.495],marco)
    for(const s of lados){
      g.line(x+s*b,H,x,H+1.57,.539,.194,verde)
      box(x+s*b*.744,3.878,.453,.277,H,.428,cal)
    }
  }else{
    g.ring(W/2,5.721,.539,.588,.759,.093,0xb38e47)
    g.ring(W/2,5.72,.542,.061,.071,.529,verde)
    label('TRÁNSITO',W/2,7.248,.546,b*1.236,.382,verde)
    label('ORURO',W/2,4.53,.546,b*.677,.277,verde)
    for(let i=0;i<23;i++)box((i+.5)*W/23,H-.327,.251,.141,.147,.159,verde)
  }
}

// Algunos quioscos están cerrados incluso en las vistas de día. Los
// abiertos se alinean por número y dejan huecos frente a los árboles.
function quioscos(g,detalle){
  const {W,H,p,box,band,panel,label,quad}=g
  const n=p.numero,b=W/n, chapa=0x1c5686
  if(!detalle){
    box(W/2,H-.077,-1.3,W,.107,4.13,0xc1afa1,.056)
    band(H-.192,.143,.564,0x9e988a)
    if(p.quiosco){
      box(W/2,H+1.147,-3.913,W-.101,3.185,2.042,0xf1e7cd)
      box(W/2,H+2.739,-3.73,W,.112,3.231,0x887968,.161)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b, id=i+p.inicio
    const abiertoHoy=abierto(p,i)
    const c=[0x275d95,0x2366a0,0x235283,0x3c759e,0x235c85][id%5]
    if(!detalle){
      box(x,H/2,.034,b-.021,H-.132,.151,chapa)
      panel(x,1.349,.125,b-.117,2.384,abiertoHoy?0xe6d7c6:c,abiertoHoy?(p.instrumentos?'madera':id%3?'abarrotes':'ropa'):'cortinaMetal')
      panel(x,H-.432,.126,b-.056,.535,c,'metal')
      if(p.quiosco)panel(x,H+1.201,-2.871,b*.532,1.557,0xad9b85,'madera')
      box(x-b/2+.021,H/2,.161,.06,H-.06,.144,chapa)
      if(abiertoHoy){
        const lona=[0xe7e0d7,0x4a608b,0xa34d3c,0x29669b,0x8c6050][id%5]
        box(x,.448,.406,b*.828,.664,.631,c)
        panel(x,.486,.729,b*.806,.491,0xeaeaea,id%2?'lona':'telas')
        box(x,.805,.418,b*.914,.086,.863,nogal)
        quad([x-b/2,2.581,.217],[x-b/2,2.257,1.103],[x+b/2,2.257,1.103],[x+b/2,2.581,.217],lona)
        box(x,2.128,1.078,b,.28,.094,lona)
      }
    }else{
      if(id%3!==1)label(String(id),x,H-.429,.144,.44,.176,cal)
      if(!abiertoHoy){
        panel(x,.206,.159,.437,.094,0x3c3534)
        box(x,.236,.195,.152,.199,.062,0x9c7f43)
        continue
      }
      if(p.instrumentos){
        for(let j=0;j<3;j++){
          const a=x+(j-1)*b*.277
          g.round(a,.84,1.353,.334,.237,j===1?0x9c572b:0xd1a571)
          for(const h of [.862,1.339])g.round(a,h,h+.042,.334,.252,metal)
          for(const k of lados)box(a+.133*k,1.076,.49,.027,.497,.047,cal)
          g.ring(a,1.515,.303,.119,.182,.07,0xb57847)
          g.ring(a,1.715,.303,.09,.114,.062,0xbe8456)
          box(a,1.916,.27,.078,.422,.051,0xa47348)
        }
      }else{
        panel(x,1.773,.245,b*.771,.842,cal,p.quiosco?'afiches':id%2?'repuestos':'ropa')
        if(p.quiosco&&id===11) {
          panel(x,2.109,1.142,b,.409,cal)
          label('MEDICINA NATURAL',x,2.188,1.156,b*.93,.157,0x39865d)
          label('SUMAJ JAMPY',x,2.027,1.156,b*.741,.136,nogal)
        }
        for(let j=0;j<6;j++){
          const col=[0xc79f4a,0xb5312f,0x326042,0xb79975,0xa64869,0x758197][(id+j)%6]
          box(x+(j-2.5)*b*.134,.994,.573,b*.101,.274+.051*Math.cos(j*2),.336,col)
        }
      }
    }
  }
}

// Alojamiento Ferrocarril. Ocho ventanas altas, paso axial con arco
// rebajado y jardín cercado dividido en dos por el acceso al patio.
function ferrocarril(g,detalle){
  const {W,H,box,band,panel,arch,quad}=g
  const alto=H>6,n=alto?8:2,b=W/n, centro=4, tinta=0x90b5a7
  if(!detalle){
    for(let i=0;i<n;i++)panel((i+.5)*b,.673,.032,b,1.089,0xb2ad9e,'piedra')
    band(4.034,.143,.158,blanco)
    band(H-.115,.187,.252,tinta)
    quad([0,.149,0],[W,.149,0],[W,.149,3.327],[0,.149,3.327],0xaaa08e)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,ingreso=alto&&i===centro
    const a=ingreso?b*.429:b*.266
    if(!detalle){
      box(x-b*.477,2.499,.107,.21,3.068,.212,blanco)
      for(const k of lados)box(x+k*(a+.111),1.456,.176,.222,2.661,.27,blanco)
      panel(x,1.453,.083,2*a,2.651,ingreso?0x332a23:0xccb8ac,ingreso?'porton':i%3===0?'ropa':'cortinaMetal')
      arch(x,2.774,.254,a,.889,.228,blanco,ingreso?0x4b3e35:0x726459)
      if(alto){
        arch(x,5.399,.213,b*.331,1.219,.178,blanco,0x6f5641)
        panel(x,5.084,.068,b*.654,.691,0xb1a195,'visillo')
        box(x,4.677,.161,b*.791,.145,.29,cal)
        for(let k=-2;k<=2;k++)box(x+k*b*.144,5.56,.206,.078,1.568-.134*k*k,.092,nogal)
      }
      if(ingreso){
        panel(x,1.488,.117,a*1.364,2.778,0xb99a73,'estuco')
        panel(x+.061,1.437,.132,a*.914,2.363,0x7a5b43,'madera')
        panel(x+.143,1.591,.149,a*.559,1.967,0xdedcc3,'cemento')
        quad([x-a,.152,.163],[x+a,.152,.163],[x+.486,.704,.163],[x-.497,.704,.163],0x9d8062)
      }
    }else{
      if(ingreso)banderola(g,x-b*.458,5.031,'ALOJAMIENTO FERROCARRIL','marino',false,2.201)
      else for(let j=0;j<7;j++){
        const t=j*Math.PI/6
        g.line(x,2.779,x+a*Math.cos(t),2.779+.894*Math.sin(t),.182,.039,nogal)
      }
      if(!alto||i===centro)continue
      const color=0x526047
      box(x,.236,2.206,b,.194,1.985,0x758248)
      cespedVivo(g,x-b/2,x+b/2,3.17,1.22,.333,0x758248)
      for(const d of [1.147,3.242]){
        box(x,.224,d,b,.19,.149,gris)
        for(const h of [.516,.844])box(x,h,d,b,.043,.037,color)
        for(let k=0;k<14;k++){
          const X=x+b*((k+.5)/14-.5)
          box(X,.657,d,.027,.744,.037,color)
          if(k%2)g.ring(X-.105,.817,d,.096,.101,.016,color,8)
        }
      }
      if(i===1||i===5){
        // Bola podada sobre un pie corto.
        g.planta('recortado',[[x,.33,2.26]],[.82,1.55,.8],{especie:'ligustro',pie:.5})
      }
    }
  }
}

export const edificiosEstacion={ventanasAzules,feriaCalamina,transito,ferbo,lanas,quioscos,ferrocarril}
