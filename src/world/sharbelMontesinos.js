import { ventana } from './carpinteria'
import { cal,garabato,hierro,lados } from './potosiNorteCasas'
import { lajas } from './rodriguezPiezas'
import { cajaLuz,letrasVerticales } from './potosiCasas'
import { losasOchava } from './losasOchava'
import { puertaVieja } from './octubreNortePiezas'

const piedra=[0x514e47,0x57616b,0x5c6060,0x34373c,0x867d72]
const cedro=0x73443b, marron=0x874337, rosa=0xbd8a7f, hueso=0xd2b6a4, gris=0x8e8272
const turquesa=0x437e86, azul=0x414671, rojo=0xb83b3b, cielo=0x315884

// El zócalo de laja de la farmacia gira hacia las gradas. Hay una
// ventanilla de venta y otra cerrada por dos persianas de madera.
function padreSharbel(g,detalle){
  const {W,H,p,panel,box}=g,chaflan=p.ochava
  const frente=p.calle==='SORIA GALVARRO'&&!chaflan
  const {losa}=losasOchava(g,chaflan||!frente,chaflan||frente,.369)
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,rosa,'estuco',3.347,3.861)
    g.mosaico(W/2,.988,.035,W,1.806,gris,'piedra',1.918,1.682)
    panel(W/2,2.366,.024,W,1.181,hueso)
    losa(1.826,.083,.078,gris,0)
    losa(6.313,.076,.087,0xa67665,0)
    losa(H-.208,.111,.147,hueso,0)
    losa(H-.058,.224,.167,gris,0)
  }else{
    lajas(g,.01,W-.01,.149,1.62,.05,piedra,.411)
    for(let i=1;i<W/2.332;i++)panel(i*2.29,3.968,.041,.027,4.569,0x956e61)
    if(frente){
      box(W*.931,H*.482,.127,.089,H*.966,.127,0x80554e)
      cajaLuz(g,W-.351,2.614,.076)
      garabato(g,W*.035,W*.293,1.882,0x536468,.079)
    }
  }
  if(chaflan){
    const x=W/2,w=Math.min(2.312,W-.264)
    ventana(g,detalle,x,5.241,1.266,1.208,cedro,'visillo',.056,2)
    if(!detalle){
      panel(x,1.459,.096,1.388,2.637,0x6f6659,'botica')
      box(x,3.662,.224,w+.091,1.24,.394,0xcac1ae)
      panel(x,3.661,.436,w,1.146,turquesa)
      box(x,.177,.174,1.661,.117,.531,gris)
    }else{
      g.frame(x,1.463,.219,1.411,2.651,cedro,.071,.129)
      for(const [s,c,y] of [['FARMACIA',rojo,4.012],['PADRE',azul,3.664],['SHARBEL',azul,3.312]]){
        const b=Math.min(w-.137,s==='PADRE'?1.581:1.933)
        g.label(s,x+.029,y-.015,.457,b+.021,.304,cal)
        g.label(s,x,y,.476,b,.266,c)
      }
      for(const s of lados){
        const f=s<0?g.plano(x-w/2,.424,x-w/2,0):g.plano(x+w/2,0,x+w/2,.424)
        f.panel(.212,3.662,.059,.374,1.187,turquesa)
        letrasVerticales(f,'FARMACIA',.212,3.665,.077,1.104,.173,cal)
        box(x+s*.531,1.508,.162,.062,2.481,.089,0x5e554a)
      }
      cajaLuz(g,.169,2.283,.089)
    }
    return
  }
  if(!frente){
    const a=W*.268
    if(!detalle){
      box(a,1.574,.147,1.722,1.986,.104,gris)
      panel(a,1.574,.219,1.676,1.875,0xb5a9a4,'afiches')
      box(a,3.391,.151,2.547,1.123,.297,0xe3d6c6)
      panel(a,3.391,.307,2.47,1.056,0x498379)
    }else{
      g.label('CENTRO MÉDICO',a,3.755,.322,1.856,.154,cal)
      g.label('DE ESPECIALIDADES',a,3.554,.325,2.105,.148,cal)
      g.label('SEÑOR DE EXALTACIÓN',a,3.231,.33,2.296,.251,cal)
      garabato(g,W*.358,W*.582,1.881,0x74766b,.116)
    }
    if(!detalle)panel(.817*W,2.213,.136,1.339,2.558,0x624636,'madera')
  }
  if(frente){
    const a=.226*W
    if(!detalle){
      box(W*.228,H+.773,-2.415,W*.426,2.564,4.285,0xb97a62)
      panel(W*.258,H+1.079,-.248,1.297,1.081,0x946757,'visillo')
      panel(a,1.585,.094,1.418,2.863,0x855047,'metal')
      panel(a,3.178,.148,2.452,.729,0xdbcfc5)
      panel(W*.517,2.179,.118,1.974,1.463,0x903f37,'porton')
      panel(W*.828,2.287,.114,1.893,1.293,0xc1b4a5,'abarrotes')
      for(const s of lados)panel(W*.828+1.163*s,2.287,.139,.411,1.319,0x894039,'madera')
      box(W*.828,1.629,.192,2.143,.129,.428,0x796958)
    }else{
      g.line(a-.971,3.219,a-.516,3.077,.153,.117,turquesa)
      g.line(a-.516,3.077,a+.027,3.316,.153,.098,turquesa)
      g.label('601',a+.818,3.112,.166,.417,.137,gris)
      for(const s of lados)box(W*.828+.354*s,2.318,.184,.049,1.376,.052,hierro)
      panel(W*.828,2.349,.187,1.938,.042,cedro)
    }
  }
  for(const [f,b] of frente?[[.155,1.264],[.411,1.883],[.747,1.578]]:[[.188,1.324],[.516,1.447],[.832,1.476]]){
    ventana(g,detalle,W*f,5.341,b,1.284,cedro,'cortina',.045,b>1.49?3:2)
    if(detalle)panel(W*f,5.113,.132,b,.043,cedro)
  }
}

function muroDeBebidas(g,detalle){
  const {W,H,panel,band,box}=g
  const x=W*.733
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0x3a6281,'estuco',2.848,3.087)
    band(.387,.613,.044,0x827b6e)
    for(const y of [4.796,6.475,H-.189])band(y,.156,.155,0xbfb7a7)
    panel(W*.343,1.916,.087,1.696,2.39,0x72584c,'madera')
    panel(W*.343,1.283,.103,1.694,1.045,0xb33836)
    panel(x,1.847,.069,1.146,2.704,hierro,'abarrotes')
    for(let i=0;i<3;i++)box(W*.347,.213+i*.173,.312-i*.091,1.913,.174,.625-.175*i,gris)
    box(x,.212,.178,1.331,.185,.432,gris)
    g.ring(x,3.977,.077,0,0,.857,cal,32)
    g.ring(x,3.977,.083,0,0,.83,cielo,32)
  }else{
    const puntos=(i,s)=>{
      const t=i/8-1
      const a=.829*Math.sqrt(1-t*t),y=3.977+a*t*.596
      return [x+t*.828,s===0?3.977+a:y+(1.5-s)*a*.572,.096]
    }
    for(let i=0;i<16;i++){
      g.quad(puntos(i,0),puntos(i+1,0),puntos(i+1,1),puntos(i,1),0xb53846)
      g.quad(puntos(i,1),puntos(i+1,1),puntos(i+1,2),puntos(i,2),cal)
    }
    g.label('PEPSI',.396*W,4.04,.077,1.109,.256,0xd8d9d4)
    g.label('PEPSI',W*.078,1.972,.087,1.117,.297,cal,0,Math.PI/2)
    panel(W*.55,2.193,.072,.514,1.314,0xc9a98e,'afiches')
    g.frame(x,1.841,.136,1.118,2.684,cedro,.061,.093)
    garabato(g,.787,W*.512,.594,0x516066,.052)
  }
  for(const f of [.259,.733])ventana(g,detalle,W*f,5.593,W*.367,1.334,0x5c5146,'cortina',.081,5)
}

function dintelDoblementeAlto(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,(3.906+H)/2,.278,W,H-3.914,.563,0xe9ce9c)
    box(W/2,H-.043,.284,W+.034,.141,.634,0x9c654c)
  }else cajaLuz(g,W*.459,1.497,.069)
  for(const [f,b] of [[.254,.318],[.731,.454]]){
    const a=f*W,w=W*b
    puertaVieja(g,detalle,a,w,2.642,marron,.058)
    if(!detalle)panel(a,3.394,.041,w+.069,.946,0xa58a70,'cristal')
    else{
      for(let k=-1;k<=1;k++)panel(a+k*w*.266,3.394,.091,.056,.953,cedro)
      panel(a,3.411,.091,w,.038,cedro)
    }
    for(const y of [5.694,8.348]){
      const b=W*.371
      ventana(g,detalle,a,y,b,y<6?1.724:1.528,cedro,'visillo',.59,5)
      if(detalle)for(let i=0;i<5;i++)panel(a+(i-2)*b/5,y,.684,.027,y<6?1.71:1.529,marron)
    }
  }
}
export const edificiosSharbel={padreSharbel,muroDeBebidas,dintelDoblementeAlto}
