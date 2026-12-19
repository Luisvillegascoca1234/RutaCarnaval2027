import { cal,garabato,hierro,lados,nogal,vano,zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

function ocreAroma(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    zocalo(g,.619,0x969187)
    for(const f of [.152,.423,.69,.865])
      box(W*f,H-.072,.189,.102,.164,.431,0x744f37)
    box(W*.789,H-.132,.334,W*.408,.077,.723,0xb2b1a7,.163)
    box(W*.21,H-.361,.199,W*.386,.087,.454,0x8e7f65)
    box(W*.351,H+.179,-.368,.241,.62,.498,0xbeab95)
  }
  for(const [f,b] of [[.153,.871],[.482,1.142]]){
    ventana(g,detalle,W*f,1.949,b,1.672,0x655049,'cortina',.027,f<.3?1:2)
    if(detalle)rejas(g,W*f,1.949,.128,b,1.672,0x5b463e)
  }
  vano(g,detalle,W*.853,1.06,2.665,nogal,'madera',0xadaba4)
  if(detalle){
    garabato(g,W*.591,W*.773,1.517,0x6f8b90)
    garabato(g,W*.235,W*.368,1.385,0x756667)
    for(let j=0;j<4;j++)g.ring(.275*W,3.362,.117+j*.023,.284,.286,.023,hierro,16)
    panel(W*.27,2.872,.154,.025,.582,hierro)
  }
}

// Mirador de cristal con carpinterías blancas y antepecho curvo.
function miradorRosa(g,detalle,x,y,b,base) {
  const n=6,punto=i=>[x+b*(i/n-.5),base+.512*(1-((2*i)/n-1)**2)]
  for(let j=0;j<n;j++){
    const [a,d]=punto(j),[c,e]=punto(j+1),w=g.plano(a,d,c,e)
    if(!detalle){
      w.panel(w.W/2,y,.025,w.W+.008,1.956,0xd3d3cc,'visillo')
      for(const s of lados){
        w.box(w.W/2,y+1.107*s,.021,w.W+.046,.325,.188,0xead0cd)
        w.box(w.W/2,y+1.258*s,.044,w.W+.064,.083,.25,cal)
      }
      for(const dy of [-1.279,1.282])g.quad([a,y+dy,base-.067],[a,y+dy,d+.041],[c,y+dy,e+.041],[c,y+dy,base-.067],0xcfa6a1)
    }else{
      w.box(.006,y,.083,.045,2.012,.072,cal)
      for(const dy of [-.556,.028,.578])w.panel(w.W/2,y+dy,.086,w.W+.041,.048,cal)
    }
  }
}

function rosaAromaOeste(g,detalle) {
  const {W,H,box,panel,label}=g
  const piedra=0xae9f88, rosa=0xe4bebe
  if(!detalle){
    zocalo(g,1.199,piedra)
    box(W/2,(H+3.124)/2,.308,W,H-3.124,.636,0xf2d1cc)
    for(const f of [.583,.947]){
      panel(f*W,2.024,.029,.452,3.818,piedra,'piedra')
      for(let i=0;i<4;i++)panel(f*W,4.249+i*1.252,.65,.921,1.255,piedra,'piedra')
      box(f*W,5.572,.157,.825,4.748,1.129,piedra)
    }
    for(const f of [.026,.331,.502,.71,.879]){
      box(W*f,2.079,.075,.249,2.526,.173,rosa)
      for(let j=0;j<6;j++)panel(W*f,1.199+j*.44,.174,.25,.028,0xb18981)
    }
    for(const y of [3.131,5.921,H-.109])g.band(y,.176,.775,rosa)
    for(const s of lados){
      const x=W*(s<0?.348:.765)
      box(x,H+.107,.363,W*.174,.365,.773,0xf1d7d1)
      g.line(x-.938,H+.237,x,H+.523,.757,.182,cal)
      g.line(x+.938,H+.237,x,H+.523,.757,.182,cal)
    }
    box(.413,3.869,1.46,.083,.063,2.711,hierro)
    box(.413,3.556,2.089,.084,.079,1.357,hierro)
  }
  for(const f of [.121,.448,.789]) {
    const x=f*W
    if(f>.4){
      const b=f>.6?1.746:1.16
      if(!detalle){
        panel(x,1.674,.073,b,2.758,0xfdf6e5)
        for(let j=0;j<2;j++)box(x,.199+j*.159,.241-j*.11,b+.332,.144,.531-j*.202,0xb78178)
      }
      if(detalle)for(const s of lados){
        for(let j=0;j<3;j++)g.frame(x+s*b*.242,.856+j*.791,.129,b*.387,.711,0xc2b4a4,.044,.052)
        box(x+.083*s,1.522,.174,.037,.193,.056,0x826b53)
      }
    }
    const b=W*(f<.4?.221:.047),a=f>.4?W*(f>.6?.663:.36):x
    ventana(g,detalle,a,1.905,b,1.716,cal,'visillo')
    if(detalle)rejas(g,a,1.905,.156,b,1.716,cal)
  }
  for(const y of [4.625,7.383]){
    miradorRosa(g,detalle,W*.213,y,W*.257,.677)
    for(const [f,b] of [[.439,W*.148],[.763,W*.243]]) {
      ventana(g,detalle,W*f,y,b,1.798,cal,'visillo',.674,Math.ceil(b/.38))
      if(detalle){
        g.frame(W*f,y,.778,b+.074,1.824,0xd4a9a7,.121,.148)
        for(const s of lados)panel(W*f,y+s*.411,.789,b,.056,cal)
      }
    }
    if(detalle)for(let j=0;j<9;j++)panel(W*(.032+.061*j),y+1.137,.641,.029,.581,0xaf7a72)
  }
  if(detalle){
    const a=g.plano(.413,1.522,.413,2.609)
    for(const s of lados){
      a.ring(.535,3.476,.022*s,.015,.015,.528,0xa62126,22)
      a.ring(.535,3.476,.027*s,.019,.019,.387,0xf5e5bf,20)
      a.ring(.535,3.476,.031*s,.024,.024,.32,0x212527,20)
      a.label('A',.535,3.462,.042*s,.415,.394,0xf6edbf)
    }
    label('469',W*.526,2.43,.183,.182,.081,0x583b28)
    garabato(g,W*.109,W*.232,.783,0xc0984d,.08)
  }
}

function licoreriaAroma(g,detalle) {
  const {W,H,box,panel,p,label}=g
  const negra=p.negra,alto=negra?3.985:3.652
  if(!detalle) {
    zocalo(g,alto,negra?0x303337:0xccc1ac,'azulejos')
    g.band(H-.035,.141,.261,cal)
    if(!negra) {
      const n=12, b=W/n
      for(let j=0;j<n;j++){
        for(let k=0;k<4;k++){
          const x=(j+.5)*b,y=1.173+(k+.5)*.568
          g.quad([x-b/2,y,.023],[x,y+.277,.023],[x+b/2,y,.023],[x,y-.29,.023],(j+k)%2?0xf6edda:0xc9b791)
        }
      }
      for(const y of [1.01,3.175])g.band(y,.129,.035,0x924d37)
      zocalo(g,.839,0x626c75,'baldosa',.043)
    }else{
      g.band(2.653,.082,.052,cal)
      box(.294*W,3.438,.139,W*.457,.852,.267,0xe5dec9)
      box(.61*W,4.891,.17,.034,2.734,.032,hierro)
    }
  }
  for(const f of negra?[.27,.752]:[.164,.432,.78]){
    const x=f*W,b=W*(negra?.328:f===.78?.309:.162)
    ventana(g,detalle,x,4.687,b,1.315,nogal,'visillo',.034,b<1.19?2:4)
    if(detalle&&negra)rejas(g,x,4.687,.17,b,1.332,nogal)
  }
  if(negra){
    vano(g,detalle,W*.256,.352*W,2.418,hierro,'abarrotes')
    vano(g,detalle,W*.74,.348*W,2.418,0x913f37,'cochera',0xb56762)
    if(detalle) {
      g.grille(.258*W,1.366,.213,W*.352,2.366,.201,0xb1694e)
      for(const [x,y,w,h] of [[.254,3.445,.317,.68],[.333,3.134,.221,.266]])
        panel(W*x,y,.302,w*W,h,0xa3cbd5,'gastronomia')
      panel(W*.29,3.446,.32,W*.416,.711,0xc7dada)
      label('LICORERÍA',W*.29,3.58,.324,W*.383,.228,0xb52a32)
      label('AROMA',W*.29,3.292,.325,W*.279,.192,0x96302f)
      g.flag(.61*W,5.951,.244,.956,1.437,[0xb42727,0xf0be3f,0x277946])
    }
  }else{
    vano(g,detalle,W*.177,.944,2.536,nogal,'malla',0x726d6c,.071)
    vano(g,detalle,W*.652,W*.459,2.541,hierro,'cochera',0xdaaa62,.071)
    if(detalle){
      g.grille(W*.652,1.416,.197,W*.461,2.582,.261,0x282733)
      g.lamp(W*.353,2.764,.379)
    }
  }
}
export const miradoresAroma={ocreAroma,rosaAromaOeste,licoreriaAroma}
