import {garabato,vano,lados} from './potosiNorteCasas'

// Dos pintadas distintas en los tapiales, a ambos lados de la puerta
// metálica. Retratos, letras y máscaras propios trazados sobre el plano
// del muro. No se emplean imágenes en la textura.
const tinta=0x232434, tiza=0xe6e5df
function ovalo(g,x,y,d,a,b,c,alfa=0,n=14) {
  const p=i=>{
    const u=a*Math.cos(2*Math.PI*i/n),v=b*Math.sin(2*Math.PI*i/n)
    return [x+Math.cos(alfa)*u-Math.sin(alfa)*v,y+Math.sin(alfa)*u+Math.cos(alfa)*v,d]
  }
  for(let i=0;i<n;i+=2)g.quad([x,y,d],p(i),p(i+1),p(i+2),c)
}
function ojos(g,x,y,d,s,r,c) {
  const a=x+r*s
  ovalo(g,a,y,d,r*.857,r*.773,tinta,.29*s)
  ovalo(g,a,y,d+.002,r*.742,r*.564,tiza,.32*s)
  ovalo(g,a,y+.018,d+.004,r*.459,r*.534,tinta)
  ovalo(g,a-.022,y,d+.006,r*.285,r*.299,c)
  ovalo(g,a+.031,y+.048,d+.008,.035,.035,tiza,0,8)
}

function rostros(g,detalle) {
  const {W,quad,line}=g,x=W*.176,y=2.189,nena=W*.485,bicho=W*.913
  const ocaso=0xdcab66, verde=0x369681
  for(const s of lados){
    line(x+.446*s,3.046,x+1.431*s,.707,.026,.153,0xe5d6bb)
    line(x+.593*s,2.971,x+1.297*s,2.204,.027,.074,0xe5d6bb)
    ovalo(g,x+s*.779,2.251,.03,.358,.733,0x979a9d,s*.32)
    ovalo(g,nena+.674*s,2.018,.034,.187,.243,ocaso)
  }
  ovalo(g,x,y+.25,.041,1.12,.909,0x9da5aa)
  ovalo(g,x,y+.359,.045,1.023,.827,tiza)
  ovalo(g,x,1.648,.049,.745,.855,0xc4cccd)
  ovalo(g,x,1.785,.053,.744,.355,tinta)
  ovalo(g,nena,1.036,.032,1.266,.654,0x81c2ba)
  ovalo(g,nena,2.237,.035,.941,1.063,tinta)
  ovalo(g,nena,2.131,.039,.793,.937,0xab683a)
  ovalo(g,nena-.041,2.127,.041,.739,.935,ocaso)
  ovalo(g,nena+.398,1.967,.044,.252,.269,0xf1c78a)
  ovalo(g,nena-.396,1.967,.044,.263,.264,0xf1c78a)
  ovalo(g,bicho,1.834,.038,.901,1.274,0x172e36)
  ovalo(g,bicho,2.089,.046,.853,.958,verde)
  ovalo(g,bicho,1.513,.047,.621,.934,0x133d40,.42)
  ovalo(g,bicho+.141,1.214,.057,.273,.591,0xd5858d,-.535)
  if(!detalle)return
  for(const s of lados){
    ovalo(g,x+.453*s,2.517,.061,.373,.367,tinta,.13*s)
    ovalo(g,x+.453*s,2.514,.062,.07,.072,0x67b4a4)
    line(x+.107*s,1.959,x+.72*s,2.09,.065,.032,tiza)
    line(x+.493*s,1.744,x+.913*s,1.788,.069,.144,tiza)
    line(x+.887*s,1.79,x+1.073*s,1.957,.069,.092,tiza)
    line(x,2.243,x+.085*s,2.126,.068,.082,tinta)
    line(nena+.121*s,2.529,nena+.571*s,2.611,.052,.054,0x422b23)
    ojos(g,nena,2.357,.058,s,.305,0x68566c)
    line(nena+.05*s,2.313,nena+.101*s,1.954,.064,.023,0x50372a)
    ovalo(g,nena+.113*s,1.926,.066,.064,.044,tinta)
    line(nena,1.699,nena+.29*s,1.653,.066,.073,0x744734)
    line(nena,1.56,nena+.223*s,1.635,.071,.038,0x794345)
    for(let j=0;j<4;j++)ovalo(g,nena+s*(.381+j*.07),1.773+(j%2)*.082,.072,.021,.024,0x4b3528,0,6)
    line(nena+.811*s,2.831,nena+.906*s,3.197,.055,.158,s<0?0xe5bc45:0x8ac5b1)
    ovalo(g,nena+.778*s,2.837,.059,.112,.121,tiza)
    ojos(g,bicho,2.908,.072,s,.526,0x529495)
    ovalo(g,bicho+.182*s,2.426,.084,.169,.108,tinta,.44*s)
    line(bicho+.054*s,1.965,bicho+.411*s,2.124,.067,.118,tiza)
  }
  for(let j=-4;j<=4;j++){
    const a=x+j*.114,b=1.759+.043*(j/4)**2
    quad([a-.046,b-.123,.072],[a+.051,b-.123,.072],[a+.046,b+.109,.072],[a-.042,b+.11,.072],tiza)
  }
  line(bicho+.132,1.126,bicho+.31,1.587,.079,.044,0xf4c4b6)
  for(const [f,nombre,b] of [[.338,'Arte',W*.145],[.614,'Suma',W*.118]]){
    const a=f*W
    for(let i=0;i<18;i++){
      const x=a-b/2+i*b/18
      line(x,1.233+.14*Math.sin(.41*i),x+b/18,1.233+.14*Math.sin(.41*(i+1)),.091,.033,0xb1c2cc)
    }
    g.label(nombre,a,1.916,.084,b,.739,0xb8cfdf)
    g.ring(a-b*.391,2.103,.093,.318,.326,.034,0xe6e3eb,16)
  }
  letras(g,W*.685,W*.855,.975,1.906,0x93cec0,0x613f57)
}

// Trazos quebrados con una segunda sombra desplazada.
function letras(g,a,b,y,h,c,sombra) {
  const p=[[0,.84],[.088,.17],[.186,.884],[.283,.125],[.146,.358],[.459,.907],[.323,.054],[.524,.648],[.418,.751],[.648,.864],[.808,.07],[.506,.176],[.766,.554],[.913,.991],[.846,.67],[1,.13],[.907,.074]]
  for(const [offset,d,r,tinta] of [[.104,.032,.267,sombra],[0,.041,.234,0x252733],[0,.043,.208,tiza],[0,.048,.177,c]]){
    for(let j=1;j<p.length;j++){
      const v=i=>[a+p[i][0]*(b-a)+offset,y+p[i][1]*h-offset]
      g.line(...v(j),...v(j-1),d,r*h,tinta)
    }
  }
}

function tapialAroma(g,detalle) {
  const {W,H,p,box,band,panel}=g
  const puerta=p.puerta,azul=p.azul
  if(!detalle){
    band(H-.035,.101,.284,0x984e37)
    for(let j=0;j<W;j+=.198)box(j,H-.046,.143,.088,.087,.434,0xcf7452)
    if(!puerta){
      band(.336,.43,.027,azul?0x738995:0x938779)
      band(.861,.038,.047,0xd4bba1)
    }
  }
  if(puerta){
    vano(g,detalle,W/2,W-.165,H-.206,0x7d5349,'metal',0x934534)
    if(detalle){
      g.frame(W*.677,1.262,.132,.944,2.225,0x784236,.036,.048)
      box(W*.572,1.143,.159,.188,.055,.099,0xbf9276)
    }
    return
  }
  if(!azul)rostros(g,detalle)
  else{
    const x=W*.198
    ovalo(g,x-.361,1.803,.034,1.171,1.113,0x525e63,-.457)
    ovalo(g,x,2.052,.037,.876,1.113,0x1e2d34,-.374)
    ovalo(g,x+.067,1.985,.039,.717,.872,0x97a8ae,-.383)
    ovalo(g,x+.136,2.541,.044,.776,.518,0x334047,-.434)
    letras(g,W*.354,W*.958,.678,2.16,0xb8b9b9,0xac7582)
    if(detalle){
      for(const s of lados){
        const a=x+.247*s+.174
        ovalo(g,a,2.096-.071*s,.056,.122,.084,tiza,-.19)
        ovalo(g,a+.044,2.084-.068*s,.058,.044,.046,tinta)
        g.line(a-.136,2.271-.077*s,a+.138,2.202-.077*s,.059,.042,tinta)
      }
      g.line(x+.278,1.989,x+.392,1.798,.062,.043,0x33424a)
      g.line(x+.342,1.591,x+.016,1.657,.063,.076,tinta)
      g.line(x-.632,2.737,x+.882,2.307,.064,.218,0x27353d)
      g.label('ORURO',W*.169,.783,.079,W*.269,.317,0x527794)
    }
  }
  if(detalle) {
    for(let i=0;i<5;i++) {
      const a=.285+i*W*.19
      garabato(g,a,a+.816,i%2?.639:H-.284,azul?0x517a90:0x3c828b,.083)
    }
    for(let j=0;j<W*2;j++){
      const h=.044+.202*g.r()
      panel(.181+g.r()*(W-.457),.521+.042*g.r(),.103,.063+g.r()*.183,h,0xaca294,'estuco')
    }
  }
}
export const muralesAroma={tapialAroma}
