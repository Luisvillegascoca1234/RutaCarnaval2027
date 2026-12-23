import { ventana } from './carpinteria'
import { cocaCola } from './murales'
import { rejas } from './edificiosPagador'
import { rotonda } from './esquinaCircular'
import { toldo } from './localesCentro'
import { cal, lados, nogal, vano, garabato, zocalo } from './potosiNorteCasas'

const azul=0x24548a, hierro=0x663c34, cubierta=0x9d4335

// Las hileras de mampuestos no cambian de tamaño al subdividir un muro.
// Junta estrecha, hiladas trabadas y piedras de distinta profundidad.
export function sillares(g,x0,x1,y,h,tonos,fondo=.024,alto=.423) {
  const {panel,r}=g
  const n=Math.ceil(h/alto),paso=h/n
  panel((x0+x1)/2,y+h/2,fondo,x1-x0,h,0x655f54)
  for(let k=0;k<n;k++){
    let a=x0
    while(a<x1){
      const b=Math.min(x1,a+paso*(a===x0 && k%2?.88:1.153+r()*1.339))
      const w=b-a,t=(a+b)/2,d=fondo+.011+r()*.028
      if(w>.032)panel(t,y+paso*(k+.5),d,w-.021,paso-.022,tonos[Math.floor(r()*tonos.length)],'estuco')
      if(w>.176)panel(t,y+paso*(k+.067),d+.003,w-.045,.031,0x837961)
      a=b
    }
  }
}

// Mata que se descuelga sobre el muro, con ramas y hojas sueltas.
export function mata(g,x,y,d,radio,largo){
  const {r,quad,line}=g
  const colores=[0x44572e,0x667044,0x555e37,0x77743e,0x8e9051,0x969058]
  for(let j=0;j<14;j++){
    const dx=radio*(r()*2-1), dy=largo*(r()-.799)
    const z=d+.22*r()
    line(x,y,x+dx,y+dy,z,.028,0x65563a)
    for(let i=0;i<8;i++){
      const t=.25+.75*r(),a=x+dx*t,b=y+dy*t
      const s=(.116+.154*r())*Math.min(1,radio),p=z+r()*.188
      quad([a-s,b,p],[a,b-s,p+.078],[a+s,b+.064,p],[a,b+s,p-.056],colores[Math.floor(r()*colores.length)])
    }
  }
}

function muroAldana(g,detalle){
  const {W,box,panel,label}=g
  // Se mira al sur. La cara de Soria queda a la izquierda.
  const tramos=[0,.162,.346,.532,.706,.864,1]
  const alturas=[6.52,6.05,5.56,5.06,4.75,4.23]
  const piedra=[0xb6ac94,0xb4a584,0xbaad91,0x998d78,0xa99f8e,0x998778,0xa89b88]
  if(!detalle) {
    for(const [i,h] of alturas.entries()){
      const a=W*tramos[i],b=W*tramos[i+1]
      box((a+b)/2,h/2,-3.136,b-a,h,6.272,0x91846d)
      sillares(g,a,b,0,h,piedra,.014,.519)
    }
    // La casa de adobe en la coronación y el bloque blanco sin terminar
    // se levantan por detrás de la pared, varios metros sobre la calle.
    box(W*.103,7.226,-4.48,W*.204,3.112,6.125,0xe0d6bf)
    box(W*.103,8.861,-4.492,W*.208,.159,6.67,0x81674f,-.106)
    box(W*.803,9.131,-7.296,W*.247,9.57,8.216,0xdbd6c7)
    box(W*.805,13.79,-7.3,W*.252,2.18,8.32,0xbf6f4b)
    for(let k=0;k<3;k++)box(W*.803,7.036+2.45*k,-3.116,W*.247,.128,.346,0x9e957f)
    for(let k=0;k<6;k++)box(W*(.694+k*.043),9.745,-3.068,.23,7.12,.33,0xa4866c)
    box(W*.953,5.178,-4.02,W*.088,2.366,7.799,0xb7b1a1)
    box(W*.956,6.397,-4.002,W*.089,.179,7.955,0x8b7b68)
    // Restos de pintura, desvaídos por la piedra.
    for(let i=0;i<9;i++){
      const n=Math.max(2,12-i%4)
      for(let j=0;j<n;j++){
        const x=(j+.5)*.601
        panel(x,.325+i*.486,.075,.581,.469,j>6?0x6386a3:0x497299,'cemento')
      }
    }
    panel(7.387,1.268,.089,4.235,1.564,0xb6b59d,'cemento')
  }else{
    for(const i of [.133,.356,.412,.472,.517,.556,.57,.607,.678,.747,.878])
      mata(g,W*i,i<.346?5.84:i<.53?5.37:4.81,.094,i<.6?1.82:.85,i<.65?3.78:2.147)
    garabato(g,W*.784,W-.625,1.167,0x5a5a55,.083)
    garabato(g,10.637,23.12,1.421,0x465b70,.084)
    label('F U B',2.719,2.342,.095,2.41,.579,0xbebdad)
    label('COMPUTADORA',7.38,1.555,.105,3.712,.369,0x574e48)
    label('PARA MI UNIDAD',7.38,1.04,.105,3.62,.316,0x574e48)
  }
  for(const f of [.064,.16])ventana(g,detalle,W*f,7.24,.845,1.043,nogal,'cortina',-1.342)
  for(let k=0;k<5;k++)for(let j=0;j<3;j++)
    ventana(g,detalle,W*(.7155+.043*k),6.213+j*2.45,2.38,1.12,0x89543d,'cristal',-3.057,3)
  ventana(g,detalle,W*.951,5.318,1.21,1.42,nogal,'cortina',-.075)
}

function institutoAldana(g,detalle){
  const {W,H,p,band,box,panel}=g
  const avenida=p.calle==='LA PLATA'
  if(p.curva){
    const {pasos,paño,losa,punto}=rotonda(g)
    if(!detalle){
      for(let i=0;i<pasos;i++){
        const t=paño(i)
        t.panel(t.W/2,H/2,.004,t.W,H,p.color)
        t.panel(t.W/2,1,.009,t.W,1.89,azul)
      }
      losa(4.186,.157,.249,azul)
      losa(4.364,.596,.265,cal)
      losa(H-.141,.212,.551,azul)
      losa(H+.055,2.211,.101,cubierta)
      losa(H+2.253,.126,.163,0x71352a)
    }
    for(let i=0;i<3;i++){
      const t=g.plano(...punto(i*4,.061),...punto(i*4+4,.061))
      ventanasInstituto(t,detalle,t.W/2,.739,1.01)
    }
    if(detalle)for(let i=0;i<pasos;i+=2)paño(i).box(.116,H-.237,.284,.117,.152,.406,cal)
    return
  }
  const n=avenida?4:11, paso=W/n
  if(!detalle){
    band(.705,1.239,.047,azul)
    band(1.374,.095,.103,azul)
    band(4.193,.149,.213,azul)
    band(H-.134,.214,.52,azul)
    band(H-.302,.119,.231,0x234a7a)
    box(W/2,H+1.166,-.191,W,2.288,.417,cubierta)
    box(W/2,H+.045,-3.737,W-.42,.128,7.084,0x997662)
    band(H+2.274,.104,.109,0x673831)
    if(avenida){
      box(W/2,4.33,.392,paso*2.41,.215,.88,azul)
      box(W/2,4.749,.767,paso*2.401,.753,.176,cal)
    }
  }else{
    for(let a=.104;a<W;a+=.34)box(a,H-.283,.286,.12,.157,.381,0xe8daae)
    for(let i=1;i<15;i++)panel(W/2,H+.122+i*.137,.025,W,.021,0x853b31)
    for(let i=1;i<8;i++)panel(W/2,4.302+i*.48,.023,W,.016,0xb8b5aa)
    if(!avenida)garabato(g,W*.478,W*.725,.949,0x434b4d,.067)
    else{
      box(W*.506,5.827,.776,.057,2.151,.057,0x48392c)
      g.flag(W*.506,6.396,.807,1.118,.721,[0xbc2c2e,0xedbb33,0x277439])
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*paso
    if(!detalle && (avenida || i<5 || i===9)){
      box(i*paso+.138,4.852,.056,.277,7.014,.184,0xf5f2e8)
      box(i*paso+.138,H-.591,.136,.372,.612,.254,0xe4dfce)
    }
    ventanasInstituto(g,detalle,x,i===4||i===7?2.085:1.349,i===7?1.073:2.154)
  }
}

function ventanasInstituto(g,detalle,x,b,h){
  const {box,panel}=g
  if(!detalle){
    panel(x,2.021,.083,b,2.489,0x824b3c,'madera')
    panel(x,6.321,.087,Math.min(1.249,b),h,0xe3dddd,'visillo')
    box(x,6.246-h/2,.141,Math.min(1.41,b+.24),.135,.316,azul)
    for(const s of lados)box(x+s*b*.294,6.062-h/2,.09,.126,.337,.204,cal)
    return
  }
  rejas(g,x,2.021,.133,b,2.489,hierro)
  rejas(g,x,6.321,.137,Math.min(1.249,b),h,hierro)
  for(let y=1.03;y<3.215;y+=.206)panel(x,y,.147,b,.029,0x986044)
}

function patioAldana(g,detalle){
  const {W,H,p,band,box,panel}=g
  const aldana=p.calle==='ALDANA', x=aldana?W*.743:W*.282
  if(!detalle){
    band(.316,.512,.046,0x9b5341)
    band(2.461,.209,.074,0xad613d)
    band(H-.051,.126,.183,0xab7957)
    box(W/2,H-.088,-.296,W,.152,.663,0xb8a389)
    if(aldana){
      // Tejadillo rojo inclinado sobre su dintel claro.
      box(x,2.86,.3,2.79,.13,.6,cal)
      g.quad([x-1.45,2.9,.86],[x+1.45,2.9,.86],[x+1.45,3.42,.02],[x-1.45,3.42,.02],0xa8483c)
      for(const s of lados)g.quad([x+1.45*s,2.9,.86],[x+1.45*s,2.9,.02],[x+1.45*s,3.42,.02],[x+1.45*s,3.42,.02],0x8f3d33)
    }
  }else{
    for(let i=1;i<W;i+=1.166)panel(i,2.041,.027,.023,3.131,0xf6e0c6)
    for(let i=0;i<4;i++)panel(W/2,.655+i*.791,.028,W,.022,0xf6e0c6)
    garabato(g,.161,x-1.114,1.235,0x624e41,.082)
    garabato(g,x+1.25,W-.27,1.423,0x514d44,.082)
  }
  if(aldana)vano(g,detalle,x,1.569,2.435,0x9a4d33)
}

function tiendaSoriaAldana(g,detalle){
  const {W,H,p,box,band,ring,panel}=g
  if(!detalle){
    zocalo(g,1.164,0x90877c)
    band(H-.07,.145,.237,0xb7a58e)
    if(p.ochava){
      band(.487,.853,.059,0xbc2f2b)
      panel(W/2,1.483,.076,2.108,2.662,0xf8efdc,'abarrotes')
      toldo(g,W/2,3.122,Math.min(W-.078,2.84),0xcf332e,false,.976)
    }
  }
  if(p.ochava&&detalle)for(let k=0;k<3;k++)
    cocaCola(g,W*(.219+k*.284)-.29,W*(.219+k*.284)+.29,2.65,2.83,.99,cal)
  const n=p.ochava?1:3
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    for(let j=0;j<3;j++) {
      if(!j&&p.ochava)continue
      if(!p.ochava&&p.calle==='ALDANA'&&i===1&&j<2){
        if(detalle)continue
        ring(x,1.978+j*3.092,.085,.003,.003,.385,0x473c35,20)
        ring(x,1.978+j*3.092,.119,.386,.386,.067,0x928779,20)
      }else ventana(g,detalle,x,1.925+j*3.096,p.ochava?1.802:1.331,1.173,nogal,'cortina')
    }
    if(!detalle&&!p.ochava&&i)box(x-W/n/2,H/2,.06,.182,H,.169,0xc9bba6)
  }
}

export const piedraAldana={muroAldana,institutoAldana,patioAldana,tiendaSoriaAldana}

function retornoPiedraAldana(g,detalle){
  const {W,H,p,box,panel}=g
  const piedra=[0xc1ac89,0xc8b594,0x908272,0xa89e8c,0xb3a38d]
  if(p.curva){
    const {paño,pasos,losa}=rotonda(g)
    if(!detalle) {
      for(let i=0;i<pasos;i++){
        const t=paño(i)
        t.panel(t.W/2,H*.5,.013,t.W,H,0xc1af90,'piedra')
        t.panel(t.W/2,2.254,.025,t.W,4.32,0x376495,'cemento')
        for(let j=0;j<12;j++)t.panel(t.W/2,.235+j*.51,.034,t.W,.017,0x786f62)
      }
      losa(H-.091,.128,.067,0x9b8a71)
    }
    return
  }
  if(!detalle) {
    box(W/2,H/2,-1.24,W,H,2.476,0x958672)
    sillares(g,0,W,0,H,piedra,.018,.5)
    panel(W*.861,2.248,.067,W*.278,4.34,0x3e6789,'cemento')
    box(W*.583,H+.913,-2.938,W*.809,2.228,4.38,0xd9c6a9)
    box(W*.583,H+2.1,-2.938,W*.837,.156,4.65,0x755339,.059)
  }else{
    garabato(g,.15,W*.6,1.291,0x5b584c,.084)
    mata(g,W*.227,3.441,.147,.91,2.728)
  }
  for(const f of [.384,.707])ventana(g,detalle,W*f,7.291,.901,1.188,nogal,'cortina',-.697)
}

function escaleraAldana(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    const piedra=[0x948777,0xaaa28e,0xbcb6ab,0xa6a393,0xa99b83]
    box(W/2,H*.5-.3,-4.13,W,H+.6,3.764,0xa39b8e)
    sillares(g,1.737,W,-.6,H+.6,piedra,.013,.465)
    sillares(g,0,1.739,-.6,H+.6,piedra,-2.186,.465)
    for(let j=0;j<8;j++)box(.863,j?.196+j*.228:.06,-.105-j*.284,1.72,j?.236:.52,.292,0xa69d8e)
    box(W/2,H+1.141,-3.1,W,2.397,5.938,0xa8a69a)
    box(W/2,H+2.378,-3.1,W,.154,6.117,0x897664)
    panel(W*.38,2.081,.091,4.211,1.285,0xd9d8c6,'cemento')
  }else garabato(g,W*.194,W*.719,1.439,0x48607a,.108)
  for(let j=0;j<3;j++)ventana(g,detalle,W*(.199+j*.303),H+1.015,1.393,1.359,hierro,'cortina',-.074)
}

function patioNaveAldana(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,H/2,-3.007,W,H,6.011,0xa3947b)
    sillares(g,0,W,0,H,[0xc1af91,0x998e7a,0xb3a58b],.013,.498)
    panel(W*.372,1.812,.075,5.262,3.338,0x794031,'cochera')
    box(W*.372,3.526,.144,5.571,.191,.413,0x825843)
    box(W*.697,6.203,-6.289,W*.548,2.831,6.826,0xa25749)
    box(W*.697,7.697,-6.339,W*.562,.192,7.114,0x874c3d,-.063)
    for(const f of [.543,.813])panel(W*f,6.272,-2.828,1.492,1.427,cal,'cortina')
  }else for(const f of [.181,.621,.794])mata(g,W*f,5.217,-.044,1.26,1.302)
}

export const retornosAldana={retornoPiedraAldana,escaleraAldana,patioNaveAldana}
