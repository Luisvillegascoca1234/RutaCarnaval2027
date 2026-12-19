import { cal, hierro, lados, garabato, zocalo } from './potosiNorteCasas'
import { cajaLuz, colgante } from './potosiCasas'
import { desconchon } from './potosiNorteLiraOeste'

const marfil=0xe7d8ba, caliza=0xc8b99f, sombra=0x90735d, roble=0x583528

// Cada balcón se apoya sobre dos ménsulas acanaladas. Una sucesión de
// perfiles cóncavos lleva la carga desde el vuelo hasta las jambas.
function mensula(g,x){
  const {box,quad}=g
  const perfil=[[.113,3.537],[.187,3.561],[.215,3.701],[.253,3.826],[.342,3.965],[.524,4.081],[.556,4.137],[.562,4.351]]
  for(let i=1;i<perfil.length;i++){
    const [d,y]=perfil[i-1],[f,t]=perfil[i]
    for(const s of lados){
      const a=x+s*.144
      quad([a,y,.011],[a,t,.011],[a,t,f],[a,y,d],caliza)
      const b=x+s*.057
      quad([b-.009,y,d+.004],[b+.009,y,d+.004],[b+.009,t,f+.004],[b-.009,t,f+.004],0xb8a790)
    }
    quad([x-.144,y,d],[x+.144,y,d],[x+.144,t,f],[x-.144,t,f],marfil)
  }
  g.ring(x,4.228,.57,.054,.069,.036,caliza)
  box(x,4.384,.304,.379,.094,.631,marfil)
  box(x,3.535,.107,.312,.078,.193,caliza)
}

// La reja repite un óvalo de cinco barras y espirales a ambos lados.
// Cada módulo contiene también los dos laterales hacia el muro.
function rejaBalcon(g,x,c){
  const {box,line,ring}=g,d=.627
  for(const y of [4.744,5.539,5.645])box(x,y,d,1.863,.032,.033,c)
  for(const s of lados){
    const u=x+.91*s
    for(const y of [4.748,5.633])box(u,y,d*.524,.034,.038,d,c)
    for(let j=0;j<4;j++)box(u,5.184,.119+.17*j,.028,.933,.026,c)
    for(let j=0;j<3;j++)box(u-.117*j*s,5.184,d,.031,.914,.031,c)
    line(x+.163*s,5.171,x+.396*s,4.758,d,.024,c)
    line(x+.391*s,4.758,x+.522*s,4.931,d,.022,c)
    line(x+.522*s,4.931,x+.317*s,5.414,d,.021,c)
    line(x+.313*s,5.407,x+.16*s,5.283,d,.025,c)
    ring(x+.344*s,5.479,d,.089,.088,.019,c,10)
    ring(x+.584*s,5.471,d,.077,.075,.021,c,9)
  }
  ring(x,5.141,d,.189,.158,.022,c)
  for(let j=-2;j<=2;j++)box(x,5.141+j*.057,d,.336-Math.abs(j)*.038,.013,.024,c)
  line(x,5.305,x,5.629,d,.021,c)
  for(const s of lados)line(x,4.979,x+.131*s,4.751,d,.019,c)
}

function carpinteria(g,detalle,x,base,h,b,c,cristal){
  const {panel,box}=g,y=base+h/2
  if(!detalle){
    panel(x,y,.041,b+.113,h+.082,0x362b23)
    panel(x,y,.055,b,h,cristal?0xb8b5ad:0xb79b7b,cristal?'cortina':'madera')
    if(cristal)panel(x,base+.243,.071,b,.487,0xa78870,'madera')
    for(const s of lados)box(x+s*(b/2+.074),y,.059,.109,h,.146,g.p.color)
    box(x,base-.058,.117,b+.232,.118,.255,caliza)
    return
  }
  const pie=base+(cristal?.449:0)
  g.frame(x,y,.109,b,h,c,.053,.089)
  box(x,y,.117,.067,h,.047,c)
  if(cristal){
    for(const s of lados)box(x+s*b*.255,(pie+base+h)/2,.097,.032,h-.448,.043,c)
    for(let j=0;j<5;j++)box(x,pie+j*(h-.463)/5,.097,b,j===4?.077:.038,.056,c)
  }else{
    panel(x,base+h-.183,.074,b,.372,0x807568,'visillo')
    for(let i=-1;i<=1;i++)box(x+i*b*.252,base+h-.186,.088,.042,.383,.037,c)
    box(x,base+h-.388,.096,b,.052,.067,c)
    for(const s of lados){
      const t=x+.251*b*s
      g.frame(t,base+.692,.103,.451,1.032,c,.042,.047)
      g.frame(t,base+1.964,.103,.451,1.179,c,.042,.047)
    }
  }
}

function casonasMensulas(g,detalle){
  const {W,H,p,box,band,panel}=g
  const rosada=p.almagre
  const marco=rosada?0x71452e:roble,metal=rosada?0x433431:0x736d5f
  const relieve=rosada?0xd6c3a5:marfil
  if(!detalle){
    zocalo(g,1.017,0x9e907b,'baldosa')
    band(4.291,.099,.131,caliza)
    band(4.411,.164,.216,relieve)
    band(4.496,.053,.261,caliza)
    band(8.026,.116,.161,relieve)
    band(8.338,.157,.198,relieve)
    band(8.466,.077,.273,caliza)
    band(H-.116,.226,.351,relieve)
    band(H+.034,.099,.433,caliza)
    box(W/2,4.173,.103,.069,8.34,.122,rosada?0xbe705b:0x754736)
    for(let j=0;j<=31;j++)box((j+.5)*W/32,8.177,.081,.303,.198,.166,relieve)
  }
  if(detalle){
    for(let i=0;i<11;i++)desconchon(g,W*(.484+g.r()*.032),1.826+g.r()*2.353,.114+g.r()*.174,.275+g.r()*.35,.038,rosada?0x914f3d:0xc6ad8b)
    for(const s of lados){
      const u=W*.5+.141*s
      g.line(u,3.695,u+.087*s,2.391,.048,.021,relieve)
    }
    garabato(g,W*.191,.319*W,1.074,0x504638,.05)
    garabato(g,W*.682,.769*W,1.214,0x644f43,.055)
  }
  for(let i=0;i<4;i++){
    const x=(i+.5)*W/4,central=i===1||i===2
    const base=rosada&&i===0?1.101:.185
    carpinteria(g,detalle,x,base,3.346-base,1.289,marco,central&&(!rosada?i===1:true))
    carpinteria(g,detalle,x,central?4.677:5.287,central?3.302:2.689,1.256,roble,true)
    if(!detalle){
      const c=rosada?0xb95d4c:0xe0bd8d
      if(central){
        box(x,4.593,.334,2.089,.206,.707,marfil)
        box(x,4.473,.28,2.036,.058,.586,caliza)
        g.quad([x-.156,3.348,.09],[x+.156,3.348,.09],[x+.224,4.257,.09],[x-.224,4.257,.09],relieve)
        box(x,3.356,.049,.317,.049,.159,relieve)
      }else{
        for(const y of [3.837,4.861]){
          panel(x,y,.045,1.298,.531,relieve)
          g.frame(x,y,.098,1.16,.428,c,.084,.089)
        }
        box(x,5.208,.089,1.422,.097,.201,relieve)
      }
      for(const s of lados){
        const u=x+.753*s
        box(u,8.259,.179,.141,.594,.245,relieve)
        box(u,8.531,.201,.183,.104,.289,caliza)
      }
      continue
    }
    if(central){
      for(const s of lados)mensula(g,x+.746*s)
      rejaBalcon(g,x,metal)
    }
  }
  if(!detalle)return
  if(rosada){
    for(let i=0;i<6;i++)desconchon(g,.337+g.r()*1.31,1.103+g.r()*.237,.362,.23,.055,sombra)
    return
  }
  for(let i=0;i<2;i++)cajaLuz(g,W*.738+i*.388,1.521)
  const u=.587*W
  box(u,7.981,.332,.035,2.266,.043,hierro,-.332)
  g.flag(u,8.9,.692,1.295,.738,[0xa63631,0xe8c037,0x267649])
  colgante(g,W*.688,4.852,1.759,1.242,0x512633,(f,a,y,d)=>{
    f.label('SALÓN DE BELLEZA',a,y+.45,d,1.614,.131,cal)
    f.label('HAIR FASHION',a,y-.19,d,1.58,.177,0xeeb39a)
    f.label('CORTES Y PEINADOS',a,y-.439,d,1.354,.082,marfil)
    for(const s of lados)f.ring(a+.112*s,y+.153,d,.095,.157,.028,0xc65759)
  },.669)
}

export const casasMensulas={casonasMensulas}
