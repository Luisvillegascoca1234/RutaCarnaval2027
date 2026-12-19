import { balcon, ventana } from './carpinteria'
import { cal, hierro, lados, nogal, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { cajaLuz, chapas, colgante, tejado, localHundido } from './potosiCasas'
import { jambas } from './potosiSucreOeste'

const vino=0x873939
const acero=0x555353, madera=0x966f4b, gris=0xada798, azul=0x285284

function casa172(g,detalle){
  const {W,panel,label}=g
  tejado(g,detalle,{d:.638,fondo:4.196,alto:1.696,tono:0x98654d})
  if(!detalle){
    zocalo(g,.87,0xb8ad96)
    panel(W*.116,2.364,.025,W*.23,2.782,0x91b4a7,'estuco')
  }
  for(const [u,w,c] of [[.176,.988,0xb48463],[.741,1.138,0x9a816e]]){
    vano(g,detalle,W*u,w,2.547,0x795b4e,'madera',c)
    if(detalle)for(const s of lados)g.line(W*u+s*.486,2.541,W*u+s*.642,.452,.144,.034,0x94705d)
  }
  if(!detalle)return
  for(let i=0;i<11;i++){
    const x=W*(.041+.9*((i*.386+1)%1))
    desconchon(g,x,.256+2.293*g.r(),.334+.658*g.r(),.288+.731*g.r(),.028+i*.0005,i%3?0xced1c7:0xb6bbb1)
  }
  cajaLuz(g,W*.318,1.88)
  g.ring(W*.594,2.674,.057,.156,.071,.023,0x63523f)
  label('172',W*.594,2.674,.063,.211,.093,0x5b483d)
  garabato(g,W*.802,W*.958,.463,0x736455,.052)
}

function picas(g,a,b,d,h,c){
  const {box,quad}=g
  const n=Math.floor((b-a)/.222)
  for(const y of [.339,h-.247])box((a+b)/2,y,d,b-a,.045,.057,c)
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n
    box(x,h/2,d,.033,h,.041,c)
    quad([x-.057,h,d],[x,h+.128,d],[x+.057,h,d],[x,h-.056,d],c)
  }
}

function torre172(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,3.17,0xd9ccaa,'cemento')
    for(let j=0;j<4;j++){
      for(let i=0;i<3;i++)panel(W*(i+.5)/3,4.994+j*3.173,.036,W/3,3.191,0xcfa68e,'ladrillo')
      band(3.351+j*3.16,.314,1.026,0xb1aa99)
      box(W*.5,3.777+j*3.16,.369,W,.77,.781,0xcd8a71)
      panel(W*.5,3.777+j*3.16,.779,W,.777,0xdcbcaa,'ladrillo')
    }
    band(H-.142,.24,1.164,0xae9e85)
    for(let i=0;i<4;i++)box(W*(.098+i*.262),1.698,-.097,.183,3.241,.38,0x716558)
  }
  for(let j=0;j<4;j++){
    const y=5.154+j*3.164
    for(const s of lados){
      const x=W*(.5+.261*s),b=W*.395
      ventana(g,detalle,x,y,b,2.112,0xb09873,'visillo',.826,4)
      if(!detalle){
        box(x,y+1.095,.505,b+.082,.111,1.063,0xb4a583)
        box(x,y-1.113,.501,b+.169,.148,1.087,0x9a9787)
        panel(x,y-1.425,.785,b+.133,.51,0xdfc0a4,'ladrillo')
        for(const q of lados)box(x+q*b*.5,y,.459,.096,2.204,.884,0x95866b)
      }else{
        box(x,y,.946,.073,2.147,.06,madera)
        for(const q of lados){
          const a=x+q*b*.389
          box(a,y,.956,.027,2.118,.049,0x8e7852)
          for(let i=-3;i<=3;i++)box(a,y+i*.275,.955,b*.223,.038,.066,0x9b8565)
        }
      }
    }
  }
  vano(g,detalle,.224*W,1.266,2.828,0x754332,'madera',0x9b6451)
  ventana(g,detalle,W*.497,1.931,2.143,1.711,vino,'visillo',.071,3)
  localHundido(g,detalle,W*.81,1.878,2.864,'abarrotes',0x895f38)
  if(detalle){
    picas(g,.04,W*.684,.667,2.051,acero)
    for(const x of [.064,W*.686,W*.956])box(x,1.183,.666,.107,2.187,.114,acero)
    cajaLuz(g,.662*W,1.812,.673)
    g.grille(W*.871,1.598,.708,W*.124,2.803,.328,hierro)
  }
}

function solar172(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    panel(W/2,H/2,.024,W,H,0xf3cbb6,'ladrillo')
    for(const x of [.471*W,.978*W])box(x,H/2,.017,.181,H+.089,.132,0xa9957e)
  }
  vano(g,detalle,W*.727,.451*W,H-.324,0x9e7462,'metal',0xac6350)
  if(detalle)box(.726*W,1.388,.153,.058,2.394,.061,0x874b3e)
}

function letreroChapaco(g,x,y,d){
  const b=x*2
  g.panel(x,y-.328,d,b,.589,0x3d7848)
  for(let i=-1;i<=1;i++){
    g.ring(x+i*.196,y+.24+Math.abs(i)*.127,d+.013,0,0,.164,0xe3aa4c)
    for(let k=-1;k<=1;k++)g.line(x+i*.196+.034*k,y+.187+Math.abs(i)*.127,x+i*.196+.034*k-.045,y+.277+Math.abs(i)*.127,d+.021,.017,0xae6b38)
  }
  g.label('EL CHAPACO',x,y-.133,d+.023,b*.89,.159,0xb73d32)
  g.label('DELICIAS',x,y-.312,d+.023,b*.75,.088,cal)
}

function letreroMastif(g,x,y,d){
  const b=x*2
  g.panel(x,y,d,b-.08,1.074,0x257795)
  g.ring(x+.22,y+.267,d+.015,0,0,.073,0xe3a36a)
  g.line(x+.191,y+.193,x+.012,y-.081,d+.016,.141,0x263c5f)
  for(const s of lados)g.line(x+.014,y-.048,x+.123*s,y-.321,d+.016,.063,0xd8ab8e)
  g.label('MASTIF',x-.13,y+.156,d+.022,b*.629,.159,cal)
  g.label('Junior',x-.122,y-.138,d+.022,b*.612,.14,cal)
}

function atalayaChapaco(g,detalle,x,numero){
  const {box,panel}=g
  const h=2.872,b=1.196,y=5.812,m=0x6b554b
  if(!detalle){
    panel(x,y,.057,b+.231,h+.173,0x5e5142)
    panel(x,y+.401,.074,b,1.993,0xa3a39b,'cristal')
    panel(x,y-.997,.075,b,.916,0x9b7c66,'madera')
    g.frame(x,y,.189,b,h,m,.087,.151)
    for(const s of lados)box(x+s*.54,4.115,.299,.36,.234,.671,0xbeb49d)
  }else{
    for(const i of [-1,0,1])box(x+i*.275,y+.328,.181,.04,2.112,.055,m)
    for(const a of [-.578,.028,.627,1.081])box(x,y+a,.186,b,.046,.072,m)
    if(numero===1){
      const f=g.plano(x+.04,.232,x+.533,.583)
      f.panel(.29,y,.057,.578,h-.441,0xb7a292,'cristal')
      f.frame(.29,y,.116,.578,h-.441,m,.05)
      f.panel(.29,y-.82,.082,.567,.712,0x8a6650,'madera')
      for(const k of [-.435,.021,.544])f.box(.29,y+k,.11,.548,.051,.057,m)
    }
    for(const s of lados)for(let i=0;i<5;i++)box(x+s*.536,4.223-.05*i,.31-.045*i,.327-i*.019,.062,.694-i*.108,0xa39883)
  }
  balcon(g,detalle,x,4.297,1.704,0xb4aa95,true,.60)
  if(detalle){
    for(const i of [-1,0,1])for(const s of lados)g.ring(x+i*.421+.054*s,5.011,.589,.062,.072,.018,0x72524b,9)
    for(let i=-4;i<=4;i++)g.ring(x+i*.176,4.54,.595,0,0,.027,0x72524b)
    box(x,5.249,.57,1.772,.088,.107,0x735244)
  }
}

function elChapaco(g,detalle){
  const {W,H,box,panel,band,line}=g
  const ejes=[.117,.382,.635,.882],cobre=0x843b35,piedra=0xc0b59e
  if(!detalle){
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,H/2,.009,W/3,H,0xd5cdb9,'estuco')
    panel(W*.762,2.097,.018,W*.476,4.186,0xefeada,'estuco')
    zocalo(g,.712,0x9a8a73,'piedra',.021)
    band(4.202,.237,.202,0xb6a88d)
    band(4.273,.09,.34,0xc9c0a6)
    band(H-.77,.092,.176,0xd6ceb6)
    band(H-.459,.374,.265,0xc3b18e)
    band(H-.213,.122,.351,0xddcda7)
    band(H-.063,.139,.509,0xad9677)
  }
  for(const [i,a] of ejes.entries())atalayaChapaco(g,detalle,W*a,i)
  const x=W*ejes[0],b=1.821
  vano(g,detalle,x,b,2.998,0x8a6450,'madera',0xb06e61)
  localHundido(g,detalle,W*ejes[1],1.171,2.68,'gastronomia',cobre)
  for(const a of ejes.slice(2))localHundido(g,detalle,W*a,1.462,2.874,'ropa',0x989ea0)
  if(!detalle){
    for(const s of lados)box(x+s*(b+.329)*.5,1.691,.084,.33,3.217,.16,piedra)
    box(x,3.433,.082,b+.69,.557,.156,piedra)
    return
  }
  jambas(g,x,b,.126,3.179,.331,.202,6)
  for(let i=-3;i<=3;i++){
    const key=i===0
    const a=x+i*.354
    box(a,3.441,key?.163:.123,.343,key?.729:.614,.2,key?0xc8b396:0xbcb198)
    g.frame(a,3.426,key?.271:.232,.27,.518,0xd8c9b1,.03,.037)
  }
  panel(x,2.895,.093,b,.319,0x483633)
  for(let i=-2;i<=2;i++)box(x+i*.386,2.901,.13,.054,.386,.061,cobre)
  for(const a of [.247,.481])cajaLuz(g,W*a,1.912)
  const t=W*.382
  panel(t,3.463,.197,1.895,1.055,0xb78c58)
  panel(t,3.594,.203,1.897,.792,0x6081a0)
  g.label('entel',t,3.448,.224,1.206,.291,cal)
  line(t-.145,3.784,t+.116,3.934,.222,.033,cal)
  colgante(g,t-1.418,3.54,.937,1.286,0x5991a9,letreroChapaco)
  colgante(g,W*.828,4.41,1.036,1.178,0x242435,letreroMastif)
  panel(W*.867,3.467,.139,1.923,.816,0x184c65)
  g.label('MASTIF',W*.867,3.597,.151,1.419,.272,cal)
  g.label('Junior',W*.867,3.267,.151,.836,.232,0xe1be6a)
  const q=W*.753
  g.ring(q-.282,1.882,.075,0,0,.139,azul)
  line(q-.128,1.786,q+.102,1.328,.071,.286,azul)
  for(const s of lados){
    line(q-.173,1.691,q+.262*s,2.195,.076,.115,azul)
    line(q+.081,1.281,q+.346*s,.746,.077,.141,azul)
  }
  for(const [s,y,c] of [[.232,2.512,0xb74e40],[-.379,1.114,0xf0b954],[.416,1.844,0x52825b]])g.ring(q+s,y,.084,0,0,.117,c)
  for(let i=0;i<41;i++){
    const u=.046+((i*.381)%1)*.897, y=4.38+3.089*g.r()
    desconchon(g,u*W,y,.469+.836*g.r(),.287+.428*g.r(),.018+.0006*i,i%5===0?0xbf8e71:i%3?0xb6b0a1:0xc6c0ae,i%5===0)
  }
  for(const u of [.214,.491,.763,.959]){
    let a=u*W,h=8.171
    for(let k=0;k<19;k++){
      const q=a+.263*(g.r()-.514),y=h-.045-.135*g.r()
      line(a,h,q,y,.046,.009+.013*g.r(),0x8b7869)
      a=q
      h=y
    }
  }
  for(let x=.709;x<W;x+=2.961)box(x,H-.236,.582,.063,.079,1.297,0x60483a,-.147)
}

function patioAmarilloPotosi(g,detalle){
  const {W,H,box,band,panel}=g,d=-1.39,t=0xdcb675,v=0x783f39
  if(!detalle){
    box(W/2,H/2,d-4.42,W,H,6.643,t)
    box(W/2,4.827,d-.61,W,H-2.824,1.293,0xedcc92)
    band(2.924,.191,1.496,0xeacdb0,-2.691)
    band(H-.117,.234,1.839,0xd5c7b8,-2.631)
    box(W/2,.118,d*.791,W,.204,2.816,0x928370)
    for(const s of lados)for(let j=0;j<2;j++){
      box(W*(.494+s*.127),.289+.104*j,-2.219-j*.118,W*.254,.18,.149,gris)
      const x=W*(.5+.49*s)
      box(x,1.218,-1.283,.193,2.427,2.519,0xbc846d)
      const m=g.plano(x-.127*s,-2.538,x-.127*s,0)
      m.panel(m.W/2,1.216,0,m.W,2.367,0xdbb49c,'ladrillo')
      if(s>0){
        const a=W*(.423+.304*j)
        box(a,1.032,0,.528,2.051,.564,0xd7b886)
        box(a,2.069,.017,.593,.092,.71,0xc2aa89)
      }
    }
    for(const u of [.187,.623])panel(u*W,1.482,-2.396,W*.173,2.552,0x8a5443,'madera')
    for(const u of [.066,.87])panel(u*W,1.618,-2.397,W*.108,1.682,0xa39c8f,'visillo')
    for(const x of [.042,.363,.439,.524,.911])box(x*W,4.844,d+.146,.152,3.597,.269,0xf2e3ce)
    box(W*.392,4.761,d+.197,.113,3.723,.131,0x9e664a)
  }
  for(const [x,b] of [[.204,.291],[.398,.052],[.72,.342]]){
    ventana(g,detalle,W*x,5.32,W*b,1.746,0x854d43,'visillo',d+.07,b>.21?4:1)
    if(detalle){
      if(b>.21)for(const s of lados)box(x*W+s*W*b*.247,5.327,d+.191,.084,1.821,.117,0x996457)
      g.frame(x*W,3.745,d+.235,b*W,.972,0xeedabe,.093,.16)
    }
  }
  if(detalle){
    for(const [a,b,h] of [[.012,.382,1.637],[.452,.689,1.956],[.762,.985,1.59]]){
      const n=Math.round((b-a)*W/.393)
      for(let i=0;i<=n;i++)box(W*(a+(b-a)*i/n),h/2,.049,.034,h,.04,v)
      for(const y of [.257,h-.046])box((a+b)*W/2,y,.052,(b-a)*W,.056,.062,v)
      g.grille((a+b)*W/2,h*.565,.086,(b-a)*W,h-.311,.746,v)
    }
    cajaLuz(g,W*.409,2.378,-2.341)
  }
}

// En agosto la losa de viguetas estaba aún a la vista, con el vano de
// escalera abierto. Las diagonales de madera se cruzan en dos profundidades.
function obraChapaco(g,detalle){
  const {W,H,box,panel}=g
  const piedra=0xa8a497,viga=0x977953,azotea=H-.129,a=.368*W,b=.586*W
  if(!detalle){
    box(W/2,H/2,-7.423,W,H,.319,0x746052)
    box(W*.977,H/2,-3.758,W*.046,H,7.593,piedra)
    box(a,H/2,-3.581,.312,H,7.251,piedra)
    box(a+b*.5,.156,-3.764,b,.192,7.527,0x5a5047)
    for(const x of [a,a+b*.451,a+b])for(let j=0;j<3;j++)box(x,1.864,-2.99*j-.14,.318,3.728,.398,piedra)
    box(a+b*.742,2.225,-.183,b*.528,.342,.412,piedra)
    for(let j=0;j<3;j++){
      const y=3.604+j*3.006
      box(a+b*.501,y+.026,-3.286,b+.128,.378,7.895,piedra)
      box(a+b*.5,y+1.503,.112,b,2.677,.701,0xc26d53)
      for(let i=0;i<3;i++)panel(a+b*(i+.5)/3,y+1.534,.482,b/3,2.782,0xe1bda8,'ladrillo')
      box(a+b/2,y+.061,.529,b+.165,.41,.352,0xa49a85)
      panel(a*.461,y+1.519,-6.974,a,2.733,0x795346,'ladrillo')
      box(a*.478,y,-4.816,a,.328,4.713,piedra)
    }
    box(W*.625,azotea,-3.286,.751*W,.382,7.574,piedra)
    box(W*.878,.235,-1.462,1.733,.342,2.856,0x77695c,.14)
    box(W*.108,1.389,-.521,.216*W,2.717,.266,0xb1433c)
  }
  chapas(g,detalle,.027,.214*W,2.611,.07)
  for(const d of [-2.766,-.616]){
    const f=g.plano(0,d,a,d)
    const q=a/2-.143
    for(const k of [-1,0,1])box(a/2+q*k,H*.478,d,.106,H*.979,.116,viga)
    for(let j=0;j<5;j++){
      const y=1.083+j*2.431
      box(a/2,y,d,a,.129,.152,madera)
      f.line(.146,y,a-.159,y+2.36,.09,.084,0xbc9e76)
      if(detalle){
        f.line(.146,y+2.36,a-.159,y,.091,.084,0x9c805e)
        if(d< -1)for(const s of lados)box(a/2+s*q,y,-1.711,.186,.171,2.439,madera)
      }
    }
  }
  if(!detalle)return
  for(let i=0;i<8;i++)for(let j=0;j<7;j++)box(a+(i+.5)*b/8,3.429,-.126-.776*j,b*.102,.063,.638,0xd1c6b2)
  for(let j=0;j<6;j++)box(a+b*.359+.198*j,.352+j*.036,-1.783,.178,.109,4.687,0x9d8668,.028*j)
  for(let j=0;j<43;j++){
    const x=W*.343+g.r()*.195*W,r=.13+g.r()*.245,d=g.r()
    box(x,.194+d*.543,-1.622*d-.037,r,r*.894,r*1.341,j%3?0xc6b598:0xaaa290,g.r())
  }
  for(const u of [.235,.353,.522,.709,.944]){
    for(const i of [-1,1])box(W*u+i*.082,H+.319,-.467,.026,.952,.027,hierro)
  }
}

function loteTapiaPotosi(g,detalle){
  const {W,H,box,panel}=g
  const b=.636*W,x=.506*W
  if(!detalle){
    for(const s of lados){
      box(W*(.5+s*.409),H/2,-.171,W*.182,H,.351,0xdbd3c5)
      box(W*(.5+s*.409),H-.074,-.148,W*.192,.126,.619,0xa59886)
      const f=g.plano(W*(.5+s*.484),-6.921,W*(.5+s*.484),0)
      for(let i=0;i<3;i++)f.panel(f.W*(i+.5)/3,1.961,0,f.W/3,3.919,0x93846c,'piedra')
    }
    panel(x,1.673,.042,b,3.284,0xb97064,'metal')
    box(x,1.621,-5.409,W,3.244,.356,0x977865)
  }else{
    g.frame(x,1.673,.131,b,3.284,0x734138,.051,.112)
    g.frame(x-b*.212,1.142,.167,.914,1.806,0x814839,.035,.087)
    g.grille(x,3.526,.126,b,.395,1.742,0x7b5445)
    box(x,3.737,.128,b,.039,.051,nogal)
    for(let i=0;i<6;i++)box(x,.582+.515*i,.079,b,.024,.041,0x845141)
    panel(x+.248,2.612,.126,.364,.215,cal)
    g.ring(x+.252,2.612,.134,0,0,.074,0xc8563c)
    desconchon(g,W*.109,H-.744,.438,.586,.033,0x857662,true)
    garabato(g,x+.876,x+1.637,1.153,0x5c413c,.117)
  }
}

const oro=0xc5a25e, verde=0x236744
function columnaHarem(g,x){
  const {round,quad,box,ring}=g
  const d=.219
  round(x,1.126,2.676,d,.157,0x273879,.157,14)
  for(let i=0;i<51;i++){
    const p=(j,y)=>[x+.163*Math.cos(j*.666),1.145+j*.028+y,d+.163*Math.sin(j*.666)]
    quad(p(i,0),p(i,.072),p(i+1,.072),p(i+1,0),oro)
  }
  for(const y of [1.081,2.681]){
    round(x,y-.072,y+.087,d,.186,oro,.201,14)
    for(let i=-2;i<=2;i++)ring(x+.069*i,y,d+.188,0,0,.043,i%2?verde:oro)
  }
  // Busto en relieve sobre la arista de la cubierta.
  round(x,3.327,3.454,d,.194,0x957439,.133,10)
  round(x,3.458,3.623,d,.112,oro,.132,10)
  round(x,3.623,3.74,d,.146,0x997847,.081,10)
  for(const s of lados){
    for(let i=0;i<5;i++)box(x+s*.129,3.433+i*.054,d+.093,.085,.033,.083,i%2?0x9c7748:0x675231)
    ring(x+.052*s,3.58,d+.132,0,0,.014,0x4d3925)
  }
  box(x,3.546,d+.138,.026,.043,.029,0xd5ae63)
}

function elHaremPotosi(g,detalle){
  const {W,H,box,panel,label}=g,x=.493*W,b=1.518
  if(!detalle){
    zocalo(g,1.127,0x2f5c9a,'azulejos')
    panel(x,1.51,.093,b,2.812,0x1d583d,'metal')
    panel(x,2.571,.161,b,.456,azul)
    box(x,2.859,.296,2.288,.226,.637,oro)
    const perfil=[[2.957,1.171,.343],[3.098,1.183,.379],[3.234,1.127,.306],[3.311,.939,.281],[3.498,.335,.132],[3.687,.047,.033]]
    for(let i=0;i<perfil.length-1;i++){
      const p=(k,j)=>[x+perfil[k][1]*Math.cos(j*Math.PI/14),perfil[k][0],.247+perfil[k][2]*Math.sin(j*Math.PI/14)]
      for(let j=0;j<14;j++)g.quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),verde)
    }
    box(x,H-.479,.148,1.987,.746,.307,0x2d2c2e)
    return
  }
  for(const s of lados){
    columnaHarem(g,x+.895*s)
    let a=x,y=2.716
    for(let i=1;i<=7;i++){
      const t=i/7
      const u=x+.747*s*t,v=2.344+.372*(1-Math.sqrt(t))
      g.line(a,y,u,v,.216,.055,0xdfbc76)
      a=u
      y=v
    }
    desconchon(g,x+s*1.811,2.709,.323,.863,.042,0xc8bfb3)
  }
  g.grille(x,1.233,.202,b,2.221,.241,0x9da587)
  for(let i=-4;i<=4;i++)box(x+i*.167,1.233,.192,.054,2.273,.061,0x194b32)
  for(const [texto,y] of [['NIGHT CLUB',H-.324],['EL HAREM',H-.642]]){
    label(texto,x+.019,y-.032,.313,1.816,.268,acero)
    label(texto,x,y,.335,1.816,.262,cal)
  }
  colgante(g,x-1.443,3.991,1.126,.681,0x2d2931,(f,a,y,d)=>{
    f.label('CLUB',a,y+.113,d,.631,.128,oro)
    f.label('PRIVADO',a,y-.101,d,.735,.164,oro)
  })
}

function puertaMurguia(g,detalle){
  const {W,H,box,panel}=g
  const x=1.163
  if(!detalle){
    g.band(H-.432,.152,.201,0x8e856b)
    g.band(H-.068,.128,.286,0xa0694e)
    for(let i=0;i<9;i++)panel(W*(i+.5)/9,1.967,.017,.032,3.924,0xbeb7a5)
    for(let y=.646;y<H-.427;y+=.841)panel(W/2,y,.019,W,.029,0xbeb7a5)
    box(.086,1.891,.097,.159,3.741,.236,0x32604d)
  }
  vano(g,detalle,x,1.28,2.902,0x795245,'metal',0xca904e)
  if(!detalle)return
  for(const s of lados){
    g.line(x,3.665,x+s*1.161,2.804,.498,.159,0x867159)
    g.quad([x,3.691,-.061],[x+s*1.154,2.822,-.061],[x+s*1.154,2.822,.533],[x,3.691,.533],0x997966)
    for(let i=0;i<=4;i++){
      const x1=x+.137*i*s
      box(x1,2.662,.145,.037,.632,.086,nogal)
      box(x1,.484,.141,.038,.782,.087,nogal)
    }
  }
  garabato(g,x+1.648,W-.973,1.077,0xa1877e)
}
export const desdeSucreEste={casa172,torre172,solar172,elChapaco,patioAmarilloPotosi,obraChapaco,loteTapiaPotosi,elHaremPotosi,puertaMurguia}
