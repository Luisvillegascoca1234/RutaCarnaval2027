import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana, balcon } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz, contraventana } from './potosiCasas'
import { lajas, prohibido } from './rodriguezPiezas'

const cedro=0x693e31, caoba=0x6b3228, gris=0x928778, vino=0x853b33
const marino=0x264b78, rojo=0xbc3133

// En el frente de Comercial Maldonado el escalón de los paños de
// vidrio sube en el eje opuesto en cada piso. El último queda al ras.
function comercialMaldonado(g,detalle) {
  const {W,H,box,panel}=g
  const h=3.881, paso=(H-h)/4
  if(!detalle) {
    g.mosaico(W/2,(H+h)/2,.017,W,H-h,0xf2b095,'ladrillo',2.251,1.523)
    box(W/2,h/2,.011,W,h,.043,0x8a8176)
    for(const f of [.016,.478,.984])box(W*f,H/2,.062,.176,H,.123,gris)
    for(let j=0;j<4;j++)g.band(h+(j+1)*paso-.121,.245,.156,gris)
    for(const f of [.214,.692])panel(W*f,3.034,.073,W*(f<.4?.344:.529),.419,0xe5e3db,'malla')
  }
  for(let i=0;i<4;i++)for(const s of lados){
    const x=(s<0?.241:.731)*W,y=h+(i+.535)*paso,b=W*(s<0?.38:.408)
    ventana(g,detalle,x,y,b,1.362,hierro,'cristal',.113,5)
    if(i<3) {
      const f=i%2?s:-s, a=x+b*.23*f
      if(!detalle) {
        panel(a,y-.528,.207,b*.539,.362,0xd99170,'ladrillo')
        g.line(x+f*.036,y-.698,x+f*.255,y-.353,.221,.087,hierro)
        box(a,y-.342,.212,b*.51,.077,.097,hierro)
      }
    }
  }
  vano(g,detalle,W*.208,W*.338,2.687,caoba,'cochera',0x794135)
  vano(g,detalle,W*.763,W*.289,2.676,cedro,'ropa',0xe6bda9)
  ventana(g,detalle,W*.494,1.873,W*.14,1.489,cedro,'ropa',.093)
  if(!detalle)return
  for(const f of [.045,.394,.584,.961])box(f*W,1.697,.119,.188,3.205,.182,0x998e82)
  box(W/2,3.733,.213,W-.171,.871,.131,0x345c45)
  g.label('COMERCIAL MALDONADO',W*.489,3.742,.287,W*.774,.477,cal)
  g.label('COMERCIAL MALDONADO',W*.489,3.742,.29,W*.765,.442,rojo)
  for(const f of [.055,.938])panel(W*f,3.737,.289,.724,.808,0xd6ac78,'ropa')
  for(const f of [.612,.93])panel(W*f,1.565,.212,.291,2.154,vino,'cortinaMetal')
  prohibido(g,W*.198,2.309,.172)
}

function megaRico(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle) {
    box(W*.504,4.67,.346,W*.981,2.946,.749,0xbf916b)
    for(const f of [.037,.418,.574,.951])box(W*f,3.181,.321,.214,.338,.743,0xbb976d)
    g.mosaico(W*.5,(H+6.127)/2,.592,W,H-6.127,0xf1bb9a,'ladrillo',2.227,1.508)
    g.band(H-.101,.207,.685,0x9a8167)
    box(W*.242,H+.739,-1.573,W*.449,1.476,3.176,0xbb7656)
  }
  for(const f of [.197,.791]) {
    ventana(g,detalle,W*f,4.996,W*.268,1.437,cal,'cortina',.749,2)
    puertaVieja(g,detalle,W*f,1.174,2.372,0x956336,.084)
  }
  ventana(g,detalle,W*.49,5.049,W*.112,1.273,0x796452,'cristal',.74,1)
  vano(g,detalle,W*.49,.847,2.362,0x856852,'oficina',0x554033)
  if(!detalle)return
  for(const y of [2.006,2.394])cajaLuz(g,.078*W,y)
  prohibido(g,W*.603,1.846,.085)
  panel(W*.37,1.756,.095,.793,1.169,cal)
  label('HORARIO',W*.372,2.131,.107,.617,.143,vino)
  for(const y of [1.808,1.646,1.482])panel(.37*W,y,.113,.607,.055,hierro)
  // Dos caras de la lona unidas por la arista que mira a la calzada.
  const a=W*.561,b=.772*W,c=.984*W
  for(const t of [g.plano(a,.824,b,1.183),g.plano(b,1.183,c,.824)]) {
    const x=t.W/2
    t.box(x,3.822,0,t.W,1.431,.063,0x9dbdc9)
    t.ring(x,3.761,.06,0,0,.514,rojo)
    t.line(.116,3.633,t.W-.121,4.13,.064,.317,0x922429)
    t.label('Broaster',x,4.214,.077,t.W*.812,.232,0xffdb74)
    t.label('Pollo',x,3.977,.078,t.W*.463,.176,0xffca46)
    t.label('mega rico',x,3.685,.081,t.W*.875,.211,cal)
  }
}

// Flores contenidas dentro del antepecho. Se ven desde el acceso a
// 1 de Noviembre y acompañan a la baranda de hierro forjado.
export function macetas(g,a,b,y,d,n) {
  const {r,round,box}=g
  for(let i=0;i<n;i++) {
    const x=a+(i+.5)*(b-a)/n, h=.207+r()*.153, radio=Math.min(.157,(b-a)/n*.33)
    const flor=[0xf2c247,rojo,0xec9767,cal][i%4]
    round(x,y,y+h,d,radio*.687,[0xac5235,0xd5a458,0x865544][i%3],radio,7)
    round(x,y+h-.032,y+h+.014,d,radio+.013,0x99512e,radio+.013,7)
    for(let j=0;j<4;j++){
      const u=x+(r()-.5)*.281,v=y+h+.132+r()*.347
      g.line(x,y+h,u,v,d,.021,0x545931)
      box(u,v-.106,d,.099,.079,.151,j%2?0x455e32:0x698144,r()-.5)
      if(j<3)box(u,v,d+.03,.091,.088,.113,flor)
    }
  }
}

function lomeriaOruro(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,3.427,0xe5a899,'azulejos')
    box(.345*W,4.882,.297,.69*W,3.184,.562,0xe2caa6)
    g.mosaico(.459*W,4.855,.603,.302*W,2.838,0xd29279,'ladrillo',1.921,1.197)
    box(.46*W,3.304,.508,.319*W,.209,1.031,cal)
    for(const f of [.064,.23,.638])for(let j=0;j<11;j++)box(f*W,3.826+j*.177,.619,.497,.072,.138,0xcdad92)
    g.band(H-.192,.219,.928,0xead6b9)
    g.band(H-.044,.081,1.051,0x884434)
  }
  vano(g,detalle,.101*W,1.339,2.814,cedro,'madera',0x8c5835)
  vano(g,detalle,.247*W,2.026,2.785,vino,'cortinaMetal',0xa44c3b)
  vano(g,detalle,.464*W,2.291,2.898,cedro,'gastronomia',0xe4b586)
  ventana(g,detalle,.782*W,1.977,1.463,1.298,caoba,'visillo',.059,3)
  ventana(g,detalle,.165*W,5.226,.181*W,1.537,caoba,'visillo',.635,4)
  ventana(g,detalle,.459*W,5.158,.203*W,1.487,caoba,'visillo',.645,5)
  ventana(g,detalle,.817*W,4.969,.184*W,2.237,caoba,'visillo',.09,4)
  balcon(g,detalle,.829*W,3.314,.344*W,cal,true,1.116)
  if(!detalle)return
  rejas(g,.782*W,1.977,.193,1.475,1.327,vino)
  macetas(g,.698*W,.966*W,3.393,.786,7)
  box(.464*W,3.962,.824,2.569,.793,.113,cal)
  for(const [s,y,c,h] of [['LOMERÍA',4.124,marino,.192],['ORURO',3.808,0x2a749a,.317]])g.label(s,.465*W,y,.892,2.21,h,c)
  g.ring(.475*W,3.347,1.054,0,0,.195,rojo)
  g.label('Coca',.475*W,3.349,1.06,.342,.112,cal)
}

function lajaVerde(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(.5*W,1.75,.011,W,3.45,0x75746a,'piedra',2.039,1.236)
    box(.5*W,(H+3.319)/2,.381,W,H-3.319,.764,g.p.color)
    g.band(H-.058,.102,1.027,0x8b4335)
    g.band(3.423,.124,.856,0xe6d5b9)
  }else{
    lajas(g,0,W,.16,3.151,.023,[0x61635b,0x605a4c,0x706352,0x676452],.63)
    box(W*.038,H/2,.176,.09,H,.109,vino)
    garabato(g,W*.327,W*.398,.673,0x80725a,.066)
  }
  for(const f of [.167,.504,.831])ventana(g,detalle,f*W,5.372,2.683,1.577,cal,'visillo',.801,5)
  for(const f of [.156,.843])puertaVieja(g,detalle,f*W,2.68,2.837,caoba,.093,3)
  vano(g,detalle,W*.564,1.341,2.768,cedro,'madera',0x6f4431,.096)
  contraventana(g,detalle,W*.373,1.836,1.408,1.74,caoba,.11,0xb28d67)
  if(detalle)cajaLuz(g,.289*W,1.262,.143)
}

export const comerciosLaPaz={comercialMaldonado,megaRico,lomeriaOruro,lajaVerde}
