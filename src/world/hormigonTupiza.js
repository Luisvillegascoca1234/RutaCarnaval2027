import { ventana } from './carpinteria'
import { lajas } from './rodriguezPiezas'
import { puertaVieja } from './octubreNortePiezas'
import { lados } from './potosiNorteCasas'

const arena=0xd0b397,ocre=0xae9379,gris=0xa59584,losa=0x9e8d78,cedro=0x996038
const forja=0x703b2c, viga=0x8d7d6a, sombra=0x564537
const colores=[0x93785d,0xb49a78,0x988064,0xb29679,0x957c5f,0xc0a680]

// La losa gira sobre el pilar sin cortar la esquina del edificio.
// El ángulo lo dan los dos frentes de la manzana frente al parque.
const vuelo=1.023,giro=1.356
function esquina(g,y,r,h,c){
  const p=(i,b,t)=>[-b*Math.sin(giro*i/10),y+t,b*Math.cos(giro*i/10)]
  for(let j=0;j<10;j++){
    g.quad(p(j,0,0),p(j,r,0),p(j+1,r,0),p(j,0,0),c)
    g.quad(p(j+1,0,-h),p(j+1,r,-h),p(j,r,-h),p(j+1,0,-h),viga)
    g.quad(p(j,r,0),p(j,r,-h),p(j+1,r,-h),p(j+1,r,0),j%3?c:gris)
  }
}

function hierro(g,x,y,b,h,d){
  const {box,ring,line}=g
  const n=Math.floor(b/.354)
  for(let i=0;i<=n;i++)box(x+b*(i/n-.5),y,d,.019,h,.023,forja)
  for(const j of lados){
    for(const t of [.286,.478])box(x,y+j*t*h,d,b,.021,.024,forja)
    for(let k=0;k<5;k++)ring(x+b*j*.441,y+(k-2)*.19,d+.012,.087,.089,.014,forja,9)
    for(let i=0;i<n;i++)ring(x+b*((i+.5)/n-.5),y+j*h*.389,d+.015,.106,.101,.016,forja,9)
  }
  ring(x,y,d+.016,.217,.184,.019,forja)
  for(let i=0;i<5;i++)line(x-.199,y-.11+i*.055,x+.173,y-.11+i*.055,d+.021,.014,forja)
}

function señal(g,detalle){
  const x=4.491,d=1.318
  if(!detalle){
    g.round(x,.053,2.311,d,.048,0x807c70)
    return
  }
  // De frente al que se acerca desde la calle de los arcos.
  const f=g.plano(x+.047,d-.544,x-.047,d+.544)
  for(const [a,b,c] of [[.486,.055,0xebbd25],[.452,.06,0x242220],[.42,.066,0xf1c435]])
    f.quad([.544-a,2.211,b],[.544,2.211-a,b],[.544+a,2.211,b],[.544,2.211+a,b],c)
  f.label('H.A.M.O.',.544,2.348,.071,.314,.052,0x2a2118)
  f.panel(.544,2.185,.074,.561,.093,0x27221b)
  f.arch(.544,2.23,.078,.155,.075,0,0x27221b,0x27221b,10,0)
  f.ring(.544,1.999,.078,.031,.028,.013,0x27221b)
}

function muroDePiedra(g,detalle,a,b,d){
  if(!detalle){
    g.box((a+b)/2,.631,d/2,b-a,1.165,d,0x92816c)
    g.box((a+b)/2,1.234,d*.504,b-a,.101,d+.033,gris)
    return
  }
  lajas(g,a,b,.184,1.018,d+.009,colores,.37)
  for(let x=a+.07;x<b-.093;x+=.213){
    const u=g.r()
    g.box(x,1.309,d*(.219+.571*g.r()),.087+.127*u,.081+.118*u,.131,colores[Math.floor(u*6)])
  }
}

function placa(g,a,b,y,t){
  const {box}=g
  box((a+b)/2,y-.089,vuelo/2,b-a,.178,vuelo,losa)
  for(let i=0;i<4;i++)box((a+b)/2,y-.184,.183+i*.227,b-a,.022,.026,viga)
  for(const s of [a+.187,b-.167])box(s,y-.271,.48,.173,.238,.96,viga)
  if(!t)esquina(g,y,vuelo,.178,losa)
}

function planta(g,detalle,x,b,z=0){
  ventana(g,detalle,x,3.211,b,1.897,cedro,'visillo',z+.058,4)
  ventana(g,detalle,x,6.363,b,1.902,cedro,'cortina',z+.061,4)
  if(detalle)hierro(g,x,3.211,b,1.897,z+.19)
}

// Ladrillo claro de la obra. Las juntas se reducen a trazos y sólo
// se dibujan al acercarse, con el color del mortero desparejo.
function hiladas(g,a,b){
  const {panel,r,H}=g,h=.117
  for(let i=0;i*h<H;i++){
    const y=(i+.5)*h
    panel((a+b)/2,y,.027,b-a,.014,i%2?0xb09779:0x997e68)
    for(let j=a+(i%2?.182:.031);j<b-.021;j+=.347)
      panel(j,y+h/2,.028,.014,h,r()<.41?0xab8c6a:0x997d66)
  }
}

function hormigonTupiza(g,detalle){
  const {W,H,p,box,band,panel}=g,t=p.calle==='TUPIZA'
  const ancho=t?4.835:6.089,a=t?W-ancho:0,b=t?W:ancho
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,arena,'estuco',2.938,3.155)
    for(const y of [1.513,4.589,H-.187])band(y,.332,.065,gris)
    for(const y of [4.674,H])placa(g,a,b,y,t)
    for(const j of t?[a/W,.014,.241,.451,.563]:[.009,b/W,.515,.677,.836,.989])
      box(W*j,4.474,.127,.271,6.791,.268,gris)
    if(!t)esquina(g,1.267,.713,1.145,ocre)
  }
  if(detalle)hiladas(g,0,W)
  muroDePiedra(g,detalle,a,b,.713)
  if(t){
    for(const k of [.247,.719])planta(g,detalle,a+k*ancho,1.869)
    const puerta=a-1.142
    puertaVieja(g,detalle,puerta,1.341,3.332,cedro)
    if(detalle){
      hierro(g,puerta,1.874,1.334,2.731,.188)
      for(let j=0;j<3;j++)box(puerta,.156+.153*j,.712-j*.259,1.585,.189,.296,gris)
    }
    const v=a-2.879
    ventana(g,detalle,v,4.792,1.198,4.767,cedro,'cristal',.063,3)
    if(detalle){
      for(let j=0;j<3;j++)hierro(g,v,3.182+1.593*j,1.196,1.573,.202)
      box(v,5.37,.222,.297,.76,.104,sombra)
    }
    for(const f of [.126,.348]){
      const s=W*f
      ventana(g,detalle,s,6.31,W*.178,1.887,cedro,'visillo',.064,4)
      // El de cuesta arriba crece hasta la viga: la acera le tapa el pie.
      const [y,h]=f<.2?[3.18,2.33]:[2.957,1.882]
      if(!detalle)panel(s,y,.056,W*.172,h,0xb04e50,'cortinaMetal')
      else g.frame(s,y,.159,W*.172,h,gris,.121,.124)
    }
    if(!detalle)box(.228,3.673,.214,.355,7.323,.423,ocre)
    return
  }
  for(const f of [.212,.608])planta(g,detalle,b*f,1.923)
  puertaVieja(g,detalle,b-.878,1.083,3.712,cedro)
  for(let k=0;k<4;k++){
    const x=b+(W-b)*(k+.5)/4
    planta(g,detalle,x,(W-b)*.207)
  }
  if(!detalle){
    g.mosaico((b+W)/2,1.082,.045,W-b,1.922,0xc4ab95,'estuco',2.348,2.142)
    box(b-.838,5.973,.127,1.163,2.466,.242,cedro)
    panel(b-.838,6.217,.255,1.031,1.829,0xe1d1bd,'visillo')
  }
  señal(g,detalle)
}

export const hormigonesDeTupiza={ hormigonTupiza }
