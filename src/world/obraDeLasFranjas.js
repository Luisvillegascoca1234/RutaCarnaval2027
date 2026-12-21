import { chapas } from './potosiCasas'
import { lados } from './potosiNorteCasas'
import { ventana } from './carpinteria'

const cemento=0xb0a390, sillar=0xded1b7, caravista=0xe69e7b, ladrillo=0xaf5838
const oscuro=0x493a2d, gris=0x938975, madera=0x77503a, azul=0x24577b

// La lona tiene una esquina suelta que cae por fuera de la medianera.
// Los puntos de sujeción a los extremos están más altos que el centro.
function lonaDeObra(g){
  const {W,quad,box}=g
  const tonos=[0xab4437,0x784642,0xe6c9b7,0x47638a,0xb84b3d,0xdb7f64,0xbb3e30,0x7e4952,0xd8bfa1,0x586d83,0xcc5a44,0xaa4338]
  const p=(j,i)=>{
    const f=j/18,t=i/tonos.length
    return [W*(.004+f*.99),7.095-t*1.749-.384*Math.sin(Math.PI*f)+.121*Math.cos(f*13+t*3),
      .798+.212*Math.sin(t*Math.PI)+.082*Math.cos(12*f+8*t)+.061*Math.sin(37*f)]
  }
  const cola=(i,t)=>{
    const f=i/tonos.length
    return [W-.466*t*t+.217*Math.sin(f*8+t*9)*t,7.163-f*1.728-t*2.344,
      .824+t*(.423-.4*f)+.109*Math.sin(f*21+t*4)]
  }
  for(let i=0;i<tonos.length;i++){
    const c=tonos[i]
    for(let j=0;j<18;j++)quad(p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1),c)
    for(let j=0;j<6;j++)quad(cola(i,j/6),cola(i+1,j/6),cola(i+1,(j+1)/6),cola(i,(j+1)/6),c)
  }
  for(const j of lados)box(.5*W+j*(W/2-.069),5.311,.752,.054,3.992,.061,madera)
  box(.66*W,5.071,1.128,.029,7.902,.033,gris)
}

// El frente queda abierto bajo el último piso. Los ladrillos, puntales y
// la puerta provisional se ven desde el balcón y desde el costado sur.
function obraDeLasFranjas(g,detalle){
  const {W,H,panel,box}=g
  const d=.646,a=W*.203
  chapas(g,detalle,a,W,3.13,.128)
  if(!detalle){
    box(a/2,1.541,.074,a,2.982,.21,0xccbea4)
    panel(a/2,1.712,.19,a-.074,2.482,0xc6c2b3,'afiches')
    box(W*.5,5.346,-4.912,W,10.692,4.694,ladrillo)
    box(W*.5,.131,-1.393,W,.133,2.761,0x968672)
    g.mosaico(W*.5,4.977,-2.549,W,9.953,0xbc8061,'ladrillo',2.214,1.218)
    for(const j of lados){
      const x=j===1?W:0
      const t=g.plano(x,0,x,-7.309)
      t.mosaico(t.W/2,5.259,j*.019,t.W,10.518,0xe2a185,'ladrillo',2.318,1.247)
      box(x-j*.093,5.23,-1.274,.187,10.46,2.622,ladrillo)
      for(let i=0;i<3;i++)t.box(.144+3.516*i,5.278,j*.024,.197,10.556,.071,cemento)
      for(const y of [3.476,7.219,10.426])t.box(t.W/2,y,j*.041,t.W,.229,.078,cemento)
      for(let i=0;i<4;i++)box(x-j*.142,(H+10.357)/2,.419-i*2.493,.173,H-10.357,.182,azul)
    }
    for(const y of [3.436,7.207,10.417]){
      box(W*.5,y,(d-2.731)/2,W,.242,d+2.731,cemento)
      for(const f of [.019,.401,.982])box(f*W,y-1.719,.168,.186,3.436,.287,cemento)
      panel(W*.191,y-1.354,-2.52,1.133,2.448,0x57453c)
    }
    box(W*.5,10.282,-1.019,W,.043,3.071,0x756655)
    for(const f of [.103,.373,.661,.931])box(W*f,10.208,-1.11,.078,.132,3.115,0x5b4b3c)
    box(W*.479,8.83,-1.071,.145,2.948,2.824,ladrillo)
    panel(W*.723,8.942,-2.475,1.227,1.937,0x594338)
    for(const [f,w] of [[.043,.086],[.411,.102],[.949,.102]]){
      box(W*f,8.812,.398,W*w,2.983,.479,ladrillo)
      g.mosaico(W*f,8.812,d,W*w,2.983,caravista,'ladrillo',2.262,1.327)
    }
    box(.729*W,7.88,.419,.542*W,1.12,.437,ladrillo)
    g.mosaico(W*.729,7.879,d,W*.542,1.111,caravista,'ladrillo',2.112,1.175)
    box(W*.5,H,-3.247,W+.177,.096,8.826,0x999990)
    box(W*.5,H-.038,1.136,W+.237,.194,.144,cemento)
  }else{
    for(let j=0;j<=4;j++)box(W*(.018+.238*j),5.362,.281,.053,3.571,.079,0xe5dac3)
    for(let i=0;i<8;i++)box(W*.5,H-.121,.809-i*1.056,W+.115,.152,.114,oscuro)
    for(let i=1;i<6;i++)box(W*i/6,H-.076,-3.309,.043,.054,8.827,0x837c68)
    for(let i=0;i<3;i++){
      const w=1.145-i*.183
      box(W*.778,3.688+i*.207,.032,w,.213,.823,ladrillo)
      for(let j=0;j<=6;j++)panel(W*.778+(j-3)*w/7,3.69+i*.206,.45,.117,.142,0x783d2b)
    }
    box(a,1.653,.143,.106,3.269,.121,oscuro)
    panel(W*.713,1.489,.187,.563,.385,0xd7b2a6,'afiches')
    panel(W*.833,1.216,.183,.127,.205,0x7e7994)
    lonaDeObra(g)
  }
}

function sillarConFlores(g,detalle){
  const {W,H,box,band,panel}=g
  const d=.758
  if(!detalle){
    g.mosaico(W/2,1.911,.017,W,3.677,0xe1d2b8,'piedra',2.863,1.886)
    box(W/2,(3.516+H)/2,d/2,W,H-3.516,d,sillar)
    g.mosaico(W/2,(3.561+H)/2,d+.019,W,H-3.561,0xede0c2,'piedra',2.037,1.872)
    band(H-.093,.196,d+.174,sillar)
    for(let i=0;i<34;i++)box(W/2,4.413+.197*i,d+.043,W,.062,.085,i%3?0xc1ac8a:0xb8a481)
    for(const f of [.116,.374,.644,.89])box(W*f,3.378,.334,.171,.387,.778,0xb6a180)
    band(3.899,.811,.086,0xcdbfa1,d)
    band(4.321,.116,.171,sillar,d)
    band(3.481,.077,.168,gris,d)
    for(const [f,b,t] of [[.079,1.13,'madera'],[.352,2.214,'cortinaMetal'],[.739,3.751,'cochera']]){
      panel(f*W,1.649,.047,b,3.064,0x403932)
      panel(f*W,1.649,.067,b-.122,2.981,t==='madera'?0x76472d:0xe6dfd6,t)
    }
  }else{
    for(let j=0;j<20;j++)panel(W*.739+(j-9.5)*.174,1.637,.092,.023,2.933,0x918d83)
    for(const f of [.099,.294,.51,.731,.932]){
      const a=f*W
      g.frame(a,3.898,.917,.372,.362,0xaba187,.033,.085)
      for(let i=0;i<6;i++){
        const t=i*1.047
        g.ring(a+.103*Math.sin(t),3.898+.103*Math.cos(t),.924,.001,.001,.054,0x9a8160,8)
      }
      g.ring(a,3.898,.937,0,0,.068,sillar)
    }
    g.line(.041,8.109,W-.171,7.441,d+.356,.028,oscuro)
  }
  for(const [f,b] of [[.104,.099],[.366,.24],[.744,.327]])for(const y of [5.767,8.97]){
    const x=W*f
    ventana(g,detalle,x,y,b*W,1.536,madera,'visillo',d+.141,Math.round(b*W/.559))
    if(detalle){
      box(x,y+.834,d+.162,b*W+.292,.144,.364,gris)
      box(x,y-.881,d+.097,b*W+.174,.192,.227,sillar)
    }
  }
}

export const casasJuntoALaLona={obraDeLasFranjas,sillarConFlores}
