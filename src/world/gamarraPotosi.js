import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { letrasVerticales } from './potosiCasas'
import { sillares } from './aldanaPiedra'

const vino=0x89443a, azul=0x345982, marfil=0xe8dcc8, cemento=0xa0998d

// Dos galerías corridas a la misma altura. La de Gamarra lleva una
// terraza con reja, la de la derecha tiene vidrios encalados a medias.
function galeria(g,detalle,terraza){
  const {W,H,panel,box,band}=g
  const tono=terraza?0x98a49e:0xe6d8ad
  const n=terraza?10:12,b=(W-.353)/n
  const h=terraza?6.829:H
  const base=3.419
  if(!detalle){
    const y=(base+h)/2
    box(W/2,y,.473,W-.093,h-base,.971,tono)
    g.mosaico(W/2,y,.972,W-.124,h-base,tono,'cemento',3.629,2.916)
    band(base,.149,1.061,terraza?0xc0b7a2:0x974d3b)
    band(h-.153,.202,1.035,terraza?cemento:vino)
    for(const f of [.127,.531,.921])box(W*f,3.227,.443,.212,.271,.883,marfil,-.197)
    if(terraza){
      band(H-.122,.142,.306,0x91846f)
      panel(W/2,7.593,.061,W*.486,1.322,0x9a786c,'cortina')
      for(let i=-2;i<=2;i++)panel(W/2+i*.735,7.593,.083,.054,1.321,vino)
    }
  }else if(terraza)g.railing(W/2,h,1.009,W-.25,.784,vino,true)
  for(let i=0;i<n;i++){
    const x=.176+(i+.5)*b
    if(!detalle){
      panel(x,5.629,.998,b,1.784,0x694534)
      panel(x,5.629,1.005,b-.052,1.647,i%3?0xd6c6ad:0xbcb89f,terraza?'oficina':'visillo')
      if(!terraza&&i<4)panel(x,5.627,1.022,b-.058,1.631,i===1?0xc4c3b5:0xd1c7b7,'cemento')
    }else{
      panel(x,5.986,1.039,b,.048,0x6c4737)
      if(terraza&&i%5===2)panel(x,5.647,1.036,b,1.884,0xe2d9c6,'cemento')
      if(!terraza&&i<4)for(let k=0;k<35;k++){
        const alto=g.r()*.198+.013
        panel(x+(g.r()-.5)*b*.686,4.871+g.r()*1.376,1.029,.024+.122*g.r(),alto,0x64635c)
      }
    }
  }
}

function pizzaGamarra(g,detalle){
  const {W,box,panel,label}=g
  galeria(g,detalle,true)
  const x=W*.715,b=W*.428
  if(!detalle){
    zocalo(g,1.439,0x9c8972,'piedra')
    panel(x,1.871,.135,b,2.197,0x55585b,'cristal')
    panel(x,2.984,.163,b,.565,0x85584a,'cortinaMetal')
    box(x,.744,.116,b+.155,.131,.294,0x957658)
    box(W*.322,1.638,.076,1.858,3.019,.167,0x654638)
  }else{
    sillares(g,0,W,.111,1.317,[0x827768,0x998775,0x97806a],.047,.365)
    const a=.221*W
    box(a,.554,.426,.899,.811,.661,marfil)
    box(a,.961,.452,.972,.059,.732,cal)
    for(let i=0;i<7;i++){
      const h=.176+.15*g.r()
      const t=a-.38+i*.124
      box(t,.997+h/2,.419,.102,h,.153,i%3?[0xc86f2c,0xa99045,0xefb846][i%3]:0x39565a)
      box(t,1.016+h,.419,.071,.077,.087,0x7b3a28)
    }
    panel(W*.967,2.263,.051,W*.061,1.652,0x426e77,'estuco')
    panel(W*.2,2.269,.044,W*.078,1.693,0x63838b,'estuco')
    panel(W*.274,2.226,.193,.256,1.389,0x962f2a)
    letrasVerticales(g,'GAMARRA',W*.274,2.217,.211,1.287,.231,cal)
    for(const s of [-1,0,1])panel(x+s*b*.242,1.834,.17,.045,2.214,vino)
    panel(x,1.691,.179,b,.062,vino)
    for(let i=0;i<5;i++){
      const t=x+b*(i-2)*.194,y=1.239+.127*Math.sin(i*2)
      panel(t,y,.181,.432,.429,0xe9e3d3)
      label(i%2?'10':'15',t,y,.201,.254,.166,hierro)
    }
    const l='GAMARRA'
    for(const [i,t] of [...l].entries()){
      const a=i*.245-.685
      const c=x+.796+1.151*Math.sin(a),y=1.681+.722*Math.cos(a)
      label(t,c+.023,y-.034,.198,.311,.346,azul)
      label(t,c,y,.206,.291,.32,0xc43e27)
    }
    for(const [j,s] of ['KIOSKO','PIZZA','LOMITO'].entries())
      label(s,x-.849,2.454-.213*j,.199,1.096,.173,[0xbe6241,0xf7c35c,0x60ac68][j])
    garabato(g,W*.449,W*.485,1.797,0xb49976,.141)
  }
  puertaVieja(g,detalle,W*.09,1.061,2.646,0x714936,.118)
  vano(g,detalle,W*.355,1.281,2.816,0x6a4436,'gastronomia',0xae8668,.152)
}

function galeriaCremaPotosi(g,detalle){
  const {W,box,panel}=g
  galeria(g,detalle,false)
  puertaVieja(g,detalle,.165*W,1.872,2.739,0x763725,.106,4)
  puertaVieja(g,detalle,.803*W,2.578,2.853,vino,.091,4)
  if(!detalle){
    zocalo(g,1.476,0x96573f,'cemento',.053)
    panel(W*.452,2.175,.088,W*.196,1.531,0xdbbfb0,'cristal')
    box(W*.815,3.169,.496,W*.288,.164,1.032,0xd2c8b1)
    return
  }
  garabato(g,W*.304,W*.739,1.128,0x5f4641,.092)
  for(let i=0;i<9;i++)panel(W*.452,1.514+i*.162,.192,W*.207,.043,vino)
  for(const s of lados)panel(W*(.452+s*.068),2.176,.184,.052,1.479,vino)
  panel(W*.177,2.557,.232,.364,.198,0x382d23)
  g.label('1120',W*.177,2.553,.246,.289,.103,0xf6d787)
}

function graficarsPotosi(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,.894,0xb4a388,'cemento')
    g.band(H-.124,.185,.156,0xb2987e)
    g.band(3.038,.081,.096,0xb39671)
    panel(W*.43,1.795,.029,W*.441,2.921,0xe3d7c2,'estuco')
    panel(W*.096,1.371,.051,W*.144,2.417,0x4c3d2d,'madera')
    box(W*.06,.856,.152,.656,1.377,.286,0xb9b49f)
  }else{
    const x=W*.486
    const a=g.plano(x-1.069,.069,x-.06,.659),b=g.plano(x-.06,.659,x+2.013,.066)
    for(const [i,f] of [a,b].entries()){
      const t=f.W/2
      f.box(t,3.567,0,f.W,.924,.074,i?0xa84042:0xd5dbc6)
      if(i===0){
        f.panel(t,3.616,.045,f.W-.033,.741,0xb9c9c6,'ropa')
        f.label('GRAFICARS',t,3.211,.054,f.W-.146,.116,0xab493f)
      }else{
        for(let k=0;k<5;k++)f.panel(t+(k-2)*f.W/5,3.566,.044,f.W/5,.863,[0x9d3e51,0x654265,0x6e6977,0x5d804d,0x99623c][k])
        f.label('GRAFICARS',t,3.718,.052,f.W*.889,.327,0xc43128)
        f.label('GRAFICARS',t,3.718,.06,f.W*.823,.261,cal)
        f.label('Gigantografías',t,3.403,.056,f.W*.881,.163,0xe9c573)
      }
    }
    garabato(g,W*.19,W*.389,1.841,0x6e6763,.06)
    garabato(g,W*.654,W*.749,1.583,0x52463e,.061)
    panel(W*.555,1.651,.219,.53,1.978,0x2f8555,'afiches')
  }
  vano(g,detalle,W*.467,1.536,2.554,0x825441,'afiches',0xd4c9b9,.069)
  puertaVieja(g,detalle,W*.861,1.117,2.846,0x7a3f2b,.072)
}

export const comerciosGamarra={pizzaGamarra,galeriaCremaPotosi,graficarsPotosi}
