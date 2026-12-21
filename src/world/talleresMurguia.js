import { cal, lados, hierro, garabato, zocalo } from './potosiNorteCasas'
import { cajaLuz, chapas } from './potosiCasas'
import { calamina } from './rodriguezPiezas'

const tierra=0x99826c, piedra=0xa3937e, oxido=0x88443c, granate=0x73373a
const crema=0xeadcbe, madera=0x6e594b, varilla=0x574e46, tiza=0xf1ede0

// El arco está suspendido por encima de la acera. La chapa curva y
// los tirantes rodean una caja independiente que mira a ambos sentidos.
function cartelCurvo(g,detalle,x){
  const f=g.plano(x,.052,x,3.318)
  const y=5.323, r=1.637
  if(!detalle){
    g.box(x,y+.177,.146,.126,3.792,.119,varilla)
    g.box(x,y+1.985,1.273,.066,.071,2.512,varilla)
    f.arch(r,y,.089,1.202,1.377,.419,0xc0ad8e,null,16,.178)
    f.arch(r,y,-.089,1.202,1.377,.419,0xc0ad8e,null,16,0)
    f.box(r,y+.584,0,1.627,.722,.158,0xbba578)
    return
  }
  const punto=(i,r1,r2)=>[r+r1*Math.cos(i*Math.PI/16),y+r2*Math.sin(i*Math.PI/16)]
  for(const s of lados){
    const d=.119*s
    f.arch(r,y,d,1.19,1.362,.038,varilla,null,16,0)
    f.arch(r,y,d,1.615,1.791,.029,varilla,null,16,0)
    for(let i=0;i<=16;i++)f.line(...punto(i,1.176,1.359),...punto(i,1.623,1.789),d,.031,varilla)
    f.frame(r,y+.584,d,1.634,.722,varilla,.035,.042)
    for(let j=0;j<3;j++)f.panel(r,y+.463+j*.123,d,.923-.162*j,.029,0x8a775c)
    f.line(.095,y+1.538,2.397,y+2.246,d,.047,madera)
    f.line(r+s*.602,y+.928,r+s*.602,y+1.237,d,.025,varilla)
  }
}

function puertaTejas(g,detalle){
  const {W,H,box}=g
  const x=W/2
  // Las tejas cubren la bóveda rebajada y vuelan sobre el portón.
  const curva=(i,d,h=0)=>[i*W,H+.694*Math.sin(i*Math.PI)+h,d]
  if(!detalle){
    for(let i=0;i<20;i++){
      const a=i/20,b=(i+1)/20
      g.quad(curva(a,.061),curva(b,.061),[W*b,H-.073,.061],[W*a,H-.073,.061],0x9d8e76)
      g.quad(curva(a,.213),curva(b,.213),curva(b,-4.86),curva(a,-4.86),0x9e6043)
    }
    box(x,1.787,.043,W-.524,3.39,.086,oxido)
    box(x,3.497,.085,W-.251,.115,.203,tierra)
    for(const s of lados)box(x+s*(x-.133),1.793,.091,.268,3.588,.188,0xae9c84)
  }else{
    const n=Math.round(W/.191)
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){
      const p=(k,d)=>curva((i+.5+.44*Math.cos(k*Math.PI/4))/n,d,.083*Math.sin(k*Math.PI/4)+.016)
      g.quad(p(j,.228),p(j+1,.228),p(j+1,-3.876),p(j,-3.876),0xb97152)
      g.quad(p(j,.227),p(j+1,.227),curva((i+.5)/n,.227,.013),curva((i+.5)/n,.227,.013),madera)
    }
    box(x,1.791,.112,.047,3.376,.043,granate)
    for(const s of lados){
      const u=x+s*(x-.285)
      for(let i=0;i<4;i++){
        const y=.111+.839*i
        g.line(x,y,u,y+.839,.101,.041,0x7c3a33)
        g.line(x,y,u,y,.106,.037,0x773d36)
        box(u,y+.351,.127,.11,.069,.057,granate)
      }
      box(x+s*.091,1.417,.128,.114,.173,.069,varilla)
    }
    g.ring(x-.606,1.515,.133,.276,.276,.037,crema,20)
    g.line(x-.801,1.709,x-.411,1.318,.138,.037,crema)
    g.box(x,3.693,.207,.14,.093,.192,0xc9a454)
    g.box(x,3.826,.101,.052,.24,.182,varilla)
  }
  cartelCurvo(g,detalle,W-.056)
}

function tapiaBandera(g,detalle){
  const {W,H,box}=g
  const x=.45*W
  if(!detalle){
    zocalo(g,1.011,piedra)
    g.band(H-.11,.142,.172,tierra)
    box(x,1.846,.052,1.329,1.572,.094,0x673833)
    box(x,1.074,.111,1.472,.103,.209,0xad9578)
    const asta=g.plano(W-.17,.052,W-.17,1.487)
    asta.line(0,H-.478,1.329,H+.592,0,.046,hierro)
    asta.flag(.492,H-.116,.038,.778,.641,[0xa6222c,0xf8bf1a,0x448340])
    return
  }
  for(let j=0;j<8;j++)box(x-.614+j*.174,1.866,.174,.029,1.568,.031,varilla)
  for(const y of [1.162,1.648,2.106,2.516])box(x,y,.161,1.353,.035,.042,varilla)
  garabato(g,2.699,W-.124,1.716,0x486067,.035)
  garabato(g,.117,W-.196,.659,0x624940,.039)
}

function cortinasRojas(g,detalle){
  const {W,H,panel,box}=g
  const x=.554*W,b=3.471,a=.238*W
  calamina(g,detalle,0x766355,0x655143,3.36,.394,.193)
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,0xc1af97,'estuco',4.382,3.67)
    zocalo(g,.937,0xae9981,'piedra',.028)
    box(x,1.89,.049,b,3.604,.081,granate)
    box(x,3.721,.086,b+.131,.123,.161,0xdad1ba)
    box(a,1.385,.064,1.235,2.195,.117,0x703731)
    box(a,.233,.16,1.413,.243,.311,piedra)
    for(const s of lados)box(a+s*.65,1.417,.103,.073,2.271,.182,0xdcceb9)
    return
  }
  for(let i=0;i<39;i++){
    const u=x-b/2+(i+.5)*b/39
    box(u,2.515,.112,.036,2.243,.053,[0x8c413b,0x964a3e,0x72262e][i%3])
    if(i%3===1)panel(u,2.092+.832*g.r(),.152,.022,.511*g.r(),0xa79480)
  }
  for(const y of [1.388,2.432,3.51])box(x,y,.121,b,.048,.052,0x74312c)
  for(let i=1;i<6;i++)box(x+(i-3)*b/6,1.898,.139,.04,3.53,.039,0x652d2a)
  for(const y of [.864,1.885])g.frame(a,y,.174,1.003,.863,varilla,.037,.037)
  box(a+.511,1.207,.188,.119,.053,.11,piedra)
  garabato(g,1.172,a-.867,1.157,0x806d59,.044)
  garabato(g,x+2.51,W-.873,.866,0x796352,.042)
  for(let j=0;j<59;j++){
    const u=g.r()*W
    panel(u,H-.37-g.r()*.331,.026,.043+g.r()*.162,.051,0xae9980)
  }
}

// El solar se ve por encima del cerramiento. Dejar el aire entre los
// soportes y los faldones evita un prisma macizo detrás de la calamina.
function obraChapas(g,detalle){
  const {W,H,box,panel,quad}=g
  const a=3.478
  chapas(g,detalle,a,W,H,.119)
  if(!detalle){
    box(a/2,1.883,.041,a,3.676,.114,0xcccbc0)
    box(a/2,3.767,.094,a+.106,.121,.214,0x796e60)
    box(a+.117,1.971,.019,.252,3.94,.276,tierra)
    box(W/2,.078,-5.286,W,.148,10.688,0x927963)
    box(W/2,2.391,-9.96,W,4.798,.286,tierra)
    box(.077,2.214,-4.607,.155,4.427,9.645,piedra)
    const p=(u,d)=>[W-u,3.538+Math.min(d,10.954-d)*.264,-d]
    for(const u of [0,3.139,6.269])box(W-u-.09,1.952,-1.364,.17,3.895,.181,madera)
    quad(p(0,1.046),p(6.371,1.046),p(6.371,5.477),p(0,5.477),0x967b5b)
    quad(p(0,5.477),p(6.371,5.477),p(6.371,9.978),p(0,9.978),0x89694f)
    return
  }
  for(let j=0;j<19;j++)box((j+.5)*a/19,1.909,.115,.026,3.529,.042,0xa5a397)
  for(const y of [1.298,2.893])box(a/2,y,.119,a,.036,.039,0x9d9284)
  for(const s of lados)box(a*.5+s*.11,1.295,.154,.126,.19,.068,hierro)
  for(const [f,n] of [[.272,2],[.412,5],[.729,4],[.907,2]])for(let i=0;i<n;i++){
    panel(f*W+i*.362,1.714+g.r()*.284,.16+g.r()*.011,.431,.63+g.r()*.216,cal,'afiches')
  }
  for(let j=0;j<6;j++){
    const f=g.plano(W-6.309+j*1.233,-.778,W-6.309+j*1.233,-5.574)
    f.line(.27,3.814,4.726,4.996,.071,.106,madera)
    f.line(.431,3.592,4.726,4.364,.077,.121,madera)
    f.line(.912,3.669,3.038,4.572,.074,.066,madera)
  }
}

// La otra clave fechada en 1892 está en la acera opuesta al restaurante.
// El medio sol, las dos hojas de tabla y el alero son piezas separadas.
function portadaBlanca(g,detalle){
  const {W,H,box,panel}=g
  const x=1.823,b=2.747,y=2.783
  calamina(g,detalle,0x90857a,0x796f5f,3.468,1.083,.478)
  if(!detalle){
    g.band(H-.287,.363,.061,0xd6ba82)
    zocalo(g,.617,0xbba98f)
    box(x,1.469,.052,b,2.662,.103,0xe2dccc)
    g.arch(x,y,.252,b*.5,.577,.295,0xd2ae96,0x44383a)
    box(x,3.488,.237,.428,.306,.12,0xdbc4a2)
    for(const s of lados)box(x+s*(b*.5+.143),1.433,.13,.281,2.7,.238,0xd4b6a1)
    const p=(u,t,r=0)=>[u,H+1.083*t+r,.478-3.468*t]
    for(const [a,c,k] of [[.118,.605,0x977c69],[.605,.856,0xb1aba2],[.856,.997,0x858887]])
      g.quad(p(W*a,0,.011),p(W*c,0,.011),p(W*c,1,.011),p(W*a,1,.011),k)
    g.quad(p(W*.391,.461,.018),p(W*.537,.461,.018),p(W*.537,1,.018),p(W*.391,1,.018),0xd4c6ad)
  }else{
    for(let i=1;i<15;i++){
      const u=x+(i/15-.5)*b
      box(u,1.474,.109,.013,2.642,.022,0xbcb2a4)
      const a=i*Math.PI/15
      g.line(x,y,x+Math.cos(a)*b/2,y+Math.sin(a)*.58,.204,.029,crema)
      for(let j=0;j<4;j++)panel(u+.056*g.r(),.144+.731*g.r(),.119,.028,.102*g.r(),0xbdafa3)
    }
    g.arch(x,y,.223,.262,.206,.034,tiza,tiza,10,.016)
    box(x,1.47,.126,.057,2.667,.038,0xa2978b)
    box(x+.239,1.357,.147,.116,.067,.074,varilla)
    for(const s of lados)for(let j=0;j<3;j++)box(x+s*(b/2+.146),y-.106+j*.061,.169,.368+.086*j,.063,.326,0xbc967c)
    g.label('1892',x,3.495,.308,.309,.122,madera)
    cajaLuz(g,3.995,1.263)
    garabato(g,W-2.357,W-.249,1.129,0x617065,.032)
  }
  for(const [u,c] of [[.461,1.582],[.76,1.299]]){
    const a=u*W
    if(!detalle){
      box(a,1.482,.071,c,2.689,.139,0xf1eadc)
      g.frame(a,1.482,.274,c,2.689,0xd3b6a0,.222,.268)
      panel(a,2.13,.151,c-.139,1.213,0xdfdfcd,'visillo')
      box(a,.152,.156,c+.295,.131,.355,piedra)
    }else{
      box(a,1.463,.177,.049,2.55,.052,piedra)
      for(let j=0;j<=6;j++)box(a+c*(j/6-.5),2.105,.221,.024,1.447,.028,varilla)
      for(let j=0;j<=4;j++)box(a,1.423+j*.311,.219,c,.024,.026,hierro)
      for(const s of lados)g.frame(a+s*c*.237,.81,.214,c*.359,.913,0xc0b2a0,.049,.074)
    }
  }
}

export const talleresMurguia={tapiaBandera,puertaTejas,cortinasRojas,obraChapas,portadaBlanca}
