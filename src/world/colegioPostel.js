import { garabato } from './potosiNorteCasas'
import { volumen, dosAguas, chapa } from './colegiosPiezas'
import { chorretes } from './calvas'
import { desconches } from './desconche'
import { REVOQUE_VIEJO } from './materia'

// Colegio Santa María Magdalena Postel, Murguía frente al parque Postel.
// El antiguo internado del Colegio Alemán sobre Sucre, entre Petot y
// Camacho, pasó en 1973 a las religiosas del Postel. Hacia el parque se
// ven el bloque de aulas de tres plantas (con caja de bloques de vidrio
// junto a la esquina y el mismo alero continuo dando la vuelta a Petot),
// el muro alto de la portada con rótulo y escudo, y la bóveda del auditorio.
const crema=0xe6dfd0, marco=0x363b33, zocalo=0x5c5850, vidrio=0x6e766b, cristal=0x394448
const paredPortada=0x93836d

function postelAulas(g,detalle){
  const {W,box,panel,quad}=g, H=9.9, a0=1.5, a1=22.0, f=-1.2, d1=-13.2
  // Plano de la cara oeste (Petot), unido en la esquina sin junta ni hastial.
  const oeste=g.plano(a0,d1,a0,f)
  const L=f-d1
  if(!detalle){
    // Volumen principal de tres plantas (a0..a1 por d1..f).
    volumen(g,a0,a1,f,d1,0,H,crema)
    // Alero continuo con ligera pendiente hacia atrás en ambas caras (Petot y parque).
    const vO=.72, vS=.72, vE=.35, vN=.35
    const yF=H+.04, yB=H-.22
    quad([a0-vO,yF+.18,f+vS],[a1+vE,yF+.18,f+vS],[a1+vE,yB+.18,d1-vN],[a0-vO,yB+.18,d1-vN],0x9e9a90)
    quad([a1+vE,yF,f+vS],[a0-vO,yF,f+vS],[a0-vO,yB,d1-vN],[a1+vE,yB,d1-vN],0xd8d1c2)
    // Cenefa oscura perimetral del alero (frente, costado Petot, este y fondo).
    quad([a0-vO,yF,f+vS],[a1+vE,yF,f+vS],[a1+vE,yF+.18,f+vS],[a0-vO,yF+.18,f+vS],marco)
    quad([a0-vO,yB,d1-vN],[a0-vO,yF,f+vS],[a0-vO,yF+.18,f+vS],[a0-vO,yB+.18,d1-vN],marco)
    quad([a1+vE,yF,f+vS],[a1+vE,yB,d1-vN],[a1+vE,yB+.18,d1-vN],[a1+vE,yF+.18,f+vS],marco)
    quad([a1+vE,yB,d1-vN],[a0-vO,yB,d1-vN],[a0-vO,yB+.18,d1-vN],[a1+vE,yB+.18,d1-vN],marco)

    // Planta baja corrida en ambos frentes: viga oscura, basamento gris y banda de ventanas.
    box((a0+a1)/2,3.12,f+.04,a1-a0+.08,.26,.12,marco)
    panel((a0+a1)/2,.98,f+.02,a1-a0,1.92,zocalo)
    panel((a0+a1)/2,2.46,f+.025,a1-a0-.4,1.02,cristal,'cristal')
    for(const x of [a0+.2,4.7,10.7,14.5,18.2,a1-.2])box(x,1.56,f+.06,.34,3.12,.16,marco)

    // Caja de bloques de vidrio (dos plantas altas, junto a la esquina oeste).
    panel(7.7,6.25,f+.03,6.0,6.15,vidrio)
    for(const x of [4.75,6.7,8.7,10.65])box(x,6.25,f+.08,.22,6.2,.2,marco)
    box(7.7,9.28,f+.08,6.1,.22,.2,marco)
    for(const x of [5.35,6.1,7.35,8.05,9.3,10.05])panel(x,5.95,f+.045,.52,.58,0x2c3335)

    // Aulas al este de la caja de vidrio: dos fajas continuas de ventanas en plantas 2 y 3.
    for(const y of [5.35,8.25]){
      panel(16.3,y,f+.025,11.0,1.48,cristal,'cristal')
      box(16.3,y-.78,f+.05,11.1,.1,.12,marco)
      box(16.3,y+.78,f+.05,11.1,.1,.12,marco)
    }
    for(const x of [14.5,18.2,a1-.15])box(x,6.25,f+.06,.24,6.2,.14,marco)

    // Cara oeste hacia Petot: misma planta baja, machón de esquina y tres ranuras altas.
    oeste.box(L/2,3.12,.04,L+.08,.26,.12,marco)
    oeste.panel(L/2,.98,.02,L,1.92,zocalo)
    oeste.panel(L/2,2.46,.025,L-.4,1.02,cristal,'cristal')
    for(const x of [.2,3.4,6.8,L-.2])oeste.box(x,1.56,.06,.34,3.12,.16,marco)
    for(const x of [2.1,4.0,5.9]){
      oeste.panel(x,6.25,.03,1.25,6.1,vidrio)
      oeste.box(x-.72,6.25,.1,.22,6.2,.22,marco)
      oeste.box(x+.72,6.25,.1,.22,6.2,.22,marco)
    }
    oeste.box(4.0,9.28,.08,5.5,.22,.2,marco)

    // Muro de enlace nivelado con la altura real de postelPortada (desnivel -1,89 m).
    volumen(g,a1,W,0,-.38,0,4.35,paredPortada)
    box((a1+W)/2,4.41,-.19,W-a1+.04,.12,.46,0x958974)
    g.panel((a1+W)/2,.745,.012,W-a1,1.49,REVOQUE_VIEJO|0x756b60); box((a1+W)/2,1.53,.006,W-a1,.07,.05,0xb3a994)
    return
  }
  // Retícula fina de bloques de vidrio y carpinterías en ambas caras.
  for(let y=3.55;y<9.1;y+=.36)panel(7.7,y,f+.036,5.9,.025,0x4f5650)
  for(let x=5.05;x<10.5;x+=.36)panel(x,6.25,f+.036,.022,6.05,0x4f5650)
  for(const y of [5.35,8.25]){
    for(let x=11.3;x<21.6;x+=.88)panel(x,y,f+.04,.05,1.48,marco)
    panel(16.3,y+.18,f+.04,11.0,.05,marco)
  }
  for(let x=a0+.7;x<a1-.4;x+=.72)panel(x,2.46,f+.04,.04,1.02,marco)
  for(const x of [2.1,4.0,5.9]){
    for(let y=3.55;y<9.05;y+=.36)oeste.panel(x,y,.038,1.22,.025,0x4f5650)
    for(let y=3.95;y<8.9;y+=1.5)oeste.panel(x,y,.045,1.22,.05,marco)
    oeste.panel(x,6.25,.045,.04,6.0,marco)
  }
  for(let x=.7;x<L-.4;x+=.72)oeste.panel(x,2.46,.04,.04,1.02,marco)
  for(const [a,b,y,c] of [[2.8,5.4,1.05,0x2c2b2c],[11.5,14.8,1.1,0x35353a]])garabato(g,a,b,y,c,f+.035)
  g.railing((a0+a1)/2,0,f+.28,a1-a0,.88,0x2f6c47)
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
    volumen(g,0,puerta-2.1,0,-.38,0,h,paredPortada)
    volumen(g,puerta+2.1,W,0,-.38,0,h,paredPortada)
    volumen(g,puerta-2.1,puerta+2.1,0,-.38,3.35,h,paredPortada)
    box(W/2,h+.06,-.19,W+.04,.12,.46,0x958974)
    // Tierra parda arriba; abajo, sillares grises bajo una junta clara.
    for(const [a,b] of [[0,puerta-2.45],[puerta+2.45,W]]){
      panel((a+b)/2,1.68,.012,b-a,3.36,REVOQUE_VIEJO|0x756b60)
      box((a+b)/2,3.4,.006,b-a,.07,.05,0xb3a994)
    }
    panel(W/2,h-.35,.012,W,.7,REVOQUE_VIEJO|0x7d6d5a)
    // Machones enchapados de piedra a los lados de la reja.
    for(const s of [-1,1])volumen(g,puerta+s*2.1-.32,puerta+s*2.1+.32,.18,-.5,0,3.5,0x857c6f)
    panel(puerta,1.66,-.3,3.6,3.3,0x2a2826,'metal')
    // Auditorio retirado en el patio: bóveda de calamina y tímpano crema
    // como asoma sobre los árboles en las panorámicas.
    const arranque=6.2, flecha=2.7
    volumen(g,-5,14,-6.5,-34,0,arranque,0xddd1b7)
    const p=boveda(g,-5.3,14.3,-6.2,-34.3,arranque,flecha,chapa)
    for(let i=0;i<16;i++){
      quad([4.5,arranque,-6.48],p(i,-6.48),p(i+1,-6.48),[4.5,arranque,-6.48],0xddd1b7)
      quad([4.5,arranque,-34.02],p(i+1,-34.02),p(i,-34.02),[4.5,arranque,-34.02],0xddd1b7)
    }
    const luz=(i,t)=>[4.5-Math.cos(Math.PI*i/16)*5.6,arranque+.15+Math.sin(Math.PI*i/16)*flecha*.4*t,-6.4]
    for(let i=0;i<16;i++)quad([4.5,arranque+.15,-6.4],luz(i,1),luz(i+1,1),[4.5,arranque+.15,-6.4],0x7f949b)
    // Pabellón de dos plantas detrás de la portada.
    volumen(g,17,W,-3.2,-12.5,0,7.8,crema)
    dosAguas(g,17,W,-3.2,-12.5,7.8,1.3,chapa,{paralela:true,vuelo:.4})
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
  desconches(g,.3,puerta-2.6,3.6,h-.2,46,0x7b6b57,.018)
  desconches(g,puerta+2.6,W-.3,3.6,h-.2,34,0x7b6b57,.018)
  chorretes(g,.2,W-.2,h-.02,26,.9,0x74654f,.024)
  for(const [a,b] of [[0,puerta-2.45],[puerta+2.45,W]])for(let j=0;j<6;j++){
    if(j)g.line(a,j*.56,b,j*.56,.0165,.014,0x5d544a)
    for(let x=a+.3+(j%2)*.55;x<b-.2;x+=1.1)panel(x,j*.56+.28,.0165,.013,.55,0x61584d)
  }
  // Cal a trozos donde se borraron pintadas.
  desconches(g,.6,puerta-2.7,1.2,2.6,30,0x8d8478,.021)
  for(const [a,b,y,c] of [[1,6,.9,0x2a2a2e],[6.6,12.2,1.05,0x3a3a3a],[19.4,25.8,.82,0x2b2b31],[26,29.4,1.2,0x5a5a62]])
    garabato(g,a,b,y,c,.022)
  for(const x of [18.2,20.6,23,25.4,27.8])g.panel(x,7.05,-3.17,1.1,.55,0x3a4446,'cristal')
}

export const colegioPostel={postelAulas,postelPortada}
