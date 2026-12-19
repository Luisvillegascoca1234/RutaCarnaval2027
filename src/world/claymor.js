import { cal,hierro,lados, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const vino=0x8e2b31
const hotel=0x1e627a
// Doble cartel perpendicular a la calle. El superior se adelanta al
// vano de recepción y se puede leer desde ambas direcciones de Aroma.
function marquesina(g,x){
  for(const [y,b,h,d] of [[4.354,1.853,1.105,1.806],[5.795,2.754,1.154,2.295]]){
    const arriba=y>5
    g.box(x,y,d,.182,h,b,0x42393a)
    g.box(x,y,.613,.055,.047,1.234,hierro)
    for(const s of lados){
      const letrero=g.plano(x,d-s*b/2,x,d+s*b/2)
      const a=b/2,t=.117
      letrero.panel(a,y,t,b-.052,h-.058,0xece5d1)
      const cy=arriba?y:y-.177, ancho=arriba?b*.419:b*.269
      for(const [k,c] of [[0,vino],[.056,0x363737]]){
        letrero.ring(a,cy,t+.003*(k?2:1),ancho+k,arriba?.421+k*.373:.212+k*.484,.033,c,28)
      }
      letrero.label('CLAYMOR',a,cy,t+.013,ancho*1.791,arriba?.433:.193,vino)
      if(!arriba) {
        letrero.label('HOTEL',a,y+.219,t+.013,b*.847,.329,hotel)
        for(const lado of lados)letrero.panel(a+lado*.81,y-.201,t+.009,.042,.478,vino)
      }
    }
  }
}

function claymor(g,detalle) {
  const {W,H,panel,box}=g
  const crema=0xe5c396,oro=0xe0a556,marco=0x875240
  const h=3.357,b=W*.697
  if(!detalle){
    for(let i=0;i<21;i++){
      const y=.302+i*.759
      panel(W*.5,y,.015,W,.755,y<3.5?0xa15b44:i%3?0xda944b:0xc1815a)
      panel(W*.5,y+.34,.023,W,y<4?.297:.037,y<4?crema:0xf3ddac)
    }
    for(let i=0;i<11;i++)panel((i+.5)*W*.065,.501,.044,.059,.732,crema)
    for(const f of [.037,.322,.672,.989])box(W*f,1.792,.081,.204,h,.153,crema)
    box(W*.65,H*.5+h*.5,.432,b,H-h,.877,oro)
    box(W*.646,H-.076,.545,b+.136,.168,1.122,crema)
    for(const [y,d] of [[h,.992],[h+.473,1.021],[h+3.642,1.08],[h+4.011,1.095]]) {
      box(W*.649,y,d*.5,b+.073,.459,d,y<3.5||y>7.25?0xd2a26c:0xb87550)
    }
    for(const f of [.284,.319,.711,.982])box(W*f,1.723,.105,.167,3.44,.139,crema)
    for(let j=0;j<4;j++)box(W*.474,.184+j*.134,.36-.066*j,2.441,.142,.726-j*.146,0xb9afa0)
    for(const f of [.814,.98])box(W*f,1.841,.143,.143,3.288,.287,0x734531)
    panel(W*.857,1.802,.061,W*.235,3.31,0x332c27)
    panel(W*.857,1.105,.073,W*.202,1.953,0x444344)
    panel(W*.857,1.701,.08,W*.168,2.339,0x252728)
    box(W*.972,1.761,.163,W*.06,3.224,.209,0x783a2a)
    box(W*.554,.472,.172,.406,.772,.286,0xbeb4a2)
  }
  vano(g,detalle,W*.257,.821,2.129,marco,'madera',0xa96b58)
  vano(g,detalle,W*.467,1.774,2.628,0x74412a,'cristal',0x7b7368,.087)
  for(let j=0;j<4;j++) {
    const y=5.231+j*3.034
    ventana(g,detalle,W*.212,y,W*.188,1.26,marco,'cristal',.048,4)
    for(const [f,w] of [[.468,.32],[.818,.325]]){
      const x=W*f,t=j?.923:.971,r=j?1.467:1.94
      if(!detalle){
        panel(x,y,t,W*w,r,0xdbded9,f<.5?'espejo':'visillo')
        box(x,y-r/2-.117,t-.075,W*w+.081,.237,.343,0xd9b38c)
      }else{
        for(let i=0;i<=6;i++)box(x+W*w*(i/6-.5),y,t+.022,.042,r,.047,cal)
        g.frame(x,y,t+.092,W*w,r,crema,.064,.133)
      }
    }
  }
  const cuadernas=[.374,.443,.512,.581,.65,.719]
  for(const [j,f] of cuadernas.entries()) {
    const y=j<2?7.951:j<4?6.733:3.16
    if(!detalle)box(W*f,(H+y)/2+.153,1.009,.171,H-y+.306,.36,j%3===1?0xe8c596:j%3?0x9e5a44:0xe5a45b)
  }
  if(detalle){
    g.grille(W*.471,3.046,.155,2.256,.489,.245,0x71533d)
    g.frame(W*.465,1.764,.211,1.864,2.269,marco)
    const x=W*.555
    box(x,1.295,.181,.425,1.798,.389,0x85827e)
    panel(x,1.751,.387,.275,.557,0x37414a)
    box(W*.573,14.454,1.224,.073,3.556,.044,hierro)
    g.flag(W*.573,15.892,1.249,1.073,.827,[0xbf3525,0xe8b22b,0x3b7955])
    marquesina(g,W*.657)
  }
}

// La sala contigua ocupa el primer piso. Quedan dos tramos de
// escaleras en sentidos opuestos a cada lado del paño espejado.
function monteCarlo(g,detalle) {
  const {W,H,panel,box,label,band}=g,azul=0x384682,gris=0xcacbc1
  if(!detalle) {
    band(2.395,1.548,.059,azul)
    for(const [x,b] of [[.063,.098],[.324,.094],[.461,.15],[.616,.131],[.921,.121]]){
      panel(x*W,2.387,.079,b*W,1.161,0xd2d5d1)
      panel(x*W,.804,.076,b*W,.98,0xb8b6b3,'cristal')
      panel(x*W,3.784,.08,b*W,1.352,0xe2e3de,'espejo')
    }
    for(const h of [4.678,7.793,10.893]){
      const d=h<8?.913:.52
      band(h,.391,d,gris)
      band(h-.163,.043,d+.067,azul)
      band(h+.159,.041,d+.027,azul)
    }
    for(const f of [.002,.106,.286,.394,.688,.856,.954]){
      const x=W*f
      g.round(x,.095,4.612,.121,.126,gris)
      if(f<.395||f>.6)g.round(x,4.669,10.881,.621,.137,gris)
    }
    for(const s of lados){
      panel(W*(.5+s*.066),7.763,.664,W*.131,5.775,0xf2fcff,'espejo')
      box(W*(.5+s*.138),7.766,.538,.054,5.826,.363,azul)
    }
    for(let j=0;j<4;j++)box(W*.774,.195+j*.198,.477-j*.081,W*.174,.198,.951-j*.151,0xe9e4d8)
    box(W/2,14.531,-.187,W,.267,.86,gris)
    box(W/2,H-.166,-.627,W,.335,1.63,0xc98b59)
  }
  for(let j=0;j<2;j++){
    const y=6.228+3.111*j
    for(const f of [.184,.818]) {
      const x=f*W,b=W*.343
      ventana(g,detalle,x,y,b,2.531,gris,j?'espejo':'visillo',.59,9)
      if(detalle)panel(x,y-.564,.722,b,.051,gris)
    }
  }
  if(!detalle){
    panel(W*.5,12.404,.018,W-.391,2.703,0xdfd5ba,'espejo')
    panel(W*.502,15.375,.017,W*.996,1.227,0x947256,'ladrillo')
    panel(W*.179,1.723,.083,W*.185,3.115,0x938677,'cristal')
    panel(W*.774,2.539,.068,W*.15,3.58,0xc2bdad,'cristal')
    box(W*.18,3.076,.508,W*.204,.955,.907,0x74412e)
    box(W*.774,3.909,.229,W*.142,.914,.242,0xdddabc)
  }else{
    label('CHURRASQUERÍA',W*.18,3.354,.967,W*.192,.145,0xf1cb9b)
    label('Las Delicias',W*.18,3.021,.97,W*.19,.263,0xffd69c)
    panel(W*.18,1.684,.137,W*.151,.747,cal,'gastronomia')
    rejas(g,W*.774,2.53,.186,W*.151,3.353,cal)
    for(const [x,b] of [[.063,.098],[.324,.094],[.461,.15],[.616,.131],[.921,.121]])
      for(let j=0;j<4;j++)panel(W*x,.442+j*.23,.094,b*W,.036,cal)
    for(const s of lados)panel(W*.774+s*W*.063,3.904,.356,.261,.723,0x957b9c,'afiches')
    panel(W*.774,3.91,.354,W*.111,.767,0xa6d7d1)
    label('SALÓN DE EVENTOS',W*.774,4.096,.368,W*.115,.132,0xb03b31)
    label('MONTE CARLO',W*.774,3.844,.369,W*.108,.176,0xbc3427)
    for(let i=0;i<24;i++){
      const x=(i+.5)*W/24
      box(x,12.391,.194,.051,2.78,.411,gris)
      box(x,15.416,.377,.089,1.629,.106,0x976442,.392)
    }
    box(W/2,12.846,.359,W,.045,.051,cal)
    for(const y of [11.029,12.188,14.526])g.railing(W/2,y,.394,W,.957,hierro)
  }
}
export const edificiosClaymor={claymor,monteCarlo}
