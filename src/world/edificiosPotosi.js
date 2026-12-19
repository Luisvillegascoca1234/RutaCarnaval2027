import { alero, balcon, plantaCasa, ventana } from './carpinteria'
import { banderola, plantaBaja } from './localesCentro'
import { miradorCurvo } from './edificiosOctubre'

const cal=0xf3f0e5,marfil=0xefe1c1,bronce=0xbb8a49,vidrio=0x336758,
  ladrillo=0xc26c52,piedra=0xb7a689, cedro=0x6d4436, hierro=0x414441
const lados=[-1,1]

function anamar(g,detalle){
  const {W,H,panel,box,label,band}=g
  plantaBaja(g,detalle,g.p.locales,3.45)
  for(let piso=0;piso<2;piso++){
    const base=4.141+piso*3.076
    miradorCurvo(g,detalle,.13,W*.29,base-.47,3.075,.749,marfil,'espejo',.731)
    for(let i=0;i<2;i++)ventana(g,detalle,W*(.46+.348*i),base+1.26,W*.317,2.317,0xefc780,'espejo',.136,3)
  }
  if(!detalle){
    band(3.741,.718,.528,marfil)
    band(6.99,.231,.426,cal)
    band(H-.106,.242,.581,0x8a7770)
    panel(W/2,H-1.04,.046,W,1.737,0x554c46)
    for(let j=0;j<=5;j++)box(.133+(W-.266)*j/5,H-.989,.213,.277,1.92,.348,ladrillo)
    return
  }
  label('EDIFICIO ANAMAR',W*.506,3.784,.545,5.693,.38,cedro)
  for(const s of lados)g.railing(W/2+s*(W*.245+.563),.17,.889,W*.47-1.037,1.811,0xb6b0a1)
  for(let j=0;j<3;j++)box(W*.484,.146+j*.083,.433-j*.121,W*.366,.079,.767-j*.233,0x875949)
}

function salon(g,detalle) {
  const {W,H,p,box,band,arch,panel}=g
  const n=p.ejes,step=W/n
  plantaCasa(g,detalle,4.022)
  alero(g,detalle,p.moldura||marfil)
  if(!detalle) {
    band(.62,1.025,.013,0x958879)
    band(4.322,.203,.294,marfil)
    band(4.529,.081,.201,0xbca381)
    for(const s of lados)box(W*(.5+s*.485),H/2,.117,.319,H,.245,0xe6d5b7)
    arch(W/2,2.929,.206,1.154,.776,.209,0xcebb9e,0x57443a,12)
  } else if(p.rotulo)banderola(g,W*.296,4.688,p.rotulo,'negro')
  for(let i=0;i<n;i++) {
    const x=step*(i+.5), principal=Math.abs(x-W/2)<step*.98
    ventana(g,detalle,x,principal?6.1:6.717,1.388,principal?2.984:2.173,p.marco||cedro,'visillo')
    if(detalle){
      for(const s of lados)box(x+s*.838,6.771,.092,.138,2.773,.127,0xe5d0ad)
      box(x,8.124,.098,1.934,.157,.237,cal)
      if(!principal) {
        panel(x,5.117,.043,1.316,.654,0xe6d1b1)
        panel(x,5.121,.056,1.095,.456,p.color)
      }
    }
  }
  balcon(g,detalle,W/2,4.521,step*(n%2?1.048:1.747),marfil,false,.752)
}

function industriales(g,detalle){
  const {W,H,p,panel,band,w,box}=g
  const karaoke=p.estilo==='karaoke', rtx=p.estilo==='rtx'
  const piedraVista=p.estilo==='sillares'
  const base=rtx?3.675:3.486
  const pisos=Math.max(1,Math.round((H-base-.132)/3.176))
  const n=rtx?5:Math.max(1,Math.round(W/(karaoke?7.82:3.51)))
  const paso=W/n, alto=(H-base-.165)/pisos
  const marco=p.marco|| (karaoke?0x564e47:rtx?0x88543a:0x654737)
  if(!detalle) {
    if(piedraVista){
      const n=Math.ceil(W/3.56), m=Math.ceil(H/2.883)
      for(let j=0;j<n;j++) for(let i=0;i<m;i++)
        panel(W*(j+.5)/n,H*(i+.5)/m,.005,W/n,H/m,0xe0d0bb,'baldosa')
    }else if(karaoke) {
      panel(W/2,1.894,.011,W,3.689,0x9c7c6c,'azulejos')
      for(let i=0;i<7;i++)box(.17+(W-.34)*i/6,1.817,.19,.318,3.407,.459,0x966954)
    }
    band(base,.219,karaoke?.497:.218,p.color)
    band(H-.1,.177,.334,p.color)
  }
  if(p.locales.length)plantaBaja(g,detalle,p.locales,base)
  else plantaCasa(g,detalle,base)
  if(H-base<2.18)return
  for(let j=0;j<pisos;j++)for(let i=0;i<n;i++){
    const x=(i+.5)*paso,y=base+alto*(j+.532)
    const b=paso*(karaoke?.974:rtx?.749:.546)
    const h=alto*(karaoke?.356:rtx?.401:.486)
    ventana(g,detalle,x,y,b,h,marco,karaoke?'cristal':(i+w.seed)%3?'cortina':'visillo',.03,Math.max(2,Math.round(b/.84)))
    if(!detalle){
      if(rtx) {
        box(x-paso*.42,base+1.639,.078,.21,3.199,.198,0xca9a60)
        panel(x,base+3.26,.013,paso,.432,0xc19858)
      }
    }
  }
}

// Esquina de Adolfo Mier. Las hileras de ladrillo quedan vistas detrás
// de las cintas de hormigón. El chaflán sigue el mismo ritmo de pisos.
function ladrilloMier(g,detalle) {
  const {W,H,p,box,panel,band}=g
  const joyeria=p.estilo==='joyeria'
  plantaBaja(g,detalle)
  if(joyeria) {
    for(let i=0;i<4;i++)miradorCurvo(g,detalle,.08,W-.08,3.49+i*3.214,3.214,.684,ladrillo,'cortina',.618)
    return
  }
  const n=p.ochava?1:Math.max(1,Math.round(W/3.747))
  const b=W/n,h=(H-3.52)/4
  for(let j=0;j<4;j++) {
    if(!detalle)band(3.67+h*j,.537,.279,piedra)
    for(let i=0;i<n;i++) {
      const x=b*(i+.5),y=3.52+h*(j+.542)
      if(i!==0||n===1)ventana(g,detalle,x,y,b*.841,h*.749,0xbdbcb5,'cortina',.143,3)
      if(!detalle){
        panel(x,y,.01,b,h-.495,0xefd4c5,'ladrillo')
        box(x-b*.422,y,.089,.199,h-.468,.236,0x943e2f)
      }
    }
  }
  if(!detalle)band(3.529,.196,.66,0x9c9483)
}

function farmacia(g,detalle) {
  const {W,H,box,band,panel}=g
  plantaBaja(g,detalle)
  const c=0x878b8b
  if(!detalle) {
    band(3.636,.261,.562,c)
    for(let j=0;j<3;j++)panel(W/2,3.599+(j+.5)*(H-3.599)/3,.213,W*.893,(H-3.599)/3,0x9fc0d1,'espejo')
    for(let s of lados)box(W*(.5+s*.44),H/2+1.786,.261,W*.164,H-3.534,.64,c)
    box(W*.693,H*.5+1.892,.286,.881,H-3.39,.697,0xb32634)
    return
  }
  for(let j=1;j<6;j++)band(3.6+j*(H-3.6)/6,.048,.28,c)
  for(let i=0;i<4;i++)panel(W*(.23+.18*i),(H+3.6)/2,.241,.051,H-3.6,hierro)
  banderola(g,W*.372,3.589,'UNIÓN','blanco')
}

function vidrioMurguia(g,detalle) {
  const {W,H,p,box,panel,band,line}=g
  const base=6.425,h=(H-base)/5
  const n=p.ochava?1:Math.round(W/3.615), b=W/n
  if(!detalle) {
    band(base,.391,.534,cal)
    band(base-.264,.158,.399,bronce)
    band(H-.164,.324,.395,cal)
    panel(W/2,base*.5,.019,W,base,cal,'azulejos')
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5), continua=p.ochava||i%3===0
    if(!detalle) {
      box(x-b*.466,base+h*2.5,.243,.231,H-base,.534,0xe2ba75)
      box(x-b*.418,base+h*2.5,.249,.067,H-base,.574,cal)
      panel(x,4.833,.073,b*.862,2.382,0xc0e1ae,'verde')
      panel(x,1.659,.063,b*.902,3.177,0x94af99,'cristal')
    }else if(!p.ochava)g.railing(x,.131,.193,b*.94,2.944,cal)
    for(let j=0;j<5;j++) {
      const y=base+(j+.5)*h
      if(!detalle) {
        panel(x,y,.125,b*.92,h,0xb3e9c3,'verde')
        if(!continua) {
          box(x,y-h*.317,.203,b*.905,h*.343,.193,cal)
          box(x,y-h*.173,.322,b*.929,.168,.174,bronce)
        }
        if(p.ochava||!continua)box(x,y-h*.478,.245,b,.168,.43,cal)
      } else {
        panel(x,y,.146,.031,h,vidrio)
        panel(x,y+h*.22,.148,b*.901,.037,vidrio)
        if(!continua)for(const s of lados)line(x+s*b*.376,y-h*.441,x+s*b*.195,y-h*.169,.314,.101,bronce)
      }
    }
  }
  if(!p.ochava)return
  if(!detalle) {
    for(const s of lados){
      const a=W*(.5+s*.299)
      g.round(a,2.816,6.181,.428,.244,marfil,.189)
      g.round(a,5.869,6.091,.428,.218,bronce,.411)
    }
    g.arch(W/2,2.749,.844,1.058,.584,.19,marfil,bronce)
    box(W/2,2.912,.481,W,.167,.771,bronce)
  }else{
    g.grille(W/2,1.453,.342,W-.28,2.614,.358,cal)
    g.railing(W/2,.133,.353,W-.251,2.665,cal)
  }
}

function coca(g,detalle) {
  const {W,H,panel,band,label}=g
  if(!detalle) {
    band(H-.13,.22,.237,0xcf594a)
    band(H-.921,.192,.198,0xa92324)
    band(1.602,3.122,.026,0xb72829)
    for(let i=0;i<4;i++)panel(W/2,.743+i*.691,.034,W,.019,0x862e29)
  }else {
    label('Coca-Cola',W/2,1.831,.056,W*.861,.612,cal)
    g.line(W*.155,1.322,W*.844,1.526,.059,.081,cal)
  }
}

function joyas(g,detalle){
  const {W,H,panel,label,band}=g
  plantaBaja(g,detalle)
  if(!detalle) {
    band(H-.343,.266,.082,0x924c43)
    if(!g.p.ochava)panel(1.584,3.199,.146,1.32,1.611,0xcdb797,'afiches')
  }else if(!g.p.ochava) {
    label('COMPRO ORO',W*.52,3.491,.086,3.14,.284,0xa02824)
    label('Y PLATA',W*.52,3.109,.089,2.381,.237,0x2a4a76)
  }
}

export const edificiosPotosi={
  anamar, salon, karaoke:industriales,sillares:industriales,
  rtx:industriales,ladrilloMier,joyeria:ladrilloMier,union:farmacia,vidrioMurguia,coca,joyas,
}
