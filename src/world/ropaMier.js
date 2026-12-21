import { lados } from './potosiNorteCasas'

const noche=0x232839, claro=0xc69c62, acero=0x4d5253, hueso=0xddd6c2
const vaqueros=[0x30466a,0x202b3e,0x546885,0x273a55,0x393944]
const blusas=[0x7e3435,0xb8c1c7,0x30344e,0x30667c,0xa64c7d,0xa19680]

// Maniquíes de la calle de los jeans. Las dos piernas tienen el dobladillo
// más estrecho que la cadera y quedan a cada lado de la varilla del pie.
export function pantalon(g,x,y,d,j,vestido=false){
  const {box,round,line}=g
  const tela=vaqueros[j%vaqueros.length]
  box(x,y+.031,d,.375,.061,.269,acero)
  box(x,y+.289,d,.026,.548,.026,acero)
  for(const s of lados){
    const a=x+s*.082
    round(a,y+.109,y+.517,d,.058,tela,.079,6)
    round(a,y+.506,y+.942,d,.079,tela,.103,6)
    box(a,y+.122,d,.124,.031,.119,0x5e6981)
    line(a+s*.044,y+.178,a+s*.062,y+.92,d+.077,.011,claro)
  }
  round(x,y+.87,y+1.113,d,.178,tela,.146,8)
  round(x,y+1.091,y+1.135,d,.151,0x513326,.153,8)
  box(x,y+1.108,d+.15,.061,.037,.021,claro)
  if(vestido){
    const color=blusas[j%blusas.length]
    round(x,y+1.129,y+1.491,d,.145,color,.201,7)
    round(x,y+1.487,y+1.561,d,.201,color,.07,7)
    for(const s of lados)round(x+s*.192,y+1.207,y+1.458,d,.057,color,.078,6)
    g.panel(x,y+1.336,d+.183,.083,.114,hueso)
    round(x,y+1.545,y+1.68,d,.063,hueso,.068,6)
  }else{
    round(x,y+1.127,y+1.191,d,.151,j%2?noche:hueso,.124,8)
    g.panel(x+.084,y+1.027,d+.159,.064,.121,hueso)
  }
}
