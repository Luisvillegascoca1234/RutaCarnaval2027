import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { cajaLuz, contraventana, letrasVerticales, guarda } from './potosiCasas'

const claro=0xe6ddca, gris=0xada79f, azul=0x305b7d, rojo=0xab3938, turquesa=0x2d7786
const amarillo=0xe5ac45

function persianaAtenas(g,detalle,x,b,texto,alta=false){
  const {box,panel,label}=g
  const t=alta?.74:.083,h=2.647-t
  if(!detalle){
    panel(x,t+h/2,.079,b+.146,h+.196,0x64544a)
    panel(x,t+h/2,.093,b,h,texto?0xf5ece2:0xab4d40,'cortinaMetal')
    if(alta)box(x,.477,.093,b+.129,.893,.172,0xc48d79)
    return
  }
  if(!texto)return
  panel(x,2.821,.148,b,.262,0xd7c7b1)
  label(texto,x,2.823,.166,b*.866,.189,rojo)
  label('LIBRERÍA',x,2.364,.121,b*.642,.178,azul)
  label('PAPELERÍA',x,2.102,.121,b*.778,.171,azul)
  label('ATENAS',x,1.619,.122,b*.724,.522,rojo)
}

function atenasSucrePotosi(g,detalle){
  const {W,H,p,box,panel,band}=g
  const esquina=p.ochava, lateral=p.calle==='POTOSÍ'&&!esquina, d=.891
  if(!detalle){
    zocalo(g,.73,0xb78373,'cemento')
    panel(W/2,2.041,.019,W,2.492,0x838b89,'piedra')
    band(3.331,.206,d,0xc6b7a6)
    band(H-.103,.239,1.226,0xe2dbcf)
    if(lateral)box(W*.5-.164,H-.103,.544,W+.331,.237,1.294,0xe2dbcf)
    for(const x of esquina?[.233,W-.246]:[.276,.628*W]){
      box(x,3.011,.419,.187,.156,.934,claro,-.517)
    }
  }
  if(lateral){
    persianaAtenas(g,detalle,W*.489,W*.688,'PAPELERÍA',true)
    ventana(g,detalle,W*.316,5.745,W*.448,2.419,0xbcbfbf,'visillo',.053,3)
    ventana(g,detalle,W*.807,5.843,W*.419,1.722,0xdeccc0,'visillo',.065,3)
    if(detalle){
      g.railing(W/2,3.428,.832,W,1.061,0xdfdddd,true)
      box(W-.109,5.281,.792,.123,3.687,.116,cal)
      box(W-.214,6.862,.455,.235,.162,.239,hierro)
    }
    return
  }
  if(esquina)persianaAtenas(g,detalle,W*.505,W*.627,'ATENAS')
  else{
    persianaAtenas(g,detalle,W*.188,W*.276,'',true)
    persianaAtenas(g,detalle,W*.454,W*.128,'')
    vano(g,detalle,W*.675,W*.232,2.746,0xc6b9ac,'metal',0xf5eee5)
    persianaAtenas(g,detalle,W*.907,W*.15,'ATENAS',true)
    if(detalle){
      for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.frame(W*(.589+.057*i),.504+j*.637,.221,W*.047,.493,0xd2cabe,.035,.056)
    }
  }
  const b=esquina?W+.646:W,n=esquina?1:3
  if(!detalle){
    box(W/2,5.278,d/2,b,3.717,d,0xb58d79)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      panel(x,4.178,d+.013,b/n,1.526,0xefc3ad,'ladrillo')
      box(x,4.841,d+.073,b/n,.091,.183,claro)
      panel(x,6.018,d+.031,b/n-.127,2.218,0xf4f3ea,'visillo')
    }
    if(esquina){
      box(W/2,3.301,.566,b,.209,.969,0xdbd0bd)
      box(W/2,H-.101,.657,b+.423,.241,1.206,claro)
    }
  }else{
    const m=Math.round(b/.552)
    for(let k=0;k<=m;k++){
      const x=W/2+b*(k/m-.5)
      box(x,6.013,d+.107,.046,2.222,.059,0xb7a18c)
      if(k<m)panel(x+b/m*.5,5.336+k%2*.674,d+.138,b/m,.038,0xa6745c)
    }
    panel(W/2,6.691,d+.139,b,.047,claro)
  }
}

// El televisor de tubo y las mascotas se dibujan por capas sobre el
// revoque. Los brazos, patas y antenas siguen la escala de los rótulos.
function televisor(g,x,y){
  const {line,ring,panel}=g
  const c=0x36505e
  for(const s of lados){
    line(x,y+.284,x+.289*s,y+.622,.077,.019,c)
    line(x+.197*s,y-.182,x+.373*s,y-.442,.083,.107,0xbd573d)
    ring(x+.398*s,y-.469,.087,0,0,.124,0x344040)
    line(x+.234*s,y+.066,x+.452*s,y+.087*s,.078,.077,amarillo)
    ring(x+.49*s,y+.087*s,.081,0,0,.088,turquesa)
  }
  panel(x,y,.088,.721,.559,c)
  panel(x-.047,y,.091,.566,.491,0xe5a94e)
  for(const s of lados){
    ring(x-.071+s*.108,y+.076,.093,0,0,.071,cal)
    ring(x-.088+s*.108,y+.076,.096,0,0,.037,c)
    line(x-.086,y-.14,x-.086+.128*s,y-.072,.097,.027,c)
  }
}

function servitelPotosi(g,detalle){
  const {W,H,p,box,panel,label}=g
  if(!detalle){
    zocalo(g,.837,0xa39074)
    g.band(.974,.183,.036,0x9b6252)
    g.band(H-.271,.295,.386,0xe4ddc4)
    g.band(H-.481,.072,.212,0xb4a083)
  }
  if(p.ochava){
    vano(g,detalle,W*.51,W*.526,2.716,0x926c44,'malla',0x947658)
    if(detalle)g.grille(W*.51,1.552,.178,W*.529,2.668,.372,hierro)
    if(!detalle)box(W/2,H-.067,.208,W+.386,.19,.991,gris)
    return
  }
  if(p.calle==='SUCRE'){
    contraventana(g,detalle,W*.204,1.948,1.957,1.713,0x764740,.081,0xb47468)
    for(const [a,b] of [[.493,1.834],[.723,1.143],[.923,1.287]])vano(g,detalle,a*W,b,2.662,0x774130,'madera',0xce8874)
    if(detalle){
      panel(W*.088,2.687,.112,.798,1.196,cal,'afiches')
      cajaLuz(g,W*.398,1.323)
      for(const [a,c] of [[.324,0x367c99],[.344,hierro]])g.ring(W*a,1.937,.062,.46,.518,.07,c,12)
      garabato(g,W*.345,W*.393,1.466,0x397fae)
    }
    return
  }
  const x=W*.298,b=1.198,a=W*.725
  if(!detalle){
    panel(W/2,2.447,.034,W,2.786,0xeae1cb,'estuco')
    panel(x,1.488,.052,b,2.684,0x2e2826)
    panel(x-.082,1.422,.066,b*.788,2.406,0xc89a77,'repuestos')
    panel(x,3.127,.094,b+.14,.543,0x645946)
    panel(x-.568,1.498,.201,.269,2.478,0x938672,'metal')
    g.box(x,.169,.297,b+.086,.187,.593,0xa29073)
    return
  }
  const w=W*.413
  label('SERVICIO TÉCNICO ELECTRÓNICO',W*.703,3.573,.071,W*.528,.263,rojo)
  const tintas=[amarillo,turquesa,0xbb5436,0xe5b34b]
  for(let i=0;i<8;i++){
    const u=a-w*.481+w*(i+.5)/8
    guarda(g,'SERVITEL'[i],u,3.106,.082,w/8-.013,.438,tintas[i%4],hierro)
  }
  label('REPARACIÓN DE EQUIPOS',W*.641,2.733,.067,.364*W,.163,azul)
  label('ELECTRÓNICOS',W*.643,2.514,.067,.287*W,.169,azul)
  for(const [t,q,r,v] of [['LG',.497,2.015,rojo],['PHILIPS',.607,2.019,azul],['aiwa',.755,2.019,hierro],['SONY',.599,1.524,azul],['DAEWOO',.737,1.522,hierro]]){
    label(t,q*W,r,.072,W*(t==='LG'?.045:t==='SONY'?.086:.114),.253,v)
  }
  g.ring(W*.469,2.021,.085,.212,.212,.036,rojo)
  label('SERVITEL',x,3.144,.102,b*.923,.171,0xd7994d)
  letrasVerticales(g,'PASE',W*.045,2.074,.103,.792,.193,azul)
  const u=W*.142
  for(let i=0;i<16;i++){
    const t=i*Math.PI/8
    const punto=(a,r)=>[u+.66*r*Math.cos(a),2.341+.634*r*Math.sin(a),.064]
    g.quad(punto(t,1.108),punto(t+.193,1.382),punto(t+.392,1.108),[u,2.341,.064],0xebc66e)
  }
  for(const [s,t] of [['VENTA DE',2.713],['REPUESTOS',2.4],['ELECTRÓNICOS',2.067]])label(s,u-.064,t,.081,.914,.18,azul)
  televisor(g,W*.904,2.183)
}

export const esquinasSucrePotosi={atenasSucrePotosi,servitelPotosi}
