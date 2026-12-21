import { ventana } from './carpinteria'
import { cajaLuz } from './potosiCasas'
import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { calamina } from './rodriguezPiezas'

const perla=0xded8c8,gris=0x858781,grafito=0x5a605b,hojalata=0x899497, madera=0x765643
const carmin=0x963838, azul=0x253e5a

// En el quiebro del último tramo de Herrera la fachada de la misión
// tiene tres cuerpos. El central vuela sobre una hilera de rejas blancas.
function rejaDeRombos(g,detalle,x,y,b,h,d){
  ventana(g,detalle,x,y,b,h,grafito,'visillo',d,3)
  if(!detalle)return
  g.frame(x,y,d+.176,b,h,cal,.041,.056)
  g.grille(x,y,d+.188,b,h,b*.187,perla)
  for(let k=1;k<8;k++)g.box(x+b*(k/8-.5),y,d+.191,.027,h,.031,perla)
}

function hojaGris(g,detalle,x,b,h,alto){
  const {box,panel}=g
  if(!detalle){
    panel(x,.142+h/2,.087,b+.094,h+.075,hierro)
    panel(x,.142+h/2,.104,b,h,alto?0x92928c:0x687276,'metal')
    box(x,h+.268,.297,b+.341,.113,.602,perla)
    if(alto)panel(x,h-.021,.121,b,.331,hierro,'cristal')
    return
  }
  g.frame(x,h/2+.14,.204,b,h,gris,.061,.196)
  const color=alto?0x929893:0x626c71
  for(const s of lados){
    const a=x+s*b*.25
    const n=alto?4:2, l=(h-(alto?.423:0))/n
    for(let j=0;j<n;j++)g.frame(a,.143+(j+.5)*l,.143,b*.5-.172,l-.112,color,.042,.067)
    box(x+s*.09,1.187,.161,.031,.157,.066,hierro)
  }
  if(alto)for(let j=-3;j<=3;j++)panel(x+j*b/8,h-.021,.16,.025,.338,gris)
}

function cartelInfantil(g,x,y,d){
  const {label,panel,ring}=g
  const colores=[0x2b4876,0x4a89a2,0xe7c449,0x7bce8b,0x297954,0xe88742,0xc45744]
  panel(x,y,d,2.134,1.238,0x9b3161)
  panel(x,y,d+.008,1.984,.954,0xaf4159)
  label('SALÓN DE EVENTOS',x,y+.49,d+.015,1.211,.079,cal)
  label('FIESTAS INFANTILES',x,y+.399,d+.015,1.197,.073,cal)
  for(const [i,c] of [...'MENINOS'].entries()){
    const a=x+(i-3)*.207,z=y+.116+.021*Math.sin(i*1.91)
    label(c,a,z,d+.022,.222,.302,cal)
    label(c,a,z,d+.032,.196,.276,colores[i])
    ring(x-.547+i*.14,y-.386,d+.027,0,0,.054,colores[6-i])
  }
  label('CLUB',x+.547,y-.219,d+.025,.56,.183,0xf3cd75)
  for(const s of lados)for(let i=0;i<3;i++){
    const a=x+s*(.928-i*.026),u=y+.407-.372*i
    ring(a,u,d+.022,0,0,.064,colores[(i*2+s+4)%7])
    g.line(a,u-.049,a+.017,u-.156,d+.024,.008,perla)
  }
}

function misionMaranata(g,detalle){
  const {W,H,p,box,panel}=g
  const ala=p.ala,franja=ala==='centro',previa=ala==='norte'
  const top=H-.493
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,p.color,'estuco',3.036,2.606)
    zocalo(g,.412,0x968a76,'cemento',.022)
    g.band(H-.252,.504,franja?1.302:.677,perla)
    if(franja){
      box(W/2,3.12,.317,W,.254,.651,0xada18a)
      box(W/2,(3.181+top)/2,.357,W,top-3.171,.742,p.color)
      for(const f of [.029,.968])box(W*f,4.901,.757,.096,3.81,.116,hojalata)
    }else{
      const a=previa?.18:W-.184
      box(a,top/2,.128,.105,top,.111,hojalata)
    }
    const n=Math.round(W/.472)
    for(let k=0;k<n;k++){
      const x=W*(k+.5)/n
      panel(x,top/2,.03,.049,top,gris)
      if(franja)panel(x,(top+3.206)/2,.747,.046,top-3.206,gris)
    }
  }
  if(franja){
    const paso=W/8
    for(let i=0;i<8;i++){
      const x=(i+.5)*paso
      rejaDeRombos(g,detalle,x,2.064,paso*.784,1.516,.06)
      ventana(g,detalle,x,H-1.565,paso*.762,1.657,grafito,'cortina',.773,2)
      if(!detalle&&i%2===0)box(x-paso*.5,1.556,.086,.155,2.958,.143,perla)
    }
    if(detalle)cartelInfantil(g,W*.847,H-3.143,.798)
    return
  }
  const b=previa?1.921:2.028
  for(const f of previa?[.235,.622]:[.374,.788]){
    ventana(g,detalle,f*W,H-1.733,b,1.172,grafito,'visillo',.084,4)
    if(!previa)rejaDeRombos(g,detalle,f*W,2.012,b,1.449,.062)
  }
  hojaGris(g,detalle,W*(previa?.887:.11),1.514,2.886,true)
  if(previa){
    hojaGris(g,detalle,.525*W,W*.344,2.95,false)
    if(detalle){
      cajaLuz(g,.323*W,2.288)
      g.line(W*.321,2.442,W*.314,4.663,.08,.044,gris)
      const x=W*.594
      box(x,4.012,.171,1.829,.913,.198,perla)
      g.label('MISIÓN EVANGÉLICA',x,4.196,.284,1.561,.154,azul)
      g.label('MARANATA',x,3.876,.284,1.64,.301,carmin)
      g.line(W*.565,H-.114,W*.581,H-.429,.69,.037,0x775441)
    }
  }
}

function paredDelQuiebro(g,detalle){
  const {W,H,box,panel}=g
  calamina(g,detalle,0x9e937d,0x745746,2.133,.397,.164)
  if(!detalle){
    g.mosaico(W/2,H/2,.021,W,H,0xd7b69f,'estuco',2.8,2.2)
    zocalo(g,.587,0x905041,'cemento',.031)
    box(.831*W,H/2,.174,.47,H,.431,0xcfa784)
  }else{
    garabato(g,.05*W,.566*W,.835,0x34647b,.062)
    garabato(g,.281*W,.715*W,.592,hierro,.073)
    garabato(g,.249*W,.74*W,1.546,0x483a37,.066)
    panel(.428*W,H-.497,.074,.656,.437,0x44536b)
    g.label('PLANIFICACIÓN',.428*W,H-.48,.093,.571,.06,cal)
  }
}

function vanoTapiadoLaPlata(g,detalle){
  const {W,H,p,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xe8bea1,'ladrillo',2.331,1.672)
    g.band(H-.197,.315,.104,0x917d69)
    for(const f of [.012,.456,.988])box(f*W,H/2,.043,.179,H,.178,0x9b8d76)
  }
  for(const f of p.ventanas){
    const x=f*W
    if(!detalle){
      g.frame(x,1.869,.123,1.624,1.587,madera,.128,.142)
      panel(x,1.869,.054,1.622,1.586,0xdc9c71,'ladrillo')
    }else garabato(g,x-.561,x+.678,1.508,0x59605c,.069)
  }
  if(detalle){
    for(const f of [.017,.45,.962])for(let k=0;k<3;k++)
      box(f*W+.052*k,H+.31,.025,.021,.782+.124*g.r(),.024,hierro)
    garabato(g,.041*W,W*.251,1.166,0x36424b,.053)
    garabato(g,.358*W,W*.554,1.274,hierro,.053)
  }
}

export const esquinaMaranata={misionMaranata,paredDelQuiebro,vanoTapiadoLaPlata}
