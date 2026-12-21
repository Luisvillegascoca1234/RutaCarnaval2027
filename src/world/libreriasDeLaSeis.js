import { ventana } from './carpinteria'
import { expositor } from './imprentasAyacucho'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'
import { cal, hierro, lados, nogal, vano } from './potosiNorteCasas'

const grisClaro=0xab9a85,oroPapel=0xf8bf55
const cobre=0xbb614c, arcilla=0xa04e38, piel=0xe0af8a, ocre=0xe2b565
const granate=0x8a2725,rojo=0xc54332,azul=0x304074,tinta=0x393045,oliva=0x5c922b

// El frente de la primera planta es más corto. Se ve el parapeto
// bajo y el cristal del primer piso metido bajo el voladizo.
function torreDeLaLibreria(g,detalle,b){
  const {H,W,box,panel}=g
  const alto=(H-4.115)/4
  const lado=g.plano(b,1.463,b,0)
  if(!detalle){
    box(b/2,H/2,.728,b,H,1.456,piel)
    box(W/2,.079,.736,W,.177,1.481,0x978578)
    panel((b+W)/2,1.599,.019,W-b,2.834,0x756a57,'oficina')
    box(b/2,H-.167,1.164,b+.086,.319,2.441,arcilla)
    box(b/2,H-.022,1.277,b+.123,.104,2.426,piel)
  }
  for(let j=0;j<4;j++){
    const y=4.115+alto*j,h=alto-.672,d=j?2.256:1.531
    const x=b*.534,w=b*.557
    if(!detalle){
      box(b/2,y+.109,d*.49,b,.446,d*1.037,cobre)
      box(b/2,y+.391,d*.49,b,.135,d*1.067,arcilla)
      box(x,y+h/2+.27,d/2,w,h,d,tinta)
      panel(x,y+h/2+.27,d+.014,w-.067,h-.058,j%2?0x8eabc7:0x87b3e3,'espejo')
      for(const s of lados){
        const a=x+s*(w/2+.468)
        panel(a,y+h/2+.267,1.489,.886,h,0x61453d)
        box(a,y+.479,d*.496,.928,.311,d,0xd69877)
        box(a,y+.667,d*.496,1.036,.101,d+.041,0xefd2a5)
        if(j)g.plano(x+s*w/2,d,x+s*w/2,1.447).panel((d-1.447)/2,y+h/2+.218,.016*s,d-1.442,h,0x577686,'espejo')
      }
      lado.panel(.779,y+h/2+.276,.021,1.248,h,0x543f36)
      lado.band(y+.245,.309,.067,cobre)
      continue
    }
    for(const k of [-1,0,1])panel(x+k*w/4,y+h*.5+.277,d+.037,.027,h,tinta)
    for(const k of [-1,1])panel(x,y+h*.5+.277+k*h*.182,d+.041,w,.019,tinta)
    if(j===0){
      g.railing(b*.162,y+.648,1.566,.886,.574,0x79473d)
      g.railing(b*.886,y+.648,1.561,.939,.574,0x79473d)
    }
  }
}

function letreroEstudiante(g,b,d){
  const {panel,label,ring,line}=g,y=3.646
  panel(b/2,y,d,b-.099,1.469,0xe2d7c6)
  label('Librería y Papelería',b*.334,y+.496,d+.017,b*.308,.18,granate)
  label('“El Estudiante”',b*.326,y+.196,d+.017,b*.367,.292,tinta)
  label('material escolar',b*.332,y-.126,d+.017,1.706,.128,tinta)
  label('y papelería en general',b*.332,y-.347,d+.017,1.918,.12,tinta)
  label('Ink-mate',b*.635,y+.311,d+.019,b*.183,.244,tinta)
  // Cuadernos bajo el brazo y estuche de tintas en el extremo opuesto.
  const x=b*.087
  ring(x,y+.373,d+.029,0,0,.231,oroPapel)
  ring(x+.027,y+.287,d+.043,0,0,.188,0xdba578)
  for(const s of lados){
    ring(x+.087+s*.057,y+.319,d+.057,0,0,.026,tinta)
    line(x,y-.043,x+s*.136,y-.487,d+.038,.104,granate)
    line(x+s*.136,y-.48,x+s*.136+.142,y-.517,d+.044,.11,hierro)
  }
  panel(x,y-.057,d+.052,.329,.363,cal)
  line(x-.15,y+.081,x-.251,y-.208,d+.058,.143,granate)
  for(let i=0;i<5;i++){
    const a=b*.778+i*b*.043
    panel(a,y+.121,d+.037,.17,.652,0x534353)
    panel(a,y+.516,d+.029,.084,.142,tinta)
    panel(a,y+.016,d+.041,.178,.292,[granate,oliva,azul,oroPapel,rojo][i])
  }
  label('CANON   EPSON',b*.791,y-.513,d+.028,1.577,.147,azul)
}

function elEstudiante(g,detalle){
  const {W,panel,box,label}=g
  const b=W*.748, x=(W+b)/2
  torreDeLaLibreria(g,detalle,b)
  if(!detalle){
    panel(.351*b,1.542,1.482,b*.599,2.687,0xd5cba9,'libros')
    panel(.811*b,1.541,1.481,b*.277,2.681,0x46312c)
    box(b/2,3.646,1.714,b,1.534,.208,0x968276)
    for(const a of [.079,b*.639,b-.088,W-.057])box(a,1.575,1.511,.093,2.894,.12,ocre)
    box(x,1.918,1.537,W-b-.23,1.367,.084,oliva)
    return
  }
  letreroEstudiante(g,b,1.833)
  for(let i=0;i<24;i++){
    const x=b*(i+.5)/24
    box(x,1.608,1.592,.031,2.769,.036,ocre)
    if(i%2===1)box(x-.059,2.413,1.586,.027,.706,.032,ocre)
  }
  for(const h of [.296,1.114,2.267,2.847])box(b/2,h,1.584,b,.032,.035,ocre)
  for(let i=0;i<=12;i++)box(b+(W-b)*i/12,1.678,1.484,.027,2.972,.029,hierro)
  panel(x,1.756,1.594,W-b-.489,.854,0x92c76f,'afiches')
  label('CENTRO INTEGRAL',x,2.404,1.608,W-b-.392,.166,0xffff87)
  label('PELUQUERÍA',x,2.221,1.608,W-b-.599,.132,cal)
  colgante(g,b+.067,4.239,1.484,.886,0xf6d641,(f,u,v,d)=>{
    f.label('ESTÉTICA FACIAL',u,v+.191,d,1.361,.204,0x225c33)
    f.label('Y CORPORAL',u,v-.057,d,1.201,.198,0x225c33)
    f.label('FOREVER LIVING',u,v-.276,d,1.258,.15,oliva)
  },1.54)
  colgante(g,W-.161,4.796,.617,3.117,0x5e4772,(f,u,v,d)=>{
    for(let j=-1;j<=1;j++){
      f.ring(u,v+j*.961,d,.237,.377,.059,oroPapel)
      f.ring(u,v+j*.961,d+.01,0,0,.167,0xd79874)
    }
  },1.492)
}

function libreriaLatina(g,detalle){
  const {W,H,box,panel,band,label}=g
  const x=W*.802,ventanas=[[.822,1.591,2],[.483,2.116,3],[.151,1.135,2]]
  puertaVieja(g,detalle,W*.146,1.283,2.947,0x814633,.061,4)
  vano(g,detalle,W*.471,2.103,2.481,rojo,'cortinaMetal',0x364574)
  for(const [f,b,n] of ventanas)
    ventana(g,detalle,W*f,5.218,b,1.429,nogal,'visillo',.044,n)
  if(!detalle){
    g.mosaico(W/2,5.854,.012,W,H-3.873,0xceae88,'estuco',4.215,4.03)
    band(H-.661,.146,.12,0xbfa185)
    band(H-.29,.154,.263,0xdfc19b)
    band(H-.114,.171,.423,0x957154)
    panel(W/2,1.863,.019,W,3.506,rojo,'estuco')
    panel(W*.464,3.194,.026,W*.397,.841,0xd4a447,'estuco')
    panel(W*.14,1.871,.039,W*.28,3.518,azul,'estuco')
    panel(x,1.458,.057,2.689,2.592,0xb29b7f,'libros')
    panel(x+.337,1.43,.066,1.251,2.395,0x3a3231)
    box(x,3.06,.216,2.977,.745,.412,rojo)
    box(x,3.504,.28,3.069,.178,.612,0xd39b57)
    return
  }
  for(const h of [4.812,5.236,5.679])for(const [f,b] of ventanas)
    panel(W*f,h,.127,b,.039,nogal)
  box(W*.281,2.671,.096,.035,1.877,.074,grisClaro)
  cajaLuz(g,W*.306,1.934,.157)
  panel(W*.303,2.361,.161,.412,.186,0x564839)
  label('1280',W*.303,2.36,.177,.348,.123,ocre)
  panel(W*.464,2.849,.122,2.126,.342,0xc1b7a2)
  label('MINOLTA',W*.464,2.84,.134,1.168,.203,tinta)
  label('tigo',W*.141,3.331,.091,1.013,.398,cal)
  label('GRUPO MILCAR',x,3.231,.439,1.676,.233,cal)
  label('LATINA',x,2.907,.441,1.039,.199,cal)
  letrasVerticales(g,'STABILO',x-1.453,1.857,.121,1.57,.235,cal)
  expositor(g,x-.837,.882,.353,.687,1.473,3)
  panel(x+.496,.636,.219,.64,1.003,0x9cbb98,'libros')
  colgante(g,x-1.323,3.49,1.949,.892,0x752729,(f,u,v,d)=>{
    f.label('LIBRERÍA',u,v+.228,d,1.218,.183,cal)
    f.label('LATINA',u,v-.122,d,1.74,.39,cal)
  })
}

export const libreriasEnLaSeis={elEstudiante,libreriaLatina}
