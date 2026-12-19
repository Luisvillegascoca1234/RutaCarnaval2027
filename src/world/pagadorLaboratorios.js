import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, nogal, lados, vano, zocalo } from './potosiNorteCasas'
import { cajero } from './octubreNortePiezas'

const ladrillo=0xb66449,rojo=0xc02d31,azul=0x285180,pino=0x318452,amarillo=0xf2c33c
const colores=[rojo,0xe08f2c,amarillo,pino,0x348aaf,azul]
const bronce=0x754337

function multicolor(g,t,x,y,d,b,h){
  for(const [i,l] of [...t].entries()){
    const u=x+b*((i+.5)/t.length-.5)
    g.label(l,u+.021,y-.027,d,b/t.length,h,hierro)
    g.label(l,u,y,d+.012,b/t.length,h,colores[i%6])
  }
}

// A pie se ven las dos alas de cada expositor y la serie de copias de
// distintos formatos. Los apoyos se sitúan dentro del ancho de ocupación.
function ampliaciones(g,x,c,d=.354,h=1.584){
  const {box,panel,label}=g
  const b=.684
  box(x,.22+h/2,d,b,h,.091,c)
  for(const s of lados)box(x+s*.271,.201,d,.04,.247,.086,hierro)
  for(const s of lados)for(let j=0;j<2;j++)
    panel(x+s*.158,.233+h*(.191+j*.34),d+.054,.293,h*.317,cal,'afiches')
  label('FOTO',x,h*.91+.237,d+.067,b*.767,h*.107,c===amarillo?hierro:cal)
}

function lechera(g,detalle){
  const {W,H,box,band,panel,label,ring}=g,x=W*.68
  const pil=0x5192c0,crema=0xe3cbab
  if(!detalle){
    zocalo(g,.884,0x8c4644,'baldosa')
    band(H-.097,.226,.359,crema)
    band(H-.296,.099,.237,cal)
    for(let j=0;j<6;j++)panel(W/2,1.118+j*.468,.019,W,.029,cal)
    band(3.514,.117,.134,crema)
    panel(x,2.168,.139,W*.481,4.112,pil)
    box(x,3.698,.265,W*.374,1.147,.261,pil)
    toldo(g,x,3.053,W*.416,pil,false,1.339)
    panel(W*.192,1.729,.094,W*.232,3.068,0xf4bc6d,'cortinaMetal')
    panel(W*.192,1.729,.1,W*.222,2.971,0xc68243)
    for(let j=0;j<22;j++)panel(W*.192,.287+j*.134,.106,W*.222,.024,0x996538)
    panel(W*.192,2.041,.112,W*.215,.449,0xeebb66)
    for(const f of [.138,.244])panel(W*f,1.006,.113,W*.091,.617,f<.2?pino:azul)
  }else{
    for(const [i,t] of ['LABORATORIO','DIGITAL','CARNETS','KODAK   AGFA','CANDY COLOR','GOLD    KONICA','20 MINUTOS'].entries()){
      const y=[2.984,2.696,2.401,2.036,1.559,1.019,.484][i]
      label(t,W*.192,y,.135,W*.206,.191,i===4?rojo:i===5?cal:azul)
    }
    for(let i=0;i<15;i++)ring(x+W*.416*(i-7)/15,2.596,1.351,0,0,W*.014,pil,10)
    for(const [f,y,d,b] of [[.61,3.644,.399,.091],[.495,1.846,.159,.041],[.846,1.873,.164,.046]]){
      ring(W*f,y,d,0,0,W*b*.487,cal)
      ring(W*f,y,d+.006,W*b*.787,W*b*.462,.036,cal)
      label('PIL',W*f,y,d+.018,W*b*1.564,W*b*.586,0x1f3551)
    }
    for(let i=0;i<6;i++)panel(W*.713+i*.236,3.676,.419,.218,.871,cal,'abarrotes')
    label('PIL',x,2.684,1.368,1.097,.239,cal)
    panel(W*.776,1.864,.316,.858,1.207,cal,'abarrotes')
    for(const [i,f] of [.475,.867,.946].entries()){
      const a=W*f,c=i?0x629033:0x39586f
      box(a,.57,.317,.631,.791,.492,c)
      for(const s of lados)box(a+.292*s,1.31,.375,.031,.804,.032,c)
      box(a,1.679,.375,.606,.041,.041,c)
      for(const s of lados)ring(a+s*.246,.234,.566,0,0,.098,hierro,8)
    }
  }
  vano(g,detalle,x,W*.255,2.698,azul,'abarrotes',0xffffff,.193)
}

function espaColor(g,detalle){
  const {W,H,box,band,panel,label}=g
  if(!detalle){
    zocalo(g,.827,0x827461)
    band(H-.083,.163,.388,ladrillo)
    band(H-.272,.187,.257,0xe1bea0)
    band(3.236,.179,.139,cal)
    for(let j=0;j<5;j++)panel(W/2,1.029+.475*j,.017,W,.038,cal)
    for(const [f,b] of [[.142,.167],[.382,.234],[.844,.156]]){
      panel(W*f,3.657,.026,W*b,.849,ladrillo)
      for(let j=-3;j<=3;j++)g.line(W*f+j*W*b*.167,3.229,W*f+j*W*b*.218,4.127,.051,.039,cal)
    }
    box(W*.382,3.573,.25,W*.329,1.294,.427,0xefe2c7)
    box(W*.142,3.213,.152,W*.153,.791,.233,0xefe4c9)
    panel(W*.844,2.955,.166,W*.169,.533,0x89634e,'madera')
    box(W*.582,1.056,.366,1.335,1.787,.582,0x375885)
    box(W*.582,1.993,.382,1.413,.087,.693,0x476786,.188)
  }else{
    label('LABORATORIO FOTOGRÁFICO',W*.382,4.036,.482,W*.291,.179,ladrillo)
    multicolor(g,'ESPACOLOR',W*.382,3.633,.483,W*.269,.505)
    label('FOTOCARNETS  AMPLIACIONES',W*.382,3.094,.487,W*.295,.147,ladrillo)
    label('ZOOM',W*.142,3.177,.282,W*.13,.362,pino)
    label('CENTRO FOTOGRÁFICO',W*.142,3.479,.282,W*.142,.11,bronce)
    for(let j=-5;j<=5;j++)panel(W*.582+j*.115,1.117,.663,.024,1.611,0x50799c)
    for(const f of [.042,.226,.521])ampliaciones(g,W*f,f<.05?pino:bronce)
    for(const [i,t] of [...'CARNETS'].entries())label(t,W*.473,2.262-i*.214,.174,.157,.174,rojo)
    banderola(g,W*.739,4.661,'FARMACIA','amarillo',true)
    banderola(g,W*.218,4.443,'ESPACOLOR','blanco',false,2.216)
    banderola(g,W*.218,3.682,'CANDY COLOR','oro',false,2.136)
    panel(W*.881,1.548,.174,.715,2.601,0x90644e,'madera')
  }
  for(const [f,b,m] of [[.142,.113,'madera'],[.382,.201,'afiches'],[.844,.148,'botica']])
    vano(g,detalle,W*f,W*b,2.642,nogal,m)
}

// La planta alta de Manaco continúa sobre Foto Espa. Las dos entradas de
// zapatos y el local de Stege comparten una sola losa con alero de chapa.
function manaco(g,detalle){
  const {W,H,band,box,panel,label}=g
  if(!detalle){
    zocalo(g,.719,0x9b9488,'cemento')
    band(H-.107,.159,.5,0x7b5d4e)
    band(H-.229,.091,.378,0xd4b797)
    panel(W*.708,2.261,.018,W*.581,4.049,0xdbbdac)
    box(W*.211,3.464,.097,W*.347,1.06,.169,rojo)
    box(W*.522,3.268,.162,W*.118,.967,.294,azul)
    panel(W*.522,1.498,.109,W*.1,2.749,azul,'cochera')
    panel(W*.768,3.639,.089,W*.191,1.163,0xf2e9d1)
    panel(W*.769,2.351,.128,W*.135,.746,0xcaae81,'cortinaMetal')
    for(const f of [.095,.327])panel(W*f,2.681,.127,W*.112,.358,0xa04f40,'cortinaMetal')
  }else{
    label('Manaco',W*.211,3.46,.212,W*.302,.683,cal)
    label('STEGE',W*.521,3.364,.328,W*.1,.324,cal)
    label('EMBUTIDOS',W*.521,3.023,.332,W*.082,.15,amarillo)
    label('FOTO',W*.727,3.898,.111,W*.088,.409,hierro)
    multicolor(g,'ESPA',W*.811,3.902,.121,W*.091,.42)
    multicolor(g,'FOTOGRAFÍA DIGITAL',W*.769,3.355,.122,W*.18,.233)
    for(const [i,t] of [...'COPIAR'].entries())label(t,W*.681,2.641-i*.293,.108,.262,.264,amarillo)
    for(const [i,t] of ['FOTOS','CARNET','REDUCCIÓN','AMPLIACIÓN','REVELADO','COPIADO'].entries())
      label(t,W*.854,2.533-i*.271,.108,.569,.149,colores[i])
    g.grille(W*.522,1.474,.184,W*.109,2.664,.196,hierro)
    banderola(g,W*.399,4.784,'MANACO','rojo',true)
    ampliaciones(g,W*.685,azul,.29,1.15)
    for(const f of [.095,.327]){
      panel(W*f,.501,.156,W*.106,.483,0xa05f37,'zapatos')
      for(let j=0;j<5;j++)panel(W*f,.294+j*.316,.179,W*.109,.044,0xa47551)
    }
  }
  for(const f of [.095,.327,.522,.777])ventana(g,detalle,W*f,5.622,W*.147,1.411,bronce,'visillo',.05,4)
  for(const [f,b,m] of [[.095,.112,'zapatos'],[.327,.112,'zapatos'],[.769,.137,'afiches'],[.923,.067,'madera']])
    vano(g,detalle,W*f,W*b,2.834,nogal,m)
}

function pisosLaboratorio(g,detalle,pisos,marco,c,vuelo=.21){
  const {W,H,box,band,panel}=g,h=(H-3.724)/pisos
  if(!detalle){
    zocalo(g,3.394,pisos===3?0x9b6252:0xb5927c,'baldosa')
    band(H-.101,.206,vuelo+.15,c)
    band(3.714,.185,vuelo+.116,c)
    for(const f of [.013,.5,.988])box(W*f,H/2+1.865,vuelo*.54,.183,H-3.531,vuelo+.036,c)
  }
  for(let i=0;i<pisos;i++){
    const y=3.714+(i+.5)*h
    if(!detalle)band(y+h*.436,.228,vuelo+.101,c)
    for(const f of [.258,.742]){
      const x=W*f,b=W*.392
      ventana(g,detalle,x,y,b,h*.631,marco,i?'visillo':'oficina',.053,4)
      if(detalle){
        panel(x,y-h*.185,.138,b,.059,marco)
        box(x,y-h*.355,.138,b+.243,.134,.358,c)
      }
    }
  }
}

function fujiPagador(g,detalle){
  const {W,box,panel,label}=g
  pisosLaboratorio(g,detalle,4,bronce,0xafa18e)
  if(!detalle){
    box(W*.24,3.164,.193,W*.429,1.225,.359,0x4f3439)
    panel(W*.16,3.413,.389,W*.237,.458,cal)
    panel(W*.726,2.966,.116,W*.425,.517,pino)
    box(W*.872,3.821,.204,W*.256,.913,.311,cal)
  }else{
    label('NET DANCE',W*.16,3.411,.41,W*.203,.182,rojo)
    for(const [i,t] of ['CLASES DE BAILE','REGUETÓN  HIP HOP','BREAK DANCE  CUMBIA'].entries())
      label(t,W*.242,3.056-i*.177,.396,W*.371,.136,i?amarillo:cal)
    label('FUJIFILM',W*.726,2.946,.139,W*.384,.332,rojo)
    label('ARTESANÍAS',W*.871,4.039,.384,W*.221,.188,azul)
    label('ARTE',W*.872,3.692,.384,W*.174,.293,bronce)
    banderola(g,W*.769,4.674,'FUJIFILM','verde',false,2.078)
    g.grille(W*.127,1.441,.192,W*.153,2.561,.181,0x7a6253)
    g.grille(W*.393,1.441,.192,W*.123,2.561,.181,0x7a6253)
    panel(W*.55,1.217,.253,.661,1.922,0xf0ddd6,'telas')
  }
  vano(g,detalle,W*.251,W*.397,2.68,nogal,'malla')
  vano(g,detalle,W*.724,W*.406,2.651,nogal,'abarrotes')
}

function ramColor(g,detalle){
  const {W,panel,box,label}=g
  const oro=0xeaaa29,bisa=0x254469
  pisosLaboratorio(g,detalle,4,0x914c38,0xd2967b,.287)
  if(!detalle){
    box(W*.397,3.327,.251,W*.726,1.332,.434,0xf1e1c2)
    box(W*.875,3.173,.162,W*.219,.916,.296,0x559564)
    panel(W*.874,3.055,.324,W*.207,.529,cal)
    panel(W*.63,1.495,.156,W*.217,2.718,bisa)
    panel(W*.627,1.217,.166,W*.166,2.024,oro)
    box(W*.629,2.426,.327,W*.186,.469,.439,oro)
  }else{
    label('LABORATORIO FOTOGRÁFICO',W*.372,3.796,.486,W*.576,.194,rojo)
    multicolor(g,'RAM COLOR',W*.357,3.34,.491,W*.584,.534)
    label('CALIDAD Y ECONOMÍA',W*.356,2.914,.488,W*.447,.163,azul)
    label('CONSULTORIO DENTAL',W*.873,3.47,.353,W*.204,.136,cal)
    label('VIRGEN DE GUADALUPE',W*.873,2.927,.346,W*.199,.122,pino)
    g.ring(W*.87,3.16,.339,.146,.112,.042,pino)
    label('CONSULTORIO',W*.732,5.455,.174,W*.36,.194,pino)
    label('DENTAL',W*.732,5.126,.174,W*.22,.183,pino)
    label('banco BISA',W*.628,2.432,.569,W*.174,.193,bisa)
    cajero(g,W*.628,1.174,.883,.223,bisa)
    banderola(g,W*.603,4.109,'CAJERO 24 HORAS','amarillo',false,1.669)
    banderola(g,W*.595,5.011,'RAM COLOR','oro',false,2.448)
    for(const [i,c] of [azul,rojo,0x84b738].entries())g.ring(W*.113+i*.313,2.355,.158,0,0,.157,c)
    for(const f of [.089,.443])ampliaciones(g,W*f,0x9ebb43,.314,1.793)
  }
  vano(g,detalle,W*.283,W*.427,2.611,nogal,'afiches')
  vano(g,detalle,W*.878,W*.148,2.578,nogal,'malla')
}

function fotoPlanet(g,detalle){
  const {W,box,panel,label}=g
  pisosLaboratorio(g,detalle,3,bronce,0xdebda4,.318)
  if(!detalle){
    box(W*.361,3.543,.257,W*.709,1.216,.437,0x2b9165)
    for(const s of lados)panel(W*.361,3.555+s*.466,.484,W*.703,.207,azul)
    panel(W*.856,2.959,.156,W*.254,.678,cal)
    g.ring(W*.856,2.929,.168,0,0,.262,0x3b8cb4)
    panel(W*.353,2.631,.16,W*.475,.375,0xb4984d,'cortinaMetal')
  }else{
    label('CENTRO FOTOGRÁFICO DIGITAL',W*.361,4.025,.51,W*.648,.153,cal)
    multicolor(g,'FOTOPLANET',W*.283,3.536,.506,W*.534,.414)
    label('CARNETS  RETROS  BANNERS',W*.361,3.09,.509,W*.656,.154,cal)
    panel(W*.629,3.529,.524,W*.137,.573,cal,'afiches')
    label('entel',W*.856,2.93,.195,.438,.158,cal)
    for(const f of [.069,.618])ampliaciones(g,W*f,pino,.321,f<.1?1.78:1.36)
  }
  vano(g,detalle,W*.35,W*.469,2.764,bronce,'afiches')
  vano(g,detalle,W*.853,W*.225,2.586,bronce,'madera')
}

function alvarez(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,.732,0x913937)
    g.band(H-.079,.151,.221,0x967c63)
    box(W*.31,3.283,.349,W*.551,1.281,.642,0x296989)
    panel(W*.31,3.579,.684,W*.507,.548,cal)
    panel(W*.815,1.722,.036,W*.341,3.136,amarillo)
  }else{
    label('FOTO ÁLVAREZ',W*.309,3.572,.699,W*.492,.309,azul)
    label('REVELADO DE ROLLOS',W*.308,3.143,.683,W*.471,.166,cal)
    for(let j=-2;j<3;j++)g.ring(W*.308+j*.41,2.89,.698,0,0,.151,j<0?rojo:cal,9)
    label('FOTO ARIES',W*.81,2.959,.077,W*.327,.238,rojo)
    for(const [i,t] of [...'FOTOS'].entries())label(t,W*.963,2.499-i*.296,.075,.196,.211,rojo)
    banderola(g,W*.607,3.644,'FOTO ARIES','oro',false,1.281)
    for(const f of [.09,.548,.908])ampliaciones(g,W*f,f<.5?azul:amarillo,.339,1.576)
  }
  vano(g,detalle,W*.321,W*.413,2.571,nogal,'afiches')
  vano(g,detalle,W*.796,W*.231,2.481,nogal,'libros')
}

export const laboratoriosPagador={lechera,espaColor,manaco,fujiPagador,ramColor,fotoPlanet,alvarez}
