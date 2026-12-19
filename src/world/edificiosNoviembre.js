import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'

const lados=[-1,1], cal=0xf4f0e6, hierro=0x433937

// La esquina del antiguo anuncio de Monopol. El volumen escalonado tiene
// cuatro plantas altas. La pintura cambia de color siguiendo una diagonal
// que cruza los resaltes y continúa al otro lado de la ochava.
function monopol(g,detalle){
  const {W,H,p,box,band,panel,label,arch,quad}=g
  const pag=p.calle==='PAGADOR'
  const n=p.ochava?1:pag?4:3, b=W/n
  const azul=0x3e76b4,verde=0x369f78,menta=0x68bd9b,cielo=0x7eadd5
  const corte=x=>p.ochava?7.983+.146*x:pag?6.668+1.315*x/W:8.722-.146*x
  if(!detalle){
    band(1.768,3.477,.032,0x247159)
    band(H-.056,.114,.156,0xa64d37)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    const frente=p.ochava||i%2===(pag?0:1)
    const vuelo=p.ochava?.857:frente?.984:.234
    if(!detalle){
      const y=corte(x)
      box(x,(H+3.446)/2,vuelo/2,b+.001,H-3.446,vuelo,azul)
      quad([x-b/2,3.439,vuelo+.017],[x+b/2,3.439,vuelo+.017],
           [x+b/2,corte(x+b/2),vuelo+.017],[x-b/2,corte(x-b/2),vuelo+.017],verde)
      for(const s of lados){
        const a=x+s*b*.46
        box(a,(H+3.452)/2,vuelo+.086,.132,H-3.452,.245,cielo)
        box(a,(y+3.443)/2,vuelo+.098,.148,y-3.443,.263,menta)
        box(x+s*(b/2-.094),(y+3.432)/2,vuelo/2,.189,y-3.432,vuelo+.035,verde)
      }
      if(!p.ochava){
        const puerta=i===0 && pag
        panel(x,1.704,.076,b-.502,3.143,puerta?0xeee5d5:0x80888b,puerta?'repuestos':'cortinaMetal')
        g.frame(x,1.704,.189,b-.505,3.148,0x25644c)
        if(puerta)box(x,3.041,.18,b-.572,.558,.087,0x215781)
      }
    }
    if(detalle&&pag&&!p.ochava&&i===0){
      label('AUTOPARTES',x,3.133,.239,b-.826,.237,cal)
      label('REPUESTOS Y ACCESORIOS',x,2.914,.242,b-1.116,.106,0xf7ce76)
      for(const s of lados){
        const eje=x+s*b*.352
        box(eje,1.355,.313,.661,2.157,.062,cal)
        for(let j=0;j<5;j++){
          const y=.501+j*.382
          for(const k of lados){
            const u=eje+k*.133
            if(s<0)g.ring(u,y,.354,.063,.096,.053,hierro,7)
            else g.line(u-.067,y+.057,u+.055,y-.163,.353,.069,hierro)
          }
        }
      }
    }
    for(let j=0;j<4;j++){
      const y=3.447+(H-3.447)*(j+.534)/4
      const marco=j===0?menta:cielo
      const ancho=b*(p.ochava?.728:frente?.767:.68)
      if(!detalle) {
        panel(x,y,vuelo+.054,ancho,1.93,0x483b33)
        panel(x,y,vuelo+.093,ancho-.065,1.816,0xffe9c2,'visillo')
        box(x,y-1.037,vuelo+.082,ancho+.135,.129,.169,marco)
      }else{
        for(const s of lados)box(x+b*s*.456,y+1.085,vuelo+.211,.222,.109,.17,marco)
        for(let k=-2;k<=2;k++)panel(x+k*ancho*.197,y,vuelo+.122,.029,1.816,0x685445)
      }
    }
  }
  if(!p.ochava)return
  const rojo=0xbb3b39
  if(!detalle){
    panel(W/2,1.465,.121,W-.052,2.734,rojo,'estuco')
    arch(W/2,2.793,.146,W*.491,.813,.081,cal,rojo,24,.04)
    for(const s of lados) panel(W*(.5+.393*s),1.352,.176,W*.221,2.508,0xefa5a1,'estuco')
    panel(W/2,1.498,.233,W*.535,2.628,cal,'repuestos')
    g.frame(W/2,1.479,.311,W*.541,2.656,0x602c28,.074)
    for(let j=0;j<2;j++)box(W/2,.174+.131*j,.345,.577*W,.131,.653-j*.275,0xc3b4a6)
  }else {
    for(const [i,c] of [...'PINTURAS'].entries()){
      const t=(i-3.5)/4.35
      label(c,W*(.5+t*.482),3.091-.688*t*t,.206,W*.098,.444,cal)
    }
    label('PINTURAS MONOPOL',W/2,3.761,1.093,W*.826,.174,cal)
    panel(W*.376,.904,.327,W*.258,1.17,0xffdfab,'ferreteria')
    panel(W*.685,1.835,.334,W*.124,1.507,0xffe9ae,'afiches')
    for(const s of lados)g.ring(W*(.5+.344*s),1.372,.314,.222,.29,.036,hierro)
  }
}

// Casa ocre con fábrica pintada en los machones y portones de madera.
function brayhan(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/4.981)),b=W/n
  const xrotulo=p.calle==='PAGADOR'?W*.16:W-.5*b
  if(!detalle){
    const m=Math.ceil(W/2.078)
    for(let i=0;i<m;i++){
      panel((i+.5)*W/m,1.729,.019,W/m,3.246,0xaa8f6a,'piedra')
      panel((i+.5)*W/m,.612,.031,W/m,.997,0x5b5958,'baldosa')
    }
    band(5.36,4.224,.713,p.color)
    band(3.295,.197,.831,cal)
    band(4.959,.088,.836,cal)
    band(6.964,.103,.853,cal)
    band(H-.113,.126,.866,0xc7ab89)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(!detalle) {
      panel(x,5.982,.739,b,1.939,0xdacbc9,'ladrillo')
      const w=b*(p.ochava?.66:.678)
      for(let k=-1;k<=1;k++)panel(x+k*w/3,1.566,.089,w/3-.018,2.87,0xd29389,'madera')
      g.frame(x,1.564,.169,w,2.898,0x734034,.072)
    }
    ventana(g,detalle,x,5.989,b*.763,1.82,cal,'visillo',.769,5)
  }
  if(p.calle!=='PAGADOR'&&!p.ochava){
    if(!detalle)box(xrotulo,2.8,.216,2.657,.684,.163,0xf0d9b2)
    else {
      label('AUTO PARTS',xrotulo,2.971,.311,1.706,.197,0x28527b)
      label('BRAYHAN',xrotulo,2.694,.312,1.779,.268,0xad3823)
      for(const s of lados)g.ring(xrotulo+s*1.066,2.734,.313,.145,.157,.035,hierro)
    }
  }
}

// El zócalo oscuro y las franjas marcan el paso de la tienda de maquinaria
// al piso superior residencial. El letrero vertical se lee desde Pagador.
function vames(g,detalle){
  const {W,H,panel,band,box,label,quad}=g
  const azul=0x233c65, rojo=0xbe292b
  if(!detalle){
    band(2.484,4.881,.02,0xf2e9dc)
    band(H-.123,.221,.426,cal)
    band(4.942,.231,.47,0xe2d6b9)
    band(7.891,.414,.914,0xc6bba6)
    band((H+8.072)/2,H-8.072,.867,0xc1b5a1)
    for(let i=0;i<4;i++){
      const x=W*(i+.5)/4
      panel(x,1.826,.091,W/4-.22,3.406,0xefece7,'cortinaMetal')
      panel(x,.967,.127,W/4-.216,1.678,0x344d78,'cortinaMetal')
      box(x-W/8+.083,1.883,.146,.127,3.738,.219,0xe0d9c8)
    }
    band(.957,1.711,.073,azul)
    band(1.793,.159,.162,cal)
    box(W*.43,3.925,.162,W*.751,.884,.198,cal)
    panel(W*.413,3.921,.283,W*.21,.854,0x445886)
    panel(W*.229,3.921,.283,W*.146,.854,0x462b2a)
  }else {
    const n=Math.ceil(W/.297)
    for(let i=0;i<n-1;i++){
      const a=W*i/n, k=W/n
      quad([a,1.713,.171],[a+k*.5,1.713,.171],[a+k*.883,1.871,.171],[a+k*.393,1.871,.171],rojo)
    }
    label('SKIL',W*.229,3.928,.316,W*.123,.372,0xe8493c)
    label('Vames',W*.413,3.922,.323,W*.169,.397,cal)
    label('BOSCH',W*.68,3.927,.315,W*.201,.373,rojo)
    label('VENTA Y ALQUILER DE MAQUINARIAS Y EQUIPOS DE CONSTRUCCIÓN',W*.427,3.261,.173,W*.759,.24,0xa0443e)
    for(let i=0;i<3;i++)panel(W*(.519+.092*i),2.48,.187,W*.071,.802,cal,'ferreteria')
    banderola(g,W*.216,4.595,'VAMES','azul',true)
  }
  for(let i=0;i<4;i++){
    const x=W*(i+.5)/4
    ventana(g,detalle,x,6.283,W*.193,1.634,0xc1b9a9,'oficina',.069,5)
    if(i%2===0)ventana(g,detalle,x,9.767,W*.143,1.472,cal,'visillo',.916,3)
  }
}

function eps(g,detalle){
  const {W,H,band,panel,box}=g
  const azul=0x578298
  if(!detalle) {
    band(1.859,3.634,.033,0xf7da91)
    band(.555,.918,.044,azul)
    band((H+3.453)/2,H-3.453,.68,cal)
    for(const h of [3.48,4.624,7.725,H-.112])band(h,.156,.818,azul)
    for(const k of [.157,.365,.56]){
      const ancho=k<.2?W*.209:W*.12
      panel(W*k,1.562,.075,ancho,2.884,0xe2af7e,'madera')
      g.frame(W*k,1.572,.174,ancho,2.886,cal)
    }
  }else{
    banderola(g,W*.418,5.487,'EPS','blanco',false,1.34,.876)
    g.grille(W*.789,1.97,.149,W*.244,1.329,.388,cal)
  }
  ventana(g,detalle,W*.789,1.97,W*.239,1.326,cal,'cristal',.056,3)
  for(let i=0;i<3;i++){
    const x=W*(i+.5)/3,d=i===1?.961:.705
    if(!detalle&&i===1)box(x,7.265,.487,W*.326,6.899,.954,cal)
    for(let j=0;j<2;j++){
      const y=5.882+3.145*j
      ventana(g,detalle,x,y,W*.28,2.223,azul,'visillo',d,5)
      if(detalle&&j===0)rejas(g,x,y,d+.166,W*.281,2.198,azul)
    }
  }
}

function lateralDerecho(g,detalle){
  const {W,H,box,band,panel}=g
  const n=Math.ceil(W/4.76),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++){
      panel(b*(i+.5),.777,.064,b,1.317,0x9c9389,'piedra')
      box(b*(i+.133),4.726,.085,.623,7.977,.151,cal)
    }
    band(1.459,.121,.109,cal)
    band(H-.132,.171,.469,cal)
  }
  for(let i=0;i<n;i++){
    const x=(i+.133)*b
    ventana(g,detalle,x,7.62,.541,1.521,0x985547,'cristal',.18)
    if(detalle)rejas(g,x,7.648,.279,.557,1.518,hierro)
  }
}

export const edificiosNoviembre={monopol,brayhan,vames,eps,lateralDerecho}
