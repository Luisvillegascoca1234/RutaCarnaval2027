import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, zocalo, vano, garabato, cipres } from './potosiNorteCasas'

const borde=0x8e4332, teja=0xb56748

function faldon(g,detalle,x,b,y,d,fondo,h,color=teja,metal=false){
  const l=Math.hypot(fondo,h),r=-Math.atan2(h,fondo)
  if(!detalle)g.box(x,y+h/2,d-fondo/2,b,.079,l,color,r)
  else{
    const n=Math.ceil(b/(metal?.151:.187))
    for(let j=0;j<n;j++)g.box(x+((j+.5)/n-.5)*b,y+h/2+.053,d-fondo/2,metal?.031:.105,metal?.041:.104,l,color,r)
  }
}

// La casa detrás del muro ya está levantada sobre Potosí. Sólo se
// agregan la galería lateral, los paños de tapia y el portón de Lira.
function tapiaJardinLira(g,detalle){
  const {W,H,box,panel,band,plano,p}=g
  if(!detalle){
    zocalo(g,.394,0x95836c)
    band(H-.081,.132,.302,0x977354,-.106)
    box(W/2,H/2,-.131,W,H,.222,0xc0aa8a)
  }
  faldon(g,detalle,W/2,W,H,.245,.624,.096,0xaa7656)
  if(p.ochava){
    if(detalle)garabato(g,.104,W*.868,1.634,0x655146)
    return
  }
  const x=2.142,b=3.278
  if(!detalle){
    panel(x,1.553,.056,b,2.913,0xa4483c,'estuco')
    for(const s of lados){
      const u=x+s*(b/2+.231)
      box(u,1.695,-.037,.446,3.29,.341,0x938162)
      panel(u,1.672,.142,.443,3.24,0xc2ac85,'piedra')
      panel(x+s*.744,1.703,.097,1.204,1.963,0xb15044)
    }
    box(x,1.582,.092,.035,2.821,.056,0x6d463a)
    box(W*.996,3.081,-.087,.286,.704,.277,0xbaa281)
    box(W*.824,4.15,-6.019,5.759,6.848,3.918,0xad997d)
    box(W*.824,4.052,-3.873,5.872,.279,.483,0xc4ae90)
    box(W*.824,7.473,-5.731,6.121,.206,4.829,0x9e5945)
    cipres(g,W*.647,-4.417,4.315,1.113)
    cipres(g,W*.174,-6.617,4.789,.943)
  }else{
    for(const s of lados){
      const u=x+s*.744
      g.label('No estacionar',u,2.726,.116,1.308,.155,cal)
      g.ring(u,1.832,.111,0,0,.223,cal,16)
      g.label('E',u,1.822,.116,.206,.267,hierro)
      g.line(u-.161,1.677,u+.158,1.994,.127,.026,0xaa3b2d)
    }
    for(let u=4.214;u<W;u+=1.07)box(u,1.576,.018,.059,2.204,.046,0xb39d7c)
    for(let u=5.346;u<W-1.156;u+=3.626)g.plano(u,-.232,u,.124).line(.134,H+.013,.329,H+.561,0,.054,0x6e5142)
    for(let k=0;k<4;k++)g.line(5.24,H+.077+k*.166,W-.481,H+.077+k*.166,.036,.012,0x937663)
    garabato(g,W*.276,W*.369,1.331,0x596250,.051)
    garabato(g,W*.864,W*.939,1.543,0x6d6052,.063)
  }
  const galeria=plano(W*.824-2.873,-4.048,W*.824+2.873,-4.048)
  for(const [f,y] of [[.25,2.386],[.708,2.386],[.358,6.145]])ventana(galeria,detalle,galeria.W*f,y,1.767,1.683,cal,'visillo',.041,3)
}

function damero(g,detalle,n,rayas=false){
  if(!detalle)return
  const {W,box}=g
  for(let i=0;i<n;i++)for(let j=0;j<2;j++)box(W*(i+.5)/n,.108,.396+j*.668,W/n-.009,.051,.662,(i+(rayas?0:j))%2?0xaf7965:0xd6ba91)
}

function molduras(g,detalle){
  const {W,box,panel}=g
  for(const y of [3.847,6.941]){
    if(!detalle)box(W/2,y,.081,W,.269,.059,0xb48669)
    else{
      const n=Math.ceil(W/.254)
      for(let j=0;j<n;j++){
        const u=(j+.5)*W/n
        panel(u,y,.12,W/n,.241,j%2?0xbe9577:0xa97051)
        g.ring(u,y,.13,.023,.025,.064,j%3?0x434a4a:0xe3c59c,6)
      }
      for(const s of lados)box(W/2,y+s*.14,.117,W,.032,.034,0x78513a)
    }
  }
}

function portonBlanco(g,detalle,x,b){
  const {box,panel}=g
  if(!detalle){
    panel(x,1.695,.047,b,3.089,0xc0baae)
    const w=b/5
    for(let i=0;i<5;i++){
      const u=x-b/2+(i+.5)*w
      box(u,1.69,.066,w-.022,3.051,.054,0xe3ded4)
      for(const lado of lados)panel(u+lado*w*.158,2.899,.104,w*.254,.349,0x9c8d81,'oficina')
    }
    box(x,.163,.326,b+.109,.103,.623,0xc4b398,.088)
  }else{
    const w=b/5
    for(let i=0;i<5;i++){
      const u=x-b/2+(i+.5)*w
      for(let j=0;j<4;j++)for(const lado of lados){
        const y=.509+j*.589, centro=u+w*.163*lado
        panel(centro,y,.109,w*.301,.461,0xbdbab0)
        panel(centro,y,.119,w*.245,.397,cal)
      }
    }
    box(x-.061,1.683,.147,.043,.136,.082,0x77614c)
  }
}

// Dos miradores con esquinas oblicuas y una franja vertical alicatada
// separan los dos garajes del consultorio.
function consultorioLira(g,detalle){
  const {W,H,box,panel,plano}=g
  const crema=0xf1ddbc, oro=0xd39864
  if(!detalle){
    zocalo(g,3.297,0xb75c3f,'azulejos')
    box(W/2,6.527,.065,W*.243,6.612,.191,oro)
    box(W/2,H-.298,.059,W*.325,.873,.956,oro)
    for(const s of lados){
      const x=W*(.5+.105*s)
      box(x,6.318,.196,.073,6.131,.114,cal)
      box(x,3.395,.464,.074,.091,.939,cal,-.264)
    }
  }else{
    for(let j=0;j<9;j++)box(W/2,3.453+j*.694,.176,W*.213,.037,.031,cal)
    for(let j=-2;j<=2;j++)box(W*.5+j*W*.043,6.283,.176,.031,5.681,.039,cal)
    for(const s of lados){
      const x=W/2+s*.356
      panel(x,1.124,.066,.317,.476,0xe3cbb1)
      g.frame(x,1.132,.118,.326,.486,hierro,.021,.051)
    }
  }
  ventana(g,detalle,W*.501,2.537,W*.194,1.197,0x3e3934,'verde',.058,4)
  if(detalle)rejas(g,W*.501,2.526,.161,W*.198,1.265,hierro)
  for(const s of lados){
    const x=W*(.5+.309*s),b=W*.382,izq=x-b/2,der=x+b/2
    portonBlanco(g,detalle,x,b*.816)
    const a=s<0?izq:izq+.49,c=s>0?der:der-.49
    if(!detalle){
      box(x,6.453,.178,b,6.229,.392,crema)
      box((a+c)/2,6.455,.62,c-a,6.226,.583,crema)
      box(x,H+.163,.451,b,.837,.917,oro)
      box(x,3.369,.451,b,.117,.918,0xac754c)
      box(x,H+.596,.436,b+.083,.107,1.071,0xb98559)
    }
    const paños=[plano(a,.915,c,.915),s<0?plano(c,.915,der,.337):plano(izq,.337,a,.915)]
    for(const f of paños){
      const w=f.W
      if(!detalle){
        f.panel(w/2,6.543,.006,w,6.224,crema)
        for(const y of [4.294,7.355])f.box(w/2,y,.115,w+.013,.098,.217,borde)
      }
      molduras(f,detalle)
      for(const y of [5.245,8.416]){
        ventana(f,detalle,w/2,y,w-.066,1.773,0x9c927e,'visillo',.074,w>1?4:2)
        if(detalle&&w>1){
          f.frame(w*.485,y+.14,.169,w*.355,1.435,0x9a8c78,.056,.086)
          f.box(w*.481,y-.581,.196,w*.365,.056,.145,0xc7b79c)
        }
      }
    }
  }
  damero(g,detalle,10)
  if(detalle){
    // El letrero cuelga de la medianera, perpendicular a la acera.
    const x=W-.137
    box(x,3.824,1.66,.149,.773,1.126,0x425760)
    for(const s of lados){
      const y=3.824+.241*s
      box(x,y,.994,.039,.05,.325,hierro)
      const cara=plano(x+s*.08,1.66+s*.532,x+s*.08,1.66-s*.532)
      cara.panel(.532,3.831,.009,1.064,.729,0x38637e)
      cara.panel(.532,3.984,.019,.994,.286,0x6893a7)
      cara.label('CONSULTORIO',.532,3.991,.032,.897,.108,cal)
      cara.label('ODONTOLÓGICO',.532,3.711,.032,.941,.106,cal)
      const u=W*(.5+.303*s)
      g.ring(u,4.111,1.052,0,0,.081,0x4b3833)
      box(u,4.168,1.113,.046,.16,.176,hierro,-.427)
    }
  }
}

function zaguanLira(g,detalle){
  const {W,H,box,panel}=g
  const celeste=g.p.celeste,c=celeste?0x849eab:0x725247
  const ancho=W-.444
  if(!detalle){
    box(W/2,.124,-2.012,W,.107,4.042,0xa48769)
    box(W/2,1.814,-4.012,W,3.617,.272,0x9d7457)
    for(const s of lados)box(W*.5+s*(W*.5-.117),H/2,-.089,.234,H,.377,0xad9376)
    if(celeste){
      panel(W/2,1.085,.027,ancho,1.887,0xb9c8c7,'metal')
      for(let f=0;f<4;f++)box(W*.5,.142+f*.978,.066,ancho,.069,.069,c)
      g.arch(W/2,H+.018,.059,.376,.433,.079,0x977557,0x725545,13,.072)
      g.line(.018,H,W/2,H+.614,.073,.121,c)
      g.line(W/2,H+.614,W-.018,H,.073,.121,c)
    }else{
      panel(W/2,1.798,-1.973,W,3.137,0x9b8377,'madera')
      g.arch(W/2,2.442,.132,ancho/2,.647,.057,c,null,22,.054)
      for(const s of lados)box(W/2+s*.742,.174,.797,.247,.085,1.491,0xb49e7f,.076)
    }
    box(W/2,H-.143,.13,W,.149,.447,0xbaa989)
  }else{
    g.railing(W/2,celeste?1.968:.212,.064,ancho,H-(celeste?2.106:.519),c,!celeste)
    box(W/2,H*.487,.101,.099,H-.234,.091,c)
  }
  if(!celeste)faldon(g,detalle,W/2,W+.121,H,.648,1.659,.459)
}

function listelesLira(g,detalle){
  const {W,H,box,panel,band,plano}=g
  const tono=0xe1c9b1
  if(!detalle){
    zocalo(g,1.517,0xb79c7c,'azulejos')
    for(const h of [2.134,2.79,3.526,4.343,5.306,6.173])band(h,.027,.023,0x887369)
    box(W*.286,H-.09,.289,W*.567,.196,1.429,borde)
    g.line(W*.514,H+.671,W-.017,H,.426,.189,0xc49f85)
    g.quad([W*.514,H,.002],[W,H,.002],[W*.514,H+.669,.002],[W*.514,H,.002],tono)
    for(const f of [.52,.849])for(let j=0;j<3;j++)panel(f*W+j*.164,4.051,.043,.073,.83,borde)
    box(W*.741,3.631,.039,W*.167,.083,.124,borde)
  }
  for(const [x,b] of [[.237*W,.353*W],[.672*W,.231*W]]){
    const a=x-b/2,e=x+b/2,quiebre=e-(x<W*.5?.482:0)
    const f=plano(a,.736,quiebre,.736)
    if(!detalle){
      const h=x<W*.5?H:H+.489
      box((a+quiebre)/2,(h+3.489)/2,.349,quiebre-a,h-3.489,.757,tono)
      box((a+quiebre)/2,h-.034,.457,quiebre-a+.211,.125,1.054,x<W*.5?borde:0xe9d6b6)
    }
    const partes=[f]
    if(x<W*.5)partes.push(plano(quiebre,.736,e,.107))
    for(const parte of partes){
      const w=parte.W
      if(!detalle){
        parte.panel(w/2,4.983,.011,w,2.967,tono)
        for(let j=0;j<3;j++){
          const pieza=parte===f?w*(.718+j*.072):w
          parte.box(parte===f&&partes.length===2?w-pieza/2:w*.5,3.804+.331*j,.077,pieza,.189,.087,borde)
        }
      }
      ventana(parte,detalle,w*.5,5.808,w*.763,1.609,0x874831,'visillo',.064,parte===f?4:2)
    }
  }
  for(const f of [.493,.841])ventana(g,detalle,W*f,5.477,.433,1.579,borde,'cortina',.051,1)
  for(const [f,w] of [[.494,.879],[.702,1.437]])vano(g,detalle,W*f,w,3.017,nogal,'madera',0xc79277)
  ventana(g,detalle,W*.277,2.509,1.915,1.591,nogal,'cortina',.053,4)
  if(detalle){
    rejas(g,W*.277,2.503,.169,1.963,1.643,0x683635)
    g.grille(W*.277,2.526,.171,1.858,1.564,.398,0x73382e)
  }
  damero(g,detalle,11,true)
}

function alerosLira(g,detalle){
  const {W,H,box,panel,band}=g
  const chapa=0x96928a
  if(!detalle){
    zocalo(g,.609,0xb2a286)
    band(H-.104,.135,.354,0x767972)
    box(W*.026,1.672,.086,.074,3.071,.093,0x7c7365)
    box(W*.052,1.64,.087,.052,2.991,.066,0x8a8576)
    box(W*.416,.363,.073,1.186,.627,.143,0xb1997a)
    g.round(W*.234,H+.553,H+1.036,-2.385,.491,0xb2a688,.438,9)
    box(W*.237,H+.917,-2.751,.026,.913,.021,0x6e6456)
  }else{
    garabato(g,W*.128,W*.222,1.562,0x608684)
    garabato(g,W*.471,W*.581,1.373,0x6c5843)
    box(W*.335,1.158,.056,.629,.576,.102,0xcbb89c)
    rejas(g,W*.335,1.159,.165,.589,.593,0x685c49)
  }
  for(const f of [.377,.424]){
    if(!detalle){
      panel(W*f,2.522,.024,.621,.59,0x443931)
      g.frame(W*f,2.522,.097,.642,.616,0xbdad8f,.094,.135)
    }else g.grille(W*f,2.525,.073,.635,.602,.211,0x665745)
  }
  vano(g,detalle,W*.879,1.497,2.967,0x9f7164,'cortinaMetal',0xba6654)
  faldon(g,detalle,W*.259,W*.518,H,.536,4.331,.603,chapa,true)
  faldon(g,detalle,W*.756,W*.488,H+.124,.661,4.447,.743,0xa7a298,true)
}

function portonesLira(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(H-.041,.102,.104,0x998366)
    for(const f of [.113,.394,.713,.972])box(W*f,1.737,.071,.155,3.254,.235,0x967d65)
    box(W*.613,1.987,.073,.035,2.753,.142,0x756450)
    panel(W*.469,1.146,.101,.407,.544,0xb4a581)
    box(W*.607,H+.647,.115,.031,1.505,.043,hierro)
    g.line(W*.609,H+1.226,W*.652,H+1.422,.13,.059,hierro)
    cipres(g,.469,-2.87,4.923,.962)
  }else{
    for(const f of [.241,.832])for(let j=-1;j<=1;j++)box(W*f,1.797+.641*j,.162,2.95,.031,.04,0x553934)
    g.ring(W*.661,H+1.389,.144,.105,.103,.029,hierro,11)
    g.frame(W*.469,1.149,.172,.413,.541,0x66543d,.042,.043)
  }
  for(const [f,c] of [[.246,0x773b35],[.841,0xa35240]])vano(g,detalle,W*f,W*.237,3.113,0x56362e,'metal',c,.082)
  faldon(g,detalle,W*.836,W*.327,H+.216,.635,1.545,.276,0xa65539)
}

function banderaLira(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    for(let i=0;i<6;i++)panel(W/2,.374+i*.574,.031,W,.535,i%2?0xd9cbb4:0xcabb99,'azulejos')
    box(W*.337,4.281,.133,.047,1.933,.054,0x565341)
    g.flag(W*.337,5.011,.184,1.123,1.185,[0xc43037,0xf4c435,0x2a7b49])
  }else{
    rejas(g,W*.426,1.507,.226,.877,2.363,cal)
    box(W*.426,1.55,.232,.056,2.613,.059,cal)
    for(const y of [1.023,1.893])box(W*.426,y,.23,.883,.067,.056,cal)
    for(const y of [1.087,1.821])g.frame(W*.833,y,.181,.343,.443,0x6b5c49,.027,.063)
  }
  vano(g,detalle,W*.423,.81,2.676,cal,'madera',0xf5c68d,.079)
  faldon(g,detalle,W/2,W,H-.273,.981,1.271,.393,0xc8c5b8,true)
}

function celesteLira(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(.334,.509,.051,0xe2dbd3)
    band(H-.051,.098,.108,0xe4dace)
    for(const f of [.016,.229,.982])box(W*f,1.595,.062,.167,3.048,.194,0xdfd7ca)
    panel(W*.344,.971,.069,.417,.459,0xdcc8aa)
    box(W*.444,2.574,.054,1.236,.116,.256,0xe0d1b9)
  }else{
    g.frame(W*.344,.97,.143,.425,.447,nogal,.026,.076)
    for(let j=0;j<4;j++)box(W*.333+j*.091,.974,.132,.019,.384,.036,nogal)
  }
  vano(g,detalle,W*.113,W*.201,2.937,0x66443a,'metal',0x934939,.061)
  vano(g,detalle,W*.443,1.014,2.297,nogal,'madera',0x9c735f)
  faldon(g,detalle,W*.619,W*.767,H,.26,1.808,.205,0x93483c,true)
  faldon(g,detalle,W*.445,1.382,H+.061,.832,1.151,.359,0xa54c43,true)
}

export const liraSur={tapiaJardinLira,consultorioLira,zaguanLira,listelesLira,alerosLira,portonesLira,banderaLira,celesteLira}
