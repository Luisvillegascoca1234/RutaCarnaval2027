import {ventana} from './carpinteria'
import {rejas, seto} from './edificiosPagador'
import {puestoDulces} from './teatroImperio'
import {banderola} from './localesCentro'

const cal=0xf1ece0, arena=0xe2d2ac, nogal=0x694232, piedra=0xac9d8a,
    vino=0x833930, metal=0x413c3a,gris=0x827668,oro=0xb98953
const lados=[-1,1]

// Cada balaustre tiene una base estrecha y dos cuerpos torneados. La
// sombra se dibuja detrás del vano aun al desaparecer el relieve cercano.
function balaustrada(g,detalle,a,b,y,d) {
  const {box,panel,round}=g
  const w=b-a,n=Math.max(2,Math.round(w/.246))
  if(!detalle){
    panel((a+b)*.5,y+.369,d-.193,w,.743,0x453f39)
    for(const h of [0,.708])box((a+b)/2,y+h,d-.017,w,.109,.187,cal)
  }else{
    for(let j=0;j<n;j++){
      const x=a+w*(j+.5)/n
      round(x,y+.052,y+.168,d,.091,arena,.044,6)
      round(x,y+.168,y+.366,d,.044,cal,.079,6)
      round(x,y+.366,y+.536,d,.079,cal,.047,6)
      round(x,y+.536,y+.688,d,.047,arena,.091,6)
    }
  }
}

function salon(g,detalle,x,y,d,b,h) {
  const {box,panel,arch}=g
  if(!detalle){
    panel(x,y+h/2,d,b,h,0xbaa78b,'visillo')
    arch(x,y+h,d+.129,b/2,.377,.077,cal,0x694c3b,18,.079)
    for(const s of lados){
      box(x+s*b*.487,y+h*.5,d+.071,.091,h,.115,nogal)
      box(x+s*b*.243,y+h*.5,d+.142,.113,h+.42,.139,cal)
    }
    box(x,y+h*.5,d+.112,.069,h,.09,nogal)
  }else{
    for(const s of lados)g.line(x,y+h,x+s*b*.27,y+h+.33,d+.118,.059,0x593929)
    panel(x,y+h-.37,d+.043,b,.058,nogal)
    panel(x,y+.867,d+.06,b,.051,nogal)
  }
  for(let j=0;j<3;j++){
    const izq=x+b*(j===0?-.495:j===1?-.234:.246)
    const der=x+b*(j===0?-.249:j===1?.233:.495)
    balaustrada(g,detalle,izq,der,y,d+.161)
  }
}

function torreOculo(g,detalle){
  const {W,H,p,box,panel,round,quad,arch,band,ring}=g
  const d=p.retiro,t=W*.211,b=W*.243
  const a=t+b*.5, f=W-a
  const x=a+f*.486
  if(!detalle) {
    // Volumen de la torre y el cuerpo bajo con su tapajuntas superior.
    box(t,6.282,-1.72,b,12.564,4.199,cal)
    box(t,12.634,-1.551,b+.151,.179,4.176,piedra)
    box(W*.5,H,-3.628,W,.194,7.634,0xa29486)
    band(.61,1.081,.039,piedra)
    box(t,2.02,.423,b*.811,3.685,.048,nogal)
    panel(t,1.848,.466,b*.801,3.433,0x994336,'cortinaMetal')
    arch(t,3.565,.537,b*.412,.633,.123,cal,0x7a473a)
    for(const s of lados){
      box(t+s*(b/2-.114),6.637,.454,.217,12.865,.213,cal)
      box(t+s*(b/2-.116),12.974,.488,.291,.317,.316,piedra)
    }
    for(const [y,z] of [[4.559,.768],[8.417,.809],[12.189,.738]])box(t,y,z/2,b,.152,z,piedra)
    arch(t,12.134,.778,b*.481,.9,.197,piedra,cal,24,.348)
    arch(t,12.134,.867,b*.482,.966,.119,cal,null,24,.114)

    // Ala de los salones y remate central con óculo.
    for(const [h,v,c] of [[5.094,.203,arena],[5.681,.304,cal],[6.157,.246,piedra],[6.299,.399,cal],[6.443,.47,arena],[6.641,.526,cal]])
      box(a+f/2,h,v/2,f,.109,v,c)
    box(x,6.95,.167,1.829,2.223,.337,cal)
    box(x,8.072,.21,2.143,.187,.475,piedra)
    ring(x,7.336,.345,.001,.001,.367,metal,24)
    for(let i=0;i<3;i++)ring(x,7.336,.397+i*.049,.368+.065*i,.368+.065*i,.074,i===0?gris:arena,24)
    panel(x,2.317,.059,1.387,3.468,0xca8e6f,'madera')
    arch(x,4.077,.211,.709,.339,.08,cal,nogal)
    for(let k=0;k<4;k++)box(x,.229+k*.147,.81-k*.104,1.555,.218,1.572-.201*k,0xc69462)
    panel(W*.053,1.793,.04,W*.096,3.194,0x865e4c,'madera')
    arch(W*.053,3.398,.154,W*.047,.413,.085,cal,nogal)
    quad([0,.117,0],[W,.117,0],[W,.117,d],[0,.117,d],0xab9b87)
  }else{
    for(let j=0;j<12;j++) {
      const ang=Math.PI*(j+.5)/12
      box(t+b*.418*Math.cos(ang),12.161+.771*Math.sin(ang),.579,.124,.185,.303,piedra)
    }
    for(let j=0;j<9;j++)round(x+(j-4)*.203,8.139,8.332,.159,.078,cal,.116,6)
    for(let j=0;j<6;j++) {
      const u=a+f*(j+.5)/6,w=f/6
      box(u-w/2,5.887,.143,.126,.449,.198,cal)
      for(let k=0;k<4;k++) {
        const p=u+w*((k+.5)/4-.5)
        arch(p,5.351,.163,w*.091,.158,.042,arena,0x9d8f80,7,.061)
        panel(p,5.236,.121,w*.178,.264,piedra)
      }
      for(let k=0;k<6;k++){
        const m=v=>[u+w*(v/6-.5)*.764,6.016-.207*Math.sin(Math.PI*v/6)]
        g.line(...m(k),...m(k+1),.172,.049,piedra)
      }
    }
    box(x+.964,3.639,.162,.473,.297,.133,oro)
    seto(g,W*.823,W*.986,d-.535,.891)
  }
  salon(g,detalle,t,4.774,.443,b*.797,2.901)
  salon(g,detalle,t,8.571,.438,b*.797,2.738)
  for(const s of lados)salon(g,detalle,x+s*f*.282,1.076,.071,f*.289,2.781)

  // Verja, portones y pilastras enrasados con las casas colindantes.
  const xs=[.017,.113,.358,.607,.714,.989]
  for(let i=1;i<xs.length;i++){
    const a=W*xs[i-1],b=W*xs[i],m=(a+b)/2
    if(!detalle){
      box(m,.638,d-.091,b-a,1.047,.18,i===2||i===4?vino:piedra)
      box(a,1.012,d-.079,.138,1.916,.182,arena)
      box(m,1.857,d,b-a,.039,.042,vino)
    }else rejas(g,m,1.621,d,b-a,1.019,vino)
  }
}

function miradorNogal(g,detalle) {
  const {W,H,box,panel,band,arch,frame}=g
  const centro=W*.5,m=W/5
  if(!detalle) {
    for (const [h,w,v,c] of [[.644,1.112,.024,piedra],[1.231,.123,.109,gris],[4.746,.124,.112,arena],[4.902,.085,.154,cal],[H-1.247,.146,.173,oro],[H-1.062,.257,.305,arena],[H-.861,.108,.346,oro],[H-.097,.147,.227,oro]])band(h,w,v,c)
    box(centro,H-.05,.121,m*1.413,1.066,.287,cal)
    box(centro,H+.489,.145,m*1.511,.114,.37,oro)
  }
  for(let j=0;j<5;j++){
    const x=m*(j+.5)
    const b=j===2?2.167:1.091, puerta=j===0||j===2,base=puerta?.116:1.183
    const y=3.616
    if(!detalle) {
      panel(x,(base+y)/2,.051,b,y-base,puerta?0xa38d7d:0xc5b5a9,puerta?'madera':'visillo')
      arch(x,y,.121,b/2,.307,.079,arena,0x544439,12,.072)
      if(j!==2) {
        panel(x,6.667,.041,1.148,1.946,0xa99887,'visillo')
        arch(x,7.64,.11,.584,.322,.059,arena,0x504034,12,.063)
        box(x,5.649,.121,1.359,.136,.243,gris)
      }
    }else{
      if(j===2) {
        frame(x,1.926,.126,2.168,3.334,nogal)
        panel(x,1.959,.134,.076,3.291,nogal)
        for(const s of lados){
          g.ring(x+s*.528,2.391,.152,.339,.823,.027,gris,18)
          g.ring(x+s*.528,.91,.147,.341,.364,.029,gris,8)
        }
      }else{
        panel(x,6.736,.082,.067,2.066,nogal)
        panel(x,7.339,.089,1.116,.052,nogal)
      }
    }
  }
  if(!detalle){
    box(centro,6.648,.385,m*1.046,3.629,.829,0x604735)
    panel(centro,6.747,.824,m*1.006,2.331,0xe4cfc3,'visillo')
    for(const [y,c,v] of [[8.532,oro,1.077],[8.423,arena,.996],[5.433,nogal,.991],[4.818,piedra,1.091],[4.73,cal,1.128]])box(centro,y,v/2,m*1.127,.113,v,c)
    for(const s of lados)box(centro+s*m*.379,4.514,.402,.251,.48,.705,oro)
  }else{
    for(let j=0;j<=12;j++)box(centro+m*(j/12-.5),6.733,.858,j%3?.042:.084,3.304,.093,0x8b7158)
    for(const h of [5.519,6.906,7.433,7.873])box(centro,h,.917,m+.083,.072,.113,0x6a5848)
    banderola(g,m*.583,3.274,'INTERNET','blanco')
  }
  for(const [i,x] of [W*.753,W*.899].entries()){
    if(!detalle) {
      box(x,.802,.421,1.384,1.127,.644,i?0xbf7437:0xc43737)
      box(x,1.706,.364,1.456,.71,.761,i?0xd28039:0x375797,-.272)
      for(const s of lados)box(x+s*.502,.197,.352,.153,.208,.211,metal)
    }else for(let j=0;j<7;j++)panel(x+(j-3)*.187,.784,.752,.032,1.027,0x833b2a)
  }
}

function gabletesSeis(g,detalle){
  const {W,H,band,box,panel,line,arch}=g
  if(!detalle){
    band(2.461,4.809,.022,0xc0a381)
    for(const y of [4.721,4.788,8.989,H-.131])band(y,.094,.151,cal)
    for(const x of [.084,W-.084])box(x,2.423,.077,.153,4.677,.162,cal)
  }
  for(let j=0;j<3;j++){
    const m=W/3,x=m*(j+.5)
    if(!detalle){
      panel(x,1.546,.042,1.538,2.836,0xb08676,'madera')
      for(const s of lados)box(x+s*.874,1.54,.118,.167,2.836,.202,cal)
      arch(x,2.973,.229,.783,.653,.174,cal,0x5d3e31,19,.131)
      panel(x,5.132,.044,1.415,.755,0xe3b897,'ladrillo')
      arch(x,7.563,.203,.638,.135,.124,arena,0x714a38,16,.126)
    }else{
      for(const y of [3.079,7.486]){
        for(const s of lados) {
          line(x+s*1.251,y,x,y+1.331,.261,.131,nogal)
          line(x+s*1.282,y+.129,x,y+1.487,.262,.073,0xb0613e)
          box(x+s*1.047,y+.207,.173,.108,.087,.389,metal)
          box(x+s*.777,y+.486,.192,.334,.174,.229,cal)
        }
        box(x,y+1.283,.199,.101,.526,.203,gris)
      }
      for(let i=0;i<7;i++)line(x,2.972,x+.763*Math.cos(i*Math.PI/6),2.972+.65*Math.sin(i*Math.PI/6),.118,.052,nogal)
      g.lamp(x,3.86,.314)
    }
    ventana(g,detalle,x,6.565,1.217,1.91,nogal,'visillo',.099,2)
  }
  puestoDulces(g,detalle,W*.327,0xb28153)
}
function guadalupe(g,detalle){
  const {W,H,panel,box,band,label}=g
  if(!detalle){
    band(.686,1.114,.033,0x98453c)
    for(const y of [H-1.094,H-.117])band(y,.132,.173,arena)
    for(const [u,b,color,tile] of [[.137,.147,0x87604c,'cortinaMetal'],[.292,.093,0xf1ded1,'botica'],[.528,.109,0x9b5536,'madera'],[.847,.145,0xcca07b,'celulares']])
      panel(u*W,1.633,.056,b*W,3.025,color,tile)
    box(W*.143,3.301,.123,2.382,.445,.19,cal)
    box(W*.84,3.913,.116,2.971,1.545,.172,cal)
    panel(W*.847,3.729,.208,2.689,.253,0xa23c31)
  }else{
    for(let i=0;i<W/.226;i++)panel(i*.226,.654,.049,.032,1.077,0xe6a385)
    rejas(g,W*.292,1.94,.102,W*.095,2.441,0x502f27)
    label('Farmacia Guadalupe',W*.143,3.3,.227,2.272,.277,0x307043)
    banderola(g,W*.114,4.512,'GUADALUPE','verde')
    label('CENTRO DE COMUNICACIONES',W*.84,4.492,.21,2.728,.162,0x2d4660)
    label('MALENA',W*.84,4.246,.217,1.703,.309,0x2d4660)
    label('VENTA DE TARJETAS',W*.84,3.724,.231,2.263,.149,cal)
    label('LLAMADAS NACIONALES',W*.84,3.418,.222,2.284,.135,0x2d4660)
  }
  for(const f of [.146,.293,.683,.833])ventana(g,detalle,W*f,5.426,1.317,1.124,nogal,'visillo',.03,2)
}
export const casasLeon={torreOculo,miradorNogal,gabletesSeis,guadalupe}
