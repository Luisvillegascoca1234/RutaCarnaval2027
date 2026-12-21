import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'

const zinc=0x8c8b86, ocre=0xb5a590, piedra=0x938776, pino=0x50302a, guinda=0x77362f
const acero=0x454447, gris=0x9e998e, tiza=0xe3daca

// La pieza de arriba ocupa sólo la mitad que da al salón. La baranda y
// los hierros sobresalen de la losa contigua al ventanal de la esquina.
function casa5214(g,detalle){
  const {W,H,box,panel,band,line}=g
  const b=.58*W, x=.173*W, a=.367*W
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,g.p.color,'cemento',2.842,2.52)
    zocalo(g,.56,0x877d72,'cemento',.017)
    band(H-.095,.137,.094,0x918878)
    box(b/2,H+1.293,-2.761,b,2.594,5.541,gris)
    box(b/2,H+2.647,-2.761,b+.031,.116,5.787,0x58453c)
    panel(b/2,H+1.293,.018,b,2.594,gris,'estuco')
    for(const y of [H-.394,2.798])panel(W*.5,y,.019,W,.279,0xc8c2b9,'estuco')
    for(const s of lados)box(x+.639*s,1.408,.089,.138,2.68,.195,tiza)
    box(a,3.096,.167,.106,6.152,.116,0xb4aa93)
  }else{
    for(let j=0;j<3;j++){
      box(b+.114,H+.168+j*.195,-1.494,.047,.061,2.974,acero)
      box(W-.112+j*.035,H+.386,-.721,.023,.857,.023,acero)
    }
    for(const z of [-.162,-1.439,-2.939])box(b+.114,H+.318,z,.061,.678,.061,hierro)
    for(let j=0;j<17;j++){
      const u=b*(.216+.742*g.r()),y=H-.171+g.r()*.253
      line(u,y,u-.058-g.r()*.192,y-.019,.029,.052,0x746659)
      line(u,y-.076,u-.106,y-.061,.028,.086,0xdad1c6)
    }
    for(const y of [1.937,3.71,5.465])box(a,y,.171,.131,.059,.14,zinc)
    line(a,6.166,a-.097,6.361,.171,.101,0xb4aa93)
    cajaLuz(g,a+.093,1.867,.232)
    for(let i=0;i<4;i++)g.label('5214'[i],x-.317+i*.093,2.482-i*.049,.136,.075,.109,0xcdac60)
  }
  vano(g,detalle,x,1.141,2.457,pino,'madera',0x352529,.048)
  ventana(g,detalle,.717*W,1.938,1.203,1.252,acero,'cortina',.043,3)
  if(detalle)rejas(g,.717*W,1.938,.163,1.202,1.267,hierro)
  for(const f of [.318,.735]){
    const u=W*f
    ventana(g,detalle,u,4.673,1.861,1.849,tiza,f<.5?'cristal':'espejo',.033,3)
    if(detalle)panel(u,4.359,.127,1.853,.049,tiza)
  }
  ventana(g,detalle,b*.47,H+1.568,1.502,1.018,tiza,'visillo',.038,3)
}

// Separación oscura entre los sillares bajo las dos casas de la acera este.
function piedraJuntas(g,a,b,y,h,n,m,d){
  const w=(b-a)/n
  g.panel((a+b)/2,y+.5*h,d,b-a,h,acero)
  for(let j=0;j<m;j++)for(let k=0;k<n;k++){
    const x=a+w*(k+.5)
    g.panel(x,y+h*(j+.5)/m,d+.013,w-.054,h/m-.046,(j+k)%3?0xbaac97:0x9a8c78,'piedra')
  }
}

// Tejadillo de dos aguas con el triángulo del testero cerrado.
export function tejadilloPuerta(g,x,y,ancho,vuelo,alto,tono,alero){
  const {quad,line}=g
  for(const s of lados){
    const a=x+s*ancho/2
    quad([x,y+alto,.021],[x,y+alto,vuelo],[a,y,vuelo],[a,y,.021],tono)
    quad([x,y+alto,vuelo],[a,y,vuelo],[x,y,vuelo],[x,y,vuelo],alero)
    line(x,y+alto,a,y,vuelo+.012,.082,tono)
    g.box(a-s*.23,y-.048,vuelo/2,.092,.115,vuelo,alero)
  }
}

function tejasRosadas(g,detalle){
  const {W,H,panel,box}=g
  const x=.158*W, b=.597*W
  tejado(g,detalle,{d:.603,alto:1.806,fondo:3.813,tono:0xe0a193,cano:0xe8d9c6})
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,g.p.color,'estuco',3.281,2.614)
    piedraJuntas(g,0,W,.131,.956,15,2,.019)
    for(const [a,u] of [[0,x-.676],[x+.676,b-1.363],[b+1.363,W]])
      box((a+u)/2,1.114,.092,u-a,.077,.176,piedra)
    tejadilloPuerta(g,x,3.027,2.076,.811,.602,0xb95347,0xe6cd9c)
    box(x,.206,.377,1.471,.207,.689,piedra)
    box(x,.346,.191,1.367,.153,.368,0xafa18e)
  }else{
    cajaLuz(g,x+1.024,1.923)
    panel(x,2.968,.093,.281,.125,0x5f4e36)
    for(let u=b-1.218;u<b+1.221;u+=.096)box(u,2.895,.141,.038,.238,.035,pino)
    for(const s of lados)box(x+.428*s,1.614,.138,.034,2.261,.054,pino)
  }
  vano(g,detalle,x,1.117,2.687,tiza,'madera',pino,.051)
  vano(g,detalle,b,2.512,2.872,tiza,'cortinaMetal',0x6e3d32,.048)
}

// Los tres postigos de la casa junto a la Jefatura tienen los recercados
// muy salidos. El del extremo norte se apoya en un peldaño de piedra.
function portadasSajama(g,detalle){
  const {W,H,box,panel}=g
  tejado(g,detalle,{d:.606,alto:1.909,fondo:4.353,tono:0xad8268,cano:0xbba382})
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,g.p.color,'estuco',3.814,3.163)
    zocalo(g,.717,0xb5aca0,'cemento',.022)
    g.band(.852,.067,.038,tiza)
    g.band(H-.297,.21,.433,0xe4cfab)
    g.band(H-.169,.126,.571,0xe9dabb)
  }else{
    cajaLuz(g,W*.737,1.655)
    garabato(g,W*.358,W*.531,1.228,0x277d8a)
    garabato(g,W*.033,W*.116,1.712,acero)
    g.ring(.663,1.936,.048,.399,.404,.027,acero)
    g.line(.949,1.677,.379,2.226,.054,.026,acero)
  }
  for(const f of [.278,.609,.885]){
    const x=f*W, b=f>.8?1.091:1.237
    if(!detalle){
      box(x,3.214,.147,b+.645,.481,.328,cal)
      box(x,3.473,.207,b+.772,.089,.401,tiza)
      for(const s of lados)box(x+s*(b/2+.174),1.613,.154,.331,2.877,.291,cal)
      if(f>.8)box(x,.234,.372,b+.197,.221,.592,ocre)
    }else{
      g.ring(x,3.229,.319,.08,.109,.034,0xe2daca)
      for(const s of lados){
        g.ring(x+.106*s,3.239,.335,.045,.046,.017,0xbeb6a7)
        box(x+s*(b/2+.079),1.604,.324,.063,2.813,.034,tiza)
      }
      panel(x,1.545,.156,.028,2.746,pino)
      box(x+.446,1.376,.167,.036,.192,.057,0xd4aa66)
    }
    vano(g,detalle,x,b,2.774,pino,'madera',0x743b32,.054)
  }
}

function verjaPotosi(g,detalle){
  const {W,H,box,panel}=g
  const x=.245*W,u=.718*W,b=3.171
  if(!detalle){
    g.mosaico(W/2,H/2,.007,W,H,g.p.color,'estuco',3.68,4.19)
    piedraJuntas(g,0,W,.106,.956,12,2,.016)
    for(const s of lados)piedraJuntas(g,u+s*b*.5-.23,u+s*b*.5+.23,.131,2.943,1,6,.031)
    const limite=u-b*.5-.231
    box(limite/2,1.062,.046,limite,.088,.088,acero)
    g.band(H-.418,.091,.178,acero)
    box(u,3.412,.194,b+.641,.535,.383,cal)
    box(W/2,H-.057,.27,W,.143,.582,0xc7c2ba)
    for(let i=0;i<2;i++)box(u,.211+i*.132,.316-i*.125,b-.211,.174,.622-.25*i,gris)
  }else{
    for(let j=0;j<21;j++){
      const y=.048+g.r()*.669
      panel(W*.463*g.r(),H-.474-y/2,.018,.029+g.r()*.094,y,0xcac1b1)
    }
    cajaLuz(g,.457*W,2.041)
    garabato(g,W*.747,W*.879,2.003,0xb9ae9e,.203)
    garabato(g,.086,.628,1.479,acero)
    const n=11
    for(let j=0;j<n;j++){
      const a=x+2.924*((j+.5)/n-.5)
      for(const s of lados){
        for(let i=0;i<3;i++){
          const y=1.489+.431*i
          for(const t of lados)g.line(a,y+t*.222,a+.136*s,y,.163,.017,acero)
        }
      }
    }
    for(let j=0;j<5;j++)box(u+(j-2)*.504,1.631,.141,.042,2.846,.051,acero)
    for(const y of [1.092,2.519])box(u,y,.139,2.759,.053,.064,acero)
  }
  ventana(g,detalle,x,1.917,2.934,1.354,acero,'visillo',.036,5)
  vano(g,detalle,u,2.736,2.906,acero,'porton',0x49433b,.069)
}

function azulejosLeon(g,detalle){
  const {W,H,box,panel}=g
  const d=.494
  if(!detalle){
    box(W/2,(H+3.542)/2,d/2,W,H-3.542,d,g.p.color)
    for(const [a,b,z] of [[.148,3.544,0],[3.544,H,d]]){
      g.mosaico(W/2,(a+b)/2,z+.014,W,b-a,g.p.color,'azulejos',2.087,2.09)
    }
    g.band(H-.068,.126,.817,0xd4c5a9)
    g.band(3.581,.143,.594,0xd8c5aa)
  }else{
    cajaLuz(g,W*.894,1.851)
    panel(.672*W,2.988,.063,.33,.148,0x385344)
    rejas(g,.31*W,1.812,.169,1.922,1.389,0x77463e)
    for(const s of lados){
      const a=W*.5+1.394*s
      box(a,5.771,.611,.05,1.876,.054,pino)
    }
    box(.116,5.657,.661,.102,3.823,.108,zinc)
    g.line(.116,3.764,.33,3.437,.593,.106,zinc)
  }
  ventana(g,detalle,W*.31,1.812,1.887,1.417,pino,'cortina',.038,3)
  vano(g,detalle,W*.669,1.142,2.499,0x684033,'madera',0x63382a)
  ventana(g,detalle,W*.51,5.771,3.361,1.859,0x784739,'visillo',d+.038,4)
}

function postigosGrises(g,detalle){
  const {W,H,box,panel}=g
  tejado(g,detalle,{d:.598,fondo:3.77,alto:2.113,tono:0xb59f87,cano:0x91826d})
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,g.p.color,'estuco',3.72,3.941)
    piedraJuntas(g,0,W,.154,.774,15,2,.019)
    g.band(H-.416,.196,.14,0x989a93)
  }else{
    cajaLuz(g,W*.413,1.862)
    garabato(g,.757*W,.833*W,1.476,hierro)
    panel(.434*W,.816,.047,.548,.631,0x725447)
    panel(.434*W,.816,.053,.462,.562,0xb4a597,'malla')
  }
  for(const f of [.111,.309,.591]){
    const a=W*f,b=f>.5?1.444:1.069, n=f>.5?4:2
    vano(g,detalle,a,b,2.687,0x878a88,'madera',f>.5?guinda:0x873d35)
    if(!detalle)continue
    for(let k=0;k<n;k++)for(let j=0;j<6;j++){
      const x=a+b*((k+.5)/n-.5),y=.386+j*.438
      g.frame(x,y,.118,b/n-.061,.352,0x652e29,.036,.046)
    }
    panel(a,3.239,.042,.314,.174,0xa88753)
    box(a+.128,1.272,.156,.039,.184,.059,0xb17f47)
  }
}

export const casasEntreLeonYNoviembre={
  casa5214, tejasRosadas, portadasSajama, verjaPotosi, azulejosLeon, postigosGrises,
}
