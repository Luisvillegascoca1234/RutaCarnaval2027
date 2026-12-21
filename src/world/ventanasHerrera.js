import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { calamina } from './rodriguezPiezas'
import { cajaLuz } from './potosiCasas'
import { banderaRecogida } from './postigosHerrera'

const plomo=0x4c4b43, tiza=0xeee7d4, maiz=0xc2b089, canela=0xac7755
const bronce=0x6f5749, cereza=0x713c2f, madera=0x663f2b, naranja=0xc7885f

// Los cuatro trapecios de la reja se recogen hacia el rectángulo del
// centro y sobresalen por delante del alféizar.
function rejaConFondo(g,x,y,b,h,d){
  for(let i=0;i<4;i++){
    const w=b*(1-i*.194),a=h*(1-i*.244),t=d+.065*i
    for(const s of lados){
      g.box(x,y+s*a/2,t,w,.047,.046,tiza)
      g.box(x+s*w/2,y,t,.047,a,.046,tiza)
      if(i===3)continue
      for(const j of lados){
        const u=x+s*w/2,v=y+j*a/2
        const q=x+s*(w-b*.194)/2,r=y+j*(a-h*.244)/2
        g.quad([u,v-.023,t],[u,v+.023,t],[q,r+.023,t+.065],[q,r-.023,t+.065],tiza)
      }
    }
  }
  g.box(x,y,d+.191,b,.045,.052,tiza)
}

function rejaTrapezoidal(g,detalle){
  const {W,H,panel,box}=g
  calamina(g,detalle,0xb7b1a7,0x837460,3.715,1.163,.339)
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xe2caab,'estuco',2.856,2.319)
    zocalo(g,.753,0x96816d,'cemento',.022)
    g.band(.883,.104,.131,maiz)
    g.band(H-.124,.15,.307,0xb29a76)
    box(W-.164,H*.489,.079,.099,H,.104,0x7c5242)
  }else{
    garabato(g,W*.047,W*.279,1.031,0x6d6452,.051)
    const a=.48*W
    g.line(a,2.704,a+.244,3.67,.103,.027,plomo)
    g.line(a+.244,3.67,W-.156,3.589,.126,.022,plomo)
    box(a+.234,3.672,.083,.061,.077,.187,plomo)
    cajaLuz(g,.949*W,.843,.09)
  }
  for(const f of [.348,.466]){
    const x=W*f
    puertaVieja(g,detalle,x,1.041,2.69,plomo,.071,2)
    if(detalle){
      if(f>.4){
        panel(x,2.355,.171,.935,.834,0x54483e,'cristal')
        for(let j=-2;j<=2;j++){
          panel(x+j*.179,2.34,.185,.031,.854,tiza)
          panel(x,2.34+j*.176,.19,1.039,.041,tiza)
        }
      }else{
        panel(x,1.985,.169,.961,1.598,0xa99685,'cortina')
        for(const u of lados)panel(x+u*.162,1.977,.19,.049,1.575,plomo)
        panel(x,2.269,.19,1.066,.137,plomo)
      }
    }
  }
  const x=.756*W
  ventana(g,detalle,x,1.939,2.254,1.375,bronce,'visillo',.053,3)
  if(detalle)rejaConFondo(g,x,1.936,2.284,1.458,.174)
}

function balconBaldosas(g,detalle){
  const {W,H,box,panel,band}=g
  const x=.62*W,w=.664*W
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xf4eee1,'estuco',2.336,2.17)
    zocalo(g,.991,0x6e503e,'baldosa',.032)
    band(H-.063,.12,.28,0xb47b58)
    box(.038*W,H/2,.098,.453,H,.23,naranja)
    g.mosaico(W*.038,H/2,.223,.448,H,0xc88965,'baldosa',1.316,1.299)
    box(x,3.655,.384,w,.159,.765,0xad9380)
    box(x,4.231,.692,w,1.071,.156,naranja)
    g.mosaico(x,4.234,.78,w,1.064,0xdea276,'baldosa',1.338,1.324)
    for(const s of lados){
      const u=x+s*(w/2+.192)
      box(x+s*(w/2-.086),4.209,.361,.171,1.134,.721,naranja)
      g.quad([x,7.022,.019],[u,6.508,.019],[u,6.508,1.128],[x,7.022,1.128],0xa85c41)
      g.line(x,6.987,u,6.473,1.134,.112,0x8d432e)
    }
  }else{
    for(let i=-3;i<=3;i++){
      box(x+i*.732,6.811-.149*Math.abs(i),.577,.091,.134,1.24,cal)
    }
    banderaRecogida(g,x-.935,6.051,.825,2.144)
    g.ring(W*.396,3.238,.061,0,0,.091,0xb3a278)
    for(let i=0;i<13;i++)panel(x+(i-6)*.337,4.224,.789,.032,1.052,cal)
    for(let i=-1;i<=1;i++)panel(x,4.224+i*.342,.791,w,.029,cal)
  }
  for(const [f,b] of [[.182,1.292],[.421,1.223],[.757,1.922]]){
    ventana(g,detalle,W*f,5.405,b,1.497,tiza,'visillo',.058,Math.round(b/.545))
    if(detalle)for(let j=-1;j<=1;j++)panel(W*f,5.31+j*.286,.156,b,.052,tiza)
  }
  for(const [f,b] of [[.171,1.121],[.422,1.579]]){
    const a=W*f
    puertaVieja(g,detalle,a,b,2.741,tiza,.067,2)
    if(detalle){
      panel(a,1.536,.184,b,2.736,0xddd9c9)
      for(const s of lados){
        const t=a+s*b*.25
        g.frame(t,1.453,.221,b*.405,2.319,tiza,.053,.073)
        if(f>.4){
          g.ring(t,2.28,.238,0,0,.196,plomo,16)
          g.ring(t,2.28,.241,.196,.196,.036,cal,16)
        }else{
          panel(t,2.333,.26,.446,.544,plomo,'cristal')
          g.grille(t,2.333,.279,.441,.558,.167,tiza)
        }
        for(const y of [.697,1.479])g.frame(t,y,.245,b*.342,.524,tiza,.041,.038)
      }
    }
  }
  ventana(g,detalle,.756*W,2.036,1.86,1.753,tiza,'visillo',.058,3)
  if(detalle)rejas(g,.756*W,2.017,.221,1.983,1.842,tiza)
}

function miradorRombos(g,detalle){
  const {W,H,box,panel}=g
  const d=.731,b=W*.822,x=b*.5
  if(!detalle){
    g.mosaico(W*.5,1.837,.018,W,3.396,0xbe684a,'baldosa',1.537,1.502)
    box(x,(3.426+H)/2,d*.5,b,H-3.426,d,0xebe1ce)
    for(const y of [3.527,6.613,9.689]){
      box(x,y,d*.5,b+.074,.161,d+.177,tiza)
    }
    const t=b+(W-b)*.5
    for(const y of [4.658,7.714]){
      panel(t,y,.048,W-b-.096,1.839,0x887768,'visillo')
      box(t,y-.959,.073,W-b,.102,.166,canela)
    }
    box(x,H-.091,.471,b,.172,1.027,0xb25842)
  }
  for(const y of [5.245,8.368]){
    ventana(g,detalle,x,y,b-.113,1.878,bronce,'visillo',d+.042,8)
    if(!detalle)box(x,y-1.234,d+.115,b+.128,.508,.323,canela)
    else{
      const n=10
      for(let i=0;i<n;i++){
        const a=i*b/n,t=(i+1)*b/n,v=y-1.234
        g.quad([a,v,d+.286],[(a+t)/2,v+.243,d+.286],[t,v,d+.286],[(a+t)/2,v-.244,d+.286],
          i%3?0xcb955e:0x904d3a)
      }
      g.box(x,y-.993,d+.156,b+.158,.074,.331,0xb15c41)
    }
  }
  puertaVieja(g,detalle,W*.282,2.613,2.891,madera,.079)
  puertaVieja(g,detalle,W*.911,.815,2.834,cereza,.056)
  ventana(g,detalle,W*.675,2.038,1.376,1.573,madera,'cortina',.081,3)
  if(detalle){
    for(let i=-3;i<=3;i++)panel(W*.675,2.042+i*.231,.186,1.405,.043,hierro)
    for(const s of lados)panel(W*.675+s*.292,2.028,.189,.044,1.586,hierro)
    g.grille(W*.911,2.474,.183,.799,.744,.126,hierro)
    cajaLuz(g,W*.955,3.283,.091)
  }
}

export const casasDeHerrera={rejaTrapezoidal,balconBaldosas,miradorRombos}
