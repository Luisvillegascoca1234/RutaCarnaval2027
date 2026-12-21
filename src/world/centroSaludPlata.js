import { random } from './path'
import { barrera, cal, elevar, lados, pretil } from './piezasConchupata'

const marfil=0xe5ded0, ceniza=0xb09e83, gris=0xb1afa3, cedro=0x844333
const azul=0x35444b, hueso=0xcabea9, zinc=0xb8b5ab, lacre=0x973c35, carbon=0x473e35

// Fachada local en una línea quebrada. Desde el parque el largo
// pabellón blanco termina en un cuerpo más alto que mira a la cuesta.
function lienzo(g,[x,z],[a,b]){
  const w=Math.hypot(a-x,b-z),u=(a-x)/w,v=(b-z)/w
  const p=(s,y,d)=>[x+s*u-d*v,y,z+s*v+d*u]
  const caja=(s,y,d,l,h,t,c)=>g.caja(...p(s,y,d),l,h,t,c,-Math.atan2(v,u))
  return {p,caja,w}
}

function ventanal({caja},x,y,b,h,n,marco,d){
  caja(x,y,d,b+.124,h+.136,.126,marco)
  for(let k=0;k<n;k++){
    const s=x+b*((k+.5)/n-.5)
    caja(s,y,d-.074,b/n-.061,h,.068,k%3===1?0x65767a:azul)
    if(k%4===1)caja(s,y-.221,d-.116,b/n-.099,h-.548,.019,0xa6987c)
  }
  caja(x,y+h*.216,d-.126,b,.054,.05,marco)
  caja(x,y-h/2-.071,d-.06,b+.281,.129,.324,hueso)
}

function faldon(g,{p},a,b,y,h,r,tono,w){
  const n=Math.ceil(w/.851)
  for(let j=0;j<n;j++){
    const u= -.35+j*w/n,v=u+w/n
    const c=r()<.42?tono:r()<.571?0xa09080:zinc
    g.paño(p(u,y,a),p(u,h,b),p(v,h,b),p(v,y,a),c)
    g.viga(p(u,y+.007,a),p(u,h+.007,b),.028,0x817a71)
  }
  g.viga(p(-.36,y,a),p(w-.35,y,a),.117,0x897765)
}

function bloqueLargo(g){
  const f=lienzo(g,[-34.417,-16.775],[-8.312,-2.031])
  const {w,caja}=f,r=random(49125)
  caja(w/2,12.386,2.38,w,10.839,4.905,marfil)
  caja(w/2,11.87,6.705,w,9.842,3.983,hueso)
  caja(w/2,15.979,-.359,w+.021,3.598,.672,cal)
  caja(w/2,14.342,-.544,w+.136,.259,.803,gris)
  caja(w/2,17.852,-.391,w+.876,.204,1.783,hueso)
  for(let j=0;j<9;j++){
    const x=(j+.528)*w/9
    ventanal(f,x,12.761,2.11,1.373,3,cedro,-.154)
    const b=j===0||j===7?1.624:2.426
    ventanal(f,x,16.27,b,1.419,b<2?2:4,cedro,-.739)
    caja(x,15.158,-.731,b+.183,.527,.243,0xe7ded1)
    if(j%2===0)caja(w*j/9,16.072,-.806,.208,3.359,.278,marfil)
    ventanal(f,x,15.543,2.521,1.213,4,carbon,8.774)
    caja(x,14.619,8.769,2.415,1.458,.219,0x6e6659)
  }
  // Dos pendientes de distinta altura y planchas repuestas en la
  // cubierta posterior, visible desde el pretil de Conchupata.
  caja(w/2,17.46,2.151,w+.057,1.197,5.472,0xb39d80)
  caja(w/2,17.939,2.082,w+.136,.431,5.614,gris)
  faldon(g,f,-1.287,4.886,18.078,18.532,r,0xd6d2c8,w+.741)
  faldon(g,f,4.709,9.32,17.482,16.728,r,0x95958e,w+.741)
  caja(w/2,16.86,6.49,w-.04,.368,3.217,ceniza)
  caja(w/2,17.023,5.596,w-.061,.419,1.746,gris)
  for(const i of lados){
    const a=w*(i+1)/2
    caja(a,17.921,2.172,.132,.375,5.018,ceniza)
    caja(a,16.862,6.218,.136,.393,3.083,hueso)
    caja(a,15.483,8.912,.137,1.614,.352,marfil)
  }
}

const quiebro=[[-8.491,-.876],[-3.906,1.81],[-1.103,6.337],[-1.188,16.754],
  [-8.806,17.173],[-12.257,2.01],[-8.491,-.876]]
const centro=[-6.257,7.711]
function balcones(g){
  for(let i=1;i<quiebro.length;i++){
    const f=lienzo(g,quiebro[i-1],quiebro[i]),{caja,p,w}=f
    caja(w/2,12.374,.301,w+.07,11.892,.691,i>3?0x995e49:hueso)
    const voladizo=i<3
    for(const h of [14.242,18.352]){
      caja(w/2,h,0,w+.063,.218,.517,gris)
      const r=voladizo?1.099:.392
      caja(w/2,h,-r*.471,w+.331,.172,r+.252,marfil)
      if(h>16){
        caja(w/2,h-.055,-r,w+.213,.157,.091,ceniza)
        g.paño(p(0,h,.117),p(w,h,.117),[centro[0],h+1.041,centro[1]],p(0,h,.117),zinc)
      }
    }
    if(voladizo){
      ventanal(f,w*.431,12.976,w*.711,1.367,5,cedro,-.101)
      ventanal(f,w*.538,15.914,w*.748,2.265,5,cedro,-.114)
      caja(w*.5,15.311,-1.021,w+.137,.068,.076,cedro)
      caja(w*.5,14.513,-1.021,w+.105,.194,.117,ceniza)
      for(let j=0;j<=25;j++)caja(j*w/25,14.94,-1.016,.031,.871,.028,carbon)
      for(const a of [0,w])caja(a,16.281,-1.022,.093,3.991,.101,cedro)
    }else{
      for(let j=0;j<3;j++){
        const s=(j+.5)*w/3
        ventanal(f,s,16.522,w*.229,1.474,4,cedro,-.09)
        if(i===3&&j===1){
          caja(s,13.241,-.124,w*.199,2.393,.14,cedro)
          caja(s,13.264,-.208,w*.156,2.245,.061,0x554137)
        }else ventanal(f,s,12.972,w*.219,1.285,3,cedro,-.091)
      }
    }
    caja(.054,14.959,-.087,.218,5.053,.193,gris)
  }
}

const inicio=[-36.818,-23.427],fin=[-5.412,-4.114]
const aviso=[-9.512,-6.812,13.617]
const letrero=g=>lienzo(g,aviso,[aviso[0]+3.79,aviso[1]+2.331])

function tapia(g){
  const f=lienzo(g,inicio,fin)
  const {w,caja}=f
  caja(w/2,9.879,.152,w,6.629,.408,0x968570)
  caja(w/2,13.261,.139,w+.103,.173,.493,0xb4a389)
  for(let i=0;i<=13;i++){
    caja(w*i/13,10,.128,.298,6.918,.521,ceniza)
    caja(w*i/13,13.511,.134,.247,.176,.431,hueso)
  }
  for(const [a,b] of [[fin,quiebro[1]],[inicio,[-38.714,-14.9]]]){
    pretil(g,[a[0],12.97,a[1]],[b[0],12.97,b[1]],.518,5.793,ceniza)
  }
  const placa=letrero(g),y=aviso[2]
  placa.caja(0,y,-.163,3.744,1.891,.169,lacre)
  placa.caja(0,y,-.266,3.661,1.783,.074,cal)
  for(const i of lados){
    const s=i*1.397
    placa.caja(s,y+.388,-.316,.457,.138,.055,lacre)
    placa.caja(s,y+.388,-.316,.149,.458,.056,lacre)
  }
}

// Las cotas del pabellón se dibujaron para la rasante anterior de La Plata.
// La puerta lateral queda ahora a un paso de la calzada alta de la cuesta.
const alza=1.71
export function rotuloSalud(texto){
  const {p}=letrero()
  for(const [palabra,b,h,x,t] of [['CENTRO',1.593,.264,0,.604],['DE',.486,.131,0,.358],
    ['SALUD',1.696,.297,0,.112],['ITALIANA',.739,.107,-1.4,.037],['BOLIVIANA',.771,.107,1.4,.037],
    ['ATENCIÓN MEDICINA',2.943,.181,0,-.195],['ODONTOLOGÍA',1.831,.168,.512,-.414],
    ['ENFERMERÍA',1.663,.174,.542,-.646]])
    texto(palabra,b,h,lacre,(u,v)=>p(x-u,aviso[2]+alza+t+v,-.332))
}

export function limitesCentroSalud(disco){
  for(let i=0;i<9;i++)disco(-34.677+i*2.934,-12.109+i*1.663,4.546)
  for(let i=0;i<5;i++)disco(-5.152,3.294+i*2.749,3.328)
  barrera(disco,inicio,fin,.387)
  barrera(disco,fin,quiebro[1],.412)
  barrera(disco,inicio,[-38.714,-14.9],.365)
  for(let i=1;i<quiebro.length;i++)barrera(disco,quiebro[i-1],quiebro[i],.446)
}

export function centroSaludPlata(calle){
  const g=elevar(calle,alza)
  bloqueLargo(g)
  balcones(g)
  g.caja(-.303,11.892,11.426,2.782,.347,10.119,hueso,.019)
  g.caja(-.517,11.683,14.743,2.786,.354,4.184,ceniza,.019)
  tapia(g)
}
