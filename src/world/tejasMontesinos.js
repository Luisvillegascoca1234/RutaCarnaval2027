import { garabato,zocalo,vano } from './potosiNorteCasas'
import { puertaVieja,lados,cal,hierro } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { cajaLuz,tejado } from './potosiCasas'
import { rejas } from './edificiosPagador'
import { saliente } from './rodriguezPiezas'

const blanco=0xe4d9c8, rojo=0x894339, pardo=0x7d5041, oxido=0xb3845d
const barro=0xa07859, humo=0x6d6a60, chapa=0x979387
const cañoOscuro=0x473829, nogal=0x64372b

// La cumbrera larga se recompuso por tramos. Hay tejas con la boca
// al aire, dos parches de calamina y canes de distinta longitud.
function tejasRemendadas(g,detalle){
  const {W,H,r,box,panel}=g
  const paño=(a,b)=>g.plano(W*a,0,W*b,0)
  for(const [a,b,metal] of [[0,.221,.65],[.221,.775,0],[.775,1,0]]){
    const f=paño(a,b)
    tejado(f,detalle,{metal,d:.522,fondo:4.61,alto:1.553,tono:a<.35?0xad866a:0xc58c63,cano:0x795d46})
  }
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xe1d8c4,'estuco',4.828,3.646)
    zocalo(g,.526,0xb39985,'piedra',.019)
  }else{
    for(let i=.073;i<W;i+=.492){
      const largo=.421+r()*.373
      box(i,H-.147,largo*.5,.089,.135,largo,0x75523e,-.23)
      panel(i,H-.279,.037,.097,.162,0xb8a68f)
    }
    for(let i=0;i<54;i++){
      const x=r()*W,h=.039+r()*.176
      panel(x,.632+h*.37,.029,.034+r()*.142,h,i%2?0xb7a68e:0xc4b19c)
    }
    for(const [a,b] of [[.264,.396],[.646,.827]])garabato(g,a*W,b*W,1.573,0x87756c,.043)
    cajaLuz(g,W*.962,1.865,.036)
    g.line(.7,H-.02,8.247,H-.377,.167,.022,0x484235)
    g.line(8.247,H-.377,W-.15,H-.123,.167,.022,0x484235)
  }
  for(const [f,b] of [[.094,1.481],[.339,.558],[.813,1.324]]){
    const a=f*W,h=f===.339?1.162:1.385
    ventana(g,detalle,a,1.973,b,h,pardo,'visillo',.046,b>1?3:1)
    if(!detalle)continue
    if(b<1){
      g.grille(a,1.985,.163,b,h,.223,hierro)
      g.grille(a,.588,.112,.492,.414,.142,humo)
    }else{
      for(let j=-3;j<=3;j++)box(a,1.973+j*.183,.157,b,.039,.031,0xb79478)
      for(let j=-2;j<=2;j++)box(a+j*b*.168,1.973,.161,.031,h,.041,0xbea083)
    }
  }
  puertaVieja(g,detalle,W*.273,.947,2.573,0x875b48,.075)
  vano(g,detalle,W*.607,1.193,2.533,pardo,'madera',0xbf9876,.06)
}

function dosDintelesVerdes(g,detalle){
  const {W,H,panel,r}=g
  tejado(g,detalle,{metal:.263,d:.61,fondo:4.327,alto:1.461,tono:barro,cano:humo})
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0x476d60,'estuco',3.267,3.519)
    zocalo(g,.676,0x855c51,'cemento',.027)
    g.band(.863,.037,.073,blanco)
  }
  for(const [f,b] of [[.224,1.624],[.779,1.128]]){
    const a=f*W
    if(!detalle){
      panel(a,1.537,.037,b+.467,2.952,0xc79771,'piedra')
      g.box(a,3.037,.121,b+.671,.107,.229,cal)
      g.box(a,3.129,.137,b+.762,.072,.286,0xe3d6bd)
    }
    vano(g,detalle,a,b,2.571,pardo,'madera',0x9b5946,.078)
    if(detalle)for(const s of lados){
      panel(a+s*b*.236,1.561,.104,.107,.237,0xa8a193,'afiches')
    }
  }
  if(detalle){
    for(let i=0;i<36;i++){
      const a=W*(.409+.191*r()),y=.919+r()*1.537
      panel(a,y,.029,.046+.103*r(),.027+.123*r(),i%3?0xc5a58a:0xb98271)
    }
    for(const [a,b] of [[.41,.596],[.873,.988]])garabato(g,a*W,b*W,1.262,0xd5c8b7,.052)
  }
}

// Anuncio negro sobre un mástil. Un pequeño perfil de zorro ocupa la
// posición de la O. La cara opuesta es legible al venir desde La Paz.
function fox(f){
  const {W,panel,label,line}=f,y=4.772,c=0xc3633e,x=W/2
  panel(x,y,.016,W-.023,1.447,0x302521)
  f.frame(x,y,.021,W-.024,1.423,oxido,.019,.019)
  label('HUARI',x+.462,y+.511,.043,.897,.185,0xdd4334)
  label('BAR',x-.018,y+.151,.045,1.713,.389,c)
  label('F',x-.659,y-.18,.047,.516,.369,c)
  label('X',x+.668,y-.193,.047,.527,.393,c)
  label('TU BAR',x+.123,y-.525,.043,1.056,.143,cal)
  for(const s of lados){
    const trazo=[[0,-.353],[.139,-.243],[.267,-.229],[.296,-.027],[.109,-.124],[0,-.114]]
    for(let j=0;j<trazo.length-1;j++){
      const [a,b]=trazo[j],[u,v]=trazo[j+1]
      line(x+s*a,y+b,x+s*u,y+v,.064,.027,c)
    }
  }
  for(let j=0;j<3;j++){
    const a=.133+j*.204
    line(a,y+.65,a+.128,y+.405,.048,.033,oxido)
    line(a+.128,y+.405,a+.233,y+.581,.048,.033,oxido)
  }
}

function barFox(g,detalle){
  const {W,H,panel,box}=g
  const x=.082*W
  tejado(g,detalle,{metal:1,d:.768,fondo:4.02,alto:1.842,cano:chapa})
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xb48b60,'estuco',3.751,3.329)
    zocalo(g,.497,0x875749)
    panel(.5*W,1.511,.034,W-.298,2.907,0xc2a896,'piedra')
    for(const f of [.23,.781])box(f*W,3.054,.124,W*.382,.117,.245,0xb7926a)
    box(x,2.557,1.043,.07,4.89,.073,rojo)
    box(x,3.734,.733,.063,.857,.053,rojo,-.731)
    for(const f of [.293,.557,.898]){
      box(f*W,3.211,.304,.117,.184,.128,0xe2cfa2)
      box(f*W,3.316,.183,.147,.049,.342,hierro)
    }
  }else{
    saliente(g,x,4.772,2.089,1.465,0xbbac96,fox)
    for(let j=0;j<3;j++)box(W/2,3.017+j*.094,.151,W-.1,.023,.034,j%2?rojo:cañoOscuro)
    cajaLuz(g,W*.042,2.369,.062)
    const a=.453*W
    panel(a,1.698,.083,.857,1.824,0xe0c3a1,'gastronomia')
    panel(a,1.431,.11,.34,.932,rojo)
    panel(a,2.061,.112,.152,.452,rojo)
    panel(a,1.576,.119,.34,.331,cal)
    g.ring(a+.231,2.271,.126,0,0,.093,cal)
    g.ring(a+.231,2.271,.134,.04,.026,.029,hierro,5)
    g.grille(.626*W,.492,.183,.569,.549,.147,hierro)
  }
  for(const [f,b] of [[.215,1.179],[.857,1.058]])vano(g,detalle,W*f,b,2.569,pardo,'madera',0x783c36,.09)
  ventana(g,detalle,.627*W,1.831,.532,1.975,nogal,'visillo',.092,1)
  if(detalle)rejas(g,.627*W,1.831,.194,.532,1.98,hierro)
}
export const cubiertasDeMontesinos={barFox,dosDintelesVerdes,tejasRemendadas}
