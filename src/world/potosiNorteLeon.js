import { vidrio } from './octubreNorteAroma'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, garabato, vano, zocalo } from './potosiNorteCasas'

const canela=0x88552e, sombra=0x413938, zinc=0x9caaae

function carpinteria(g,detalle,x,y,b,d,conRejas=false){
  const {box,panel}=g
  ventana(g,detalle,x,y,b,1.318,canela,'visillo',d,4)
  if(!detalle)return
  box(x,y-.713,d+.143,b+.218,.12,.164,0xa4694e)
  for(let k=-8;k<=8;k++)panel(x+b*k/16,y-.713,d+.231,.021,.119,0xcfac8b)
  for(const s of lados){
    for(const dy of [-.217,.138])panel(x+b*s*.377,y+dy,d+.082,.248*b,.047,canela)
    if(!conRejas)continue
    for(let i=0;i<3;i++)box(x+s*(i+.5)*b/6,y,d+.11,.051,1.284,.069,0x684638)
  }
  if(conRejas)rejas(g,x,y,d+.162,b,1.297,hierro)
}

function prohibido(g,x,y,d){
  g.panel(x,y,d,.361,.471,cal)
  g.label('E',x,y+.016,d+.01,.167,.177,hierro)
  g.ring(x,y+.019,d+.017,.144,.149,.026,0xa92426,16)
  g.line(x-.108,y+.142,x+.103,y-.091,d+.021,.025,0xa82e2e)
}

// El voladizo de la esquina sur de Rodríguez comparte ménsulas, canes y
// una canaleta. El paño en diagonal lleva su propia ventana en altura.
function alerosRodriguezPotosi(g,detalle){
  const {W,H,p,box,band}=g
  const potosi=p.calle==='POTOSÍ'
  const saliente=.375
  if(!detalle){
    zocalo(g,.797,0xb7aa98)
    band(5.041,3.274,saliente,p.color)
    band(3.552,.261,.509,0xd4cab9)
    band(H-.137,.184,.915,0xe2d7bf)
    band(H-.019,.126,.139,zinc,.826)
    if(!p.ochava)for(const a of [.032,.319,.666,.97])box(W*a,3.337,.212,.342,.263,.528,0xd3c5a9)
  }else{
    const n=Math.max(2,Math.round(W/.849))
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n
      box(x,H-.291,.587,.119,.143,.598,canela)
      box(x,H-.027,.899,.036,.178,.16,0x757678)
    }
    if(p.ochava){
      garabato(g,W*.092,W*.914,1.651,0x598184)
      garabato(g,W*.16,W*.862,1.281,0x617c7d)
    }else{
      const x=W*(potosi?.624:.556)
      box(x,H/2,.476,.102,H-.114,.104,zinc)
      for(const y of [1.2,3.828,5.941])box(x,y,.213,.153,.063,.586,0x726961)
      garabato(g,W*.437,W*.584,1.291,0x52433c)
    }
  }
  const ejes=p.ochava?[.5]:potosi?[.166,.498,.817]:[.155,.434,.747]
  for(const a of ejes)carpinteria(g,detalle,W*a,5.383,p.ochava?W*.659:Math.min(2.174,W*.221),.413)
  if(p.ochava)return
  for(const a of potosi?[.297,.824]:[.174,.526])carpinteria(g,detalle,W*a,2.226,2.204,.052,true)
}

// Dos plantas con ventanas de cuarterones, portal de chapa y una cabina
// de venta de color verde botella apoyada en la acera.
function garitaPotosi(g,detalle){
  const {W,H,band,box,panel}=g
  const portal=W*.704,ancho=W*.374,cabina=W*.33,verde=0x22513e
  if(!detalle){
    zocalo(g,.597,0xa69784)
    for(const s of lados)panel(portal+s*(ancho+.596)*.5,1.954,.026,.603,3.165,0xc5b9a4,'piedra')
    panel(portal,3.368,.071,ancho,.356,0x342e2b)
    for(const y of [3.699,6.32])band(y,.184,.077,0xddd3c0)
    band(H-.271,.258,.66,0xe5ddcc)
    band(H-.1,.176,.772,zinc)
    box(cabina,1.306,.433,1.179,2.361,.855,verde)
    box(cabina,2.536,.415,1.316,.083,1.082,0xe7e9e2,-.234)
    panel(cabina,1.881,.881,.284,.276,0x25231d)
  }else{
    prohibido(g,portal+.24,2.459,.222)
    for(let k=0;k<13;k++)g.ring(portal+ancho*((k+.5)/13-.5),3.365,.134,.098,.127,.021,0x795039,8)
    for(const y of [3.699,6.32])box(W*.458,y+1.211,.021,.217,2.68,.109,0xd4cab6)
    g.frame(cabina,1.706,.893,.693,.788,verde,.045,.04)
    for(let k=-6;k<=6;k++)box(cabina+.101*k,2.565,.415,.028,.04,1.092,cal,-.234)
    garabato(g,cabina-.558,cabina+.52,.639,0xc8c9bc,.897)
  }
  vano(g,detalle,portal,ancho,3.051,0x644533,'metal',0x81523e)
  carpinteria(g,detalle,W*.223,2.283,W*.218,.047,true)
  for(const a of [.213,.711])for(const y of [5.046,7.977])carpinteria(g,detalle,W*a,y,W*.224,.046)
}

// El patio libre deja ver el costado del chalet y la medianera de
// ladrillo. Hay dos entradas peatonales y un portón bajo una marquesina.
function patioComedor(g,detalle){
  const {W,H,panel,box,quad}=g
  const rosa=0xb76559,reja=0x843e37,piedra=0x766e5f
  const puerta=W*.899,casa=W*.386,ancho=W*.684
  if(!detalle){
    zocalo(g,1.301,piedra)
    box(W*.411,1.399,.098,W*.555,.098,.196,0xc8bdad)
    box(W/2,2.932,.042,W,.127,.253,0xaaa89b)
    box(casa,H/2,-7.779,ancho,H,7.943,rosa)
    box(casa,H-.12,-7.644,ancho+.937,.254,8.781,0xf0e0c3)
    box(casa,H+.252,-5.482,ancho+1.206,.161,4.571,0xad543f,-.146)
    box(casa,H+.252,-9.964,ancho+1.206,.161,4.571,0x934238,.146)
    box(W*.396,4.579,-3.228,W*.247,1.687,.228,0xb76460)
    box(W*.396,3.716,-3.543,W*.252,.216,.971,0xe1cfb9)
    box(W*.409,3.058,-3.688,W*.61,.113,.393,0x6d3731)
    for(const f of [.022,.131,.692,.796,.989]){
      const x=W*f
      box(x,1.512,.038,.448,2.844,.391,piedra)
      panel(x,1.511,.239,.445,2.792,piedra,'piedra')
    }
    for(const f of [.077,.257,.487,.701])box(W*f,4.727,-3.681,.234,3.184,.387,0xcd8576)
    box(W*.893,3.011,-.337,W*.217,.125,1.352,0x70665d,-.127)
    box(W*.876,1.651,-9.922,W*.275,3.246,4.453,rosa)
    box(W*.5,.112,-4.339,W,.023,8.682,0x927f66)
    for(const f of [.278,.415,.509,.605]){
      const x=W*f,r=.736+g.r()*.332
      g.round(x,.114,2.345,-1.181,.058,0x593320)
      for(let j=0;j<4;j++){
        const d=-1.221+g.r()*.455,y=1.24+g.r()*1.123
        const c=j%2?0x52643b:0x485633
        g.round(x,y,y+.431,d,.141,c,r*.722,9)
        g.round(x,y+.429,y+1.051,d,r*.722,c,.071,9)
      }
    }
    for(const s of lados){
      const x=casa+s*ancho/2
      quad([x,H,-3.274],[x,H+.666,-7.749],[x,H,-11.99],[x,H,-3.274],0xe2c8b2)
    }
  }else{
    rejas(g,W*.412,2.132,.142,W*.55,1.393,reja)
    prohibido(g,puerta,1.831,.212)
    for(const f of [.076,.744,.895]){
      rejas(g,W*f,2.737,.157,W*(f>.8?.151:.061),.336,reja)
    }
    panel(W*.395,4.172,-3.109,W*.245,.675,0xe5bcaa,'estuco')
    panel(W*.679,2.028,.252,.571,.257,0xb6ab96)
    panel(W*.679,2.061,.261,.407,.044,hierro)
    for(let x=.729;x<W*.738;x+=.187)box(x,H+.014,-3.238,.063,.052,.141,0xecd2b6)
    g.grille(W*.391,3.294,.022,W*.641,.624,.317,0x887267)
  }
  for(const f of [.076,.744,.895])vano(g,detalle,W*f,W*(f>.8?.163:.068),2.451,reja,'metal',rosa,.083)
  for(const f of [.182,.371,.588])for(const y of [2.014,4.997])ventana(g,detalle,W*f,y,W*.187,1.626,nogal,'visillo',-3.782,3)
  const lateral=g.plano(W*.728,-3.808,W*.728,-11.717)
  for(const a of [1.559,3.591,5.86])ventana(lateral,detalle,a,4.995,1.613,1.604,nogal,'visillo',.046,2)
}

function accesoComedorUto(g,detalle){
  const {W,H,panel,box,band,label}=g
  const b=W*.681
  if(!detalle){
    zocalo(g,.626,0x7a685a)
    band(H-.047,.117,.384,0xded2b7)
    for(const s of lados)box(W*(.5+.394*s),1.897,.072,.162,2.403,.211,0xcebc92)
    panel(W/2,1.571,.056,b,2.943,0x713a33,'cochera')
    return
  }
  g.frame(W/2,1.581,.142,b,2.955,0x7e5941,.055,.087)
  for(const s of lados)for(let j=-4;j<=4;j++){
    const y=1.147+.195*j
    g.line(W*.5,Math.max(.193,y),W*(.5+.334*s),y+.816,.071,.024,0x4b3534)
  }
  box(W/2,1.583,.085,.049,2.926,.074,sombra)
  for(const [j,letrero] of ['UNIVERSIDAD TÉCNICA DE ORURO','DPTO. DE ASUNTOS ESTUDIANTILES','COMEDOR CENTRAL'].entries())
    label(letrero,W*.48,3.908-j*.283,.037,W*(j===2?.435:.731),.168,0x578495)
  for(let i=0;i<4;i++)for(let j=0;j<9;j++){
    if(i>1&&g.r()>.41)continue
    const x=W*.501+(j-4)*b/9.65+.071*g.r(),y=2.716-i*.463+g.r()*.095
    const dy=(g.r()-.5)*.073
    g.quad([x-.137,y-.191,.122],[x+.134,y-.195+dy,.127],[x+.138,y+.184+dy,.097],[x-.129,y+.201,.103],i>1?0xbab8ad:0xefede6)
    for(let k=0;k<5;k++)panel(x,y+.146-.062*k,.132,.201,.014,k===0?0x676255:0xa19e98)
  }
  garabato(g,W*.877,W,1.618,0x457d91,.048)
}

// El letrero bajo del comedor queda junto al galpón, con cinco tramos
// marcados por pilastras blancas y una puerta de dos hojas en el centro.
function comedorUto(g,detalle){
  const {W,H,panel,box,band}=g
  const acero=0x828885
  if(!detalle){
    zocalo(g,.582,0xa99276)
    for(const [f,b] of [[.191,.378],[.612,.059],[.838,.311]])box(W*f,.69,.098,W*b,.083,.214,cal)
    band(H-.089,.17,.726,0xefe6cf)
    for(const f of [.009,.185,.368,.587,.759,.991])box(W*f,H*.534,.209,.298,H*.923,.452,cal)
    panel(W*.48,1.546,.061,W*.169,2.865,0x9ba7ab,'metal')
    panel(W*.48,3.555,.061,W*.169,1.211,0x595c59,'oficina')
    panel(W*.668,1.203,.073,W*.057,2.179,acero,'metal')
    box(W*.668,4.664,.015,W*.052,.941,.023,0xcabdaa)
  }else{
    const x=W*.48
    g.frame(x,2.148,.166,W*.169,4.067,acero,.054,.073)
    box(x,2.121,.097,.071,4.041,.074,0x687174)
    for(let j=0;j<=10;j++)panel(x,2.996+.098*j,.156,W*.168,.035,0xaab7ba)
    for(let j=-5;j<=5;j++)panel(x+W*.015*j,3.521,.144,.04,1.178,0x949998)
    for(const s of lados)for(let j=0;j<=10;j++)g.line(x,.16+.166*j,x+s*W*.083,1.169+.166*j,.106,.018,0x6d777b)
    prohibido(g,x,2.66,.203)
    for(const [a,b,c] of [[.065,.138,0x2d3843],[.215,.323,0xa84543],[.62,.655,0x434649],[.818,.946,0x59878e]])garabato(g,W*a,W*b,1.196,c)
    box(W*.634,1.781,.16,.267,.452,.269,acero)
  }
  for(const [f,ancho] of [[.097,.155],[.276,.155],[.669,.05],[.871,.197]]){
    vidrio(g,detalle,W*f,W*ancho,3.163)
    if(ancho<.1)vidrio(g,detalle,W*f,W*ancho,5.979)
    else ventana(g,detalle,W*f,5.946,W*ancho,1.37,acero,'espejo',.069,5)
  }
  ventana(g,detalle,W*.478,5.946,W*.192,1.37,acero,'espejo',.066,6)
}

function kioscoUto(g,detalle){
  const {W,H,box,panel,label,band}=g
  const rojo=0xbb2732
  if(!detalle){
    panel(W*.591,.736,.027,W*.818,1.203,rojo)
    panel(W*.591,1.113,.035,W*.818,.125,cal)
    band(5.978,.291,.523,0xe2dfd6)
    band(H-.196,.295,.442,0xe2dfd6)
    box(W*.721,3.019,.541,W*.548,1.009,.915,rojo)
  }else{
    label('Coca-Cola',W*.869,3.217,1.013,W*.247,.215,cal)
    label('Comparte',W*.869,2.838,1.013,W*.213,.122,cal)
    for(let i=0;i<3;i++){
      const x=W*(.479+i*.08)
      g.ring(x,3.221,1.016,0,0,.103,i===0?0xa79079:0xf5cf99)
      g.quad([x-.153,2.665,1.018],[x-.065,3.116,1.02],[x+.102,3.116,1.019],[x+.194,2.71,1.019],i===0?0xe8e1cf:i===1?0xdc8876:cal)
    }
    for(const s of lados){
      const x=W*(.735+s*.111)
      box(x,.644,.161,.272,.871,.177,rojo)
      label('Coca',x,.759,.256,.267,.12,cal)
    }
    for(let i=0;i<4;i++)panel(W*.741,2.477-i*.056,.184,W*.255,.031,hierro)
    box(W*.372,.998,.122,.31,.513,.156,0xcfb798)
  }
  vano(g,detalle,W*.099,W*.169,2.462,hierro,'cochera',0x734e3a)
  vano(g,detalle,W*.744,W*.246,2.451,hierro,'abarrotes',0x9d846a)
  ventana(g,detalle,W*.371,2.043,W*.215,1.024,hierro,'oficina',.058,2)
  ventana(g,detalle,W*.551,4.667,W*.633,1.392,hierro,'espejo',.082,3)
  ventana(g,detalle,W*.498,7.552,W*.754,1.301,hierro,'espejo',.053,5)
}

// En esta casa se alternan paños lisos y rústicos. Las baldosas en rombos
// de la acera sólo acompañan este frente, entre la tienda y el almacén.
function dameroLeon(g,detalle){
  const {W,H,box,panel,band}=g
  const rosa=0xbc9484,crema=0xeadfd2,reborde=0x8c5549
  const ejes=[.052,.235,.481,.717,.909],anchos=[.084,.092,.098,.087,.094]
  if(!detalle){
    zocalo(g,1.038,0xba9b83,'estuco')
    panel(W/2,1.907,.012,W,1.574,0xf7ebe0,'baldosa')
    band(H-.117,.147,.228,reborde)
    for(const y of [1.184,1.673,2.162,2.65])band(y,.035,.074,reborde)
    box(W*.411,5.047,.267,.046,2.809,.053,reborde)
    g.flag(W*.411,5.165,.276,.764,1.164,[0xb52420,0xe3be3d,0x25814f])
    let a=0
    for(let j=0;j<=ejes.length;j++){
      const f=ejes[j]||1,b=f-(anchos[j]||0)/2
      if(b>a){
        for(const y of [3.414,6.573]){
          box(W*(a+b)/2,y,.082,W*(b-a),1.581,.201,reborde)
          panel(W*(a+b)/2,y,.185,W*(b-a)-.056,1.512,rosa,'estuco')
        }
      }
      if(!anchos[j])break
      a=f+anchos[j]/2
      for(const y of [3.414,6.573])panel(W*f,y,.037,W*anchos[j],1.528,crema)
    }
  }else{
    const n=Math.round(W/.281)
    const pt=(a,b)=>[a*W/n,.123,.035+b*.273]
    for(let i=0;i<n;i++)for(let j=0;j<7;j++){
      const hilera=Math.abs(3-j)
      const blanco=Math.abs((i%10)-5)===hilera||Math.abs((i%10)-5)===5-hilera
      g.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),blanco?0xe2d5bf:0xbb9587)
    }
  }
  for(const [i,f] of ejes.entries()){
    const x=W*f,b=W*anchos[i]
    ventana(g,detalle,x,4.979,b-.131,1.446,0x997347,'cristal',.051,3)
    if(detalle)for(const dy of [-.306,.128])panel(x,4.979+dy,.134,b-.11,.028,0xb19767)
    if(i===0||i===3){
      vano(g,detalle,x,i===0?1.192:1.046,2.389,0x906d48,i===0?'oficina':'madera',i===0?0x766d5a:0xffe7a6,.078)
      continue
    }
    ventana(g,detalle,x,1.891,b+.031,1.319,reborde,'visillo',.077,3)
    if(detalle){
      for(let j=-5;j<=5;j++)box(x,1.898+j*.121,.186,b+.167,.031,.035,0xe0ca99)
      for(let j=-2;j<=2;j++)box(x+b*.201*j,1.911,.192,.036,1.347,.046,0xe0ca99)
    }
  }
}

function almacenLeonPotosi(g,detalle){
  const {W,H,p,box,band,panel,label}=g
  const potosi=p.calle==='POTOSÍ',marco=0x908e81
  if(!detalle){
    zocalo(g,1.076,0x999996)
    band(3.74,2.352,.177,p.color)
    band(H-.107,.191,.211,0xc8c6bb)
  }
  if(p.ochava){
    vano(g,detalle,W*.544,1.683,2.405,marco,'madera',0xb9b4a8)
    if(!detalle)box(W/2,5.508,.09,W,1.508,.181,p.color)
    return
  }
  if(potosi){
    vano(g,detalle,W*.578,W*.222,2.466,marco,'cochera',0xa7a4a3)
    vano(g,detalle,W*.876,W*.171,2.462,marco,'abarrotes',0x877c69)
    if(detalle){
      panel(W*.872,3.166,.209,W*.236,.927,0xc8c9c2,'estuco')
      for(const [i,letra] of [...'COMERCIAL'].entries()){
        const y=3.391-.0067*(i-4)**2
        const x=W*(.872+.0206*(i-4))
        label(letra,x-.026,y-.017,.226,.232,.24,0x945656)
        label(letra,x,y,.242,.232,.24,0x417e95)
      }
      label('EN GRAL.',W*.884,2.969,.247,W*.149,.177,0x79978a)
      garabato(g,W*.716,W*.788,1.368,0x3294a7,.031)
    }
  }else if(detalle){
    panel(W*.417,3.706,.228,3.225,1.334,0xd0b8a0,'estuco')
    g.frame(W*.417,3.706,.266,3.193,1.313,0x904539,.034,.062)
    g.ring(W*.417,3.706,.246,.313,.312,.074,0x85443c)
  }
  for(const f of potosi?[.254]:[.153,.486,.797]){
    const x=W*f,b=W*(potosi?.227:.201)
    ventana(g,detalle,x,1.863,b,1.274,marco,'visillo',.043,3)
    if(detalle){
      for(let j=-3;j<=3;j++)box(x,1.871+.158*j,.171,b,.039,.048,cal)
      rejas(g,x,1.871,.174,b,1.182,marco)
    }
  }
  for(const f of potosi?[.174,.512,.828]:[.214,.734])
    ventana(g,detalle,W*f,5.354,W*(potosi?.218:.314),1.247,0x685d51,'visillo',.209,4)
}
export const desdeRodriguez={
  alerosRodriguezPotosi,garitaPotosi,patioComedor,accesoComedorUto,comedorUto,
  kioscoUto,dameroLeon,almacenLeonPotosi,
}
