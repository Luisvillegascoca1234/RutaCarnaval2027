import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cipres, cal, hierro, nogal, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { mataViva } from './jardinFachada'

// El portón grande abre hacia la casa del folklorista. El ingreso a la
// planta alta se distingue por seis aletas en la caja de escalera.
function sedeAcfo(g,detalle){
  const {W,H,box,panel,band,label}=g
  const rojo=0xc0705d,bronce=0x764238
  if(!detalle){
    panel(W/2,.612,.019,W,1.037,0x875849,'estuco')
    band(H-.178,.193,.976,0x9b422d)
    band(H-.324,.14,1.107,cal)
    box(W/2,7.392,.358,W,1.115,.754,rojo)
    box(W/2,6.747,.365,W,.216,.858,cal)
    box(W/2,9.083,.384,W,2.103,.786,0x433a39)
    panel(W/2,9.083,.801,W,2.074,0x716365,'espejo')
    box(W/2,8.001,.413,W,.109,.887,cal)
    panel(W*.266,4.676,.051,W*.375,3.763,0xafa2a0,'espejo')
    box(W*.266,2.762,.131,W*.426,.132,.348,cal)
    for(let j=0;j<6;j++)box(W*(.077+j*.076),4.68,.169,.109,3.767,.237,0xeee9dc)
    // Chapa de dos hojas y abertura peatonal recortada en la primera.
    panel(W*.739,2.062,.061,W*.453,3.861,0x583937)
    panel(W*.739,1.869,.076,W*.441,3.461,0x84493a,'cemento')
    panel(W*.739,3.817,.073,W*.434,.377,0x181a1a)
    panel(W*.683,1.159,.108,.779,2.071,0x211b1b)
    box(W*.739,4.119,.151,W*.451,.093,.265,0x8d5e4b)
  }else{
    for(let j=0;j<7;j++){
      const x=.049+(W-.099)*j/6
      box(x,9.073,.819,.037,2.102,.059,0x5a4736)
      box(x,9.854,.86,.341,.057,.065,0x977667)
    }
    for(let j=0;j<17;j++)box(W*(.531+j*.026),3.826,.107,.025,.368,.032,hierro)
    box(W*.739,1.919,.094,.024,3.58,.031,0x64352b)
    label('A.C.F.O.',W*.746,2.812,.152,W*.349,.434,0xf2c538)
    panel(W*.943,2.727,.133,.258,.361,cal)
    g.ring(W*.943,2.769,.146,.082,.082,.023,0xbb433e)
    g.line(W*.934,2.831,W*.953,2.709,.158,.036,0xad372e)
    for(const a of [.051,.43,.481]){
      panel(W*a,2.144,.108,.281,.331,0x9b886e,'metal')
      panel(W*a,2.201,.117,.145,.124,hierro)
    }
    box(W*.634,5.167,.499,.038,2.726,.047,0x686561,-.242)
    // Bandera vertical recogida contra el asta.
    for(const [j,c] of [0xbf3025,0xe0b632,0x21784c].entries()){
      const x=W*.634+.091*(j-1)
      g.quad([x,6.126,.697],[x+.097,6.126,.697],[x+.131,3.759,.661],[x-.116,3.822,.622],c)
    }
    for(let i=0;i<5;i++)box(W*(.1+i*.198),6.637,.331,.076,.137,.743,cal)
    garabato(g,W*.816,W*.932,.636,0x67443c,.104)
  }
  vano(g,detalle,W*.252,W*.309,2.125,bronce,'porton',0xa39791)
  ventana(g,detalle,W*.741,5.377,W*.436,1.556,bronce,'cortina',.063,4)
}

// La casa anterior a la sede mantiene las manchas de la pintura azul y
// naranja entre las puertas. Una sola cornisa sobre el paño rehecho.
function persianasAcfo(g,detalle){
  const {W,H,band,box,panel}=g
  const base=0x888781
  if(!detalle){
    zocalo(g,.829,0xb1b2ab,'metal')
    panel(W/2,2.073,.01,W,2.549,0x928c80,'estuco')
    panel(W*.468,2.013,.019,W*.578,2.328,0xd27238)
    panel(W*.361,1.849,.031,W*.213,1.936,0x203d73)
    for(const t of [.715,.931])panel(t*W,1.91,.027,.827,2.366,0xcab9a8,'piedra')
    band(H-.093,.197,.254,0x9e9d93)
    band(3.341,.283,.217,base)
  }else{
    for(const u of [.033,.529,.931])box(W*u,3.017,.135,.073,5.956,.077,base)
    g.label('aquí',W*.427,2.477,.038,1.016,.187,cal)
    g.line(W*.408,1.126,W*.449,1.344,.046,.168,0xf6b637)
    garabato(g,W*.942,W-.457,1.11,0x55443a,.055)
  }
  for(const a of [.101,.29,.511,.651,.822]){
    ventana(g,detalle,W*a,H-1.351,1.869,.987,0x8e735b,'cortina',.056,3)
  }
  for(const a of [.106,.319,.535])vano(g,detalle,W*a,1.613,2.678,0x70392b,'madera',0xe6c8c1)
  vano(g,detalle,W*.813,W*.146,2.892,0x6d3631,'metal',0xa14537)
  if(detalle){
    g.label('NO',W*.763,2.088,.146,.434,.263,0xe2c172)
    g.ring(W*.807,2.093,.157,.214,.217,.039,0xe2c172)
    g.label('E',W*.807,2.093,.167,.239,.253,0xe2c172)
    g.line(W*.799,2.227,W*.814,1.948,.176,.034,0xe2c172)
  }
}

function jardinAcfo(g,detalle){
  const {W,H,box,panel}=g
  const color=0x423c36
  if(!detalle){
    panel(W/2,1.156,.012,W,1.778,0xede6d9,'cemento')
    g.band(.281,.347,.128,color)
    g.band(2.044,.128,.149,color)
    for(let j=0;j<=10;j++)box(.092+(W-.184)*j/10,1.747,.063,.19,3.412,.198,color)
    box(W*.752,H/2,-6.972,W*.486,H,6.714,0xe5dac7)
    box(W*.745,6.681,-3.657,W*.489,.772,.682,0xdfd5c0)
    box(W*.741,3.655,-3.64,W*.492,.356,.62,0xe7ddc9)
    box(W*.249,2.753,-11.142,W*.526,5.126,3.26,0xd8b88e)
    for(const [x,d,h,r] of [[.124,-2.355,7.138,2.072],[.47,-2.904,6.934,1.877],[.541,-1.897,5.849,1.406]])cipres(g,W*x,d,h,r)
  }
  for(let j=0;j<4;j++){
    const x=W*(.542+j*.113)
    for(const y of [2.247,5.135])ventana(g,detalle,x,y,W*.083,2.095,hierro,'visillo',-3.55,3)
  }
  for(const a of [.351,.946]){
    vano(g,detalle,W*a,W*.098,2.658,color,'metal',0x484444,.153)
    if(!detalle)box(W*a,3.206,.079,W*.11,.483,.284,color)
  }
  if(detalle)for(let j=0;j<10;j++){
    const x=W*(j+.5)/10
    rejas(g,x,2.845,.171,W/10-.161,1.586,color)
    if([0,1,6,7,8].includes(j))garabato(g,x-1.07,x+.872,1.095,j>3?0xba514c:0x524941,.035)
  }
}

function mentaEspana(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    zocalo(g,1.018,0xbc9b87)
    band(3.088,.434,.166,0x93c9c4)
    for(const f of [.188,.397,.596,.788])box(W*f,6.253,.078,.28,H-3.08,.185,0xb5ac94)
    for(const f of [.103,.505,.886])box(W*f,H,.077,.181*W,.192,.21,0x9dcdbd)
  }
  for(let j=0;j<5;j++)for(const y of [4.713,7.793])ventana(g,detalle,W*(j+.5)/5,y,W*.137,1.517,nogal,'cortina',.052,3)
  for(const x of [.091,.389]){
    ventana(g,detalle,W*x,1.886,W*.113,1.418,nogal,'madera',.034,2)
  }
  for(const x of [.233,.551])vano(g,detalle,W*x,1.134,2.581,nogal)
  vano(g,detalle,W*.832,W*.281,2.975,0x705146,'cochera',0x904e42)
  if(detalle)panel(W*.867,1.212,.144,.614,2.104,0x433b32)
}

function chaletAroma(g,detalle){
  const {W,panel,box,quad}=g
  const vidrio=0x245348
  if(!detalle){
    for(let i=0;i<7;i++)panel(W*(i+.5)/7,1.518,.022,W/7,2.815,0x997459,'piedra')
    box(W/2,2.897,-.599,W,.142,1.363,0x978577)
    box(W*.567,3.279,-5.764,W*.852,6.614,7.513,0x47897e)
    box(W*.612,6.474,-5.719,W*.776,.281,8.388,cal)
    for(let j=0;j<3;j++)box(W*.567,5.004+.402*j,-1.985,W*.853,.042,.089,0xe6d5ba)
    const izq=W*.139,der=W-.185
    quad([izq,6.613,-1.567],[der,6.613,-1.567],[der,8.283,-5.986],[izq,8.283,-5.986],0xa75c44)
    quad([izq,8.283,-5.986],[der,8.283,-5.986],[der,6.612,-9.762],[izq,6.612,-9.762],0x8e4d36)
    for(const x of [izq,der])quad([x,6.502,-1.566],[x,8.28,-5.986],[x,6.5,-9.762],[x,6.5,-1.566],0xcabcd0)
    for(const f of [.637,.819]){
      const x=W*f
      quad([x-1.201,6.678,-2.259],[x,7.896,-2.259],[x+1.201,6.678,-2.259],[x-1.201,6.678,-2.259],0x3e3737)
      for(const s of lados){
        const b=x+s*1.226
        g.line(b,6.639,x,7.928,-2.092,.158,cal)
        quad([b,6.6,-2.125],[b,6.6,-5.863],[x,7.962,-5.863],[x,7.962,-2.125],0xb76144)
      }
    }
    for(let i=0;i<16;i++)mataViva(g,W*(i+.5)/16,2.94,-.68,.36,.5+.16*g.r())
  }else{
    for(let x=.283;x<W;x+=.149)box(x,3.639,.017,.022,1.856,.022,0x463f39)
    for(const y of [3.03,4.066,4.373])box(W/2,y,.029,W,.04,.045,0x312e2d)
    for(let i=0;i<2;i++)for(let j=0;j<3;j++)panel(W*(.24+.616*i),1.027+.46*j,.069,.276,.225,j===0?0x7d6b51:cal)
  }
  for(const a of [.232,.452,.718]){
    ventana(g,detalle,a*W,5.251,2.202,1.882,cal,'visillo',-1.923,5)
    if(detalle){
      rejas(g,a*W,5.241,-1.774,2.209,1.865,cal)
      for(let j=0;j<5;j++)box(a*W,4.493+j*.325,-1.762,2.21,.032,.037,cal)
    }
  }
  vano(g,detalle,W*.088,W*.155,2.464,0x534f44,'metal',0x335946)
  vano(g,detalle,W*.714,.996,2.494,vidrio,'madera',0x417b64)
  if(detalle)g.label('GARAJE',W*.088,2.198,.164,.766,.137,cal)
}

function tigoAroma(g,detalle){
  const {W,H,box,label,band,panel}=g
  if(!detalle){
    panel(W/2,1.158,.021,W,2.123,0x775045,'estuco')
    panel(W*.767,.692,.057,W*.466,1.127,0x853c42,'cemento')
    panel(W/2,4.811,.025,W,1.678,0x365b9b,'estuco')
    for(const y of [1.237,3.992,H-.167])band(y,.114,.167,0xd6c1a6)
  }else{
    const t=.478*W
    label('tigo',t,4.879,.063,1.915,.541,cal)
    g.ring(t,4.856,.06,.966,.723,.029,0xcac9ac)
    for(const f of [.243,.486,.816]){
      const x=f*W
      label('HUARI',x,3.562,.064,1.531,.277,0xea5753)
      label('Pureza de origen',x,3.291,.066,1.251,.092,0xefdeba)
      for(const s of lados)for(const u of lados)g.line(x-1.321+.237*s,3.576,x-1.321,3.576+u*.225,.068,.042,0xcdaf72)
    }
    for(const f of [.662,.874]){
      label('RON',W*f,.946,.094,.637,.115,0xd7c9bd)
      label('ABUELO',W*f,.688,.097,W*.185,.339,0xf7ead8)
    }
    panel(W*.327,2.092,.078,.968,1.482,0x4768a5)
    label('entel',W*.327,2.083,.086,.853,.238,cal)
    panel(W*.636,2.482,.068,.423,.761,cal,'afiches')
    box(W*.555,2.022,.191,.119,.857,.335,0xdfd5bc)
  }
  vano(g,detalle,W*.148,W*.239,2.821,hierro,'metal',0x514a45,.108)
  vano(g,detalle,W*.478,W*.153,2.849,hierro,'abarrotes',0xe6d0ac,.121)
  ventana(g,detalle,W*.814,2.217,W*.201,1.446,hierro,'abarrotes',.109,2)
  if(detalle){
    g.grille(W*.478,1.616,.217,W*.153,2.821,.371,hierro)
    rejas(g,W*.813,2.211,.224,W*.202,1.465,hierro)
  }
}

function miradoresAroma(g,detalle){
  const {W,H,plano,panel,box}=g
  const zinc=0xb1aaa0
  if(!detalle){
    zocalo(g,.579,0xbb9185,'cemento')
    panel(W*.236,1.929,.023,W*.472,2.731,0xd0a49b,'cemento')
    box(W/2,H-.172,.106,W,.096,.388,zinc)
  }
  vano(g,detalle,W*.638,1.188,2.875,nogal)
  for(const a of [.126,.389,.874]){
    vano(g,detalle,W*a,W*.189,2.973,hierro,'cortinaMetal',0xddd9d6)
    if(!detalle)panel(W*a,3.307,.045,W*.189,.366,0xb1bcb9,'oficina')
  }
  for(let i=0;i<4;i++){
    const a=W*i/4+.083,b=a+W*.25-.166
    const tramos=[[a,0],[a+.497,.741],[b-.491,.741],[b,0]]
    if(!detalle){
      box((a+b)/2,3.861,.316,b-a-.976,.851,.642,cal)
      box((a+b)/2,H-.27,.338,b-a,.091,1.074,zinc)
    }
    for(let j=0;j<3;j++){
      const frente=plano(...tramos[j],...tramos[j+1])
      const w=frente.W
      if(!detalle){
        frente.panel(w/2,6.938,.02,w,6.813,0xe7dacf)
        for(const y of [4.626,7.335,10.08])frente.band(y,.097,.108,cal)
      }
      for(const y of [5.741,8.836])ventana(frente,detalle,w/2,y,w-.109,2.151,0x5f4a3d,i%2?'visillo':'espejo',.049,j===1?3:1)
    }
  }
  if(detalle){
    box(W*.249,3.141,.225,1.069,.607,.103,cal)
    g.label('LAMP',W*.249,3.253,.286,.869,.137,hierro)
    g.label('KÁISER',W*.249,3.018,.289,.908,.169,0xab4538)
    garabato(g,.23,.674,1.02,0x327c91,.092)
  }
}

export const casasAcfo={sedeAcfo,persianasAcfo,jardinAcfo,chaletAroma,mentaEspana,tigoAroma,miradoresAroma}
