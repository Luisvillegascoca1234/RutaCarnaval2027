import { ventana, balcon } from './carpinteria'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const tinta=0x4e4236, gris=0xa59983, ocre=0xc8ad82, rojo=0x983b31
const crema=0xddcfb3, oliva=0x7a935d, carbon=0x33343a

function casitaDelMedidor(g,detalle){
  const {W,H,box,panel,band}=g
  const a=.286*W,x=.852*W
  if(!detalle){
    zocalo(g,.814,0xe2d9c9,'estuco')
    band(H-.118,.186,.186,cal)
    band(H-.813,.116,.199,crema)
    band(H-.437,.602,.022,0xebe5d7)
    box(a,3.103,.119,2.481,.123,.269,cal)
    box(x,2.991,.118,1.556,.151,.219,cal)
    panel(x,1.524,.117,.902,2.682,0x5b463e,'madera')
  }else{
    g.grille(a,1.557,.185,2.272,2.886,.16,hierro)
    for(let j=0;j<=14;j++)box(a+(j-7)*.167,1.556,.214,.024,2.881,.033,hierro)
    for(const s of lados)box(a+s*1.19,1.563,.084,.111,2.969,.175,cal)
    panel(x-.094,1.728,.131,.317,.61,0xb7acc3,'afiches')
    for(const h of [.863,1.479])cajaLuz(g,W*.646,h)
    box(W*.646,2.306,.094,.035,1.281,.057,0x8d6940)
    box(W*.764,2.968,.094,1.541,.053,.057,0xa37b45)
    for(const s of lados)box(x+s*.579,1.551,.083,.204,2.948,.168,cal)
    g.line(.113,4.17,W-.083,4.111,.241,.023,carbon)
  }
  vano(g,detalle,a,2.193,2.813,tinta,'malla',0x837468)
}

// Una persiana a medio subir y la mesa de material a la altura del
// umbral. La pintura ondulada casi se ha perdido en la parte baja.
function tallerDeLaMesita(g,detalle){
  const {W,H,band,box,panel,quad}=g
  const x=.635*W,b=.338*W
  if(!detalle){
    g.mosaico(W/2,H*.5,.009,W,H,0xf1e9e0,'estuco',2.343,2.629)
    band(H-.121,.191,.182,cal)
    band(H-.813,.117,.218,crema)
    const l=t=>.821+.658*Math.cos(t*5.817)
    for(let i=0;i<13;i++){
      const a=i/13,c=(i+1)/13
      quad([a*W,.14,.017],[c*W,.14,.017],[c*W,l(c),.017],[a*W,l(a),.017],0xc8c8a7)
      quad([a*W,l(a)+2.495,.018],[c*W,l(c)+2.495,.018],[c*W,4.017,.018],[a*W,4.017,.018],0xd1d9bb)
    }
    box(x,1.469,.034,b,2.684,.051,0x342a22)
    panel(x-.187,1.208,.064,b*.727,1.947,0x7a6f65,'ferreteria')
    panel(x,2.653,.111,b,.467,0xe2e3db,'cortinaMetal')
    box(x+.374*b,1.236,.152,b*.223,2.15,.096,0xb0a38c)
    box(x-.358,.914,.479,1.181,.097,.702,cal)
    for(const s of lados)for(const d of [.192,.764])box(x-.358+s*.516,.5,d,.069,.781,.082,cal)
    box(x+.438,.387,.298,.367,.496,.395,rojo)
  }else{
    for(let i=0;i<13;i++){
      const p=j=>[W*.449+.142*j,3.552+.071*Math.cos(j*1.252)+.177*Math.cos(j*.347)]
      g.line(...p(i),...p(i+1),.049,.053,oliva)
    }
    g.ring(.557*W,3.768,.052,0,0,.059,oliva)
    for(let j=0;j<7;j++)box(x-.814+.147*j,.968,.501,.107,.036,.297,j%2?gris:ocre)
    for(let j=-1;j<=1;j++)panel(x+.428,.367+.114*j,.512,.342,.076,0x65281f)
    garabato(g,.824*W,.993*W,1.734,0x707267,.041)
    garabato(g,.238*W,.427*W,1.014,0xae8c60,.048)
    g.line(.146,H-.916,W-.039,H-.778,.173,.026,carbon)
  }
  puertaVieja(g,detalle,W*.164,1.346,2.639,0x7f4641,.061)
}

function balconDeLaRejaCorrediza(g,detalle){
  const {W,H,box,panel,band}=g
  const a=.211*W,x=.723*W,color=0x963d33
  tejado(g,detalle,{d:.334,alto:.748,tono:0x9b8066})
  if(!detalle){
    g.mosaico(W/2,H*.5,.011,W,H,0xe6ddcb,'estuco',3.202,2.324)
    zocalo(g,.721,0xb6a384)
    band(.929,.101,.14,crema)
    for(const [y,d] of [[H-.087,.367],[H-.268,.264],[H-.415,.176],[7.351,.097]])band(y,.117,d,crema)
    panel(a,2.176,.077,1.31,2.238,0xac8680,'madera')
    box(a,1.02,.098,1.428,.166,.236,crema)
    box(x,1.811,.084,2.074,3.354,.135,0x5d392d)
    panel(x,1.784,.171,1.944,3.101,0x755149,'madera')
  }else{
    for(let j=0;j<25;j++)box((j+.5)*W/25,H-.247,.232,.119,.169,.177,0x94795e)
    panel(a,2.168,.156,1.266,.069,0x704332)
    box(a,2.171,.119,.046,2.131,.098,0x885441)
    g.grille(x,1.799,.229,2.077,3.228,.217,color)
    for(let i=-5;i<=5;i++)box(x+.203*i,1.794,.257,.037,3.276,.041,0x874039)
    g.frame(x,1.782,.186,2.109,3.327,0x987359,.07,.082)
    g.lamp(W-.241,3.407,.894)
    box(W-.241,3.611,.117,.129,.599,.196,carbon)
    g.line(.035,7.213,W-.051,7.169,.128,.026,hierro)
  }
  const centro=W*.476,w=.839*W
  balcon(g,detalle,centro,4.426,w,0x9c907a,false,.769)
  for(const f of [.213,.686]){
    const u=W*f
    ventana(g,detalle,u,5.871,1.217,2.625,0x92896b,'visillo',.054,2)
    if(!detalle)box(u,7.245,.104,1.601,.144,.296,crema)
    else for(let i=0;i<6;i++)panel(u,4.794+i*.412,.15,1.192,.051,0xadac9c)
  }
  if(detalle)for(let i=-3;i<=3;i++){
    const u=centro+.137*i*w
    box(u,4.199,.359,.129,.303,.631,tinta)
    box(u,4.311,.493,.159,.125,.614,gris)
  }
}
export const fachadasDelTaller={casitaDelMedidor,tallerDeLaMesita,balconDeLaRejaCorrediza}
