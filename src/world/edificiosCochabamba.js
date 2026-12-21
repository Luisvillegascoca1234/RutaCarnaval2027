import { miradorCurvo } from './edificiosOctubre'
import { ventana, balcon } from './carpinteria'
import { banderola, plantaBaja } from './localesCentro'
import { rejas } from './edificiosPagador'
import { local,cortina,puerta } from './predios'

const cal=0xf5f2e9,metal=0x463d37,ocre=0x905a37,marfil=0xe9dfc4,granate=0x8e3932,piedra=0xa59a87,azul=0x295f93
const lados=[-1,1]

function filigrana(g,x,y,d,r,c) {
  const {ring,line}=g
  for(const s of lados){
    for(let i=0;i<3;i++){
      const a=x+s*(i*.292+.316)*r,b=y+(.067-.073*i)*r
      ring(a,b,d,r*.171,r*.107,.024*r,c)
      line(a-.111*r*s,b+.084*r,a+.121*r*s,b+.259*r,d,.036*r,c)
    }
    line(x,y-r*.117,x+s*.327*r,y+r*.329,d,.026*r,c)
  }
}

function peniel(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    for(const h of [3.496,6.947,H-.209]){
      band(h,.243,.946,0xbb6554)
      band(h-.161,.121,.737,marfil)
    }
    for(let j=0;j<2;j++)box(W/2,5.275+j*3.421,.34,W,3.391,.671,j?0xe9b378:0xe4985f)
  }
  for(let i=0;i<4;i++){
    const x=W*(i+.5)/4,b=W/4-.529
    for(let j=0;j<2;j++){
      const y=5.665+j*3.282
      ventana(g,detalle,x,y,b,1.849,0x894033,'visillo',.704,4)
      if(detalle){
        rejas(g,x,y,.851,b,1.904,granate)
        for(const k of lados)g.ring(x+k*b*.25,y,.872,.232,.322,.03,granate,12)
      }
    }
  }
  plantaBaja(g,detalle,[puerta(),local('FARMACIA PENIEL','botica','blanco',{reja:true,parte:1.8}),local('','botica','blanco',{reja:true}),puerta('porton')],3.319)
  if(detalle){
    banderola(g,1.776,5.831,'FARMACIA','blanco',true,.6,.714)
    banderola(g,1.773,4.089,'PENIEL','blanco',false,1.437,.713)
  }
}
function midarvac(g,detalle){
  const {W,box,band,label,panel}=g
  if(!detalle){
    band(2.367,4.512,.069,0xe7a367)
    for(const h of [3.548,4.331,4.882])band(h,.056,.099,0xa34536)
    band(.613,1.039,.101,0xd97441)
    band(4.732,.261,.224,0x9c3c33)
    for(let j=0;j<6;j++){
      const x=W*(j+.5)/6
      panel(x,1.711,.131,1.766,3.01,j===4?0xe7e4dc:0xc7965f,j===4?'cristal':'madera')
      g.frame(x,1.732,.181,1.802,3.076,cal,.102,.114)
    }
  }else{
    for(let i=0;i<5;i++)filigrana(g,W*(i+.5)/5,3.881,.126,.822,cal)
    banderola(g,W*.593,3.926,'COMERCIAL MIDARVAC','blanco',false,1.412)
    banderola(g,W*.745,2.647,'FOTOCOPIAS','blanco',true)
    box(W*.797,4.456,1.223,.149,.526,2.117,0x2b2922)
    for(const s of lados)for(const [i,c] of [...'INTERNET'].entries())label(c,W*.797+s*.085,4.481,1.223-s*(i-3.5)*.237,.202,.339,[0x56d783,0x7bb8ef,0xfe6a49,cal][i%4],-s*Math.PI/2)
    g.lamp(1.812,4.641,.357)
  }
  for(let i=0;i<4;i++)ventana(g,detalle,W*(i+.5)/4,6.411,1.742,1.488,0xb9b39c,'oficina',.061,3)
}
function galeriaRosada(g,detalle){
  const {W,band,box,panel,label}=g
  for(let i=0;i<3;i++){
    const x=W*(i+.5)/3,d=i===1?.896:.373
    if(!detalle){
      box(x,7.124,d/2,W/3,7.367,d,0xd89ca9)
      box(x,3.391,d*.58,W/3+.122,.176,d*1.218,cal)
      for(let j=0;j<2;j++){
        const y=4.391+j*3.62
        panel(x,y,d+.019,W*.31,1.343,0xe6b9c3)
        box(x,y+.813,d+.022,W*.336,.13,.211,cal)
        panel(x,y+1.904,d+.029,W*.312,1.925,0xdddee2,'espejo')
        for(const k of lados){
          panel(x+k*W*.094,y+.157,d+.029,W*.113,.657,cal)
          box(x+k*W*.16,y+.657,d+.031,.084,3.491,.089,cal)
        }
      }
    }else {
      g.grille(x,1.564,.183,W*.331,2.838,.392,cal)
      for(let j=0;j<2;j++){
        const y=4.394+j*3.62
        panel(x,y-.211,d+.039,W*.156,.713,0xd5d6d3)
        for(let u=-1;u<2;u++)panel(x+u*W*.073,y+1.913,d+.041,.036,1.892,0x9c8e73)
      }
    }
  }
  if(!detalle){
    for(const f of [.194,.493,.808])panel(W*f,1.72,.121,W*.305,2.97,0xadaba3,'cristal')
    band(10.563,.178,1.028,cal)
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,11.013,.072,W/5,.721,0xd8b298,'ladrillo')
  }else {
    banderola(g,W*.782,4.561,'ODONTOLOGÍA','agua',false,1.386,.365)
    label('SOUVENIRS',W*.488,3.13,.176,W*.258,.287,cal)
    g.lamp(W*.791,3.389,.356)
  }
}
function regalo(g,detalle){
  const {W,box,panel,band,label}=g
  if(!detalle){
    band(.407,.598,.049,0xc4958c)
    band(4.316,.172,.44,granate)
    panel(W*.294,1.55,.071,W*.303,2.735,0xbcb6ae,'cortinaMetal')
    panel(W*.627,1.871,.071,W*.268,1.663,0xfffff4,'abarrotes')
    for(const f of [.294,.627])g.frame(W*f,f===.294?1.55:1.871,.143,W*.297,f===.294?2.732:1.728,cal)
  }else{
    const palabra='UN DULCE REGALO'
    for(const [i,c] of [...palabra].entries()){
      const x=W*(i+.88)/(palabra.length+.8)
      label(c,x,3.477,.08,W*.062,.436,metal)
      label(c,x,3.477,.087,W*.054,.373,[0xc8402f,0xef975a,0x308860,0x4677a7,0xeac141][i%5])
    }
    for(const s of lados)for(const f of [.321,.513,.693]){
      const x=W*(.49+.383*s),y=f*3.61
      for(let j=0;j<6;j++)g.ring(x+.123*Math.sin(j*1.047),y+.123*Math.cos(j*1.047),.104,.054,.056,.019,0xb84056,7)
      g.ring(x,y,.107,.018,.018,.049,0xecc65a,8)
    }
  }
}
function internetCeleste(g,detalle) {
  const {W,H,box,band,p}=g
  const n=p.ejes
  if(!detalle){
    band(.691,1.127,.046,piedra)
    band(4.201,.185,.254,cal)
    for(const [h,b] of [[H-.128,.463],[H-.391,.318],[H-.752,.146]])band(h,.15,b,marfil)
    for(const s of lados)box(s===1?W-.217:.217,H*.493,.091,.42,H*.966,.176,0xc5d4d3)
  }else{
    for(let x=.086;x<W;x+=.207)box(x,H-.54,.224,.08,.113,.123,cal)
    if(p.calle==='COCHABAMBA')g.panel(W*.903,1.594,.19,1.011,1.255,0xada795,'afiches')
  }
  plantaBaja(g,detalle,p.locales,3.684)
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    ventana(g,detalle,x,5.765,1.615,2.573,ocre,'cortina')
    balcon(g,detalle,x,4.383,2.113,0x8fadae,true,.59)
  }
}

function papely(g,detalle){
 const {W,H,band,panel,box,label}=g, n=10,b=W/n
 if(!detalle){
   band(.532,.802,.041,0x798078)
   band(H-.111,.188,.612,0xad5e4d)
   band(H-.32,.216,.378,cal)
 }
 for(let i=0;i<n;i++){
   const x=(i+.5)*b, entrada=i===3||i===8, portal=i===2||i===1
   if(!detalle){
     if(entrada||portal)panel(x,1.748,.11,1.641,3.219,portal?0xb78559:0x94312b,portal?'madera':'malla')
     else panel(x,1.845,.064,b*.577,1.671,i<3?0xb99483:0xac5e54,'cortinaMetal')
     for(let k=0;k<3;k++)box(x,3.395+k*.098,.061,b*.689,.063,.116,0xb87461)
     if(entrada)box(x,3.388,.21,2.466,.879,.175,cal)
   }else if(entrada){
     label(i===3?'MADISON':'PAPELY',x,3.253,.313,1.936,.304,i===3?metal:granate)
     label(i===3?'LIBRERÍA':'GRUPO MILCAR',x,3.653,.315,1.67,.137,granate)
     g.grille(x,1.552,.149,1.622,2.768,.313,granate)
   }
 }
}

function farmaciaSocavon(g,detalle){
  const {W,H,band,panel,box,label,frame}=g
  if(!detalle){
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,.584,.009,W/4,.953,0xc1baa8,'piedra')
    band(H-.946,.154,.226,piedra)
    band(H-.014,.122,.206,cal)
    panel(W*.168,1.679,.06,1.957,3.087,0x8e7567,'madera')
    panel(W*.501,1.956,.062,W*.247,1.661,cal,'abarrotes')
    panel(W*.501,2.984,.064,W*.247,.413,0xb9bab3,'cortinaMetal')
    panel(W*.811,1.671,.061,1.596,3.072,0x9a9a9f,'cortinaMetal')
    frame(W*.49,1.66,.121,W*.246,3.069,0xa9a195)
    panel(W*.659,1.958,.061,1.026,1.608,0xe0dbce)
  }else{
    panel(W*.498,1.951,.098,.055,1.639,granate)
    for(const y of [1.718,2.341])panel(W*.501,y,.099,W*.247,.043,granate)
    label('TÓNICO',W*.659,2.434,.071,.917,.155,granate)
    label('VIGOR CONCENTRADO',W*.659,1.599,.071,.967,.086,metal)
    g.line(W*.631,1.857,W*.682,2.315,.073,.086,metal)
    const x=W*.666
    box(x,4.162,.984,.187,1.018,1.753,0xa99768)
    for(const s of lados){
      const f=g.plano(x+s*.096,.98+s*.856,x+s*.096,.98-s*.856)
      f.panel(.856,4.16,.011,1.695,.994,0xe5c374)
      f.panel(.27,4.19,.023,.146,.532,azul)
      f.panel(.27,4.19,.024,.483,.158,azul)
      f.label('FARMACIA',1.065,4.376,.031,1.094,.208,azul)
      f.label('VIRGEN DEL',1.065,4.118,.031,1.064,.135,granate)
      f.label('SOCAVÓN',1.065,3.904,.031,1.104,.208,granate)
    }
  }
  for(const f of [.161,.491,.817])balconSocavon(g,detalle,W*f)
}

export function balconSocavon(g,detalle,x){
  const {box}=g
  ventana(g,detalle,x,5.223,1.17,1.952,cal,'visillo')
  if(!detalle){
    box(x,4.059,.36,1.578,.087,.754,0xb6b5b0)
    box(x,4.461,.686,1.569,.752,.136,0xbcbab6)
    for(const s of lados)box(x+s*.73,4.42,.351,.091,.696,.698,0xc6c3bb)
  }else{
    box(x,4.983,.679,1.587,.045,.057,0x636c69)
    for(let j=0;j<6;j++)box(x+(j-2.5)*.305,4.903,.675,.039,.155,.042,metal)
  }
}

function arcosCochabamba(g,detalle){
  const {W,H,band,box,panel,label,arch,line}=g
  if(!detalle){
    band(.581,.913,.058,0x858889)
    band(5.317,.132,.226,0x8c8982)
    for(const [h,d] of [[H-.101,.35],[H-.393,.208],[7.438,.138]])band(h,.147,d,marfil)
  }
  for(const [j,f] of [.123,.353,.591,.839].entries()){
    const x=W*f,r=j===0?.519:.817
    ventana(g,detalle,x,6.085,1.189,1.391,ocre,'oficina')
    if(!detalle){
      panel(x,1.714,.091,r*2,3.151,j===1?cal:0x967963,j===1?'abarrotes':'madera')
      arch(x,3.214,.203,r,.607,.202,cal,metal)
      for(const s of lados)box(x+s*(r+.094),1.679,.124,.188,3.063,.201,cal)
      box(x,4.066,.191,.475,.33,.172,piedra)
      box(x,4.218,.223,.542,.107,.246,cal)
    }else{
      for(let i=1;i<10;i++){
        const a=Math.PI*i/10
        line(x,3.212,x+r*Math.cos(a),3.212+.609*Math.sin(a),.128,.034,0xcdba91)
      }
      for(const s of lados)for(let h=.824;h<3.075;h+=.429)
        panel(x+s*(r+.11),h,.243,.199,.022,piedra)
    }
  }
  if(detalle){
    box(W*.746,3.69,.418,3.332,.962,.182,0xf3db80)
    label('MARY',W*.684,3.893,.523,1.229,.254,metal)
    label('BURGERS',W*.672,3.563,.523,1.425,.28,metal)
    panel(W*.823,3.749,.532,1.212,.721,cal,'gastronomia')
  }
}
function accesoUrme(g,detalle){
  const {W,H,box,panel,plano}=g
  // El primer piso se interrumpe en el ingreso de las ambulancias.
  if(!detalle){
    box(W/2,.09,-4,W,.109,8,0xb3aaa0)
    box(W/2,2.17,-7.85,W,4.318,.28,marfil)
    panel(W/2,1.644,-7.681,W*.692,3.028,0x718381,'cochera')
    for(const x of [.064,W-.064])box(x,H*.5,-3.914,.139,H,7.849,cal)
  }
  const f=plano(W-.147,-7.765,W-.147,-.03)
  if(!detalle) {
    f.band(.714,1.237,.023,azul)
    f.band(4.06,.143,.06,azul)
    f.band(1.533,.081,.044,azul)
  } else {
    f.label('URME',4.666,3.306,.085,4.81,1.027,azul)
    f.label('URGENCIAS MÉDICO QUIRÚRGICAS',4.647,2.269,.085,5.358,.304,azul)
    f.panel(1.151,2.869,.071,1.419,.457,azul)
    f.panel(1.151,2.869,.072,.453,1.446,azul)
    for(let i=0;i<3;i++)f.ring(1.151,2.661+i*.199,.082,.158,.107,.023,cal)
    f.line(1.151,2.409,1.151,3.411,.083,.036,cal)
  }
}
function clinicaUrme(g,detalle) {
  const {W,H,band,panel,box,label}=g,verde=0x256459
  if(!detalle){
    for(let j=0;j<6;j++)panel((j+.5)*W/6,.791,.021,W/6,1.331,0x986c49,'piedra')
    band(H-.084,.148,.488,0x664032)
    band(3.642,.164,.171,0xdbd5c7)
    box(.342*W,3.691,.297,W*.658,1.101,.178,verde)
    panel(.701*W,1.533,.081,1.547,2.839,0xab866e,'madera')
    g.frame(W*.701,1.543,.193,1.551,2.846,0xa69586,.148)
  }else {
    label('CLÍNICA URME',.345*W,3.845,.404,W*.57,.542,cal)
    label('URGENCIAS MÉDICO QUIRÚRGICAS',.341*W,3.359,.406,W*.52,.217,0xe6ce8f)
    label('EMERGENCIAS',.705*W,3.317,.215,1.703,.223,granate)
  }
  for(const x of [.163,.412,.598,.842])ventana(g,detalle,W*x,5.585,1.578,2.118,0x725540,'visillo')
  for(const f of [.16,.426,.877]){
    ventana(g,detalle,W*f,2.12,W*.198,1.391,cal,'cristal',.087,4)
    if(detalle)rejas(g,W*f,2.141,.243,W*.199,1.414,cal)
  }
}
function copiasCochabamba(g,detalle) {
  const {W,H,box,panel,label,band}=g,v=0x47765c
  if(!detalle){
    band(.547,.845,.037,0x968779)
    band(H-.113,.12,.457,v)
    band(H-.364,.147,.264,marfil)
  }
  for(let i=0;i<4;i++){
    const x=W*(i+.455)/4,a=i===2?1.64:1.498
    if(!detalle){
      panel(x,1.618,.063,a,2.967,i===1||i===3?0x5d805b:0x988169,i===2?'libros':i?'porton':'malla')
      g.frame(x,1.628,.197,a,2.967,v,.107,.147)
    }else{
      for(const j of lados)panel(x+j*(a*.5+.293),1.642,.084,.337,2.854,0x436d5b,'madera')
      if(i===1||i===2){
        const frase=i===1?'INTERNET':'IMPRESIÓN'
        box(x,3.457,.25,2.51,.618,.159,i===1?0xde8a3e:0x436d5b)
        label(frase,x,3.45,.337,2.103,.311,cal)
      }
    }
  }
  if(detalle)banderola(g,W*.551,3.797,'FOTOCOPIAS','negro',true)
}

function torreCochabamba(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const esquina=p.ochava,frente=p.calle==='COCHABAMBA',n=frente?5:4,h=(H-6.63)/6
  const cemento=0xaaa298,cobre=0x9b8661
  if(!detalle){
    band(3.313,.256,.328,0x928d82)
    band(6.58,.319,.775,cal)
    band(H-.075,.143,.792,cal)
    for(let j=0;j<Math.ceil(W/2.82);j++){
      const paso=W/Math.ceil(W/2.82)
      panel((j+.5)*paso,1.71,.015,paso,3.177,0x9b9385,'azulejos')
    }
  }
  if(esquina){
    if(!detalle)panel(W*.5,2.023,.128,W*.698,3.687,cal,'espejo')
    else {
      g.grille(W/2,1.582,.181,W*.723,2.897,.373,cobre)
      box(W/2,3.487,.222,W*.963,.819,.188,cal)
      label('CENTRO MÉDICO',W*.5,3.482,.325,W*.871,.295,azul)
    }
    for(let j=0;j<6;j++)miradorCurvo(g,detalle,.013,W-.013,6.685+j*h,h,.966,0x7897a1,'espejo',.981)
    miradorCurvo(g,detalle,.041,W-.041,3.417,3.097,.434,0x7897a1,'espejo',.957)
    return
  }
  const b=W/n
  for(let j=0;j<n;j++){
    const x=(j+.5)*b, alto=frente&&j===2, entrada=j===n-1||frente&&j<2
    ventana(g,detalle,x,4.955,b-.559,1.773,metal,'espejo',.067,2)
    if(!detalle){
      const y=entrada?1.637:1.821,ancho=b*(entrada?.663:.806)
      panel(x,y,.099,ancho,entrada?2.994:1.738,0xdacdb3,entrada?j?'cristal':'celulares':'ropa')
      if(!entrada)box(x,1.017,.12,b-.378,.192,.386,0xc1baaa)
      if(frente&&j<2)box(x,3.072,.271,b-.26,.536,.165,marfil)
      for(let k=0;k<6;k++){
        const y=6.689+(k+.5)*h
        box(x,y,.222,b,h,.44,cemento)
        panel(x,y,.453,b-.484,h,0xc1b7a9,'cemento')
      }
    }else if(!entrada) {
      for(let k=-5;k<=5;k++)g.line(x+k*b*.037,1.107,x+k*b*.079,2.684,.264,.032,cobre)
      for(let k=-2;k<=2;k++)g.ring(x+k*b*.147,2.197,.267,.084,.085,.025,cobre)
      panel(x,1.527,.269,b*.795,.052,cobre)
    }else if(frente&&j<2){
      label(j?'SASTRERÍA':'entel',x,3.071,.359,b-.603,.303,j?metal:azul)
    }else g.grille(x,1.593,.141,b*.65,2.866,.533,cobre)
    for(let k=0;k<6;k++){
      const y=6.685+(k+.5)*h
      if(alto&&k<3){
        if(!detalle){
          panel(x,y,.543,b+.12,h,0x90b0c5,'espejo')
          box(x,y-h*.386,.55,b+.031,.849,.022,0x46769b)
        }else{
          for(const s of lados)panel(x+s*b*.216,y,.577,.031,h,0x677978)
          panel(x,y+.898,.576,b,.037,0x99aba5)
        }
      }else ventana(g,detalle,x,y,b-.658,1.695,0xe1dbcf,k===0?'oficina':'visillo',.511,3)
    }
  }
  for(let k=0;k<=n;k++){
    const a=frente&&(k===2||k===3)
    const x=k===0?.193:k===n?W-.195:k*b
    if(!detalle)box(x,H*.501,a?.467:.364,.414,H-.47,a?.773:.616,0xece5d9)
    else for(let y=.584;y<H-.261;y+=.642)panel(x,y,a?.86:.685,.412,.025,0x887b72)
  }
}
export const edificiosCochabamba={peniel,midarvac,galeriaRosada,regalo,internetCeleste,papely,farmaciaSocavon,arcosCochabamba,accesoUrme,clinicaUrme,copiasCochabamba,torreCochabamba}
