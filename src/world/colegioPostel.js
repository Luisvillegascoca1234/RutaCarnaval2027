import { garabato } from './potosiNorteCasas'
import { volumen, dosAguas, plantas, chapa } from './colegiosPiezas'

// Colegio Santa María Magdalena Postel, Murguía frente al parque Postel.
// El antiguo internado del Colegio Alemán sobre Sucre, entre Petot y
// Camacho, pasó en 1973 a las religiosas del Postel. Hacia el parque se
// ven el bloque de aulas de tres plantas, el muro alto de la portada con
// el rótulo y el escudo, y la bóveda de chapa del auditorio. a=0 al oeste.
const beige=0xe2d3b4, ocre=0xc9b48f, pizarra=0x5b6a66

function postelAulas(g,detalle){
  const {W,box,panel}=g, H=11.1, a0=1, a1=22, f=-1.6
  if(!detalle){
    volumen(g,a0,a1,f,-14.5,0,H,beige)
    box((a0+a1)/2,H+.3,(f-14.5)/2,a1-a0+.2,.6,12.9+.2,0xd8c8a6)
    // Calle central de montantes verdosos en las dos plantas altas.
    panel(11.5,7.3,f+.04,6.2,6.3,0x6f7f78)
    for(let x=8.7;x<14.4;x+=.62)box(x,7.3,f+.12,.12,6.3,.2,pizarra)
    box(11.5,.4,f+.03,a1-a0,.8,.08,0x9e8e70)
    volumen(g,a1,W,0,-.36,0,6.2,ocre)
  }
  plantas(g,detalle,{a0:a0+.4,a1:8.2,d:f,pisos:3,alto:3.45,base:.2,ancho:1.7,altoV:1.55,paso:2.4,marco:0x4f5a57,alfeizar:.9})
  plantas(g,detalle,{a0:14.8,a1:a1-.4,d:f,pisos:3,alto:3.45,base:.2,ancho:1.7,altoV:1.55,paso:2.4,marco:0x4f5a57,alfeizar:.9})
  plantas(g,detalle,{a0:8.6,a1:14.4,d:f,pisos:1,base:.2,ancho:1.5,altoV:1.7,paso:2,marco:0x4f5a57,reja:0x3c4744,alfeizar:.8})
  g.railing(11.5,0,-.2,21,.95,0x3f6e55)
}

// Bóveda de cañón con el eje perpendicular a la calle.
function boveda({quad},a0,a1,d0,d1,y,flecha,c,n=16){
  const am=(a0+a1)/2, r=(a1-a0)/2
  const p=(i,d)=>{const t=Math.PI*i/n; return [am-Math.cos(t)*r,y+Math.sin(t)*flecha,d]}
  for(let i=0;i<n;i++)quad(p(i,d0),p(i+1,d0),p(i+1,d1),p(i,d1),c)
  return p
}

function postelPortada(g,detalle){
  const {W,box,panel,label,ring,quad}=g, h=6.2, puerta=16.2
  if(!detalle){
    volumen(g,0,puerta-2.1,0,-.38,0,h,ocre)
    volumen(g,puerta+2.1,W,0,-.38,0,h,ocre)
    volumen(g,puerta-2.1,puerta+2.1,0,-.38,3.35,h,ocre)
    box(W/2,h+.06,-.19,W+.04,.12,.46,0xb9a57f)
    box(W/2,.2,.02,W,.4,.05,0x8f7f66)
    // Machones enchapados de piedra a los lados de la reja.
    for(const s of [-1,1])volumen(g,puerta+s*2.1-.32,puerta+s*2.1+.32,.18,-.5,0,3.5,0x8f8577)
    panel(puerta,1.66,-.3,3.6,3.3,0x2a2826,'metal')
    // Auditorio: muros y bóveda de calamina, que desde el parque apenas
    // asoma sobre la tapia (panorámica zhd0frwi), con una faja acristalada
    // baja en el tímpano.
    const arranque=6.4, flecha=3
    volumen(g,-7,15,-3,-33,0,arranque,0xd8c7a4)
    const p=boveda(g,-7.3,15.3,-2.7,-33.3,arranque,flecha,chapa)
    for(let i=0;i<16;i++){
      quad([4,arranque,-2.98],p(i,-2.98),p(i+1,-2.98),[4,arranque,-2.98],0xd8c7a4)
      quad([4,arranque,-33.02],p(i+1,-33.02),p(i,-33.02),[4,arranque,-33.02],0xd8c7a4)
    }
    const luz=(i,t)=>[4-Math.cos(Math.PI*i/16)*6.4,arranque+.15+Math.sin(Math.PI*i/16)*flecha*.42*t,-2.9]
    for(let i=0;i<16;i++)quad([4,arranque+.15,-2.9],luz(i,1),luz(i+1,1),[4,arranque+.15,-2.9],0x7f949b)
    // Pabellón de dos plantas detrás de la portada.
    volumen(g,17,W,-2.4,-12,0,7.8,beige)
    dosAguas(g,17,W,-2.4,-12,7.8,1.3,chapa,{paralela:true,vuelo:.4})
    return
  }
  // Rótulo negro con el escudo sobre la reja.
  panel(puerta,4.3,.04,5.8,1.2,0x23292b)
  label('COLEGIO',puerta,4.62,.06,1.6,.2,0xe9e4d6)
  label('SANTA MARÍA MAGDALENA POSTEL',puerta,4.2,.06,5.3,.27,0xe9e4d6)
  panel(puerta,5.48,.04,1.3,1,0x23292b)
  ring(puerta,5.5,.06,0,0,.34,0xd7c48d,14)
  ring(puerta,5.5,.07,.18,.22,.05,0x23292b,14)
  for(let x=puerta-1.7;x<puerta+1.75;x+=.17)panel(x,1.66,-.26,.03,3.3,0x3a3836)
  for(const [a,b,y,c] of [[1,6,.9,0x2a2a2e],[6.6,12.2,1.05,0x3a3a3a],[19.4,25.8,.82,0x2b2b31],[26,29.4,1.2,0x5a5a62]])
    garabato(g,a,b,y,c,.022)
  for(const x of [18.2,20.6,23,25.4,27.8])g.panel(x,7.05,-2.37,1.1,.55,0x3a4446,'cristal')
}

export const colegioPostel={postelAulas,postelPortada}
