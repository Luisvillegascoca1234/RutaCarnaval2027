import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { losasOchava } from './losasOchava'

const pardo=0x84674e, rojo=0x804136, madera=0x634232, azul=0x354d82
const metal=0x434039, sombra=0x282528, marfil=0xe9d6b9

function traseraEmanuel(g,detalle){
  const {W,panel,box,label}=g
  const a=W*.338
  puertaVieja(g,detalle,W*.082,1.046,2.591,rojo,.063,4)
  if(!detalle){
    panel(W*.747,1.872,.067,1.794,1.85,0x474954,'madera')
    box(W*.747,.893,.133,2.018,.123,.312,0xc9bc9f)
    panel(a,1.517,.04,2.453,2.803,sombra)
    panel(a,1.475,.061,1.723,2.583,0x997863,'zapatos')
    box(a,3.417,.143,1.484,.901,.291,0x474751)
    return
  }
  for(let j=-3;j<=3;j++)box(W*.747+j*.255,1.862,.137,.046,1.82,.081,0x373c43)
  for(const y of [1.15,2.377])box(W*.747,y,.143,1.768,.061,.052,0x373c43)
  for(const s of lados){
    const x=a+.938*s
    box(x,1.514,.111,.584,2.778,.053,rojo)
    g.grille(x,1.508,.161,.579,2.737,.144,0xc29077)
    for(let i=-2;i<=2;i++)box(x+i*.131,1.501,.178,.039,2.768,.047,rojo)
    box(a,3.416+s*.249,.086,2.248,.056,.051,metal)
  }
  panel(a,3.418,.297,1.426,.822,cal)
  g.ring(a,3.42,.319,0,0,.303,azul,25)
  panel(a,3.421,.329,1.387,.535,azul)
  label('TIENDAS DE',a+.183,3.613,.356,.657,.093,cal)
  label('CALZADOS',a+.189,3.494,.356,.644,.091,cal)
  label('Emanuel',a,3.272,.361,1.269,.186,cal,0,.069)
  panel(a+.729,1.536,.218,.626,1.013,cal,'afiches')
  garabato(g,W*.527,.598*W,1.064,0x7c7165,.041)
}

function accesoEsquina(g,detalle){
  const {W,box,panel,label}=g
  const x=W*.501
  if(!detalle){
    panel(x,1.497,.074,1.832,2.768,sombra)
    panel(x,2.454,.116,1.841,.897,0x766d60,'cortinaMetal')
    panel(x,.726,.103,1.646,1.223,0x66493e,'malla')
    box(x,3.459,.217,W*.972,1.219,.443,0xe0c8a5)
    return
  }
  for(const s of lados)box(x+s*.957,1.529,.155,.074,2.749,.233,0x625346)
  for(let j=-3;j<=3;j++)box(x+.224*j,.641,.166,.041,1.137,.061,metal)
  g.frame(x,3.459,.452,W*.953,1.177,0xc1ac87,.036,.117)
  label('RESTAURANT CLUB',x-.398,3.831,.468,2.287,.163,0x69634c)
  label('ARDENTÍA',x,3.436,.481,3.387,.461,0x484841)
  label('deliciosamente equilibrado',x+.327,3.059,.475,2.557,.153,0x635942)
  g.line(W-.714,4.011,W-.159,3.279,.488,.056,0x644833)
  panel(x+.894,1.633,.252,.761,1.153,0xedac56)
  label('MENÚ',x+.894,2.037,.274,.511,.152,azul)
  for(let j=0;j<4;j++){
    panel(x+1.061,1.803-j*.189,.271,.331,.157,marfil)
    panel(x+.696,1.819-j*.183,.271,.317,.048,j%2?azul:rojo)
  }
  box(W-.291,1.488,.109,.244,.304,.127,metal)
  panel(W-.291,1.534,.181,.16,.133,0xb2aca0)
}

function ardentia(g,detalle){
  const {W,H,p,box,panel}=g
  const seis=p.calle==='6 DE OCTUBRE', giro=p.ochava
  const perfil=losasOchava(g,!seis||giro,seis||giro,.405)
  if(!detalle){
    g.mosaico(W/2,1.871,.012,W,3.723,0xd8cab8,'estuco',2.275,1.634)
    g.mosaico(W/2,5.741,.014,W,H-3.719,0xd2b797,'estuco',2.173,2.076)
    zocalo(g,.767,0x83796e,'piedra',.029)
    perfil.losa(3.764,.063,.078,0xcebb9d,0)
    perfil.losa(6.621,.089,.073,0xae9375,0)
    perfil.losa(H,.183,.123,0x927e64,0)
  }else{
    const {r}=g
    for(let j=0;j<W*4.1;j++){
      const a=W*r(), y=6.665+r()*.811
      panel(a,y,.027,.04+r()*.167,.03+r()*.057,j%3?pardo:0xb99871)
    }
    for(let j=0;j<5;j++)g.line(j*.338,H-.113-j*.142,(j+1)*.338,H-.312-j*.125,.039,.024,pardo)
  }
  const ejes=giro?[[.5,2.041]]:seis?[[.142,1.811],[.482,1.653],[.828,1.832]]:[[.079,.767],[.344,1.638],[.749,1.799]]
  for(const [f,b] of ejes){
    const x=W*f
    ventana(g,detalle,x,5.117,b,1.219,madera,'visillo',.055,Math.round(b/.381))
    if(!detalle){
      box(x,4.431,.135,b+.237,.118,.284,marfil)
      box(x,5.807,.093,b+.261,.108,.219,pardo)
    }else for(let i=0;i<4;i++)box(x+(i-1.5)*b*.246,5.112,.138,.028,1.189,.039,madera)
  }
  if(giro)accesoEsquina(g,detalle)
  else if(!seis)traseraEmanuel(g,detalle)
  else{
    puertaVieja(g,detalle,W*.145,1.769,2.754,rojo,.057)
    if(!detalle){
      panel(.473*W,1.899,.076,1.476,1.749,0x86372d,'madera')
      panel(.839*W,1.518,.051,1.653,2.779,sombra)
      panel(.839*W,1.178,.074,1.336,1.97,0x86746a,'porton')
      box(.473*W,.979,.117,1.723,.107,.241,0x998979)
    }else{
      for(const s of lados){
        const t=g.plano(.839*W+s*.797,.034,.839*W+s*.652,.293)
        t.panel(t.W/2,1.526,-s*.017,t.W,2.659,0x514334,'madera')
        for(let i=0;i<2;i++)box(.473*W+s*(.182+.366*i),1.893,.103,.052,1.771,.069,0x773529)
      }
      g.lamp(W-.161,3.423,.732)
      garabato(g,.291*W,.386*W,1.137,hierro)
      box(.694*W,1.988,.057,.26,.332,.113,metal)
      panel(.694*W,2.041,.129,.171,.162,0xb4a78d)
    }
  }
}

export const esquinaDeArdentia={ardentia}
