import { ventana } from './carpinteria'
import { cal, hierro, lados, garabato, vano, zocalo } from './potosiNorteCasas'

const cemento=0x978b80, carmin=0x8b392d

// Bloques de vidrio translúcido. El mortero se superpone a las caras
// vidriadas y los hilillos reflejan luz blanca en dos de sus cuatro lados.
export function pavés(g,detalle,x,y,b,h,d=.04){
  const w=Math.round(b/.211),n=Math.round(h/.211)
  const junta=0xc7c9bb
  if(!detalle){
    g.panel(x,y,d,b+.067,h+.061,junta)
    g.panel(x,y,d+.006,b,h,0x87a6aa,'espejo')
    return
  }
  for(let i=0;i<=w;i++){
    const a=x+b*(i/w-.5)
    g.panel(a,y,d+.023,.025,h,junta)
    if(i<w)g.panel(a+.038,y,d+.016,.032,h,0xadc3c6)
  }
  for(let i=0;i<=n;i++){
    const t=y+h*(i/n-.5)
    g.panel(x,t,d+.025,b,.028,junta)
    if(i<n)g.panel(x,t+.04,d+.019,b,.038,0xb0c2be)
  }
}

function cierre(g,detalle,a,b,h,d){
  const chapas=[0xb6bab6,0x9ea4aa,0xaba79f,0x87695b,0xb6ae9f,0xb5bebf,0x8b8380,0x736058]
  const tramos=Math.round((b-a)/.892),paso=(b-a)/tramos
  for(let j=0;j<tramos;j++){
    const alto=h+(j===1?.192:.037*Math.sin(j*3.55)),x=a+(j+.5)*paso
    if(!detalle)g.panel(x,alto/2,d,paso,alto,chapas[j%chapas.length],'metal')
    else for(let i=0;i<8;i++)g.panel(x+paso*((i+.5)/8-.5),alto/2,d+.013,.021,alto,0x949392)
  }
}

function guincheAroma(g,detalle){
  const {W,H,box,panel}=g
  const torre=W*.358,x=W*.625,b=W*.452,tope=W*.882
  const gris=0xa3988a
  if(!detalle){
    box(W/2,H/2,-7.18,W,H,6.482,0x71503e)
    for(const u of [.124,tope,W-.134]){
      box(u,H/2,-2.023,.268,H,4.037,0x9b553d)
      if(u!==tope)g.plano(u,-4,u,0).panel(2,H/2,u===.124?-.146:.146,4,H,0xd8b1a1,'ladrillo')
    }
    box(torre/2,H*.451,-1.891,torre,H*.901,3.816,0xb25b43)
    for(const [a,c] of [[0,torre],[tope,W]])panel((a+c)*.5,H*.435,.028,c-a,H*.867,0xeeceb6,'ladrillo')
    for(const u of [.243,torre-.17,W-.524])box(u,4.591,.012,.316,9.205,.14,cemento)
    box(torre/2,4.051,.047,torre,.337,.104,cemento)
    for(let j=0;j<6;j++){
      const y=2.678+j*.828
      panel(torre*.526,y,.079,torre*.587,.449,0xe5ddd1)
      panel(torre*.526,y,.088,torre*.562,.36,0x483b34)
      panel(torre*.407,y,.094,torre*.299,.352,0x685d56)
    }
    panel(torre*.524,7.979,.095,torre*.598,1.644,0xe3d9cd)
    panel(torre*.526,7.984,.107,torre*.572,1.557,0x9b9590)
    panel(x,2.044,-3.92,b*.77,2.359,0xc8bca4)
    box(x,2.013,-3.761,.249,2.573,.233,0x695643)
    for(const u of [torre+.224,W-.674])box(u,2.009,-.425,.415,3.999,.426,gris)
    for(let j=0;j<3;j++){
      const y=3.556+j*3.042
      box(x,y-.137,-1.704,b+.199,.329,5.021,j?cal:gris)
      box(x,y-.176,.729,b+.18,.42,.187,j?0xe5daca:gris)
      box(x,y+.324,.631,b+.119,.646,.209,0xa85c44)
      panel(x,y+.327,.743,b+.116,.645,0xe7c3ac,'ladrillo')
      if(j===2)continue
      g.round(torre+.392,y+.516,y+2.968,.177,.169,cal,.169,11)
      box(x,y+1.647,-3.94,b,2.759,.131,0xcfc2b2)
      box(torre+.102,y+1.679,-1.793,.228,2.843,4.35,cal)
      if(!j)box(x,y+1.622,-3.854,b*.659,2.739,.094,0x806e60)
    }
  }
  cierre(g,detalle,0,W,2.609,.296)
  // Tambor con radios dorados, grúa azul y cable de izado.
  const motor=W*.51,y=7.749,extremo=W*.733,metal=0x405565,oro=0xd0993e
  if(!detalle){
    box(motor,y,.573,.711,.482,.388,oro)
    box(x,7.263,.677,b*.749,.075,.242,0xbc9052)
    for(const t of [7.345,7.968])g.line(motor,t,extremo,8.197,.716,.069,metal)
    return
  }
  g.ring(motor,y,.779,0,0,.25,0x584736,15)
  g.ring(motor,y,.782,.243,.243,.039,oro,15)
  for(let j=0;j<5;j++){
    const t=.83+j*Math.PI*.4
    g.line(motor,y,motor+Math.cos(t)*.246,y+Math.sin(t)*.246,.785,.028,oro)
  }
  g.line(motor+.364,7.466,extremo-.606,8.106,.722,.041,metal)
  g.line(extremo,8.185,extremo+.11,7.516,.776,.015,hierro)
  g.ring(extremo+.11,7.451,.779,.056,.069,.016,hierro)
  g.line(torre-.418,1.684,torre+.124,4.317,.859,.071,cemento)
  g.line(W-.541,1.353,W-.81,3.326,.694,.065,0xba9868)
}

function ripioAroma(g,detalle){
  const {W,H,panel,box}=g
  const a=.527*W,b=W-a,ton=0x947a61
  if(!detalle){
    box(a/2,1.979,-3.815,a,3.95,7.632,0xe0d6c4)
    box(a+b/2,H/2,-3.87,b,H,7.759,0xe6dbcd)
    box(a/2,3.958,-.023,a,.088,.272,0x9a715a)
    box(a+b/2,H-.052,-.043,b,.138,.286,0x937256)
    panel(a/2,.926,.021,a,1.814,0x875542)
    for(let j=0;j<5;j++){
      const n=8+j%2
      for(let i=0;i<n;i++)panel((i+.5)*a/n,.245+j*.352,.028,a/n-.042,.311,0xb8a99b)
    }
    panel(a+b/2,1.48,.027,b,2.957,0xb49879,'piedra')
    panel(a*.50,3.056,.031,a,.231,ton)
    for(let i=0;i<5;i++){
      const u=a+b*i/5
      const p=(j,y=0)=>[u+b*j/40,y||3.143-.197*Math.sin(Math.PI*j/8),.029]
      for(let j=0;j<8;j++)g.quad(p(j,2.923),p(j+1,2.923),p(j+1),p(j),ton)
    }
    box(a*.483,3.248,.321,a*.736,.071,.753,0xb07b6e,-.305)
  }else{
    for(let j=0;j<24;j++)box(a*(.13+.706*j/23),3.269,.321,.074,.067,.747,0xb8897b,-.31)
    box(a*.835,.849,.116,.31,.532,.139,0xd0c6b5)
  }
  vano(g,detalle,.474*a,a*.545,2.864,0x88684b,'metal',0xc45841)
  for(const u of [.141,.852]){
    const x=a+b*u
    if(!detalle)for(let i=0;i<2;i++)box(x,.237+.187*i,.318-.147*i,1.113,.193,.683-.282*i,0xa19583)
    vano(g,detalle,x,.748,2.478,carmin,'madera',0xe0786c)
  }
  ventana(g,detalle,a+b*.398,2.197,.693,1.169,carmin,'visillo',.058,2)
  if(detalle)g.grille(a+b*.398,2.197,.149,.688,1.162,.419,carmin)
}

function forjaSol(g,x,y,b){
  const {box,line}=g
  g.frame(x,y-.165,.189,b*.712,1.819,hierro,.044,.067)
  for(const s of lados){
    box(x+s*b*.251,y-.315,.149,.032,1.51,.03,hierro)
    line(x,y+.452,x+s*.168,y-.077,.187,.039,hierro)
    line(x+s*.168,y-.077,x,y-.871,.189,.027,hierro)
  }
  g.arch(x,y+.706,.154,b*.273,.273,.052,hierro,null,10,.024)
  for(let k=0;k<8;k++){
    const a=Math.PI*k/7
    line(x,y+.278,x+Math.cos(a)*b*.279,y+.451+Math.sin(a)*.294,.178,.023,hierro)
  }
  g.ring(x,y+.257,.184,0,0,.094,hierro)
  g.arch(x,y+.977,.131,.338,.128,.047,hierro,null,9,.021)
}

// Dos tipos de portón bajo la misma franja de vidrio. A la izquierda
// una valla de obra, a la derecha las dos hojas de madera y hierro.
function solAroma(g,detalle){
  const {W,H,panel,box}=g
  const gris=0xd1c5b9, b=W*.304, d=1.015
  if(!detalle){
    zocalo(g,1.331,0x775041,'azulejos')
    box(W*.667,5.876,d*.5,W*.666,2.614,d,gris)
    panel(W*.667,6.198,d+.011,W*.666,2.028,0xbbcbd1,'espejo')
    panel(W*.167,6.199,.041,W*.297,2.023,0xafafaa,'espejo')
    const lado=g.plano(W*.334,0,W*.334,d)
    lado.panel(d/2,6.201,.016,d,2.008,0xb6c2c1,'espejo')
    g.band(7.318,.247,d+.056,cemento)
    box(W/2,8.937,.523,W,3.012,1.049,0x9f5844)
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,8.893,1.062,W/3,2.869,0xe3c7b4,'ladrillo')
    g.band(H-.071,.184,1.227,0x855240)
    g.band(H-.153,.073,1.259,0x603d34)
  }else{
    for(let i=0;i<13;i++)panel(W*i/12,2.982,.028,.015,3.131,0xb2a497)
    for(let i=0;i<8;i++)panel(W/2,1.444+i*.402,.027,W,.017,0xb6a998)
    for(let j=0;j<=8;j++){
      const x=W*(.337+j*.0822)
      box(x,6.198,d+.053,j%2?.032:.091,j%2?1.267:2.014,.058,hierro)
    }
    for(const z of [.136,d+.069])for(const y of [5.174,5.664,6.757,7.15])box(z<.14?W*.17:W*.667,y,z,W*(z<.14?.312:.666),.064,.069,hierro)
    for(const x of [.134,.276])box(W*x,6.215,.09,.07,1.952,.078,hierro)
    for(const x of [.593,.633]){
      box(W*x,1.955,.081,.281,.357,.117,0x958e81)
      g.ring(W*x,2.019,.148,0,0,.068,hierro)
    }
  }
  for(let j=0;j<3;j++){
    const x=W*(.171+j*.329)
    ventana(g,detalle,x,8.975,W*.193,1.298,hierro,'cortina',1.084,3)
    const a=W*(.162+.337*j),w=j===1?W*.188:b
    pavés(g,detalle,a,4.009,w,.824)
    pavés(g,detalle,a,j===1?2.706:3.071,w,j===1?1.371:.602)
  }
  cierre(g,detalle,.035,W*.315,2.42,.192)
  const x=.833*W
  vano(g,detalle,x,b,2.492,hierro,'metal',0xf69d48)
  if(detalle){
    for(const s of lados)forjaSol(g,x+s*b*.247,1.395,b*.485)
    box(x,1.576,.124,.055,2.168,.06,hierro)
    panel(x,2.331,.202,.267,.35,cal)
    g.ring(x,2.344,.222,.082,.082,.019,carmin)
    g.line(x-.072,2.415,x+.072,2.272,.234,.02,carmin)
  }
}

function rombo(g,x,y,d,r,c){
  const {quad}=g
  const u=(j,k,a)=>[x+j*a,y+k*a,d]
  quad(u(0,-1,r),u(1,0,r),u(0,1,r),u(-1,0,r),c)
}

function dameroAroma(g,detalle){
  const {W,H,panel,box}=g
  const pardo=0x624238,oro=0xe9b976,azul=0x282c39,mostaza=0xc9914b
  const b=W*.354,e=.652,d=.761
  if(!detalle){
    panel(W*.498,1.693,.018,W*.996,3.186,0x88483a,'azulejos')
    box(W*.323,(H+3.308)/2,.106,W*.646,H-3.308,.214,mostaza)
    box(W-b/2,(H+3.953)/2,.352,b,H-2.65,.705,0xd39c4f)
    box(W*.323,H-.049,.215,W*.646,.112,.473,0xe1c49b)
    box(W-b/2,H+.664,.416,b,.103,.89,0xe1c49b)
    box(W*.323,3.262,.131,W*.646,.059,.376,cal)
    box(W-b/2,3.289,.359,b,.224,.793,0xeae0cf)
    panel(W*.245,1.67,.035,W*.488,3.188,pardo)
    for(let j=0;j<11;j++)for(let i=j%2;i<17;i+=2)panel(W*.488*(i+.5)/17, .074+(j+.5)*.288,.044,W*.488/17,.288,oro)
    for(const [a,y,b,v] of [[.09,3.842,.298,0],[.241,3.842,.298,0],[.389,3.842,.298,0],[.543,3.842,.298,0],
      [.09,6.346,.298,0],[.241,6.346,.298,0],[.389,6.346,.298,0],[.543,6.346,.298,0],
      [.825,3.977,.371,1],[.75,6.81,.346,1],[.884,6.81,.346,1]]){
      const z=v?d:.261,r=1.24*b
      rombo(g,W*a,y,z,r+.043,cal)
      rombo(g,W*a,y,z+.011,r,oro)
      for(const s of lados)rombo(g,W*a,y+r*.5*s,z+.019,r*.5,pardo)
    }
  }else{
    const x=W*.691
    box(x,5.48,1.41,.048,.062,1.499,hierro)
    box(x,4.879,1.432,.094,.919,1.388,0x44493f)
    for(const s of lados){
      const f=g.plano(x,2.062,x,.784)
      f.panel(.639,4.881,s*.065,1.282,.839,0xeee6cb)
      f.ring(.356,5.041,s*.076,0,0,.152,0xc09e4a)
      f.line(.121,5.028,.552,4.791,s*.081,.063,0x6d977f)
      f.line(.334,4.598,.345,5.103,s*.083,.079,0x34566e)
      for(let j=0;j<3;j++)f.panel(.855,5.097-j*.195,s*.082,.662,.042+j%2*.049,0x797a6e)
    }
    g.line(W*.714,1.592,W*.943,3.123,.138,.031,pardo)
    g.line(W*.714,3.123,W*.943,1.592,.138,.031,pardo)
  }
  for(const [a,b] of [[.095,.097],[.333,.273],[.831,.17]]){
    const v=a>e?d:.276
    for(let j=0;j<2;j++){
      const y=(a>e?5.426:5.123)+j*2.377
      ventana(g,detalle,W*a,y,W*b,1.154,azul,'visillo',v,b>.18?4:2)
      if(detalle)g.frame(W*a,y,v+.087,b*W+.091,1.232,cal,.052,.055)
    }
    if(a<e){
      ventana(g,detalle,W*a,2.648,W*b,1.116,pardo,'visillo',.068,b>.18?4:2)
      if(detalle){
        g.grille(W*a,2.629,.178,W*b,1.141,.596,carmin)
        g.railing(W*a,2.055,.183,W*b,1.171,0x583331)
      }
    }
  }
  vano(g,detalle,W*.574,1.073,3.011,0x563428,'madera',0x817c94)
  vano(g,detalle,W*.822,b*.883,3.018,pardo,'metal',0x984b3b)
  if(!detalle)panel(W*.574,1.306,.106,1.016,2.174,0x354559)
  else{
    for(const s of lados)for(let j=0;j<4;j++)g.frame(W*.574+s*.244,.526+j*.503,.173,.342,.351,0x495563,.042,.04)
    g.grille(W*.574,2.814,.143,1.019,.674,.29,pardo)
  }
}

function tapiaCoral(g,detalle){
  const {W,H,panel,box}=g
  const x=.173*W,b=.268*W
  if(!detalle){
    zocalo(g,.959,0xc99c68)
    panel(W*.963,1.491,.018,W*.074,2.849,0xc09866,'piedra')
    panel(.621*W,H-.483,.031,W*.758,.975,0xece0cb,'estuco')
    panel(.159*W,H/2,.026,W*.306,H,0xe2d5bc)
    panel(.616*W,1.072,.041,W*.633,.07,0xbfa483)
    panel(.616*W,1.878,.041,W*.632,.027,0x9b604d)
    panel(x,1.72,.053,b+.067,3.153,0x742f24)
    panel(x,1.71,.062,b,3.018,0xebddcf,'metal')
    box(x,3.609,-.116,b+.743,.104,1.391,0xb16955,-.239)
    g.band(H-.027,.069,.17,0xe2c9a6)
  }else{
    for(let i=0;i<=26;i++){
      const a=x+b*(i/26-.5)
      const h=i%2?.924:3.032
      box(a,3.224-h/2,.117,.047,h,.048,carmin)
      if(i%2)box(a,.741,.109,.047,1.147,.051,carmin)
    }
    for(let j=0;j<22;j++)box(x+(b+.68)*(j/21-.5),3.619,-.116,.071,.123,1.431,0xcd9076,-.237)
    for(const y of [1.327,1.734,2.338])panel(x,y,.142,b,.024,carmin)
    box(W*.36,2.046,.083,.285,.346,.118,0x61574c)
    box(W*.36,2.07,.152,.182,.199,.069,0xc5cec3)
    for(const [l,r] of [[.406,.514],[.539,.691],[.779,.852]])garabato(g,l*W,r*W,1.367,0x745139,.046)
  }
}

function miradorAroma(g,detalle){
  const {W,H,box,panel}=g
  const b=W*.337,c=W*.751
  const frente=[[0,.347],[b,.352],[b,.681],[c,1.023],[W,.639]]
  if(!detalle){
    zocalo(g,3.008,0x7d7160,'azulejos')
    box(W/2,(H+3.219)*.5,.179,W,H-3.213,.317,0x975535)
    g.band(H-.051,.131,.908,0x9b775a)
  }
  vano(g,detalle,W*.192,1.099,2.722,0x6c4937)
  vano(g,detalle,W*.704,W*.483,2.762,0x754b39,'porton',0xaf9688)
  for(let i=1;i<frente.length;i++){
    const a=frente[i-1],z=frente[i]
    const g1=g.plano(...a,...z),w=g1.W
    if(!detalle){
      g1.panel(w/2,(H+3.108)/2,.027,w,H-3.108,0xe7c0a3,'ladrillo')
      for(const y of [3.175,6.372,9.358])g1.box(w/2,y,-.245,w,.174,.625,0x92816f)
      for(const y of [3.107,H])g.quad([a[0],y,0],[z[0],y,0],[z[0],y,z[1]],[a[0],y,a[1]],cemento)
    }
    for(let j=0;j<2;j++){
      const y=4.986+j*2.92,h=1.751-j*.38
      const u=i===1?.838:.976
      if(!detalle){
        g1.panel(w/2,y,.041,u*w,h,hierro)
        g1.panel(w/2,y,.057,u*w-.056,h-.091,j?0x938ca1:0xecd7b8,j?'espejo':'cortina')
      }else{
        const n=Math.ceil(w/.766)
        for(let k=0;k<=n;k++)g1.box(w*(.5+u*(k/n-.5)),y,.074,.05,h,.067,hierro)
        g1.panel(w/2,y+h*.28,.088,w*u,.052,hierro)
      }
    }
  }
  if(detalle)for(const j of lados){
    box(W*.358+j*.198,1.965,.091,.317,.351,.125,0xccbeb1)
    g.ring(W*.358+j*.198,1.999,.165,0,0,.071,hierro)
  }
}

export const aromaEste={guincheAroma,ripioAroma,solAroma,dameroAroma,tapiaCoral,miradorAroma}
