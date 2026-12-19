import { ventana, balcon } from './carpinteria'
import { rejas } from './edificiosPagador'

const blanco=0xf8f5ee, granate=0x884641, verde=0x335542, piedra=0xb4a088
const lados=[-1,1]

function colegioJesusMaria(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const d=p.retiro,n=11,paso=W/n, muro=0x897665, marco=0xd7cfc2
  if(!detalle) {
    band(H-.078,.225,.371,marco)
    for(let i=1;i<3;i++)band(H*i/3,.272,.258,marco)
    for(let i=0;i<=n;i++)box(.137+i*(W-.274)/n,H*.499,.132,.261,H,.293,marco)
    box(W*.857,4.536,1.177,8.083,.219,2.352,marco)
  }
  for(let i=0;i<n;i++){
    for(let j=0;j<3;j++){
      const x=paso*(i+.5), y=(j+.55)*H/3
      ventana(g,detalle,x,y,paso*(i>7?.639:.398),1.49,marco,i>7?'visillo':'oficina',.042,4)
      if(detalle)for(const k of [-1,1])panel(x,y+k*.22,.147,paso*(i>7?.625:.391),.053,marco)
    }
  }
  // El colegio está detrás del muro, con una escalera exterior en el patio.
  if(detalle){
    for(let j=0;j<23;j++) {
      const x=W-2.38-.251*j,y=.134+.188*j
      box(x,y,2.56,.278,.178,1.19,marco)
      if(j%2===0)box(x,y+.476,3.104,.04,.973,.042,0x50565a)
    }
    g.plano(W-8.27,3.104,W-2.147,3.104).line(0,5.421,6.1,1.108,.018,.065,verde)
    for(const y of [1.536,2.012,2.508])box(W/2,y,d+.106,W,.094,.111,verde)
  }
  const m=15,b=W/m
  for(let i=0;i<m;i++){
    const x=(i+.5)*b, puerta=i===1||i===12
    if(!detalle){
      if(puerta){
        panel(x,1.589,d+.011,b,2.948,0x4d8561,'cochera')
        box(x,3.165,d+.084,b+.372,.193,.536,piedra)
      }else{
        panel(x,.72,d+.028,b,1.297,0xb29d84,'piedra')
        panel(x,1.919,d+.045,b,1.189,0x719171,'malla')
        box(x,1.344,d+.074,b,.141,.333,0xb2a794)
        box(x,2.638,d+.047,b,.069,.132,blanco)
      }
      box(x-b/2+.09,1.47,d+.061,.303,2.953,.385,piedra)
    }else if(puerta){
      box(x,3.208,d+.33,b+.431,.46,.206,0xe0d6c1)
      label('JESÚS MARÍA',x,3.218,d+.452,b-.136,.238,verde)
      for(const s of lados)panel(x+s*.374,1.638,d+.196,.323,.415,blanco)
    }else{
      for(let j=1;j<13;j++)box(x+b*(j/13-.5),1.996,d+.066,.068,1.256,.136,verde)
    }
  }
  if(!detalle)box(W-.102,1.461,d+.032,.275,2.929,.392,muro)
}

function verja(g,detalle){
  const {W,H,p,box,band,panel}=g
  const d=p.retiro, clara=p.estilo==='verjaPiedra', hierro=clara?0x433e38:granate
  const n=Math.round(W/3.69), b=W/n
  if(!detalle){
    band(3.61,.23,.62,hierro)
    band(H-.113,.233,.481,clara?0xb16343:granate)
    box(W/2,(H+3.6)/2,.217,W,H-3.62,.424,p.color)
    for(let i=0;i<=n;i++)box(.155+(W-.31)*i/n,1.451,d,.311,2.914,.362,clara?piedra:granate)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    ventana(g,detalle,x,5.461,b*(clara?.631:.847),1.83,hierro,'visillo',.456,3)
    ventana(g,detalle,x,1.912,b*.706,1.838,hierro,'cristal')
    if(!detalle){
      if(i===1)panel(x,1.498,d,b-.224,2.794,clara?0x64523c:0x934b45,'cochera')
      else {
        panel(x,.836,d+.039,b-.075,1.492,clara?0xba9570:0xbb5a54,clara?'piedra':'azulejos')
        box(x,1.542,d+.025,b-.144,.132,.229,clara?0xbba688:0x9d5b5b)
      }
      box(x,2.589,d,b-.171,.082,.11,hierro)
    }else{
      rejas(g,x,2.078,d+.082,b-.237,1.039,hierro)
      if(i===1)box(x,2.999,d,b+.41,.176,.723,clara?0xaf6048:granate)
    }
  }
}

// Las dos caras del edificio de la esquina comparten la misma columna
// alta de piedra irregular. En el bisel se ve la piedra sin ventanas.
function piedraVillarroel(g,detalle){
  const {W,H,p,box,band,panel}=g
  if(p.ochava){
    if(!detalle){
      panel(W/2,1.94,.079,W,3.762,0xc87e5b,'baldosa')
      for(let i=0;i<5;i++)panel(W/2,3.763+(i+.5)*(H-3.763)/5,.051,W,(H-3.763)/5,0x827667,'piedra')
    }else{
      for(let j=0;j<17;j++)for(let k=0;k<5;k++){
        const x=W*(k+.5)/5,y=3.972+j*.542
        const c=[0x5d5f52,0x826246,0x785a48,0x58534b,0x5b5553][Math.floor(5*g.r())]
        const b=W*.081,dy=.179+g.r()*.072
        g.quad([x-b,y-.139,.067],[x+b*.71,y-dy,.067],[x+b,y+.118,.067],[x-b*.828,y+.254,.067],c)
      }
    }
    return
  }
  const n=Math.max(2,Math.round(W/4.48)), b=W/n
  if(!detalle){
    for(let i=0;i<n;i++){
      const x=b*(i+.5)
      panel(x,1.865,.02,b,3.617,0x55484c,'baldosa')
      panel(x,1.669,.057,b*.766,3.057,0xe0e5de,'cristal')
      g.frame(x,1.678,.211,b*.77,3.069,blanco,.11,.119)
    }
    for(let i=0;i<=3;i++)band(3.823+i*3.134,.211,.394,blanco)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(detalle)g.grille(x,1.672,.179,b*.762,3.051,.532,blanco)
    for(let j=0;j<3;j++){
      ventana(g,detalle,x,5.352+3.14*j,b*.879,2.146,blanco,j?'cortina':'visillo',.228,4)
      if(!detalle)box(x,5.358+3.14*j,.102,b,2.971,.218,blanco)
    }
  }
}

function balconesBlancos(g,detalle){
  const {W,H,box,band,panel,railing}=g
  const n=3,b=W/n
  if(!detalle){
    band(H-.137,.271,.336,0xe5dfd5)
    for(let i=0;i<4;i++){
      const x=(i+.5)*W/4
      panel(x,1.693,.048,W/4-.139,3.123,0x585656,'piedra')
      panel(x,1.643,.068,W/4-.482,2.961,0x9ba9a5,'cristal')
    }
  }else for(let i=0;i<4;i++)g.grille((i+.5)*W/4,1.681,.182,W/4-.463,2.997,.782,blanco)
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const x=b*(i+.5),y=3.523+j*3.344
    if(i===1){
      ventana(g,detalle,x,y+1.418,b*.882,2.63,blanco,'cristal',.067,4)
      balcon(g,detalle,x,y+.045,b,blanco,true,.981)
      if(detalle)for(const s of lados)box(x+s*b*.465,y+1.623,.856,.157,3.356,.153,blanco)
    }else{
      if(!detalle)box(x,y+1.67,.396,b,3.372,.806,blanco)
      ventana(g,detalle,x,y+1.71,b*.891,2.14,blanco,'visillo',.847,6)
    }
  }
}

function torreVillarroel(g,detalle){
  const {W,H,p,panel,box,band}=g
  const frente=p.calle==='VILLARROEL',n=frente?4:3,b=W/n
  const coral=0xc68b7b, ocre=0xd9bf98
  if(!detalle){
    band(.475,.73,.104,0xa35347)
    band(H-.106,.205,.391,0x996551)
    for(let i=0;i<n;i++){
      const x=b*(i+.5)
      if(i<2)panel(x,1.868,.058,b-.391,3.431,frente?0xb05345:blanco,i===0?'cristal':'cochera')
      else panel(x,2.65,.036,b*.722,.757,0xbacac6,'visillo')
    }
    box(W*.24,H+.473,.12,W*.48,1.248,.328,ocre)
    box(W*.125,H+1.347,.153,W*.25,.638,.342,ocre)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5), d=.37+(n-1-i)*.185
    for(let j=0;j<5;j++){
      const y=3.781+j*3.416
      if(!detalle){
        box(x,y+1.678,d/2,b,3.417,d,i===n-1||!frente?blanco:ocre)
        box(x-b*.474,y+1.678,d,.215,3.435,.23,blanco)
        box(x,y+.115,d,b,.434,.195,coral)
      }
      ventana(g,detalle,x,y+1.803,b*.568,1.574,0x6f4f40,'espejo',d+.027,3)
      if(i===1 && !detalle)panel(x-b*.387,y+2.324,d+.037,.481,.723,0x4b555d)
    }
  }
  if(detalle&&frente){
    const x=b*.974
    box(x,16.637,1.295,.177,5.897,1.197,0xc24342)
    box(x,13.757,1.861,.19,.945,2.226,0xbe4546)
    for(const s of lados){
      for(let k=0;k<6;k++)box(x+s*.091,15.029+k*.691,1.458,.019,.262,.41,blanco)
      box(x+s*.102,13.739,1.887,.017,.329,1.739,blanco)
      box(x+s*.104,18.948,1.46,.019,.536,.474,blanco)
    }
  }
}

export const edificiosVillarroel={verjaPiedra:verja,verjaRoja:verja,piedraVillarroel,balconesBlancos,colegioJesusMaria,torreVillarroel}
