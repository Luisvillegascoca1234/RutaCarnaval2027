import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, caseta, cipres, vano, zocalo, garabato } from './potosiNorteCasas'
import { cespedVivo } from './jardinFachada'

const verde=0x264d40, cantera=0x655f51, zinc=0xb2b9ad, crema=0xe5dcc4

// Los pabellones quedan separados de la avenida por un jardín. Las
// cubiertas de las garitas dejan ver las dos torres de la casa del fondo.
function techo(g,x,y,d,b,l,h,c){
  const p=[x,y+h,d],a=[x-b/2,y,d-l/2],q=[x+b/2,y,d-l/2],
    e=[x+b/2,y,d+l/2],f=[x-b/2,y,d+l/2]
  for(const [i,j] of [[a,q],[q,e],[e,f],[f,a]])g.quad(i,j,p,p,c)
}

function torres(g,detalle){
  const {box,plano,round}=g
  const centro=2.254, d=-23.676
  const luz=0x677864
  if(!detalle){
    box(centro,.125,-12.872,33.716,.113,25.584,0xc9b79a)
    box(centro,2.219,d-4.128,30.28,4.413,8.315,crema)
    techo(g,centro,4.404,d-4.128,31.28,9.023,2.824,0xaea497)
    box(centro,4.974,d+.18,3.552,3.195,2.441,luz)
    techo(g,centro,6.517,d+.184,4.096,2.996,1.126,zinc)
    for(const s of lados){
      box(centro+s*1.897,1.856,d+1.108,.229,3.58,.241,luz)
      box(centro+8.047*s,.224,-11.258,9.642,.12,12.778,0x988b54)
      box(centro+8.047*s,.277,-11.258,9.182,.11,12.331,0x776f3f)
      for(let i=0;i<4;i++)cipres(g,centro+(5.028+i*1.881)*s,-15.332-i*.616,2.935+.347*i,.984)
      cespedVivo(g,centro+8.047*s-4.6,centro+8.047*s+4.6,-5.1,-17.4,.335,0x7d7c48)
      for(let i=0;i<5;i++)g.planta('recortado',[[centro+(5.943+i*1.34)*s,.32,-6.894]],[.68,1.1,.7],{especie:'ligustro'})
    }
    box(centro,3.604,d+1.322,5.371,.215,1.984,luz)
    box(centro,1.841,d+.873,2.839,3.131,.81,nogal)
    for(let i=0;i<3;i++)box(centro,.246+i*.151,d+2.412-.371*i,5.066,.156,1.68,0xbfaa93)
    const x=centro-12.795
    for(const s of lados)for(const t of lados)box(x+1.061*s,6.172,d-3.916+t*1.084,.266,12.042,.266,0x806b59)
    box(x,11.851,d-3.928,2.561,.436,2.542,0x988e7d)
    round(x,11.979,13.429,d-3.928,1.146,0x343942,1.104,10)
  }
  const mirador=plano(centro-1.795,d+1.443,centro+1.795,d+1.443)
  for(const s of lados)ventana(mirador,detalle,1.798+s*.892,5.283,1.623,2.397,verde,'espejo',.048,3)
  for(const s of lados){
    const x=centro+s*8.054
    if(!detalle){
      box(x,5.227,d-1.556,5.573,10.431,6.417,crema)
      for(const t of lados)box(x+t*2.457,5.273,d+1.676,.378,10.418,.283,0xd6c9b0)
      box(x,10.163,d-1.538,5.744,.198,6.664,0xc4b49d)
      box(x,10.495,d-1.538,5.913,.198,6.725,0x8a8473)
      techo(g,x,10.518,d-1.408,6.827,7.654,1.715,zinc)
      box(x,5.604,d+1.904,1.914,.142,.741,0x99917b)
      box(x,9.272,d+1.743,1.838,.206,.281,cal)
    }
    const fachada=plano(x-2.785,d+1.677,x+2.785,d+1.677)
    ventana(fachada,detalle,2.785,7.136,1.172,2.615,cal,'oficina',.099,2)
    ventana(fachada,detalle,2.785,2.294,1.542,2.692,0xad9b7a,'madera',.088,2)
    const ala=plano(centro-15.141,d+.041,centro+15.141,d+.041)
    for(const a of [3.62,12.242,13.927])ventana(ala,detalle,15.141+s*a,2.219,1.284,2.406,0xbaab8c,'visillo',.116,2)
    if(detalle)fachada.railing(2.785,5.659,.611,1.79,1.023,verde)
  }
}

function garita(g,detalle,x){
  const {box,plano}=g
  const d=-2.189,b=3.638
  if(!detalle){
    box(x,1.446,d,b,2.881,3.171,0xb98767)
    box(x,2.883,d,b+.477,.144,3.72,0xcebca1)
    techo(g,x,2.953,d,b+.581,3.829,.972,0x63735f)
  }
  for(const lienzo of [plano(x-b/2,d+1.602,x+b/2,d+1.602),plano(x+b/2,d+1.612,x+b/2,d-1.577),plano(x-b/2,d-1.586,x-b/2,d+1.612)]){
    if(!detalle)lienzo.panel(lienzo.W/2,1.466,.006,lienzo.W,2.807,0xf4cbb9,'ladrillo')
    ventana(lienzo,detalle,lienzo.W/2,1.695,1.814,1.023,verde,'cristal',.064,3)
  }
}

// Agrupaciones de ciprés y árboles altos. La copa se interrumpe por la
// base para conservar la visual de la puerta lateral desde la avenida.
function arboleda(g,x,d,h,b){
  const {round,quad,r,plano}=g
  round(x,.173,h*.818,d,.264,0x615040,.073,8)
  for(let i=0;i<7;i++){
    const a=2.46*i+.963,t=4.191+i*(h-5.917)/7
    const u=x+b*Math.cos(a),v=d+b*Math.sin(a),c=[0x425037,0x56693e,0x465d3c,0x516134][i%4]
    const rama=plano(x,d,u,v)
    rama.line(0,t-1.791,b*.956,t+.217,0,.128,0x564738)
    const punta=[u,t+2.559,v],n=9
    const hoja=(j,y,s)=>[u+Math.sin(j*2*Math.PI/n)*b*s,t+y,v+Math.cos(j*2*Math.PI/n)*b*s]
    for(let j=0;j<n;j++){
      const p=hoja(j,1.153,.92),q=hoja(j+1,1.153,.92)
      quad(p,q,punta,punta,c)
      quad(hoja(j,.06+.351*r(),.53),hoja(j+1,.118,.646),q,p,c)
      quad(hoja(j,.46,.83),hoja(j+.56,-.117,1.089),hoja(j+1,.59,.913),hoja(j+.49,1.843,.887),0x354b31)
    }
  }
}

// La reja continúa en tres segmentos de la avenida. El vano del portón
// de servicio y el acceso entre garitas quedan sin zócalo de piedra.
function verjaHospital(g,detalle){
  const {W,box,band,panel,p}=g
  const n=p.tramos||Math.max(1,Math.round(W/2.763))
  const portal=p.porton
  if(!detalle){
    if(!portal){
      band(.489,.823,.082,cantera)
      band(.942,.132,.187,0xc4b8a9)
      for(let i=0;i<n;i++)panel(W*(i+.5)/n,.478,.091,W/n,.751,0x90846e,'piedra')
    }
    for(let i=0;i<=n;i++){
      const x=.226+i*(W-.452)/n
      box(x,1.687,-.014,.472,3.09,.478,0xddd8ce)
      box(x,3.247,-.014,.516,.084,.529,0xb2a794)
      techo(g,x,3.287,-.014,.569,.581,.206,0x9a8e78)
    }
    for(let i=0;i<n;i++){
      const x=.222+(i+.5)*(W-.444)/n,b=(W-.444)/n
      for(const y of [portal?.521:1.297,2.768])box(x,y,.015,b,.081,.111,verde)
      const m=Math.max(3,Math.round((b-.46)/.172))
      for(let j=0;j<m;j++){
        const u=x+(b-.46)*((j+.5)/m-.5)
        const bajo=portal?.176:1.025
        panel(u,(3.05+bajo)/2,.049,.053,3.05-bajo,verde)
      }
    }
    if(p.arbolado){
      for(const [s,d,h,b] of [[.083,-2.842,13.726,1.743],[.299,-4.148,15.492,1.845],[.541,-3.022,16.295,1.577],[.79,-5.728,14.991,2.114],[.993,-2.882,14.42,1.923]])arboleda(g,s*W,d,h,b)
    }
    if(p.pino)arboleda(g,W*.664,-3.794,15.97,1.765)
    if(p.taller){
      box(W/2,1.741,-6.044,W,3.432,9.731,0xb49b82)
      techo(g,W/2,3.472,-6.032,W+.442,10.127,1.139,0xb9b6a9)
      panel(W/2,1.797,-1.161,W*.621,3.175,0x4e6857,'metal')
    }
  }else{
    for(let i=0;i<n;i++)for(const s of lados){
      const x=.223+(i+.5)*(W-.446)/n+s*.781
      if(W/n>2.233)box(x,1.984,.053,.056,2.115,.075,verde)
    }
  }
}

function maternoFlores(g,detalle){
  const {W,box,panel,label,quad}=g
  const x=W/2,ry=.45
  if(!detalle){
    torres(g,detalle)
    for(const s of lados){
      const a=x+s*(W*.5-.323)
      box(a,1.998,-.063,.614,3.932,.638,0x515649)
      box(a,3.986,-.064,.751,.139,.72,0x424538)
      for(let j=0;j<3;j++)box(a,4.105+j*.114,-.053,.542-j*.111,.128,.565-j*.092,0x454942)
      box(a,4.926,-.071,.059,1.149,.065,0xd9d0bc)
      box(a-s*.267,1.674,-1.096,.061,2.877,1.593,verde)
      for(let k=0;k<7;k++)box(a-s*.269,1.699,-.393-k*.214,.041,2.886,.046,verde)
    }
    box(x,5.497,-.07,W-.574,.066,.078,cal)
    box(x,4.033,.011,1.155,.362,.084,verde)
    panel(x,4.031,.065,1.081,.293,cal)
    const arco=(t,k,d)=>[x+t*W*.463,4.094+ry*(1-t*t)+k,d]
    for(let i=0;i<24;i++){
      const a=i/12-1,b=a+1/12
      for(const [h,d,c] of [[.211,.218,verde],[.178,.233,cal]])
        quad(arco(a,-h,d),arco(b,-h,d),arco(b,h,d),arco(a,h,d),c)
    }
    box(W-.08,1.455,.31,.397,.874,.315,0xd8d1bb)
    panel(W-.08,1.478,.482,.311,.721,0x363833)
    panel(W-.08,1.541,.491,.182,.31,0x837363)
  }else{
    torres(g,detalle)
    for(const s of lados){
      const a=x+s*(W*.5-.323)
      for(let i=1;i<11;i++){
        panel(a,.053+i*.369,.262,.621,.023,0xbfb19b)
        if(i%2)panel(a,.24+i*.369,.266,.021,.364,0xbfb19b)
      }
    }
    const texto='HOSP. MATERNO INFANTIL'
    for(let i=0;i<texto.length;i++){
      const t=((i+.5)/texto.length-.5)*1.756
      if(texto[i]!==' ')label(texto[i],x+t*W*.463,4.095+ry*(1-t*t),.249,.113,.163,verde)
    }
    label('CAJA NACIONAL',x,4.087,.076,.933,.087,verde)
    label('DE SALUD',x,3.964,.076,.793,.089,verde)
  }
  for(const s of lados)garita(g,detalle,x+s*3.696)
}

function maestranzaFlores(g,detalle){
  const {W,box,panel,band,plano}=g
  const puerta=.414*W
  if(!detalle){
    zocalo(g,1.096,0x8b7e6a)
    band(3.331,.131,.169,0xb7a795)
    const fondo=-7.764
    box(W*.528,3.257,fondo-3.347,W*.781,6.502,6.754,0xc7844c)
    box(W*.528,6.522,fondo-3.347,W*.812,.142,7.429,0xbeaf9e)
    box(W*.528,3.794,fondo,W*.785,.176,.351,0x958c7e)
    for(let i=0;i<3;i++){
      const x=W*(.279+i*.25)
      const pared=plano(x-2,fondo+.039,x+2,fondo+.039)
      ventana(pared,false,2,5.124,3.333,1.376,0x5b5042,'visillo',.062,4)
      pared.frame(2,5.124,.139,3.424,1.477,crema)
    }
    for(const f of [.339,.484,.721,.901,.983]){
      const x=f*W
      box(x,1.768,.012,.301,3.368,.296,0xb5a88e)
      techo(g,x,3.452,.018,.388,.423,.158,cantera)
    }
    panel(.677*W,1.482,.097,1.036,2.659,0x34241b)
  }else{
    garabato(g,W*.915,W*.973,1.115,0x58443e,.066)
    for(const f of [.491,.702,.941]){
      panel(W*f,1.913,.176,.321,.456,0x888071)
      panel(W*f,1.975,.188,.201,.148,hierro)
    }
    for(let i=0;i<4;i++){
      const x=W*(.701+i*.012),d=.516+i*.144
      g.ring(x,1.168,d,.359,.991,.032,i%2?hierro:0x716038)
      box(x,.232,d,.313,.164,.633,0xb43c24)
      for(const t of lados)g.ring(x+t*.136,.16,d+.28,0,0,.101,hierro)
    }
    for(let j=0;j<4;j++)g.round(W*.811,.119+j*.156,.268+j*.156,.599,.356,0x363333,.342,10)
  }
  vano(g,detalle,puerta,1.158,2.705,0xbba684,'madera',0xffda99,.061)
  vano(g,detalle,W*.813,2.781,2.881,0x674036,'metal',0x8c3e35,.039)
}

function llanteraFlores(g,detalle){
  const {W,box,panel,plano,label,round}=g
  const b=W+.109,anaranjado=0xdc772f,limon=0xb6b645
  if(!detalle){
    box(W/2,1.508,-2.793,W,2.97,5.671,0x312d2b)
    panel(W*.731,1.586,.063,W*.535,2.906,0xa85932,'madera')
    box(W/2,3.255,.602,b,.119,2.041,0xd6cfc2,-.143)
    box(W/2,2.844,1.566,b,.533,.089,0x35598b)
    for(const x of [.176,W*.495,W-.154])for(let j=0;j<6;j++)box(x,.334+j*.491,.113,.291,.489,.331,j%2?anaranjado:limon)
    for(let i=0;i<10;i++){
      const y=.274+i*.217
      round(W*.227,y,y+.216,.582,.384,i%2?0x38383a:0x2a2929,.394,10)
      round(W*.227,y+.215,y+.232,.582,.323,0x45403b,.343,10)
    }
  }else{
    label('LLANTERÍA',W/2,2.831,1.626,W*.903,.36,0xf15035)
    for(let x=.124;x<W;x+=.126)box(x,3.329,.603,.031,.043,2.035,cal,-.143)
    for(const s of lados){
      const a=W/2+s*W*.349,d=plano(a,-.015,a,1.614)
      d.line(0,1.935,1.549,3.109,.011,.044,hierro)
    }
    g.ring(W*.797,1.099,.391,.477,.765,.036,nogal)
    g.ring(W*.734,.812,.537,.346,.576,.021,0xbaa247)
    box(W*.605,.246,.752,.231,.134,.879,0xd53d26)
    box(W*.605,.842,.511,.041,1.297,.051,hierro,.204)
  }
}

function sombrilla(g,detalle,x,d,b,h,c){
  const {box,quad}=g
  const n=9,aro=(k,y)=>[x+b*Math.cos(2*Math.PI*k/n),h+y,d+b*Math.sin(2*Math.PI*k/n)]
  if(!detalle){
    box(x,(h+.334)/2,d,.041,h+.362,.034,0xa59d86)
    for(let i=0;i<n;i++){
      const p=[x,h+.361,d],a=aro(i,0),q=aro(i+1,0)
      quad(p,a,q,p,c)
      quad(a,q,aro(i+1,-.11),aro(i,-.11),c)
    }
  }else{
    box(x,h+.383,d,.046,.069,.041,0xb5b3ac)
    for(let j=0;j<2;j++){
      const a=x+(j-.5)*.563
      box(a,.568,d-.163,.489,.064,.414,cal)
      for(const s of lados)for(const t of lados)box(a+s*.181,.339,d-.163+t*.164,.057,.448,.057,cal)
    }
  }
}

function kioscosFlores(g,detalle){
  const {W,band,box,panel}=g
  if(!detalle){
    band(3.518,.832,.162,0x998e7a)
    band(3.015,.111,.148,0xb0a18a)
    for(let j=0;j<=5;j++)box(.071+(W-.142)*j/5,1.563,.078,.153,2.983,.192,0x918676)
    panel(W*.051,1.131,.117,1.546,1.747,cal,'abarrotes')
    box(W*.051,2.109,.449,1.731,.123,.921,0x3660b1,-.089)
    box(W*.533,.769,.546,3.124,.105,.831,0x898170)
    for(const f of [.459,.588]){
      box(W*f,.438,.593,.115,.733,.547,0xb3a16c)
      box(W*f,1.094,.522,.956,.553,.354,0x745443)
      panel(W*f,1.108,.704,.956,.553,cal,'frutas')
    }
  }else{
    for(let i=0;i<6;i++){
      const x=W*.526+.293*i
      g.round(x,.869,1.042,.877,.066,i%2?0xb72016:0x537a69)
      g.round(x,1.042,1.112,.877,.042,cal)
    }
    garabato(g,W*.863,W*.956,1.739,0x63817e,.189)
  }
  for(const [f,b,c] of [[.183,1.858,0x456043],[.308,1.859,0x74aec8],[.811,1.918,0xaa2f22]])caseta(g,detalle,W*f,1.018,b,c)
  for(const [f,b,h,c] of [[.415,1.178,2.16,0x3567bc],[.523,1.18,2.224,0x2e59a1],[.635,1.141,2.13,0x365eb0],[.738,1.177,2.11,0xc33629]])sombrilla(g,detalle,W*f,.882,b,h,c)
}

function portonFlores(g,detalle){
  const {W,box,panel,quad}=g
  const c=0x709788
  if(!detalle){
    box(W/2,3.211,.126,W+.136,.212,.681,0x907656)
    const a=W*.331,b=W*.669
    quad([a,3.309,.468],[b,3.309,.468],[W/2,3.561,.468],[W/2,3.561,.468],0x967858)
    for(const s of lados){
      const x=W*(.5+s*.417)
      box(x,1.666,.033,W*.166,3.117,.616,0xa66c50)
      panel(x,1.672,.354,W*.166,3.118,cal,'ladrillo')
    }
    panel(W/2,1.692,-2.106,W*1.181,3.102,0x819789,'metal')
    box(W/2,2.748,.102,W*.671,.071,.115,c)
    for(let i=0;i<23;i++)box(W*(.184+i*.0288),1.579,.122,.073,2.932,.076,0x95b69f)
  }else{
    g.grille(W/2,2.601,.158,W*.633,.553,.346,c)
    for(const s of lados)box(W/2+s*.055,1.314,.223,.049,.371,.073,0xd2ac70)
  }
}

export const hospitalSargento={verjaHospital,maternoFlores,maestranzaFlores,llanteraFlores,kioscosFlores,portonFlores}
