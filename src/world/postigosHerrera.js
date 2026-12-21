import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { revoqueGastado } from './portadasLaPaz'

const miel=0xb07c4c, barro=0xa56642, madera=0x5a372c, nogal=0x744237
const ocre=0xc5ab84, tiza=0xe9ddc6, guinda=0x65403b, teja=0x954d39

// Tricolor recogida al pie de la ventana. El asta se separa de la
// pared y la tela se abre por debajo del nudo del antepecho.
export function banderaRecogida(g,x,y,d,alto){
  const colores=[0xc12d32,0xf1b931,0x15714a]
  const asta=g.plano(x,d,x,d+1.51)
  const base=y-alto-.646
  asta.line(0,base,.958,y,0,.039,0x85643e)
  g.box(x-.049,y-.72*alto,d+.224,.451,.059,.449,0x7a6350)
  const punto=(i,j)=>{
    const f=i/9,t=j/10,r=Math.abs(t-.7)
    return [x-.148*t+(f-.5)*(.083+.704*r)-.592*Math.max(0,t-.7)+.07*Math.sin(6.22*t),
      y-alto*t+(.5-f)*(.45*r+.07)+r*.071*Math.sin(i*.99),d+.967-t*.811+r*.186*Math.sin(i*1.81+t)+.121*f]
  }
  for(let j=0;j<10;j++)for(let i=0;i<9;i++){
    g.quad(punto(i,j),punto(i+1,j),punto(i+1,j+1),punto(i,j+1),colores[Math.min(2,Math.floor(i/3)+Math.floor(j/5))])
  }
  g.box(x-.087,y-.719*alto,d+.446,.156,.052,.17,0x756448)
}

function portonMiel(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W*.5,1.761,.018,W,3.481,0xe7c48b,'baldosa',1.612,1.477)
    band(3.506,.172,.584,tiza)
    box(W*.5,(H+3.583)/2,.233,W,H-3.583,.443,0xece0c9)
    band(H-.103,.218,.756,0x86604c)
    for(const f of [.013,.984])box(W*f,6.98,.53,.128,6.997,.244,cal)
    box(W*.802,2.454,.048,.834,.111,.088,barro)
  }
  for(const [f,b] of [[.369,.608],[.843,.221]]){
    const x=W*f,w=W*b
    vano(g,detalle,x,w,2.962,barro,'porton',0xd5a067,.082)
    if(detalle){
      const n=f>.5?2:4
      for(let i=0;i<n;i++){
        for(let j=0;j<4;j++){
          const a=x+w*((i+.5)/n-.5),y=.576+.695*j
          g.frame(a,y,.202,w/n-.186,.49,miel,.035,.047)
          panel(a,y,.19,w/n-.211,.468,0xc99661)
        }
      }
    }
  }
  for(const y of [5.691,9.023]){
    for(const [f,b] of [[.356,.628],[.841,.251]]){
      const a=W*f,w=W*b
      ventana(g,detalle,a,y,w,2.191,0x885c43,y>8?'visillo':'cortina',.472,b>.5?6:2)
      if(detalle){
        panel(a,y-.53,.568,w,.046,miel)
        box(a,y-1.21,.559,w+.241,.135,.308,cal)
        if(f>.5&&y>8)panel(a,y,.513,w*.462,2.096,0x57453e,'cristal')
      }
    }
  }
  if(detalle){
    garabato(g,.317*W,.611*W,1.02,0x86523b,.209)
    cajaLuz(g,W*.701,1.631,.091)
    panel(W*.717,3.247,.101,.189,.111,hierro)
  }
}

function blancaCelosia(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xe6d8bf,'estuco',2.61,2.454)
    zocalo(g,.834,0x725049,'cemento',.019)
    g.band(H-.131,.14,.193,tiza)
    box(W*.421,H*.865,.123,.062,H*.266,.095,cal)
  }
  for(const [f,b] of [[.112,.889],[.537,1.257],[.875,1.146]]){
    puertaVieja(g,detalle,W*f,b,2.714,madera,.062)
  }
  const x=.213*W,y=5.501
  ventana(g,detalle,x,y,1.965,1.493,cal,'madera',.051,4)
  ventana(g,detalle,W*.741,y,1.892,1.403,ocre,'visillo',.044,3)
  if(detalle){
    panel(x,y,.134,1.947,1.448,0x946448,'madera')
    for(const s of lados){
      const t=x+s*.725
      panel(t,y,.146,.396,1.416,0x76513f,'cristal')
      for(let i=-1;i<=1;i++){
        panel(t+i*.221,y,.168,.036,1.438,cal)
        panel(t,y+.37*i,.169,.413,.035,cal)
      }
      g.arch(x+s*.242,y+.536,.18,.205,.116,.062,cal,null,8,.037)
      g.quad([.737*W,y-.676,.096],[.741*W+s*.487,y-.671,.096],
        [.74*W+s*.18,y+.669,.096],[.736*W,y+.68,.096],0x393732)
    }
    panel(x,y,.183,.068,1.515,cal)
    g.frame(x,y,.169,1.938,1.47,cal,.075,.098)
    for(const a of [1.999,2.514])cajaLuz(g,W*.36,a,.082)
    box(W*.247,1.066,.059,.439,.527,.111,0x674f45)
    g.line(.414*W,H-.162,.337*W,2.778,.079,.02,hierro)
  }
}

function adobePostigos(g,detalle){
  revoqueGastado(g,detalle)
  const {W,H,panel,r}=g
  const x=W*.219
  if(!detalle){
    panel(x,1.526,.091,1.089,2.761,0x292829)
    panel(x,1.213,.105,.938,1.668,0x64605a,'telas')
    g.frame(x,1.532,.132,1.11,2.766,0xe9e1ca,.08,.089)
    return
  }
  for(const [f,b] of [[.231,1.814],[.54,1.296],[.837,1.752]]){
    const a=W*f
    g.frame(a,5.291,.177,b+.097,1.085,tiza,.067,.063)
    for(let i=0;i<3;i++)panel(a+(i-1)*b/3,5.117,.163,.041,.762,nogal)
  }
  for(let j=0;j<51;j++){
    const u=W-.154-r()*.827, v=H-r()*1.852
    g.quad([u-.146,v,.026],[u,v-.122,.026],[u+.122,v-.036,.026],[u+.034,v+.084,.026],j%2?0x9f927f:0xb9ac92)
  }
  for(const f of [.209,.534,.826])panel(W*f,3.052,.076,.249,.139,0x4d5049)
  g.label('SUCRE',.677*W,2.091,.047,.807,.205,0x716655)
  garabato(g,.042,W*.134,1.139,0x417889,.058)
  garabato(g,.92*W,W-.02,1.588,0x796356,.058)
}

// Dos líneas de tres ventanas. Los paneles de madera de abajo
// alternan dos puertas con postigos a la altura del zócalo.
function ventanalesTerracota(g,detalle){
  const {W,H,box,band,panel}=g
  const d=.62
  if(!detalle){
    g.mosaico(W*.5,1.801,.021,W,3.457,0xe2c88f,'baldosa',1.661,1.655)
    zocalo(g,.758,0x996456,'baldosa',.031)
    box(W*.5,(H+3.515)/2,d*.49,W,H-3.515,d,0xd9c0a0)
    for(const t of [3.534,H-.175])band(t,.193,d+.14,tiza)
    band(H-.049,.093,d+.404,0x996445)
    for(const x of [.089,W-.097])box(x,H/2+1.719,d+.038,.155,H-3.439,.172,0x827e6f)
  }
  for(const [i,f] of [.173,.5,.826].entries()){
    const a=W*f,b=W*.274
    for(const y of [5.794,8.994]){
      ventana(g,detalle,a,y,b,1.864,teja,'visillo',d+.048,6)
      if(!detalle)box(a,y-1.02,d+.141,b+.273,.103,.219,cal)
      else{
        if(i===1&&y<6){
          const x=a-b*.17
          g.quad([x-b*.199,y-.849,d+.089],[x+b*.226,y-.849,d+.089],
            [x+b*.087,y+.636,d+.089],[x-b*.109,y+.649,d+.089],0x294056)
        }
        panel(a,y-.511,d+.132,b,.053,teja)
      }
    }
  }
  for(const [i,f] of [.163,.413,.64,.868].entries()){
    const x=W*f,b=W*[.22,.189,.171,.168][i],n=i<2?3:2
    const alto=3.084
    if(!detalle){
      panel(x,2.866,.091,b,.448,0x554843,'cristal')
      g.frame(x,1.651,.147,b,alto,madera,.072,.112)
    }else{
      for(let j=1;j<(i<2?5:4);j++)panel(x+b*(j/(i<2?5:4)-.5),2.838,.174,.037,.464,guinda)
      if(i===1||i===2)panel(x-.294,3.293,.096,.226,.125,0x373837)
    }
    for(let j=0;j<n;j++){
      const a=x+b*((j+.5)/n-.5)
      const baja=i===0?j>0:i===1?j<2:i===2
      const h=baja?2.471:1.685, y=2.625-h/2
      if(!detalle)g.box(a,y,.103,b/n-.013,h,.133,guinda)
      else{
        const filas=baja?3:2
        for(let k=0;k<filas;k++){
          const v=y+h*((k+.5)/filas-.5),w=b/n-.177
          g.frame(a,v,.207,w,h/filas-.183,madera,.038,.048)
          panel(a,v,.19,w-.014,h/filas-.194,0x754433,'madera')
        }
        if(baja)box(a+.292,1.214,.231,.051,.084,.069,0xbb8851)
      }
    }
  }
  if(detalle){
    banderaRecogida(g,.464*W,7.45,d+.101,3.563)
    const a=W*.473
    box(a,1.185,.158,.794,.717,.296,0x92908d)
    panel(a,1.181,.317,.674,.577,0xb4b2a5,'metal')
    for(const s of lados)box(a+s*.194,1.242,.33,.034,.154,.045,hierro)
  }
}

export const postigosHerrera={portonMiel,blancaCelosia,adobePostigos,ventanalesTerracota}
