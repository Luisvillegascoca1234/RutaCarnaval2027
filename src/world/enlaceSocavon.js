import { acera, cuadra, predio } from './predios'

// Calles que enlazan la Bolívar con el Socavón: Petot (Bolívar–Adolfo
// Mier, las dos aceras), Linares y Baptista (Bolívar–Adolfo Mier) y la
// acera sur de Adolfo Mier entre Baptista y Linares. Los vanos se anotan
// con las abscisas (metros desde la esquina de Bolívar o de Baptista) y
// las alturas leídas en las ortofotos hechas con las panorámicas de agosto
// de 2015; el motor está en enlaceSocavonPiezas.js. Linares no tiene
// panorámicas propias: su secuencia sale de vistas rasantes desde las dos
// esquinas y del satélite, y se anota en metros de cada predio. Los
// predios van de norte a sur en Petot, Linares y Baptista y de oeste a
// este en Adolfo Mier. Fuentes y estimaciones en fuentes-centro.md.
const pet='PETOT', lin='LINARES', bap='BAPTISTA', bol='BOLÍVAR', mier='ADOLFO MIER'
// La rasante del juego es llana en Petot, Linares y Baptista y sube 9 m de
// golpe entre Petot y Linares (escarpa de grade.js); en la calle real
// Petot baja 2 m hacia Adolfo Mier y Linares sube 5 m. No se corrige: cada
// predio se nivela a la cota de su frente.
const casa=(ancho,alto,color,tramo,alzado,extras={},estilo='medidaSoc')=>
  predio(ancho,estilo,alto,color,[],{nivelar:true,sinBajante:true,sinPlaca:true,tramo,alzado,...extras})
const zinc={roof:'zinc'}, plano={roof:'flat',plainRoof:true}
// Volumen propio: ni muro ni cubierta genéricos.
const propio={customBlock:true,muroHasta:0,sinPlaca:true}
const reserva=ancho=>casa(ancho,3,0xffffff,[0,1],[],propio,'reservaSoc')

const cal=0xf1eee6, crema=0xe4d6b6, ladrillo=0x9e6c5a, hormigon=0xb3ada1, tinta=0xd2d6d2
const nogal=0x55382b, roble=0x9a6a3e, alu=0xcfd0cb, negro=0x33322f, pizarra=0x8f8a80
const azulTigo=0x2a479f
const m=0x5a4a3e
const V=(s0,s1,y0,y1,o)=>['v',s0,s1,y0,y1,o]
const P=(s0,s1,h,o)=>['p',s0,s1,0,h,o]
const X=(s0,s1,y0,y1,d0,d1,c,o)=>['x',s0,s1,y0,y1,{d0,d1,c,...o}]
const Q=(s0,s1,y0,y1,c,o)=>['q',s0,s1,y0,y1,{c,...o}]
const F=(s0,s1,y0,y1,c,vuelo=.12,o)=>['f',s0,s1,y0,y1,{c,vuelo,...o}]
const T=(txt,s0,s1,y0,y1,c,o)=>['t',s0,s1,y0,y1,{txt,c,...o}]
const G=(s0,s1,y,c)=>['g',s0,s1,y,y,{c}]
// Paño y volumen de ladrillo visto con losa de hormigón.
const L=(s0,s1,y0,y1,o)=>['l',s0,s1,y0,y1,{c:tinta,...o}]
const XL=(s0,s1,y0,y1,d0,d1)=>X(s0,s1,y0,y1,d0,d1,ladrillo,{lad:tinta})

// ── Petot, acera este (s crece de Bolívar a Adolfo Mier) ───────────────
// Casa de dos plantas de la esquina con Adolfo Mier: revoque salmón,
// jambas de sillares blancos y rojos, alero blanco volado y balcón de
// antepecho de ladrillo con baranda de hierro.
const salmonPet=(()=>{
  const C=0xcf8e78, j=[86,84.05,82.6,81.65,77.95,76.95,74.3]
  return casa(15.4,5.85,C,[88.8,73.3],[
    Q(86.2,82.5,3.2,5.3,0xa95c43),
    // El balcón y el alero pasan del vértice para cerrar la esquina con la
    // cara de Adolfo Mier (mierPetot.js), que usa las mismas cotas.
    X(90,73.3,5.45,5.6,1.2,0,cal), X(90.05,73.3,5.6,5.75,1.25,0,0x6b5148),
    X(89.82,82.35,2.32,2.62,1.04,0,0xe6ded0),
    X(89.82,82.35,2.62,3.35,1.02,0,0xdba18c), ['m',89.82,82.35,2.62,3.35,{z:1.02,c:0xdba18c,fila:.146,paso:.34,junta:.028}],
    ['b',89.75,82.4,3.35,4.05,{z:.94,c:0x5b3329}],
    ...j.map(s=>['j',s+.1,s-.1,3.5,5]), ...[84.1,82.7,81.6,80.1,79.4,78.2,77.3,75.2].map(s=>['j',s+.1,s-.1,.6,2.3]),
    V(83.95,82.7,3.55,4.8,{m:nogal,t:'cortina',alf:0}), V(85.8,85,3.55,4.8,{m:nogal,t:'visillo',n:1,alf:0}),
    V(81.5,78.1,3.7,4.95,{m:0x6b5a4c,t:'visillo',n:5,tr:.6,alf:cal}), V(76.8,74.45,3.7,4.95,{m:0x6b5a4c,t:'cortina',n:4,tr:.6,alf:cal}),
    V(84,82.8,.75,2.1,{m:nogal,reja:0x3d2c26,t:'visillo',n:2,tr:.7}), V(81.5,80.2,.8,2.1,{m:nogal,reja:0x3d2c26,t:'visillo',tr:.7}),
    P(79.3,78.3,2.2,{c:0x4f3226,n:2}), V(77.2,75.3,.8,2.1,{m:nogal,reja:0x3d2c26,t:'visillo',n:3,tr:.7}),
    P(74.4,73.5,2.1,{c:0x5a3a2c,n:2}),
    ['m',88.6,79.5,0,.55,{c:0x8d7f74,fila:.28,paso:.5}], ['m',78.2,74.6,0,.55,{c:0x8d7f74,fila:.28,paso:.5}],
    F(82.15,82.02,.2,5.5,0x4a3730,.14), X(85.2,84.98,4.95,5.32,.72,.5,0x2d2a27),
  ],{roof:'zinc',fondo:7.5,nivelar:[-1308.98,1064.54]})
})()

// Torre de miradores turquesa: nueve plantas; planta baja con librería,
// la agencia de encomiendas Scharff y accesos.
const azulejo=0x2f86a4
const torrePet=casa(17.4,28.6,0xe7e4dc,[73,55.6],[
  Q(73,55.6,0,1.6,azulejo,{t:'azulejos',paso:1.9}), Q(73,55.6,1.6,3.1,0xcdbf9f),
  ...[[72.8,72.3],[68.9,68.4],[66.6,66.4],[62.4,61.9],[60.9,60.2],[58.9,58.5]].map(([a,b])=>Q(a,b,0,3.1,azulejo,{t:'azulejos',z:.01})),
  F(73,55.6,3.1,3.3,0xd9ac48,.3),
  P(71.1,70,2.7,{c:0x2e2a28,m:0x8c8a84,t:'cristal'}), V(72.2,71.2,1.7,3,{m:alu,t:'visillo'}), V(69.9,69.1,1.7,3,{m:alu,t:'cristal'}),
  V(68.3,67.3,1.6,3,{m:cal,t:'afiches',reja:cal}), T('SCHARFF',68.3,67.3,2.05,2.3,0x23407a),
  ['c',67.2,66.4,0,3,{c:0xcfc4a4}], V(66.2,65,1.7,3,{m:alu,t:'visillo',n:3}),
  P(64.7,63.3,2.9,{c:0xa39a90,t:'cortinaMetal'}), V(63.2,62.5,1.7,3,{m:alu,t:'cristal'}), P(61.8,61,2.8,{c:0xa39a90,t:'cortinaMetal'}),
  V(60.1,59,1.7,3,{m:alu,t:'libros',n:2}), Q(58.5,57.6,.9,2.9,0xffffff,{t:'afiches',z:.02}),
  P(57.5,56.4,2.8,{c:0xffffff,m:0x6c6a64,t:'libros'}), V(56.3,55.8,1.4,3,{m:alu,t:'afiches',n:1}),
  Q(61,58.4,3.42,4.05,0xe9c6d6,{t:'lona',z:1.02}), T('LIBRERÍA',60.7,58.7,3.6,3.86,0x9a2f5f,{z:1.03}),
],{...plano,fondo:12},'torreTurquesaSoc')

// Edificio en obra de ladrillo y hormigón, detrás de los muros de la casa
// vieja derribada. Cinco losas; el cuerpo central vuela 0,9 m.
const obraPet=(()=>{
  const losas=[3.5,6.25,9.25,12.25,15.25,18.1], fondo=0x7d6d60
  const e=[
    X(55.6,39.2,3.3,18,-2.6,-10,fondo), X(55.6,39.2,0,3.4,-2.6,-10,0x5a5049),
    XL(55.6,55.2,3.4,18,0,-10), XL(39.7,39.2,0,18,0,-10),
    ...losas.map(y=>X(55.6,39.2,y-.12,y+.12,.02,-10,hormigon)),
    XL(52.5,50.3,6.35,18.7,.35,-.2),
    X(55.2,52.6,0,2.5,0,-.35,0xc9b898), X(47.9,45,0,2.25,0,-.35,0xc9b898), X(45,41.2,0,2.1,0,-.35,0xc4b292),
    X(41.2,39.9,0,2.9,0,-.35,0xc9b898), X(55.6,39.2,0,.55,.03,-.3,0xb5a893),
    X(52.3,47.9,0,2.45,-.05,-.15,0x9c4038), Q(52.2,50.15,0,2.4,0xc0564c,{t:'cochera',z:-.04}), Q(50.05,48,0,2.4,0xb04a42,{t:'cochera',z:-.04}),
    P(54.9,53.9,2.15,{c:0x2f5f50,m:0xe9e4d8,r:0xe9e4d8,n:2,f:4}), Q(53.5,53.1,.6,1.2,0xe3e0d6),
    V(47,45.9,1,1.9,{m:0x77726a,t:'cortinaMetal',n:1}), V(43.3,41.7,.55,1.85,{m:0x3a3d3a,t:'madera',n:3,tr:.6}),
    ...[54.6,53.2,47.2,46.2,45.2,44,42.8,41.6].map((s,i)=>X(s+.06,s-.06,2,3.4,-.3-(i%3)*.4,-.4-(i%3)*.4,0x8a7355)),
    ['s',54.9,51.8,4.15,4.9,{c:0xa7bfae,vuelo:1}], ['s',43.6,41.9,2.5,3.3,{c:0xd9cd96,vuelo:.35}],
    G(46,43.6,1,0x3a332c), G(41.2,39.6,1.2,0x3a332c),
  ]
  // Primera planta, diáfana: pilares y cielo de viguetas a la vista.
  e.push(X(55.2,39.7,6.1,6.13,-.05,-2.6,0x6f6a63))
  for(let s=54.6;s>40;s-=1.05)e.push(X(s,s-.16,6.02,6.1,-.05,-2.6,0xa39d92))
  for(const s of [49.4,45.6,41.6])e.push(X(s,s-.35,3.6,6.1,-.4,-.8,hormigon))
  for(let k=1;k<5;k++){
    const y=losas[k]+.12, t=losas[k+1]-.12
    // Cielo de viguetas: bovedilla clara entre nervios de hormigón.
    e.push(X(55.2,39.7,t-.03,t,-.05,-2.6,0x6f6a63))
    for(let s=54.6,i=0;s>40;s-=1.05,i++)e.push(X(s,s-.16,t-.12,t-.03,-.05,-2.6,0xa39d92))
    // Paño de la izquierda con un hueco por planta.
    e.push(X(55.6,52.8,y-.24,y,.3,0,hormigon), XL(55.6,52.8,y,y+.95,.3,.12), XL(55.6,55,y+.95,t,.3,.12), XL(53.4,52.8,y+.95,t,.3,.12))
    // Cuerpo central: losa volada, antepecho y machones.
    e.push(X(49.2,41.6,y-.24,y,.9,-.1,hormigon), XL(49.2,42.2,y,y+.95,.9,.74),
      XL(49.2,48.6,y+.95,t,.9,.5), XL(43.6,43.1,y+.95,t,.9,.5), X(49.2,41.6,t,t+.1,.9,-.1,hormigon),
      X(41.6,39.7,y+1.35,y+1.55,.1,-2.6,hormigon))
  }
  return casa(16.2,18.6,ladrillo,[55.6,39.2],e,propio)
})()

// Casa baja de pretil: revoque pardo de cal gruesa, banda alta blanqueada
// y zócalo de piedra bruta.
const pretilPet=casa(10.8,4.65,0xb3a48e,[39.2,28.45],[
  Q(39.2,28.45,2.95,4.6,0xd9d5ca), F(39.2,28.45,4.55,4.7,0x9b9186,.18),
  Q(36.2,28.45,0,.8,0x9b8f82,{t:'piedra',paso:2.6}), Q(39.2,36.8,0,.3,0x9b9184),
  P(38.7,36.8,2.1,{c:0x9fa8ae,m:0xe6e4dc,r:0xd9d5ca,n:4,f:4}),
  V(34.5,32.7,.9,2.35,{m:0x8d9690,t:'visillo',n:4,tr:.72,alf:0xd9d5ca}),
  Q(32.6,32.4,2.75,3.05,0x7a4a35), G(31.6,29,1.1,0x3f5f7c),
],{...zinc,fondo:9})

// Edificio de ladrillo de cuatro plantas con la baja remetida 1,1 m.
const ladrilloPet=casa(5.6,13.4,ladrillo,[28.45,22.75],[
  XL(28.45,22.75,3.4,13.4,0,-10), X(28.45,22.75,0,3.4,-1.1,-10,0x97948d),
  X(28.45,22.75,3.2,3.5,.05,-1.1,0xc9c4b8), X(28.45,28.25,0,3.2,0,-1.1,azulTigo), X(22.95,22.75,0,3.2,0,-1.1,0x8f8c86),
  ...[6.35,9.35,12.3].map(y=>F(28.45,22.75,y-.13,y+.13,hormigon,.08)), F(28.45,28.2,3.5,13.4,0xa89f93,.05), F(23,22.75,3.5,13.4,0xa89f93,.05),
  ...[[4.55,6],[7.6,8.85],[10.55,11.8]].map(([a,b],i)=>V(28.05,23.4,a,b,{m:0x8f8f88,t:i?'cortina':'visillo',n:6,alf:hormigon})),
  P(27.5,26.6,2.95,{z:-1.1,c:0x9aa3a8,m:0x7c8387,tr:.75,n:1,f:4}), P(25.7,23.2,2.95,{z:-1.1,c:0x9aa3a8,m:0x7c8387,tr:.4,n:4,f:4}),
  Q(26.4,25.9,1.6,1.85,0xd6d3c8,{z:-1.08}), Q(26.3,25.95,.75,1.2,0x55524c,{z:-1.08}),
],propio)

// Casa baja blanca, desconchada, con pretil de cornisa y zócalo de sillar.
const blancaPet=casa(11.6,4.95,0xefeae0,[22.75,11],[
  F(22.75,11,3.95,4.12,0xe6e2d8,.14), F(22.75,11,4.85,5,0xb9b2a6,.16), Q(22.75,11,.55,.62,0xb9b2a6),
  ['m',22.75,11,0,.55,{c:0xa79e92,paso:.75,fila:.55,j:0x7d756b}],
  P(21.05,19.95,2.4,{c:0x7d8588,m:0xcfcabd,n:2,f:4}), F(21.3,19.5,2.6,2.7,0xcfcabd,.2),
  P(17.2,16.2,2.3,{c:0x6c7476,m:0xcfcabd,n:2,f:4}), F(17.6,15.9,2.6,2.7,0xcfcabd,.2),
  V(14.15,12.65,1.15,2.15,{m:0x2f3a3a,t:'cristal',n:4,tr:.55,alf:0xe6e2d8}), F(14.4,12.4,2.45,2.55,0xb9a88f,.2),
  G(22.4,21.3,1.2,0x3a3a40), G(19.7,17.4,1.15,0x3a3a40), G(15.9,14.6,1.2,0x3a3a40), G(12.4,11.3,1.25,0x3a3a40),
],{...zinc,fondo:9})

// Edificio crema de cuatro plantas con miradores naranja en las dos altas.
// Los últimos 2,6 m hasta Bolívar son el chaflán de bolivarOeste.js.
const naranjaPet=(()=>{
  const C=0xe6d6b4, N=0xc8813f, reja=0x6e2b25, e=[
    X(10.75,6.9,5.95,13.6,.55,0,N), X(4.95,2.6,5.95,13.6,.55,0,N), F(10.75,2.6,12,12.2,cal,.1),
    F(7,6.85,.3,6,0xe9e6de,.12), F(5,4.88,6,11.8,0xe9e6de,.66), F(10.7,10.58,6,11.8,0xe9e6de,.66),
  ]
  for(const [a,b] of [[1,2.55],[3.6,5.05]])for(const [l,r] of [[10.6,9.05],[8.1,7.35],[5.45,4.6],[4.2,2.75]])
    e.push(V(l,r,a,b,{m:0x4a4a48,t:'cortina',n:l-r>1?2:1,alf:0xcf9a62,...(a<2?{reja}:{})}))
  for(const [a,b] of [[6.95,8.4],[10,11.5]]){
    for(const [l,r] of [[10.2,8.3],[4.6,2.95]])e.push(V(l,r,a,b,{z:.55,m:0xd6d6d0,t:'cortina',n:3,alf:N}))
    e.push(V(7.95,7.2,a,b,{z:.55,m:0xd6d6d0,t:'visillo',n:1,alf:N}))
    for(const [l,r] of [[6.4,5.85],[5.65,5.1]])e.push(V(l,r,a-.1,b-.2,{m:0xd6d6d0,t:'cortina',n:1}))
  }
  for(let y=.7;y<6;y+=.75)e.push(Q(10.75,2.6,y,y+.03,0xcbb98f))
  return casa(8.2,12.3,C,[10.75,2.6],e,{...plano,fondo:9})
})()

// ── Petot, acera oeste ─────────────────────────────────────────────────
// Casa azul con la publicidad de Tigo pintada: cuatro ventanas por planta,
// pretil escalonado con cornisa blanca, tinaco sobre la azotea y zócalo de
// sillares azules a junta blanca.
const tigoPet=(()=>{
  const m=0x8a4a30, C=azulTigo, e=[
    X(68.3,86.9,0,6.75,0,-6.5,C), X(68.3,71.4,6.75,7.3,0,-6.5,C), X(73.7,86.9,6.75,7.62,0,-6.5,C),
    X(68.2,71.45,7.25,7.42,.12,-6.5,0xe9e2d4), X(71.4,73.7,6.72,6.86,.1,-6.5,0xe9e2d4), X(73.65,87,7.58,7.75,.12,-6.5,0xe9e2d4),
    X(68.4,70.8,7.42,7.9,-.2,-2.4,0x8f7a66), ['k',69.1,.42,7.9,8.9,{c:0x26282b,z:-1.1}],
    ['m',68.3,86.9,.1,.86,{c:0x2a4192,fila:.38,paso:.72,j:0xefece4}], Q(68.3,86.9,0,.1,0xcfcabf),
    P(69,70,2.2,{c:0x4a372d,m:0xe9e6dc,n:1,f:4}), F(68.8,70.3,2.5,2.6,0xefece4,.2),
    F(74.25,74.37,.86,6.7,0x2f4c9c,.12), F(74.5,74.6,.86,6.7,0x24398a,.03),
    ['O',69.4,69.4,4.8,.42,{c:0xefece4}], ['O',69.4,69.4,4.85,.34,{c:0x2b2c30,z:.01}],
    ['T',72.75,1.02,3.25,-1,{}], ['T',77.1,1.02,3.15,-1,{}], ['T',81.1,1.08,2.72,-1,{}], ['W',85.05,1.02,3.55,0,{}],
    G(80,83,.3,0x4f86a8), Q(78.9,79.2,5.75,6,0xc9a77f),
  ]
  for(const [a,b,y,n] of [[71.5,73.2,4.15,3],[75.2,76.2,4.25,2],[77.9,79.6,4.3,3],[82.3,84,4.4,3]]){
    e.push(V(a,b,y,y+1.35,{m:a>82?0x9c2436:m,t:'visillo',n,tr:.62,alf:0xefece4}))
    e.push(V(a+.05,b+.05,y-2.85,y-1.5,{m:0x5a4034,t:'cristal',n,alf:0xefece4,reja:0x6a4a3a,rh:true}))
  }
  return casa(16.33,7.75,C,[68.3,86.9],e,propio)
})()

// Casa blanca de hastial inclinado, con los globos pintados de Viva
// (FideVIVA y BackTones) y la dedicatoria a mano sobre la loma verde.
const vivaPet=casa(4.3,5.9,0xeae6dc,[54.7,59.6],[
  ['h',54.7,59.6,5.9,7.1,{c:0xeae6dc,d1:-6}],
  ['O',57,57,-.35,1.55,{c:0x6fae5c}], ['O',58.8,58.8,.1,1.05,{c:0x86bd70}],
  ['O',55.7,55.7,3.15,.8,{c:0xdca78d}], ['O',58,58,3.55,.85,{c:0x2f9468}],
  T('FideVIVA',55,56.4,3.05,3.3,0x2b2a2a), T('BackTones',57.3,58.7,3.55,3.78,0x1f3a2c),
  ['g',55.35,56.05,2.65,2.65,{c:0xc79a36}], ['g',57.7,58.3,3,3,{c:0xd9b84a}],
  V(56.5,58,4.4,5.5,{m:negro,t:'cortina',n:3}), V(56.5,58,1.55,2.55,{m:negro,t:'visillo',n:2,reja:0x3a3936}),
  T('ESTE 100PRE SERÁ',54.95,58.2,1.24,1.43,0x24242e), T('TUYO... MI DULCE DUEÑA',55,59,.93,1.11,0x24242e), T('ATTE. TU PRÍNCIPE',56.4,59.2,.58,.76,0x24242e),
  ['O',55.35,55.35,2.15,.55,{c:0x3f86ae}], ['g',55.1,55.6,2,2,{c:0x9fc24a}],
],{...plano,fondo:6})

// Casa verde con el mural de la loma y, delante, el puesto de lona y
// calamina «J. M. Forever» con reja de tijera.
const foreverPet=casa(4.18,4.85,0x7fa57f,[60.2,66.6],[
  Q(60.2,66.6,1.35,2.4,0xd6d4c8), Q(60.2,66.6,0,1.1,0x79a868), Q(60.2,63,4.3,4.85,0x4d6484), F(60.2,66.6,4.75,4.92,0x8f6a5a,.1),
  ['O',65.9,65.9,3.1,.95,{c:0x8fb58a}], G(63.6,66.2,3.9,0xcfe0c4),
  V(64,65.5,2.15,3.3,{m:0x6a5a30,t:'cristal',n:3,reja:0x2f2d2a}), Q(65.8,66,1.4,1.75,0x4a4742), G(63.9,65.9,1.55,0xc9a23c),
  P(60.7,62.6,2.4,{c:0xffffff,m:0x3f7d74,t:'malla'}), ['s',60.4,63,2.85,3.45,{c:0x3b74b4,vuelo:.55}],
  ['s',60.2,62.9,2.45,2.75,{c:0xe9e7e1,vuelo:.6}], Q(60.2,62.9,1.95,2.4,0xe2e0da,{z:.58}), T('J. M. FOREVER',60.4,62.8,2.03,2.24,0x27272b,{z:.6}),
],{...zinc,fondo:6})

// Casa de revoque crema con recercados y pilastras pardos: un ala alta de
// tejado inclinado y otra de dos plantas con terraza de baranda.
const casaTorrePet=(()=>{
  const C=0xdcc6a8, M=0xa27a5c, D=0x3d2f28
  return casa(9,6.3,C,[40.3,48.8],[
    X(40.3,43.4,6.3,7.9,0,-7,C,{techo:0x9d978f,sube:.6,paralela:false}), X(45.7,48.8,6.3,7,0,-6,C),
    F(43.4,48.8,5.95,6.3,M,.22), F(40.3,43.4,3.05,3.2,0xefe6d4,.06),
    ...[[41.45,41.7],[43.2,43.5],[45.5,45.75]].map(([a,b])=>F(a,b,.7,5.95,M,.14)),
    Q(41.7,43.2,3.2,4.35,M), Q(41.7,43.2,.75,1.6,M), Q(44.6,45.5,3.1,4.4,M), Q(41.75,42.15,5.6,8.3,M,{z:.01}), Q(48,48.8,3.2,5.95,M),
    V(41.75,42.15,6.55,7.5,{m:D,t:'cristal',n:1}), V(41.7,43.2,4.4,5.35,{m:D,t:'cristal',n:3}), V(41.7,43.2,1.65,2.95,{m:D,t:'cristal',n:3,reja:0x2f2a28}),
    V(44.65,45.45,4.45,5.45,{m:D,t:'cristal',n:2}),
    P(44.65,45.45,2.95,{c:0x54402f,m:D,tr:.7,n:1,f:4}), P(46,48.1,3,{c:0x4e3a2c,m:D,tr:.45,n:4,f:4}),
    Q(46.85,47.15,1.95,2.45,0xf0eee8,{z:.05}), ['O',47,47,2.25,.11,{c:0xc0282d,z:.07}], T('E',46.95,47.05,2.19,2.31,0x23232a,{z:.09}),
    ['m',40.3,44.5,0,.7,{c:0x7a4238,fila:.7,paso:.42}], ['m',48.15,48.8,0,.7,{c:0x7a4238,fila:.7,paso:.42}],
    Q(43.75,44.1,.75,1.25,0x55524c), ['b',43.5,45.7,6.3,7,{c:0x37322e}], G(41.8,42.9,1,0x5a6a7c),
  ],{...plano,fondo:7})
})()

// Casas bajas de calamina entre las dos torres angostas.
const dintel=(a,b,y)=>[Q(a-.45,b+.5,y-.75,y+.28,0xefece4), Q(a-.12,b+.12,0,y,0xefece4)]
const bajaBeige=casa(3.9,3.6,0xb7a98f,[35.8,40.1],[
  ...dintel(37.3,38.2,2.25), P(37.3,38.2,2.25,{c:0x4a2a25,m:0x35211e,tr:.5,n:2,f:3}), V(37.35,38.15,1.05,1.7,{z:.035,m:0x4f2a26,t:'visillo',n:2,tr:.5,alf:0}), Q(36.4,36.75,0,.42,0x55524c),
],{...zinc,fondo:7})
const bajaVerde=casa(6.1,3.5,0x77836f,[29.4,35.8],[
  Q(29.4,30.6,0,3.4,0x7fa678), P(30.7,31.95,2.5,{c:0xd9dad4,m:0xe9e8e2,n:4,liso:true}), Q(32,32.75,1.2,2.9,0xd8cfae), Q(32.1,32.7,.55,1.5,0x3f8a5c), ['O',32.5,32.5,2.55,.16,{c:0x27466f}],
  V(33.4,34.75,.5,2.5,{m:0xe9e8e2,t:'metal',n:2,r:0xe9e8e2,reja:0xe9e8e2}), G(35,35.7,1.2,0x3f8a5c), G(32.05,32.7,.6,0x3f8a5c),
  ['R',32.4,0,2.95,4.55,{d0:.15,d1:1.4,c:0x4f9cc4,lineas:[['FARMACIA',1.12,.34,0xbfe6a0],['JUAN PABLO',.62,.26,0xbfe6a0]]}],
],{...zinc,fondo:7})

// Tienda angosta de cuatro alturas: marco rojo de panel metálico con muro
// cortina azul y la «Tienda de barrio» de la planta baja.
const rojaPet=casa(3.3,10.9,0xbdb6aa,[26.05,29.35],[
  X(26.9,29.1,3.3,10.95,.35,0,0xc4242e), Q(27.25,28.75,4,9.55,0x86b4ea,{t:'espejo',z:.36}),
  V(26.2,26.8,4.2,6.5,{m:0x8a8d90,t:'espejo',tono:0x86b4ea,n:1}), V(26.2,26.8,6.8,9.1,{m:0x8a8d90,t:'espejo',tono:0x86b4ea,n:1}),
  ...[5.4,6.8,8.2].map(y=>F(27.25,28.75,y,y+.05,0x5f7fa8,.03,{z:.37})), F(27.75,28.25,4,9.5,0x39577c,.02,{z:.37}),
  P(26.9,29.1,2.45,{c:0xffffff,m:0x4a3a34,t:'abarrotes'}), ['b',26.95,29.05,.05,2,{z:.5,c:0x6b3230}], Q(26.1,26.85,.3,2.6,0xffffff,{t:'afiches'}),
  Q(26.4,28.7,2.45,3.15,0xa52a2e,{z:.1}), T('TIENDA DE',27,28.1,2.86,3.04,0xf3e6b0,{z:.12}), T('BARRIO',26.9,28.2,2.54,2.8,0x9fd06a,{z:.12}),
],plano)

const cremaPet=casa(6.1,9.3,0xdccfb6,[19.9,26.05],[
  X(19.9,26.05,3.05,9.3,.3,0,0xdccfb6), X(19.85,26.1,9.2,9.36,.45,-6,0x8f9496), Q(19.9,26.05,0,2.75,0x978a79), Q(22.4,23.35,1.35,1.42,cal), Q(19.9,23.35,.85,.92,cal),
  V(20.5,22.4,7.4,8.55,{z:.3,m:0x3a3632,t:'cortina',n:3,alf:cal}), V(23.45,25.4,7.55,8.75,{z:.3,m:0x3a3632,t:'cortina',n:3,alf:cal}),
  V(20.6,22.45,4.35,5.75,{z:.3,m:0x3a3632,t:'visillo',n:3,alf:cal}), V(23.45,25.4,4.5,5.95,{z:.3,m:0x3a3632,t:'cortina',n:3,alf:cal}),
  P(21.15,22,2.15,{c:0x6a5647,m:0x4a3d34,n:2,liso:true}), V(22.3,22.8,1.45,2.15,{m:0x4a3d34,t:'cristal',n:1,reja:0x3a332e}),
  P(23.35,25.55,2.9,{c:0xb8803f,m:0x7a5228,tr:.35,n:6,f:4}), Q(22.75,23.05,.8,1.25,0x55524c), Q(20.2,20.45,0,2.7,0x2f7d55,{z:.02}),
],{...plano,fondo:8})

const trioVerde=casa(3.2,3.25,0x93a183,[16.6,19.9],[...dintel(17.45,18.4,2.1), P(17.45,18.4,2.1,{c:0x4f2a26,m:0x33201c,n:2,f:3}), V(17.5,18.35,1.05,1.7,{z:.035,m:0x4f2a26,t:'visillo',n:2,tr:.5,alf:0})],{...zinc,fondo:7})
const trioOliva=casa(6.2,3.25,0x7a6c56,[10.4,16.6],[
  ...dintel(11.55,12.45,2.05), P(11.55,12.45,2.05,{c:0x4f2a26,m:0x33201c,n:2,f:3}), V(11.6,12.4,1.05,1.7,{z:.035,m:0x4f2a26,t:'visillo',n:2,tr:.5,alf:0}),
  Q(13.8,15.5,1.7,2.4,0xefece4), Q(14,15.3,.65,2,0xefece4), V(14.15,15.15,.75,2.05,{m:0xefece4,t:'visillo',n:3,reja:0xefece4,rh:true,alf:0}),
  ['m',12.7,16.6,0,.3,{c:0x6b6152,paso:.5,fila:.3}], Q(10.55,10.9,.2,.65,0x55524c),
],{...zinc,fondo:7})
const trioCrema=casa(4,3.25,0xb9ab7f,[6.4,10.4],[...dintel(7.6,8.35,2.05), P(7.6,8.35,2.05,{c:0x4f2a26,m:0x33201c,n:2,f:3}), F(6.75,6.85,0,2.5,0x6a4038,.12)],{...zinc,fondo:7})

// Casa color durazno de tres plantas con cuarto acristalado en la azotea y
// verja de hierro ante los portales.
const meloPet=(()=>{
  const C=0xdcae98, m=0x5a3527
  return casa(5.5,9.3,C,[.9,6.4],[
    X(.9,4,9.3,10.9,0,-4.5,C), Q(1.15,3.55,9.4,10.55,0x2f2c30,{t:'cristal'}), F(.9,4.1,10.85,11,0xb98e78,.12), F(.9,6.4,9.2,9.36,0xb98e78,.1),
    ...[[1.5,3.2,6.6,7.75],[4.1,5.85,6.75,7.9],[1.5,3.2,4.1,5.3],[4.1,5.85,4.2,5.45]].map(([a,b,c,d])=>V(a,b,c,d,{m,t:'cortina',tono:0x9a7a5a,n:3})),
    Q(1.35,5.85,0,2.85,0xd8cba6), Q(.9,1.35,0,2.85,ladrillo,{t:'ladrillo'}), Q(5.85,6.4,0,2.85,ladrillo,{t:'ladrillo'}), F(.9,6.4,2.8,3,C,.25), F(3.55,3.8,0,2.8,C,.12),
    V(1.9,3.4,2.4,2.7,{m:nogal,t:'cristal',n:2}), P(2.25,3.05,2.2,{c:0xb98444,m:0x6a4524,n:2,f:2}), P(3.9,5.8,2.7,{c:0x7a3634,m:0x4f2220,n:4,liso:true}),
    Q(4.6,4.85,1.9,2.35,0xf0eee8,{z:.06}), ['b',.95,2.2,.08,2,{z:.5,c:0x6b3a36}], ['b',2.3,3.3,.08,2,{z:.5,c:0x2a2827}], ['b',3.4,6.35,.08,2,{z:.5,c:0x6b3a36}],
  ],{...plano,fondo:8})
})()
// Casa blanca de la esquina con Bolívar: la galería acristalada, con su
// chaflán, está en fachadasBolivarOeste.js.
const galeriaPet=casa(4.2,6.4,0xeeebe3,[0,4.2],[],{...propio,nivelar:[-1350.4,1146]},'galeriaPetotBolO')

// ── Linares (medidas en metros de cada predio, estimadas) ─────────────
// Esquina de ladrillo visto con óculos en el último piso y planta baja
// blanca: la doblan Linares y Adolfo Mier con el canto redondeado.
const rosado=0xdedad6
const cuerpoOvales=(W,d1)=>[X(0,W,0,2.9,0,d1,0xe4e3dc), X(0,W,2.9,9.6,0,d1,ladrillo,{lad:rosado,diagonal:false}), X(0,W,9.55,9.72,.05,d1,hormigon)]
const ovales=(W,linares)=>{
  const u=linares?W:0, q=s=>linares?W-s:s
  return [
    X(q(0),q(W),5.05,9.7,.5,0,ladrillo,{lad:rosado}), X(q(0),q(W),4.95,5.12,.55,0,hormigon), X(q(0),q(W),7.9,8.1,.54,0,hormigon), X(q(0),q(W),9.6,9.78,.6,-6,0x7a4a3c),
    ['k',u,.5,5.05,9.7,{c:ladrillo}], F(q(0),q(W),2.75,2.95,hormigon,.05),
    Q(q(0),q(W),0,2.75,0xe4e3dc), Q(q(0),q(.8),0,2.75,0xffffff,{t:'afiches'}),
    ...(linares?[
      ['o',q(1.6),q(2.9),6.05,7.6,{z:.5}], ['o',q(4.6),q(5.9),6.05,7.6,{z:.5}], V(q(9.5),q(7.9),6.1,7.5,{z:.5,m:0x8a8a84,t:'visillo',n:2}), V(q(12.6),q(11),6.1,7.5,{z:.5,m:0x8a8a84,t:'cortina',n:2}),
      V(q(3),q(1.6),3.35,4.6,{m:0x8a8a84,t:'cortina',n:2}), V(q(7.4),q(5.8),3.35,4.6,{m:0x8a8a84,t:'visillo',n:2}), V(q(11.8),q(10.2),3.35,4.6,{m:0x8a8a84,t:'cortina',n:2}),
      ['c',q(4.4),q(2),0,2.5,{c:0x8f9092}], P(q(6.6),q(5.7),2.2,{c:0x6b4a38}), V(q(9.4),q(7.9),1,2.2,{m:0x6a5a4e,t:'visillo',reja:0x4a4642}), P(q(13),q(10.6),2.5,{c:0x8a8d8f,n:4}),
    ]:[
      ['o',3.6,4.9,6.05,7.6,{z:.5}], ['o',5.5,6.9,6.05,7.6,{z:.5}], V(3.9,4.8,3.35,4.65,{m:0x8a8a84,t:'cortina',n:2}), V(5.3,6.2,3.35,4.65,{m:0x8a8a84,t:'visillo',n:2}),
      ['c',4,6.4,0,2.35,{c:0x8f9092}], Q(3.2,3.8,.3,2.2,0x5fae6c), Q(6.6,7.6,0,2.3,0x6fae74), G(3.2,3.9,1.3,0xf0f0ea),
      X(3.7,5.7,8.35,8.45,1.4,.5,0xb7b2a6), X(3.7,5.7,8.45,9.2,1.35,1.25,0x5a4a48), T('INTERNET',3.8,5.6,8.5,8.75,0xf0ede4,{z:1.36}), T('RED',4.4,5.2,8.82,9.1,0xe04a3c,{z:1.36}),
    ]),
  ]
}
// En Linares las abscisas van de 0 (izquierda) al ancho de cada predio.
const linaresOeste=[
  casa(14,9.7,ladrillo,[0,14],[...cuerpoOvales(14,-8.4),...ovales(14,true)],propio),
  casa(8.5,3.6,0xc2b7a4,[0,8.5],[Q(0,8.5,0,.8,0x9a8f82,{t:'piedra'}),V(1,2.3,1.2,2.4,{m,t:'visillo',reja:0x4a4642}),P(3.6,4.6,2.2,{c:0x6b4a38}),V(6,7.3,1.2,2.4,{m,t:'cortina'})],zinc),
  casa(10,2.6,0xa9705a,[0,10],[
    X(0,10,0,2.5,0,-.3,0xa9705a,{lad:0xe0c4b4}), X(0,10,2.5,2.6,.05,-.35,0xb9b0a4), Q(1.4,4,.1,2.3,0x8a8d8f,{t:'cochera',z:.02}),
    X(.3,9.7,0,3.4,-4.5,-9.5,0xb98c74,{techo:0x9a6a58,sube:.9}), ['u',0,10,0,0,{c:0x9b9184,d0:-.3,d1:-4.5}],
  ],propio),
  casa(9,3.7,0xd6cdb9,[0,9],[Q(0,9,0,.7,0x8f8679),P(1,2,2.2,{c:0x5c4034}),V(3.2,4.7,1.1,2.4,{m,t:'visillo',reja:0xe9e6dc}),['c',6,8.3,0,2.5,{c:0x9a9791}]],zinc),
  // Casa gris de hastial con un tinaco: medianera revocada y frente blanco.
  casa(14,6.6,0xb1ada4,[0,14],[
    Q(0,14,.6,6.5,0xeceae2), Q(0,14,0,.6,0x9b9487), F(0,14,3.1,3.25,0xd9d6cc,.12), X(0,14,6.5,6.68,.35,0,0x8f8a80),
    V(1.2,3.4,4,5.5,{m:0x7f9196,t:'cristal',n:3}), V(5.6,7.8,4,5.5,{m:0x7f9196,t:'visillo',n:3}), V(10.2,12.6,4,5.5,{m:0x7f9196,t:'cortina',n:3}),
    P(1,3.6,2.6,{c:0x8f9496,n:4}), P(5.8,6.8,2.3,{c:0x6b4a38,n:2}), V(8.4,9.9,1.1,2.4,{m,t:'visillo',reja:0x4a4642}), ['c',10.8,13,0,2.5,{c:0x8f9092}],
    ['k',2.6,.45,7.2,8.2,{c:0x26282b,z:-2.4}],
  ],{roof:'zinc',fondo:8}),
  // Muro rosado con pilares y, detrás, una nave baja terracota.
  casa(22.5,2.3,0xd59a8a,[0,22.5],[
    X(0,22.5,0,.55,.04,-.3,0xc98775), X(0,22.5,.55,1.75,-.04,-.24,0xdba595), X(0,22.5,1.75,1.95,.08,-.36,0xe2b3a4),
    ...Array.from({length:11},(_,i)=>X(i*2.2,.4+i*2.2,0,2.1,.1,-.38,0xdba595)), ...Array.from({length:11},(_,i)=>X(-.04+i*2.2,.44+i*2.2,2.1,2.2,.16,-.44,0xe9c0b2)),
    Q(9.2,10.9,.05,1.75,0x7a3f36,{t:'cochera',z:.02}),
    X(.3,22.2,0,3.2,-3.6,-9.5,0xa4553f,{techo:0x9a8478,sube:1}), F(.3,22.2,2.75,2.88,0xe6d8c8,.06,{z:-3.6}),
    V(3,4.4,1.2,2.3,{z:-3.6,m:0x5a3a2c}), V(8,9.4,1.2,2.3,{z:-3.6,m:0x5a3a2c}), V(16,17.4,1.2,2.3,{z:-3.6,m:0x5a3a2c}), ['u',0,22.5,0,0,{c:0x8f8a72,d0:-.3,d1:-3.6}],
  ],propio),
  // Esquina con Bolívar: casa crema de dos plantas, tienda con toldo gris y
  // terraza de antepecho macizo que dobla la esquina.
  casa(17,7.2,0xdccaa0,[0,17],[
    Q(0,17,0,.95,0x9c9384,{t:'piedra',paso:2.8}), F(0,17,3.55,3.75,0xe6d8b4,.14), F(0,17,6.95,7.2,0xe6d8b4,.2),
    X(0,3.6,3.5,4.55,.85,0,0xd6bf94), X(0,3.7,3.45,3.6,.95,0,0xcdb78e), ['b',.05,3.55,4.55,4.95,{z:.8,c:0xb9b0a0}],
    P(.5,2.2,2.6,{c:0xffffff,m:0x4a3a30,t:'abarrotes'}), Q(2.3,2.9,.6,2,0xffffff,{t:'afiches'}), ['s',.1,3.7,2.75,3.2,{c:0xa3a9ad,vuelo:1.2}],
    ['O',.25,.25,2.15,.22,{c:azulTigo}],
    V(4.3,5.1,.85,3,{m:nogal,t:'visillo',reja:0x3a3130}), V(8.6,9.5,.85,3,{m:nogal,t:'cortina',reja:0x3a3130}), V(11.4,12.3,.85,3,{m:nogal,t:'visillo',reja:0x3a3130}), V(15,15.7,.95,2.7,{m:nogal,t:'cortina',reja:0x3a3130}),
    Q(6.4,7,2.2,3.3,0xcbb688), V(1.5,2.9,4.6,6.1,{m:nogal,t:'visillo',n:3}), V(5.9,6.5,4.6,5.5,{m:nogal,t:'cristal',n:1}), V(8.6,9.5,4.4,6.1,{m:nogal,t:'cristal'}), V(11.4,12.3,4.4,6.1,{m:nogal,t:'visillo'}), V(14.6,15.4,4.4,5.8,{m:nogal,t:'cristal'}),
  ],plano),
]
const linaresEste=[
  reserva(8.4),
  // Casa gris de dos plantas con antepecho blanco volado (vista desde la
  // Cívica por el hueco entre las dos esquinas de ladrillo).
  casa(10,6.4,0xa9a59d,[0,10],[
    X(0,10,3,4.1,.8,0,0xdedcd4), X(0,10,6.3,6.5,.5,-6,0xc9c6bd), V(1,4,4.2,5.9,{m:0x3a3d40,t:'cristal',n:4}), V(5.4,9,4.2,5.9,{m:0x3a3d40,t:'cristal',n:5}),
    P(.8,3.4,2.5,{c:0x5a5654,n:4}), P(4.4,5.4,2.3,{c:0x4a3a32}), V(6.4,8.8,1.1,2.4,{m:0x3a3d40,t:'cristal',n:3,reja:0x2f2f30}),
  ],plano),
  casa(9.2,3.5,0xa86a52,[0,9.2],[L(0,9.2,.1,3.4),P(1,3.6,2.5,{c:0x8a8d8f,n:4}),P(4.6,5.6,2.2,{c:0x5c4034}),V(6.6,8.1,1.1,2.3,{m,t:'visillo',reja:0x4a4642})],{...zinc}),
  // Ladrillo de tres plantas con machón blanco que remata más alto.
  casa(9,9.4,ladrillo,[0,9],[
    XL(0,9,3,9.4,.6,0), X(0,9,2.9,3.1,.65,0,hormigon), X(0,9,6,6.2,.64,0,hormigon), X(6.6,7.8,2.9,10.2,.75,-1.5,cal), X(6.5,7.9,10.1,10.35,.9,-1.6,0xe6e2d8),
    V(1,3,3.9,5.3,{z:.6,m:0xd6d3c8,t:'cortina',n:3}), V(3.8,5.8,3.9,5.3,{z:.6,m:0xd6d3c8,t:'visillo',n:3}), V(1,3,6.9,8.3,{z:.6,m:0xd6d3c8,t:'visillo',n:3}), V(3.8,5.8,6.9,8.3,{z:.6,m:0xd6d3c8,t:'cortina',n:3}),
    Q(0,9,0,2.9,0xd9d3c4), P(.8,3.2,2.5,{c:0x4f6fae,n:4}), P(4.2,5.2,2.3,{c:0xd9dad4}), ['c',6,8.4,0,2.5,{c:0x9a9791}],
  ],plano),
  // Dos viviendas gemelas de tres plantas, voladas, de bandas crema.
  casa(16.5,8.9,ladrillo,[0,16.5],[
    XL(0,16.5,3,8.9,.8,0), ...[2.95,5.9,8.75].map(y=>X(0,16.5,y-.1,y+.18,.88,0,0xe3d5b0)), ...[0,7.9,16].map(a=>X(a,a+.5,3,8.9,.86,0,0xe3d5b0)),
    ...[3.05,6].flatMap(y=>[[.9,3.3],[4.4,7],[9.1,11.6],[12.7,15.3]].map(([a,b],i)=>V(a,b,y+.95,y+2.4,{z:.8,m:0x5f5a52,t:i%2?'cortina':'visillo',n:3,alf:0xe3d5b0}))),
    Q(0,16.5,0,2.85,0xd8cba9), P(.7,1.7,2.4,{c:0x3f64b0,n:2}), P(2.4,4.9,2.6,{c:0xdcdcd6,n:4,liso:true}), V(5.8,7.2,1.1,2.3,{m:0x6a5a4e,t:'visillo',reja:0xe9e6dc}),
    P(8.9,9.8,2.4,{c:0xe4e2da,n:2}), ['c',10.6,13,0,2.55,{c:0xa09d96}], P(14,15.2,2.4,{c:0xe4e2da,n:2}),
  ],plano),
  // Muro de adobe con pretil roto y, encima, un corredor de chapa verde.
  casa(11.6,3.5,0xc7b199,[0,11.6],[
    Q(0,11.6,0,.7,0xa08f7c), P(1.2,3.8,2.5,{c:0x7a5a44,n:4}), P(5.6,6.6,2.2,{c:0x5c4034}), V(8.2,9.7,1.2,2.3,{m,t:'visillo',reja:0x4a4642}),
    X(.2,6.4,3.5,5,-.5,-4,0xcfc3a0), ['q',.2,6.4,3.55,4.9,{c:0x5f8f78,t:'cochera',z:-.48}], ['s',.1,6.6,5,5.3,{c:0x2f9468,vuelo:.7,z:-.5}], X(7.4,11.6,3.4,4.6,-1.6,-5,0xc9a48c),
  ],plano),
  // Casa azul de Tigo, baja, con el logotipo entre la ventana y la puerta.
  casa(7.6,3.9,azulTigo,[0,7.6],[
    Q(0,7.6,0,.75,0x243a86), F(0,7.6,3.8,3.95,0x2f4c9c,.12), V(.8,2.5,1.1,2.5,{m:0x2b2f3a,t:'cristal',n:3,reja:0x2b2f3a}), ['T',4.2,1,2.45,-1,{}],
    P(6,7,2.5,{c:0x3b2f3a,m:0x24305f,n:1}), X(.2,5.2,3.95,4.8,-1.4,-5,0xd8b7a4), X(0,5.6,4.8,4.92,-.9,-5.4,0xe6e6e1), V(2.6,4,4.1,4.6,{z:-1.4,m:0x2f5f58,t:'cristal',n:3}),
  ],plano),
  casa(7.6,4.05,0xe2d3ae,[0,7.6],[
    Q(0,7.6,0,1.15,0x9d988c), F(0,7.6,3.95,4.1,0xc9b88f,.1), F(2.6,2.8,0,4,0xd9c89e,.1), F(3.5,3.7,0,4,0xd9c89e,.1),
    P(1,2,2.6,{c:0x5a2a28,m:0x40201e,n:2,f:4}), V(4.6,6.8,1.15,2.25,{m:0x6a5a4e,t:'visillo',n:3,reja:0xe9e6dc,rh:true}), X(.4,7.2,4.05,6.2,-2.2,-7,0xc98f7c),
  ],plano),
  // Casa rosa de la esquina con Bolívar: ventanales de carpintería oscura.
  // Los últimos 2,4 m son el chaflán, que dibuja bolivarOeste.js; el paño
  // sale 0,55 m porque su cuerpo se abre 3,4° respecto a esta línea.
  casa(10.47,7.2,0xc99a88,[0,10.47],[
    X(0,10.47,0,7.2,.55,0,0xc99a88), X(0,10.47,3.25,3.45,.62,0,0xead9cc), X(0,10.47,4.17,4.33,.62,0,0xead9cc), X(0,10.47,7.05,7.28,.68,-6,0xead9cc),
    V(1,2.4,4.45,6.05,{z:.55,m:nogal,t:'visillo',n:2}), V(3.8,5.4,4.45,6.05,{z:.55,m:nogal,t:'cortina',n:2}), V(6.9,9.6,4.45,6.05,{z:.55,m:nogal,t:'visillo',n:4}),
    Q(0,10.47,0,.6,0x9c8a7c,{t:'piedra',paso:2.6,z:.55}), V(1,1.8,.9,2.6,{z:.55,m:nogal,t:'cristal',n:1,reja:0x3a2f2a}), P(2.9,4,2.5,{z:.55,c:0x4f3226,n:2}), V(5,6.6,.9,2.5,{z:.55,m:nogal,t:'visillo',n:3,reja:0x3a2f2a}), V(7.4,9.9,.9,2.5,{z:.55,m:nogal,t:'cristal',n:4,reja:0x3a2f2a}),
  ],{...plano,nivelar:[-1427.2,1123.78]}),
  reserva(2.4),
]

// ── Baptista, acera este (s desde Bolívar) ─────────────────────────────
const baptistaEste=[
  // Esquina con Adolfo Mier: tres plantas de revoque terracota, faja blanca
  // volada y ventanales corridos; «Jenny» pintado en la planta baja.
  casa(11.6,10.9,0xc58a72,[97,84.4],[
    X(97,84.4,2.75,10.9,.55,0,0xc58a72), X(97,84.4,2.5,2.95,.6,0,0xeae6dc), X(97,84.4,10.8,10.98,1,-6,0x6f4f44),
    V(94.6,91.6,4.6,6.8,{z:.55,r:cal,m:0x6b4a40,t:'visillo',n:5,tr:.62}), V(94.6,91.6,8.1,10,{z:.55,r:cal,m:0x6b4a40,t:'cristal',n:5,tr:.62}),
    V(89.3,84.7,5,7.65,{z:.55,r:cal,m:0x6b4a40,t:'visillo',n:5,tr:.66}), V(89.3,84.7,8.6,10.6,{z:.55,r:cal,m:0x6b4a40,t:'cortina',n:5,tr:.66}),
    F(89.55,89.4,2.2,10.8,0x6b4038,.12,{z:.55}), Q(97,84.4,0,.45,0x8f887d,{t:'piedra',paso:2.6}), Q(91.4,90.6,5.8,7.6,0xb9a695,{t:'ladrillo',z:.56}),
    V(94.6,92,1.3,2,{r:cal,m:0x6b4a40,t:'cristal',n:4,reja:0xe9e6dc}), Q(90.4,86,.1,1.75,0xd3a0a6), T('JENNY',90,87,.35,1.45,0x2b2b33), P(85.6,84.8,2.1,{c:0x4a4a4c,n:1,t:'cortinaMetal'}),
  ],plano),
  // Muro terracota ciego con dos ventanas enrejadas; detrás asoma la
  // medianera de ladrillo de la esquina.
  casa(13.4,5.3,0xa5583c,[84.4,70.8],[
    F(84.4,70.8,5.1,5.3,0x9c7a62,.14), F(83,70.8,2.15,2.27,0xc9a48c,.05), Q(82.3,81.8,0,2.3,0xb9a08c),
    P(83.8,82.6,2.15,{c:0x6e1f2a,m:0x4a1a20,n:2,liso:true}), V(79.7,78,.95,2.25,{r:0xb9a08c,m:0x4a3a30,t:'cristal',n:2,reja:0xe0ddd2,rh:true}), V(75.2,73.45,.95,2.25,{r:0xb9a08c,m:0x4a3a30,t:'cristal',n:2,reja:0xe0ddd2,rh:true}),
    G(77.2,76.1,.75,0xd9cfc4), G(73.4,72,.75,0x2b2a2e), Q(82.6,82.2,.1,.6,0x55524c), X(76,71.8,5.3,6.1,-3,-6.5,0xeceae2),
  ],{...zinc,fondo:9}),
  // Cochera con tejadillo de calamina roja junto a la casa azul y blanca.
  casa(2.7,2.9,0xe6e2d8,[2.7,0],[['s',2.7,0,2.75,3.5,{c:0xa85a5c,vuelo:.55,z:-.4}], P(2.45,.3,2.4,{c:0xa9adae,m:0x33507c,n:4,f:4}), X(2.7,0,2.9,3.45,-1.4,-5,0xe6e2d8)],zinc),
  casa(8.8,7.5,0xe9e5da,[69.4,60.1],[
    Q(69.4,60.1,6.45,7.35,0x2f2c2c), X(69.4,60.05,7.3,7.48,.55,-6,0x8c8078), F(69.4,60.1,2.75,2.95,0x34587c,.3),
    ...[[69.2,67.1],[65.9,63.7],[62.85,60.55]].map(([a,b])=>V(a,b,4.65,6.4,{m:roble,r:0x34587c,t:'visillo',n:4,tr:.82,alf:0x34587c})),
    P(69,67.8,2.35,{c:0xa9adae,m:0x33507c,r:0x34587c,tr:.4,n:1,f:3}), V(64.95,62.3,.85,2.35,{m:roble,r:0x34587c,t:'cristal',n:4,tr:.8,reja:0x6a6a68}),
    ['m',67.7,60.1,0,.35,{c:0xb09a72,paso:.5,fila:.35,j:0x34587c}], Q(67.55,67.15,1.15,1.6,0x3a3a3a), Q(67.1,66.6,0,.8,0x55524c), G(67.1,66.4,1.3,0x33333a), G(62.2,61.3,.75,0xc9a77f),
  ],{...plano,fondo:7}),
  casa(3.7,3.9,0xbfae90,[60.1,56.6],[Q(60.1,56.6,0,2,0x9d9078), Q(60.1,56.6,2,2.06,0x8a7d68), P(58.3,57.3,2,{c:0x6a6158,n:1})],{...zinc}),
  // Dos plantas blancas con alero crema y persiana gris; pino en la acera.
  casa(6.6,6.95,0xece8dd,[56.6,49.95],[
    X(56.6,49.7,6.75,6.95,.7,-6,0xe0d3b0), V(55.3,53.6,4.5,5.95,{m:0xb08a5c,t:'visillo',n:3}), V(52.7,50.75,4.5,5.95,{m:0xb08a5c,t:'visillo',n:3}),
    F(56.6,49.95,2.4,2.5,0xd9d4c6,.35), Q(56.6,49.95,0,2.4,0xb9b3a4), ['c',55.4,53.2,0,2.3,{c:0x8f9092}], P(52.4,51.4,2.2,{c:0x5c4034}),
  ],plano),
  casa(5.8,7.9,0xf0ede6,[49.95,44.1],[
    F(49.95,44.1,7.8,7.98,0xa8604a,.14), V(49.3,45.35,3.55,4.95,{r:cal,m:0x3a2a28,t:'cortina',n:5,alf:cal}),
    P(49.45,47.55,2,{c:0x7c3a30,m:0x4f2420,n:2,liso:true}), ['s',50,47.3,2,2.8,{c:0xb06a5a,vuelo:.6}], V(47.4,45.2,.65,1.95,{r:cal,m:0x5a2a28,t:'visillo',n:4,reja:0x5a2a28}), Q(49.8,49.6,1.1,1.5,0x3a3a3a),
  ],plano),
  // Planta alta volada sobre la baja en sombra, con aleros de calamina crema.
  casa(7.8,6.95,0xece7da,[44.1,36.2],[
    X(44.1,36.2,2.55,6.6,.75,0,0xece7da), X(44.3,36,6.7,6.9,1.2,-6,0xdccfa8), X(44.1,36.2,6.55,6.72,1.05,0,0xb5a47c),
    V(43.85,41.2,4.3,5.8,{z:.75,m:0x8a5a38,t:'visillo',n:4}), V(39.85,36.6,4.3,5.8,{z:.75,m:0x8a5a38,t:'visillo',n:4}),
    Q(44.1,36.2,0,2.55,0xd6d1c2), P(43,42,2.15,{c:0xb07a6c,n:2}), P(40.3,37.45,2.15,{c:0x4f2f28,m:0x34201c,n:4,f:4}), Q(41.6,41.2,1.1,1.6,0x4a4742), G(37.2,36.4,.8,0x55555c),
  ],plano),
  // Casa de losa volada con balcón de listones de hormigón y fondo salmón.
  casa(10.4,8.55,0xf0ebe4,[36.2,25.65],[
    X(36.2,25.65,2.65,7.05,.6,0,0xf0ebe4), X(36.4,25.5,7.1,7.35,1.1,-6,0x8f8c84), X(35.6,25.65,8.4,8.58,.12,-6,0x9a968c),
    Q(35.2,32.1,3.1,6.7,0xb5705a,{z:.62}), Q(33.9,32.4,3.2,5.5,0x2c2826,{t:'cristal',z:.64}), X(35.2,32.1,6.6,6.75,1.2,.6,0xe0a78e),
    X(35.2,32.1,2.65,2.8,1.35,.6,0xe6ddd2), ...[3.1,3.65,4.2].map(y=>X(35.2,32.1,y,y+.22,1.35,1.2,0x8d8078)), ...[35.1,33.7,32.3].map(s=>X(s,s-.25,2.8,4.6,1.4,1.15,0xe6ddd2)),
    V(36.1,35.3,4.1,5.85,{z:.6,m:0x4a4a48,t:'visillo',n:1}), V(31.45,27.3,4.35,6.55,{z:.6,m:0x4a4a48,t:'cortina',n:5,tr:.75,alf:0x6a6660}),
    Q(36.2,25.65,0,2.65,0xc99a88), P(36.1,34.8,2.4,{c:0x6b7076,t:'cortinaMetal'}), P(34.05,32.95,2.5,{c:0x2b2624,m:0x1f1c1a,n:1}), V(31.4,28.2,.75,2.4,{m:0x4a4a48,t:'cristal',n:5,reja:0x2b2a2a}), Q(32.8,32.4,1.1,1.5,0x3a3a3a), Q(32.7,32.3,0,.55,0x55524c),
  ],{...plano,fondo:7}),
  // Casa menta: alero de calamina parda, zócalo de laja verde y cochera
  // granate bajo la terraza.
  casa(6.5,6.35,0xdcebe4,[25.65,19],[
    Q(25.65,19,5.5,6.1,0x3f8f7c), X(25.7,17.9,6.1,6.25,.9,-6,cal), X(25.8,17.8,6.25,6.4,1,-6,0x7a5040), Q(25.65,19,0,1.85,0xb9c4b0,{t:'piedra',paso:2.2}),
    ...[[25.6,24.7],[24.2,21.85],[21.45,19.15]].map(([a,b])=>V(a,b,4,5.4,{r:cal,m:0x5a4038,t:'visillo',n:a-b>1.5?3:1,tr:.68})),
    V(25.6,24.7,.75,2.5,{r:cal,m:0x5a4038,t:'cortina',n:1,reja:cal,rh:true}), V(24.15,21.9,.75,2.5,{r:cal,m:0x5a4038,t:'cortina',n:3,reja:cal,rh:true}), P(20.4,19.45,1.95,{c:0x7c2630,m:0x5a1c24,n:1,f:4}), Q(21.75,21.4,1.4,1.9,0x3a3a3a),
  ],plano),
  casa(4.9,4.15,0xe9ece4,[19,14.1],[
    F(19,14.1,4.05,4.2,0x8f7a6c,.12), Q(14.9,14.1,0,2.4,0xb9c4b0,{t:'piedra'}), Q(19,17.7,0,1.7,0xb9c4b0,{t:'piedra'}), P(17.65,14.95,2.4,{c:0x7c2630,m:0x5a1c24,n:4,f:4}), F(19.05,18.9,0,4.1,0xd9dcd2,.1),
    X(18.4,15.4,4.15,5.1,-1.6,-5,0x3f8f7c), X(18.6,15.2,5.1,5.3,-1,-5.4,cal),
  ],plano),
  casa(6.7,6.2,0xe9e6da,[14.1,7.4],[
    X(14.1,12.95,3.15,6.1,-2.2,-5,0xb9d0c4), F(12.95,7.4,6.05,6.22,0xa86a52,.14), F(14.1,12.95,3.1,3.2,0xa86a52,.1), Q(11.6,8.7,5.2,5.6,0xcf9478),
    V(11.5,8.85,2.85,4.7,{m:0xdedcd4,r:cal,t:'visillo',n:4,tr:.7,reja:0xdedcd4,alf:0xa86a52}), V(11.4,8.75,.35,1.75,{m:0xdedcd4,t:'visillo',n:4,reja:0xdedcd4}), P(13.95,13.05,2,{c:0xe4e2da,m:0xc9c6bc,n:1}), Q(13.6,13.4,2.3,2.5,0xc9c6bc),
  ],plano),
  // Esquina con Bolívar: dos plantas crema, balcón corrido de baranda
  // blanca, pilastra de ladrillo y tinacos en la azotea.
  casa(7.4,5.9,0xe6dab8,[7.4,0],[
    X(7.4,0,2.2,2.45,1,0,0xddd0aa), X(7.4,0,4.85,5.05,1.05,0,0xd3a585), X(7.4,0,5.05,5.9,.3,-.1,0xf0ece0), Q(5.95,4.95,0,4.85,0xb5785c,{t:'ladrillo',z:.02}),
    X(5.95,4.95,2.45,4.85,.16,0,0xb06c52), X(5.95,4.95,5.9,6.75,-.6,-1.3,0xc9907a), X(6.05,4.85,6.7,6.85,-.5,-1.4,0xb06c52),
    V(7.25,6.25,2.7,4.5,{m:0xdedcd4,t:'visillo',n:2}), V(4.65,3.7,2.7,4.5,{m:0xdedcd4,t:'cortina',n:2}), V(2.3,1.3,2.7,4.5,{m:0xdedcd4,t:'visillo',n:2}),
    V(7.2,6.15,.3,1.8,{m:0xdedcd4,t:'visillo',n:2}), V(4.55,3.6,.3,1.8,{m:0xdedcd4,t:'cortina',n:2}), P(2.4,1.4,2,{c:0x7a4a32,n:2}),
    ['b',7.35,.05,2.45,3.4,{z:.92,c:0xf0eee8}], ['b',7.35,2.6,.05,1.85,{z:.45,c:0xf0eee8}], Q(7.4,0,0,.25,0x7a5a44), ['k',6.9,.42,6.2,7.1,{c:0x26282b,z:-1.4}], ['k',2.2,.45,5.9,6.8,{c:0xdedcd4,z:-1.4}],
  ],plano),
]

// ── Baptista, acera oeste (s desde Bolívar) ────────────────────────────
const amarillaBap=casa(4.45,6.6,0xc4aa7c,[49.7,54.6],[
  X(49.7,54.6,3.1,6.55,.5,0,0xc4aa7c), X(49.6,54.7,6.5,6.66,.75,-6,0x7a6f66), V(49.95,52.75,4.4,5.95,{z:.5,m:0x4a3d34,t:'visillo',n:5}),
  P(50.35,52,2.35,{c:0x4a2f2a,m:0x33211e,n:2,f:3}), V(52.6,54.1,1.4,2.35,{m:0x4a3d34,t:'cristal',n:3}), Q(49.7,54.6,.35,.85,0xa8483a), Q(49.7,54.6,0,.35,0xb9b3a8,{t:'piedra'}),
],{...plano,fondo:7})
const angostaBap=casa(3.4,6.3,0xe4ded0,[45.95,49.7],[
  X(45.95,49.7,3.2,6.3,.4,0,0xe4ded0), X(45.95,49.4,6.3,9.75,-.5,-6,0xe4ded0), ['s',45.9,49.6,6.2,6.55,{c:0x8a5a46,vuelo:.75}], ['s',45.9,49.6,3.05,3.4,{c:0x8a5a46,vuelo:.7}],
  V(46.5,49.35,4.35,5.7,{z:.4,m:0x4a3d44,t:'cortina',tono:0xd58fb8,n:5}), V(48,49.25,7.6,8.9,{z:-.5,m:0x55382b,t:'cortina',n:3}),
  P(46.35,47.4,2.6,{c:0x5a3f36,m:0x3f2b26,n:2,f:3}), V(47.95,49.3,1.6,2.6,{m:0x55382b,t:'visillo',n:3,reja:0x4a3a34}), Q(47.5,47.8,.8,1.3,0x55524c), Q(47.65,47.85,1.8,2.1,0x8a8a84),
],{...plano,fondo:7})
// Edificio de ladrillo y hormigón de cinco niveles, el último abierto en
// 2015; cuerpo central más volado, azulejo negro y reja blanca labrada.
const edificioBap=(()=>{
  const e=[
    XL(36.9,45.95,3.2,11.9,.5,-9), X(36.9,45.95,0,3.2,0,-9,0x2f2d2e), XL(38.3,42.6,4.1,12.4,.95,.4),
    ...[[3.2,4.15],[7,7.85],[10.95,11.45]].map(([a,b])=>X(36.9,45.95,a,b,.55,0,0x8c857b)), ...[[3.2,4.1],[7.05,7.9],[11,11.9]].map(([a,b])=>X(38.3,42.6,a,b,1,.4,0x8c857b)),
    X(36.9,45.95,11.9,14.2,-2.4,-9,0x6f6259), X(36.7,46.1,14.1,14.45,1,-9,0x8c857b), ...[37.1,38.5,42.45,45.65].map(s=>XL(s,s+.25,11.9,14.2,.4,.1)),
    V(38.45,42.35,5,7,{z:.95,m:0x3b3d42,t:'cortina',tono:0xc85a4c,n:5}), V(37,38.15,5,6.9,{z:.5,m:0x3b3d42,t:'cortina',n:2}), V(42.75,45.6,4.8,6.7,{z:.5,m:0x3b3d42,t:'cortina',n:4}),
    V(38.45,42.35,8.7,10.8,{z:.95,m:0x3b3d42,t:'cortina',tono:0x8d90a8,n:5}), V(37,38.15,8.4,10.4,{z:.5,m:0x3b3d42,t:'cortina',tono:0x8d90a8,n:2}), V(42.75,45.6,8.2,10.1,{z:.5,m:0x3b3d42,t:'cortina',tono:0x8d90a8,n:4}),
    ...[.95,2.1].map(y=>Q(36.9,45.95,y,y+.14,0xe4e2da)),
    ['c',36.95,38.75,0,3,{c:0xa7a8a6}], ['c',43.35,45.5,0,3,{c:0xa7a8a6}], Q(39.25,42.25,0,3.1,0xb9bab8), ['b',39.25,40.7,.1,2.95,{c:0xf0efea}], ['b',40.8,42.25,.1,2.95,{c:0xf0efea}],
  ]
  // Tiras diagonales de la reja: dos escalones por hoja.
  for(let i=0;i<4;i++)e.push(Q(39.4+i*.62,40.05+i*.62,.55+i*.45,.68+i*.45,0xf4f3ee,{z:.06}), Q(39.5+i*.62,40.15+i*.62,.95+i*.45,1.08+i*.45,0xf4f3ee,{z:.06}))
  return casa(8.2,14.4,ladrillo,[36.9,45.95],e,propio)
})()
const terracotaBap=casa(8.6,6.4,0xae9c80,[27.1,36.9],[
  F(27.1,36.9,6.3,6.46,0x7a6a58,.12), V(29,30.65,4.05,5,{m:0x4a3d34,t:'cristal',n:4}), V(32.75,34.55,4,4.95,{m:0x4a3d34,t:'visillo',n:4}),
  Q(27.1,36.9,.6,2.6,0xab6f58), ['m',27.1,36.9,0,.6,{c:0x8d7a72,paso:.45,fila:.3,j:0xb9aea4}], ['s',27.1,35.7,2.6,2.95,{c:0xe4e2da,vuelo:.55}], Q(35.8,36.9,0,2.7,0xb9b3a6),
  P(28.65,29.85,2.45,{c:0x3f2c28,m:0x2b1f1c,n:1,f:3}), T('166',29,29.5,2,2.15,0xe4d9b8), Q(29.95,30.1,1.5,1.75,0xe4e2da), G(31,34,1.5,0x9a553f),
],{...zinc,fondo:7})
// Casa ocre de dos plantas, pretil escalonado y planta baja amarilla.
const ocreBap=casa(8.9,8.1,0xd1a263,[17.1,27.1],[
  X(17.1,27.1,3.05,7.4,.45,0,0xd1a263), X(19.4,20.8,8.1,8.75,0,-.4,0xd1a263), X(19.3,20.9,8.7,8.85,.08,-.5,cal), F(17.1,27.1,4,4.14,cal,.1,{z:.45}), F(17.1,27.1,8,8.14,0xe4c48f,.1),
  Q(17.1,27.1,0,3.05,0xe0b34a), V(17.2,21.35,4.2,5.85,{z:.45,m:cal,t:'visillo',n:6}), V(23.5,27,4.1,5.7,{z:.45,m:cal,t:'visillo',n:6}), Q(21.5,23.3,4.2,6.2,0xb98a52,{z:.46}),
  P(17.85,21,2.25,{c:0xe6e5de,m:0xc4c2ba,n:4,f:4}), Q(18.9,19.4,1.2,1.5,0xc0302f,{z:.06}), P(22,23,2.2,{c:0x5c4034,n:2}), V(23.8,26.75,.65,2.1,{m:cal,t:'visillo',n:5,reja:cal}), F(23.35,23.47,0,3,cal,.12), Q(21.6,21.9,.2,.7,0x55524c),
],{...plano,fondo:8})
// Casa crema de molduras naranja con machón de ladrillo y zaguán remetido.
const naranjaBap=casa(6.9,8,0xe3dcb8,[9.3,17.1],[
  ['h',9.3,15.3,8,8.5,{c:0xe3dcb8,d1:-6,techo:0xa8563c}], X(15.3,17.1,8,8.3,0,-5,0xe3dcb8),
  X(9.3,15.3,3.5,7.2,.45,0,0xe3dcb8), X(9.3,15.3,3.25,3.65,.5,0,0xc98a58), X(9.3,15.3,7.2,7.6,.55,0,0xc98a58), F(14.55,14.75,3.6,7.3,0xc98a58,.1,{z:.45}), F(9.35,9.6,3.6,7.3,0xc98a58,.1,{z:.45}),
  V(10.7,14.45,5.4,7.05,{z:.45,m:cal,t:'cortina',tono:0xa9c4dc,n:6,tr:.7,alf:0xc98a58}), V(10.4,13.85,.95,2.65,{m:cal,t:'visillo',n:5,reja:cal,alf:0xb97a70}), Q(14.35,15.3,0,3.25,0xb5786c,{t:'ladrillo'}), Q(9.3,14.35,.1,.45,0xb97a70),
  Q(15.3,17.1,2.6,3.3,0xc98a58), Q(15.3,17.1,6.25,6.85,0xc98a58), V(15.45,16.3,5,6,{m:cal,t:'cortina',tono:0xa9c4dc,n:2,tr:.6}), P(15.4,17,2.45,{c:0xe6e5de,m:0xc4c2ba,tr:.45,n:3,f:4}), F(9.25,9.38,.2,7.8,0xe9e6de,.14),
],{...plano,fondo:7})
// Esquina con Bolívar: edificio de ladrillo con logias; tres arcos en el
// tercer nivel y un cuarto alto con ventana de recercado blanco.
const arcosBap=casa(5.5,15.2,ladrillo,[3.8,9.3],[
  L(3.8,9.3,0,15.2), Q(4.75,9.1,4.45,7.2,0xd3bd96), Q(4.6,9.05,7.75,11.4,0xdcc69c), Q(4.6,9.05,10.3,11.4,0xcbb48a,{z:.01}),
  X(3.8,9.3,3.3,3.65,.45,0,hormigon), XL(3.8,9.3,3.65,4.4,.45,.3), X(3.8,9.3,7.3,7.65,.45,0,hormigon), X(3.8,9.3,11.4,11.75,.45,0,hormigon), X(3.7,9.4,15.1,15.3,.6,-6,0x8a8c8c),
  XL(4.05,4.35,4.4,11.4,.42,.1), XL(8.95,9.25,4.4,11.4,.42,.1),
  V(5.7,8.45,4.75,6.3,{m:0x7a5236,t:'cortina',tono:0xa9c4dc,n:3}), X(4.9,8.9,4.4,4.6,.4,.1,0x9aa38c),
  ...[6.4,7.5,8.45].flatMap(s=>[Q(s-.46,s+.46,7.75,9.2,0x9c5a44,{z:.01}), P0(s,7.75,9.2), ['a',s-.34,s+.34,9.2,9.55,{c:0x9c5a44,aro:.16,hueco:0x3a3230}]]),
  ['b',4.5,9.05,7.75,8.95,{z:.4,c:0x3f3a36,orna:false}], F(4.5,9.05,8.92,9.02,0x4a4540,.08,{z:.38}),
  V(5.8,8.2,12.75,14.4,{r:cal,m:0x5a4a40,t:'cristal',n:3}), V(3.95,5.05,1.3,2.85,{m:0x5a4a40,t:'cortina',n:3}), V(6,7.55,1.3,2.85,{m:0x5a4a40,t:'visillo',n:3}), P(8.1,9,2.35,{c:0x5c4034,n:2}),
],{...plano,fondo:8})
function P0(s,y0,y1){return ['v',s-.32,s+.32,y0+.05,y1,{m:0x5a4636,t:'cristal',n:2,tr:.5,alf:0}]}

// ── Adolfo Mier, acera sur, de Baptista a Linares (s desde Baptista) ──
// Los frentes reales están 4,5 m detrás de la línea del juego; se dibujan
// sobre ella. Los 66 m reales se reparten en los 57 del frente.
const mierSur=[
  // Costado de la esquina terracota: tres plantas junto a Baptista y dos
  // con pretil hacia el este.
  casa(7.6,7.9,0xc27c60,[8.3,0],[
    X(8.3,0,2.7,7.9,.5,0,0xc27c60), X(8.4,0,2.55,2.9,.55,0,0xeae6dc), X(8.4,1.6,6.25,6.55,.7,0,0xeae6dc), X(2.3,0,7.9,10.9,.5,-6,0xc27c60), X(2.5,0,10.8,10.98,.9,-6.2,0x6f4f44),
    V(6.6,3.25,4.55,6.25,{z:.5,r:cal,m:0x6b4a40,t:'cristal',n:4,tr:.72}), V(1.6,.2,4.55,6.2,{z:.5,r:cal,m:0x6b4a40,t:'visillo',n:2,tr:.72}), V(1.5,.2,8.2,10,{z:.5,r:cal,m:0x6b4a40,t:'cortina',n:2,tr:.72}),
    F(1.95,1.8,2.2,10.8,0x6b4038,.12,{z:.5}), Q(8.3,0,.65,2.6,0x8a5f4c), ['m',8.3,0,0,.65,{c:0xa39c90,paso:.5,fila:.65,j:0x7d756b}],
    P(6.85,5.35,2.3,{r:cal,c:0x5c2438,m:0x45202c,n:2,f:3}), V(4.7,1.9,.8,2.2,{r:cal,m:0x55423a,t:'cristal',n:3,reja:0xe4e2da,rh:true}), V(1.4,.1,.8,2.1,{r:cal,m:0x55423a,t:'cristal',n:2,reja:0xe4e2da,rh:true}),
  ],{...plano,fondo:7}),
  casa(2.6,3.75,0xe6e2d6,[10.7,8.3],[Q(10.7,8.3,0,.9,0xa39c90,{t:'piedra'}), P(10.35,9.45,2.3,{r:cal,c:0xb06a2c,m:0x8a4f20,n:2,f:4}), V(9.3,8.45,1.1,2.1,{r:0xa86a52,m:0x5a4032,t:'cristal',n:2,reja:0x4a3a34})],zinc),
  // Casa rosa de dos plantas y pretil ciego, con bandera en la azotea.
  casa(5.2,6.75,0xb27a82,[15.95,10.7],[
    Q(15.95,10.7,5.18,6.65,0xbd7a66),
    F(15.95,10.7,5,5.18,cal,.1), F(15.95,10.7,6.65,6.8,0xcfc0b2,.14), V(15.4,13.65,3.4,4.95,{r:cal,m:cal,t:'visillo',n:3}), V(12.95,11.25,3.4,4.95,{r:cal,m:cal,t:'visillo',n:3}),
    P(15.2,12.8,2.05,{r:cal,c:0xb9bfc2,m:0xd6d6d0,n:4,f:4}), P(12.4,11.2,1.95,{r:cal,c:0xb9bfc2,m:0xd6d6d0,n:2,f:4}), X(11.8,11.05,2.6,3.2,.35,.05,0xa7a8a6), Q(15.65,15.3,1.3,1.65,0xdedcd4), Q(15.8,15.35,0,.8,0x6a6a64), F(15.75,15.65,1.7,6.6,0x9c5f56,.1),
    ['B',12.95,0,6.75,2.2,{}],
  ],plano),
  casa(5,3.4,0xc4b595,[21.05,15.95],[Q(21.05,15.95,0,.3,0xa79a80), P(17.5,16.4,2.2,{r:cal,c:0x3f2622,m:0x2b1a18,n:1,f:3}), P(21,18.85,2.25,{r:cal,c:0x55302a,m:0x3a201c,n:4,f:4}), Q(18.55,18,.05,.8,0x4a4742)],zinc),
  casa(3.7,3.85,0xd9d7cb,[25.15,21.05],[F(25.15,21.05,3.75,3.9,0x3f7d6c,.3), P(22.3,21.4,2.4,{c:0x2f5f50,m:0x24493e,n:1,f:3}), V(24.3,22.65,1.05,2.4,{r:0xe6e3d8,m:0x5a4a40,t:'cristal',n:2,reja:0xe4e2da,rh:true}), Q(22.05,21.55,0,.02,0x4a4742), ['m',23.8,21.05,0,.25,{c:0x9a9284}]],zinc),
  casa(8.2,3.5,0xdcd9ce,[34.6,25.15],[
    V(29,27.05,.6,2.05,{r:cal,m:0x5a3a30,t:'visillo',n:4,reja:0xe4e2da}), P(31.2,30.2,2.25,{c:0x5c4034,m:0x40291f,n:2}), V(33.8,31.95,1.1,2.35,{r:cal,m:0x5a3a30,t:'cristal',n:3,reja:0xe4e2da,rh:true}), Q(34.6,25.15,0,.3,0xb9b3a4), F(25.35,25.23,0,3.4,0x2f5f58,.12),
  ],zinc),
  casa(4.6,3.75,0xa85c58,[39.85,34.6],[P(39.1,38.2,2.6,{r:cal,c:0x3f2c26,m:0x2b1f1b,tr:.35,n:1,f:3}), Q(37.95,35.85,0,2.6,cal), ['c',37.65,36.05,0,2.35,{c:0xb5403a}], Q(35.7,35.1,.05,.85,0x4a4742), Q(39.85,38.2,0,.4,0xb09a88,{t:'piedra'})],zinc),
  // Adobe viejo, agrietado, sobre zócalo de sillar, con el mural de Entel.
  casa(10.8,3.95,0xc4c0b2,[52.2,39.85],[
    ['m',52.2,46.5,0,1.25,{c:0xa79d8c,paso:.55,fila:.31,j:0x857b6c}], ['m',45,42.4,0,.95,{c:0xa79d8c,paso:.5,fila:.3,j:0x857b6c}], Q(41.1,39.85,0,.45,0x9a8f80,{t:'piedra'}),
    Q(49.9,46.6,1.3,1.8,0x9c7a62,{t:'ladrillo'}), V(50.2,48.1,1.85,3.15,{m:0x6b4a36,t:'cristal',n:4,tr:.5}), Q(50.5,46.4,3.45,3.8,0xaaa595),
    P(46.3,45.2,3.35,{r:0xd6d2c6,c:0x5a2c24,m:0x3f201b,tr:.55,n:2,f:4}), Q(45.1,42.9,.95,3.2,0xe6e6e0), Q(45.1,43.6,.95,2.85,0x4f78b8,{z:.034}), Q(45.1,44,2.55,3.2,0xe08a35,{z:.046}), T('entel',44.9,43.75,1.75,2.05,0xeef0f2),
    V(43.25,42.45,1.6,2.75,{r:0xd6d2c6,m:0x4a3f38,t:'cristal',n:2}), ['O',42.85,42.85,2.35,.17,{c:0xd9c27a,z:.03}], P(42.15,41.25,2.55,{r:0xd6d2c6,c:0x8a623c,m:0x5a3f28,tr:.3,n:2,f:4}), G(47.6,46.7,2.1,0x8d887c),
  ],{...zinc}),
  // Quiosco celeste de calamina ante la casa verde de faldones con el
  // mural de Viva.
  casa(4.5,3,0xb3c0c8,[57.2,52.2],[
    X(57.2,52.2,0,2.85,0,-2.8,0xb3c0c8), X(57.2,52.2,2.85,3,.35,-3,0xb58f5a), P(54.75,53.9,2.35,{c:0xe4e8e4,m:0x6fae8c,n:2,liso:true}), Q(57,55.6,0,2.2,0x2c2826), Q(56.9,55.7,.1,.95,0x7a3a2c,{z:.02}), Q(56.9,55.7,1,2.1,0xffffff,{t:'abarrotes',z:.02}),
    ['s',57.2,55.3,2.15,2.75,{c:0x2f9468,vuelo:.6}], X(57.6,52.4,0,5,-3,-9,0x7fbf86,{cuatro:0x9a7a68,sube:1.5}), V(56.6,55.5,3.7,4.5,{z:-3,m:0x6b4a36,t:'cristal',n:3}), G(55.3,53.2,4,0xf4f4f0),
  ],propio),
  casa(8.5,9.7,ladrillo,[8.8,0],[...cuerpoOvales(8.8,-7),...ovales(8.8,false)],propio),
]

// ── Pasajes de Petot ───────────────────────────────────────────────────
// Son pasos vecinales de 1,6 y 3 m con reja («Señor vecino, cierre la
// reja»), que la malla del juego ensancha a calle. De la boca se ven los
// costados de las cuatro casas de Petot; las viviendas del fondo se deducen
// de los tejados del satélite. Las rejas se omiten para no cortar el paso.
const paso={aparcar:[],postes:[],arboles:[],adoquin:true,sinInicio:true,sinFin:true,sinEje:true}
const mudo={sinPlaca:true,fondo:4}
const vivienda=(ancho,alto,color,vanos,extras=zinc)=>casa(ancho,alto,color,[0,ancho],[Q(0,ancho,0,.5,0x9a8f82),...vanos],{...mudo,...extras})
const vent=(s,w=1.2,y=1.1,o)=>V(s,s+w,y,y+1.25,{m,t:'visillo',reja:y<2?0x4a4642:undefined,...o})
const puer=(s,w=.95,c=0x5c4034)=>P(s,s+w,2.15,{c})
const obrero=(ancho,alto,vanos)=>casa(ancho,alto,ladrillo,[0,ancho],[L(0,ancho,0,alto),...[2.8,5.5].filter(y=>y<alto-1).map(y=>F(0,ancho,y,y+.25,hormigon,.05)),F(0,.28,0,alto,hormigon,.04),F(ancho-.28,ancho,0,alto,hormigon,.04),...vanos],{...mudo,...plano})
// Costado de la casa torre: tres tramos de ventanas azuladas entre
// pilastras y antepechos pardos sobre muro blanco.
const costadoTorre=casa(13,6.9,0xeae5da,[0,13],[1.2,4.7,8.2].flatMap(s=>[
  F(s-.3,s,.2,6.7,0xa27a5c,.2), F(s+2.1,s+2.4,.2,6.7,0xa27a5c,.2), Q(s,s+2.1,2.75,4.2,0xa27a5c), Q(s,s+2.1,0,1.1,0xa27a5c),
  V(s+.05,s+2.05,1.15,2.7,{m:0x4a4440,t:'cristal',n:3,reja:0x2f2a28,alf:0xa27a5c}), V(s+.05,s+2.05,4.3,5.9,{m:0x6a6864,t:'visillo',tono:0xb9cfe0,n:3,alf:0xa27a5c}),
]),{...mudo,...plano})
// Frentes interiores de las manzanas, sin ninguna imagen a pie: casas de
// una y dos plantas y tapias, como los tejados bajos del satélite.
const fondos=(L,k)=>{
  if(L<5)return [casa(L,2.5,0xb59a80,[0,L],[Q(0,L,0,.5,0x9a8f82)],{...mudo,...plano})]
  const tipos=[
    a=>vivienda(a,3.1,0xc9b79a,[puer(1),vent(a-4.6),vent(a-2.3)]),
    a=>vivienda(a,2.5,0xb59a80,[P(a*.35,a*.35+2.4,2.2,{c:0x7d8588,n:4})],plano),
    a=>obrero(a,5.4,[puer(1),vent(a-3.2,1.5),vent(1.2,1.5,3.6),vent(a-3.2,1.5,3.6)]),
    a=>vivienda(a,3.3,0xe4e0d4,[vent(1),puer(a/2-.5,.95,0x4f2a26),vent(a-2.2)]),
    a=>vivienda(a,5.6,0xd6c3a2,[puer(1),vent(a-3.2,1.5),vent(1.2,1.5,3.7),vent(a-3.2,1.5,3.7)],plano),
  ]
  const n=Math.max(1,Math.round(L/9.2)), a=L/n
  return Array.from({length:n},(_,i)=>tipos[(2*i+k)%5](a))
}
const interiores=[
  [-1391.9,1053.72,76.65],[-1396.96,1043.92,11.03],[-1384.93,1056.51,8.1],[-1377.09,1058.56,16.54],[-1389.99,1072.52,9.3],
  [-1372.88,1119.69,3.12],[-1369.76,1119.63,2.97],[-1367.84,1117.37,28.78],[-1407.47,1128.9,19.37],[-1401.74,1110.4,30.32],
  [-1371.5,1102.65,9.14],[-1374.05,1111.43,26.74],[-1399.51,1103.24,9.42],[-1396.72,1094.24,26.59],[-1367.08,1087.48,8.3],
  [-1369.4,1095.45,26.46],[-1394.5,1087.08,7.74],[-1392.21,1079.69,26.31],
]
const pasajes=[
  ...cuadra('PASAJE PETOT',lin,pet,...interiores.map(([x,z,L],k)=>acera(x,z,fondos(L,k),paso))),
  ...cuadra('PASAJE PETOT',lin,pet,
    // Pasaje norte, entre la casa de Tigo y la del mural verde.
    acera(-1323.86,1076.78,[
      vivienda(9.5,3.4,0xc9b79a,[puer(1.5),vent(4),vent(6.8)]),
      obrero(8.5,8.1,[puer(1.2),vent(3.6,1.6),vent(1.2,1.6,3.8),vent(4.8,1.6,3.8),vent(1.2,1.6,6.2),vent(4.8,1.6,6.2)]),
      vivienda(10,3.1,0xe4e0d4,[P(1.2,3.7,2.4,{c:0x7d8588,n:4}),puer(5.4),vent(7.6)]),
      vivienda(11,5.8,0xd6c3a2,[puer(2),vent(4.4),vent(8),vent(1.6,1.6,3.8),vent(5,1.6,3.8),vent(8.2,1.6,3.8)],plano),
      obrero(9,5.4,[puer(1),vent(3.6),vent(6.4),vent(1.2,1.5,3.6),vent(5.4,1.5,3.6)]),
      vivienda(9.4,3.3,0xb98c74,[puer(1.6,.95,0x4f2a26),vent(4.6),vent(7)]),
      // Costado azul, ciego, de la casa de Tigo.
      casa(6.9,7.6,azulTigo,[0,6.9],[Q(0,6.9,0,.15,0xcfcabf),V(3.4,4.5,5.2,6.3,{m:0x8a4a30,t:'cristal'})],{...mudo,...plano}),
    ],paso),
    acera(-1387.24,1063.64,[
      vivienda(10,3.2,0xd9cdb4,[puer(1.4),vent(4),vent(7)]),
      vivienda(12,2.6,0xc4a68c,[P(4,6.6,2.3,{c:0x7a5a44,n:4})]),
      obrero(9,5.4,[puer(1.4),vent(4),vent(6.6),vent(1.4,1.6,3.6),vent(5.6,1.6,3.6)]),
      vivienda(12,3.3,0xe7e2d6,[puer(2),vent(4.6),puer(7.4,.95,0x3f6a58),vent(9.6)]),
      vivienda(8,3.6,0xb5806a,[puer(1.4,.95,0x4f2a26),vent(4)]),
      // Costado de la casa del mural: adobe claro bajo un faldón que baja.
      casa(7.5,3.9,0xcbb79c,[0,7.5],[P(2.4,3.3,2.7,{c:0x2f2a28}),['h',7.5,.2,3.9,4.8,{c:0xcbb79c,d1:-3,techo:0x8a5a48}]],{...mudo,...zinc}),
    ],paso)),
  ...cuadra('PASAJE PETOT',lin,pet,
    // Pasaje sur, entre la casa de Viva y la casa torre.
    acera(-1328.13,1092.19,[
      vivienda(10,3.1,0xc9b79a,[puer(1.4),vent(4.2),vent(7)]),
      obrero(9.5,5.4,[puer(1.4),vent(4),vent(6.8),vent(1.4,1.6,3.6),vent(5.8,1.6,3.6)]),
      vivienda(11,3.3,0xdedacd,[puer(1.4),P(4,6.5,2.4,{c:0x8f9496,n:4}),vent(8.2)]),
      vivienda(9,3,0xb98c74,[puer(1.6),vent(4.2)]),
      vivienda(11,5.6,0xe2d3ae,[puer(1.2),vent(3.6),vent(7.6),vent(1.4,1.6,3.7),vent(5,1.6,3.7),vent(8.4,1.6,3.7)],plano),
      casa(8,4.1,0xe6e2d6,[0,8],[P(1.4,2.4,2.2,{c:0x6b2f2a}),X(1.6,6.4,4.1,6.2,-1.4,-3.6,0x5f8a48),V(3,4.4,4.6,5.6,{z:-1.4,m:0x5a4a3e,t:'cristal'})],{...mudo,...plano}),
      casa(6.2,5.9,0x5f8a48,[0,6.2],[Q(0,6.2,0,3.4,0xe6e2d6)],{...mudo,...plano}),
    ],paso),
    acera(-1359.92,1089.7,[
      obrero(8.5,8.1,[puer(1.4),vent(4),vent(1.4,1.7,3.8),vent(5,1.7,3.8),vent(1.4,1.7,6.3),vent(5,1.7,6.3)]),
      vivienda(9.8,3.1,0xc4b595,[puer(1.6),vent(4.4),vent(7)]),
      costadoTorre,
    ],paso)),
  // Costado norte de la acera oeste de Baptista: el pasaje de tierra que
  // baja al patio del colegio. La casa amarilla enseña cuatro ventanucos;
  // el resto son tapias y medianeras ciegas.
  ...cuadra('PASAJE BAPTISTA','PATIO DEL COLEGIO',bap,
    acera(-1542.97,1040.48,[
      casa(9.5,3,0xb9a88c,[0,9.5],[Q(0,9.5,0,.6,0x9a8f82,{t:'piedra'})],{...mudo,...plano}),
      vivienda(10,3.4,0xc9b79a,[vent(3,1,1.3)]),
      obrero(9.4,5.6,[vent(2,1.1,3.6),vent(6,1.1,3.6)]),
      casa(14,6.45,0xc4b08a,[0,14],[
        V(3.2,4.4,4.6,5.5,{m:0x4a3d34,t:'cristal',n:3}), V(8.8,10.1,4.3,5.25,{m:0x4a3d34,t:'visillo',n:3}), V(9,10.2,1.55,2.5,{m:0x4a3d34,t:'cristal',n:3,reja:0x4a3d34}),
        F(0,14,6.3,6.46,0x7a6f66,.12), Q(0,14,0,.35,0xa8483a), Q(12,13.4,1.2,1.8,0xe4e2da), G(5.4,7.6,1.2,0x7a6a58),
      ],{...mudo,...plano,fondo:4.3}),
    ],paso)),
]

export const enlaceSocavon=[
  ...cuadra(pet,bol,mier,
    acera(-1334.63,1149.8,[salmonPet,torrePet,obraPet,pretilPet,ladrilloPet,blancaPet,naranjaPet,reserva(2.6)],
      {arboles:[4.6,9.8,15.2,26.4,30.8,44.8,52.6,60.5,65.2,74.6],poda:true,postes:[21,33.5,64.5],aparcar:[13.5,57.5,80]}),
    // Acera oeste: tres frentes separados por los pasajes A y B.
    acera(-1319.35,1061.08,[tigoPet],{postes:[3]}),
    acera(-1325.89,1084.01,[foreverPet,vivaPet]),
    acera(-1330.23,1099.46,[casaTorrePet,bajaBeige,bajaVerde,rojaPet,cremaPet,trioVerde,trioOliva,trioCrema,meloPet,galeriaPet],
      {arboles:[6.6,35],poda:true,postes:[24.5,42.6]}),
  ),
  // Linares. Los primeros 8,4 m de la acera este son el costado del
  // edificio de ladrillo de civicaMier.js.
  ...cuadra(lin,bol,mier,
    acera(-1413.94,1028.9,linaresOeste,{arboles:[58.5,62,66,72],postes:[31,80]}),
    acera(-1427.2,1123.78,linaresEste,{arboles:[78,84],postes:[22,63]}),
  ),
  ...cuadra(bap,bol,mier,
    acera(-1504.11,1101.76,baptistaEste,{arboles:[19.5,38.6,45.4,55.5,66.5,77.5],poda:true,postes:[27,62,92.5]}),
    // El tramo norte de la acera oeste, el Colegio Nuestra Señora del
    // Socavón, lo dibuja atrio.js; startBlocks.js recorta ahí la manzana.
    acera(-1502.41,1054.55,[amarillaBap,angostaBap,edificioBap,terracotaBap,ocreBap,naranjaBap,arcosBap],
      {arboles:[13,26,38.5],poda:true,postes:[8.5,44]}),
  ),
  ...cuadra(mier,bap,lin,
    acera(-1468.21,1011.11,mierSur,{postes:[25,36]}),
  ),
  ...pasajes,
]
