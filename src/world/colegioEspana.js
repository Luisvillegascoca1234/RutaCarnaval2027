import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { zocalo, lados } from './potosiNorteCasas'
import { kiosco } from './octubreNortePiezas'

const terracota=0xc8855b, crema=0xf4e4cf, blanco=0xfaf5df, guinda=0x8a3934
const ocre=0xb77143, piedra=0x988e7e, gris=0x565451

// El muro detrás de las gradas corresponde a la cabecera del ala
// de 6 de Octubre. La puerta principal mira al paseo de Villarroel.
function verjaEspana(g,detalle){
  const {W,box,panel}=g
  if(!detalle){
    box(W/2,.152,-2.516,W,.149,5.15,0xb5a793)
    for(let j=0;j<=2;j++){
      const x=.114+(W-.228)*j/2
      box(x,1.538,-.087,.247,2.931,.312,crema)
      box(x,3.011,-.095,.334,.136,.397,0xf8dfa6)
      box(x,3.112,-.095,.277,.069,.368,blanco)
    }
    box(W/2,.347,-.091,W,.488,.232,0xc79167)
    box(W/2,.621,-.091,W,.072,.274,blanco)
    box(W*.274,.789,.013,W*.46,1.374,.081,0xa6443a)
  }else{
    rejas(g,W/2,1.698,-.022,W-.17,2.269,guinda)
    panel(W*.273,1.634,.083,.784,.456,0xe6d4b1,'afiches')
  }
}

function muroEspana(g,detalle){
  const {W,H,band,box}=g
  if(!detalle){
    zocalo(g,.864,piedra)
    box(W/2,H/2,-.352,W,H,.681,crema)
    for(const y of [3.86,7.081,10.291])band(y,.153,.086,terracota)
    for(const s of lados)box(W/2+(W/2-.11)*s,H/2,.026,.212,H,.156,terracota)
    band(H-.017,.166,.452,0xa9927b)
  }
  for(const [s,t] of [[.315,0xe39341],[.81,guinda]])kiosco(g,detalle,W*s,.536,t,0xc1483a)
}

function escudo(g,x,y){
  const {panel,quad,label,box,ring}=g
  const azul=0x3a6682,rojo=0xc03e35
  box(x,y,.329,2.586,2.651,.167,blanco)
  const p=(i,j,d=.429)=>[x+i,y+j,d]
  for(const s of lados){
    quad(p(0,.981),p(.817*s,.844),p(s*.801,.031),p(0,0),rojo)
    quad(p(0,.118),p(s*.803,.131),p(s*.669,-.336),p(0,-.611),rojo)
  }
  for (let j=0;j<2;j++)panel(x,y+.619-.411*j,.445,1.408,.234,azul)
  label('U. E.',x,y+.627,.461,.85,.247,blanco)
  panel(x,y+.04,.449,.713,.441,blanco)
  ring(x,y+.045,.456,0,0,.149,0xd5b257)
  label('ESPAÑA',x,y-.956,.452,2.032,.338,azul)
}

function bloquesDeVidrio(g,x,y,b,h){
  const {box,panel}=g
  const n=Math.round(b/.197),m=Math.round(h/.201)
  panel(x,y,.164,b,h,0x74837b,'cristal')
  for(let i=0;i<=n;i++)box(x+b*(i/n-.5),y,.207,.028,h,.057,0xbdbdac)
  for(let i=0;i<=m;i++)box(x,y+h*(i/m-.5),.21,b,.024,.046,0xdddbc4)
  for(let i=0;i<n;i++)for(let j=0;j<m;j+=2)
    panel(x+b*((i+.39)/n-.5),y+h*((j+.686)/m-.5),.219,.073,.033,0xd8d9cd)
}

function portada(g,detalle,x,b){
  const {box,panel,label,frame,quad}=g
  if(!detalle){
    panel(x,1.946,.036,b,3.628,0x4a322b)
    panel(x,1.914,.053,b*.926,3.218,0x9a5143,'madera')
    box(x,3.822,.374,b+.636,.196,1.284,terracota)
    for(let i=0;i<3;i++)box(x,.184+i*.102,.803-i*.292,b+.18,.127,.329,0xb2a397)
    box(x,6.92,.076,b+.439,5.977,.164,0xb2a990)
    for(const y of [5.413,8.517])panel(x,y,.172,b-.071,2.121,0x838d81,'cristal')
    for(const s of lados)box(x+s*(b/2+.121),5.284,.167,.22,10.51,.335,ocre)
  }else{
    frame(x,1.917,.208,b*.929,3.211,0x653120,.064,.143)
    rejas(g,x,2.037,.247,b-.18,3.122,0x682c24)
    for(const s of lados)box(x+.057*s,2.182,.294,.078,2.923,.071,0x602621)
    for(const y of [5.413,8.517])bloquesDeVidrio(g,x,y,b-.071,2.121)
    box(x,3.265,.339,b*.771,.619,.195,0x742f2b)
    label('ESPAÑA',x,3.269,.446,b*.716,.463,0xe9bb54)
    const n=Math.ceil(b/.411)
    for(let i=0;i<n;i++){
      const a=x+b*(i/n-.5),v=b/n
      quad([a,3.849,1.011],[a+v/2,3.584,1.011],[a+v,3.849,1.011],[a+v/2,3.92,1.011],0xb7664d)
    }
  }
}

function espanaVillarroel(g,detalle){
  const {W,H,box,panel,band,frame,label,quad}=g
  const b=W*.166,centro=W*.318
  if(!detalle){
    zocalo(g,.811,piedra)
    for(const y of [3.89,7.044,10.479])band(y,.19,.294,terracota)
    for(const s of lados){
      const d=-4.976+5.343*s
      box(W/2,H-.018,d,W+.17,.141,.196,ocre)
      quad([-.167,H+.025,d],[W+.176,H+.025,d],[W+.176,H+1.14,-4.977],[-.167,H+1.14,-4.977],0xb0a99c)
      for(const a of [0,W])
        quad([a,H-.081,d],[a,H-.081,-4.977],[a,H+1.148,-4.977],[a,H+1.148,-4.977],crema)
    }
    for(let j=0;j<2;j++){
      const a=W*(.786+.116*j)
      box(a,H+1.083,-3.12,1.311,.714,1.586,crema)
      for(const s of lados)quad([a+s*.808,H+1.489,-2.167],[a+s*.808,H+1.489,-4.13],[a,H+1.813,-4.13],[a,H+1.813,-2.167],0x846a5c)
      panel(a,H+1.271,-2.28,.689,.261,0x5d4c3b)
    }
  }
  portada(g,detalle,centro,b)
  for(const [a,c,n] of [[0,centro-b/2,1],[centro+b/2,W,4]]){
    const l=(c-a)/n
    for(let j=0;j<n;j++) {
      const x=a+l*(j+.5)
      if(!detalle)for(const k of lados)box(x+(l/2-.064)*k,5.283,.083,.134,10.541,.162,terracota)
      for(let i=0;i<3;i++){
        const y=[2.451,5.576,8.772][i],h=[1.521,1.721,1.807][i]
        const luz=l*(i===0?.689:.823)
        if(!a && i===2) {
          if(detalle)escudo(g,x,y)
          continue
        }
        ventana(g,detalle,x,y,luz,h,i?0x753f35:guinda,i===2?'cortina':'visillo',.053,Math.ceil(luz/.476))
        if(detalle){
          if(!i || a && i===1)rejas(g,x,y,.179,luz,h,guinda)
          if(!i)box(x,1.59,.17,luz+.238,.105,.352,0x966042)
          if(!a)frame(x,y,.201,luz,h,0xc79f72,.137,.212)
          if(i===2 && a && j===1)panel(x+.498,y,.161,.466,h-.058,0xa0525b)
        }
      }
    }
    if(a){
      const C=(a+c)/2
      if(!detalle)box(C,3.832,.529,c-a,.154,1.193,0xb75f45,.153)
      else for(let j=0;j<58;j++){
        const s=a+(c-a)*(j+.5)/58
        box(s,3.89,.519,.109,.073,1.21,0xc88567,.153)
      }
    }else if(detalle){
      box(l/2,4.149,.334,4.886,1.057,.164,0x793831)
      panel(l/2,4.149,.428,4.749,.958,0xe8e1ca)
      label('UNIDAD EDUCATIVA',l/2,4.356,.446,3.209,.199,0x44536e)
      label('ESPAÑA',l/2,4.038,.449,2.463,.389,0xb24338)
      g.ring(l/2-1.945,4.159,.449,0,0,.278,guinda)
    }
  }
}

function anexoEspana(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    zocalo(g,.68,0x958779)
    box(W/2,H/2,-.216,W,H,.43,crema)
    band(H-.037,.134,.313,terracota)
    box(W/2,.082,-5.182,W,.15,10.264,0xb6afa3)
    box(W/2,3.258,-9.318,W,6.447,5.293,crema)
    box(W/2,6.435,-9.209,W,.204,5.956,0xaaa191)
  }
  for(const s of lados){
    const x=W/2+s*(W/2-1.956)
    if(!detalle){
      box(x,3.281,-3.791,3.908,6.507,7.492,crema)
      box(x,6.572,-3.694,4.023,.176,7.918,terracota)
      box(x,3.467,.08,4.019,.276,.181,terracota)
      for(const k of lados)box(x+k*1.807,4.948,.041,.188,3.071,.158,terracota)
    }
    ventana(g,detalle,x,5.027,1.913,1.891,0x755a4c,'visillo',.062,3)
  }
  for(let j=0;j<3;j++){
    const x=W/2+3.01*(j-1)
    ventana(g,detalle,x,2.483,j===1?.757:1.917,.674,0x6d5546,'cristal')
    if(detalle)rejas(g,x,2.483,.156,j===1?.746:1.89,.665,guinda)
  }
}

export const colegioEspana={verjaEspana,muroEspana,espanaVillarroel,anexoEspana}
