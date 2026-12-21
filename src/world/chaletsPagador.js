import { ventana } from './carpinteria'
import { cal,lados,nogal,vano,garabato,zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { rejas } from './edificiosPagador'
import { puertaVieja } from './octubreNortePiezas'

const crema=0xe7d9c0, piedra=0xa5947c, vino=0x8d3733

// Las dos verjas comparten un portón a cada lado de la medianera.
// El jardín mantiene su profundidad aunque cambie el ancho de la acera.
function frenteJardin(g,detalle,a,b) {
  const {box,panel}=g
  const w=b-a,n=Math.max(1,Math.round(w/3.54)),paso=w/n
  if(!detalle) {
    box((a+b)/2,.216,-1.43,w,.299,2.818,0x907654)
    box((a+b)/2,.863,-.129,w,1.687,.232,piedra)
    g.mosaico((a+b)/2,.891,.016,w,1.663,0xb4a487,'piedra',2.698,1.438)
    box((a+b)/2,1.691,.01,w,.11,.317,0xa59887)
    for(let i=0;i<=n;i++){
      const x=a+.144+(w-.288)*i/n
      box(x,1.461,-.029,.278,2.793,.305,0xb09c79)
      box(x,2.883,.012,.412,.114,.453,piedra)
    }
  }
  for(let i=0;i<n;i++){
    const x=a+paso*(i+.5)
    if(!detalle) {
      box(x,1.919,-.859,paso+.019,1.422,1.071,0x41482e)
      for(let j=0;j<5;j++)box(x+paso*(j-2)/5,2.582+g.r()*.183,-.891,paso*.214,.373,.875,j%2?0x485233:0x5c603d)
    }else{
      rejas(g,x,2.231,.08,paso-.243,.947,0x8f4938)
      for(let j=0;j<44;j++){
        const u=x+(g.r()-.5)*paso,y=1.842+g.r()*.974,d=-.231-g.r()*.034
        g.line(u-.076,y-.146,u+.092,y,d,.057,j%3?0x666439:0x858151)
      }
    }
  }
  if(detalle){
    for(const f of [.043,.279,.76])garabato(g,a+f*w,a+Math.min(.979,f+.162)*w,.797,0x624943,.064)
    panel((a+b)/2,1.381,.074,.572,.173,0x9c8a77,'estuco')
  }
}

function accesoJardin(g,detalle,a,b) {
  const {box,panel,W}=g
  const x=(a+b)/2,w=b-a
  vano(g,detalle,x,w-.428,2.364,0x76392b,'metal',0xac5347)
  if(!detalle){
    for(const u of [a+.121,b-.121]){
      box(u,1.496,-.061,.247,2.894,.354,piedra)
      box(u,2.968,-.037,.361,.13,.417,0xb7a177)
    }
  }else{
    panel(x,2.429,.132,w-.343,.419,vino)
    g.grille(x,2.659,.148,w-.475,.422,.208,0x6a3931)
    box(x,1.301,.13,.043,2.394,.055,0x9e493f)
    garabato(g,x-w*.316,Math.min(W,x+w*.267),1.174,0xd2bdab,.15)
  }
}

function chaletChimenea(g,detalle){
  const {W,H,box,panel}=g
  const x=W*.556
  if(!detalle) {
    box(W/2,.119,-2.19,W,.111,4.314,0xb3997a)
    box(W*.453,H/2,-8.48,W*.906,H,9.059,0xd9997d)
    g.mosaico(W*.451,2.119,-3.933,W*.899,4.18,0xeabda2,'ladrillo',2.239,1.34)
    box(W*.455,5.851,-3.959,W*.892,H-4.114,.32,0xe1d6c1)
    box(.229*W,5.865,-3.586,.423*W,H-4.125,1.718,crema)
    box(.229*W,4.155,-3.398,.428*W,.183,2.076,piedra)
    box(.229*W,H-.027,-3.286,.449*W,.211,2.548,0x988060)
    box(.693*W,H-.107,-3.736,.518*W,.169,2.598,piedra)
    box(x,4.842,-3.652,1.719,9.688,1.749,0xbaa687)
    g.mosaico(x,4.873,-2.763,1.706,9.53,0xb9ab8e,'piedra',1.667,1.278)
    box(x,9.727,-3.59,1.881,.129,1.899,0xbfb5a1)
    for(const [k,b,d] of [[.226,.422,-2.681],[.676,.446,-3.757]]){
      for(let j=0;j<24;j++){
        panel(W*k,4.189+j*.139,d,b*W,.126,j%4?0xe1d9c4:0xd0c2a7)
        panel(W*k,4.128+j*.139,d+.015,b*W,.014,0x998e7b)
      }
    }
  }
  for(const [k,b] of [[.143,.099],[.336,.166],[.475,.08],[.677,.102],[.837,.105]]){
    ventana(g,detalle,k*W,5.963,b*W,1.495,0xd8d1c1,'visillo',k<.45?-2.61:-3.68,Math.ceil(b*W/.67))
  }
  for(const k of [.138,.461,.779])ventana(g,detalle,k*W,2.145,W*.139,1.566,cal,'visillo',-3.884,4)
  frenteJardin(g,detalle,0,.357*W)
  accesoJardin(g,detalle,W*.357,W*.431)
  frenteJardin(g,detalle,.431*W,.831*W)
  accesoJardin(g,detalle,.831*W,W)
}

// Hacia Villarroel la celosía es de piezas huecas, sobre el mismo
// basamento de sillares que continúa hacia el sur entre los portones.
function muroCalado(g,detalle,a,b){
  const {box,panel}=g
  const w=b-a,x=(a+b)/2
  if(!detalle){
    box(x,.701,-.14,w,1.376,.281,piedra)
    g.mosaico(x,.764,.013,w,1.271,0xab9a81,'piedra',2.488,1.392)
    box(x,1.838,-.111,w,.962,.172,0xb86249)
    g.mosaico(x,1.842,.023,w,.933,0xebad97,'ladrillo',2.657,1.521)
    box(x,2.883,-.098,w,.103,.511,0x964a32)
    box(x,2.651,-.911,w,.103,1.516,0x9c8267,-.267)
    for(let s=a+.11;s<b;s+=3.673)box(s,2.118,-.098,.185,1.464,.302,0xb45d45)
    return
  }
  for(let i=0;i<4;i++){
    for(let u=a+.115+.097*(i%2);u<b-.098;u+=.194){
      const y=2.357+.13*i
      g.quad([u-.092,y,.024],[u,y-.083,.024],[u+.092,y,.024],[u,y+.083,.024],0xc67750)
      panel(u,y,.032,.108,.083,0x492d21)
    }
  }
  for(let i=a+.32;i<b-.46;i+=3.416)garabato(g,i,Math.min(b-.102,i+1.472),.738,0x544338,.064)
}

function chaletVillarroel(g,detalle){
  const {W,H,box}=g
  // El cuerpo alto sale sobre la vidriera del estar. La chimenea queda
  // delante de la galería, entre dos paños de carpintería clara.
  const x=.589*W
  if(!detalle){
    box(W/2,.084,-2.092,W,.163,4.15,0x9b8157)
    box(W*.474,3.596,-8.503,W*.682,7.184,9.17,0xae7660)
    g.mosaico(W*.512,2.226,-3.887,W*.762,4.433,0xecbbac,'ladrillo',2.372,1.408)
    box(W*.657,5.794,-4.124,W*.512,3.026,1.432,crema)
    for(const k of [.447,.709,.847])box(W*k,5.653,-3.317,.482,2.737,.253,0x8f785e)
    box(W*.666,7.314,-3.324,W*.536,.288,1.899,vino)
    box(W*.67,7.169,-3.372,W*.546,.092,1.914,crema)
    box(W*.253,6.957,-5.618,W*.301,6.106,4.253,0xad7453)
    g.mosaico(W*.253,7.063,-3.478,W*.298,H-4.08,0xe8b49c,'ladrillo',2.369,1.182)
    box(W*.254,4.067,-3.794,W*.315,.254,1.584,0x8c5e45)
    box(W*.255,H-.118,-5.078,W*.339,.249,5.984,0x7d503c)
    box(W*.256,H-.234,-3.997,W*.332,.104,3.937,crema)
    box(x,4.951,-3.35,1.283,9.751,1.751,0x744838)
    box(x,9.878,-3.35,1.445,.133,1.871,0xb7a281)
    g.mosaico(x,5.922,-2.452,.994,7.712,0xbaa78a,'piedra',1.367,1.092)
    box(x,9.454,-2.439,.514,.473,.041,0x403829)
    // Marquesina de planchas de zinc bicolor sobre las ventanas bajas.
    for(let j=0;j<7;j++){
      box(W*(.439+.068*j),3.428,-3.064,W*.068,.094,2.485,j%2?0xbbb3a7:0xbb9142,.313)
    }
  }
  for(const k of [.505,.672,.789])ventana(g,detalle,k*W,5.551,W*.102,1.839,crema,'visillo',-3.299,4)
  ventana(g,detalle,W*.257,5.524,W*.241,2.176,0x764831,'oficina',-3.435,8)
  ventana(g,detalle,W*.248,8.609,W*.153,1.688,nogal,'visillo',-3.435,5)
  if(detalle){
    for(const s of lados)box(x+.511*s,5.863,-2.418,.095,7.622,.139,0x873528)
    for(const k of [.254,.501,.79])box(k*W,4.429,-3.193,W*.115,.102,.431,piedra)
  }
  // Retorno acristalado sobre la avenida. El quiebre de la manzana
  // deja un ángulo ligeramente abierto entre los dos alzados.
  const galeria=g.plano(W*.918,-3.376,W*.811,-15.609)
  if(!detalle){
    const b=galeria.W
    galeria.box(b/2,3.667,-.048,b,7.227,.098,0xd5b09a)
    galeria.mosaico(b/2,2.274,.027,b,4.252,0xe9baa8,'ladrillo',2.181,1.268)
    galeria.band(4.09,.293,.266,crema)
    galeria.band(7.304,.237,.618,vino)
    // Dos faldones de cubierta que comparten la arista del chaflán.
    const p=[W*.937,7.44,-2.452],r=[W*.581,8.898,-8.737]
    g.quad([W*.4,7.44,-2.452],p,r,[W*.4,8.898,-8.737],0xaa513a)
    g.quad(p,[W*.833,7.44,-15.624],[W*.501,8.898,-14.025],r,0xb95941)
    g.quad([W*.831,7.44,-15.624],[W*.441,7.223,-15.608],[W*.4,8.898,-8.737],r,0x984b3d)
    g.quad([W*.499,8.898,-14.025],[W*.831,7.44,-15.624],r,r,0x984b3d)
    for(let i=0;i<=4;i++)galeria.box(.132+i*(b-.264)/4,5.652,.119,.232,3,.258,0x87503c)
  }
  for(let i=0;i<4;i++)ventana(galeria,detalle,(i+.5)*galeria.W/4,5.601,galeria.W*.219,2.138,crema,'visillo',.082,4)
  muroCalado(g,detalle,0,W)
}

// El cerramiento gira hacia el paseo. La casa se genera una sola vez,
// desde Pagador, para que la medianera no tape las hojas de la esquina.
function retornoChalet(g,detalle){
  const {W,box}=g
  const x=.486*W,b=.237*W
  muroCalado(g,detalle,0,x-b/2)
  muroCalado(g,detalle,x+b/2,W)
  vano(g,detalle,x,b-.266,2.814,0x623c2d,'metal',0x99412d)
  if(!detalle){
    box(W/2,.08,-1.732,W,.155,3.431,0xae9170)
    box(W*.884,2.043,-6.731,W*.229,3.987,9.724,0xb48e79)
    box(W*.884,4.086,-4.815,W*.23,.172,7.584,0x9d493a,.215)
    for(const k of lados){
      box(x+k*b/2,1.545,-.057,.305,3.096,.522,0xb77659)
      box(x+k*.887,3.312,.129,2.448,.138,1.672,0x944125,-k*.227)
    }
    box(x,3.453,.058,b+.613,.119,1.619,0xbb6247,.296)
  }else{
    box(x,1.462,.156,.049,2.651,.087,0x673226)
    for(const k of lados)box(x+k*b*.324,3.087,.222,.08,.124,1.537,0x582e29)
    panelesPorton(g,x,b)
  }
}

function panelesPorton(g,x,b){
  for(const k of lados)for(let j=0;j<3;j++)
    g.frame(x+k*b*.233,.732+j*.833,.164,b*.371,.63,0x763425,.045,.036)
}

function rejaEntreChalets(g,detalle) {
  const {W,box}=g
  if(!detalle) {
    box(W*.5,1.643,-6.051,W,3.247,5.321,0x987765)
    box(W*.5,3.276,-4.354,W,.137,4.534,0xa2775d,.231)
    box(W*.717,3.504,-5.681,W*.56,2.414,3.897,0xaf967c)
  }
  accesoJardin(g,detalle,0,W*.456)
  muroCalado(g,detalle,W*.456,W)
  if(detalle)cajaLuz(g,W*.511,1.353,.127)
}

function azulejosGranates(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.656,.023,W,3.241,0xe6dbce,'baldosa',2.384,1.841)
    for(const y of [.516,2.931])g.band(y,.097,.058,vino)
    g.band(3.251,.378,.593,0x693534)
    box(W/2,4.976,.197,W,3.119,.393,0xd99774)
    g.band(H-.061,.127,.862,0x734438)
    for(const k of [.014,.691,.988])box(k*W,3.384,.491,.085,6.65,.101,0x584136)
  }
  for(const [k,b,c] of [[.16,.204,0x832f31],[.5,.147,0x9f6935],[.819,.256,0x692b2c]]){
    const x=k*W
    if(k===.819){
      vano(g,detalle,x,b*W,2.788,c,'metal',0x86493e,.083)
      if(detalle)for(let i=0;i<42;i++)panel(x+W*b*(i/42-.5),1.553,.148,.026,2.731,c)
    }else puertaVieja(g,detalle,x,W*b,2.824,c,.079,4)
    ventana(g,detalle,x,5.133,W*.209,1.56,0x764329,'cortina',.423,5)
  }
  if(detalle){
    garabato(g,.289*W,.416*W,.826,0x527689,.064)
    cajaLuz(g,.638*W,1.231,.083)
    for(const s of lados)box(W*(.5+.456*s),3.027,.284,.219,.145,.577,0x54342d)
  }
}

function tapiaChalets(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    zocalo(g,.49,0x90806d)
    g.mosaico(W/2,1.979,.012,W,3.8,0xbaac92,'estuco',3.713,3.454)
    box(W*.767,2.446,-4.212,.46*W,4.89,6.314,0xaa8566)
    const f=g.plano(W*.534,-6.794,W*.534,-.261)
    f.mosaico(f.W*.5,3.116,.044,f.W,5.483,0xb79269,'piedra',1.537,1.272)
    g.band(H-.146,.188,.228,0x978972)
    for(let i=0;i<38;i++)box(i*W/38,H+.114,.037,.048,.224,.038,0x4b4943,.227)
  }
  vano(g,detalle,W*.219,3.138,2.787,0x564037,'metal',0x534e4e)
  if(detalle){
    garabato(g,.578*W,.91*W,.846,0x486d69,.075)
    garabato(g,.069*W,.236*W,1.611,0xc5a99d,.127)
    cajaLuz(g,.417*W,1.532,.093)
    for(let j=0;j<3;j++)panel(W*.218,2.718+j*.071,.159,2.997,.029,0xa78d6c)
  }
}

export const chaletsPagador={chaletChimenea,chaletVillarroel,retornoChalet,rejaEntreChalets,azulejosGranates,tapiaChalets}
