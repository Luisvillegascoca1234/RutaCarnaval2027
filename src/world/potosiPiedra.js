import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato } from './potosiNorteCasas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'

const piedra=0xb6ac98, junta=0x8b7f6d, borde=0xcaba9e, madera=0x533328
const bronce=0x774138, ocre=0xdab475, azul=0x204778, verde=0x2a8a55

// Dovelas independientes sobre los vanos, ventanas laterales enrejadas
// y sobreluces radiales en las seis puertas de la planta baja.
function arcoPiedra(g,detalle,x,b,oficina){
  const {panel,box,line}=g
  const puerta=oficina>=0,alto=puerta?3.322:3.423
  const pie=puerta?.155:1.234,h=alto-pie,y=(alto+pie)/2
  const a=b/2,t=puerta?.538:.396,m=.194
  if(!detalle){
    panel(x,y,.034,b+.008,h,0x403027)
    const material=puerta?['porton','espejo','madera','oficina','oficina','madera'][oficina]:'cortina'
    const color=puerta?[0xf9b977,0xb3ae98,0xb59e84,0x98a54e,0xcac8bf,0xcd5644][oficina]:0xcfc8bf
    panel(x,y-.019,.047,b-.055,h-.038,color,material)
    box(x,pie-.039,.109,b+.171,.125,.31,piedra)
    for(const s of lados)box(x+s*(a+.104),y,.071,.212,h+.031,.152,piedra)
    g.arch(x,alto,.15,a,t,m,piedra,0x463930,14,.107)
    if(oficina===4)panel(x,2.671,.059,b,1.224,0xad6b54,'cortinaMetal')
    if(oficina===3)panel(x-.28,1.771,.064,.471,3.028,0x809338)
    return
  }
  for(const s of lados){
    for(let u=alto-.418;u>pie;u-=.418)panel(x+s*(a+.102),u,.151,.205,.018,junta)
  }
  for(let i=0;i<=7;i++){
    const q=i*Math.PI/7,c=Math.cos(q),d=Math.sin(q)
    line(x+c*a,alto+d*t,x+c*(a+m),alto+d*(t+m),.158,.022,junta)
    if(i===2||i===5)line(x,alto,x+c*a,alto+d*t,.088,.031,madera)
  }
  box(x,alto,.121,b,.049,.068,madera)
  if(puerta){
    if(oficina<=2||oficina===5)box(x,y,.093,.056,h,.078,madera)
    if(oficina===0||oficina===2){
      const c=oficina===2?madera:0x97512c
      for(let i=0;i<4;i++)for(const s of lados)g.frame(x+s*.291,pie+(.5+i)*h/4,.129,.421,h/4-.175,c,.041,.057)
    }else if(oficina===1){
      g.frame(x,y,.104,b-.089,h-.061,nogal,.058,.093)
      for(let j=0;j<3;j++)panel(x,pie+.56+j*.495,.102,b,.038,hierro)
    }
    return
  }
  for(let i=-1;i<=1;i++)box(x+i*b*.279,y,.119,.021,h,.028,hierro)
  for(let i=-1;i<=1;i++)box(x,y+i*h*.337,.119,b,.024,.028,hierro)
}

function balconPiedra(g,detalle,x,i){
  const {box,line}=g
  const c=i<2?0x764437:bronce
  ventana(g,detalle,x,6.073,1.247,2.612,madera,i===3?'madera':'cortina',.046,2)
  if(!detalle){
    box(x,4.717,.181,1.599,.121,.459,piedra)
    box(x,4.627,.113,1.488,.079,.346,borde)
    return
  }
  const d=.369
  for(const s of lados){
    box(x+s*.687,5.29,.219,.037,1.086,.039,c)
    box(x+s*.687,5.847,.239,.046,.041,.354,c)
  }
  for(const y of [4.838,5.827])box(x,y,d,1.413,.046,.039,c)
  for(let j=0;j<7;j++){
    const a=x+(j-3)*.229
    box(a,5.337,d,.024,1.013,.028,c)
    if(j===6)continue
    for(const s of lados){
      const u=a+.114
      line(u+s*.112,5.341,u,5.571,d+.016,.017,c)
      line(u,5.111,u+s*.112,5.341,d+.016,.017,c)
    }
  }
}

// Frente de Casa de Piedra sobre Potosí. La pilastra y las bandas a
// 4,45 m y 4,63 m prolongan las de la ochava existente en Junín.
function casaPiedraPotosi(g,detalle){
  const {W,H,band,panel,label,box}=g
  const paso=W/6
  if(!detalle){
    for(let i=0;i<6;i++){
      for(let j=0;j<2;j++)panel((i+.5)*paso,1.113+2.16*j,.005,paso,2.165,0xe3ded6,'piedra')
      panel((i+.5)*paso,6.978,.014,paso,4.483,i%2?0xe4c088:ocre,'estuco')
      box((i+.5)*paso,H+.085,.013,1.339,.204,.241,ocre)
    }
    for(let i=0;i<=6;i++){
      const x=i===0?.181:i===6?W-.186:i*paso
      box(x,6.681,.073,.375,4.123,.192,0xe2d0b1)
      box(x,8.762,.101,.462,.141,.253,0xc8b295)
    }
    for(let i=1;i<=10;i++)panel(W/2,3.396+(i-8)*.418,.018,W,.024,junta)
    for(let i=0;i<=6;i++){
      const b=paso-1.296
      const x=i===0?b/4:i===6?W-b/4:i*paso
      box(x,.659,.062,i===0||i===6?b*.5:b,.104,.118,piedra)
    }
    band(4.445,.322,.229,piedra)
    band(4.626,.088,.281,cal)
    band(H-.417,.079,.24,0x94a08a)
  }
  for(let i=0;i<6;i++){
    const x=(i+.5)*paso
    arcoPiedra(g,detalle,x,1.232,i)
    if(i>1)for(const s of lados)arcoPiedra(g,detalle,x+s*1.312,.657,-1)
    balconPiedra(g,detalle,x,i)
  }
  if(!detalle)return
  const x=paso*1.5,a=paso*4.5
  box(x,2.911,.187,1.998,1.306,.083,0xb1c8c9)
  const b=0x2b667e
  for(const s of lados)g.ring(x-.721,3.212,.243,.132,.142+s*.046,.028,s<0?verde:azul)
  for(const [i,t] of ['EMPRESA','MULTIDISCIPLINARIA','DE AUDITORÍA','Y CONTABILIDAD'].entries()){
    label(t,x+.213,3.425-.132*i,.239,1.415,.087,b)
  }
  label('Auditoría, Contabilidad',x,2.663,.239,1.573,.117,hierro)
  label('Impuestos y Consultoría',x,2.479,.239,1.511,.116,hierro)
  cajaLuz(g,x-2.793,1.443)
  panel(a-.899,1.956,.162,.371,.323,cal)
  label('1470',a-.899,2.02,.18,.321,.104,hierro)
  label('OF. 1',a-.899,1.896,.18,.301,.073,hierro)
  box(a+.887,1.891,.187,.263,1.845,.329,verde)
  letrasVerticales(g,'FOTOCOPIAS',a+.887,1.892,.362,1.722,.167,cal)
  panel(paso*3.5-.867,2.091,.16,.596,.992,0xf0e4d1,'afiches')
  garabato(g,3.87*paso,4.278*paso,.763,0x625c50,.174)
  garabato(g,5.761*paso,W-.184,.802,0x536369,.177)
  colgante(g,.936*paso,2.808,.289,1.097,azul,(f,x,y,d)=>{
    letrasVerticales(f,'CONTADOR',x,y,d,1.013,.15,cal)
  })
}

export const oficinasPiedra={casaPiedraPotosi}
