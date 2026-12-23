import { alero, balcon, ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { sillares } from './aldanaPiedra'
import { colgante } from './jardinFachada'

const hormigon=0xb8ae9f, adobe=0xb6a086, cedro=0x794434, sombra=0x322724

// Sobre el recinto, la cubierta del galpón cruza todo el ancho de la
// cancha. Sus correas arrancan detrás del tapial escalonado.
function naveSoriaAldana(g,detalle){
  const {W,box,quad,panel,flag}=g
  const b=W*.746,x=b/2+.312,d=-5.831,y=12.12
  if(!detalle){
    box(x,y/2,d-4.821,b,y,9.579,0xbd7858)
    for(let k=0;k<5;k++)for(let j=0;j<3;j++){
      panel(x+b*(k-2)/5,y*(j+.5)/3,d,b/5,y/3,0xd99a81,'ladrillo')
      box(x+b*(k-2.5)/5,y*(j+.5)/3,d+.015,.198,y/3,.264,hormigon)
    }
    for(let j=1;j<4;j++)box(x,y*j/3,d+.066,b,.18,.24,hormigon)
    g.arch(x,y,d+.109,b/2,3.197,.124,0x8b4031,0xbe7150,26,.095)
    const cubierta=(i,z)=>[x+b*.506*Math.cos(Math.PI*i/20),y+3.28*Math.sin(Math.PI*i/20),z]
    for(let i=0;i<20;i++)quad(cubierta(i,d+.073),cubierta(i+1,d+.073),cubierta(i+1,d-9.712),cubierta(i,d-9.712),0xa0664c)
    for(let k=1;k<=5;k++){
      const h=3.18*Math.sqrt(1-(k/3-1)**2)
      box(x+b*(k/6-.5),y+h/2,d+.092,.162,h,.154,hormigon)
    }
    for(let k=0;k<5;k++){
      const a=W*.741/5,h=3.485+.295*k
      box(a*(k+.5),h/2,-.17,a,h,.341,adobe)
      box(a*(k+.5),h,-.115,a+.044,.147,.52,0x8b7563)
    }
    sillares(g,0,W*.742,.1,1.403,[0xaa9a83,0xa98c67,0xb1977c])
    for(const k of lados){
      const a=W*.867+k*2.295
      box(a,2.21,-.1,1.441,4.39,.346,0xa79478)
      sillares(g,a-.71,a+.71,.082,4.297,[0xa7957a,0xafa38f,0xc1b199],.084,.47)
    }
    box(W*.86,6.186,-5.851,W*.227,4.811,6.538,0x97483e)
    for(const s of lados){
      const a=W*(.86+s*.119)
      quad([a,8.447,-2.573],[W*.86,9.658,-2.573],[W*.86,8.447,-2.573],[a,8.447,-2.573],0x9f483f)
      quad([a,8.472,-2.44],[W*.86,9.691,-2.44],[W*.86,9.691,-9.29],[a,8.472,-9.29],0x864a3d)
      g.line(W*.86,9.658,a,8.49,-2.413,.169,0xf3ecdd)
    }
    box(W*.86,6.352,-2.573,W*.217,.11,.137,0x923c33)
    g.frame(W*.86,7.661,-2.456,1.416,1.19,0xe7d9ba,.117,.221)
    panel(W*.867,1.857,.058,3.712,3.509,0xad6256,'cochera')
    panel(W*.867,4.445,.133,3.92,.696,0xf8f3de)
    for(let k=0;k<3;k++)panel(W*.867,4.692-.218*k,.174,3.855,.228,[0xcc3739,0xe6bc3d,0x29875a][k])
  }else{
    for(const f of [.165,.355,.598,.703,.759,.967])colgante(g,W*f,4.503,-.183,1.6,1.622)
    for(const f of [.738,.765,.958])colgante(g,W*f,5.148,-.709,1.287,1.862)
    g.railing(W*.867,3.551,.076,3.642,.662,nogal,true)
    g.ring(W*.867,4.461,.215,.29,.283,.055,0xa03b2d)
    for(const s of lados) {
      box(W*.867+1.896*s,4.51,.201,.04,2.3,.041,nogal)
      flag(W*.867+1.896*s,5.21,.201,.868,.451,s<0?[0xe23d35,0xeeb12b,0x308348]:[0x514e89,0x59a672,0xeba535,0xc83439])
    }
  }
  ventana(g,detalle,W*.86,7.707,1.32,1.024,cal,'cristal',-2.511)
}

function solarAldana(g,detalle){
  const {W,r,box,panel}=g
  const n=7,l=W/n
  if(!detalle){
    box(W/2,.42,-.094,W,.836,.255,0xaba193)
    box(W*.287,3.548,-6.39,W*.576,7.09,7.721,0xb97353)
    for(let j=0;j<3;j++)for(let i=0;i<4;i++)
      panel((i+.5)*W*.143,1.178+2.356*j,-2.509,W*.144,2.355,0xd2a085,'ladrillo')
    for(let k=0;k<n;k++){
      const h=2.968+.946*r()
      panel((k+.5)*l,h*.5,-.31,l,h,0xd98a61,'ladrillo')
      box(k*l+.113,1.809,-.018,.226,3.526,.31,hormigon)
      for(let j=0;j<4;j++){
        const a=k*l+.27+j*(l-.244)/4,b=(l-.244)/4,y=2.144+r()*.68
        panel(a+b/2,.722+y/2,.011,b,y,[0xa5a9a8,0x8d9698,0xa5a09a,0x878f8e][j],'metal')
        for(let t=0;t<5;t++)panel(a+.061+t*b/5,.722+y/2,.039,.037,y,0x767c7b)
      }
    }
  }else{
    for(let k=0;k<n;k++){
      const x=k*l+.116
      for(const s of lados)box(x+.082*s,4.321,.026,.026,1.697,.024,0x854f34)
      for(let j=0;j<5;j++)panel(x,3.65+.191*j,.045,.227,.022,0x734835)
      for(let j=0;j<4;j++)panel(x+.465+j*.636,1.895+.227*r(),.063,.613,.464+.287*r(),0x9eaaa4,'afiches')
    }
    for(const f of [.63,.782,.895])colgante(g,W*f,3.9,-.5,1.5,1.7)
  }
}

function arcosAldana(g,detalle){
  const {W,H,box,panel,arch}=g
  const alto=H>6,n=alto?4:5,paso=W/n
  alero(g,detalle,0xac9882)
  if(!detalle){
    zocalo(g,.62,0x9e8d74)
    if(alto){
      g.band(4.036,.119,.166,0xe6d3aa)
      for(let j=0;j<6;j++)panel(W/2,4.67+.505*j,.02,W,.032,0xeee4ce)
      panel(W*.416,2.136,.024,W*.792,2.891,0xe6e4de,'estuco')
    }
  }else if(alto){
    const x=W*.49
    g.label('MAS – IPSP',x,3.05,.041,1.847,.204,0x363e55)
    g.label('VICTOR HUGO',x,2.608,.041,2.539,.288,0x44729e)
    g.label('GOBERNADOR',x,2.157,.041,2.55,.283,0x477eae)
    g.frame(x,1.587,.047,.439,.423,0x416da1,.035,.028)
    g.line(x-.158,1.604,x-.044,1.476,.055,.051,0x45679b)
    g.line(x-.044,1.476,x+.161,1.723,.055,.05,0x45679b)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*paso, puerta=alto?i%2===0:i===2,b=puerta?1.607:1.152,h=puerta?2.692:1.827
    if(puerta)vano(g,detalle,x,b,h-.148,0xbeaa90,'madera',0xe8dbd1,.07)
    else ventana(g,detalle,x,2.692-h/2,b,h,nogal,'cortina',.052)
    if(!detalle){
      if(alto||puerta){
        arch(x,2.692,.174,b/2,.661,.171,0xc8ad88,0x553d2c,16,.099)
        for(const s of lados){
          const a=x+s*(b/2+.088)
          box(a,2.692-h/2,.084,.178,h,.174,0xcab99c)
          box(a,2.69,.138,.321,.167,.267,0xe0cfab)
        }
      }
    }else if(!puerta)rejas(g,x,1.935,.144,b,1.543,nogal)
    if(alto) {
      ventana(g,detalle,x,5.77,1.147,2.019,nogal,'visillo')
      balcon(g,detalle,x,4.665,1.436,0xad966f,true,.348)
    }
  }
}

// Puntales sobre la planta antigua, ladrillo hueco y vanos aún sin cristal.
function obraSeisAldana(g,detalle){
  const {W,H,band,panel,box}=g
  const n=Math.round(W/3.36),b=W/n
  if(!detalle){
    zocalo(g,1.231,0xae9882)
    band(3.681,.233,.552,hormigon)
    band(H-.125,.201,.377,hormigon)
    for(let i=0;i<n;i++){
      const x=(i+.5)*b
      panel(x,5.337,.271,b,3.167,0xd2835e,'ladrillo')
      panel(x,5.822,.289,b*.688,1.863,sombra)
      panel(x,5.705,.308,b*.683,1.623,0x453835)
      box(x,4.839,.257,b*.746,.079,.199,0x95755c)
      for(const s of lados)box(x+b*.25*s,5.872,.351,.068,1.977,.084,0xa8865a)
    }
  }else{
    for(let x=.248;x<W-.043;x+=.817){
      box(x,1.92,.348,.064,3.501,.066,0x916d4b)
      for(const s of lados)g.line(x,3.116,x+s*.286,3.583,.356,.042,0x957a5a)
    }
    for(let x=.189;x<W;x+=.377)box(x,3.475,.212,.088,.121,.678,0xaa8661)
  }
  for(let i=0;i<n;i++) {
    const a=(i+.5)*b
    if(i===0)vano(g,detalle,a,1.504,2.562,cedro,'madera')
    else if(i===n-1)ventana(g,detalle,a,2.564,1.309,.671,hierro,'cortina')
    else vano(g,detalle,a,1.987,2.659,cedro,'porton',0xac5944)
  }
}

function rejaSeisAldana(g,detalle){
  const {W,H,p,box,panel,band}=g
  if(!detalle){
    band(1.669,2.016,.017,0xa4c3bc)
    band(.422,.619,.034,0xd3d3c9)
    band(2.782,.073,.063,cal)
    band(H-.107,.119,.293,0x9da68b)
    if(p.ochava){
      box(W/2,3.169,.268,1.981,.136,.537,0xdaeccd)
      panel(W/2,1.636,.069,1.602,2.929,0x403c37)
      for(const s of [-1,0,1])box(W*.5+.547*s,3.846,.066,.125,.941,.219,0xb0bd9e)
    }
  }else if(p.ochava){
    for(let k=0;k<8;k++)panel(W/2+.203*(k-3.5),1.631,.13,.031,2.935,0xaf6857)
    g.grille(W/2,1.571,.141,1.48,2.178,.414,0xa85c55)
    g.label('1901',W*.862,3.071,.083,.279,.122,0xe3cb7d)
  }
  if(!p.ochava){
    for(let i=0;i<2;i++) {
      const x=W*(i?.72:.274)
      ventana(g,detalle,x,1.754,1.605,1.317,cal,'cristal')
      if(detalle)for(let k=0;k<6;k++)panel(x,1.204+k*.226,.131,1.641,.032,cal)
    }
  }
}

function adobeSeisAldana(g,detalle){
  const {W,p,panel}=g
  const rojo=p.estilo==='tejaSeisAldana'
  alero(g,detalle,rojo?0xdfc890:0xb1a792)
  if(!detalle){
    zocalo(g,rojo?1.167:.693,rojo?0x9e927e:0x968572)
    if(rojo)for(let j=0;j<6;j++)panel(W/2,1.537+j*.415,.017,W,.021,0x933b31)
    else if(p.calle==='ALDANA'){
      panel(W*.813,2.16,.036,W*.374,4,0x304e91,'cemento')
      garabato(g,.38,W*.44,1.506,0x716656)
    }
  }
  const n=p.ochava?1:Math.round(W/(rojo?4.019:3.179))
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    if(!p.ochava&&(i===1||!rojo&&i===3))vano(g,detalle,x,1.195,2.674,nogal,'madera',0xf2e4d9,.051)
    else{
      ventana(g,detalle,x,2.201,1.179,1.771,nogal,rojo?'visillo':'cortina',.052)
      if(detalle)rejas(g,x,2.188,.159,1.188,1.787,rojo?0x6f432f:0x584139)
    }
  }
}

export const seisAldana={
  naveSoriaAldana,solarAldana,arcosAldana,obraSeisAldana,rejaSeisAldana,
  adobeSeisAldana,tejaSeisAldana:adobeSeisAldana,
}
