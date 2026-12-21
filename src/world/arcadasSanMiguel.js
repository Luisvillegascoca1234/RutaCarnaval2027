import { garabato,lados } from './potosiNorteCasas'

const cal=0xe8dcc2, arenisca=0xb99b7a, carbon=0x242622
const sombra=0x845e46, junta=0x88715c, hilada=0xb58265

// Dovelas de ladrillo, clave de sección trapezoidal tras el enlucido.
function rosca(g,x,y,r,d,visto){
  const punto=(a,t)=>[x+Math.cos(a)*(r+t),y+Math.sin(a)*(r+t),d]
  if(visto){
    for(let i=0;i<15;i++){
      const a=i*Math.PI/15,b=a+.187
      g.quad(punto(a,0),punto(b,0),punto(b,.188),punto(a,.188),i%3?hilada:0xab795d)
    }
  }else{
    g.quad([x-.061,y+r-.016,d],[x+.061,y+r-.016,d],[x+.109,y+r+.249,d],[x-.109,y+r+.249,d],arenisca)
  }
}

function arcadasSanMiguel(g,detalle){
  const {W,H,p,box,panel}=g
  const b=W/p.vanos, c=p.visto?junta:cal, h=3.033, r=.481
  if(!detalle){
    box(W/2,H/2,-.122,W,H,.266,p.color)
    g.mosaico(W/2,H/2,.016,W,H,p.visto?0xf5e2d7:p.color,p.visto?'ladrillo':'estuco',2.386,2.324)
    for(const y of [3.808,H-.038])g.band(y,.118,.207,c)
    g.band(.273,.339,.068,p.visto?junta:0xc59e85)
    for(let j=0;j<p.vanos;j++)box(j*b+.013,H/2,.081,.19,H,.179,p.visto?0x9e876e:cal)
  }
  for(let i=0;i<p.vanos;i++){
    const x=(i+.5)*b
    if(!detalle){
      for(const s of lados)box(x+s*(r+.089),h/2,.138,.176,h,.196,c)
      g.arch(x,h,.234,r,r,.179,c,null,12,.205)
      if(!p.visto)box(x,h-.021,.13,r*2+.023,.119,.16,c)
    }else{
      rosca(g,x,h,r,.243,p.visto)
      if(p.visto){
        for(const s of lados)for(let j=0;j<19;j++)panel(x+s*(r+.089),.222+j*.151,.244,.174,.132,j%3?hilada:0xa7765c)
      }else{
        for(const s of lados)box(x+s*(r+.079),h/2,.249,.147,h,.039,cal)
        if(i===2)garabato(g,x-.405,x+.328,1.367,0xb87e70,.039)
      }
    }
  }
}

// Pequeño mosaico de San Miguel. Las teselas del marco, la túnica,
// las alas y el asta se dibujan en el plano del tímpano.
function mosaico(g,x,y){
  const {panel,ring,line,quad}=g
  const azul=0x355880,ocre=0xebbe72,verde=0x78b6b1
  const punto=(a,b)=>[x+a,y+b,.227]
  const trazo=(a,b,c,d,h,tono)=>line(x+a,y+b,x+c,y+d,.252,h,tono)
  panel(x,y-.037,.191,.989,1.232,azul)
  panel(x,y+.008,.198,.846,1.127,verde)
  g.arch(x,y+.546,.208,.424,.431,.073,azul,verde,18,.011)
  for(const s of lados){
    for(let j=0;j<=10;j++)panel(x+s*.457,y-.58+j*.113,.218,.034,.062,ocre)
    quad(punto(.029*s,.547),punto(.251*s,.787),punto(.368*s,.43),punto(.115*s,.189),0x456773)
    for(let i=0;i<5;i++)trazo(.081*s,.361+i*.03,(.346-.017*i)*s,.328+i*.091,.032,i%2?cal:ocre)
    trazo(.079*s,.098,.135*s,-.284,.07,0xac7746)
    trazo(.135*s,-.284,.18*s,-.333,.068,0x743f29)
  }
  trazo(-.369,-.464,-.015,-.368,.116,0x776544)
  trazo(-.019,-.367,.374,-.451,.102,0x82763f)
  ring(x,y+.644,.253,.111,.115,.019,ocre)
  ring(x,y+.613,.254,0,0,.089,0x995234)
  trazo(-.012,.581,-.023,.673,.084,0xf3ce8d)
  trazo(-.184,.337,-.299,.118,.098,0xb43e36)
  trazo(-.299,.118,-.374,.21,.092,0xb04b38)
  trazo(.062,.499,.203,.294,.077,0xb0653a)
  trazo(.195,.286,.307,.439,.059,ocre)
  trazo(-.074,.475,-.207,.396,.081,0xd99567)
  trazo(-.19,.397,-.17,.648,.068,ocre)
  panel(x,y+.361,.271,.249,.299,0xce6951)
  line(x-.119,y+.482,x+.107,y+.231,.276,.041,cal)
  quad([x-.115,y+.217,.28],[x+.115,y+.217,.28],[x+.183,y+.024,.28],[x-.174,y+.024,.28],0x273e4b)
  line(x-.302,y+.88,x+.234,y-.375,.293,.022,0x51382d)
  for(let i=0;i<13;i++)panel(x+(i-6)*.072,y-.592,.227,.057,.029,i%3?ocre:cal)
}

function portonSanMiguel(g,detalle){
  const {W,box,panel}=g
  const h=4.48, b=W-.856, x=W/2, r=b/2
  if(!detalle){
    box(x,(h+3.221)/2,-.072,b,h-3.221,.327,g.p.color)
    // La vuelta del arco exterior también se ve de canto desde la acera.
    g.arch(x,h,.117,r-.132,1.477,.132,cal,g.p.color,24,.046)
    g.arch(x,h,.097,r-.002,1.606,.038,cal,null,24,.34)
    g.arch(x,h,.188,1.032,1.296,.107,cal,g.p.color,24,.076)
    for(const s of lados){
      box(x+s*(r+.207),2.491,.034,.428,4.982,.524,cal)
      box(x+s*1.438,h,.137,.669,.127,.127,cal)
    }
    panel(x,1.702,.038,b,3.214,carbon,'metal')
    box(x,1.736,.169,.086,3.391,.126,carbon)
    panel(x,4.421,.141,1.053,1.341,0x537a82)
  }else{
    g.quad([x-.085,5.713,.201],[x+.085,5.713,.201],[x+.126,6.119,.201],[x-.126,6.119,.201],0xb29c7d)
    mosaico(g,x,4.428)
    for(const s of lados){
      const a=x+s*b/4
      for(let j=0;j<9;j++){
        const t=x+s*(j+.5)*b/18
        box(t,1.732,.116,.037,3.203,.048,0x3e4037)
        panel(t,3.379,.147,.021,.114,carbon)
        panel(t,2.502,.152,.069,.055,0x806e45)
      }
      for(const y of [.279,.554,1.076,2.491,2.987,3.162])box(a,y,.143,b/2-.062,.042,.053,carbon)
      for(let j=0;j<3;j++)g.ring(x+s*(j+.5)*b/6,1.572,.157,.192,.334,.018,0x393934,8)
      box(x+s*.213,1.351,.192,.177,.051,.123,0xab8656)
    }
  }
}

// El bloque en obra es hueco tras el primer paño. El marco de hormigón
// del patio se reconoce desde arriba, entre la tapia y la nave.
function ladrilloFrenteAlParque(g,detalle){
  const {W,H,box,panel}=g
  const h=3.122, hormigon=0x9c9082
  if(!detalle){
    box(W/2,h/2,-.66,W,h,.204,hilada)
    box(W/2,(H+h)/2,-.112,W,H-h,.232,0xb2593f)
    g.mosaico(W/2,(H+h)/2,.014,W,H-h,0xffe1cc,'ladrillo',2.153,2.169)
    g.mosaico(W/2,h/2,-.541,W,h,0xe7d4c7,'ladrillo',2.327,2.189)
    box(W/2,h,-3.351,W,.284,6.738,hormigon)
    for(const d of [.04,-6.457,-11.643]){
      for(const f of [.023,.673,.983])box(W*f,H/2,d-.18,.254,H,.282,hormigon)
      box(W/2,H-.091,d-.136,W,.182,.26,hormigon)
    }
    for(const f of [.023,.673,.983])box(W*f,H-.117,-5.927,.224,.214,11.669,hormigon)
    panel(W*.841,1.37,-.502,2.396,2.486,0x918b84,'cochera')
    panel(W*.218,1.824,-.508,2.008,1.217,0x827067,'madera')
  }else{
    garabato(g,W*.737,W*.944,1.422,0x424446,-.485)
    for(let j=0;j<7;j++)box(W*.979,1.424,-.212-j*.226,.194,2.826,.143,0x726752)
  }
}

function lienzoDeLaCuesta(g,detalle){
  const {W,H,box,panel}=g
  const piedra=0x9f8974
  if(!detalle){
    box(W/2,H/2,-.151,W,H,.341,g.p.color)
    g.mosaico(W/2,H/2,.028,W,H,0xe0d7cd,'ladrillo',2.277,2.201)
    g.band(H-.215,.433,.136,piedra)
    g.band(.403,.617,.112,0xb2967e)
    for(const f of [0,.228,.467,.739,.991])box(f*W,1.871,.086,.267,3.731,.127,piedra)
    for(const x of [.115,.343,.668].map(f=>W*f)){
      panel(x,2.181,.054,1.853,2.14,sombra)
      g.mosaico(x,2.175,.064,1.596,1.897,0xffcbbb,'ladrillo',2.251,2.106)
      g.frame(x,2.175,.125,1.638,1.96,piedra,.119,.091)
    }
    g.mosaico(W*.853,1.688,.053,W*.218,2.682,0xb8897a,'estuco',3.088,3.129)
  }else{
    for(let j=0;j<4;j++){
      const x=(.19+j*.241)*W
      for(const s of lados)box(x+s*.114,4.341,-.068,.042,1.522,.041,0x604c39)
    }
    for(const f of [.193,.421,.535,.719])garabato(g,f*W,f*W+1.703,1.316,0x734c46,.176)
    g.line(W*.475,.818,W*.531,2.341,.181,.141,0x884866)
    g.line(W*.531,2.341,W*.55,1.199,.181,.149,0x884866)
  }
}

export const tapiasDeSanMiguel={ arcadasSanMiguel,portonSanMiguel,ladrilloFrenteAlParque,lienzoDeLaCuesta }
