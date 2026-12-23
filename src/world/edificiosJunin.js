import { ventana, balcon, alero } from './carpinteria'
import { pegada } from './cercosCalle'
import { banderola, plantaBaja } from './localesCentro'
import { miradorCurvo } from './edificiosOctubre'
import { rejas, seto } from './edificiosPagador'

const cal=0xf5efe0, arena=0xc8ae87, nogal=0x684636, hierro=0x333433, verde=0x176648
const lados=[-1,1], tricolor=[0xba272b,0xf4bd26,0x197044]

// El alzado de piedra dobla en la ochava. Los huecos superiores son
// más bajos y se repiten los pequeños óculos ciegos del costado.
function gestores(g,detalle){
  const {W,H,p,box,panel,band,label,ring}=g
  const b=W/Math.max(1,Math.round(W/4.163))
  const principal=p.calle==='6 DE OCTUBRE'&&!p.ochava
  if(!detalle){
    const n=Math.ceil(W/2.344)
    for(let i=0;i<n;i++)for(let j=0;j<5;j++)
      panel((i+.5)*W/n,(j+.5)*H/5,.004,W/n,H/5,0xe2c695,'piedra')
    band(.454,.793,.037,0x9c8466)
    band(3.751,.234,.121,arena)
    band(8.038,.091,.118,0xab8c65)
    band(H-.17,.288,.174,arena)
  }
  if(!principal)plantaBaja(g,detalle,p.locales,3.701)
  for(let i=0;i<W/b-.02;i++){
    const x=(i+.5)*b
    for(let j=0;j<2;j++) {
      const y=j?9.763:5.911
      ventana(g,detalle,x,y,b*.581,j?1.627:2.354,nogal,j?'cristal':'cortina',.025,4)
      if(!detalle) {
        box(x,y+(j?.996:1.338),.069,b*.642,.178,.168,arena)
        if(i>0 && !principal) {
          ring(x-b*.5,y,.037,.318,.318,.063,0x917957,17)
          ring(x-b*.5,y,.031,.014,.305,.012,0x938060)
        }
      }
    }
    if(principal){
      if(!detalle){
        panel(x,1.913,.028,b-.487,3.282,[0xbbb8a2,0x9b8362,0xc69e6c,0xb49f75][i%4],'estuco')
        panel(x,1.607,.036,b*.642,2.689,0xb8b4a7,'cochera')
      }else if(i>0)g.lamp(x-b/2,3.526,.146)
    }
  }
  if(principal&&detalle){
    const a=W*.68
    box(a,3.715,.106,W*.601,.762,.131,0xe8dfce)
    label('ASOCIACIÓN DE GESTORES 6 DE OCTUBRE',a,3.831,.189,W*.578,.288,0x1c426b)
    label('PAGUE SUS IMPUESTOS',a,3.523,.189,W*.372,.163,0x303435)
    banderola(g,W*.286,5.019,'LIBRERÍA','rojo',false,2.48)
    banderola(g,W*.182,4.725,'CINE','marino',true)
  }
}

function gata(g,detalle){
  const {W,H,p,panel,box,band}=g
  const n=Math.max(1,Math.round(W/3.27)),b=W/n
  plantaBaja(g,detalle,p.locales,3.579)
  alero(g,detalle,0x71503c)
  if(!detalle){
    band(.357,.491,.013,0x8e826e)
    for(let i=0;i<n;i++) {
      panel((i+.5)*b,5.695,.005,b,4.308,i%2?0xb19577:0xc3ac8d,'estuco')
      for(let j=0;j<=1;j++)box(i*b+.209+(.165*j),5.624,.037,.124,4.25,.074,0xb66c50)
    }
    band(7.515,.133,.128,0xb17055)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.532)
    ventana(g,detalle,x,5.252,1.356,2.477,nogal,'cortina',.054,2)
    balcon(g,detalle,x,3.997,1.951,0x847265,true,.584)
    if(detalle){
      for(const s of lados)for(let j=0;j<12;j++)
        panel(x+s*.811,4.12+.216*j,.063,.248+(j%2)*.106,.202,j%3?0xc67554:0xd18a65)
      box(x,6.719,.094,1.968,.264,.184,0xa56248)
      panel(x,6.721,.192,.28,.243,0xe4bc9c)
    }
  }
}

// Obra con puntales y tablas a la altura de Junín 553.
function encofrado(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle) {
    panel(W/2,H/2,.013,W,H,0x3b342c)
    for(const y of [3.492,6.544,H-.172])band(y,.512,.536,0xa29580)
    for(let i=.174;i<W;i+=5.363)box(i,H/2,.241,.372,H,.481,0x978970)
    for(let i=0;i<W;i+=1.167){
      const b=Math.min(1.167,W-i)
      const y=2.65+.173*Math.sin(i)
      panel(i+b/2,y*.5,.561,b,y,0xb09c7f,'metal')
    }
  }else{
    for(let i=.185;i<W-.2;i+=.573){
      const a=i+.094*Math.sin(i*3)
      for(let j=0;j<2;j++)box(a,5.012+3.176*j,.441,.091,3.2,.101,j?0x926841:0x69472f)
      if(i%2.6<.56)g.line(i,3.709,Math.min(W,i+2.68),6.495,.532,.087,0xad8451)
    }
    band(6.972,.21,.602,0x976943)
    // Una pegada reciente, otra comida por el sol y los restos de la vieja.
    pegada(g,W*.07,W*.07+2.1,.95,2,.58,[[0xd9d3c4,0x4d5a66],[0x8f3b36,0xe9e4d6,0xc9a58b]],{semilla:23,b:.46,h:.62,falta:.2,mezcla:true})
    pegada(g,W*.71,W*.71+1.5,1.15,1,.58,[[0x5f8fbb,0xeceae2,0xb9c9d8]],{semilla:37,b:.5,h:.7,falta:.1})
  }
}

function torreVerde(g,detalle) {
  const {W,H}=g
  plantaBaja(g,detalle)
  for(let f=0;f<8;f++) miradorCurvo(g,detalle,.08,W-.08,3.628+f*(H-3.628)/8,(H-3.628)/8,1.067,cal,'verde',.667)
}

// Tres edificios rodean la bocacalle de Potosí. La franja de vidrio
// curva de la universidad se extiende desde el cartel hasta la cornisa.
function upo(g,detalle){
  const {W,H,p,box,band,panel,quad,label,arch}=g
  const paños=Math.ceil(W/1.913)
  const rojo=0x9e4a34
  if(!detalle){
    for(let i=0;i<paños;i++)for(let j=0;j<13;j++)
      panel((i+.5)*W/paños,(j+.5)*H/13,.005,W/paños,H/13,0xf4e2db,'ladrillo')
    band(H-1.276,.247,.359,cal)
    band(H-.182,.247,.202,rojo)
    band(3.769,.304,.263,0xa7987e)
  }
  if(p.ochava){
    if(!detalle) {
      panel(W/2,1.84,.06,W*.731,3.419,0x977a66,'oficina')
      panel(W/2,4.968,.238,W,2.176,0x482932)
      panel(W*.305,4.691,.247,W*.388,1.14,0xd45748,'afiches')
      panel(W*.773,4.683,.247,W*.349,1.131,0x587598,'afiches')
    }else{
      label('UNIVERSIDAD PRIVADA DE ORURO',W/2,5.631,.254,W*.948,.254,0xfce9d4)
      g.ring(W/2,4.632,.27,.588,.608,.086,0xca9b52)
      label('UPO',W/2,4.652,.279,1.038,.354,cal)
      rejas(g,W/2,1.843,.098,W*.73,3.428,hierro)
    }
    const n=14
    const at=(i,y,d=0)=>[W*i/n,y,.098+d+.829*Math.sin(i*Math.PI/n)]
    for(let i=0;i<n;i++){
      if(!detalle){
        const c=[0x3e596b,0x385767,0x365467,0x365566,0x4f6166,0x827665]
        const k=i<6?i%3:i<9?3:i<12?4:5
        quad(at(i,6.06),at(i+1,6.06),at(i+1,H-1.381),at(i,H-1.381),c[k])
        for(const y of [6.06,H-1.38])
          quad(at(i,y),at(i+1,y),[(i+1)*W/n,y,.013],[i*W/n,y,.013],arena)
      }else box(...at(i,(6.06+H-1.381)/2,.027),.048,H-7.441,.056,0x292d30)
    }
    return
  }
  plantaBaja(g,detalle,p.locales,3.733)
  const n=p.calle==='JUNÍN'?3:2
  const b=W/n, alto=(H-5.262)/6
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(!detalle)box(i*b+.146,H/2,.161,.286,H,.321,rojo)
    for(let j=0;j<6;j++){
      const y=3.855+(j+.472)*alto
      const l=b*.73,h=alto*.539
      ventana(g,detalle,x,y,l,h,0x383336,'oficina',.039,Math.round(l/.85))
      if(!detalle) {
        if(j<5)panel(x,y+alto*.39,.027,l+.068,.48,cal)
        else arch(x,y+h/2,.168,l*.325,.65,.097,cal,0x3c4852)
      }
    }
  }
}

function proveedora(g,detalle){
  const {W,H,p,box,panel,band,quad,frame}=g
  const granate=0x643936
  const junin=p.calle==='JUNÍN'
  if(!detalle){
    const n=Math.ceil(W/1.953)
    for(let i=0;i<n;i++) for(let j=0;j<12;j++)
      panel((i+.5)*W/n,(j+.5)*H/12,.007,W/n,H/12,j<4?0xecd6c9:0xe7d6d8,'ladrillo')
    band(2.091,4.143,.014,granate)
    band(4.24,.327,.616,cal)
    band(4.836,.916,.572,granate)
    band(7.392,.288,.547,cal)
    band(H-.116,.189,.436,0xb6ad9e)
  }
  if(p.ochava){
    if(!detalle) {
      for(let i=0;i<4;i++)box(W/2,.177+i*.156,.519-i*.127,W*.86,.218,1.048-i*.235,cal)
      panel(W/2,2.316,.037,W*.779,3.442,0x775e48,'cristal')
      frame(W/2,2.313,.316,W*.787,3.413,cal,.188,.246)
      panel(W/2,6.261,.072,W*.77,1.772,0xffffff,'cristal')
    }else g.grille(W/2,1.884,.171,W*.75,2.441,.318,0xb9aa94)
  }else if(junin){
    const n=5,b=W/n
    for(let i=0;i<n;i++) {
      const x=(i+.5)*b
      if(!detalle){
        panel(x,1.788,.043,b*.763,2.389,0xceae99,'afiches')
        panel(x,3.62,.045,b*.763,.69,0x9f9785,'cristal')
      }else{
        frame(x,1.788,.143,b*.766,2.389,cal,.066)
        frame(x,3.62,.148,b*.771,.696,cal,.071)
      }
    }
  }else plantaBaja(g,detalle,p.locales,4.061)
  if(detalle&&(p.ochava||W>4)){
    const largo=p.ochava?W:Math.min(W,4.26)
    const origen=p.ochava||!junin?0:W-largo
    const a=(i,j)=>[origen+largo*i/12,5.469-.311*j-.27*Math.sin(i*Math.PI/12),.644+.163*Math.sin(i*Math.PI/12)]
    for(let j=0;j<3;j++)for(let i=0;i<12;i++)quad(a(i,j),a(i+1,j),a(i+1,j+1),a(i,j+1),tricolor[j])
  }
  const n=p.ochava?1:junin?6:3
  const b=W/n
  for(let i=0;i<n;i++){
    const x=b*(i+.5), vidrio=p.ochava||junin&&i===2
    if(!p.ochava)ventana(g,detalle,x,6.222,b*.691,1.453,0x6e4736,'cristal',.065,3)
    const h=(H-7.476)/6
    for(let j=0;j<6;j++){
      const y=7.46+(j+.5)*h
      if(!vidrio)ventana(g,detalle,x,y,b*.607,h*.504,0x594342,'visillo',.053,2)
      else if(!detalle){
        const m=p.ochava?4:3
        for(let k=0;k<m;k++)
          panel(i*b+(k+.5)*b/m,y,.506,b/m-.019,h-.017,0x9ab8d1,'espejo')
        box(x,y,.249,b,h,.478,0x3c495a)
      }else{
        panel(x,y,.528,b,.046,0x485b64)
        if(j%2===0)frame(x,y-.306,.548,.873,.866,0x253945,.056,.06)
      }
    }
  }
}

function casaPiedra(g,detalle){
  const {W,H,p,box,panel,label,band,arch}=g
  const piedra=0xb5aea0
  const n=p.ochava?1:Math.round(W/3.139),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++)for(let j=0;j<2;j++)panel((i+.5)*b,1.113+2.16*j,.005,b,2.165,0xe3ded6,'piedra')
    band(.381,.719,.122,piedra)
    band(4.445,.322,.229,piedra)
    band(4.626,.088,.281,cal)
    band(H-.227,.384,.173,0xe2d4b7)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(!detalle)box(x-b*.461,6.768,.081,.204,4.172,.174,0xe6dcc2)
    ventana(g,detalle,x,6.024,1.283,2.594,nogal,'cortina',.053,2)
    balcon(g,detalle,x,4.708,1.51,piedra,false,.321)
    if(p.ochava){
      if(!detalle){
        panel(x,1.78,.036,2.152,3.152,0xb19f94,'gastronomia')
        g.frame(x,1.792,.193,2.152,3.201,0x6d3a2b,.111,.16)
        box(x,3.843,.142,W*.914,1.103,.278,0x263a45)
        for(const s of lados)panel(x+s*1.397,1.766,.192,.527,1.765,0x293946)
      }else{
        label('SNACK   SALTEÑERÍA',x,4.098,.289,2.836,.177,0xf1d3a5)
        label('CASA DE PIEDRA',x,3.804,.293,3.022,.318,cal)
        label('SALTEÑAS   PUKAS',x,3.503,.291,1.794,.11,cal)
        for(const s of lados){
          const t=s>0?'PUKAS':'SALTEÑAS'
          for(let j=0;j<t.length;j++)label(t[j],x+s*1.397,2.466-j*1.48/(t.length-1),.213,.313,.157,cal)
        }
      }
    }else{
      const puerta=i===2
      const base=puerta?.139:1.278
      ventana(g,detalle,x,(base+3.326)*.5,puerta?1.339:1.06,3.324-base,nogal,puerta?'madera':'cortina',.026,2)
      if(!detalle)arch(x,3.337,.144,puerta?.713:.564,.611,.146,piedra,0x3e3530)
      else {
        rejas(g,x,2.281,.139,1.083,2.101)
        if(i===0 && p.calle==='JUNÍN')banderola(g,x,4.233,'CASA DE PIEDRA','rojo')
      }
    }
  }
}

function liceo(g,detalle){
  const {W,H,panel,box,band,label,quad}=g
  const n=6,b=W/n
  if(!detalle){
    for(let i=0;i<12;i++)for(let j=0;j<4;j++)panel((i+.5)*W/12,(j+.5)*H/4,.005,W/12,H/4,0xffecbc,'piedra')
    for(let i=0;i<=n;i++)box(.109+(W-.218)*i/n,H/2,.087,.194,H,.191,verde)
    band(.312,.505,.074,0x37584a)
    for(const y of [3.524,4.682,H-.361])band(y,y===3.524?.315:.14,.114,verde)
    band(H-.082,.175,.482,cal)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.894,b-.261,2.033,verde,'oficina',.048,4)
    if(i!==3){
      if(!detalle)box(x,2.054,.059,b,.126,.116,verde)
      ventana(g,detalle,x,2.719,b-.288,1.079,verde,'visillo',.031,3)
      if(detalle)rejas(g,x,2.718,.146,b-.28,1.116,cal)
      continue
    }
    if(!detalle){
      panel(x,1.724,.079,b-.229,3.297,0x262625)
      for(let j=0;j<14;j++){
        if(j===6||j===7)continue
        const a=x+(j-6.5)*(b-.22)/14
        panel(a,1.442,.093,(b-.22)/14-.039,2.438,j%2?0xb57947:0x956133)
      }
      panel(x,3.051,.091,b-.231,.415,0x606362,'cristal')
    }else{
      label('LICEO  ORURO',x,4.134,.104,b-.376,.471,0xb1ae9a)
      quad([x-.309,3.842,.156],[x+.309,3.842,.156],[x+.234,3.363,.156],[x,3.238,.156],0xccc6a8)
      quad([x-.309,3.842,.156],[x,3.238,.156],[x-.212,3.347,.156],[x-.309,3.842,.156],0xccc6a8)
      label('LO',x,3.564,.178,.398,.216,verde)
      panel(x-b*.869,2.738,.189,.436,.631,0xd1cec2,'afiches')
    }
  }
}

// La fachada del Ignacio León queda detrás de la malla. El cierre sigue
// en el lindero real para que el jugador no atraviese el jardín.
function ignacioLeon(g,detalle){
  const {W,H,p,box,panel,band,round,quad,label,line}=g
  const n=11,b=W/n,acceso=5
  const d=p.retiro, marco=0xb8b5af,barro=0xe4d1ad
  if(!detalle){
    band(.178,.123,d,0x77724f)
    band(H-.127,.223,.538,barro)
    band(H+.032,.07,.564,0x866249)
    const l=W*.291,r=W*.709
    for(const [a,f,y1,y2] of [[l,W*.432,0,.31],[W*.432,W/2,.31,.616],[W/2,W*.568,.616,.31],[W*.568,r,.31,0]]){
      quad([a,H,.207],[f,H,.207],[f,H+.463+y2,.207],[a,H+.463+y1,.207],cal)
      line(a,H+.463+y1,f,H+.463+y2,.237,.096,0x966e41)
    }
    for(let i=0;i<6;i++)box(W/2,.191+.121*i,1.517-.144*i,3.113,.206,2.778-.303*i,0xaca699)
    box(W/2,4.181,.79,b*1.478,.255,1.707,barro)
    panel(W/2,2.426,.069,b*.943,3.264,0xffdfcd,'madera')
    for(const s of lados)round(W/2+s*b*.573,.876,4.069,1.491,.18,barro)
  }else label('IL',W/2,H+.338,.257,.694,.436,0x453b2b)
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(!detalle){
      box(b*i+.097,H*.5,.085,.163,H,.168,barro)
      for(let j=0;j<7;j++)panel(x+(j-3)*.26,4.706,.085,.032,.998,0xc8bdad)
    }
    for(let j=0;j<2;j++){
      if(!j && i===acceso)continue
      ventana(g,detalle,x,2.788+3.755*j,b*.748,1.836,marco,'oficina',.122,4)
    }
    if(detalle){
      for(const s of lados)box(x+s*b*.486,1.234,d,.062,2.257,.052,hierro)
      if(i!==acceso){
        box(x,.267,d,b,.331,.174,0xa4998c)
        box(x,2.265,d,b,.061,.061,hierro)
        g.grille(x,1.337,d,b,1.799,.223,0x504d45)
        seto(g,x-b*.49,x+b*.49,d-.492,.742+.258*Math.sin(i*7))
      }else{
        g.grille(x,1.244,d,b,2.157,.25,hierro)
        box(x,1.237,d,.046,2.116,.06,hierro)
      }
    }
  }
}

export const edificiosJunin={gestores,gata,torreVerde,encofrado,upo,proveedora,casaPiedra,liceo,ignacioLeon}
