import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,lados,garabato,vano,zocalo,hierro } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { losasOchava } from './losasOchava'

const piedra=0xa09587,crema=0xe3d7bf,acero=0x68716e,gris=0x899496
const pino=0x73403b,marfil=0xe6e1d5,verde=0x365948

// Al contrario de la torre contigua los dos ventanales enrejados
// quedan hundidos entre jambas revocadas y guardapolvos de cal.
function grisDeHerrera(g,detalle){
  const {W,H,p,box,panel}=g, h=p.ochava, soria=p.calle==='SORIA GALVARRO'
  const {losa}=losasOchava(g,h||soria,h||!soria,.413)
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,gris,'estuco',3.868,3.453)
    zocalo(g,.49,0xa4987c,'cemento',.041)
    for(const [y,d,t,c] of [[.55,.13,.106,marfil],[4.097,.146,.078,marfil],
      [4.519,.156,.211,crema],[4.623,.291,.139,marfil],[H-.09,.238,.13,crema],[H,.365,.098,acero]])
      losa(y,d,t,c,0)
    for(let i=0;i<=Math.floor(W/2.792);i++){
      const x=.127+(W-.253)*i/Math.max(1,Math.floor(W/2.792))
      box(x,H-.457,.065,.221,.691,.151,crema)
      for(const s of lados)panel(x+s*.044,H-.446,.148,.027,.484,acero)
    }
  }
  if(p.pañoCiego){
    if(detalle){
      panel(.511*W,2.91,.076,.878,.349,0xd6b469)
      g.label('HERRERA',.511*W,2.914,.082,.672,.111,0x855743)
      garabato(g,.092*W,.891*W,1.186,hierro,.131)
      box(.153,H/2,.158,.129,H,.154,gris)
    }
    return
  }
  if(h){
    vano(g,detalle,W/2,1.474,3.01,marfil,'madera',0x649171)
    if(!detalle)box(W/2,3.292,.124,2.05,.274,.257,marfil)
    else panel(W/2,2.829,.184,1.397,.363,0x8f9774,'cristal')
    return
  }
  const vanos=soria?[.133,.389,.695]:[.174,.464,.834]
  for(const [i,f] of vanos.entries()){
    const x=W*f,puerta=soria&&i===1
    const b=puerta?1.26:1.229, y=puerta?1.692:2.178
    if(!detalle){
      panel(x,y,.061,b+.609,puerta?3.049:2.482,marfil)
      for(const s of lados){
        panel(x+s*.841,2.735,.069,.203,1.392,marfil)
        box(x+s*.841,3.48,.128,.304,.117,.241,crema)
      }
      box(x,3.673,.088,b+.839,.152,.208,crema)
      box(x,3.782,.127,b+1.018,.096,.294,marfil)
    }
    if(puerta){
      vano(g,detalle,x,b,3.131,verde,'madera',verde,.094)
      if(detalle){
        panel(x,3.011,.196,b,.425,0x476054,'cristal')
        cajaLuz(g,x-1.126,1.617,.134)
      }
    }else{
      ventana(g,detalle,x,y,b,2.147,acero,'visillo',.115,2)
      if(detalle){
        for(let k=-6;k<=6;k++)box(x,y+k*.165,.277,b+.083,.038,.052,marfil)
        for(const s of lados)box(x+s*.388,y,.244,.036,2.213,.049,acero)
      }
    }
  }
  if(detalle){
    garabato(g,.781*W,.953*W,1.026,0x45647b,.081)
    if(!soria)box(.148,H/2,.183,.096,H,.132,gris)
  }
}

// El solar entre Soria y la Diagonal acaba en tres caras. Un murete
// corrido remata la azotea y sólo hay un portón de dos hojas al sur.
function proaSoria(g,detalle){
  const {W,H,p,box,panel}=g
  const sur=!!p.ochava,diag=p.calle==='DIAGONAL'
  const {losa}=losasOchava(g,sur||diag,sur||!diag,.606)
  if(!detalle){
    g.mosaico(W/2,H/2,.021,W,H,0xe1d9c8,'estuco',3.85,2.94)
    zocalo(g,.76,0x908475,'piedra',.041)
    for(const h of [3.463,6.437,H-.238,H-.079])losa(h,.103,.079,crema,0)
    if(!p.codo){
      for(const h of [H+.214,H+.384])losa(h,.047,.029,acero,0)
      for(let i=.13;i<W;i+=1.477)box(i,H+.193,.032,.028,.386,.044,acero)
    }
  }
  for(const j of [0,1]){
    const y=4.918+j*3.044
    const xs=sur?[[.226,1.883],[.736,1.84]]:diag?[[.317,2.054],[.771,1.104]]:[[.495,1.642]]
    for(const [f,b] of xs){
      const a=f*W
      ventana(g,detalle,a,y,b,diag||sur?1.277:1.047,acero,j===1?'visillo':'cristal',.087,b<2?2:3)
      if(detalle)panel(a,y,.181,b,.037,marfil)
    }
  }
  const x=W*(sur?.236:diag?.325:.518), b=sur||diag?1.94:1.419
  ventana(g,detalle,x,1.959,b,1.43,acero,'abarrotes',.084,3)
  if(detalle){
    rejas(g,x,1.959,.216,b,1.429,hierro)
    cajaLuz(g,diag?W*.612:W*.044,1.821,.102)
    if(!sur)box(W*.91,H/2,.132,.121,H,.114,0x955c54)
  }
  if(sur){
    vano(g,detalle,.721*W,1.933,2.598,pino,'porton',0xaa6551,.074)
    if(!detalle)box(W*.711,2.983,.137,2.37,.581,.277,cal)
    else{
      panel(W*.725,3.116,.289,1.948,.072,0x5e798a)
      for(let k=-2;k<=2;k++)panel(W*.709+k*.414,2.899,.286,.311,.123,k===0?0xa24f4b:0x587791)
    }
  }else if(diag)vano(g,detalle,W*.764,1.003,2.57,pino,'madera',0x9f654c)
}
export const esquinasSoria={grisDeHerrera,proaSoria}
