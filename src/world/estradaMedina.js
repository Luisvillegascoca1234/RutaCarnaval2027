import { cal,hierro,lados } from './potosiNorteCasas'
import { cajaLuz,tejado } from './potosiCasas'
import { banderaRecogida } from './postigosHerrera'
import { ventana } from './carpinteria'

const plata=0xc1bebb, sombra=0x655c50, nogal=0x5c3024, miel=0xb56638
const crema=0xe8dbbe, naranja=0xe08e50, papel=0xf5ebda, violeta=0x533954

// En los tres portones bajo la torre las tablas cambian de sentido
// en las hojas y en la mitad de la altura. Recortar cada junta dentro
// del tablero evita que las diagonales pasen a través del marco.
export function espigaCaro(g,detalle,x,b,h,n=2,color=miel){
  const {box,panel,frame,line}=g,y=.141+h/2
  if(!detalle){
    panel(x,y,.046,b+.119,h+.095,0x3d3431)
    panel(x,y,.058,b,h,color,'madera')
    return
  }
  frame(x,y,.127,b,h,nogal,.053,.092)
  for(let i=0;i<n;i++){
    const a=x+b*((i+.5)/n-.5)
    box(a-b/(2*n),y,.081,.036,h,.063,nogal)
    for(const j of lados){
      const u=b/n,v=h/2
      for(let k=-u+.137;k<v-.024;k+=.137){
        const p=Math.max(0,-k),q=Math.min(u,v-k)
        const z=i%2===0?1:-1
        line(a+z*(p-u/2),y+j*(k+p),a+z*(q-u/2),y+j*(k+q),.084,.015,nogal)
      }
    }
  }
  for(const s of lados)box(x+.079*s,1.192,.139,.031,.119,.072,0xb78d5b)
}

function zaguanDeCaro(g,detalle){
  const {W,H,box,band}=g
  espigaCaro(g,detalle,W/2,W-.632,2.761)
  ventana(g,detalle,W*.521,4.336,1.493,1.201,0x584035,'cortina',.041,3)
  tejado(g,detalle,{metal:1,alto:.948,d:.32,fondo:2.607})
  if(!detalle){
    band(.478,.704,.035,0x755144)
    band(4.887,.071,.023,0xbc814b)
    box(W/2,3.223,.366,W,.117,.924,0x948571,.145)
    box(W/2,3.164,.761,W+.072,.155,.114,nogal)
    return
  }
  cajaLuz(g,W-.191,1.937,.032)
  for(let i=0;i<23;i++)box(W*(i+.5)/23,3.29,.367,.026,.029,.933,plata,.145)
  for(const s of lados)box(W/2+s*(W/2-.139),H*.476,.057,.046,H*.897,.063,nogal)
}

// Portón y puerta detrás de una reja de lanzas. Los tres cuerpos
// superiores tienen distinta profundidad. A la izquierda la terraza
// abalaustrada queda abierta sobre la última fila de cortinas.
function accesoMedina(g,detalle){
  const {W,p,box,panel}=g,d=p.retiro
  const a=.588*W
  espigaCaro(g,detalle,.293*W,.436*W,3.251,4,0xa35735)
  espigaCaro(g,detalle,.616*W,.142*W,3.129,2,0x8e4e2b)
  if(!detalle){
    box(W/2,.113,d/2,W,.173,d+.022,0x847b74)
    panel(W*.354,1.897,.015,.708*W,3.754,naranja)
    panel(W*.854,1.924,.015,.292*W,3.811,crema)
    box(W/2,.277,d-.053,W,.197,.151,0xa69c8e)
    for(const x of [.042,.525*W,.702*W,W-.039])box(x,1.514,d,.066,2.533,.062,plata)
    for(const y of [.46,2.293])box(W/2,y,d,W,.036,.049,plata)
    return
  }
  for(let i=0;i<3;i++)cajaLuz(g,W*.739+i*.283,1.479,.093)
  const n=Math.ceil(W/.183)
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n
    box(x,1.447,d,.028,2.427,.032,papel)
    g.quad([x-.039,2.628,d],[x+.039,2.628,d],[x,2.739,d],[x,2.739,d],plata)
  }
  for(const s of lados){
    box(a+.754*s,2.979,d-.287,.043,.042,.693,plata)
    box(a+.754*s,2.741,d,.032,.561,.032,plata)
  }
  box(a,2.979,d,1.541,.044,.036,plata)
}

function placaDeMedina(g,x,d,b){
  const y=4.438,c=x-b*.298
  g.panel(x,y,d,b,1.016,violeta)
  g.frame(x,y,d+.013,b,1.016,papel,.021,.044)
  // Emblema circular rodeado de figuras pequeñas y manos en «U».
  for(const s of lados){
    g.line(c+s*.051,y-.461,c+s*.228,y-.219,d+.017,.074,miel)
    g.line(c+s*.228,y-.219,c+s*.351,y+.142,d+.017,.043,miel)
  }
  g.ring(c,y+.057,d+.027,0,0,.187,0x45989f)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    g.ring(c+.235*Math.cos(a),y+.057+.235*Math.sin(a),d+.033,0,0,.048,
      [0xedd26d,0xc36542,0x9eb881,papel][i%4],7)
  }
  g.label('CISAM',c,y-.324,d+.033,.428,.086,papel)
  const u=x+.185*b
  for(const [texto,h,alto] of [['CONSULTORA INTEGRAL EN',.327,.127],['SALUD MENTAL ORURO S.R.L.',.172,.126],
    ['PSIQUIATRÍA - PSICOLOGÍA',-.039,.095],['BIENESTAR ES SALUD MENTAL',-.248,.079]]){
    g.label(texto,u,y+h,d+.022,b*.592,alto,cal)
  }
}

function estradaMedina(g,detalle){
  const {W,H,box,panel,p}=g
  const base=3.452,iz=.355*W,ancho=.341*W,der=iz+ancho,h=(H-base-1.116)/4
  const vidrio=(iz+.261)/2,c=iz+ancho/2,x=(W+der)/2-.133,d=p.retiro
  accesoMedina(g,detalle)
  if(!detalle){
    box(iz/2,(H+base-1.027)/2,d/2,iz,H-base-1.027,d,plata)
    box(.139,(H+base)/2,d/2,.279,H-base,d+.226,naranja)
    box(c,(H+base)/2,d/2,ancho,H-base,d+.226,naranja)
    box((W+der)/2,(H+base)/2,d*.293,W-der,H-base,d*.586,crema)
    box(c,H+.018,d/2,ancho+.109,.111,d+.37,0xa2957d)
    box((W+der)/2,H+.226,-.31,W-der+.095,.187,2.27,plata)
    for(let k=0;k<2;k++){
      const a=W*.16+1.313*k
      g.round(a,H-.153,H+1.075,-3.46,.579,0x897b6a,.547,14)
      g.round(a,H+1.072,H+1.339,-3.46,.599,sombra,.208,14)
    }
  }else{
    for(const y of [H-.853,H-.394,H-.114])box(vidrio,y,d,iz-.227,.062,.066,cal)
    for(let i=0;i<3;i++)box(.319+(iz-.401)*i/2,H-.539,d,.051,.996,.057,cal)
    g.label('EDIFICIO',.731,3.851,d+.041,.787,.113,hierro)
    g.label('ESTRADA & MEDINA',vidrio,3.629,d+.041,iz-.44,.173,hierro)
    placaDeMedina(g,c,d+.151,ancho-.168)
    banderaRecogida(g,vidrio-.497,base+h+.612,d+.05,2.338)
    banderaRecogida(g,vidrio-.519,H-1.624,d+.081,1.453)
  }
  for(let i=0;i<4;i++){
    const y=base+h*(i+.563)
    if(!detalle){
      panel(vidrio,y,d+.027,iz-.27,h-.567,i<2?0x9eaea8:0xccccbb,i<2?'espejo':'visillo')
      box(vidrio,y-.46*h,d,iz-.267,.197,.085,i===0?plata:0x868e91)
    }else{
      for(let j=-1;j<=1;j++)panel(vidrio,y+j*.266*h,d+.054,iz-.262,.047,plata)
      panel(vidrio+.728,y,d+.053,.034,h-.558,plata)
    }
    ventana(g,detalle,x,y-.106,W-der-.559,1.368,0xb3a489,'cristal',d*.586+.031,3)
  }
}
export const casasMedina={estradaMedina,zaguanDeCaro}
