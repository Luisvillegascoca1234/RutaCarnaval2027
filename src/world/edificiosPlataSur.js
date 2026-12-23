import { noya } from './casaNoya'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { plantaBaja,banderola } from './localesCentro'

const hierro=0x3c3936, cal=0xf4efe6, crema=0xecdaba, nogal=0x69432b, marfil=0xe5dfd2
const lados=[-1,1]

function salteñas(g,detalle) {
  const {W,H,band,panel,box,arch,line,label}=g
  const a=W/2
  if(!detalle) {
    band(.712,1.211,.057,0x8a8172)
    band(1.338,.149,.196,0xccc0a6)
    band(H-.063,.141,.473,0xba9a73)
    panel(a,1.552,.179,2.473,2.812,0x302b27)
    arch(a,2.94,.341,1.243,1.011,.243,cal,0x533628,21,.151)
    panel(a,1.28,.206,1.56,1.756,0xb78b6f,'gastronomia')
    for(const s of lados) {
      box(a+s*1.349,1.619,.162,.224,2.993,.344,cal)
      panel(a+s*1.867,2.218,.089,.414,1.058,0xe4d8b7,'afiches')
    }
  }else {
    for(let j=0;j<17;j++) {
      const t=Math.PI*j/16
      line(a,2.926,a+1.221*Math.cos(t),2.94+.986*Math.sin(t),.214,.025,0xcbab80)
      line(a+1.254*Math.cos(t),2.94+1.044*Math.sin(t),a+1.495*Math.cos(t),2.94+1.274*Math.sin(t),.348,.019,0xb39c85)
    }
    box(.881,1.053,.334,.774,1.437,.149,0xf9f1d5)
    label('SALTEÑAS',.881,1.537,.425,.684,.129,0xa33d30)
    label('TUCUMANAS',.881,1.361,.425,.698,.107,0xa33d30)
  }
}
function sajama(g,detalle) {
  const {W,H,box,band,panel,label}=g
  const peach=0xc78062
  const ala=W*.272, ancho=W-ala
  if(!detalle) {
    for(let j=0;j<6;j++){
      const y=4.364+j*3.104
      box(ala/2,y+1.554,-.106,ala,3.213,.542,0xf0d9ac)
      box(ala+ancho/2,y+1.561,.247,ancho,3.097,.495,cal)
      box(ala+ancho/2,y+.067,.294,ancho,.516,.616,0xead5ae)
      if(j!==5)box(W*.782,y+1.573,.354,.269,3.179,.783,marfil)
    }
    band(H-.14,.225,.714,0xf7ebd6)
    box(W*.195,2.298,.051,W*.379,4.474,.166,0xbda68a)
    box(W*.137,3.218,.533,W*.243,.862,1.221,0xc2a680)
    for(let i=0;i<7;i++) {
      const x=W*(i+.5)/7
      panel(x,1.65,.189,W*.109,2.963,i===0?0x78787a:0x98553c,i===1||i>4?'cochera':'oficina')
    }
  }else {
    label('EDIFICIO',W*.137,3.418,1.154,W*.156,.237,hierro)
    label('SAJAMA',W*.137,3.043,1.156,W*.181,.316,hierro)
    banderola(g,W*.528,3.931,'CLÍNICA DENTAL','marino')
    rejas(g,W*.069,1.531,.214,W*.126,2.688,hierro)
    rejas(g,W*.913,1.661,.234,W*.124,2.987,0x8d4835)
  }
  for(let j=0;j<6;j++){
    const y=5.761+j*3.104
    for(let i=0;i<4;i++) {
      const x=ala+ancho*((i+.5)/4)
      ventana(g,detalle,x,y,ancho*(i===2?.171:.194),1.481,0x834e33,'cortina',.576,4)
      if(!detalle)box(x,y-.871,.521,ancho*.209,.264,.382,peach)
    }
    ventana(g,detalle,ala*.552,y,3.811,1.634,nogal,'oficina',.195,3)
  }
}

function torreSucreOeste(g,detalle) {
  const {W,H,band,box,panel,line}=g
  const reloj=g.p.estilo==='relojSucre'
  const n=reloj?3:8,centro=W*.5
  if(!reloj)plantaBaja(g,detalle)
  if(!detalle) {
    band(H-.149,.261,.434,crema)
    for(const f of lados)box(centro+f*W*.164,H/2,.397,.245,H,.823,0xe4b665)
    box(centro,1.927,.061,W*.269,3.543,.088,0x324356)
    if(!reloj) {
      box(centro,H*.543,.574,W*.251,H*.874,1.049,0x30415a)
      for(const f of lados)box(centro+f*W*.127,H*.549,.607,.057,H*.862,1.057,0xdc994c)
    }else{
      for(const f of lados) {
        box(centro+f*W*.263,H*.503,.129,W*.266,H,.248,cal)
        panel(centro+f*W*.267,1.772,.174,W*.212,3.164,0xa8a79d,'cochera')
      }
    }
    for(let i=0;i<n;i++){
      const y=(reloj?5.14:5.522)+i*3.055
      if(reloj)panel(centro,y,.391,W*.226,2.026,0x7b929d,'oficina')
      else panel(centro,y-.296,1.112,W*.213,3.049,0x7c9bb0,'espejo')
      for(const f of lados) {
        const x=centro+f*W*.322
        panel(x,y,.329,W*.302,2.232,0x978575,'espejo')
        box(x,y-1.216,.179,W*.326,.368,.469,reloj?cal:0xbf6946)
        if(!reloj)box(x,y-1.766,.179,W*.326,.15,.47,0xbf6946)
      }
    }
  }else if(reloj){
    const y=H-2.125
    g.ring(centro,y,.434,1.324,1.318,.062,0x3a3633,32)
    for(let j=0;j<12;j++){
      const t=j*Math.PI/6,x=Math.cos(t),v=Math.sin(t)
      line(centro+1.042*x,y+1.042*v,centro+1.329*x,y+1.321*v,.447,.067,hierro)
    }
    line(centro,y,centro-.251,y+.738,.441,.051,hierro)
    line(centro,y,centro+.98,y+.104,.442,.053,hierro)
  }else{
    for(let i=0;i<n;i++)for(const f of lados) {
      const y=5.522+i*3.055,x=centro+f*W*.322
      panel(x,y,.372,.047,2.224,0x5a524b)
      for(let k=-5;k<=5;k++)panel(x+k*.39,y-1.501,.393,.148,.134,k%2?0x426068:0xcb995a)
    }
  }
}

function artesanos(g,detalle) {
  const {W,H,box,band,panel,label}=g, n=11, b=W/n
  if(!detalle) {
    band(1.739,3.369,.067,0x9a9088)
    band(.468,.847,.086,0x857d75)
    band(H-.075,.134,.274,marfil)
    band(H-.976,.113,.124,marfil)
    box(.213*W,1.761,.089,.123*W,3.182,.077,0x2a5189)
    box(.227*W,3.273,.247,.121*W,1.042,.337,0x374253)
  }else{
    label('SOCIEDAD  DE  SOCORROS  MUTUOS  DE  ARTESANOS',W*.514,4.462,.118,W*.723,.489,hierro)
    label('FUNDADA EL 22 DE AGOSTO DE 1876',W*.541,3.824,.118,W*.39,.352,hierro)
    for(const [i,s] of ['AMA SUA','AMA LLULLA','AMA K’ELLA'].entries())label(s,W*(.216+i*.292),7.753,.149,W*.179,.387,hierro)
    label('IMPRENTA',W*.227,3.508,.423,W*.099,.223,crema)
    label('GIGANTOGRAFÍA',W*.227,3.128,.427,W*.107,.216,cal)
    banderola(g,W*.169,3.471,'MÉDICO','blanco',true)
    label('642',W*.501,3.227,.096,.451,.181,hierro)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(!detalle) {
      const puerta=i===5||i===8||i===2||i===1
      panel(x,puerta?1.59:1.949,.156,i===5?2.141:1.479,puerta?2.781:1.908,i===2||i===7?0xf0e7df:puerta?0x7d564d:0xffffff,i===2?'libros':i===7?'abarrotes':i===5?'cochera':puerta?'madera':'cristal')
      if(puerta&&i!==1&&i!==2)panel(x,2.687,.183,i===5?2.121:1.424,.38,0x79695e,'oficina')
    }
    else if(i!==1&&i!==2&&i!==5&&i!==8){
      // Vidriera de cuadrícula: tres hojas y cuatro alturas de perfil pintado.
      for(let k=0;k<4;k++)panel(x+1.44*(k/3-.5),1.949,.172,.045,1.908,0xb3aea4)
      for(let k=0;k<=4;k++)panel(x,.995+1.908*k/4,.176,1.479,k%4?.035:.06,0xb3aea4)
    }
    ventana(g,detalle,x,6.259,i===5?2.611:1.372,1.933,0x654b3c,'cristal')
    if(detalle)for(const f of lados)box(x+f*(i===5?1.063:.753),1.614,.136,.054,2.973,.132,cal)
  }
}

function sociedad(g,detalle) {
  const {W,H,box,panel,band,arch,label}=g, n=6
  if(!detalle){
    band(2.151,4.113,.057,0x616375)
    band(.677,1.204,.117,0x96897a)
    for(const h of [4.327,9.089,H-.124])band(h,.264,.312,crema)
    for(let j=0;j<=n;j++)box(Math.max(.112,Math.min(W-.112,W*j/n)),H*.51,.078,.208,H*.964,.126,marfil)
    box(W*.824,3.267,.434,3.533,1.318,.669,0x793b26)
  }else{
    label('SOCIEDAD DE SOCORROS MUTUOS DE ARTESANOS',W*.5,4.728,.269,W*.888,.317,hierro)
    label('HOLLYWOOD',W*.824,3.327,.781,2.976,.317,0xedc386)
    banderola(g,W*.711,3.789,'SALÓN VELATORIO','marino')
    banderola(g,W*.91,4.892,'HOLLYWOOD','oro')
  }
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n, puerta=i===1||i>=4
    if(!detalle){
      const y=puerta?1.878:2.266
      panel(x,y,.179,1.523,puerta?3.321:2.169,0xa48673,puerta?'madera':'visillo')
      if(!puerta)arch(x,3.231,.237,.765,.623,.079,cal,0x4b3831,16,.054)
    }
    ventana(g,detalle,x,6.954,1.402,3.183,nogal,'visillo')
    if(detalle) {
      if(!puerta)rejas(g,x,2.261,.264,1.537,2.172,hierro)
      g.railing(x,5.344,.27,1.523,.683,hierro)
    }
  }
}

function tapiaNazaria(g,detalle) {
  const {W,band,box}=g
  if(!detalle){
    band(.561,.884,.043,0xb56d53)
    for(let h=1.107;h<4.495;h+=1.31)band(h,.069,.059,0xe0cdc0)
    for(let x=.31;x<W;x+=1.657)box(x,2.648,.031,.051,4.141,.073,0xe1d0c4)
    band(4.911,.134,.261,0xa66447)
  }
}
export const edificiosPlataSur={arcosMontes,brigada,noya,salteñas,sajama,artesanos,sociedad,torreSucreOeste,relojSucre:torreSucreOeste,tapiaNazaria}

function arcosMontes(g,detalle) {
 const {W,H,box,band,panel,arch,p,line}=g
 const n=p.ejes||1,paso=W/n, b=Math.min(paso*.551,2.723)
 if(!detalle){
   band(.532,.836,.087,0xb19177)
   band(5.35,.084,.169,0xefddbe)
   band(H-.742,.304,.345,cal)
   for(const s of [-1,1])box(W/2+s*(W/2-.263),H*.5,.128,.571,H,.251,cal)
 }
 for(let i=0;i<n;i++){
   const x=paso*(i+.5),porton=n===6&&i===2
   const y=p.ochava?2.593:porton?2.729:3.371
   if(!detalle){
     for(const s of [-1,1])box(x+s*(b/2+.182),4.064,.072,.356,7.96,.181,cal)
     panel(x,7.4,.123,b,1.232,0xa86b57,'visillo')
     arch(x,8.012,.166,b/2,1.233,.309,cal,0x493738,16,.062)
     panel(x,5.087,.124,b,3.475,0xe1c190)
     panel(x,porton?1.434:2.322,.194,b,porton?2.682:2.042,0x84533d,porton?'madera':'cristal')
     if(porton||p.ochava)arch(x,y+.577,.222,b/2,porton?.348:1.104,.196,cal,porton?0x8d5536:0x60534c)
     if(p.ochava)panel(x,1.017,.197,b,1.001,0xdaba94)
   }else{
     for(let j=0;j<=6;j++){
       const t=Math.PI*j/6, a=x+b*(j/6-.5)
       line(x,8.01,x+Math.cos(t)*b/2,8.01+Math.sin(t)*1.219,.183,.067,0x763323)
       panel(a,7.443,.212,.056,1.222,0x713832)
       panel(a,5.088,.129,.021,3.346,0xb79a79)
     }
     if(!porton)g.grille(x,2.311,.217,b,2.098,.481,0x4b3930)
   }
 }
}

function brigada(g,detalle){
 const {W,H,p,box,panel,band,flag,line,arch,label}=g
 const d=p.retiro, mit=W*.53
 if(!detalle){
   band(H-.209,.279,.366,cal)
   for(let j=0;j<18;j++)band(.747+j*.429,.032,.067,0x787976)
   box(mit,6.543,.231,3.29,4.338,.412,0xdbd9d3)
   arch(mit,6.913,.619,.756,.329,.16,cal,0x474f56)
   for(const s of [-1,1])line(mit,9.823,mit+2.453*s,8.354,.742,.386,cal)
   box(W/2,1.66,d-.16,W,3.111,.332,0xe9dec8)
   box(W/2,.289,d,W,.349,.084,0xb57662)
   box(W/2,3.213,d-.16,W,.143,.42,0x766656)
   panel(W*.63,1.549,d+.084,2.976,2.867,0x36383a,'cochera')
   box(W*.631,3.707,d+.086,3.597,1.241,.146,0x376e9c)
   for(const f of [.12,.23,.31,.53,.71]){
     box(W*f,4.166,d-.43,.039,4.392,.041,0xbca77d)
     flag(W*f,5.71,d-.42,.774,.631,f===.23?[0xb83d32]:[0xb73e31,0xf4c446,0x388259])
   }
 }else{
   panel(W*.631,3.238,d+.174,3.588,.221,0xa3283c)
   label('ASAMBLEA LEGISLATIVA PLURINACIONAL',W*.631,4.069,d+.181,3.394,.148,cal)
   label('BRIGADA PARLAMENTARIA',W*.631,3.743,d+.181,3.165,.211,cal)
   label('ORURO',W*.631,3.493,d+.182,1.151,.207,0xebc24b)
 }
 for(const f of [.15,.321,.53,.726,.89])ventana(g,detalle,W*f,6.389,1.684,1.613,cal,'oficina',f===.53?.489:.203)
}
