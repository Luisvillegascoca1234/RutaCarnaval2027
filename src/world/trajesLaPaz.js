import { cal, hierro, lados, rombo } from './octubreNortePiezas'

const oro=0xeaba49, rojo=0xb53136, marino=0x234973, verde=0x147653, frambuesa=0xa82557
const {sin,cos,PI}=Math

// Maniquíes de las puertas de los bordadores. El paño de cada pieza
// cierra en redondo para poder acercarse por cualquiera de los lados.
export function traje(g,detalle,x,d,color,modelo=0) {
  const {round,box,line,ring}=g
  const pollera=modelo===1, plumas=modelo===0, ribete=modelo===2?cal:oro
  const bajo=pollera?.397:.578, radio=pollera?.349:.239
  if (!detalle) {
    box(x,.152,d,.43,.062,.392,hierro)
    for(const s of lados)round(x+.071*s,.178,bajo+.096,d,.041,plumas?marino:0xdbad84,.063,6)
    round(x,bajo,.971,d,radio,color,.131)
    round(x,.956,1.404,d,.129,color,.204)
    round(x,1.404,1.477,d,.203,color,.067)
    round(x,1.42,1.739,d,.054,0xd9bc95,.071)
    round(x,1.489,1.639,d,.084,0xf1d8b0,.112)
    round(x,1.631,1.737,d,.112,0x483429,.063)
    if(plumas) {
      for(const s of lados){
        round(x+s*.234,.794,1.495,d-.059,.043,0xe4ad32,.138)
        round(x+s*.229,1.481,1.671,d-.059,.137,rojo,.051)
      }
    } else {
      round(x,1.67,1.697,d,.161,ribete)
      round(x,1.697,1.8,d,.108,color,.088)
      round(x,1.8,1.817,d,.098,ribete,.012)
    }
    return
  }
  const r=y=>radio+(.131-radio)*(y-bajo)/(.971-bajo)
  for(const y of [bajo+.013,bajo+.089,bajo+.149])round(x,y,y+.032,d,r(y)+.011,ribete,r(y+.032)+.011)
  for(const y of [.928,.975,1.311])round(x,y,y+.024,d,y>1?.205:.16,ribete)
  for(const s of lados) {
    const a=x+s*.186
    round(a+s*.033,.966,1.398,d,.067,color,.09,8)
    for(const y of [.988,1.183,1.344])round(a+s*.033,y,y+.036,d,.091,ribete,.091,8)
    line(a,1.423,x,1.226,d+.21,.057,cal)
    for(let j=0;j<3;j++){
      const u=x+s*(.051+j*.043),y=1.082+j*.07
      rombo(g,u,y,.064,.092,d+.213,ribete)
      ring(u,y,d+.218,0,0,.014,rojo,6)
    }
    if (plumas) for(let j=0;j<4;j++) {
      const u=x+s*(.183+j*.029)
      line(u,.817+.043*j,u+s*.04,1.5,d+.093,.032,[verde,rojo,oro,0xe6d324][j])
      ring(u,1.494+.041*j,d+.102,.023,.088,.012,rojo,8)
    }
  }
  for(let i=0;i<9;i++) {
    const t=2*PI*i/9
    const p=(y,q=0)=>[x+(r(y)+.014)*sin(t+q),y,d+(r(y)+.014)*cos(t+q)]
    g.quad(p(bajo+.173),p(bajo+.255,.237),p(bajo+.341),p(bajo+.255,-.237),ribete)
  }
}

// Motivos pintados en el revoque. Danzante con capa y tocado de
// plumas. Tres alturas de la falda y las cintas a ambos lados.
export function mural(g,x,y,d,h,c=verde) {
  const punto=(u,v)=>[x+u*h,y+v*h,d]
  for(const s of lados) {
    g.line(x+s*.096*h,y-.134*h,x+s*.143*h,y-.44*h,d,.063*h,marino)
    g.line(x+s*.16*h,y+.089*h,x+s*.227*h,y-.094*h,d,.061*h,c)
  }
  g.quad(punto(-.219,-.297),punto(.217,-.297),punto(.13,.13),punto(-.157,.13),c)
  for(let j=0;j<3;j++)g.panel(x,y+h*(j*.041-.282),d+.004,h*.411,h*.023,[rojo,oro,cal][j])
  g.ring(x,y+.221*h,d+.009,0,0,.096*h,0x805034,10)
  for(let i=-3;i<=3;i++){
    const a=i*.381
    g.line(x+.062*h*sin(a),y+.264*h,x+h*.25*sin(a),y+h*(.263+.218*cos(a)),d+.014,.053*h,[rojo,oro,marino,verde][Math.abs(i)])
  }
  for(const s of lados)g.line(x+.139*h*s,y+.124*h,x,y-.083*h,d+.018,.024*h,oro)
  rombo(g,x,y-.123*h,h*.089,h*.128,d+.021,cal)
}

export function avisoBordado(g,x,y,d,w,titulo,nombre,color=frambuesa) {
  const {panel,label}=g
  panel(x,y,d,w,.982,0x335473)
  panel(x,y,d+.008,w-.115,.861,0xebe1bb)
  label(titulo,x,y+.184,d+.013,w-.343,.242,verde)
  label(nombre,x,y-.154,d+.016,w-.352,.344,color)
}
