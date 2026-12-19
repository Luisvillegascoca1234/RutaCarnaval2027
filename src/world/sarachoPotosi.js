import {ventana, alero} from './carpinteria'
import {plantaBaja,banderola} from './localesCentro'
import {rejas} from './edificiosPagador'

const vino=0x914139,cal=0xf3ead7,gris=0x969487,negro=0x393537,ladrillo=0xa85837,rojo=0xc23930
const lados=[-1,1]

// Costado del Saracho hacia Montesinos. La última crujía antes de
// Potosí está cerrada, las rejas y los antepechos continúan hasta el ochavo.
function aulasSaracho(g,detalle){
  const {W,H,p,box,band,panel,frame}=g
  const frente=p.calle==='MONTESINOS'
  const n=frente?8:p.ochava?0:1
  if(!detalle){
    band(H-.123,.192,.417,0x8b8983)
    band(.243,.31,.036,0xb05846)
    for(let j=0;j<Math.ceil(W/4.7);j++){
      const x=W*(j+.367)/Math.ceil(W/4.7)
      if(j%3!==1) {
        panel(x,.928, .047,1.219,.876,0x73ae9c,'afiches')
        panel(x-.171,1.221,.057,.706,.783,0x78b2a7,'afiches')
      }
    }
  }
  if(detalle)for(let j=0;j<W/2.317-1;j++) {
    const x=.793+j*2.312
    for(let k=0;k<9;k++){
      const a=x+k*.233,y=.635+g.r()*.427
      g.line(a,y,a+.109,1.623-g.r()*.378,.064,.023,0x635e56)
      g.line(a+.109,1.623-g.r()*.378,a+.213,y+.103,.064,.023,0x777067)
      if(k%4===0)g.ring(a+.18,.937,.067,.118,.212,.022,0x564c47,7)
    }
  }
  if(!n)return
  const w=frente?W/n:W*.447
  for(let i=0;i<n;i++){
    const x=(i+.5)*w
    for(const y of [3.197,6.173]){
      const h=y<5?1.691:1.279,b=w-.361
      ventana(g,detalle,x,y,b,h,vino,'oficina',.041,6)
      if(!detalle) {
        box(x,y-h/2-.056,.119,b+.144,.125,.222,vino)
      }else {
        frame(x,y,.182,b,h,negro,.065,.1)
        for(let j=0;j<3;j++)panel(x,y+(j-1)*h*.25,.186,b,.033,negro)
        if(y<5)g.grille(x,y,.191,b,h,.37,negro)
      }
    }
  }
}

// Volumen en obra visible en agosto de 2015. En las vigas caladas no
// debe aparecer el relleno opaco que se usa en los demás edificios.
function obraSaracho(g,detalle) {
  const {W,H,box,panel,band,frame,r}=g
  const n=Math.round(W/1.035)
  if(!detalle) {
    for(let j=0;j<7;j++){
      const x=W*(j+.5)/7
      panel(x,1.968,.018,W/7,3.791,0x514d49,'oficina')
      box(x,1.936,.253,.653,3.841,.644,0xb5ab9a)
    }
    const muro=0xc7c0b5
    band(5.773,4.218,.688,muro)
    for(const y of [3.799,6.644,6.993,7.781])band(y,.049,.083,0x928d87,.623)
    for(const s of lados) {
      const x=W*(.5+s*.393)
      box(x,7.183,.148,W*.203,6.825,.731,0xbeb7ab)
      box(x,7.117,.364,W*.172,6.574,.615,muro)
      frame(x,7.115,.688,W*.151,5.951,0xaea899,.052,.062)
    }
    box(W*.487,7.935,.337,W*.582,.391,.87,0xbcb5a9)
    for(const y of [9.261,H-.184])box(W*.5,y,.23,W*.655,.358,.468,cal)
    for(let i=0;i<7;i++){
      const x=W*(.211+i*.096)
      box(x,9.374,.256,.329,2.432,.567,cal)
      box(x,10.362,-3.726,.317,.363,7.85,cal)
    }
    for(let i=0;i<5;i++) {
      const b=W*(.25+.12*i),alto=1+1.136*Math.abs(i-2)*.5
      box(b,7.86+alto/2,.511,W*.054,alto,.357,0xb7aea4)
    }
    box(W*.5,7.665,-6.333,W,.274,13.182,0xbfb9a7)
    box(W*.5,4.013,-10.781,W,7.688,.331,0xbcb2a8)
    for(const s of lados)box(W*(.5+s*.496),4.06,-5.39,.189,7.632,10.981,0xc2b6a9)
  }
  for(let i=0;i<n;i++){
    const a=W*(i+.5)/n,b=W/n,h=2.661+.511*r(),d=.212+.014*(i%3)
    if(!detalle){
      const c=i%19===8?0xb87d62:i%6===4?0xb6ac94:0xcecebc
      panel(a,h*.5+.053,d,b+.014,h,c,'metal')
      box(a,h+.047,d-.038,b,.049,.124,0x797a79)
    }else{
      if(i%3===0)panel(a-.064,1.891,d+.027,b*.79,.868,0xb4aea6,'afiches')
      for(let j=0;j<4;j++)panel(a+(r()-.5)*b,1.678+r()*.793,d+.038,.088,.129,0xbbb39f)
    }
  }
}

function esquinaFranja(g,detalle){
  const {W,p,H,box,panel,band}=g
  if(!detalle){
    band(.582,.903,.053,rojo)
    band(1.23,.163,.045,rojo)
    band(3.484,.166,.576,0xb6a897)
    band(H-.135,.194,.769,ladrillo)
    const n=Math.ceil(W/2.924)
    for(let i=0;i<n;i++){
      const b=W/n
      box((i+.5)*b,5.367,.248,b,3.596,.525,0x975e47)
      for(let j=0;j<2;j++)panel((i+.5)*b,4.446+1.81*j,.521,b,1.812,0xe6cfb8,'ladrillo')
      box(i*b+.342,3.256,.207,.145,.327,.423,0x9a8d80)
    }
  }
  const m=p.ochava?1:3
  for(let j=0;j<m;j++) {
    const x=W*(j+.5)/m
    ventana(g,detalle,x,5.918,W/m-.39,1.959,0x7c4136,'cortina',.562,5)
    if(p.ochava||!j&&p.calle==='POTOSÍ') {
      if(!detalle)panel(x,1.643,.088,2.643,2.971,0xb8846b,'madera')
      else {
        g.frame(x,1.633,.174,2.644,2.937,0x63382c,.077)
        if(p.ochava){
          box(x,3.073,.291,2.804,.581,.143,rojo)
          g.label('Coca-Cola',x,3.066,.379,1.903,.349,cal)
        }
      }
    }else{
      ventana(g,detalle,x,2.251,1.631,1.414,0x663a33,'visillo',.084,2)
      if(detalle)rejas(g,x,2.255,.201,1.61,1.425,negro)
    }
  }
}

function siembra(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  const n=p.ochava?1:p.calle==='POTOSÍ'?3:4
  if(!detalle){
    panel(W/2,1.836,.019,W,3.453,0xe4ceaa,'cemento')
    for(const y of [3.411,6.715,H-.427])band(y,.32,.535,0x936445)
    band(H-.124,.139,.627,0xf3e1c1)
    for(let y=3.958;y<H-.764;y+=.744)band(y,.041,.456,cal)
    box(W/2,6.841,.177,W,6.645,.493,0xeca971)
  }
  const b=W/n
  for(let j=0;j<n;j++){
    const x=b*(j+.5)
    for(const y of [5.102,8.487]) {
      ventana(g,detalle,x,y,b-.795,1.693,0x88593f,'oficina',.481,4)
      if(detalle&&y<6)rejas(g,x,y,.596,b-.816,1.667,0x847260)
    }
    if(p.ochava||j%2===1){
      if(!detalle)panel(x,1.547,.06,p.ochava?2.68:1.742,2.801,0x966e50,'madera')
    }else{
      ventana(g,detalle,x,1.946,2.161,1.456,0x925538,'visillo',.045,3)
      if(detalle)rejas(g,x,1.951,.209,2.151,1.437)
    }
  }
  if(detalle&&p.ochava){
    box(W/2,3.571,.809,W*.805,1.163,.156,cal)
    label('la siembra',W/2,3.383,.904,W*.741,.313,0x334d87)
    for(const s of lados) {
      g.ring(W/2+s*.228,3.907,.907,.141,.038,.063,0x34528a)
      g.line(W/2,3.712,W/2+s*.197,3.909,.907,.058,0x46715d)
    }
  }
}
function pegatinas(g,detalle){
  const {W,panel,box,label}=g,x=W*.387,b=W*.483
  plantaBaja(g,detalle)
  alero(g,detalle)
  if(!detalle) {
    box(x,2.376,.209,b,2.774,.054,0xf0e6cb)
    g.frame(x,2.376,.267,b,2.774,0x82584d,.072)
  }else {
    label('PEGATINAS',x,1.743,.244,b*.954,.491,0x305983)
    label('R A C I N G',x+.399,1.323,.248,b*.639,.206,0xa44b32)
    g.quad([x-b*.416,2.421,.246],[x-b*.14,3.346,.246],[x+b*.243,3.262,.246],[x+b*.394,2.376,.246],0x758da2)
    panel(x,2.509,.255,b*.833,.406,0x526777)
    for(const s of lados){
      panel(x+s*.257*b,2.617,.266,b*.194,.106,0xdcc78a)
      g.ring(x+s*.269*b,2.292,.269,.222,.227,.114,negro)
    }
  }
}
export const sarachoPotosi={aulasSaracho,obraSaracho,esquinaFranja,siembra,pegatinas}
