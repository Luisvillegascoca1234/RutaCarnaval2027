import { ventana } from './carpinteria'
import { lados, vano } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'

const blanco=0xf4eddb, ocre=0xc6a16b, celeste=0x8cc5d7, azul=0x285c91
const carbon=0x33363f, verde=0x68a252, amarillo=0xe9d362, madera=0x7a4a36
const colores=[0x9cd5d6,0xe68465,0x94b154,0xd36c70,0xe7b951,0xb8c5d5]

// Rotulación del salón y los vidrios decorados, en la toma de Caro
// frente al portón granate. Las figuras de la puerta son aproximadas.
function rotulos(g){
  const {W,panel,box,label,ring}=g
  const centro=W*.309,y=3.167
  const disco=(x,y,d,r,c)=>ring(x,y,d,.001,.001,r,c,22)
  const globo=(x,y,d,t,c)=>{
    disco(x,y,d,t,c)
    g.line(x,y-t,x+.087,y-t-.323,d+.001,.016,blanco)
  }
  box(centro,y,.692,5.396,1.261,.124,0x506b74)
  panel(centro,y,.758,5.361,1.211,0xe4e6cd)
  panel(centro,y-.492,.763,5.36,.182,celeste)
  for(const k of lados){
    const s=centro+k*1.632
    panel(s,y,.769,1.724,.566,0xe7d7c1,'afiches')
    label(k<0?'GUARDERIA':'SALON DE FIESTAS',s,y+.429,.776,1.69,k<0?.177:.162,azul)
    label(k<0?'EDUCACION INICIAL':'INFANTILES',s,y-.469,.784,1.576,.139,azul)
  }
  disco(centro,y,.788,.854,amarillo)
  // Medallón y dibujo de trazos sencillos, sin calcar la imagen.
  const figura=(a,h,d,t,c)=>{
    disco(a,h,d,t,c)
    disco(a-.39*t,h+1.047*t,d,t*.673,c)
    for(const i of lados){
      disco(a+i*.489*t,h-t*.752,d,t*.337,c)
      disco(a-(.389+i*.228)*t,h+1.267*t,d+.009,t*.209,blanco)
      disco(a-(.339+i*.246)*t,h+1.257*t,d+.013,t*.094,carbon)
    }
  }
  figura(centro,y-.276,.799,.351,azul)
  label('MANITOS A LA OBRA',centro,y+.516,.819,1.213,.112,azul)
  const x=W*.414
  panel(x,1.402,.116,2.432,1.797,blanco)
  figura(x+.417,1.206,.133,.423,azul)
  figura(x-.521,1.024,.136,.324,verde)
  for(const s of lados){
    g.line(x+.947*s,.636,x+.891*s,1.949,.143,.048,verde)
    for(let j=0;j<3;j++)g.line(x+.901*s,1.682-j*.296,x+1.1*s,1.881-j*.296,.144,.111,verde)
  }
  label('MANITOS A LA OBRA',x,2.469,.135,2.457,.183,0xe4b346)
  for(const f of [.19,.626]){
    const x=f*W
    for(let j=0;j<5;j++)panel(x,.884+.284*j,.164,.821,.279,colores[j])
    label('GUARDERIA',x,1.997,.168,.766,.127,carbon)
    label('INICIAL',x,1.201,.168,.71,.118,blanco)
  }
  for(let i=0;i<8;i++)globo(W*.834+(i-3.5)*.281,5.701-.135*Math.abs(Math.cos(i)),.225,.144,colores[i%6])
  for(let i=0;i<4;i++)disco(W*.402+(i-1.5)*.631,5.457-.078*i,.713,.101,colores[i])
}

function manitosCaro(g,detalle){
  const {W,H,p,box,panel}=g
  if(!detalle){
    box(W*.274,3.107+(H-3.107)/2,.263,W*.548,H-3.107,.534,ocre)
    g.band(H-.143,.172,.846,blanco)
    for(const h of [3.168,6.362,9.338])box(W*.278,h,.352,W*.551,.122,.538,0xe0c58d)
    for(let y=.984;y<H-.151;y+=.863){
      panel(W*.5,y,.016,W,.07,0xe0cdab)
      if(y>3.26)panel(W*.274,y,.539,W*.548,.054,blanco)
    }
  }
  for(const [x,b] of [[.191,1.051],[.414,2.817],[.626,1.06]])vano(g,detalle,W*x,b,2.733,madera,'madera',0xd4a56d,.05)
  for(const [x,b] of [[.073,1.116],[.829,2.417]]){
    ventana(g,detalle,W*x,1.837,b,1.519,madera,'cortina',.049,3)
    if(detalle)rejas(g,W*x,1.837,.203,b,1.519,carbon)
  }
  for(let j=0;j<2;j++){
    const y=4.984+j*3.162
    for(const [f,b,d,n] of [[.062,.451,.558,1],[.168,.548,.558,1],[.408,2.548,.559,5],[.834,2.726,.052,4]])
      ventana(g,detalle,W*f,y,b,2.139,madera,j?'visillo':'cortina',d,n)
    if(!detalle)box(W*.124,y-1.349,.59,W*.216,.616,.197,0xc4b69e)
    else for(let k=0;k<13;k++){
      const x=W*.124+(k-6)*.163
      for(let i=0;i<4;i++)panel(x,y-1.558+.145*i,.693,.159,.142,
        (i+k)%5<2?0x595753:(k*i)%3?0xb2a684:0xddccaf)
    }
  }
  if(!detalle)box(W*.762,H/2,.066,.077,H,.128,p.tubo||0x88705d)
  else rotulos(g)
}

export const infantesCaro={manitosCaro}
