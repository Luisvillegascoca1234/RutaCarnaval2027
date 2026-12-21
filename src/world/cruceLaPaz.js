import { rotonda } from './esquinaCircular'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const gris=0xada497,verdin=0x738376,roble=0x895038
const caoba=0x623d33, pardo=0x63564c, sillar=0xb9a68a, blanco=0xe0dccc, carmin=0x924738

// El vano en el tercer piso dobla con la ochava. Por debajo de la
// galería está el ingreso de madera y a sus lados dos huecos enrejados.
function miradorNoviembre(g,detalle){
  const {W,H,p,box,panel}=g,d=.634
  if(!detalle) {
    zocalo(g,2.897,0xae9d84,'cemento')
    zocalo(g,.761,sillar,'piedra',.023)
    box(W/2,(H+3.203)/2,d/2,W,H-3.203,d,p.color)
    for(const y of [3.25,6.429,H-.237])g.band(y,.143,d+.158,blanco)
    g.band(H-.07,.17,d+.328,pardo)
    if(p.ochava)for(const s of lados) {
      const x=s<0?0:W
      box(x+s*.11,(H+3.203)*.5,d*.457,.239,H-3.203,d*.914,p.color)
    }
  }
  const ejes=p.ochava?[.287,.711]:p.noviembre?[.144,.531,.852]:[.156]
  for(const f of ejes){
    const b=p.ochava?.367*W:p.noviembre?1.94:1.237
    for(const y of [5.054,8.21])ventana(g,detalle,W*f,y,b,y>6?1.784:1.247,pardo,'visillo',d+.047,3)
    if(!p.ochava) {
      ventana(g,detalle,W*f,1.922,b,1.556,caoba,'visillo',.076)
      if(detalle)for(let j=-4;j<=4;j++)box(W*f,1.922+j*.176,.231,b,.037,.083,cal)
    }
  }
  if(p.ochava){
    puertaVieja(g,detalle,W*.505,1.384,2.626,caoba,.075)
    if(detalle)panel(W*.17,2.541,.086,.366,.194,cal,'afiches')
  }else if(!p.noviembre) {
    const x=W*.599
    if(!detalle)box(x,(H+3.139)/2,.741,.723*W,H-3.139,.294,0xd9c9b7)
    for(const y of [5.192,8.248]){
      ventana(g,detalle,x,y,.671*W,1.784,caoba,'visillo',.916,10)
      if(detalle) {
        for(let j=-2;j<=2;j++) {
          const a=x+.133*j*W
          g.frame(a,y,.996,.131*W,1.768,caoba,.046,.079)
          panel(a,y-.264,1.003,.125*W,.04,caoba)
        }
        panel(x+W*.128,y+.084,1.006,.058*W,.921,0x6c9087)
      }
    }
    puertaVieja(g,detalle,W*.445,1.687,2.618,caoba,.066)
    ventana(g,detalle,W*.619,1.944,1.131,1.362,caoba,'visillo',.061)
    puertaVieja(g,detalle,W*.849,1.164,2.487,caoba,.083)
    if(detalle)garabato(g,W*.706,W*.759,1.326,0x6d6963,.051)
  }
}

function revoqueCurvo(g,detalle){
  const {W,H,p,box,panel}=g
  const base=p.ochava?0xdddcd4:0xd6c9b3
  if(p.ochava){
    const {punto,losa}=rotonda(g)
    if(!detalle) {
      losa(.078,H-.078,.032,base)
      for(const y of [3.339,H-.092])losa(y,.122,.191,gris)
      losa(.098,.536,.092,sillar)
    }
    const centro=g.plano(...punto(4,.172),...punto(8,.172))
    vano(centro,detalle,centro.W/2,centro.W*.843,2.62,0x918978,'metal',0x9caa97)
    ventana(centro,detalle,centro.W/2,4.858,1.094,1.062,0x7c8579,'visillo',.068,3)
    if(detalle) {
      garabato(centro,.149,centro.W-.067,.981,gris,.081)
      const t=g.plano(...punto(9,.119),...punto(12,.119))
      t.panel(t.W/2,3.957,.109,1.028,.662,cal)
      t.label('R.C.A.',t.W/2,3.966,.121,.869,.216,0xae4136)
    }
    return
  }
  if(!detalle){
    g.mosaico(W/2,H/2,.007,W,H,p.color,'estuco',4.312,4.517)
    g.band(3.389,.144,.141,gris)
    g.band(H-.091,.137,.221,gris)
    zocalo(g,.652,sillar,'piedra',.016)
    if(p.noviembre)panel(W*.312,1.893,.022,W*.624,2.861,0xd6ab82)
  }
  for(const f of p.noviembre?[.12,.367,.612,.867]:[.16,.431,.784]) {
    const x=W*f
    ventana(g,detalle,x,4.855,1.186,1.113,verdin,'visillo',.068,3)
    if(f===.367||f===.12||f===.431)puertaVieja(g,detalle,x,1.19,2.616,roble,.076)
    else{
      ventana(g,detalle,x,2.012,1.071,1.068,caoba,'visillo',.059)
      if(detalle)for(let j=-3;j<=3;j++)box(x,2.012+.147*j,.218,1.187,.036,.059,cal)
    }
  }
  if(detalle) {
    garabato(g,.477*W,.655*W,1.077,0x827767,.038)
    for(let j=0;j<36;j++){
      const x=W*g.r(),y=3.529+g.r()*2.442
      g.line(x,y,x+.221*(.5-g.r()),y+.236*g.r(),.023,.012+.046*g.r(),j%2?0xbcb5aa:0xc8b49a)
    }
  }
}
function adobeOchavado(g,detalle){
  const {W,H,p,panel}=g
  if(!detalle){
    zocalo(g,.673,0x938476)
    g.mosaico(W/2,H/2,.009,W,H,0xe4d8bc,'estuco',3.872,3.185)
    g.band(H-.062,.126,.224,0x8c7c68)
  }else{
    const n=Math.round(W*7.2)
    for(let j=0;j<n;j++){
      const a=g.r()*(W-.301),y=H-.184-g.r()*(p.ochava?3.104:.968)
      const b=a+.218*g.r(),h=.065+.276*g.r()
      g.quad([a,y,.024],[b,y-.041,.024],[b+.11,y+h*.62,.024],[a+.056,y+h,.024],j%2?0xc3b9aa:0xcfc3ae)
    }
  }
  if(p.ochava) {
    vano(g,detalle,.497*W,1.81,2.421,caoba,'porton',0x8f453d,.066)
    ventana(g,detalle,W*.495,4.518,1.616,1.063,caoba,'visillo',.081,3)
    return
  }
  for(const f of p.noviembre?[.18,.435,.679,.881]:[.223,.728]){
    ventana(g,detalle,W*f,4.594,1.214,.978,pardo,'visillo',.057)
    if(!p.noviembre||f<.612) {
      ventana(g,detalle,W*f,1.971,1.19,1.083,caoba,'visillo',.056)
      if(detalle)rejas(g,W*f,1.971,.216,1.229,1.146,hierro)
    }else puertaVieja(g,detalle,W*f,1.441,2.914,carmin,.086)
  }
  if(detalle)panel(W*.341,2.774,.096,.387,.276,cal,'afiches')
}

export const cruceLaPaz={miradorNoviembre,revoqueCurvo,adobeOchavado}
