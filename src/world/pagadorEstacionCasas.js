import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { banderola } from './localesCentro'

const vino=0x873c32,gris=0x928b80,azul=0x245693,verde=0x386863

function ventanaBaja(g,detalle,x,b,h,y,color,tela='visillo'){
  ventana(g,detalle,x,y,b,h,color,tela,.061)
  if(detalle)rejas(g,x,y,.189,b,h,color)
}

function erosion(g){
  const {W,H,r,quad}=g
  for(let x=0;x<W;){
    const a=Math.min(x+.32+r()*.802,W),h=.047+r()*.305
    quad([x,H-.101,.017],[a,H-.101,.017],[a,H-h,.017],[x,H-h*1.73,.017],r()<.7?0xb8a68f:0xc5b197)
    x=a
  }
}

function rosaEntel(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.697,0xa07862)
    g.band(H-.126,.216,.321,0x976f58)
    box(W*.692,3.266,.219,4.518,.087,.468,0x906c4d,-.174)
  }else{
    erosion(g)
    garabato(g,W*.274,W*.43,.973,0x856b65)
  }
  for(const f of [.518,.81])vano(g,detalle,W*f,1.584,2.956,0xd4c7ad,'madera',0xe3c39d)
  ventanaBaja(g,detalle,W*.157,1.413,1.752,1.971,cal)
}

// Publicidad del solar de Panorama. Tanto el croquis de la torre como
// las hojas de calamina y la puerta de listones se dibujan en el alzado.
function panoramaPagador(g,detalle){
  const {W,H,box,panel,quad,label,ring}=g
  const cartel=W*.462, b=7.637
  if(!detalle){
    const chapa=[0x98765c,0x8f9385,0x525f65,0x937459,0x595e5e,0x9a8a75,0x7c8a89,0x655b51,0x9e7855]
    box(W/2,H/2,-.085,W,H,.153,0x866854)
    for(const [i,color] of chapa.entries()){
      const paso=W*.637/chapa.length
      panel((i+.5)*paso,H/2,.003,paso,H-i%3*.069,color,'metal')
      if(i%3===0)box(i*paso+.051,H/2,.053,.173,H+.093,.207,0xbfae99)
    }
    for(let i=0;i<20;i++)box(W*(.637+(i+.5)*.363/20),H*.486,.022,W*.0176,H*.961,.116,[0x806149,0x73533a,0x6a4b3c][i%3])
    for(const h of [.513,2.463])box(W*.818,h,.114,W*.357,.113,.092,0x614636)
    for(const s of lados)box(cartel+s*2.631,4.011,-.724,.228,7.968,.241,0x665447)
    box(cartel,5.787,-.528,b,4.702,.168,0xbdb8af)
    panel(cartel,5.787,-.433,b-.108,4.611,0xf0e9da)
    panel(cartel-.683,7.559,-.402,6.107,.909,azul)
    quad([cartel-3.739,3.509,-.401],[cartel+.255,3.509,-.401],[cartel+1.086,7.152,-.401],[cartel-3.739,7.152,-.401],0x6799a9)
    panel(cartel-1.783,3.821,-.387,3.872,.604,0xf9b934)
    for(const x of [W*.189,W*.371]){
      panel(x,1.937,.079,1.025,1.339,0xe7d7ac)
      panel(x,2.237,.085,.972,.568,0xb3332d)
      panel(x,1.652,.086,.831,.463,cal,'afiches')
    }
    return
  }
  for(const x of [W*.189,W*.371]){
    label('QUECHUA',x,2.358,.092,.844,.161,cal)
    label('AYMARA',x,2.134,.092,.792,.158,cal)
  }
  for(const s of lados)g.line(W*.818,1.427,W*(.817+.163*s),.642,.143,.122,0x6d4e38)
  label('Panorama',cartel-.743,7.552,-.39,5.361,.658,cal)
  ring(cartel+2.898,7.551,-.378,.001,.001,.473,0xf7b128,20)
  label('3',cartel+2.898,7.55,-.362,.48,.638,0x344b68)
  const x=cartel-1.867
  for(let j=0;j<8;j++){
    const y=4.291+j*.315
    panel(x,y,-.353,1.871,.252,0xeee7ce)
    panel(x+.943,y,-.347,.421,.259,0xb19473)
    for(const s of lados)panel(x+s*.429,y,-.327,.557,.158,0x52687a)
    panel(x,y-.127,-.321,2.119,.065,0x353c52)
  }
  panel(x,5.471,-.308,.218,2.482,0xca7c49)
  for(const [i,word] of ['La comodidad','de su hogar','en un departamento'].entries())
    label(word,cartel+2.113,6.211-i*.478,-.322,2.913,.279,0x28547a)
  for(let i=0;i<3;i++){
    ring(cartel+1.012+i*.988,4.349,-.313,.001,.001,.449,0x30658c)
    ring(cartel+1.012+i*.988,4.349,-.302,.001,.001,.361,[0xc18054,0x92a995,0xd6b577][i])
  }
}

// El antepecho de cada módulo tiene un recorte oblicuo. Las dos
// barandas quedan visibles hacia la crujía vecina.
function balconesFni(g,detalle){
  const {W,H,panel,box,band,quad}=g
  const b=W/8,marfil=0xeeeadd
  if(!detalle){
    zocalo(g,3.284,0xb8afa0,'cemento')
    for(const y of [3.397,6.698,H-.181])band(y,.232,1.109,marfil)
    for(let i=0;i<=8;i++)box(.137+(W-.274)*i/8,H/2,.288,.274,H,.694,0xe5e1d6)
    for(const f of [.123,.876])box(W*f,6.841,.539,.367,6.662,1.062,0xe2decf)
  }
  for(let i=0;i<8;i++){
    const a=i*b,x=a+b/2
    if(!i)vano(g,detalle,x,b-.617,2.839,cal,'cochera',0xd0cebf)
    else ventanaBaja(g,detalle,x,b-.711,1.829,1.929,cal,'cristal')
    for(let j=0;j<2;j++){
      const y=3.469+3.29*j
      ventana(g,detalle,x,y+1.563,b-.588,2.288,cal,(i+2*j)%3?'visillo':'oficina',.083,4)
      if(!detalle){
        box(x,y+.114,.936,b-.043,.312,.216,marfil)
        const s=i<4?1:-1
        const l=x-s*(b/2-.027),r=x+s*.386
        quad([l,y+.121,1.051],[r,y+.121,1.051],[r-s*.359,y+.913,1.051],[l,y+.913,1.051],marfil)
        box((l+r)/2-s*.194,y+.885,.973,Math.abs(r-l)-.339,.088,.193,0xd6d2c7)
      }else {
        for(const h of [.546,.931])box(x,y+h,.989,b-.072,.046,.061,0xe8e7df)
        panel(x+(i<4?.957:-.957),y+.572,.997,.039,.671,cal)
      }
    }
  }
}

function postaPagador(g,detalle){
  const {W,H,panel,box,band,label}=g
  if(!detalle){
    zocalo(g,.791,0x898779)
    g.panel(W/2,.911,.024,W,.093,0xb9af9f)
    band(3.882,.136,.178,0xdfd9cd)
    band(H-.127,.249,.355,0xe5dbcd)
    panel(W*.527,3.473,.149,2.914,.649,cal)
  }else{
    label('CONSULTA MÉDICA',W*.527,3.52,.169,2.771,.211,vino)
    for(const s of lados)panel(W*.527+s*.68,3.303,.165,.887,.049,0xb2a495)
  }
  for(const f of [.166,.526,.835]){
    const x=W*f
    vano(g,detalle,x,1.312,2.816,vino,'madera',0xca8f80)
    if(!detalle){
      g.frame(x,1.584,.124,1.503,2.946,0xd5cbbd,.128,.133)
      box(x,3.102,.164,2.067,.115,.351,0xddd4c5)
      panel(x,2.744,.155,1.27,.41,vino,'malla')
    }
  }
}

function tejaInternet(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    zocalo(g,.694,0x9a8271)
    band(H-.035,.132,.513,0x9e5539)
    band(H-.168,.149,.204,0x896140)
  }else{
    erosion(g)
    for(let x=.176;x<W;x+=.545)box(x,H-.222,.217,.085,.171,.512,0x754c39)
    g.grille(W*.321,1.505,.17,2.635,2.678,.398,verde)
  }
  vano(g,detalle,W*.321,2.683,2.691,verde,'cochera',0x7ca59c)
  ventanaBaja(g,detalle,W*.777,1.138,1.351,1.862,nogal)
}

function internetPagador(g,detalle){
  const {W,H,panel,box,label}=g
  if(!detalle){
    zocalo(g,.691,0x8b8877)
    g.band(H-.097,.139,.316,0xb69e84)
    for(const [f,c] of [[.469,0x35778f],[.826,verde]]){
      const x=W*f
      box(x,1.598,.052,2.833,2.988,.113,c)
      panel(x,1.474,.12,2.437,2.572,cal,'libros')
      panel(x,3.04,.157,3.278,.599,f>.5?verde:cal)
      for(const s of lados)panel(x+s*1.143,1.502,.149,.277,2.621,0x8d998b,'cortinaMetal')
    }
    panel(W*.703,1.566,.143,.698,.969,cal,'afiches')
    box(W*.828,2.776,.354,2.69,.135,.757,verde,-.134)
  }else{
    erosion(g)
    label('IMPRESIONES',W*.469,3.054,.164,2.979,.289,0x326682)
    label('INTERNET',W*.826,3.088,.164,2.636,.334,cal)
    banderola(g,W*.724,3.649,'INTERNET JUEGOS','verde',false,1.313)
    garabato(g,.21,.971,1.103,0x847468)
  }
  ventanaBaja(g,detalle,W*.169,1.437,1.714,1.873,nogal)
}

function esquinaGrisPagador(g,detalle){
  const {W,H,p,band,panel}=g
  if(!detalle){
    zocalo(g,.637,0x97958e)
    for(const y of [.779,2.574,2.939,H-.251])band(y,.084,.087,cal)
    band(H-.079,.145,.271,0xe4e0d9)
    for(let x=.357;x<W;x+=.692)panel(x,.458,.024,.029,.604,cal)
    panel(W/2,.459,.025,W,.024,cal)
  }
  if(p.ochava){
    vano(g,detalle,W/2,1.81,2.764,vino,'madera',0xb8856b,.101)
    if(detalle)g.grille(W/2,1.52,.227,1.799,2.704,.435,vino)
  }else if(p.calle==='PAGADOR'){
    for(const f of [.07,.174,.379])vano(g,detalle,W*f,1.281,2.669,nogal,'madera',0xc38a7a,.1)
    for(const f of [.275,.507,.747])ventanaBaja(g,detalle,W*f,1.42,1.663,1.731,nogal,'cortina')
    vano(g,detalle,W*.632,2.237,2.705,hierro,'cortinaMetal',0x6e706d,.106)
    vano(g,detalle,W*.893,1.941,2.713,gris,'porton',0x8e877a,.101)
    if(detalle){
      g.grille(W*.893,1.481,.207,1.942,2.686,.339,hierro)
      garabato(g,W*.416,W*.471,.919,0x646369)
      g.plano(W*.747+.727,.161,W*.747+.181,.624).panel(.357,1.808,0,.702,1.391,0xb5a485,'madera')
    }
  }else {
    for(const f of [.161,.791])ventanaBaja(g,detalle,W*f,1.319,1.488,1.799,nogal)
    vano(g,detalle,W*.478,1.447,2.606,nogal,'madera',0xb18574,.105)
  }
}

function copiasPagador(g,detalle){
  const {W,H,box,panel,line,label}=g
  const x=W*.495, a=W*.843
  if(!detalle){
    zocalo(g,.573,0x896c60)
    g.band(H-.128,.198,.242,0xad665a)
    panel(x,2.291,.031,4.378,3.817,0x78a69a)
    panel(x,2.397,.043,3.561,3.157,cal)
    for(const s of lados)line(x,4.141,x+s*2.644,3.407,.147,.174,cal)
    box(a,1.577,.046,3.289,2.936,.082,0x28607b)
    panel(a,1.524,.113,2.634,2.698,cal,'libros')
    for(const s of lados)panel(a+1.457*s,1.591,.098,.35,2.807,cal)
    panel(a,3.164,.077,3.755,.663,0xe9e4cb)
    for(const f of [.314,.686])g.ring(W*f,2.864,.065,.001,.001,.513,azul)
  }else{
    for(const f of [.314,.686])label('tigo',W*f,2.898,.076,.711,.334,cal)
    banderola(g,a+1.624,3.692,'FOTOCOPIAS','azul',true)
    label('FOTOCOPIAS',a,3.198,.097,3.328,.364,vino)
    for(const s of lados)for(const [j,c] of [...'COPIAS'].entries())label(c,a+s*1.454,2.578-j*.394,.148,.214,.217,azul)
    garabato(g,W*.221,W*.339,.982,0x835946)
  }
  vano(g,detalle,x,1.502,2.935,verde,'madera',0xe3a180,.071)
  for(const f of [.102,.232])vano(g,detalle,W*f,1.948,2.65,gris,'cortinaMetal',0xa6a59f)
}

function tigoPagador(g,detalle){
  const {W,H,band,label}=g
  if(!detalle){
    zocalo(g,.571,0x8c8883)
    band(H-.137,.211,.304,0x777973)
    for(let i=0;i<3;i++)g.ring(W*(.251+i*.25),3.371,.045,.001,.001,.708,0x144181,18)
  }else for(let i=0;i<3;i++)label('tigo',W*(.251+i*.25),3.401,.086,1.211,.534,cal)
  for(const s of lados){
    const x=W*(.5+s*.123)
    vano(g,detalle,x,1.359,2.478,cal,'cochera',0xfffdf5)
    if(!detalle){
      g.panel(x,1.413,.087,1.311,2.431,0xe7e8df,'cemento')
      for(let k=-3;k<=3;k++)g.panel(x+k*.169,1.414,.093,.024,2.376,0xbab8b0)
      g.panel(x,2.248,.096,1.259,.282,0x4a565d,'malla')
    }
    ventanaBaja(g,detalle,W*(.5+s*.372),1.557,1.501,1.742,cal)
  }
}

function blancoPagador(g,detalle){
  const {W,H,panel}=g
  if(!detalle){
    zocalo(g,.728,gris)
    g.band(H-.112,.139,.334,0x877e70)
    panel(W*.509,2.833,.127,1.718,.549,0x86513a,'malla')
  }else{
    erosion(g)
    garabato(g,W*.637,W*.87,1.117,0x8a7465)
  }
  for(const f of [.167,.824])ventanaBaja(g,detalle,W*f,1.197,1.639,1.899,nogal)
  vano(g,detalle,W*.509,1.701,2.972,nogal)
}

function farmaciaPagadorSur(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,.692,0xa98579)
    for(let i=0;i<3;i++)panel(W*(i+.5)*.663/3,H-.815,.027,W*.221,1.631,cal,'ladrillo')
    box(W*.333,H-.353,.035,W*.661,.132,.179,0xa39783)
    for(const y of [3.472,H-1.683])g.band(y,.177,.184,0xead2b2)
    box(W*.248,3.099,.162,4.278,.708,.229,0x2d88b0)
    panel(W*.786,1.554,.108,2.783,2.746,cal,'botica')
    panel(W*.786,3.024,.147,3.292,.682,cal)
    for(const s of lados)panel(W*.786+s*1.446,1.537,.136,.265,2.685,0xe1d9c7,'cortinaMetal')
  }else{
    label('entel',W*.248,3.087,.291,2.122,.488,cal)
    label('FARMACIA',W*.782,3.044,.162,2.886,.304,azul)
    banderola(g,W*.633,4.632,'FARMACIA','azul',true)
  }
  for(const f of [.134,.355])vano(g,detalle,W*f,1.781,2.601,nogal,'cortinaMetal',0xc8b5a3)
  for(const f of [.167,.513,.817])ventana(g,detalle,W*f,5.203,1.648,1.717,nogal,'cortina')
}

export const casasPagadorEstacion={
  rosaEntel,panoramaPagador,balconesFni,postaPagador,tejaInternet,internetPagador,
  esquinaGrisPagador,copiasPagador,tigoPagador,blancoPagador,farmaciaPagadorSur,
}
