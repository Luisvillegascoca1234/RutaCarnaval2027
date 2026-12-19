import {ventana,balcon} from './carpinteria'
import {banderola} from './localesCentro'
import {rejas} from './edificiosPagador'

const yeso=0xe5d9c1,cal=0xebe6d8,ocre=0xc0a784, hierro=0x352e30, nogal=0x613c31
const lados=[-1,1]

// Dos casas de cinco ejes enfrentadas en la 6. En la de poniente la
// segunda y la cuarta hoja arrancan sobre un antepecho de mampostería.
function cincoArcos(g,detalle){
  const {W,H,panel,band,box,line,arch,frame}=g
  const m=W/5,ancho=m*.575
  if(!detalle){
    for(const [y,b,r,c] of [[.581,1.053,.017,0x9c5541],[1.134,.104,.083,yeso],[4.48,.171,.126,yeso],[4.596,.055,.159,cal],[H-.421,.293,.188,0x885040],[H-.204,.155,.319,ocre],[H-.037,.149,.408,0x774131]])band(y,b,r,c)
    for (const x of [.079,W-.079])box(x,H*.5,.073,.134,H,.158,0x9b5640)
  }else{
    const n=Math.round(W/.193)
    for(let j=0;j<n;j++)box((j+.5)*W/n,H-.254,.231,.107,.144,.182,0xaa7b5b)
    const a=W*.604
    box(a,H*.488,.189,.083,H*.972,.086,0x9d543d)
    for(const x of [a-.151,W*.306]){
      box(x,1.31,.102,.284,.422,.183,0x9d9182)
      panel(x,1.406,.199,.15,.119,hierro)
    }
  }
  for(let i=0;i<5;i++){
    const x=m*(i+.5),b=ancho,r=b/2,base=i%2?1.187:.137
    const imposta=2.973,y=(base+imposta)/2,h=imposta-base
    if(!detalle){
      panel(x,y,.04,b,h,0xa48071,'madera')
      for(const s of lados) {
        const a=x+s*(r+.143)
        box(a,y,.094,.279,h,.197,yeso)
        for(const [altura,grosor] of [[-.114,.07],[-.041,.053],[.002,.048]])box(a,imposta+altura,.146,.369,grosor,.27,cal)
      }
      arch(x,imposta,.172,r,r,.274,yeso,0x322929,20,.126)
      box(x,imposta+r+.178,.141,.39,.26,.163,cal)
      box(x,base,.162,b+.072,.127,.29,yeso)
      box(x,imposta,.087,b,.141,.094,nogal)
      frame(x,5.964,.094,b*.899,2.742,yeso,.148,.122)
    }else{
      for(let j=1;j<6;j++)line(x,imposta,x+r*Math.cos(j*Math.PI/6),imposta+r*Math.sin(j*Math.PI/6),.09,.063,0x765045)
      for(const s of lados) for(const f of [.286,.746])
        frame(x+s*b*.249,base+h*f,.087,b*.339,h*.352,0x705046,.04,.034)
    }
    ventana(g,detalle,x,5.969,b*.844,2.697,0x62392e,'cristal',.037,2)
    balcon(g,detalle,x,4.523,Math.min(m-.21,b+.491),yeso,true,.589)
  }
}

function cincoMensulas(g,detalle){
  const {W,H,panel,band,box,frame,label}=g
  const m=W/5,z=0x96796c,c=0xc7b69d
  if(!detalle){
    panel(m,1.881,.009,2*m,3.578,0xbd6a63,'estuco')
    panel(W*.7,1.881,.01,3*m,3.578,0xf3e8dc,'estuco')
    for(const [x,b,color] of [[m,2*m,0xb69879],[W*.7,3*m,0xb3897d]]) {
      panel(x,.526,.031,b,.786,color,'piedra')
      box(x,.955,.059,b,.085,.115,z)
    }
    for(const [y,h,d,col] of [[3.821,.109,.129,yeso],[3.917,.059,.175,c],[7.923,.163,.171,yeso],[8.096,.071,.247,cal],[8.894,.183,.234,c],[9.065,.162,.466,yeso],[9.174,.074,.561,c],[H-.085,.131,.243,c]])band(y,h,d,col)
    band((H+9.211)/2,H-9.218,.063,0xcfa995)
  }else{
    for(let j=0;j<Math.round(W/.156);j++)box(.062+.156*j,7.851,.131,.089,.137,.116,c)
    g.lamp(W*.192,3.262,.296)
    banderola(g,W*.773,3.891,'Coca-Cola','rojo',true)
  }
  for(let i=0;i<=10;i++){
    const x=.166+(W-.332)*i/10
    if(!detalle){
      box(x,8.517,.183,.234,.781,.231,c)
      box(x,9.702,.119,.317,1.034,.142,c)
      box(x,10.14,.177,.397,.107,.217,yeso)
    }else {
      for(const s of lados)panel(x+s*.057,8.544,.302,.033,.602,z)
      if(i>0&&i<10)g.ring(x,8.81,.307,.079,.089,.035,ocre,10)
    }
  }
  for(let j=0;j<5;j++){
    const x=(j+.5)*m, ventanaBaja=j===3, doble=j===1
    const b=ventanaBaja?1.96:doble?1.792:1.234
    const suelo=ventanaBaja?1.083:doble?.329:.115
    if(!detalle) {
      const h=2.933-suelo
      panel(x,h*.5+suelo,.054,b,h,ventanaBaja?0xc4a99d:0x936e61,ventanaBaja?'visillo':'madera')
      frame(x,h*.5+suelo,.109,b,h,j<2?0x81433c:0x6a4740,.055,.091)
      box(x,5.034,.196,1.936,.139,.384,yeso)
      for(const s of lados) {
        const u=x+s*.789
        box(u,4.477,.211,.203,1.006,.251,c)
        box(u,4.884,.297,.292,.183,.34,yeso)
        box(u,4.151,.168,.293,.148,.297,c)
      }
      if(j===4)box(x,3.331,.169,1.951,.581,.271,0xe2c8b7)
    }else {
      if(ventanaBaja)rejas(g,x,1.982,.137,b,1.841,0x4c4036)
      if(j===4)label('ALMACÉN',x,3.386,.313,1.639,.211,0x9a4a45)
      for(const s of lados) {
        const u=x+s*.789
        g.ring(u,4.852,.481,.054,.049,.041,z,10)
        for(const f of lados)panel(u+f*.044,4.488,.342,.026,.504,z)
      }
    }
    ventana(g,detalle,x,6.524,1.146,2.621,nogal,j%2?'visillo':'cristal',.055,2)
    balcon(g,detalle,x,5.127,1.982,yeso,true,.731)
    if(!detalle) {
      box(x,7.829,.207,1.662,.157,.25,c)
      box(x,7.934,.272,1.803,.078,.344,yeso)
    }
  }
}
export const casonasNoviembre={cincoArcos,cincoMensulas}
