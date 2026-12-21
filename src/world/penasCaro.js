import { puertaVieja } from './octubreNortePiezas'
import { cal, garabato, hierro, lados } from './potosiNorteCasas'
import { colgante } from './potosiCasas'

const ladrillo=0xba6952, granito=0xd6bdaa, granate=0x87342e, reja=0x893a30
const sillar=0xafa18d, paja=0xeac698, ocre=0xb17747, carmin=0xc44d2c

// Mirador de montantes alternos. La última planta retrocede y deja
// terraza encima de la vidriera, con una segunda faja de ladrillo.
function miradorDelBazar(g,detalle){
  const {W,H,box,panel,r}=g
  const x=W*.579
  puertaVieja(g,detalle,W*.155,1.016,2.798,granate,.051)
  puertaVieja(g,detalle,x,1.342,2.798,granate,.051)
  if(!detalle){
    g.mosaico(W/2,1.679,.016,W,3.361,granito,'piedra',2.748,1.992)
    box(W/2,4.974,.421,W,3.443,.852,granate)
    box(W/2,H-.085,.42,W+.108,.169,1.503,cal)
    g.band(7.271,.152,.418,cal)
    for(const [h,d] of [[3.721,.865],[7.153,.157]]){
      box(W/2,h,.436,W,.821,.87,granito)
      g.mosaico(W/2,h,.881,W,.607,0xb16a64,'ladrillo',1.416,.756)
      for(const s of lados){
        const t=g.plano(s<0?0:W,0,s<0?0:W,d+.012)
        t.panel(t.W/2,h,-s*.018,t.W,.61,0xb16a64,'ladrillo')
        box(W/2,h+s*.37,.446,W+.053,.136,.91,cal)
      }
    }
    panel(W/2,5.419,.868,W-.119,2.565,0xf4f0e6,'visillo')
    panel(W/2,8.36,.027,W-.61,1.529,0xc9b8ab,'cortina')
  }else{
    for(let j=0;j<173;j++){
      const a=r()*W, y=.19+r()*3.061
      panel(a,y,.026,.012+r()*.032,.015+r()*.02,j%4?0x866351:0x4e3831)
    }
    for(let j=0;j<=9;j++){
      const a=.051+(W-.102)*j/9
      box(a,5.426,.897,.037,2.579,.052,granate)
      if(j<9)box(a+W/18,4.429+(j%2)*1.306,.897,W/9,.051,.049,granate)
    }
    g.railing(W/2,7.507,.806,W,.521,granate)
    for(const s of lados){
      const t=g.plano(s<0?0:W,0,s<0?0:W,.862)
      t.panel(.431,5.417,-s*.019,.786,2.542,0xd7cdc0,'visillo')
      t.railing(.429,7.507,0,.856,.521,granate)
    }
    for(const y of [4.166,6.412,6.672])box(W/2,y,.903,W,.051,.073,granate)
  }
  for(const s of lados){
    const a=x+W*.224*s
    if(!detalle){
      panel(a,1.425,.061,1.073,2.213,0xfbedca,'abarrotes')
      box(a,2.707,.068,1.144,.48,.119,granate)
    }else{
      g.frame(a,1.579,.149,1.067,2.702,granate,.078,.113)
      for(let j=0;j<3;j++)box(a,2.596+j*.106,.137,.976,.047,.043,0x9b4e3c)
      for(let j=0;j<17;j++){
        const b=a+.416*(r()*2-1), h=.492+1.376*r()
        g.ring(b,h,.086+r()*.037,.001,.001,.048+.079*r(),[cal,0xd9746e,0xd59642,0x6f98b3,0x923635][j%5],7)
      }
    }
  }
}

// El solar es más bajo que el restaurante y se ve el fondo entre los
// hierros. La chapa corta solo cubre el acceso de tablas junto a Viva.
function patioDePenas(g,detalle){
  const {W,box,panel}=g
  const corte=.679*W
  puertaVieja(g,detalle,.856*W,.821,2.144,0x834332,.078,4)
  if(!detalle){
    box(W/2,.124,-3.163,W,.168,6.332,0x927a6a)
    box(W/2,1.689,-6.168,W,3.382,.212,ladrillo)
    g.mosaico(W/2,1.681,-6.052,W,3.351,0xedb08b,'ladrillo',2.381,1.119)
    box(W*.84,1.483,-.158,W*.32,2.966,.316,ladrillo)
    panel(W*.84,1.493,.016,W*.32,2.93,0xe6be9d,'ladrillo')
    for(const f of [.025,.668,.978])box(W*f,1.496,.011,.164,2.993,.213,sillar)
    for(let i=0;i<=14;i++)box(.114+(corte-.214)*i/14,1.401,.038,.038,2.629,.048,reja)
    for(const y of [.169,1.171,2.576])box(corte/2,y,.058,corte,.056,.062,reja)
    box(.837*W,2.677,.391,W*.325,.066,.963,0xae8c7b,.479)
  }else{
    for(let i=0;i<=8;i++)box(W*(.688+i*.038),2.73,.392,.033,.046,.956,0xb8a290,.479)
    box(corte*.49,1.406,.074,.087,2.621,.091,reja)
    box(corte*.481,1.086,.117,.277,.046,.055,0xbd9346)
    for(let j=0;j<5;j++)box(W*.466,1.161,-3.617-j*.263,2.291,2.231,.046,0x984627)
    for(const y of [2.759,2.816])box(W*.344,y,.027,W*.668,.019,.022,hierro)
    for(let j=0;j<4;j++)box(.492+j*.691,2.683,.017,.025,.497,.032,hierro)
  }
}

function vidrieraPlegada(g,detalle){
  const {W,box,quad,H}=g
  const vertices=[[0,.808],[.096,1.186],[.244,1.186],[.346,.861],[.456,1.142],
    [.652,1.142],[.741,.856],[.85,1.128],[.943,1.128],[1,.803]]
  if(!detalle)box(W*.5,(3.537+H)/2,.279,W,H-3.537,.569,paja)
  for(let i=1;i<vertices.length;i++){
    const [a,d]=vertices[i-1],[b,e]=vertices[i]
    const t=g.plano(a*W,d,b*W,e)
    if(!detalle){
      t.panel(t.W/2,(H+3.431)/2,0,t.W,H-3.431,paja)
      for(const y of [3.431,H])quad([a*W,y,d],[b*W,y,e],[b*W,y,0],[a*W,y,0],y===H?ocre:sillar)
      for(const y of [3.477,4.329,6.051,7.294,9.088,H-.098])t.band(y,.067,.054,ocre)
    }
    for(const [y,k] of [[5.197,0],[8.201,1]]){
      if(!detalle)t.panel(t.W/2,y,.014,t.W,1.66,i>3&&!k?0x995d69:0xc3c6c1,k?'oficina':'cortina')
      else{
        t.box(.031,y,.056,.052,1.701,.074,hierro)
        if(i%3===2)t.box(t.W/2,y,.065,.045,1.673,.053,hierro)
        t.box(t.W/2,y+.512,.046,t.W,.047,.063,hierro)
      }
    }
  }
  if(!detalle)for(const x of [0,W]){
    const t=g.plano(x,0,x,.81)
    t.panel(.405,(H+3.431)/2,0,.81,H-3.431,0xe7d2b8)
    for(const y of [5.197,8.201])t.panel(.405,y,x?.018:-.018,.81,1.723,0xf1e8dd,'visillo')
  }
}

function restaurantePenas(g,detalle){
  const {W,box,panel,label}=g
  const a=.236*W,b=.618*W,c=.885*W
  vidrieraPlegada(g,detalle)
  // Marquesina de sección semicircular siguiendo el eje de la puerta.
  const p=(i,d,r=0)=>{
    const t=i*Math.PI/14
    return [b+(W*.172+r)*Math.cos(t),2.462+(.611+r)*Math.sin(t),d]
  }
  for(let i=0;i<14;i++){
    if(!detalle){
      g.quad(p(i,.01),p(i+1,.01),p(i+1,1.164),p(i,1.164),carmin)
      g.quad([b,2.462,1.164],p(i,1.164),p(i+1,1.164),[b,2.462,1.164],carmin)
    }else for(const d of [.446,1.159])g.quad(p(i,d,.013),p(i+1,d,.013),p(i+1,d+.035,.013),p(i,d+.035,.013),reja)
  }
  if(!detalle){
    panel(a,1.682,.047,.414*W,3.013,0xa38f7b,'cristal')
    panel(a,1.036,.137,.407*W,1.815,0xb56253,'metal')
    panel(b,1.561,.047,.296*W,2.852,0x7e4338,'madera')
    g.arch(a,1.953,.244,.199*W,.405,.059,granate,0xefd499,22,.051)
    for(const f of [.013,.446,.781,.979])box(W*f,1.746,.172,.143,3.491,.344,sillar)
    box(c,.466,.061,W*.203,.768,.196,0xb8967e)
    g.mosaico(c,2.068,.035,W*.19,2.584,0xeca485,'ladrillo',1.632,1.22)
  }else{
    const t=g.plano(W,0,W,-7.401)
    for(let j=0;j<2;j++)t.panel(4.458,5.818+j*3.019,.029,1.126,.392,0x664f47,'cristal')
    for(let j=0;j<13;j++)box(.041*W+j*W*.033,1.044,.178,.038,1.844,.058,reja)
    for(let j=0;j<=9;j++)box(W*(.826+.016*j),1.958,.184,.041,2.277,.055,reja)
    for(const y of [.877,2.619,3.017])box(c,y,.193,W*.209,.051,.074,reja)
    // Hoja de la cancela plegada hacia dentro de la entrada.
    for(const s of lados){
      const lado=g.plano(b+s*W*.152,1.104,b+s*W*.127,.153)
      for(let j=0;j<=6;j++)lado.box(j*lado.W/6,1.303,0,.046,2.333,.049,reja)
      for(const y of [.213,1.142,2.465])lado.box(lado.W/2,y,0,lado.W,.052,.056,reja)
    }
    label('Q DELY',a,2.131,.218,1.063,.199,rojoVivo)
    label('SALCHIPAPAS',a-.881,2.033,.224,.771,.094,rojoVivo,0,.098)
    label('HAMBURGUESAS',a+.876,2.033,.224,.766,.094,rojoVivo,0,-.098)
    panel(b+.405,.673,.253,.435,.644,0x33302a)
    label('ALMUERZO',b+.405,.772,.267,.398,.083,cal)
    label('Y CENA',b+.405,.604,.267,.369,.087,cal)
    garabato(g,.818*W,.927*W,.276,granate,.182)
    colgante(g,W*.786,3.79,1.896,.816,0xffd27c,(t,x,y,d)=>{
      t.panel(x*.531,y,d+.006,.994,.812,rojoVivo)
      t.label('Coca Cola',x*.526,y,d+.016,.858,.163,cal,0,.116)
      t.label('RESTAURANT',x*1.52,y+.175,d+.014,.821,.151,hierro)
      t.label('PEÑAS',x*1.52,y-.171,d+.015,.802,.223,hierro)
    },1.035)
    colgante(g,W*.786,2.975,.782,.686,cal,(t,x,y,d)=>{
      t.arch(x,y+.051,d,.262,.224,.069,rojoVivo,null,12,0)
      t.label('ESPECIAL',x,y-.102,d,.722,.126,hierro)
    },1.161)
  }
}

const rojoVivo=0xba3032
export const casasDePenas={miradorDelBazar,patioDePenas,restaurantePenas}
