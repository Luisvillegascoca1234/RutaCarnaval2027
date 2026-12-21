import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'

const granito=0x59554b, ocre=0xb48d65, madera=0x9e6532, rosa=0x965251
const perfil=0x92685f, piedra=0xdfc8b6

// Listeles de gres de longitudes distintas, sin juntas verticales
// continuas entre hiladas. Siguen el quiebre de cada paño.
function gres(t,y,h){
  const tonos=[0xe0d4cd,0xe7c5b1,0xbf9781,0xf2e5d3,0xdab49f]
  for(let i=0;i<9;i++){
    let a=0
    while(a<t.W){
      const b=Math.min(t.W,a+(a===0&&i%2?.068:.247)+.237*t.r())
      if(b-a>.006)t.panel((a+b)/2,y+h*((i+.5)/9-.5),.078,b-a-.005,h/9-.009,tonos[Math.floor(t.r()*5)])
      a=b
    }
  }
}

// Los machones de piedra entre las persianas quedan alineados con las
// dos aristas del paño de vidrio verde que recorre los dos pisos.
function vidriosDeCaro(g,detalle){
  const {W,H,box,panel,quad,r}=g
  const base=3.287, centro=W*.501
  for(const [f,b] of [[.132,1.037],[.489,3.342]])vano(g,detalle,W*f,b,f<.2?2.834:2.497,0x5c3c39,'cortinaMetal',0xb66765,.079)
  puertaVieja(g,detalle,.864*W,1.186,2.512,0x894642,.078)
  if(!detalle){
    g.mosaico(W*.5,base/2,.018,W,base,0x938464,'piedra',1.811,1.122)
    box(W*.5,(H+base)/2,.317,W,H-base,.634,perfil)
    box(centro,base,.449,W,.167,.899,granito)
  }else{
    const tintas=[0x9e8b73,0xb89b76,0xb89986,0xc8ac90,0xd2c5ad]
    for(let i=0;i<15;i++)for(let j=0;j<34;j++){
      const a=j+.5*(1+i%2), y=.22+i*.204
      if(a+.466>34||y<2.647&&Math.abs(a/34-.492)<.198)continue
      panel(W*a/34,y,.042,W/34-.013,.179,tintas[Math.floor(r()*tintas.length)])
    }
    panel(W*.864,1.882,.198,1.031,1.124,0x67686a,'visillo')
    rejas(g,W*.864,1.882,.22,1.039,1.128,hierro)
    box(W*.864,1.899,.234,.064,1.221,.091,rosa)
  }
  const caras=[[0,0],[0,.843],[.036,.982],[.302,.982],[.367,.759],[.414,.759],
    [.508,1.061],[.602,.769],[.653,.769],[.709,.992],[.969,.992],[1,.857],[1,0]]
  for(let i=1;i<caras.length;i++){
    const [a,d]=caras[i-1],[b,e]=caras[i]
    const t=g.plano(a*W,d,b*W,e)
    const eje=i===6||i===7, pilastra=i===5||i===8
    const alto=H+(eje?.278:pilastra?.494:0)
    if(!detalle){
      t.panel(t.W*.5,(base+alto)/2,.006,t.W,alto-base,pilastra?perfil:granito)
      if(!pilastra){
        t.panel(t.W*.5,(base+alto)/2,.027,t.W,alto-base-.084,0x68adb3,'espejo')
        if(!eje)for(const y of [base+.534,7.156,H-.491]){
          const h=y>10?1.068:1.109
          t.panel(t.W/2,y,.065,t.W,h,piedra)
        }
      }
      for(const y of [base,alto])quad([a*W,y,d],[b*W,y,e],[b*W,y,0],[a*W,y,0],granito)
    }else if(pilastra){
      for(const j of lados)t.box(t.W/2+j*.113,(base+alto)/2,.138,.091,alto-base,.33,perfil)
    }else{
      if(!eje)for(const y of [base+.534,7.156,H-.491])gres(t,y,y>10?1.068:1.109)
      const n=Math.max(1,Math.round(t.W/.736))
      for(let j=0;j<n;j++)t.box(j*t.W/n,(base+alto)/2,.057,.024,alto-base,.042,0x638e83)
      for(const h of eje?[4.101,5.918,7.318,9.067,10.472]:[4.306,5.756,6.58,7.723,9.17,10.241]){
        t.box(t.W/2,h,.067,t.W,.023,.045,0x8daba3)
      }
    }
  }
  if(detalle)for(const f of [.028,.762])box(W*f,H+.081,.91,.024,.673,.031,hierro)
}

// Las puertas de tabla en diagonal se encuentran en el centro del rombo.
function puertasDelRombo(g,detalle){
  const {W,H,box,panel,band,line}=g
  if(!detalle){
    zocalo(g,.711,0x8e4435)
    band(3.584,.176,.198,cal)
    band(H-.376,.116,.184,cal)
    band(H-.094,.133,.295,cal)
    for(let i=1;i<12;i++)panel(W/2,.374+i*.454,.019,W,.013,0x9f9e97)
    for(let j=1;j<8;j++)panel(W*j/8,4.847,.018,.016,2.148,0xaaaaa3)
  }
  for(const j of lados){
    const x=W*(.51+.256*j),b=j<0?1.426:1.184
    ventana(g,detalle,x,4.896,1.007,1.321,cal,'visillo',.071,2)
    if(!detalle){
      panel(x,1.486,.064,b+.174,2.732,0x49342c)
      panel(x,1.448,.094,b,2.654,0xc08244)
      g.frame(x,4.888,.23,1.132,1.413,cal,.096,.173)
    }else{
      for(let i=0;i<10;i++)box(x,4.29+i*.133,.193,1.034,.034,.061,0x8e513c)
      for(const s of lados)box(x+s*.207,4.917,.176,.037,1.36,.037,0x84503b)
      box(x,1.448,.108,.028,2.646,.036,madera)
      for(let i=0;i<13;i++){
        const h=.099+.172*i, inicio=Math.max(0,h-1.296), fin=Math.min(h,b/2)
        if(fin<=inicio)continue
        for(const s of lados)for(const v of lados){
          line(x+s*inicio,1.447+v*(h-inicio),x+s*fin,1.447+v*(h-fin),.127,.018,madera)
          line(x+s*inicio,1.442+v*(h-inicio),x+s*fin,1.442+v*(h-fin),.138,.006,ocre)
        }
      }
      g.ring(x,1.443,.146,.091,.098,.019,granito)
    }
  }
}

function rejasDeLaColmena(g,detalle){
  const {W,H,panel,box}=g
  const x=.415*W
  puertaVieja(g,detalle,W*.912,.806,2.418,0x935047)
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xe6dcd0,'estuco',2.811,2.077)
    zocalo(g,1.016,0x949181,'piedra',.024)
    box(x,3.002,.251,W*.834,.141,.57,0xb8b595)
    box(x,2.881,.287,W*.827,.093,.483,0x745246)
    panel(x,1.501,.063,1.607,2.743,0x8b493d,'porton')
    panel(x,2.037,.099,1.51,1.412,0x77625b,'cristal')
    return
  }
  for(let i=0;i<10;i++)box(x-.758+i*.168,2.076,.159,.038,1.497,.047,rosa)
  for(const y of [1.417,2.47,2.768])box(x,y,.176,1.533,.051,.047,rosa)
  for(let j=0;j<4;j++){
    const a=x+(j<2?-1:1)*((j%2)*.886+1.284)
    panel(a,2.061,.082,.767,1.471,0xf7e8d6,'cortina')
    g.frame(a,2.061,.164,.767,1.49,rosa,.075,.079)
    rejas(g,a,2.061,.196,.763,1.468,rosa)
    box(a,1.29,.155,.96,.091,.26,0x83413a)
  }
  g.line(W*.839,H-.021,W-.016,H-.894,.112,.026,hierro)
}

export const casasJuntoAVanitys={vidriosDeCaro,puertasDelRombo,rejasDeLaColmena}
