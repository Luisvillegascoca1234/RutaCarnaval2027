import { garabato, hierro, lados } from './potosiNorteCasas'
import { losasOchava } from './losasOchava'
import { rejas } from './edificiosPagador'

const nogal=0x44312a, marco=0x584238, yeso=0xe2d8c7, zocalo=0x9d8974
const manchas=[0x938472,0xb6a698,0xe6ddc9,0xa89580,0xcfc3ae]

// Las hojas están detrás del revoque. Se dejan las mochetas y la parte
// inferior del dintel visibles al mirar a lo largo de la acera.
function postigo(g,detalle,x,b,base,hojas,vidrio,reja){
  const {box,panel}=g
  const h=3.039-base,y=base+h/2
  if(!detalle){
    panel(x,y,.023,b,h,0x292427)
    panel(x,y,.029,b-.068,h-.056,0x5a4232,'madera')
    box(x,base-.055,.144,b+.171,.114,.278,base>.5?zocalo:0x826c5a)
    if(vidrio)panel(x,2.863,.046,b-.116,.255,0x9a9080,'cristal')
    return
  }
  const alto=h-(vidrio?.381:.119),n=base>.5?4:6
  for(let i=0;i<hojas;i++){
    const u=x+b*((i+.5)/hojas-.5)
    box(u-b/hojas*.5+.028,y,.061,.055,h,.057,nogal)
    for(let j=0;j<n;j++){
      const v=base+.049+(j+.5)*alto/n
      g.frame(u,v,.073,b/hojas-.111,alto/n-.081,marco,.033,.056)
    }
  }
  if(vidrio){
    box(x,2.686,.087,b,.071,.059,nogal)
    for(let i=1;i<8;i++)box(x+b*(i/8-.5),2.866,.092,.033,.296,.051,marco)
  }
  if(reja)rejas(g,x,y,.118,b,h,hierro)
}

function desgaste(g,x,y,b,h,n){
  const {quad,r}=g
  for(let j=0;j<n;j++){
    const a=x+(r()-.5)*b, t=y+(r()-.5)*h
    const l=.014+.082*r(), u=.017+.067*r(), d=.187+.006*r()
    const tono=manchas[Math.floor(r()*manchas.length)]
    const v=[a-l,t+.191*u,d],w=[a+l,t+u*.333,d]
    quad(v,[a-.63*l,t-.78*u,d],[a+.27*l,t-u,d],w,tono)
    quad(v,w,[a+.47*l,t+.568*u,d],[a-.349*l,t+u,d],tono)
    if(j%2)quad(v,[a-.28*l,t+u,d],[a-.63*l,t+u*1.824,d],[a-l*.914,t+u*.791,d],tono)
  }
}

// Un muro de una sola planta entre Flamingo y la casa del medallón.
// La cal llega hasta el dintel y cambia de tono al doblar por Potosí.
function postigosNoviembre(g,detalle){
  const {W,H,p,box,panel}=g
  const esquina=p.ochava, potosi=p.calle==='POTOSÍ'
  const perfil=losasOchava(g,potosi,esquina||!potosi,.372)
  const huecos=esquina?[[.478,W*.538,.289,3,true]]:
    potosi?[[.096,1.564,1.127,2,true],[.386,1.043,1.13,2,false,true],[.572,1.136,.234,2],
      [.728,1.05,1.127,2,false,true],[.925,1.173,.231,2]]:
      [[.059,1.398,.216,2],[.171,1.011,1.115,2,false,true],[.361,1.072,1.115,2,false,true],[.641,1.249,1.115,2,false,true]]
  if(!detalle){
    const a=perfil.a(.182),b=perfil.b(.182)
    const color=potosi?0xd7ccbb:0xcab39c
    g.mosaico((b+a)/2,(H+3.041)/2,.179,b-a,H-3.035,color,'estuco',2.953,2.378)
    box((b+a)/2,(H+3.051)/2,.087,b-a,H-3.051,.177,color)
    perfil.losa(H,.278,.128,0x93795c,0)
    perfil.losa(H-.127,.228,.066,0xbca790,0)
    let izq=a
    for(const [f,w] of [...huecos,[b/W,0]]){
      const der=f*W-w/2, ancho=der-izq, x=(izq+der)/2
      box(x,1.521,.088,ancho,3.043,.176,yeso)
      g.mosaico(x,2.014,.181,ancho,2.045,potosi?0xd5caba:0xd5c4b6,'estuco',2.781,2.092)
      box(x,.527,.096,ancho,.991,.191,zocalo)
      panel(x,.561,.196,ancho,.901,zocalo,'cemento')
      box(x,1.028,.108,ancho,.067,.207,0xbeb09e)
      izq=der+w
    }
  }else{
    desgaste(g,W*.5,4.273,W-.38,1.971,Math.round(W*8.1))
    if(!esquina)desgaste(g,W*.517,5.177,W*.908,.408,39)
  }
  for(const [f,b,base,hojas,vidrio,reja] of huecos){
    if(!detalle&&base>.5)box(f*W,base*.5,.092,b,base-.067,.185,zocalo)
    postigo(g,detalle,f*W,b,base,hojas,vidrio,reja)
  }
  if(esquina){
    if(!detalle){
      perfil.losa(H+.048,.319,.095,0x987c58,0)
      for(const s of lados){
        const a=W/2+s*(W*.5-.223)
        g.quad([a-.271,H+.044,.321],[a+.271,H+.044,.321],
          [a+.171,H+.11,.321],[a-.144,H+.118,.321],0x987c58)
      }
      box(.478*W,.169,.194,1.991,.141,.362,0x887e72)
      return
    }
    desgaste(g,W*.581,4.495,.758,.424,74)
    garabato(g,.762*W,W-.075,1.361,hierro,.208)
    g.label('SPOOKY',.528*W,1.356,.124,.638,.126,0xc4bca9)
    return
  }
  if(!detalle)return
  const x=potosi?.279*W:W*.027
  box(x,3.252,.281,.109,3.917,.107,potosi?0xeee5cf:0x675950)
  g.line(x,1.318,x-.24,1.037,.278,.109,yeso)
  for(const y of [1.57,3.145,4.822])box(x,y,.294,.133,.052,.129,0x76685d)
  for(const s of lados){
    const y=4.694+s*.054,u=.5*W
    g.line(0,y,u,y-.193,.227,.021,hierro)
    g.line(u,y-.193,W,y+.03,.227,.021,hierro)
  }
  if(potosi){
    garabato(g,.619*W,.683*W,1.381,0x5c8493,.215)
    garabato(g,.783*W,.881*W,1.532,0x696764,.217)
    garabato(g,.028*W,.117*W,1.461,0xcfc6bb,.133)
    for(let j=0;j<6;j++){
      const y=1.358+j*.169
      for(let k=0;k<4;k++){
        const a=W*.289+k*.192
        g.line(a,y,a+.078+g.r()*.102,y+.019,.216,.037,0x83796b)
      }
    }
  }else{
    garabato(g,.703*W,.934*W,1.211,0x586d7e,.217)
    garabato(g,.25*W,.302*W,1.621,0x6b4f42,.216)
    let a=W*.346, t=5.388
    for(let j=0;j<19;j++){
      const u=a+.224*g.r(),v=t-.103*g.r()
      g.line(a,t,u,v,.203,.016,0x8f735a)
      a=u
      t=v
    }
  }
}

export const ochavaDeLosPostigos={ postigosNoviembre }
