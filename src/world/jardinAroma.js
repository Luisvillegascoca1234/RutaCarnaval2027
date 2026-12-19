import { cipres, garabato, hierro, cal, lados, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'

// El muro de la calle y el mirador que asoma detrás siguen curvas
// distintas. En medio queda un pequeño jardín, junto a los viveros.
function vuelta(g,detalle,r,d,h,alto) {
  const punto=i=>{
    const a=i*Math.PI/16
    return [r-r*Math.cos(a),d-r+r*Math.sin(a)]
  }
  for(let i=0;i<8;i++){
    const muro=g.plano(...punto(i),...punto(i+1))
    const x=muro.W/2
    if(!detalle){
      muro.panel(x,h/2,.0,muro.W+.013,h,alto?0xede6d5:0xbdab92,'estuco')
      muro.box(x,h,.021,muro.W+.051,.117,.274,0xbaa386)
      if(!alto)muro.box(x,1.029,.028,muro.W+.03,.122,.184,0xb49d82)
      g.quad([r,h,d-r],[punto(i)[0],h,punto(i)[1]],[punto(i+1)[0],h,punto(i+1)[1]],[r,h,d-r],0xbca78b)
    }
    if(alto && i%2===0)ventana(muro,detalle,x,5.261,muro.W*.746,1.169,0xe4ca9e,'visillo',.034,1)
    if(alto && detalle) {
      muro.box(x,h+.356,.017,muro.W+.037,.027,.035,hierro)
      if(i%2===0)muro.box(.035,h+.174,.016,.034,.36,.031,hierro)
    }
  }
}

function casaCurvaAroma(g,detalle){
  const {W,H,panel,box}=g
  const r=2.418,ancho=W-r
  vuelta(g,detalle,r,0,H,false)
  vuelta(g,detalle,3.218,-4.974,6.763,true)
  if(!detalle){
    box(W-ancho/2,H/2,-.184,ancho,H,.319,0xb3a48b)
    box(W-ancho/2,H,.016,ancho,.118,.254,0xc9b598)
    box(W-ancho/2,1.031,.014,ancho,.101,.199,0xc8b9a4)
    box(.129,H/2,-4.166,.271,H,3.53,0xb5a380)
    for(let j=0;j<4;j++)panel(r+(j+.5)*ancho/4,H/2,.003,ancho/4,H,0xc4b396,'estuco')
    const base=3.182
    box(base+2.259,3.33,-8.093,4.523,6.731,6.218,0xdccbb5)
    box(3.882,3.348,-11.136,7.741,6.702,5.91,0xdacbb3)
    box(W*.693,1.878,-10.373,W*.599,3.743,7.532,0xbca17b)
    for(const s of lados)box(W*.692,4.192,-10.388+s*2.086,W*.618,.111,4.421,0xae6747,s*.248)
    box(5.382,6.763,-4.974,4.369,.101,.294,cal)
    for(const [x,d,h,b] of [[.299,-4.439,9.086,1.316],[8.563,-3.492,8.271,1.724],[13.978,-4.912,5.374,1.622]])
      cipres(g,x,d,h,b)
  }else {
    garabato(g,4.958,7.123,1.243,0x6a5150)
    garabato(g,10.39,13.049,1.718,0x7f6854)
    box(5.373,7.119,-4.951,4.371,.043,.049,hierro)
    for(let j=0;j<4;j++)box(3.228+j*1.431,6.942,-4.952,.038,.35,.041,hierro)
    for(const f of [.258,.861])box(W*f,2.298,.079,.342,.118,.138,0x756f63)
  }
  for(const f of [.196,.938])vano(g,detalle,W*f,.768,2.155,0x8e7966,'madera',f<.5?0xa7b6b1:0x9e6b54)
  ventana(g,detalle,5.332,5.201,2.345,1.293,0xece3d0,'visillo',-4.916,4)
}

function vinilo(q,flores){
  const {W:b,panel,line,ring,quad}=q
  const y=.198
  panel(b/2,1.082,.007,b,1.818,flores?0xbad3ad:0x95cadd)
  if(flores){
    for(let j=0;j<6;j++){
      const x=b*(j+.5)/6,h=.721+.464*Math.sin(j*4.7)+.417
      line(x,y,x-.059,h,.022,.046,0x3f7042)
      for(const s of lados)line(x,h-.421,x+s*.151,h-.231,.029,.071,0x648947)
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3
        ring(x-.056+.123*Math.sin(a),h+.15*Math.cos(a),.032,0,0,.123,j%2?0xab5883:0xb088ae,6)
      }
      ring(x-.046,h,.043,0,0,.077,0xe2b968,8)
    }
    return
  }
  for(const j of [0,1]){
    const h=1.231-j*.239
    for(let k=0;k<4;k++){
      const x=b*k/4
      quad([x,h-.215,.02+j*.006],[x,h,.02+j*.006],[x+b*.131,h+.301*Math.sin(k*2.34+1),.02+j*.006],
        [x+b*.284,h-.216,.02+j*.006],j?0x347397:0x6486a1)
    }
  }
  panel(b/2,.583,.029,b,.784,0x38759c)
  for(let j=0;j<19;j++){
    const x=b*(.091+.796*q.r()),h=.257+q.r()*.539
    panel(x,h,.037,.069+q.r()*.297,.012+.056*q.r(),j%2?0x7bafbb:0x235873)
  }
}

function casetasAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,H/2,-1.323,W,H,.26,0x96735f)
    box(W/2,1.436,-1.326,W,2.814,.319,0xc69079)
    for(let i=0;i<5;i++){
      panel((i+.5)*W/5,H/2,-1.152,W/5,H,0xf9e4d5,'ladrillo')
      const x=(i+.086)*W/5
      box(x,H/2,-1.153,.253,H+.1,.378,0xece2cd)
      box(x,H+.118,-1.154,.376,.157,.493,cal)
    }
    box(W/2,.549,-1.155,W,1.101,.146,0xc4b7a4)
    box(W/2,H,-1.235,W,.101,.441,0xddd2bb)
    box(W*.568,2.084,-8.897,W*.774,4.141,7.826,0xe9d9bb)
    for(const s of lados)box(W*.568,4.701,-8.881+s*2.244,W*.806,.115,4.646,0x9e8678,s*.292)
    for(const [f,h,b] of [[.221,9.19,1.864],[.578,7.234,2.152],[.861,10.942,2.396]])cipres(g,W*f,-3.279,h,b)
  }
  for(const f of [.339,.541,.762])ventana(g,detalle,W*f,3.057,1.316,1.447,0x714936,'oficina',-4.961,3)
  for(const [f,w,c] of [[.167,.254,0x4e9f78],[.533,.17,0x427c78],[.714,.176,0x2a776b],[.892,.172,0x77b4b3]]){
    const x=W*f,b=W*w,d=.784
    if(!detalle){
      box(x,1.053,-.17,b,1.847,1.901,c)
      box(x,2.212,-.183,b+.122,.068,2.113,c,.217)
      for(const s of lados){
        const a=x+s*b/2
        g.quad([a,1.947,-1.12],[a,2.391,-1.12],[a,1.98,d],[a,1.947,d],c)
      }
    }else{
      if(f<.8)vinilo(g.plano(x-b/2,d,x+b/2,d),f<.31)
      for(let j=0;j<4;j++)box(x+b*(j/3-.5),1.061,d+.037,.037,1.935,.058,0x345b4f)
      for(let j=.071;j<b;j+=.182)box(x-b/2+j,2.256,-.182,.036,.041,2.11,c,.217)
      if(f>.8)garabato(g,x-.594,x+.43,1.364,0x812e3b,d+.099)
    }
  }
  if(detalle){
    garabato(g,.312*W,.432*W,1.821,0x504d49,-1.072)
    garabato(g,.304*W,.424*W,1.423,0x5b443c,-1.072)
  }
}

// El puesto de plantas más cercano a la entrada se apoya en un
// cobertizo. Sus tiestos y la lona salen del mismo módulo del parque.
function viverosParque(g,detalle){
  const {W,H,box,panel}=g
  const d=-2.978
  if(!detalle){
    box(W/2,1.632,d-.179,W,3.26,.349,0xc8967e)
    box(W/2,H-.172,d-.207,W,.174,.584,0xe4d2b4)
    for(let k=0;k<5;k++){
      const x=(k+.5)*W/5
      panel(x,1.624,d+.011,W/5,3.237,0xf6dec9,'ladrillo')
      box(k*W/5,1.817,d,.243,3.612,.483,cal)
    }
    box(W*.218,1.813,d-.57,W*.432,3.591,5.341,0x9b9a80)
    box(W*.221,3.626,d-.51,W*.459,.161,5.936,0xbeb19f,.079)
    box(W*.215,3.246,d+2.166,W*.451,.24,.131,0xe0e4cd)
    cipres(g,W*.788,-4.247,8.937,2.326)
    cipres(g,W*.529,-5.877,11.294,2.534)
  }else{
    for(let k=0;k<14;k++)box(.162+.437*k,3.596,d+2.197,.092,.171,.649,0xe4dbb8,.079)
  }
  const p=g.plano(0,-5.838,0,-.859)
  ventana(p,detalle,1.88,1.937,1.733,1.075,0xdbdfcc,'metal',.046,7)
  vano(p,detalle,3.921,1.231,2.643,0x6d7559,'cortinaMetal',0xb6be9a)
}

export const jardinAroma={casaCurvaAroma,casetasAroma,viverosParque}
