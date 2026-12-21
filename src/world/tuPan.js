import { ventana } from './carpinteria'
import { garabato, hierro, lados, vano, zocalo, cal } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const rojo=0x934538, verde=0x537262, oscuro=0x463633, azul=0x344871, cobre=0xc19066

function casaDelFarol(g,detalle){
  const {W,H,box,band,panel}=g
  tejado(g,detalle,{d:.674,alto:1.382,fondo:3.418,tono:0xb28a67,cano:0x825b4e})
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xe9d5cc,'estuco',2.798,2.24)
    zocalo(g,.663,0x867965)
    band(.818,.083,.082,0x9a9183)
    band(H-.23,.216,.299,0xa57362)
    box(W-.374,3.321,.114,.11,.519,.225,hierro)
  }else{
    g.lamp(W-.374,3.219,.723)
    garabato(g,W*.724,W*.922,1.266,0x738c97,.03)
    panel(W*.459,3.313,.049,.214,.08,0x7c7869)
    for(let k=0;k<4;k++)box(.374+k*1.136,H-.272,.336,.098,.127,.64,0x785441)
  }
  puertaVieja(g,detalle,W*.187,1.016,2.473,0x6a4337,.059)
  vano(g,detalle,.527*W,1.401,2.659,oscuro,'cortinaMetal',0xb45e53)
}

// El portón decorado y los dos miradores apenas ocupan el ancho de un
// garaje. La fachada del piso de arriba aún muestra ladrillo y hormigón.
function torreDeLaForja(g,detalle){
  const {W,H,band,box,panel,line,label}=g
  if(!detalle){
    panel(.5*W,1.726,.043,W*.963,3.248,0x8d392d)
    box(.5*W,3.654,.105,W,.874,.161,verde)
    panel(.741*W,3.644,.195,.477*W,.808,0x344652)
    g.mosaico(.5*W,H-2.047,.016,W,4.077,0xefab87,'ladrillo',2.312,1.487)
    for(const h of [4.141,6.677,H-.105])band(h,.206,.209,0xb3a691)
    for(const f of [.039,.961])box(W*f,5.328,.035,.14,H,.153,0xb6a792)
    band(6.619,.109,.299,0xbba78f)
  }else{
    const espiral=(a,y,signo)=>{
      const punto=i=>{
        const t=i*.392-.944,r=.309-i*.019
        return [a+signo*r*Math.cos(t),y+r*Math.sin(t)]
      }
      for(let j=0;j<14;j++)line(...punto(j),...punto(j+1),.089,.024,cobre)
    }
    for(const s of lados){
      const a=W*(.5+.248*s)
      for(let j=0;j<3;j++){
        const h=.581+j*.964
        espiral(a,h,s)
        line(a+.181*s,h-.259,a-.19*s,h+.662,.074,.028,cobre)
      }
      box(W*.5+.075*s,1.276,.084,.037,.176,.068,0xb89a63)
    }
    box(W*.5,1.719,.079,.051,3.189,.058,0x77261f)
    label('disco',W*.735,3.753,.216,.729,.167,cal)
    for(const j of [-1,0,1])g.ring(W*.743+j*.221,3.477,.22,.092,.083,.038,j?0x5ba6bd:0xd59e53)
    for(const j of [-2,-1,0,1,2])box(W*.479+j*.071,3.187-.137*Math.abs(j),.26,.063,.363,.042,j%2?rojo:0xb69b5e)
    g.railing(W/2,H-.014,.06,W,.977,hierro)
    for(const s of lados){
      const t=g.plano(s<0?0:W,-1.937,s<0?0:W,0)
      t.railing(t.W/2,H,.015,1.937,.977,hierro)
    }
  }
  for(const [y,b,h] of [[5.376,.701,1.85],[8.941,.845,2.171]]){
    ventana(g,detalle,W/2,y,W*b,h,y>7?0xb3aa96:oscuro,y>7?'oficina':'cortina',.08,3)
    if(!detalle)box(W/2,y+h/2+.116,.143,b*W+.147,.215,.273,0xb8a68e)
  }
}

function panaderiaTuPan(g,detalle){
  const {W,H,box,band,panel,label,line}=g
  const x=W*.666, gris=0x766e5b
  tejado(g,detalle,{d:.631,fondo:3.481,alto:1.463,tono:0xb2a585,cano:0x856552})
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xd8bc9a,'estuco',2.156,1.448)
    zocalo(g,.58,0x726452)
    band(H-.303,.124,.36,oscuro)
    band(H-.546,.093,.214,0xb49878)
    box(x,3.654,.127,1.781,.949,.263,0xd1bc98)
    panel(x,3.654,.267,1.73,.903,cal)
    panel(x,1.746,.075,1.884,2.87,0xb7a0a1,'cortinaMetal')
    panel(x,2.921,.092,1.864,.337,oscuro)
    box(.19*W,3.312,.034,.031,.584,.041,gris)
  }else{
    label('Panadería y pastelería',x,3.959,.282,1.284,.121,azul)
    label('Tu Pan',x,3.611,.283,1.118,.297,azul)
    line(x-.349,3.306,x+.286,3.457,.284,.056,rojo)
    for(const s of lados){
      const a=x+s*.704
      line(a-.037,3.371,a+.038,3.849,.284,.03,gris)
      for(let k=0;k<9;k++)line(a,3.403+.054*k,a+(k%2?1:-1)*.059,3.513+.054*k,.286,.044,cobre)
    }
    for(let j=-5;j<=5;j++)box(x+.169*j,2.913,.131,.038,.372,.06,hierro)
    g.frame(x,1.658,.163,1.877,3.013,gris,.082,.113)
    garabato(g,.312*W,.449*W,1.403,0xaa6d4e)
    cajaLuz(g,W*.112,3.118)
    line(.228,4.413,W*.714,4.269,.385,.032,hierro)
    line(.114,3.807,W*.329,3.943,.271,.026,gris)
  }
  puertaVieja(g,detalle,W*.194,1.051,2.731,0x67433a,.079)
}

export const panaderiaSeis={casaDelFarol,torreDeLaForja,panaderiaTuPan}
