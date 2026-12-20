import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'
import { nazareno,nazaria,naveNazareno } from './nazareno'

const marfil=0xf1eadc, cal=0xf6f4ea, nogal=0x50362b, hierro=0x3d3736
const dos=[-1,1]

// Dos cuerpos de la fachada de San Miguel. El mirador corrido vuela
// sobre el letrero pintado y tiene cristales también en las dos testeras.
function sanMiguel(g,detalle) {
  const {W,H,box,band,panel,frame,label,plano}=g
  const azul=0x22548a, sombra=0x143758
  const a=.093*W,b=.907*W,v=.969
  if(!detalle){
    band(.437,.624,.06,azul)
    for(const f of [.027,.973])box(W*f,H/2,.064,.242,H,.123,azul)
    for(const [f,w] of [[.121,1.026],[.516,1.82],[.78,1.23]]){
      panel(f*W,1.636,.073,w,2.917,0x144170)
      box(f*W,.199,.311,w+.26,.172,.576,0x887970)
    }
    panel(.277*W,2.094,.04,1.481,1.323,0xb0c0ca,'visillo')
    band(H-.118,.172,.359,0x655444)
    box(W/2,6.568,v*.5,b-a,3.714,v,azul)
    for(const [y,h] of [[4.741,.172],[5.642,.192],[8.27,.098],[8.44,.111]])box(W/2,y,.541,b-a+.176,h,1.059,sombra)
  } else {
    for(const [f,w] of [[.121,1.026],[.516,1.82],[.78,1.23]]) {
      frame(f*W,1.636,.119,w,2.917,azul,.054)
      for(const s of dos)for(const h of [.931,1.899,2.597]){
        const size=h<1?1.184:.621
        frame(f*W+s*w*.245,h,.122,w*.362,size-.085,0x2c5e8c,.029,.034)
      }
      panel(f*W,1.61,.118,.033,2.817,0x183658)
    }
    rejas(g,.277*W,2.094,.159,1.53,1.413,azul)
    label('COLEGIO CENTRO DE INFORMÁTICA',W*.487,4.164,.049,W*.602,.401,0x324568)
    label('SAN MIGUEL',W*.512,3.47,.054,W*.408,.643,0x2b3b5e)
  }
  for(const [l,d,r,e] of [[a,.071,a,v],[a,v,b,v],[b,v,b,.071]]){
    const paño=plano(l,d,r,e)
    const n=Math.max(1,Math.round(paño.W/1.227)), s=paño.W/n
    for(let j=0;j<n;j++){
      const x=s*(j+.5)
      if(!detalle)paño.panel(x,6.924,.017,s-.082,2.36,j%3?0xfbf4e0:0xbab5ac,'cortina')
      else {
        paño.panel(x,6.923,.044,.056,2.4,azul)
        for(const y of [6.552,7.241,7.89])paño.panel(x,y,.049,s,.061,azul)
        paño.frame(x,5.211,.064,s-.168,.538,0x487093,.043,.044)
        paño.box(x-s/2,6.513,.026,.093,3.261,.091,azul)
      }
    }
  }
}

function sillaresMiguel(g,detalle){
  const {W,box,band,panel,arch,frame,label}=g
  const n=Math.round(W/3.857)
  if(!detalle){
    band(2.411,4.594,.029,0xba756d)
    band(4.661,.179,.179,0x465f52)
    band(.559,.882,.084,0x938471)
    for(let y=1.029;y<4.622;y+=.341)band(y,.027,.041,0x775d4d)
  }
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n
    ventana(g,detalle,x,6.673,1.137,1.866,0xc4b8a8,'visillo')
    if(!detalle) {
      box(x,5.659,.142,1.446,.613,.272,0xc9b69c)
      panel(x,2.04,.096,1.642,3.78,j===n-1?0x1f364a:0x936e52,j===n-1?'cristal':'porton')
      if(j===n-1)frame(x,2.04,.145,1.76,3.84,0x1c75c4,.11,.12)
      arch(x,3.87,.149,.835,.267,.134,0xae6c61,0x433431,12,.041)
      if(j===1)panel(x,1.589,.142,1.526,.745,0xe5d9c8,'afiches')
    }else{
      for(let k=0;k<4;k++)box(x-.583+k*.391,6.056,.205,.033,.258,.04,0x625550)
      box(x,6.184,.233,1.327,.034,.046,0x5a514b)
      panel(x,3.267,.117,1.586,1.326,0xb1a5a1,'oficina')
      rejas(g,x,3.267,.142,1.583,1.358,0x604934)
      if(j===0){
        box(x,3.62,.16,2.1,.68,.08,0x7ec28a)
        label('THUNUPA',x,3.62,.21,1.75,.28,0x1d3f2a)
      }
    }
  }
}

function ecoSoria(g,detalle){
  const {W,H,box,band,panel,line,arch,frame,round,label}=g
  const borde=0xe9e3d8, verde=0x1b7344
  const n=Math.round(W/3.53),s=W/n
  if(!detalle){
    band(.58,1.02,.088,0xb3a389)
    band(1.11,.09,.128,0xc7b9a2)
    for(const [h,b,v] of [[4.405,.28,.222],[4.573,.089,.315],[H-.474,.201,.198],[H-.232,.171,.292],[H-.047,.109,.411]])band(h,b,v,borde)
    for(let y=1.22;y<4.317;y+=.332)band(y,.021,.042,0x9f9c96)
  }
  for(let i=0;i<n;i++) {
    const x=s*(i+.5), puerta=i===n-2,atm=i===n-1
    const lo=puerta||atm?.134:.932
    ventana(g,detalle,x,6.335,1.38,1.979,nogal,'visillo')
    if(!detalle){
      panel(x,(lo+3.18)/2,.098,1.503,3.18-lo,puerta?0xc29979:0xc5bef6,puerta?'porton':'oficina')
      arch(x,3.17,.268,.752,.72,.201,borde,0x453b33,18,.167)
      for(const f of dos){
        box(x+f*.844,1.676,.125,.181,3.056,.248,borde)
        line(x+f*1.067,7.79,x,8.179,.184,.151,borde)
      }
      frame(x,6.116,.192,1.54,2.77,borde,.137,.178)
      box(x,7.667,.142,2.199,.176,.278,borde)
      if(atm){
        box(x,1.163,.19,1.338,1.964,.203,0x97a6a4)
        panel(x,1.498,.304,.963,.628,0x203a43)
        box(x,2.917,.261,1.922,.719,.485,verde)
      }
    } else {
      if(!puerta&&!atm)rejas(g,x,2.04,.176,1.503,2.247,hierro)
      for(let k=0;k<=8;k++){
        const a=Math.PI*k/8
        line(x,3.182,x+.69*Math.cos(a),3.175+.687*Math.sin(a),.168,.029,0x918876)
        line(x+.754*Math.cos(a),3.17+.721*Math.sin(a),x+.96*Math.cos(a),3.175+.919*Math.sin(a),.275,.018,0x9e9990)
      }
      for(let k=0;k<6;k++){
        const a=x+(k-2.5)*.239
        round(a,4.763,4.931,.168,.087,borde,.055,7)
        round(a,4.931,5.104,.168,.054,borde,.096,7)
        box(a,5.135,.168,.197,.069,.179,borde)
      }
      box(x,5.212,.131,1.553,.105,.252,borde)
      for(let k=-2;k<=2;k++)box(x+k*.578,H-.667,.135,.15,.266,.236,marfil)
      if(atm){
        label('24 Hrs',x,2.921,.511,1.321,.302,cal)
        banderola(g,x-.664,3.514,'24 Hrs','verde')
        panel(x,1.528,.314,.692,.45,0x7899a3)
        box(x,1.051,.338,.756,.075,.255,0x41484a)
      }
    }
  }
}

// En la esquina de Sucre los seis pisos altos pasan por la ochava.
// La marquesina se une a inglete y deja una galería en la planta baja.
function blancaSucre(g,detalle){
  const {W,H,p,band,panel,box,frame,quad}=g
  const n=Math.max(1,Math.round(W/3.144)), paso=W/n
  const canto=0xb7694a, crema=0xfff2e0
  if(!detalle) {
    band(.42,.594,.093,0x998077)
    band(6.486,.411,.833,cal)
    band(6.348,.094,.869,canto)
    const v=.771,f=Math.tan(Math.PI/8)*v
    const izq=p.ochava||p.calle==='SORIA GALVARRO',der=p.ochava||!izq
    for(const s of dos) {
      if(s<0?!izq:!der)continue
      const a=s===-1?0:W
      quad([a,6.512,0],[a,6.512,v],[a+s*f,6.512,v],[a,6.512,0],crema)
      box(a+s*f/2,16.75,v-.061,f+.008,20.5,.132,cal)
      for(const [y,c] of [[6.374,canto],[6.521,cal],[H-.069,canto]])box(a+s*f/2,y,v+.028,f+.024,.147,.114,c)
      for(let j=0;j<6;j++) {
        const y=8.755+3.282*j
        panel(a+s*f/2,y,v+.018,f+.028,2.051,0xa3b4ba,'cortina')
        for(const dir of dos)box(a+s*f/2,y+dir*1.081,v+.029,f+.044,.096,.113,canto)
      }
    }
    band(16.676,20.218,v,cal)
    for(let j=0;j<6;j++){
      const y=8.755+3.282*j
      for(const s of dos)band(y+s*1.081,.096,.858,canto)
    }
    band(H-.221,.427,.835,crema)
    band(H-.069,.126,.911,canto)
  }
  for(let j=0;j<n;j++){
    const x=(j+.5)*paso
    if(!detalle) {
      panel(x,1.91,.105,paso-.311,2.88,0x967c6e,'oficina')
      panel(x,5.039,.081,paso-.293,1.769,0xb5b3a5,'oficina')
      const a=x-paso*.496
      box(a+.073,1.996,.091,.239,3.781,.291,cal)
      for(let k=0;k<6;k++){
        const y=8.755+3.282*k
        panel(x,y,.791,paso+.003,2.054,(j+3*k)%5===3?0x728b97:0xaebfc4,(k+j)%6<2?'oficina':'cortina')
        for(let i=0;i<3;i++)panel(x+paso*(i/3-.5),y,.817,.056,2.132,cal)
      }
    }else{
      const azulReja=p.ochava?0x1f4b8c:cal
      frame(x,1.91,.163,paso-.277,2.88,azulReja,.068)
      for(let k=-5;k<6;k++)panel(x+k*paso*.078,1.91,.171,.032,2.817,azulReja)
      for(let k=-4;k<5;k++)panel(x,1.91+.301*k,.173,paso-.31,.032,azulReja)
      for(const s of dos)panel(x+s*paso*.178,5.039,.113,.054,1.767,cal)
      if(p.ochava) {
        box(x,5.04,.163,paso*.689,1.422,.096,0x403933)
        g.label(j?'INTERNET':'ALQUILER',x,5.038,.229,paso*.636,.173,0xe2c97e)
      }
      if(!p.ochava&&p.calle==='SORIA GALVARRO'&&j===n-2){
        banderola(g,x,4.45,'TARQUI','blanco',true,1.15,.68)
        box(x+paso*.35,3.32,.48,paso*.95,.22,.82,0xc43238)
      }
    }
  }
}

function prismas(g,detalle){
  const {W,H,p,box,band,panel,frame,label}=g
  const angulo=p.estilo==='prismaSucre', bajo=p.estilo==='panelesSoria', obra=p.estilo==='obraRoja'
  const n=Math.max(2,Math.round(W/3.231)), paso=W/n
  const color=obra||!angulo&&!bajo?0xb52c39:angulo?0xe4c7ae:0xe8e1d2
  const pisos=angulo?2:Math.max(1,Math.round((H-3.49)/3.146))
  const alto=(H-3.49)/pisos
  if(!detalle) {
    band(.433,.654,.143,angulo?0x7c3632:0x9d6a60)
    band(H-.113,.219,.339,p.color)
    if(obra) {
      band(1.624,3.121,.254,0x9fa6a0)
      for(let i=0;i<n;i++)panel(paso*(i+.5),1.722,.292,paso-.066,2.946,0xbac3c7,'cortinaMetal')
    }
  }
  for(let i=0;i<n;i++){
    const x=paso*(i+.5)
    if(!detalle && !obra) {
      panel(x,1.989,.158,paso-.248,3.161,bajo?0xe7d9c8:0xae8c70,bajo?'cortina':i===0?'cristal':'visillo')
      box(x-.5*paso+.024,1.971,.114,.244,3.881,.337,p.color)
    }
    if(detalle){
      if(obra)rejas(g,x,1.813,.513,paso,3.351,hierro)
      else if(!bajo)rejas(g,x,1.986,.205,paso-.241,3.133,0x534632)
    }
    for(let j=0;j<pisos;j++){
      const d=angulo?i%2===0?1.038:.487:bajo?.171:obra?j<2?.823:.525:i<n*.5?.764:.483
      const y=3.492+alto*(j+.5)
      const b=angulo?paso-.277:bajo?paso-.143:paso-.019
      const h=angulo||bajo?alto-.346:alto-.973
      if(!detalle) {
        box(x,y,d/2,paso,alto,d,obra&&i===n-1?cal:color)
        panel(x,y,d+.023,b,h,angulo||obra?0x88a0ac:bajo?0xb89270:0xd6e4ed,bajo?'cortina':angulo?'espejo':'oficina')
        if(angulo)frame(x,y,d+.145,b,h,cal,.117,.133)
      }else{
        panel(x,y,d+.047,.048,h,0x697479)
        panel(x,y+h*.193,d+.053,b,.045,0x606a70)
        if(obra || bajo)panel(x,y+h*.477,d+.068,b,.083,0x494948)
      }
    }
  }
  if(detalle){
    if(obra)banderola(g,W*.266,4.2,'CAFÉ','rosa',false,.75,.55)
    if(p.estilo==='tigoOficinas'){
      box(W*.47,3.831,.579,W*.596,.89,.476,0x1c477d)
      label('tigo',W*.47,3.846,.835,W*.345,.608,cal)
    }
  }
}

function casaRosa(g,detalle) {
  const {W,H,p,band,box,panel}=g
  const n=Math.round(W/3.41)
  if(!detalle){
    band(.551,.922,.049,0x926e6b)
    band(H-.358,.271,.253,marfil)
    band(H-.131,.153,.337,marfil)
  }
  for(let i=0;i<n;i++) {
    const x=W*(i+.5)/n
    ventana(g,detalle,x,2.177,1.472,1.31,marfil,'visillo',.07,2)
    if(detalle){
      for(let j=-3;j<=3;j++)panel(x,2.177+j*.19,.218,1.511,.032,cal)
    }
  }
  if(detalle)for(let x=.237;x<W-.156;x+=.236)box(x,H-.301,.255,.116,.162,.161,p.color)
}

function prensa(g,detalle){
  const {W,H,p,box,band,panel,label}=g
  const club=p.estilo==='clubLeones'
  const n=club?5:4
  if(!detalle){
    band(.468,.741,.056,club?0x928a83:0xc98b9b)
    if(!club){
      box(W*.18,1.55,.04,W*.36,3.1,.05,0xd88fa0)
    }
    band(H-.65,.101,.237,0xddcdb3)
    band(H-.073,.161,.229,cal)
    if(!club)band(3.015,.143,.444,0xd2b79c)
  }
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    if(club&&i===1){
      if(!detalle){
        panel(x,1.509,.088,1.985,2.731,0x934e49,'porton')
        box(x,3.613,.076,.726,.758,.136,0xb69862)
      }else {
        for(const dir of dos){
          box(x+dir*1.547,2.274,.085,1.112,.462,.114,0x33435a)
          label(dir===1?'ORURO':'CLUB DE LEONES',x+dir*1.547,2.274,.166,.996,.109,cal)
        }
        g.ring(x,3.612,.163,.254,.249,.068,0x333b5a)
        label('L',x,3.61,.177,.249,.36,0x333b5a)
      }
    }else{
      const b=club?1.332:1.927
      ventana(g,detalle,x,1.925,b,1.82,club?0xe1d9c7:0x753c30,'visillo')
      if(detalle) {
        for(let j=-5;j<6;j++)panel(x,1.925+j*.172,.194,b,.038,club?0x968f8d:0x6b3228)
        for(const s of dos)panel(x+s*b*.36,1.925,.187,.04,1.87,club?0x877777:0x6b3228)
      }
    }
    if(!club&&!detalle)for(const j of [-1,0,1])box(x-W*.091+j*.154,4.358,.076,.093,1.888,.137,0xd4bda6)
  }
}

function casaMurguia(g,detalle){
  const {W,H,p,band,box,panel,frame,grille,label}=g
  const n=Math.max(1,Math.round(W/3.451))
  if(!detalle){
    band(4.15,.22,.16,cal)
    band(.443,.647,.066,0x877060)
    band(H-.487,.17,.2,cal)
    band(H-.058,.15,.17,cal)
    for(const f of dos)box(W/2+f*(W/2-.148),H/2,.083,.295,H,.15,cal)
  }
  for(let i=0;i<n;i++) {
    const x=(i+.5)*W/n
    ventana(g,detalle,x,6.111,1.361,1.834,nogal,'visillo')
    if(!detalle) {
      frame(x,6.111,.145,1.488,1.985,cal,.191)
      box(x,4.768,.155,1.698,.548,.328,cal)
      panel(x,1.737,.081,1.719,3.092,0x34383b,'cristal')
      frame(x,1.737,.11,1.82,3.16,cal,.12)
    }else {
      rejas(g,x,1.73,.13,1.772,3.087,0x2c3033)
      grille(x,1.73,.14,1.776,1.888,.286,0x2c3033)
    }
  }
  if(detalle&&!p.ochava&&W>6){
    box(W*.48,3.45,.17,3.1,.52,.08,0x242629)
    label('CORTES & ADORNO',W*.48,3.45,.23,2.7,.22,cal)
    box(W*.68,6.25,.19,1.25,1.4,.05,cal)
    label('RE/MAX',W*.68,6.52,.23,1.05,.24,0x1a4ca0)
  }
}

// Edificio moderno de 3 pisos en la esquina SE de Soria Galvarro y Murguía (Doña Filo):
// planta baja blanca con grandes ventanales menta/oscuros, jardineras y pisos altos
// en hormigón arena claro con voladizos acristalados proyectados sobre la acera.
function donaFiloMurguia(g,detalle){
  const {W,H,p,box,band,panel,frame,label}=g
  const gris=0xc2b9a5, oscuro=0x262b30, menta=0x9ecbc4
  const n=Math.max(1,Math.round(W/3.1))
  const b=W/n
  if(!detalle){
    // Planta baja blanca limpia.
    band(1.9,3.8,.05,cal)
    band(3.92,.26,.34,gris)
    band(7.55,.22,.28,gris)
    band(H-.16,.3,.36,gris)
    // Acceso negro Doña Filo en la esquina / ochava o primer módulo.
    if(p.ochava){
      box(W*.5,1.9,.1,W*.96,3.7,.14,oscuro)
      panel(W*.5,1.5,.18,W*.72,2.75,0x2c4246,'cristal')
      panel(W*.5,5.7,.28,W*.86,2.85,0x3c5866,'espejo')
      panel(W*.5,9.3,.28,W*.86,2.6,0x3c5866,'espejo')
    }else{
      for(let i=0;i<n;i++){
        const x=(i+.5)*b
        const esquina=p.calle==='MURGUÍA'?i===n-1:i===0
        if(esquina){
          box(x,1.95,.1,b*.92,3.6,.14,oscuro)
          panel(x,1.5,.18,b*.72,2.65,0x2a4044,'cristal')
        }else{
          panel(x,1.95,.08,b*.68,2.95,menta,'cristal')
          frame(x,1.95,.11,b*.72,3.0,oscuro,.07,.06)
          // Pequeña jardinera de madera bajo cada ventanal.
          box(x,.52,.22,b*.62,.16,.2,0x8b5a3c)
        }
        // Pisos 2 y 3: voladizos acristalados modernos alternados.
        const vuela=i%2===0?.46:.12
        box(x,5.7,vuela*.5,b*.88,3.1,vuela,gris)
        panel(x,5.72,vuela+.04,b*.76,2.55,0x426170,'espejo')
        frame(x,5.72,vuela+.06,b*.78,2.58,oscuro,.05,.04)
        box(x,9.3,vuela*.35,b*.88,2.85,vuela*.7,gris)
        panel(x,9.3,vuela*.7+.04,b*.76,2.25,0x3a5462,'espejo')
      }
    }
  }else{
    if(p.ochava){
      label('Doña Filo',W*.5,3.22,.22,Math.min(2.1,W*.82),.34,cal)
    }else{
      const idx=p.calle==='MURGUÍA'?n-1:0
      const x=(idx+.5)*b
      label('Doña Filo',x,3.26,.22,Math.min(2.4,b*.82),.34,cal)
      label('PASTELERÍA',x,2.92,.22,Math.min(1.9,b*.68),.14,0xd6d2c8)
    }
  }
}

function tierraMurguia(g,detalle){
  const {W,H,p,box,panel,band}=g
  const n=Math.ceil(W/3.536)
  if(!detalle){
    const puerta=p.ochava||p.calle==='MURGUÍA'
    for(let i=0;i<n;i++) {
      const x=W*(i+.5)/n
      panel(x,H/2,.013,W/n,H,0xb5a184,'estuco')
      if(p.azul)panel(x,1.17,.021,W/n,2.089,0x577fa3,'cemento')
    }
    band(H-.072,.139,.388,0x968a74)
    if(puerta) {
      const x=p.ochava?W/2:W*.327
      panel(x,1.489,.064,2.647,2.78,0x9b493c,'cochera')
      box(x,2.898,.122,3.035,.144,.237,0xb29875)
    }
  }else{
    for(let i=0;i<n;i++)panel(W*(.721+i)/n,1.613+i%3*.216,.093,.578+.114*(i%2),.826,0xe2dace,'afiches')
    for(let x=.012;x<W;x+=.415)box(x,H-.157,.107,.106,.147,.447,0x8c7056)
  }
}

export const fachadasSoriaSur={
  sanMiguel,sillaresMiguel,ecoSoria,blancaSucre,nazareno,nazaria,naveNazareno,casaRosa,casaMurguia,donaFiloMurguia,tierraMurguia,
  clubLeones:prensa,artDecoSoria:prensa,tigoOficinas:prismas,prismaSucre:prismas,panelesSoria:prismas,obraRoja:prismas
}
