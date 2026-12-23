import { comunicacion } from './comunicacionUto'
import { ventana } from './carpinteria'
import { antena } from './edificiosUniversidad'
import { plantaBaja,banderola } from './localesCentro'
import { rejas } from './edificiosPagador'
import { mataViva } from './jardinFachada'

const lados=[-1,1], cal=0xf4f0e5, marfil=0xeadabf, metal=0x453e36, azul=0x244b70
const tricolor=[0xbf3036,0xf4c137,0x178651]

// Dos voladizos de distinta profundidad y el paño de vidrio que dobla
// hacia el parque. El ingreso pintado de Bolívar se conserva al sur.
function multicentro(g,detalle){
  const {W,H,box,band,panel,quad,label,line,railing,p}=g
  const frente=p.estilo==='multicentro', secundario=!frente || p.angulo
  const n=Math.ceil(W/1.17)
  if(!detalle){
    band(1.897,3.592,.067,0x83959b)
    band(6.357,5.675,.091,0x596675)
    for(let i=0;i<n;i++){
      const a=(i+.5)*W/n
      panel(a,2.127,.153,W/n-.047,3.112,i%3?0xdeebe9:0xb3cdd0,i%5?'oficina':'cristal')
      panel(a,6.509,.157,W/n-.05,5.65,i<n/2?0xa4afbc:0xd0d6d0,i<n/2?'cortina':'oficina')
      box(a-W/(2*n),4.968,.197,.052,8.961,.101,0xbac0c0)
      panel(a,10.583,.081,W/n-.155,1.695,i<n*.43?0x9ba6af:0xfeefdc,'oficina')
      panel(a,13.061,1.239,W/n-.154,1.672,i<n*.47?0xe8e7e7:0xfcf9ea,'oficina')
    }
    for(const h of [1.21,2.674,4.262,5.627,7.22,8.79,9.422])band(h,.052,.219,0xb5b7af)
    band(9.527,.398,.322,cal)
    band(11.714,.642,1.457,cal)
    band(11.883,.273,1.479,0xada08f)
    band(12.953,2.654,1.212,cal)
    band(H-.094,.211,1.322,0xbab09d)
    // Franja tricolor superior que envuelve el remate del edificio en 2022.
    for(const j of [0,1,2])band(H-.42-j*.33,.32,1.27,tricolor[j])
    if(!secundario){
      box(.732*W,8.726,.197,W*.536,1.863,.24,cal)
      quad([W*.403,9.649,.313],[W*.562,9.649,.313],[W*.562,7.805,.313],[W*.472,7.805,.313],cal)
      band(.354,.502,1.149,0x1c5e8e)
      band(.579,.116,1.241,0x184c6d)
      box(W*.492,4.081,.413,W*.766,1.203,.342,cal)
      for(const j of [0,1,2]) {
        box(W*.057,4.49-j*.412,.397,W*.114,.411,.328,tricolor[j])
        box(W*.937,4.49-j*.412,.397,W*.126,.411,.328,tricolor[j])
      }
      // Fachada azul corporativo Entel hacia Bolívar / plazuela.
      box(W*.11,6.35,.29,W*.21,6.2,.24,0x0077c8)
    }else if(W>8) {
      box(W*.18,5.6,.29,W*.36,8.6,.26,0x0077c8)
      for(let j=0;j<4;j++)box(W*.663,.182+j*.166,1.046-j*.267,W*.56,.177,.764,0xaeaa9d)
    }
    if(!frente && W>8)antena(g,false,W*.659,H)
    return
  }
  if(secundario) {
    if(W>8){
      antena(g,true,W*.659,H)
      label('www.entel.bo',W*.18,8.781,.445,W*.3,.441,cal)
      box(W*.18,5.648,.425,W*.32,2.1,.111,0x0b8ae0)
      label('entel',W*.18,5.707,.495,W*.26,.92,cal)
      for(const k of lados)box(W*.666+k*.278*W,.938,.569,.047,1.529,1.381,0x9c9b90,-.588)
    }
    return
  }
  antenaCelular(g,W*.487,H)
  label('multicentro',W*.473,4.112,.616,W*.472,.846,0x1586b8)
  g.ring(W*.776,4.09,.611,.001,.001,.519,0x1573a5,27)
  label('entel',W*.776,4.102,.642,.841,.258,cal)
  quad([W*.114,4.693,.616],[W*.246,4.693,.616],[W*.194,4.271,.616],[W*.114,3.876,.616],0x1976a9)
  for(const s of lados){
    box(W*(.5+s*.28),10.464,.51,.053,2.146,.047,0xb3b2a8)
    box(W*(.5+s*.28),10.728,.971,.039,.058,1.153,0xdcd6ca)
  }
  railing(W/2,.587,1.175,W-.092,1.009,0xb7b1a3,true)
  // Plantas bajas en la jardinera, tras la baranda.
  for(let j=0;j<18;j++)mataViva(g,(j+.5)*W/18,.6,.85,.27,.5+.2*g.r())
  for(let j=0;j<3;j++){
    const a=2.091+j*.898
    box(a,3.366,1.09,.045,6.508,.044,0xe2e2ce)
    g.flag(a,5.687,1.136,1.075,.774,j===0?tricolor:j===1?[0xcd3444]:[0x3e51a2,0x298965,0xd13e35])
  }
}

function antenaCelular({box,line,plano,ring},a,y){
  const color=0xa94840,antena=0xd2cfbf
  for(const k of lados){
    const lateral=plano(a+k*.821,-5.2,a+k*.821,-3.55)
    for(const s of lados)box(a+k*.821,y+7.23,-4.375+s*.823,.108,14.447,.093,color)
    for(let j=0;j<9;j++) {
      const b=y+j*1.604
      box(a,b,-4.375+k*.823,1.739,.131,.096,color)
      for(const s of lados) {
        line(a-.82*s,b,a+.82*s,b+1.602,-4.375+k*.823,.067,color)
        lateral.line(s<0?0:1.643,b,s<0?1.643:0,b+1.602,.009,.078,color)
      }
    }
    for(const b of [y+3.7,y+8.9,y+12.9]){
      box(a+k*1.118,b,-4.32,.821,.067,.097,color)
      box(a+k*1.537,b+.421,-4.32,.239,1.529,.288,antena)
    }
    ring(a+k*1.043,y+6.235,-3.276,.001,.001,.751,antena,26)
  }
  box(a,y+15.64,-4.375,.112,2.571,.101,color)
}

function galeriaSoria(g,detalle){
  const {W,H,box,band,panel,label}=g
  plantaBaja(g,detalle,g.p.locales,3.704)
  if(!detalle){
    band(3.804,.219,.568,0xc4b694)
    band(6.094,4.357,.183,metal)
    for(let i=0;i<9;i++){
      const x=(i+.5)*W/9
      panel(x,6.078,.232,W/9-.021,4.272,0xb1d2ce,'espejo')
      box(x-W/18,6.067,.248,.047,4.299,.056,0x9fa5a0)
    }
    band(8.381,.291,.52,cal)
    band(H-.165,.239,.344,cal)
  }else{
    banderola(g,2.741,4.678,'Casitel','blanco',false,1.192,.256)
    panel(W*.548,2.443,.284,1.23,.644,0x3485b1)
    label('REPARACIÓN',W*.548,2.548,.297,1.036,.135,cal)
    label('DE CELULARES',W*.548,2.356,.297,1.033,.116,cal)
  }
  for(let j=0;j<4;j++)ventana(g,detalle,(j+.5)*W/4,9.995,W*.181,1.678,0x756857,'oficina',.085)
}

function opticaSoria(g,detalle){
  const {W,H,box,band,panel,plano,label}=g
  if(!detalle){
    band(.773,1.442,.053,azul)
    band(4.511,.316,1.264,marfil)
    for(let j=0;j<4;j++){
      const x=(j+.5)*W/4,b=W/4
      panel(x,2.842,.109,b-.284,2.708,0xdfdddd,j===2?'cortina':j?'cristal':'afiches')
      panel(x,.746,.114,b-.311,1.066,0xd5e4de,j%2?'optica':'cristal')
      box(x-b*.5,2.216,.238,.281,4.386,.461,marfil)
      box(x,1.386,.148,b-.285,.503,.091,0xe0dcd0)
      if(j===0||j===2)for(let k=0;k<6;k++)box(x,.24+.219*k,1.26-.181*k,b-.288,.241,.353,0xcbb899)
    }
  } else {
    label('ÓPTICA SAN JOSÉ',W*.384,.728,.187,W*.234,.287,cal)
    label('REPARACIÓN',W*.389,3.142,.215,2.386,.225,0x2a69a4)
    label('CELULARES',W*.389,2.746,.217,1.939,.224,0x2a69a4)
    banderola(g,W*.249,2.021,'ÓPTICA','marino',true,1.923,.338)
    banderola(g,W*.854,4.23,'FOTO VIDEO','amarillo')
    banderola(g,.584,4.117,'INTERNET','negro')
    for(let j=0;j<6;j++)box((j+.5)*W/6,4.307,1.011,.142,.062,.144,0xece4c9)
  }
  const b=W/3
  for(let k=0;k<3;k++){
    const x=b*k
    for(const [x0,d0,x1,d1] of [[0,.21,.173,1.113],[.173,1.113,.869,1.113],[.869,1.113,1,.21]]){
      const f=plano(x+x0*b,d0,x+x1*b,d1)
      const h=H-4.622,n=Math.ceil(f.W/1.247)
      if(!detalle){
        f.panel(f.W/2,4.658+h/2,0,f.W,h,0x15395d)
        for(let i=0;i<n;i++)for(let j=0;j<4;j++)
          f.panel((i+.5)*f.W/n,4.664+(j+.5)*h/4,.018,f.W/n-.023,h/4-.024,x0===0?0x79afc4:0x5387ba,'espejo')
        f.band(H-.097,.19,.108,0x245070)
      } else {
        f.box(.021,4.668+h/2,.081,.076,h,.084,0x7895a9)
        for(let j=0;j<3;j++)f.box(.01,5.411+j*h/3,.123,.054,.296,.061,0xc6cbcf)
      }
    }
  }
}

function tigoSoria(g,detalle){
  const {W,H,box,band,panel,label,arch,quad,line,railing}=g
  const rosa=0xb27564, piedra=0x897460, amarillo=0xe1b171
  const b=W/3
  if(!detalle) {
    band(.393,.626,.031,0x846e59)
    band(4.212,.281,.296,rosa)
    band(7.655,.248,.373,rosa)
    band(8.126,.156,.224,0xb18d6c)
    for(let j=0;j<7;j++)band(.83+j*.441,.021,.073,0xa78463)
    for(let j=0;j<4;j++)box(.116+(W-.232)*j/3,5.899,.144,.249,3.528,.251,rosa)
    for(let j=0;j<33;j++){
      box((j+.5)*W/33,H+2.431,-.431,W/52,4.773,.156,j%2?0x2f659d:0x3473a3)
    }
    for(const y of [H+.018,H+2.217,H+4.743])box(W/2,y,-.641,W,.109,.176,metal)
    for(let j=0;j<6;j++) {
      const t=j*W/6+.345
      box(t,H+2.391,-.587,.101,4.696,.093,metal)
      box(t,H+1.882,-2.122,.082,4.869,.094,metal,.663)
    }
  }else{
    label('tigo',W*.488,H+2.857,-.234,W*.716,3.48,cal)
    for(let i=0;i<24;i++) {
      const p=(j,d)=>[W*(.526+.207*Math.cos(.21* Math.PI+.58*Math.PI*j/24)),H+1.953-(1.533+d)*Math.sin(.21*Math.PI+.58*Math.PI*j/24),-.239]
      quad(p(i,0),p(i+1,0),p(i+1,.193),p(i,.193),cal)
    }
  }
  for(let i=0;i<3;i++) {
    const a=b*(i+.5)
    if(!detalle){
      const hueco=i===2?1.13:.911
      panel(a,1.392,.108,hueco*2,2.521,0xecce9a,i===2?'cochera':'madera')
      arch(a,2.633,.238,hueco,.969,.211,piedra,0x704335)
      for(const s of lados){
        for(let j=0;j<6;j++)box(a+s*(hueco+.119),.31+.422*j,.154,j%2?.303:.215,.402,.214,piedra)
      }
    } else {
      for(let j=0;j<6;j++){
        const t=Math.PI*j/5
        line(a,2.634,a+.871*Math.cos(t),2.634+.897*Math.sin(t),.184,.046,marfil)
      }
    }
    if(i!==2){
      ventana(g,detalle,a,5.851,1.347,2.511,rosa,'visillo',.088)
      if(detalle)railing(a,4.576,.241,1.458,.728,piedra)
    } else{
      if(!detalle){
        box(a,5.942,.49,b-.479,2.834,.982,amarillo)
        box(a,7.469,.576,b-.198,.203,1.116,rosa)
        box(a,4.542,.522,b-.293,.239,1.119,piedra)
      }
      ventana(g,detalle,a,6.16,b-.714,1.976,0xb69773,'oficina',1.012,4)
      if(detalle)for(let j=0;j<9;j++)box(a+(j-4)*.272,4.865,1.012,.097,.458,.126,cal)
    }
  }
}


function centroEvangelico(g,detalle){
  const {W,H,panel,box,band,label,ring,arch}=g
  const x=W*.537,b=W*.35
  if(!detalle){
    band(.793,1.489,.061,0x867563)
    band(H-.127,.191,.146,0xe7e5db)
    for(let j=0;j<3;j++){
      const a=(j+.5)*W/3
      panel(a,.768,.088,W/3,1.243,0xdeb996,'piedra')
    }
    for(const s of lados){
      const a=x+s*(b*.25+.137)
      panel(a,5.423,.051,b/2,4.58,0xc6c4ab,'oficina')
      box(a,5.423,.095,.08,4.592,.095,0xd3cfbd)
    }
    const z=W*.123
    box(z,H*.563,.184,2.832,H*1.114,.304,0xf6f2df)
    box(z,H+.629,.189,2.984,1.764,.324,cal)
    panel(z,2.027,.349,2.064,3.805,0xab8973,'porton')
    arch(z,3.792,.437,1.035,1.004,.102,cal,0x382f2b,18,.079)
    panel(z,9.064,.361,.162,2.449,0x4a4431)
    panel(z,9.464,.373,1.327,.155,0x4a4431)
    panel(W-.153*W,1.956,.142,W*.216,3.656,0x806d5f,'porton')
    panel(W*.852,6.428,.056,1.771,1.293,0xadaca6,'oficina')
    ring(W*.757,6.676,.087,.001,.001,.309,0x444846,21)
  }else{
    rejas(g,x,5.423,.171,b+.174,4.668,0x525954)
    box(x,5.337,.248,b+.481,1.948,.116,cal)
    panel(x,6.024,.326,b+.42,.526,0x3180a4)
    panel(x,5.568,.329,b+.42,.386,0xc0e0db)
    label('LAS ASAMBLEAS DE DIOS DE BOLIVIA',x,6.032,.367,b*.916,.137,cal)
    label('CENTRO EVANGÉLICO',x,5.534,.368,b*.997,.416,0xb42a25)
    for(let i=-1;i<=1;i++) {
      const t=x+i*b/3
      for(let j=0;j<5;j++)panel(t,5.123-j*.129,.329,b*(j?.155:.237),.036,j?metal:0x99332d)
    }
    const largo=W*.745
    for(const h of [.327,1.39,2.473])box(largo*.5,h,1.048,largo,.061,.087,metal)
    for(let j=0;j<largo;j+=.167)box(j,1.348,1.049,.031,2.483,.031,0x2e2d2d)
    box(W*.153,3.096,.291,.058,4.829,.052,cal)
  }
}

function arcosJunin(g,detalle){
  const {W,H,p,box,band,panel,arch,line}=g
  const n=p.ejes||1,b=W/n
  const base=6.237, c=0xb33736,piedra=0x917555
  if(!detalle){
    band(1.256,2.273,.016,0xd6a04e)
    band(.351,.546,.073,0x83715d)
    for(let j=0;j<3;j++)band(2.279+.113*j,.089,.125,c)
    band(5.298,.145,.147,c)
    band(5.631,.37,.09,0xe0a151)
    band(base,.296,.109,0x998a72)
    band(H-.191,.284,.109,0xa49377)
    band(H+.079,.118,.804,0xb0a89c)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,r=Math.min(1.197,b*.282),z=i===0?.133:.657
    if(!detalle){
      if(!p.ochava){
        panel(x,1.457+z/2,.124,2*r,2.941-z,0xe6c6a0,'madera')
        arch(x,2.908,.348,r,r*.924,.253,piedra,0x504537,17,.194)
        for(const s of lados)for(let k=0;k<5;k++){
          const h=(2.891-z)/5
          box(x+s*(r+.151),z+(k+.5)*h,.183,k%2?.327:.286,h-.018,.298,piedra)
        }
      }
      for(let j=0;j<2;j++)panel(x+(j-.5)*b/2,(base+H)*.5,.092,b*.494,H-base-.272,0xefd0b9,'ladrillo')
      box(x-b*.5+.113,(base+H)/2,.11,.238,H-base,.106,0x968975)
      if(!p.ochava){
        panel(x,7.908,.172,b*.674,1.887,0x39312b)
        if(i===1||i===2)panel(x,7.963,.201,b*.689,1.818,0x1c59a5,'lona')
        else for(let j=-1;j<2;j++)panel(x+b*j*.188,7.904,.205,.048,1.778,0x896d4e)
      }
    } else {
      for(let j=0;j<6;j++)box(x+(j-2.5)*b/6,H-.049,.403,.076,.115,.862,0x82654f,-.097)
      if(p.ochava)continue
      for(let j=0;j<=10;j++) {
        const a=Math.PI*j/10
        line(x,2.916,x+r*Math.cos(a),2.918+.91*r*Math.sin(a),.236,.033,0xb29b6c)
        line(x+r*Math.cos(a),2.918+.929*r*Math.sin(a),x+(r+(j%2?.374:.264))*Math.cos(a),2.918+(.921*r+(j%2?.382:.257))*Math.sin(a),.357,.048,0x6c5949)
      }
      for(let j=-2;j<=2;j++)box(x+r*j*.332,1.457+z/2,.169,.047,2.942-z,.064,0x9a6b43)
      box(x,1.838,.208,2*r,.074,.082,0x6f502f)
    }
  }
}

function cercoJunin(g,detalle){
  const {W,H,box,panel,p}=g,n=Math.round(W/.903),r=g.r
  if(!detalle) {
    box(W/2,.395,.016,W,.569,.216,0x806c58)
    box(W/2,H-.116,.03,W,.11,.113,0x83715f)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      panel(x,H/2+.267,.136,W/n-.006,H-.611+.12*r(),i%5?0xb5b5b0:0xb0a699,'metal')
      if(i%3===1)box(x,1.428,.055,.08,2.801,.115,0x75614e)
    }
    if(p.patio){
      for(let i=0;i<6;i++){
        const x=W*(i+.5)/6
        box(x,2.175,-9.818,W/6,4.5+r()*.528,.311,i%3?0xe3d5be:0xbf936e)
        panel(x,2.227,-9.639,W/6,3.64,0xb5cbbf,'estuco')
      }
    }
  } else {
    for(let i=0;i<n;i++){
      for(let j=0;j<8;j++)panel((i+j/8)*W/n,1.642,.159,.021,H-.784,j%2?0x94897a:0x827f76)
      if(i%4||r()<.3)continue
      panel((i+.5)*W/n,1.847,.174,.591,.679,i%5?0xffffff:0xe8bdad,'afiches')
    }
  }
}

function esquinaNaranjo(g,detalle){
  const {W,p,band,panel,arch,box,label}=g
  const tierra=0xa14939
  const n=p.ejes||1, b=W/n
  if(!detalle){
    band(.469,.742,.051,0x827264)
    band(4.928,1.186,.124,0xe1d8c6)
    band(5.538,.198,.238,0xd6c8a6)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,ancho=b*(p.ochava?.741:.718)
    if(!detalle){
      panel(x,1.744,.095,ancho,3.331,0xdd6f32,'cortinaMetal')
      if(p.ochava){
        arch(x,3.339,.214,ancho*.5,.571,.252,tierra,0xb2b4a7)
        for(let j=-2;j<=2;j++)panel(x+j*ancho*.169,3.545,.169,.037,.419,metal)
        panel(x,3.022,.128,ancho,.33,0x8e3e2d)
      }else{
        panel(x,3.373,.121,ancho+.253,.337,tierra)
        if(p.comercio&&i===1)panel(x,1.563,.142,ancho,2.802,0xe0dbd4,'abarrotes')
      }
      for(const k of lados){
        box(x+k*(ancho/2+.116),1.733,.166,.223,3.212,.109,p.ochava?tierra:0xa27447)
        for(let j=0;j<3;j++)box(x+k*(b/2-.093-j*.241),4.914,.187,.087,1.097,.077,j?tierra:0xdf9753)
      }
    }else if(!p.ochava&&p.comercio&&i===1){
      box(x,4.94,.308,b*.893,.896,.174,0x77804a)
      label('EXPORBOL',x,5.037,.437,b*.745,.338,cal)
      label('PRODUCTOS BOLIVIANOS',x,4.719,.441,b*.681,.122,cal)
    }else if(!p.ochava&&p.calle==='SORIA GALVARRO'&&i===0)banderola(g,x,3.511,'tigo','azul')
  }
}

function unionSoria(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const ochava=p.ochava, anexo=p.estilo==='anexoUnion'
  const n=ochava?1:anexo?2:p.ejes||4,b=W/n,azul=0x242658,madera=0xc38b55
  if(!detalle){
    band(2.341,4.567,.069,0xe8e0d2)
    if(!anexo)for(let j=0;j<13;j++)band(5.058+j*.822,.036,.045,0xeaceb4)
    band(H-.178,.224,.262,marfil)
    for(let j=0;j<n;j++){
      const x=(j+.5)*b,w=b*(ochava?.746:anexo?.842:.759)
      panel(x,1.567,.102,w,2.826,0xf3f4eb,'oficina')
      panel(x,1.37,.132,w,.071,azul)
      panel(x,1.314,.134,w,.04,0xd74227)
      box(x-b/2+.194,1.573,.101,b-w,2.914,.184,anexo?cal:madera)
      if(j===n-1)box(W-.186,1.559,.101,b-w,2.923,.188,anexo?cal:madera)
    }
    if(ochava){
      box(W/2,3.527,.277,W,1.366,.619,cal)
      box(W/2,4.274,.398,W+.198,.179,.914,cal)
      box(W/2,.211,.329,W*.709,.211,.656,marfil)
    } else {
      band(3.496,1.398,.312,cal)
      band(3.423,1.16,.336,azul)
      band(2.923,.161,.344,0xd33925)
    }
  }
  if(detalle){
    const a=anexo?W*.436:W*.512
    label('BANCO UNION',a,3.558,ochava?.618:.373,Math.min(5.781,W*.741),ochava?.268:.686,ochava?0xb4a490:0xffd646)
    if(!ochava){
      label('S.A.',a+Math.min(3.131,W*.401),3.403,.379,.477,.184,cal)
      box(W*.789,4.491,.235,.887,.582,.424,0xd2cccc)
      g.ring(W*.79,4.486,.453,.013,.013,.217,0x616660)
      for(let i=0;i<7;i++)panel(W*.789-.265+i*.088,4.482,.467,.025,.466,cal)
    }else{
      g.flag(W*.533,7.067,.789,1.052,.841,tricolor)
      box(W*.533,6.184,.658,.052,3.154,.052,metal,-.231)
    }
  }
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const a=(i+.5)*b
    const h=anexo?1.839:1.511
    ventana(g,detalle,a,5.558+j*3.817,b*(anexo?.861:ochava?.802:.674),h,anexo?(j?0x793e30:0x386049):0x58342a,anexo?'visillo':'oficina',.065,anexo?5:4)
  }
}

function itescaa(g,detalle){
  const {W,H,box,quad,panel,label,band,line}=g
  const x=W/2,c=0xd8c29a
  if(!detalle){
    band(.453,.731,.108,0x8d806b)
    for(let i=0;i<9;i++)band(1.017+i*.439,.041,.081,0xaf7364)
    panel(x,1.741,.129,W*.649,3.291,0xdcdbd9,'oficina')
    box(x,3.726,.173,W*.621,.873,.217,0x5a4234)
    band(4.597,.151,.497,0xa67666)
    band(9.612,.297,.428,c)
    band(9.92,.211,.48,cal)
    panel(x,7.298,.093,W*.796,3.822,0xd3c6bb,'oficina')
    for(let j=0;j<=5;j++)box(x+(j-2.5)*W*.162,7.349,.181,.081,3.862,.149,c)
    for(const y of [5.461,7.816,8.641,9.224])box(x,y,.188,W*.871,.113,.127,c)
    for(const k of lados){
      box(x+k*W*.379,3.193,.195,.293,2.674,.366,c)
      const a=x+k*W*.289
      quad([a,10.152,.163],[a-k*.443,12.076,-1.014],[x,12.076,-1.014],[x,10.152,.163],0x933e31)
      quad([a,10.152,.163],[a,10.152,-3.18],[a-k*.441,12.076,-2.617],[a-k*.443,12.076,-1.014],0xb65e44)
    }
    box(x,12.053,-1.82,W*.441,.127,1.703,0xa3624b)
  }else{
    label('ORURO',x,3.732,.326,W*.541,.417,cal)
    label('ARTESANÍAS',x,4.391,.298,W*.646,.262,0x5e4731)
    box(x,6.428,.849,1.039,3.652,1.031,0x235e4e)
    for(const k of [-1,0,1]){
      const p=k===0?g:g.plano(x+.528*k,.322,x+.528*k,1.354)
      const a=k?.52:x,d=k?.008:1.384
      const letras=k?'TEJIDOS':'ITESCAA'
      for(let j=0;j<7;j++)p.label(letras[j],a,7.804-j*.449,d,.751,.361,cal)
    }
    for(const k of lados)line(x+k*W*.29,10.112,x+k*W*.181,12.091,-1.024,.075,marfil)
    g.railing(x,12.087,-1.059,W*.348,.391,metal,true)
  }
}

// Miradores a chaflán de la U.E. María Quiroz. En el eje del acceso
// el vidrio llega al suelo de cada piso y refleja el edificio de enfrente.
function quiroz(g,detalle) {
  const {W,H,box,panel,band,label,plano}=g
  const mortero=0xbca37b,ocre=0xb97642,hierro=0x384342,marco=0x5e483e
  const b=W/5
  if(!detalle){
    for(let j=0;j<6;j++) {
      const n=Math.ceil(W/2.433)
      for(let i=0;i<n;i++)panel(W*(i+.5)/n,H*(j+.5)/6,.019,W/n,H/6,0xf4d9c9,'ladrillo')
    }
    band(.476,.781,.11,0xa89170)
    band(4.091,.578,.206,mortero)
    for(let j=0;j<4;j++)band(4.357+j*(H-4.658)/3,.52,.194,mortero)
    for(let i=0;i<=5;i++)box(.176+(W-.352)*i/5,H*.504,.11,.339,H-.136,.219,mortero)
  }
  for(let i=0;i<5;i++){
    const a=(i+.5)*b, eje=i===2
    if(!eje){
      for(const k of lados) {
        const x=a+k*b*.231
        ventana(g,detalle,x,2.788,b*.416,1.791,marco,'oficina',.149,4)
        if(detalle){
          rejas(g,x,2.792,.251,b*.42,1.799,0x979995)
          for(let j=0;j<9;j++) {
            const z=x+b*.34*(g.r()-.5),h=.619+g.r()*.896
            const c=[0x666665,0x8a382f,0x776b4b,0x344747][j%4]
            g.ring(z,h,.154,.091,.112,.039,c,6)
            g.line(z+.133,h-.289,z-.137,h+.281,.158,.029,c)
          }
        }
      }
    }else if(!detalle){
      panel(a,1.983,.093,b*.627,3.583,0x302621)
      panel(a,1.867,.104,b*.457,2.64,0xc3936b,'porton')
      for(const k of lados){
        box(a+k*b*.319,2.016,.126,.131,3.739,.191,hierro)
        for(let j=0;j<3;j++)box(a+k*(b*.299-j*.109),2.04,.137,.043,3.531,.073,metal)
      }
      box(a,3.865,.182,b*.842,.643,.284,marco)
      box(a,4.257,.713,b*.847,.103,1.662,hierro)
      for(let j=0;j<3;j++)box(a,.153+.125*j,.75-.261*j,b*.604,.154,.346,0xa77251)
    }else{
      label('U.E. MARÍA QUIROZ',a,3.872,.364,b*.814,.337,cal)
    }
    for(const [l,d0,h,d1] of [[-.406,.201,-.289,.973],[-.289,.973,.289,.973],[.289,.973,.406,.201]]){
      const g2=plano(a+b*l,d0,a+b*h,d1),w=g2.W
      for(let j=0;j<3;j++) {
        const y=4.319+(H-4.331)*j/3,alto=(H-4.331)/3
        if(!detalle){
          g2.panel(w/2,y+alto/2,0,w,alto,0xefd8cc,'ladrillo')
          g2.band(y+alto-.291,.543,.067,mortero)
          g2.band(y+.122,.244,.078,mortero)
          if(eje)g2.panel(w*.5,y+alto*.462,.038,w,alto-.742,0x7891ad,'espejo')
        }
        if(!eje)ventana(g2,detalle,w/2,y+alto*.596,w-.082,alto*.452,marco,'cristal',.045,l===-.289?4:1)
      }
    }
    if(!detalle)for(const k of [-1,0,1])box(a+.52*k,4.1+(H-4.1)/2,1.167,k?.207:.157,H-4.12,.442,k?ocre:hierro)
  }
}

function hermes(g,detalle){
  const {W,H,box,band,panel,plano,round,grille}=g
  plantaBaja(g,detalle,g.p.locales,3.418)
  if(!detalle){
    box(W/2,4.812,.27,W-.179,2.83,.217,0x534d43)
    for(let j=0;j<7;j++)panel((j+.5)*W/7,4.812,.406,W/7-.047,2.78,0xaba79d,'espejo')
    for(const k of lados){
      const x=W/2+k*(W/2-.437)
      round(x,.147,H-.289,.14,.396,0xc8a478,.391)
      for(let j=0;j<36;j++)round(x,.541+j*.58,.573+j*.58,.151,.401,0xdad1bc)
    }
    band(6.106,.24,1.364,0x95816c)
    band(H-2.754,.354,1.594,marfil)
    band(H-.116,.157,1.329,0xf5e6ca)
  }else{
    grille(W/2,1.433,.341,W-.976,2.345,.361,0xba925a)
    banderola(g,W*.814,3.117,'REVISIÓN','blanco',true,1.449,.313)
  }
  for(const [l,d,h,k] of [[.059,.281,.209,1.183],[.209,1.183,.651,1.279],[.651,1.279,.813,1.163],[.813,1.163,.909,.239]]){
    const f=plano(l*W,d,h*W,k),n=Math.ceil(f.W/1.263)
    if(detalle){
      for(let j=0;j<5;j++){
        f.band(6.161+j*2.943,.04,.047,0x938470)
        if(j>0&&j<4)f.box(f.W*.548,6.718+j*2.943,.104,.631,.904,.062,0x394749,-.149)
      }
      continue
    }
    for(let j=0;j<5;j++)for(let i=0;i<n;i++)
      f.panel((i+.5)*f.W/n,7.645+j*2.948,.017,f.W/n-.017,2.937,j?0x7b848c:0x766452,'espejo')
    f.band(H-.128,.246,.127,0x736755)
  }
  ventana(g,detalle,W/2,H-1.431,W-.911,2.138,0x7a643d,'cortina',1.237,6)
  const s=plano(W-.043,.117,W-.043,-7.409)
  if(!detalle){
    for(let j=0;j<4;j++)s.band(H-3.098-j*3.717,.471,.081,0xdcb995)
    for(let j=1;j<4;j++)s.panel(s.W*j*.25,H-2.141,.087,1.331,.419,0xb5b3a8,'oficina')
  }
}
function confiteria(g,detalle){
  const {W,H,box,band,panel,label,railing}=g
  plantaBaja(g,detalle,g.p.locales,3.471)
  if(!detalle){
    band(3.784,1.017,.687,0xb6442c)
    band(7.387,.241,.687,0xb76047)
    band(H-.112,.219,.542,marfil)
    for(let j=0;j<6;j++){
      const a=(j+.5)*W/6
      panel(a,5.634,.543,W/6-.057,3.238,0xebdbc5,'cortina')
      box(a-W/12,5.572,.51,.069,3.411,.106,metal)
    }
  }else{
    label('Coffee Disney',W*.486,3.893,.709,W*.743,.526,cal)
    label('CONFITERÍA Y PASTELERÍA',W*.49,3.502,.71,W*.612,.134,cal)
    railing(W/2,7.531,.544,W-.226,.883,0x8a523b)
    g.ring(W*.899,3.841,.713,.001,.001,.296,0xb49d85)
    g.ring(W*.899,3.857,.734,.001,.001,.232,0x573a2c)
  }
  for(let i=0;i<3;i++)ventana(g,detalle,W*(i+.5)/3,8.684,W*.296,2.004,0x894638,'visillo',.084,3)
}
// Esquina sur de Adolfo Mier y salida oeste de la Plazuela Castro y Padilla:
// planta baja verde lima vivo (SEGA SPORT), paño blanco y piso alto coral.
function segaPadilla(g,detalle){
  const {W,H,box,band,panel,label}=g
  const lima=0x7ec226, coral=0xcf6c60, oscuro=0x2d3235
  const parque=!!g.p.parque
  if(!detalle){
    band(H-.15,.26,.36,cal)
    band(4.02,.24,.28,cal)
    if(parque){
      band(1.98,3.96,.08,lima)
      panel(W*.5,1.82,.14,W*.62,2.75,0x27342b,'cristal')
      band(3.52,.62,.18,0x8dd232)
    }else{
      // W=0 es la esquina este (Plazuela Castro y Padilla); W=1 es la esquina oeste (La Plata).
      box(W*.115,1.98,.09,W*.23,3.96,.14,lima)
      panel(W*.115,1.95,.175,W*.14,1.95,0x2a4526,'cristal')
      box(W*.29,3.34,.22,W*.12,.86,.16,0xc9302c)
      panel(W*.29,1.6,.14,W*.1,2.75,0x2e2a29,'cristal')
      box(W*.52,1.98,.07,W*.34,3.96,.1,0xf4f2ec)
      panel(W*.42,1.82,.13,W*.09,1.95,0x2a3b4c,'cristal')
      panel(W*.56,1.72,.13,W*.1,2.35,0xdad6ce,'madera')
      box(W*.845,1.98,.08,W*.31,3.96,.12,oscuro)
      panel(W*.845,1.8,.15,W*.24,2.85,0x22292d,'cristal')
    }
    for(let i=0;i<Math.max(2,Math.round(W/3.6));i++){
      const n=Math.max(2,Math.round(W/3.6))
      box(W*(i/n),6.2,.09,.18,4.1,.14,cal)
    }
  }else{
    if(parque){
      label('SEGA SPORT',W*.5,3.55,.28,Math.min(5.2,W*.72),.42,0xf6f062)
    }else{
      label('SEGA SPORT',W*.115,3.42,.24,W*.2,.32,0xf6f062)
      label('FOTOCOPIAS',W*.845,3.38,.22,W*.26,.34,0xefe266)
    }
  }
  const n=Math.max(2,Math.round(W/3.6))
  for(let i=0;i<n;i++)ventana(g,detalle,W*(i+.5)/n,6.05,1.45,1.95,cal,'visillo',.09,3)
  void coral
}
// Edificio Central de COTEOR R.L. (Pasaje Panamericano y lado hacia Plaza Castro y Padilla):
// columnas y zócalo azul cobalto, rejas tijera doradas, marquesina blanca con franja verde
// y tres niveles superiores de cristal ahumado con cortinas verticales y bandas azules.
function coteorParque(g,detalle){
  const {W,H,box,band,panel,label,line,p}=g
  const cobalto=0x1569b8, cobaltoOsc=0x0f4d8a, verde=0x1f854d, dorado=0xc6a34f
  const norte=!!p.norte
  if(!detalle){
    // Basamento azul cobalto y columnas continuas con coteorLado (H = 12,76 m)
    band(1.62,3.24,.12,cobalto)
    // Marquesina volada continua por delante de los pilares (como en foto real 2025)
    band(3.52,.66,.78,0xf2f4f5)
    band(3.22,.09,.81,verde)
    band(3.86,.1,.82,cobaltoOsc)
    // Tres niveles superiores de cristal ahumado con bandas horizontales azul cobalto
    for(let j=0;j<3;j++){
      const y=5.12+j*2.58
      band(y,2.24,.08,0x363a42)
      const n=Math.max(4,Math.round(W/1.05))
      for(let i=0;i<n;i++){
        const x=(i+.5)*W/n
        panel(x,y,.14,W/n-.05,2.14,i%2?0x584d44:0x4b443e,'cortina')
        box(x-W/(2*n),y,.17,.048,2.22,.07,0x2e455a)
      }
      band(y+1.21,.28,.34,cobalto)
    }
    band(H-.36,.72,.28,0xebeae5)
    // Pilares verticales azul cobalto alineados con coteorLado (se detienen bajo/sobre la marquesina)
    const pilares=norte?[W*.06,W*.94]:[W*.05,W*.36,W*.67,W*.95]
    for(const px of pilares)box(px,H*.5,.36,.52,H,.56,cobalto)
    // Planta baja: ingreso vidriado central y paños con rejas tijera doradas
    if(norte){
      panel(W*.5,1.52,.18,W*.72,2.82,0x26292d,'oficina')
    }else{
      panel(W*.21,1.52,.18,W*.26,2.82,0x25282c,'oficina')
      panel(W*.52,1.48,.16,W*.24,2.82,0x1f2730,'cristal')
      box(W*.52,2.78,.28,W*.26,.38,.18,cobaltoOsc)
      panel(W*.81,1.52,.18,W*.24,2.82,0x25282c,'oficina')
    }
    return
  }
  // Rótulos en la marquesina blanca (por delante de los pilares, sin recortes)
  if(norte){
    label('COTEOR R.L.',W*.5,3.55,.83,W*.7,.34,cobaltoOsc)
  }else{
    label('TV DIGITAL',W*.2,3.56,.83,W*.22,.28,cobaltoOsc)
    label('COTEOR R.L.',W*.51,3.58,.83,W*.25,.34,cobaltoOsc)
    label('FIBRA OPTICA',W*.82,3.56,.83,W*.23,.26,0x2a4559)
    label('COTEOR R.L.',W*.52,2.79,.39,W*.21,.22,cal)
  }
  // Rejas tijera doradas (rombos cruzados) sobre los frentes laterales de planta baja
  const reja=(x0,w)=>{
    const cols=Math.max(4,Math.round(w/.28)), rows=6
    for(let i=0;i<=cols;i++){
      const x=x0+w*(i/cols-.5)
      line(x,.18,x,2.92,.25,.022,dorado)
    }
    for(let i=0;i<cols;i++){
      const a=x0+w*(i/cols-.5), b=x0+w*((i+1)/cols-.5)
      for(let j=0;j<rows;j++){
        const y0=.18+(2.74*j)/rows, y1=.18+(2.74*(j+1))/rows
        line(a,y0,b,y1,.26,.016,dorado)
        line(b,y0,a,y1,.26,.016,dorado)
      }
    }
  }
  if(norte){
    reja(W*.5,W*.72)
  }else{
    reja(W*.21,W*.26)
    reja(W*.81,W*.24)
  }
}

export const edificiosSoria={comunicacion,multicentro,entelParque:multicentro,coteorParque,galeriaSoria,opticaSoria,tigoSoria,centroEvangelico,arcosJunin,esquinaNaranjo,cercoJunin,unionSoria,anexoUnion:unionSoria,itescaa,quiroz,hermes,confiteria,segaPadilla}
