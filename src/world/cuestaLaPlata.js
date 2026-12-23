import { secciones } from './calzadaCuesta'
import { jardinPlata } from './agavesLaPlata'
import { centroSaludPlata, limitesCentroSalud, rotuloSalud } from './centroSaludPlata'
import { anchoBanda, baseCuesta, lomo, nivelCuesta, seccionesCuesta, seccionCuesta, sueloCuesta } from './pisoCuesta'
import { barrera, cal, pretil, roca, sillares } from './piezasConchupata'
import * as M from './oeste/materia'

const gris=0x90887b, acera=0xc5b9a6, arena=0xc0aa85
const caucho=0x615c53, amarillo=0xe0b452
const filas=seccionesCuesta
// El muro y la peña dicen su clase al dibujarse; lo demás va por su color.
const materia={mapa:M.tabla(
  [M.CAL,[cal,0xe5ded0,0xcabea9,0xe7ded1]],
  [M.ESTUCO,[0x973c35,0x995e49]],
  [M.HORMIGON,[gris,acera,arena,0xb9aa99,0xac9676,0xb1afa3,0xb09e83,0xb4a389]],
  [M.MORTERO,[0x968570]],
  [M.LABRADA,[0x92714e,0xa18862,0xa88a64]],
  [M.MADERA,[0x844333,0x554137]],
  [M.CALAMINA,[0xb8b5ab,0xd6d2c8,0xa09080,0x95958e]],
)}

function pavimento(g){
  secciones().forEach((b,j,todas)=>{
    const a=todas[j-1]
    if(!a)return
    for(const k of [0,1]){
      const [p,q,r]=a.bordes[k],[u,v,w]=b.bordes[k]
      g.paño(p,k?q:u,v,k?u:q,j%4===0?0xb9aa99:acera)
      g.paño(q,r,w,v,gris)
      pretil(g,q,v,.075,.086,arena)
    }
  })
  for(let i=0;i<18;i++){
    const p=(d,j)=>{
      const [,o,e]=seccionCuesta(d)
      const x=o+anchoBanda+(e-o-2*anchoBanda)*(i+j)/18
      return [x,nivelCuesta(x,d)+lomo(d)+.012,d]
    }
    for(const a of [-13.704,-13.186]){
      const b=a+.518
      g.paño(p(a,0),p(b,0),p(b,1),p(a,1),i%2?caucho:amarillo)
    }
  }
}

// Cada hilada toma la inclinación de la línea de coronación.
// El muro sube desde el vértice estrecho y se apoya en la roca al sur.
function pared(g,a,b){
  const [d,,s]=a,[z,,x]=b
  const alto=y=>.791-Math.min(.574,Math.max(0,(y+13.69)*.044))
  const c=nivelCuesta(s,d),l=nivelCuesta(x,z),p=c+alto(d),q=l+alto(z)
  const hondo=Math.min(sueloCuesta(s+.5,d),sueloCuesta(x+.5,z))-.38
  const inclinar=([u,y,v])=>[u,y+(q-p)*(v-d)/(z-d),v]
  const cara={materia:g.materia,paño:(A,B,C,D,col,clase)=>g.paño(inclinar(A),inclinar(B),inclinar(C),inclinar(D),col,clase)}
  const inicio=[s,d],fin=[x,z]
  // De sur a norte, para que las piedras den a la calle y no al cerro.
  sillares(cara,fin,inicio,Math.min(hondo,hondo+p-q),p,Math.round(d*213),d> -8.9,.405)
  const perfil=(r,y)=>[r[0]-.245,y,r[1]]
  pretil(g,perfil(inicio,p+.051),perfil(fin,q+.051),.424,.161,arena)
  pretil(g,perfil(inicio,p-.071),perfil(fin,q-.071),.371,Math.max(p-c,q-l)+.122,0xac9676)
}

function frente(x,d,h,ux,uz){
  const l=Math.hypot(ux,uz),a=ux/l,b=uz/l
  return (u,y,v=0)=>[x+a*u-b*v,h+y,d+b*u+a*v]
}

function placa(g,p,x,y,b,h,v,c){
  const l=x-b/2,r=x+b/2
  g.paño(p(l,y-h/2,v),p(r,y-h/2,v),p(r,y+h/2,v),p(l,y+h/2,v),c)
}

const anuncio=frente(8.192,8.635,12.81,.103,-4.431)
const paleta=[0x395da4,0x59a9bc,0xe4af3f,0x7eb28b,0x308573,0xd17036,0xd65d45]

function nicho(g){
  const p=frente(8.382,4.846,11.83,.246,-4.16)
  const arco=(i,r,d)=>p(r*Math.cos(i*Math.PI/11),.482+r*Math.sin(i*Math.PI/11),d)
  for(let j=0;j<11;j++){
    g.paño(arco(j,.533,.083),arco(j+1,.533,.083),p(0,.482,.083),p(0,.482,.083),0x352d26)
    g.paño(arco(j,.53,.117),arco(j+1,.53,.117),arco(j+1,.722,.115),arco(j,.722,.115),j%2?0x92714e:0xa18862)
    g.paño(arco(j,.53,.117),arco(j+1,.53,.117),arco(j+1,.511,.076),arco(j,.511,.076),0x493c2e)
  }
  placa(g,p,0,-.132,1.054,1.25,.081,0x45372b)
  for(const i of [-1,1])for(let j=0;j<3;j++)
    placa(g,p,i*.602,.276-.403*j,.167,.391,.098,0xa88a64)
  placa(g,p,0,-.759,1.174,.066,.133,gris)
}

function carteles(g){
  const p=anuncio
  placa(g,p,0,0,1.913,1.053,.064,0x9f345b)
  placa(g,p,0,-.254,1.128,.137,.086,amarillo)
  g.paño(p(.468,-.083,.093),p(.79,-.252,.093),p(.468,-.426,.093),p(.468,-.083,.093),amarillo)
  for(const i of [-1,1])for(let k=0;k<4;k++)
    g.globo(...p(i*.854,.386-.221*k,.083),.041,paleta[k+2])
}

function letreros(escribir){
  rotuloSalud(escribir)
  const texto=(p,s,b,h,x,y,d,c)=>escribir(s,b,h,c,(u,v)=>p(x+u,y+v,d))
  for(const [i,l] of [...'MENINOS'].entries()){
    const x=(i-3)*.205
    texto(anuncio,l,.199,.273,x,.214,.096,cal)
    texto(anuncio,l,.178,.247,x,.213,.108,paleta[i])
  }
  texto(anuncio,'CLUB',.417,.137,.419,-.026,.111,0xf5d593)
}

function costado(g){
  for(let i=2;i<=11;i++)pared(g,filas[i-1],filas[i])
  roca(g,[6.504,-.514],[8.444,3.473],9.41,
    [.69,1.061,1.22,1.658,1.811,1.921,1.781,1.643,1.356,1.232],1.187,2342)
  roca(g,[8.444,3.473],[8.129,13.041],9.72,
    [1.223,1.565,1.704,1.641,1.887,1.803,1.986,2.225,2.381,2.483,2.128,1.916],1.781,3124)
  nicho(g)
  carteles(g)
}

export function cuestaLaPlata(conjunto){
  conjunto(...baseCuesta,0,disco=>{
    limitesCentroSalud(disco)
    for(let i=1;i<filas.length;i++){
      const [a,o,e]=filas[i-1],[b,p,q]=filas[i]
      barrera(disco,[o,a],[p,b],.296)
      if(i>=2&&i<=11)barrera(disco,[e-.139,a],[q-.139,b],.317)
    }
    barrera(disco,[7.464,.112],[8.944,3.531],.593)
    barrera(disco,[8.944,3.531],[8.851,12.668],.728)
    return g=>{
      pavimento(g)
      costado(g)
      centroSaludPlata(g)
      jardinPlata(g)
    }
  },{cotaAbsoluta:true,inscripciones:letreros,materia})
}
