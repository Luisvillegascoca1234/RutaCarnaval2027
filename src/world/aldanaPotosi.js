import { ventana, balcon } from './carpinteria'
import { rejas } from './edificiosPagador'
import { rotonda } from './esquinaCircular'
import { cal, nogal, hierro, lados, garabato, vano, zocalo } from './potosiNorteCasas'

// Plano tangente a un arco, para que el paño de cristal y las cortinas
// metálicas no queden hundidos en el centro del muro.
export function tangente(g,{punto},i,j,d=0){
  const [a,b]=punto(i,d),[x,z]=punto(j,d),[u,v]=punto((i+j)/2,d)
  const dx=u-(x+a)/2,dz=v-(z+b)/2
  return g.plano(a+dx,b+dz,x+dx,z+dz)
}

function altoAldana(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    band(3.404,.444,.538,0x999484)
    panel(W/2,4.358,.087,W,1.522,0x675d51)
    for(let k=0;k<4;k++)box((k+.5)*W/4,4.317,.166,.212,2.031,.321,0xabaa9e)
    for(let k=0;k<12;k++){
      const x=W*(k+.5)/12,y=2.719+.128*(k%3)
      panel(x,y/2,.278,W/12,y,0x9fa3a7,'metal')
      for(let j=0;j<6;j++)panel(x+W/12*((j+.5)/6-.5),y/2,.291,.022,y,0x727878)
    }
    band(5.356,.294,1.068,cal)
    band(H-.198,.398,1.013,0xd4d4cf)
    for(const k of [-1,0,1])box(W*(.5+k*.325),11.257,.511,.302,11.579,.966,0xdedfdc)
  }
  for(let i=0;i<3;i++){
    const y=7.179+i*3.962
    if(!detalle)band(y-1.218,.797,.995,0xd7d7d0)
    for(const s of lados)ventana(g,detalle,W*(.5+.223*s),y+.463,W*.403,2.694,0x493e3a,'oficina',.789,4)
    if(detalle)for(const h of [y-1.512,y-1.336])panel(W/2,h,1.007,W,.034,0x695746)
  }
}

function canteriaAldana(g,detalle){
  const {W,H,band,box,round,arch,panel}=g
  if(!detalle){
    zocalo(g,.927,0x9e8876)
    band(4.18,.242,.203,0x977659)
    band(H-.177,.315,.493,0xdeb88c)
    band(H-.486,.149,.371,0xac8b67)
    band(H-.811,.114,.178,0x957650)
    for(const f of [.048,.352,.649,.952]){
      const a=W*f
      box(a,4.641,.096,.292,8.811,.284,0xceb089)
      box(a,H-.699,.142,.479,.399,.436,0xdfc5a0)
      box(a,H+.133,-.028,.559,.284,.438,0x907354)
      round(a,H+.246,H+.694,-.027,.132,0xad905c,.247)
      round(a,H+.694,H+.978,-.027,.247,0xc5ac83,.011)
    }
  }
  for(const f of [.204,.5,.796]){
    const x=W*f
    ventana(g,detalle,x,6.283,1.212,2.052,nogal,'visillo')
    if(!detalle){
      arch(x,7.316,.161,.61,.687,.151,0xe2c69a,0x70513b)
      panel(x,7.32,.184,1.432,.07,0xb2916a)
    }else rejas(g,x,6.179,.186,1.203,1.836)
    vano(g,detalle,x,f===.5?1.94:1.219,2.938,0xb3946c)
  }
}

function galeriaAldana(g,detalle){
  const {W,H,box,panel,band}=g
  const ancho=.687*W,x=ancho*.5+.243
  if(!detalle){
    zocalo(g,3.095,0xaba08a)
    band(H-.109,.202,.316,0xe9e5dd)
    box(x,3.823,.452,ancho,1.294,.978,0xd9d4c4)
    box(x,5.468,.367,ancho-.036,1.997,.714,0xc9c5bf)
    panel(x,5.504,.753,ancho-.147,2.049,0xefece1,'visillo')
    for(let k=0;k<5;k++)box(.243+(k+.5)*ancho/5,6.617,.726,ancho/5,.065,1.023,k%2?0xd2ad49:0x42795a,-.164)
  }else {
    for(let j=0;j<11;j++)box(.243+ancho*j/10,5.482,.787,.053,2.114,.073,0x934b38)
    panel(x,5.959,.846,ancho,.041,0x8e4836)
  }
  for(const f of [.217,.526,.845]){
    ventana(g,detalle,f*W,8.413,1.638,1.822,nogal,'cortina')
    vano(g,detalle,f*W,f>.7?1.243:2.309,2.79,0x8e4a3f,f>.7?'porton':'cochera',0xcc8e78)
    if(f>.7)ventana(g,detalle,f*W,5.342,1.269,1.574,nogal,'visillo')
    else if(detalle)g.grille(f*W,2.088,.239,2.058,1.169,.342,0x864939)
  }
}

function patioJardinAldana(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    box(W/2,H/2,-.123,W,H,.269,0xbcb49e)
    box(W/2,H,-.075,W,.173,.421,cal)
    box(W*.503,3.46,-7.19,W*.965,6.859,5.179,cal)
    panel(W*.504,5.842,-4.581,W*.963,1.606,0x437e57)
    panel(W*.724,1.745,.054,W*.48,3.263,0x70523c,'cemento')
    panel(W*.235,1.767,.076,W*.462,3.127,0x457259,'cochera')
    for(let k=0;k<3;k++)box(W*(.021+.218*k),1.772,.094,.059,3.184,.139,0x244d35)
  }else{
    label('JARDÍN',W*.718,2.969,.112,2.196,.322,cal)
    for(const f of [.542,.77,.837])panel(W*f,5.271,-4.554,.729,1.466,0x465640,'cristal')
    rejas(g,W*.717,1.414,.208,2.366,2.395)
  }
  vano(g,detalle,W*.717,2.341,2.455,hierro,'malla',0x908a75,.073)
}

function casaRosadaAldana(g,detalle){
  const {W,H,p,box,panel,band}=g
  const tapia=p.estilo==='tapiaPotosiAldana'
  if(!detalle){
    zocalo(g,.679,0xb9a28b)
    const n=Math.ceil(W/.453)
    for(let j=0;j<n;j++)panel(W*(j+.5)/n,H/2,.014,.016,H,0xd58172)
    for(let j=1;j<H/.67;j++)panel(W/2,j*.67,.017,W,.016,0xd98977)
    band(H-.087,.176,.278,0xe8d9c2)
    if(tapia){
      if(p.ochava){
        box(W/2,H+.032,.22,W,.178,.639,0xe0c887)
        for(let i=.064;i<W;i+=.174)box(i,H+.13,.212,.131,.151,.612,0xc3945e)
      }else{
        const a=W/2
        const fondo=p.calle==='ALDANA'?-4.86:-5.68
        box(a,4.328,fondo-1.969,W*.819,2.774,3.844,0xae4c45)
        for(const s of lados){
          g.line(a+s*W*.413,5.629,a,7.068,fondo,.167,cal)
          g.quad([a,5.611,fondo-.061],[a+s*W*.421,5.61,fondo-.061],[a,7.078,fondo-.061],[a,7.078,fondo-.061],0xa64640)
        }
      }
    }else{
      box(W*.269,4.939,.478,W*.539,3.427,.975,p.color)
      panel(W*.274,1.692,.069,W*.442,2.985,0x71182a)
    }
  }
  if(tapia){
    if(p.ochava)vano(g,detalle,W/2,Math.min(W-.39,3.429),2.866,0xf0dfbd,'cochera',0xf1eee1,.069)
    else if(p.calle==='ALDANA')for(const x of [.297,.635]) {
      if(!detalle)panel(W*x,1.864,.052,W*.183,1.721,0xe4d7ad)
    }else ventana(g,detalle,W/2,5.246,1.039,.786,cal,'visillo',-5.639)
    return
  }
  ventana(g,detalle,W*.272,5.206,W*.379,1.438,cal,'cortina',.991,5)
  ventana(g,detalle,W*.756,5.207,W*.247,1.401,cal,'visillo')
  vano(g,detalle,W*.757,1.047,2.48,0x983f39)
  if(detalle){
    g.grille(W*.751,5.201,.139,W*.239,1.398,.284,cal)
    for(let i=0;i<18;i++)panel(W*(.058+i*.025),1.728,.133,.057,3.07,0x3f3632)
    for(const s of lados)for(let i=0;i<3;i++)g.line(W*.269,1.217+i*.326,W*(.269+s*.211),2.321+i*.326,.148,.05,0xa8483f)
  }
}

function verdePotosiAldana(g,detalle){
  const {W,H,p,box,panel,band}=g
  const n=p.ochava?1:Math.max(2,Math.floor(W/3.044)),b=W/n
  if(!detalle){
    zocalo(g,.983,0x9a8466)
    for(const y of [3.383,6.62,H-.118])band(y,.217,.119,0xad9882)
    for(let i=0;i<n;i++)box(i*b+.102,H*.51,.047,.204,H*.952,.111,0xaaa58f)
    if(p.ochava){
      panel(W/2,1.533,.05,1.653,2.699,0x715344,'abarrotes')
      panel(W/2,2.768,.131,2.582,.645,0xf9eee6,'afiches')
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(!p.ochava) {
      if(i===1||(n>2&&i===n-2))vano(g,detalle,x,1.089,2.495,nogal,'madera',0xf8ede5)
      else{
        ventana(g,detalle,x,1.781,b*.585,1.169,cal,'cristal')
        if(detalle)rejas(g,x,1.779,.138,b*.592,1.16,cal)
      }
    }
    for(const y of [4.966,8.329])ventana(g,detalle,x,y,b*(i%2?.557:.678),1.217,0xccbd99,'visillo',.032,4)
  }
  if(detalle&&!p.ochava)garabato(g,.276,W*.316,.815,0x665045,.046)
}

function balconPotosiAldana(g,detalle){
  const {W,H,p,box,panel,band,arch}=g
  const n=p.ochava?1:p.calle==='POTOSÍ'?4:5, b=W/n
  if(!detalle){
    zocalo(g,.846,0xa9a08b)
    for(const y of [4.311,H-.131])band(y,.224,.302,cal)
    for(const y of [4.09,4.53,H-.31])band(y,.078,.181,0xceba94)
    for(let i=0;i<n;i++)box(i*b+.077,6.33,.036,.145,3.794,.13,cal)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5), puerta=p.ochava||i===1||i===n-1
    if(!detalle){
      arch(x,6.894,.168,.62,.77,.126,cal,0x604630,16,.102)
      panel(x,6.953,.172,1.301,.061,nogal)
    }
    ventana(g,detalle,x,5.845,1.243,2.106,nogal,'visillo')
    balcon(g,detalle,x,4.794,1.386,0xbfae9b,true,.41)
    if(puerta) {
      vano(g,detalle,x,p.ochava?1.805:1.526,3.244,0xe3d2ba)
      if(!detalle&&p.ochava)for(let k=0;k<3;k++)g.frame(x,1.764,.184-k*.034,1.934+.163*k,3.296+.124*k,cal,.068,.079)
    }else {
      ventana(g,detalle,x,2.226,1.239,2.112,nogal,'visillo')
      if(detalle)rejas(g,x,2.176,.174,1.283,2.012,0x834831)
    }
  }
  if(detalle&&p.ochava){
    panel(W*.112,2.781,.223,.381,.171,0x354745)
    g.label('1891',W*.112,2.776,.239,.331,.121,0xf4d378)
  }
}

function curvaPotosiAldana(g,detalle){
  const {W,H,p,band,box}=g
  const arco=p.curva?rotonda(g):null
  if(!detalle){
    if(arco){
      arco.losa(.013,3.299,.021,p.color)
      arco.losa(3.292,H-3.292,.53,p.color)
      for(const y of [3.297,9.74,H-.135])arco.losa(y,.151,.657,0xada391)
    }else{
      box(W/2,(H+3.305)/2,.226,W,H-3.305,.509,p.color)
      for(const y of [3.297,9.74,H-.135])band(y,.139,.577,0xaaa295)
      band(H-.059,.11,.067,0xb2a692)
    }
  }
  for(let i=0;i<3;i++){
    const tramo=arco?tangente(g,arco,i*4,(i+1)*4,.037):g
    const b=arco?tramo.W:W/3,x=arco?b/2:(i+.5)*b
    if(!detalle){
      tramo.panel(x,1.41,.023,b,2.674,0x977567,'piedra')
      for(let j=0;j<6;j++)tramo.panel(x,.164+.411*j,.034,b,.053,cal)
      for(let j=0;j<5;j++)tramo.panel(x+(j%2?-.217:.188),.369+.411*j,.041,.05,.408,cal)
    }
    if(arco||i===2)vano(tramo,detalle,x,b*.696,2.614,0x664039,'cortinaMetal',0x8e6d63,.067)
    const t=arco?tangente(g,arco,i*4,(i+1)*4,.574):g
    for(let j=0;j<3;j++)ventana(t,detalle,arco?t.W*.5:x,4.927+j*3.119,b*.746,1.33,0x80483a,'visillo',arco?.022:.514,3)
  }
}

export const potosiAldana={
  altoAldana,canteriaAldana,galeriaAldana,patioJardinAldana,casaRosadaAldana,
  tapiaPotosiAldana:casaRosadaAldana,verdePotosiAldana,balconPotosiAldana,curvaPotosiAldana,
}
