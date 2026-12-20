import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const lados=[-1,1], marfil=0xeadfd0, cal=0xf5f1e4, verde=0x1b7e6b, piedra=0xb29774, sombra=0x82684b, claro=0xcfb894
const madera=0x453028, hierro=0x352e2b

function palmeta(g,x,h,d,escala){
  for(const s of lados){
    for(let j=0;j<3;j++) {
      const b=(.17-j*.029)*s*escala
      const y=h+.084*j*escala
      g.quad([x,y,d],[x+b*.37,y+.129*escala,d+.062],[x+b,y+.173*escala,d],[x+b*.72,y+.062*escala,d],j%2?claro:0xbfa07a)
    }
  }
}

function portada(g,detalle) {
  const {W,box,frame,panel,ring,line,arch,label,round}=g, a=W/2
  const bronce=0x725b3c
  if(!detalle) {
    box(a,2.564,.094,4.738,4.876,.162,piedra)
    panel(a,2.199,.185,2.573,3.994,0x3a5243)
    frame(a,2.246,.249,2.681,4.065,claro,.087,.071)
    box(a,4.887,.14,4.861,.157,.339,claro)
    box(a,5.312,.106,2.86,.867,.188,piedra)
    box(a,5.713,.174,2.953,.139,.317,claro)
    box(a,5.992,.048,.824,.413,.094,0x474746)
    for(const s of lados){
      box(a+s*1.598,2.285,.209,.433,4.143,.297,sombra)
      box(a+s*1.598,2.298,.33,.375,4.097,.128,claro)
      for(const [h,b,l] of [[.324,.615,.328],[.671,.542,.173],[3.953,.558,.094],[4.08,.639,.152],[4.219,.756,.118],[4.589,.617,.536],[4.841,.767,.184]]){
        box(a+s*1.597,h,.259,b,l,.372,piedra)
      }
      box(a+s*1.598,5.104,.182,.447,.377,.269,piedra)
    }
    return
  }
  for(const s of lados){
    for(const t of [-.169,-.079,0,.079,.169])panel(a+s*(1.594+t),2.349,.402,.024,3.18,sombra)
    for(const h of [.813,1.146,3.311,3.603,3.891,4.352,4.527,4.671])box(a+s*1.593,h,.389,.426,.079,.144,piedra)
    for(let j=0;j<11;j++){
      const y=.867+j*.333,x=a+s*2.077
      palmeta(g,x,y,.226,1.171)
      line(x,y,x+s*.025,y+.339,.261,.028,sombra)
    }
    for(let k=0;k<3;k++)palmeta(g,a+s*(.558+.334*k),5.024,.217,1.584)
    box(a+s*2.327,2.722,.211,.091,4.116,.153,claro)
    palmeta(g,a+s*1.594,5.125,.292,1.276)
    round(a+s*1.594,5.283,5.553,.206,.169,piedra,.029)
    for(let r=0;r<3;r++)arch(a+s*1.052,3.973,.282,.251+.068*r,.229+.079*r,.033,claro,null,9,.02)
    for(let j=0;j<4;j++)for(const h of [.393,.886,1.583,2.23,2.497,3.163,3.821]){
      const x=a+s*(.105+j*.327)
      ring(x,h,.197,.006,.006,.061,bronce,7)
      panel(x-.021,h+.028,.204,.034,.017,0xa78563)
    }
  }
  panel(a,2.241,.191,.029,3.938,0x1e2823)
  frame(a,5.308,.248,.804,.539,sombra,.033,.063)
  ring(a,5.308,.251,.196,.19,.047,claro)
  palmeta(g,a,5.103,.255,1.042)
  label('JESÚS NAZARENO',a,6.061,.101,.773,.079,cal)
  label('ORURO • BOLIVIA',a,5.927,.102,.743,.063,cal)
}

// Dos huecos reales. Cada vano se cierra encima del arco con un paño
// recortado al intradós, sin un muro de fondo entre las jambas.
function espadaña(g,detalle){
  const {W,box,quad,arch,ring,round,panel}=g, a=W/2, eje=W*.156, R=.781
  if(!detalle) {
    for(const h of [8.827,9.276,10.363])box(a,h,.008,W+.137,.208,.783,verde)
    box(a,9.707,-.011,W-.548,1.322,.626,cal)
    for(const s of lados){
      box(a+s*(a-.195),9.896,-.006,.47,2.634,.831,cal)
      box(a+s*(a-.195),11.232,.013,.589,.146,.986,verde)
      box(a+s*(a-.195),9.301,.015,.586,.208,.973,verde)
      box(a+s*(a-.195),10.364,.038,.579,.212,.933,verde)
      const x=a+s*eje, f=eje+R
      box(a+s*(f+(a-.463-f)/2),11.075,-.045,a-.463-f,1.469,.659,cal)
      arch(x,11.238,.318,R,.689,.107,verde,null,19,.313)
      for(let j=0;j<19;j++){
        const u=j*Math.PI/19,v=(j+1)*Math.PI/19
        const q=t=>[x+Math.cos(t)*R,11.238+Math.sin(t)*.689,.285]
        const p=q(u),r=q(v)
        quad(p,r,[r[0],12.238,.285],[p[0],12.238,.285],cal)
      }
      box(x,11.507,-.029,.073,1,.058,hierro)
      round(x,10.501,10.622,.009,.426,0x896a40,.351)
      round(x,10.61,10.995,.009,.352,0x80603e,.206)
      round(x,10.975,11.116,.009,.206,0xc19253,.053)
      box(a+s*(a-.612),11.851,-.098,.353,1.282,.764,cal)
      box(a+s*(a-.612),12.511,-.084,.572,.203,.879,verde)
    }
    box(a,11.077,-.068,2*eje-R*2,1.457,.697,cal)
    for(const [h,w,c] of [[12.114,W-.678,verde],[12.324,W-.847,cal],[12.522,W-.676,verde]])box(a,h,-.065,w,.239,.937,c)
    for(const s of lados){
      quad([a+s*2.263,12.558,.264],[a,13.964,.264],[a,12.558,.264],[a+s*2.263,12.558,.264],cal)
      const t=g.plano(a+s*2.263,.264,a,.264)
      t.line(0,12.558,t.W,13.942,s*.012,.136,verde)
    }
    box(a,14.293,-.043,.081,1.204,.082,hierro)
    box(a,14.484,-.054,.787,.084,.083,hierro)
    box(a,12.902,.299,.062,.681,.064,hierro)
    box(a,13.011,.302,.424,.061,.076,hierro)
  }else{
    for(let j=-2;j<=2;j++){
      const x=a+j*W*.162
      ring(x,9.827,.326,.221,.217,.064,0xdbd3c0)
      ring(x,9.827,.329,.267,.261,.016,0xbdb69d)
    }
    for(const s of lados){
      const x=a+s*eje
      for(const f of lados)box(x+f*(R+.042),10.852,.306,.105,.844,.137,verde)
      panel(x,10.452,.039,.074,.128,0x3b2c21)
      box(x,11.178,-.021,1.248,.098,.157,0x634431)
    }
  }
}

export function nazareno(g,detalle) {
  const {W,H,box,ring,round,line,quad,panel}=g
  portada(g,detalle)
  espadaña(g,detalle)
  const x=W/2,y=7.348
  if(!detalle) {
    for(const s of lados) box(x+s*(x-.206),4.57,.071,.304,H,.171,cal)
    for(let j=0;j<16;j++){
      const p=t=>[x+Math.cos(t*Math.PI/8)*.828,y+Math.sin(t*Math.PI/8)*.828,.086]
      quad([x,y,.086],p(j),p(j+1),[x,y,.086],[0x453342,0x283f44,0x37384b,0x742b30][Math.floor(j/2)%4])
    }
    ring(x,y,.126,.808,.808,.269,piedra,32)
    // Linterna octogonal en la cubierta.
    round(x,9.274,11.821,-5.578,.935,cal,.935,8)
    round(x,11.743,11.942,-5.578,1.054,verde,1.12,8)
    round(x,11.934,12.322,-5.578,1.143,0xa5533c,.096,16)
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,p=t=>[x+Math.cos(t)*.946,-5.578+Math.sin(t)*.946]
      const cara=g.plano(...p(a),...p(a+Math.PI/4))
      cara.panel(cara.W/2,10.868,.023,.43,1.122,0x344849)
      cara.arch(cara.W/2,11.416,.046,.216,.195,.049,verde,0x344849,9,.025)
    }
  }else {
    for(const [r,c] of [[.821,sombra],[.894,claro],[.967,sombra],[1.056,claro]])ring(x,y,.161,r,r,.028,c,32)
    for(let j=0;j<8;j++) {
      const a=j*Math.PI/4
      line(x+.232*Math.cos(a),y+.232*Math.sin(a),x+.81*Math.cos(a),y+.81*Math.sin(a),.123,.042,0x987340)
    }
    ring(x,y,.123,.221,.224,.044,0x977950,16)
    panel(x,4.305,.333,.169,.246,claro)
  }
}

function arcoReja(g,detalle,x,d,y,b,h,c,ala) {
  const {panel,arch,box,line}=g
  const r=b/2
  if(!detalle) {
    panel(x,y-h/2,d+.023,b,h,0x76615c,'visillo')
    arch(x,y,d+.151,r,r+.176,.125,c,0x3b3332,14,.117)
    for(const s of lados){
      box(x+s*(r+.062),y-h/2,d+.081,.125,h,.147,c)
      if(ala)box(x+s*(r+.062),y,d+.093,.232,.144,.201,c)
    }
    box(x,y-h,d+.076,b+.334,.126,.244,c)
  }else {
    rejas(g,x,y-h/2,d+.119,b,h,hierro)
    for(let i=0;i<=7;i++)line(x,y,x+r*Math.cos(i*Math.PI/7),y+(r+.169)*Math.sin(i*Math.PI/7),d+.118,.023,0x624532)
  }
}
export function naveNazareno(g,detalle){
  const {W,H,band,box}=g
  if(!detalle){
    band(.553,.897,.029,0x8c8070)
    band(H-.173,.239,.337,verde)
    band(H,.162,.448,0x985749)
    for(const s of lados)box(W/2+s*(W/2-.126),H/2,.081,.167,H,.158,verde)
  }
  for(let i=0;i<4;i++)arcoReja(g,detalle,W*(i+.5)/4,.037,3.405,1.166,2.487,verde,true)
}

// El acceso al museo se retranquea. Dos paños de ventanas se separan
// por el marco de madera y las volutas negras del portal.
export function nazaria(g,detalle){
  const {W,H,p,box,band,frame,panel,ring,line,label,arch,plano}=g, d=p.retiro
  const entrada=W*.706
  if(!detalle) {
    for(let j=0;j<5;j++)panel(W*.57*(j+.5)/5,1.969,.024,W*.57/5,3.827,0xe1cdc1,'ladrillo')
    box(.286*W,5.904,.247,.572*W,3.753,.616,cal)
    band(H-.073,.126,.967,0x80593b)
    box(entrada,1.692,.158,2.141,3.197,.299,madera)
    panel(entrada,1.758,.311,1.994,3.03,0xffefc9,'madera')
    frame(entrada,1.714,.373,2.174,3.169,hierro,.221,.241)
    for(const s of lados) {
      const marco=entrada+s*1.226
      box(marco,3.398,.234,.517,.199,.433,hierro)
      box(marco,3.141,.231,.394,.128,.426,0x383431)
      for(const [x,y,r] of [[.822,3.842,.233],[.516,4.349,.191]])ring(entrada+s*x,y,.255,r*.431,r*.431,r*.61,hierro,16)
      for(const [x,y,x1,y1] of [[1.22,3.401,.885,3.958],[.895,3.73,.416,4.012],[.423,4.019,.521,4.35],[.418,4.004,.226,3.619],[.205,3.622,.021,3.475]]){
        line(entrada+s*x,y,entrada+s*x1,y1,.31,.161,hierro)
      }
    }
    for(const [x,u] of [[.268*W,.529*W],[.865*W,.263*W]]){
      box(x,.382,d-.092,u,.587,.191,0xa56d51)
      box(x,.653,d-.105,u,.126,.292,0xeedbc4)
    }
    box(W/2,.131,d/2,W,.065,d,0xbcab96)
    for(let i=0;i<=9;i++){
      const x=.156+(W-.312)*i/9
      box(x,1.251,d,.196,2.293,.196,marfil)
      box(x,2.401,d,.284,.106,.298,cal)
    }
    for(const x of [W*.112,W*.243,W*.384]){
      for(const [y,r,t] of [[1.347,.711,.973],[2.091,.973,.63],[2.437,.63,.009]])g.round(x,y,y+.538,d-.528,r,0x365137,t,8)
    }
    for(const x of [0,W]){
      const lado=plano(x,0,x,d)
      lado.panel(d/2,3.989,.003,d,7.684,cal)
    }
  }else{
    label('MUSEO NAZARIA',entrada+W*.166,3.579,.069,1.614,.127,0x495e76)
    for(let x=.431;x<W-.312;x+=.932)box(x,H-.198,.443,.099,.162,.987,madera)
    for(let x=.569;x<W*.531;x+=1.926)box(x,3.897,.293,.167,.331,.518,cal)
    rejas(g,W/2,1.46,d+.028,W,1.903,hierro)
    for(const s of lados)rejas(g,entrada+s*.503,5.938,.122,.803,1.759,hierro)
  }
  for(let i=0;i<4;i++) {
    const x=W*(.191+i*.105)
    ventana(g,detalle,x,5.917,1.816,2.067,madera,'visillo',.586,3)
    if(!detalle) {
      for(const s of lados)box(x+s*.457,4.473,.604,.781,.432,.119,madera)
    }
    arcoReja(g,detalle,W*(.097+i*.115),.034,2.673,.898,1.69,madera)
  }
  for(const s of lados)ventana(g,detalle,entrada+s*.503,5.938,.798,1.74,madera,'oficina')
  for(const f of [.591,.813,.887])arcoReja(g,detalle,W*f,.026,2.527,.878,1.531,madera)
}
