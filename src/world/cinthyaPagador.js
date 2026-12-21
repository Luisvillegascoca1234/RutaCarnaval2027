import { cajaLuz, colgante } from './potosiCasas'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cubiertaOchava } from './cubiertaOchava'

const morado=0x673657, cereza=0x952952, oro=0xdec440, marfil=0xe5cbb0
const azul=0x2e4789, noche=0x1a2957, barro=0x967764

function marquesina(g,detalle,x,b){
  // El panel de Farmacia Cinthya abarca algo más de un cuarto de
  // circunferencia. Las letras siguen la tangente de la chapa.
  const angulo=1.092,radio=b*.5/Math.sin(angulo), fondo=.096-radio*Math.cos(angulo)
  const punto=(a,y,r=radio)=>[x+r*Math.sin(a),y,fondo+r*Math.cos(a)]
  if(!detalle){
    const n=18
    for(let k=0;k<n;k++){
      const a=angulo*(2*k/n-1),c=angulo*(2*(k+1)/n-1)
      for(const [z,h,tono] of [[2.917,.043,marfil],[2.96,.321,cereza],[3.281,.042,oro],[3.323,1.187,morado],[4.51,.034,marfil]]){
        g.quad(punto(a,z),punto(c,z),punto(c,z+h),punto(a,z+h),tono)
      }
      for(const y of [2.917,4.544]){
        const borde=t=>[punto(t,y)[0],y,0]
        g.quad(punto(a,y),punto(c,y),borde(c),borde(a),y>4?0x746e63:0x634c4b)
      }
    }
    return
  }
  for(const [texto,y,m,paso,h,col] of [
    ['FARMACIA',4.085,-.041,.206,.433,cal],
    ['Cinthya',3.593,-.069,.158,.309,oro],
    ['DRUGSTORE',3.107,-.027,.168,.226,cal],
  ]){
    for(const [i,t] of [...texto].entries()){
      const a=m+paso*(i-(texto.length-1)/2)
      g.label(t,...punto(a,y,radio+.021),paso*radio*.851,h,col,-a)
    }
  }
  const [a,,d]=punto(.883,3.801,radio+.036)
  const f=g.plano(a-.234*Math.cos(.883),d+.234*Math.sin(.883),a+.234*Math.cos(.883),d-.234*Math.sin(.883))
  f.line(.053,3.695,.415,3.695,.012,.031,oro)
  for(const s of lados)f.line(.227,3.523,.227+.176*s,3.687,.012,.03,oro)
  f.ring(.284,3.772,.017,.102,.114,.024,oro)
  f.line(.231,3.521,.231,3.398,.015,.034,oro)
  f.line(.112,3.398,.349,3.398,.016,.029,oro)
}

function farmaciaCinthya(g,detalle){
  const {W,H,panel,box,label}=g
  const a=W*.498
  marquesina(g,detalle,a,W*.493)
  if(!detalle){
    g.band(H-.057,.103,.27,0xa8947c)
    zocalo(g,2.563,0xddae9e,'baldosa')
    panel(W*.882,1.484,.021,W*.228,2.697,0x57483e,'baldosa')
  }
  for(const f of [.159,.492,.742]){
    const b=W*(f<.7?.246:.144),x=W*f
    vano(g,detalle,x,b,2.537,f<.7?0x884133:cal,f<.7?'botica':'madera',f<.7?0xedeee2:0xe2cdba,.062)
    if(detalle&&f<.7)panel(x,2.548,.131,b,.333,0x864835,'cortinaMetal')
  }
  if(!detalle)return
  for(const s of lados){
    const x=a+s*W*.163
    box(x,1.946,.121,.309,.823,.068,0x7d6149)
    panel(x,1.943,.164,.264,.76,cal)
    label(s<0?'TURNOS':'HORARIO',x,2.177,.173,.246,.064,hierro)
    for(let i=0;i<6;i++)panel(x,2.071-i*.073,.174,.215,.015,0x74665b)
  }
  g.grille(W*.855,1.437,.138,.753,2.526,.186,hierro)
  panel(W*.738,3.096,.046,.325,.173,0x6a553d)
  label('1440',W*.738,3.098,.056,.282,.117,oro)
  colgante(g,.106*W,4.314,1.883,.946,cereza,(f,x,y,d)=>{
    f.label('FARMACIAS',x,y+.219,d,1.704,.289,cal)
    f.label('Cinthya',x,y-.079,d,1.216,.216,oro)
    for(let j=0;j<7;j++)f.panel(x-.673+.218*j,y-.319,d,.146,.147,marfil)
  },.412)
}

function rexcellPagador(g,detalle){
  const {W,H,box,panel,label}=g
  // La puerta azul de Bolívar está pintada en el frente de la ruta.
  // En Pagador sólo se ve el muro de retorno hasta la torre de vidrio.
  // Igualar alero, limatesa y cumbrera del faldón de bolivar.js.
  cubiertaOchava(g,detalle,true,false,0x975f46,0x785449,{
    pendiente:.99,d:.623,avance:4.338,base:.112,alto:2.294,fascia:0x593626,
  })
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,azul,'estuco',2.934,2.217)
    g.band(.299,.346,.049,noche)
    g.band(H-.198,.117,.224,barro)
    box(.925*W,H/2,.042,.148*W,H,.078,0x756151)
    return
  }
  const x=W*.539
  panel(x,2.716,.054,.673,.542,0x28455c)
  label('CALLE',x,2.821,.069,.396,.097,marfil)
  label('PAGADOR',x,2.661,.071,.582,.144,marfil)
  panel(.268*W,1.949,.052,.638,.972,cal,'afiches')
  for(const [i,c] of [0xcc3b34,oro,0x78ad52].entries())
    g.ring(x-.937+.122*i,1.874,.069,0,0,.109+.036*i,c,11)
  g.ring(x,1.802,.068,.513,.563,.037,cal,21)
  label('tigo',x,1.841,.103,.729,.283,cal)
  for(let i=0;i<8;i++){
    const trazo=k=>[x+.059*(k-4),1.577+.006*(k-4)**2]
    g.line(...trazo(i),...trazo(i+1),.107,.023,cal)
  }
  for(const f of [.272,.428,.674]){
    box(W*f,3.127,.081,.057,.435,.072,hierro)
    g.ring(W*f,2.984,.16,.114,.152,.034,hierro)
  }
  cajaLuz(g,W*.759,2.976,.156)
}

export const cinthyaPagador={farmaciaCinthya,rexcellPagador}
