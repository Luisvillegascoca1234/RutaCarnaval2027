import { edificiosJunin } from './edificiosJunin'
import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato } from './potosiNorteCasas'
import { colgante, letrasVerticales } from './potosiCasas'
import { desconchon } from './potosiNorteLiraOeste'

const blanco=0xe3dfd8, gris=0xa69c8c, pizarra=0x252f3c, rojo=0xb63131
const vino=0x733631, azul=0x1f3b82, oro=0xe9b928, cemento=0xb2a69d

// Se conserva la estructura de Proveedora de la esquina de Junín.
// Hacia Potosí se llega al altillo por la escalera entre el escaparate
// de los papeles de colores y la puerta azul acanalada.
function proveedoraPotosi(g,detalle){
  edificiosJunin.proveedora(g,detalle)
  const {W,panel,label,box}=g
  const q=.194*W,a=.448*W,x=.714*W
  if(!detalle){
    panel(q,2.162,.041,W*.292,3.501,0xb2a080,'cristal')
    panel(q,1.88,.079,W*.277,2.366,0xcba67e,'afiches')
    panel(a,1.268,.045,1.619,2.354,pizarra)
    panel(x,1.259,.049,3.114,2.162,azul)
    box(.595*W,3.497,.166,W*.741,1.88,.347,0x876f4e)
    panel(.595*W,3.497,.357,W*.73,1.723,0x988165,'abarrotes')
    for(let j=0;j<4;j++)box(a,.169+.149*j,.223-j*.047,1.508,.156,.447-j*.093,gris)
    return
  }
  g.frame(q,2.174,.154,W*.29,3.521,cal,.133,.128)
  g.frame(a,1.305,.121,1.653,2.278,nogal,.092,.109)
  g.frame(x,1.277,.121,3.136,2.211,cal,.084,.107)
  for(let i=0;i<6;i++){
    const t=q+W*.045*(i-2.5)
    for(let j=0;j<5;j++)panel(t,.968+j*.425,.096,W*.044,.418,[0x304d97,0xc07c51,0x73798c,0x82534f,0x507ca1][(j*3+i)%5],'afiches')
  }
  for(let i=-19;i<=19;i++)box(x+.077*i,1.268,.069,.019,2.147,.02,0x30366c)
  g.ring(x,1.275,.092,.64,.634,.032,cal,26)
  label('tigo',x,1.227,.113,1.047,.394,cal)
  for(let i=0;i<8;i++){
    const t=W*(.285+i*.087)
    box(t-W*.043,3.497,.392,.031,1.812,.048,0xa89059)
    for(let j=0;j<2;j++){
      panel(t,2.936+j*.468,.403,.079*W,.464,j?azul:0xe1af44)
      g.ring(t,2.936+j*.468,.421,0,0,.194,cal)
      g.ring(t-.116,2.944+j*.468,.431,0,0,.054,oro)
      label('Imba',t+.028,2.929+j*.468,.439,.246,.086,azul)
    }
  }
  colgante(g,.285*W,3.381,1.589,1.063,cal,(f,a,y,d)=>{
    f.label('PROVEEDORA',a,y+.363,d,1.469,.183,rojo)
    f.ring(a,y-.012,d,.293,.178,.024,azul)
    f.label('Imba',a,y-.012,d,.492,.174,azul)
    f.panel(a,y-.369,d,1.526,.237,oro)
    f.label('POLLOS ENTEROS',a,y-.369,d+.012,1.362,.105,hierro)
  },.468)
}

function entradaAlojamiento(g,detalle,u,b){
  const {box,panel}=g
  // Dos hojas recogidas contra el túnel dejan ver el piso bicolor,
  // los arcos de la galería y el patio iluminado del fondo.
  const x=u+b/2
  if(!detalle){
    box(x,1.487,-8.19,b,2.966,.144,0x8b7258)
    box(x,.101,-4.009,b,.081,8.161,0x90694d)
    box(x,2.821,-4.082,b,.302,8.27,0x796047)
    panel(x,1.446,-7.986,b-.051,2.648,0xa99b84,'estuco')
    panel(x,1.173,-7.966,b*.531,2.09,0x594731,'cochera')
  }
  for(const s of lados){
    const a=x+s*(b/2-.052)
    if(!detalle){
      box(a,1.433,-3.975,.099,2.828,7.99,0xad8155)
      box(a,1.217,-.881,.166,2.144,1.876,0x662e2a)
      box(a,1.322,.096,.128,2.442,.211,0x5a4335)
      box(a,2.33,-4.363,.135,.69,3.28,0xd3bc94)
    }else{
      const f=s>0?g.plano(a,-7.204,a,-.029):g.plano(a,-.029,a,-7.204)
      const k=s>0?6.246:.949
      f.panel(k,1.336,.111,1.747,2.246,0x983e31,'porton')
      const t=s>0?3.239:3.943
      f.panel(t,.939,.059,1.513,1.666,0x7e6751,'madera')
      f.arch(t,1.758,.129,.75,.457,.154,0xc3a274,0x4d3427)
    }
  }
  if(detalle){
    for(let j=0;j<9;j++)for(let i=0;i<4;i++){
      box(u+b*(i+.5)/4,.149,-.397-j*.819,b/4-.011,.013,.794,(i+j)%2?0x996a3c:0x874734)
    }
    panel(x,1.225,-7.892,.088,1.88,gris)
    for(let j=0;j<3;j++)box(x,2.679,-1.447-j*2.288,.493,.041,.155,0xd9c093)
  }
}

function alojamientoCentral(g,detalle){
  const {W,H,box,panel,band,label}=g
  const l=.059*W,b=.317*W,a=.491*W,t=.751*W
  if(!detalle){
    box(W/2,(H+2.695)/2,-3.79,W,H-2.695,7.594,0xe1ded7)
    box(l/2,1.421,-3.781,l,2.824,7.588,0xb9a989)
    box((W+l+b)/2,1.413,-3.772,W-l-b,2.826,7.559,0xd6cbb9)
    panel(l/2,1.417,.023,l,2.541,0xd2c4af,'piedra')
    for(let i=0;i<4;i++){
      const u=(W-l-b)/4,x=l+b+u*(i+.5)
      panel(x,1.433,.023,u,2.614,0xeae0d2,'piedra')
      panel(x,.416,.034,u,.599,0xa3513f,'cemento')
      panel((i+.5)*W/4,(H+3.193)/2,.014,W/4,H-3.193,0xdbdad7,'estuco')
    }
    band(3.081,.25,.728,0xa16451)
    band(2.971,.079,.711,blanco)
    band(H-.458,.391,.497,blanco)
    band(H-.085,.371,.512,0xa07159)
    band(H+.122,.095,.529,blanco)
    box(l+b/2,2.793,.156,b+.242,.441,.367,0xf1dfb7)
    box(a,2.619,.143,2.04,.684,.243,azul)
    panel(a,1.219,.055,1.604,2.15,0xad8f73,'ropa')
    for(const s of lados)panel(a+s*1.012,1.743,.058,.465,2.435,oro)
    panel(t,1.388,.041,2.159,2.487,0x937964,'espejo')
    panel(t,1.539,.059,1.731,1.659,0xc2b7a8,'cristal')
    box(t-.99,1.347,.095,.411,2.386,.158,nogal)
    box(t+.143,.472,.056,1.715,.607,.097,nogal)
  }
  entradaAlojamiento(g,detalle,l,b)
  for(let i=0;i<3;i++){
    for(let j=0;j<2;j++){
      const x=W*(i+.5)/3,y=4.861+j*2.77,w=2.034,h=j?1.017:1.341
      ventana(g,detalle,x,y,w,h,blanco,'visillo',.037,3)
      if(!detalle)g.frame(x,y,.166,w+.048,h+.083,0xe9dfca,.141,.171)
    }
  }
  if(!detalle)return
  label('ALOJAMIENTO CENTRAL ORURO',l+b/2,2.795,.361,b+.153,.239,0xa93827)
  colgante(g,W*.372,4.561,1.824,1.224,0xe5e0d3,(f,x,y,d)=>{
    f.label('ALOJAMIENTO',x,y+.389,d,1.653,.214,0x953d31)
    f.label('CENTRAL',x,y+.039,d,1.221,.228,rojo)
    f.label('ORURO',x,y-.364,d,1.282,.269,0x35516b)
  })
  label('ERICK',a,2.698,.275,1.62,.331,oro)
  label('SPORT',a+.394,2.421,.275,.906,.14,oro)
  for(const s of lados){
    letrasVerticales(g,s<0?'BUZOS':'DEPORTIVA',a+s*1.021,1.572,.093,1.982,.31,azul)
    box(t+.161+s*.837,1.619,.079,.053,2.087,.098,nogal)
  }
  for(let i=0;i<3;i++)box(t-.492+i*.569,1.607,.109,.045,1.966,.107,nogal)
  box(t,2.303,.093,1.982,.067,.128,nogal)
  for(let i=0;i<18;i++)desconchon(g,W*(.067+g.r()*.835),3.146,.339*g.r()+.165,.117+g.r()*.172,.041,0xa69886)
  garabato(g,W*.874,W-.083,1.381,0x356e48,.07)
  garabato(g,W*.871,W-.098,.865,0x4b7f55,.075)
  box(W*.509,H+1.152,.118,.042,2.548,.046,hierro)
  g.flag(W*.509,H+2.314,.124,1.612,1.154,[0xad3626,0xeac838,0x21794a])
  colgante(g,t+.385,3.968,1.789,.772,0x71343f,(f,x,y,d)=>{
    f.label('NG',x,y,d,1.367,.439,cemento)
  })
}

export const casasAlojamiento={proveedoraPotosi,alojamientoCentral}
