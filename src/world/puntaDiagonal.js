import { cal,hierro,lados,puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { garabato, zocalo } from './potosiNorteCasas'
import { losasOchava } from './losasOchava'
import { cajaLuz } from './potosiCasas'

const rosa=0xb47a76, vino=0x804440, caoba=0x743f34, sombra=0x453536
const barro=0x845947, marfil=0xe6d7ba

// El plano del anuncio mira al cruce de Herrera, no a una de las
// calles laterales. Los puntales de atrás se ven al subir la Diagonal.
function anuncioDeLaPunta(g,detalle){
  const {W,H,box,panel,label}=g,b=W+1.863,x=W/2,y=H+1.507
  if(!detalle){
    box(x,y,-.098,b,3.634,.221,0x5c574e)
    for(const s of lados){
      const a=x+s*1.841
      box(a,y-.528,-.28,.101,4.382,.101,hierro)
      box(a,y-.382,-1.489,.097,4.236,.118,hierro,.628)
    }
    for(const h of [-1.28,-.137,1.221])box(x,y+h,-.371,b-.242,.064,.073,hierro)
    for(let i=0;i<8;i++)panel(x,y-1.572+.448*i,.027,b-.102,.458,0x205885+i*0x010403)
    return
  }
  label('4G LTE',x-2.196,y+1.214,.05,1.332,.31,cal)
  label('móvil',x-2.236,y+.929,.052,.766,.161,cal)
  for(const [j,z] of ['Internet','Velocidad','Extrema'].entries())
    label(z,x+1.722,y+1.39-.394*j,.062,2.281,.301,cal)
  for(const s of lados){
    const a=x-.652+s*.291
    g.line(a-.258,y+.756,a+.386,y-.493,.073,.614,0xb8d7df)
    g.line(a-.246,y+.741,a+.373,y-.48,.078,.464,0xf2f2ec)
    g.line(a+.347,y-.356,a+.424,y-.553,.082,.346,s<0?0x3b8cbd:0xcbd2cf)
  }
  label('tigo',x+1.731,y-.861,.083,1.923,.637,cal)
  for(let j=0;j<9;j++){
    const p=i=>[x+1.822+.092*i,y-1.223-.155*Math.sin(Math.PI*i/9)]
    g.line(...p(j),...p(j+1),.089,.053,cal)
  }
}

function puntaDiagonal(g,detalle){
  const {W,H,box,panel,p}=g
  const ch=!!p.ochava, diagonal=p.calle==='DIAGONAL'
  const {losa}=losasOchava(g,ch||diagonal,ch||!diagonal,.708)
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xede9dc,'estuco',4.813,4.348)
    panel(W/2,.537,.026,W,.923,rosa)
    losa(H,.126,.099,0x874938,0)
    losa(3.278,.087,.121,0xb0907d,0)
  }
  if(ch){
    anuncioDeLaPunta(g,detalle)
    if(!detalle){
      box(W/2,1.443,.069,2.274,2.733,.114,vino)
      panel(W/2,1.42,.136,1.903,2.55,sombra)
      for(const s of lados){
        box(W/2+s*.647,1.374,.174,.57,2.411,.069,caoba)
        panel(W/2+s*.648,1.921,.223,.421,1.112,0x714e3c,'cristal')
      }
    }else garabato(g,.21,W*.222,.989,0x71787e,.047)
    return
  }
  const vanos=diagonal?[[.174,1.992],[.566,1.772]]:[[.318,1.611],[.773,1.753]]
  for(const [f,b] of vanos){
    const x=W*f
    if(!detalle)panel(x,1.907,.05,b+.274,1.745,vino)
    ventana(g,detalle,x,1.907,b,1.542,vino,'cortina',.063,3)
    if(detalle)rejas(g,x,1.907,.214,b,1.546,0x62443c)
  }
  if(diagonal){
    puertaVieja(g,detalle,W*.873,1.037,2.492,vino,.056)
    if(detalle){
      g.grille(.873*W,2.247,.192,.947,.664,.167,cal)
      panel(W*.716,1.167,.042,.817,.636,0xebebe2,'afiches')
    }
  }
  if(detalle)garabato(g,W*.383,W*.453,1.048,0x64676c,.059)
}

function cabinasDiagonal(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    g.mosaico(W/2,1.882,.022,W,3.597,0xb39c74,'baldosa',1.456,1.642)
    box(W/2,7.048,.284,W,6.963,.568,0xc6863e)
    for(const a of [3.565,6.702,H-.142])band(a,.124,.77,barro)
    panel(.311*W,1.512,.081,W*.372,2.634,sombra)
    panel(.317*W,1.496,.099,W*.352,2.593,0xd9d4c4,'celulares')
    panel(.326*W,1.194,.123,W*.311,1.132,0xbdbfb1,'metal')
    box(.484*W,3.286,.444,W*.745,.998,.411,0x477b98)
  }else{
    g.frame(.313*W,1.464,.141,W*.355,2.617,hierro)
    cajaLuz(g,.549*W,1.443,.113)
    for(const [j,c] of [0x689949,0x2e7ca6,0xefa943].entries()){
      const a=W*.18
      g.line(a-.236,3.639-.223*j,a+.268,3.345-.092*j,.682,.109,c)
    }
    g.label('aquí entel',W*.574,3.236,.683,W*.471,.287,cal)
  }
  ventana(g,detalle,.74*W,1.875,1.131,1.69,marfil,'cortina',.054,2)
  if(detalle)g.grille(.74*W,1.875,.209,1.127,1.679,.251,cal)
  for(const y of [5.174,8.52]){
    ventana(g,detalle,W/2,y,W-.467,2.192,marfil,'visillo',.618,7)
    if(detalle)for(let j=-3;j<=3;j++){
      panel(W/2+(W-.467)*j/7,y-(j%2?.384:.013),.713,(W-.467)/7,.038,cal)
    }
  }
}

function modasGraciela(g,detalle){
  const {W,H,box,panel}=g
  const a=W*.496
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,0xe0d4c0,'estuco',4.192,3.083)
    zocalo(g,.382,0x937f69)
    g.band(H-.073,.126,.342,marfil)
    box(.5*W,3.919,.149,W,.101,.321,0xcdc5b6)
    for(let i=0;i<15;i++)box(W-.294,.346+i*.483,.075,.568,.456,.142,0xb5a795)
    for(let i=0;i<3;i++)box(W*(.159+.297*i),6.537,.044,W*.259,.841,.083,0xc2b9ae)
    box(a,3.196,.106,1.418,.434,.157,0x863f3c)
    panel(a,3.196,.192,1.366,.389,0xd5c8ad)
    box(W*.173,3.777,.362,W*.336,.102,.761,0xa2ada2,.297)
    panel(W*.761,1.964,.042,1.114,1.586,0x433833)
    for(const s of lados)panel(W*.761+s*.289,1.971,.067,.531,1.562,sombra,'madera')
  }else{
    panel(W*.165,3.037,.063,.326,.151,hierro)
    g.label('5449',W*.165,3.041,.069,.297,.105,marfil)
    g.label('MODAS',a-.364,3.196,.223,.551,.229,0x29365a)
    g.label('Graciela',a+.268,3.212,.222,.714,.18,0xa34238,0,.056)
    for(let j=0;j<10;j++)box(.052+(W*.336-.04)*(j+.5)/10,3.792,.357,.072,.148,.787,0x93a299,.297)
    for(const h of [1.528,2.164])box(W*.761,h,.133,1.122,.066,.062,hierro)
    garabato(g,.563*W,.883*W,.686,0x55534d,.033)
    for(let j=0;j<3;j++)g.frame(W*(.159+.297*j),6.537,.099,W*.259,.841,0xd9ccbd,.043,.048)
  }
  puertaVieja(g,detalle,W*.161,1.344,2.648,0x332f2e,.07,3)
  puertaVieja(g,detalle,a,1.429,2.681,0x89563d,.076,3)
  ventana(g,detalle,W*.174,4.842,W*.218,1.581,sombra,'cortina',.041,2)
  ventana(g,detalle,W*.593,4.842,W*.494,1.581,sombra,'visillo',.041,4)
}
export const comercioDiagonal={cabinasDiagonal,puntaDiagonal,modasGraciela}
