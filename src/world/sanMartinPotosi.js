import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, guarda } from './potosiCasas'
import { lajas } from './rodriguezPiezas'

const verde=0x34585b, rojo=0xa33a36, azul=0x1f4384, sombra=0x373637, ladrillo=0x894e42

// Siluetas pintadas sobre la franja de la veterinaria.
function mascotas(g,x,y,d){
  for(const [i,c] of [0xc06435,0x49332b,0xaa613a,cal,0x473c33,0xc68b52].entries()){
    const a=x+(i-2.5)*.516
    const b=i===3?.257:.18, t=y+(i===3?.02:-.04)
    for(const s of lados){
      const u=a+s*b*.775
      if(i===0||i===3||i===4){
        g.quad([u-s*.123,t+.124,d],[u+s*.02,t+.24,d],[u+s*.031,t+.008,d],[u-s*.08,t-.02,d],c)
      }else g.ring(u,t+.018,d,0,.048,.101,0x6f4837,8)
    }
    g.ring(a,t,d+.006,0,0,b,c,10)
    g.ring(a,t-.077,d+.012,.012,.001,.094,0xe4d0ab,8)
    for(const s of lados)g.ring(a+s*b*.337,t+.026,d+.02,0,0,.026,hierro,6)
    g.ring(a,t-.047,d+.023,.008,.003,.027,hierro,7)
  }
}

function sanMartinVeterinaria(g,detalle){
  const {W,H,panel,box,label,band}=g
  const base=4.038,arranque=6.37,paso=(H-arranque-.287)/5
  if(!detalle){
    band(.51,.814,.036,0xbfa18c)
    band(base+.022,.206,.381,cal)
    band(H-.151,.207,.413,0xddc8a6)
    const bajo=g.plano(0,.335,W,.335)
    bajo.panel(W/2,(H+base)/2,0,W,H-base,0xeae2cd,'cemento')
    bajo.panel(W*.823,(H+arranque)/2,.029,W*.304,H-arranque,0xb46655,'estuco')
    bajo.panel(W/2,base+1.125,.064,W-.324,2.135,0xc7d8bd,'verde')
    for(const f of [.102,.321,.536,.752,.961])bajo.panel(f*W,base+1.061,.08,.046,2.055,verde)
    for(const f of [.013,.213,.687,.987])box(W*f,H/2+base/2,.275,.179,H-base,.476,0xbc8559)
    for(const f of [.035,.314,.667,.965]){
      box(W*f,1.786,.054,.258,3.121,.117,0xe5d5bc)
      for(const s of lados)panel(W*f+s*.156,1.779,.148,.051,3.12,ladrillo)
    }
    for(let i=0;i<5;i++)panel(W/2,.418+i*.571,.118,W,.051,ladrillo)
    box(W*.521,3.553,.288,W*.856,1.043,.459,0xeeba64)
  }
  for(let j=0;j<5;j++){
    const y=arranque+paso*(j+.5)
    for(const [f,b,h,m] of [[.123,.154,paso,verde],[.449,.396,1.632,rojo],[.835,.266,1.646,0xc9966e]]){
      const x=W*f
      if(!detalle){
        panel(x,y,.393,b*W+.121,h+.114,m)
        panel(x,y,.408,b*W,h,0xa9d6d1,'verde')
      }else{
        const n=f===.449?4:2
        for(let i=1;i<n;i++)panel(x+b*W*(i/n-.5),y,.419,.039,h,verde)
        if(f===.449)for(const s of lados)for(const t of lados)panel(x+b*W*s*.377,y+t*.281,.421,b*W*.242,.046,0x243e40)
      }
    }
  }
  if(!detalle){
    panel(W*.488,1.598,.155,W*.302,2.853,0x211f20)
    for(const s of lados){
      const x=W*(.491+s*.101)
      panel(x,1.584,.18,W*.103,2.751,0xe4dcc9,'metal')
    }
  }else{
    for(let i=0;i<4;i++){
      g.line(W*.545+i*.271,.206,W*.619+i*.19,1.53,.214,.042,0x998e79)
      g.line(W*.619+i*.19,1.53,W*.545+i*.271,2.912,.214,.043,0x998e79)
    }
    guarda(g,'VETERINARIA “SAN MARTÍN”',W*.533,3.858,.54,W*.677,.317,rojo,0xf1d3aa)
    label('ATENCIÓN PERMANENTE',W*.243,3.525,.543,2.601,.155,azul)
    label('PELUQUERÍA Y BAÑO',W*.819,3.505,.543,2.287,.135,azul)
    label('ACCESORIOS',W*.819,3.286,.543,1.726,.13,azul)
    mascotas(g,W*.543,3.313,.529)
    for(const [i,c] of [0x2b7048,rojo,azul,0xb03f3b].entries()){
      const x=W*.191+i*.353
      panel(x,3.244,.533,.315,.282,c)
      panel(x,3.244,.541,.081,.241,cal)
      panel(x,3.244,.541,.249,.081,cal)
    }
  }
  for(const x of [W*.179,W*.821]){
    const b=W*.232
    if(!detalle){
      panel(x,1.876,.142,b,1.962,0xe2cbc7,'abarrotes')
      box(x,.846,.164,b+.147,.116,.274,cal)
    }else{
      g.frame(x,1.874,.26,b,1.991,0xbba589,.066,.112)
      g.grille(x,1.877,.226,b,1.988,.332,0xb09c76)
    }
  }
}

function portonesTurquesa(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    zocalo(g,.911,0xb19772)
    band(H-.881,.106,.092,0xc5b69f)
    band(H-.093,.124,.251,0xdecebc)
    for(let i=0;i<5;i++)box(.13+(W-.26)*i/4,H-.466,.047,.156,.801,.091,0xd3bb9c)
    band(3.036,.105,.127,0x6e7a67)
  }else{
    lajas(g,0,W,.129,.873,.026,[0x886952,0x95785e,0xae896d,0x876c54],.506)
    garabato(g,W*.551,W*.794,1.461,0xb88774,.043)
    garabato(g,W*.584,W*.769,1.487,hierro,.046)
    cajaLuz(g,W*.961,1.667,.1)
  }
  vano(g,detalle,W*.158,W*.228,2.824,0x654236,'porton',0x86554b,.061)
  vano(g,detalle,W*.438,W*.151,2.551,0x814637,'cristal',0x673b30,.059)
  vano(g,detalle,W*.881,W*.151,2.486,0x333533,'ropa',0x83664b,.076)
  if(!detalle){
    panel(W*.439,3.041,.147,W*.167,.571,0xc7a78b,'afiches')
    box(W*.877,2.936,.108,W*.19,.249,.171,0xe3d9bd)
    return
  }
  g.grille(.439*W,1.405,.163,W*.145,2.466,.229,0xa85945)
  for(let i=0;i<6;i++)panel(W*(.367+i*.029),1.398,.176,.022,2.479,0xb86b54)
  for(let i=0;i<8;i++)panel(W*(.059+i*.028),2.817,.134,.021,.216,0xc7b788)
  panel(W*.159,2.756,.099,W*.226,.273,sombra)
  panel(W*.438,3.041,.153,W*.106,.453,0x283529)
  g.ring(.439*W,3.051,.162,.168,.165,.014,0xc6b888)
  g.label('P',.439*W,3.071,.174,.206,.226,cal)
}

function puertaBanderaPotosi(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    zocalo(g,.639,0x9b8b78,'cemento')
    band(H-.312,.212,.252,0xc3a882)
    band(H-.059,.1,.336,0xe0c4ac)
    band(H-.941,.126,.171,0x9f765c)
    box(W*.531,3.428,.465,W*.725,.204,.925,0xb9a58f)
    panel(W*.337,1.491,.055,1.358,2.718,0x633431,'madera')
    panel(W*.724,1.452,.055,1.134,2.609,0x6e5842,'madera')
    panel(W*.486,5.093,.08,1.364,2.319,0x6f3f2c,'madera')
    box(W*.537,4.875,.39,.043,3.179,.069,hierro)
    g.flag(W*.544,5.089,.474,.854,1.641,[rojo,0xf5c724,0x187942])
    return
  }
  for(let i=1;i<6;i++)panel(W*.337+(i-3)*.248,1.462,.157,.029,2.636,0x3f3021)
  g.grille(W*.724,1.477,.11,1.11,2.451,.258,0x847161)
  garabato(g,W*.49,W*.63,1.518,0x436379,.074)
  cajaLuz(g,W*.129,1.528,.102)
  for(let i=0;i<18;i++)g.ring(W*(i+.5)/18,H-.731,.053,.146,.126,.023,0xa48065,8)
  for(const s of lados)box(W*.486+s*.773,5.118,.088,.144,2.521,.214,0x9f795f)
}

export const sanMartinPotosi={sanMartinVeterinaria,portonesTurquesa,puertaBanderaPotosi}
