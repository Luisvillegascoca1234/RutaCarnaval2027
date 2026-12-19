import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, lados, nogal, garabato, vano, zocalo } from './potosiNorteCasas'

const rojo=0xb5232e,azul=0x22548a,marfil=0xedd7ae,verde=0x248270

// Pagador, entre Montesinos y Caro. Las dos casas de adobe comparten
// cornisa y zócalo, pero la pintura del cibercafé llega hasta el cordón.
function amarillaPagador(g,detalle){
  const {W,H,band,box,panel,label,p}=g
  if(!detalle){
    zocalo(g,.739,0xa86045)
    band(.847,.106,.135,0x8d4c32)
    band(H-.107,.17,.296,0xe1c391)
    band(H-.274,.127,.17,marfil)
    band(H-.665,.134,.133,marfil)
    band(3.783,.106,.11,0xe3d4b4)
  }
  if(p.red){
    for(const s of lados){
      const x=W*(.5+.306*s)
      if(!detalle){
        panel(x,1.859,.028,W*.37,3.461,0x307ea1,'estuco')
        panel(x,1.943,.032,W*.367,1.169,0x306fa0)
        panel(x,.556,.049,W*.372,.835,0x265c81)
      }else{
        label('entel',x,2.037,.063,W*.322,.547,cal)
        label('INTERNET',x,1.438,.068,W*.244,.218,cal)
        garabato(g,x-W*.147,x+W*.171,.796,hierro,.072)
        panel(x,2.949,.054,W*.24,.523,0x626e78,'afiches')
      }
    }
    vano(g,detalle,W*.499,1.439,2.834,0x346556,'malla',0x738966)
    if(detalle){
      banderola(g,W*.353,3.906,'INTERNET','vino',true)
      banderola(g,W*.639,4.483,'FOTOCOPIAS','marino',true)
      for(const s of lados)box(W*.499+s*.824,1.585,.109,.171,2.94,.218,0x346751)
    }
    return
  }
  vano(g,detalle,W*.125,W*.196,2.799,0x6e4433,'porton',0x983e3c)
  vano(g,detalle,W*.344,1.424,2.736,nogal,'madera',0x8e6448)
  vano(g,detalle,W*.584,W*.201,2.628,0x714c3f,'cortinaMetal',0x805043)
  vano(g,detalle,W*.828,W*.181,2.621,0x754733,'ferreteria')
  if(!detalle){
    panel(W*.727,3.242,.074,W*.511,1.113,azul)
    panel(W*.727,3.609,.079,W*.508,.355,0x6eb4cf)
    panel(W*.332,3.238,.109,W*.221,.727,0x253755)
  }else{
    label('FERRETERÍA CONTINENTAL',W*.73,3.609,.096,W*.487,.239,0x283254)
    label('Nicholson',W*.676,3.055,.092,W*.323,.46,cal)
    label('INTERNET ÉXITO',W*.334,3.372,.129,W*.199,.245,cal)
    label('JUEGOS EN RED',W*.335,3.081,.129,W*.159,.165,0xe3bb57)
    for(const i of [0,1,2])g.line(W*.858+i*.213,2.891,W*.88+i*.213,3.307,.116,.067,0xc3d1ce)
  }
}

function maxiPagador(g,detalle){
  const {W,panel,box,band,label}=g
  const H=10.311,rosa=0xe09a94,salmon=0xc07571
  if(!detalle){
    band(3.641,.194,.523,marfil)
    band(6.887,.167,.51,marfil)
    box(.75*W,(H+6.892)/2,-3.17,W/2,H-6.892,6.34,salmon)
    box(.75*W,H-.047,.141,W/2+.087,.139,.454,marfil)
    box(.75*W,7.04,.094,W/2,.278,.364,rosa)
    for(let i=0;i<3;i++){
      const x=W*(i+.5)/3,c=[rojo,0x872c2a,0x284f73][i]
      panel(x,3.221,.211,W/3-.054,.799,c)
      if(i===2)panel(x,3.191,.218,W*.276,.514,rojo)
    }
    panel(W*.184,1.506,.072,W*.278,2.583,0xaca494,'metal')
    panel(W*.204,1.428,.102,W*.126,2.509,0x514c41,'cristal')
    panel(W*.922,1.532,.037,W*.141,2.644,0x285580)
  }else{
    g.ring(W/6,3.202,.223,W*.137,.298,.044,0xf1a249)
    label('Maxi',W/6,3.225,.231,W*.219,.463,cal)
    label('PRODUCTOS',W*.499,3.461,.22,W*.177,.122,cal)
    label('HOGAR',W*.5,3.133,.22,W*.273,.397,marfil)
    label('Dillmann',W*.831,3.196,.239,W*.239,.292,cal)
    box(W*.189,1.389,.181,.144,2.451,.114,0xbfc4be)
    box(W*.237,.148,.091,W*.284,.089,.214,0x7e6854)
  }
  vano(g,detalle,W*.401,1.08,2.566,nogal,'madera')
  vano(g,detalle,W*.592,W*.186,2.596,hierro,'cortinaMetal',0xe1e3d8)
  vano(g,detalle,W*.793,W*.167,2.49,azul,'abarrotes')
  for(const x of [.264,.745])ventana(g,detalle,W*x,5.139,W*.402,1.897,nogal,'visillo',.071,6)
  ventana(g,detalle,W*.749,8.679,W*.404,1.874,nogal,'visillo',.047,6)
}

function vergaraPagador(g,detalle){
  const {W,H,panel,box,band,label}=g
  const tinta=0x265758,cedro=0x724637
  if(!detalle){
    zocalo(g,3.304,0xb37360,'baldosa')
    band(3.552,.149,.293,0xb6a899)
    band(H-.223,.128,.18,0xcdc8ba)
    box(W/2,H-.104,.193,W*.48,1.486,.402,cal)
    g.arch(W/2,H+.602,.417,W*.244,.658,.087,0xbfad96,cal)
    box(W/2,H+.546,.184,W*.482,.104,.403,cal)
    for(const f of [.196,.814]){
      panel(W*f,3.032,.224,W*.337,.597,verde)
      panel(W*f,3.255,.237,W*.334,.092,0x8bc9bd)
    }
    panel(W*.501,1.443,.036,W*.206,2.661,0x513935,'cristal')
    box(W*.501,.156,.158,W*.216,.098,.316,0x785049)
  }else{
    for(const f of [.196,.814])label('TRAMONTINA',W*f,2.989,.253,W*.296,.264,cal)
    label('RESIDENCIAL',W/2,H+.684,.441,W*.331,.248,tinta)
    label('RV',W/2,H+.152,.447,.931,.433,tinta)
    label('VERGARA',W/2,H-.335,.447,W*.331,.304,cedro)
    g.ring(W/2,H+.156,.432,.524,.304,.037,0x998857)
    g.frame(W*.501,1.442,.164,W*.206,2.661,cedro,.114)
    const x=W*.347
    for(const s of lados){
      box(x,4.558+s*.482,.258,.061,.074,.515,hierro)
      const giro=-s*Math.PI/2
      label('RESIDENCIAL',x+s*.102,4.872,1.481,2.236,.274,cal,giro)
      label('VERGARA',x+s*.102,4.346,1.481,2.141,.419,cal,giro)
    }
    box(x,4.558,1.481,.164,1.262,2.498,cal)
    box(x,4.872,1.481,.184,.497,2.431,tinta)
    box(x,4.324,1.481,.184,.594,2.431,rojo)
  }
  for(const f of [.196,.814])vano(g,detalle,W*f,W*.272,2.468,cedro,'ferreteria')
  for(let i=0;i<3;i++)ventana(g,detalle,W*(i+.5)/3,5.312,W*.248,2.102,cedro,'visillo',.038,5)
}

function fabocePagador(g,detalle){
  const {W,H,panel,box,label,band}=g
  if(!detalle){
    zocalo(g,.745,0xbbab8f)
    band(H-.112,.127,.211,0xe2d9c2)
    box(W*.264,3.146,.144,W*.48,.813,.247,rojo)
    box(W*.264,2.757,.172,W*.482,.054,.271,0x851d1a)
    panel(W*.763,3.078,.058,W*.425,.225,0x948979)
  }else{
    label('faboce',W*.265,3.153,.287,W*.261,.457,cal)
    banderola(g,W*.127,4.06,'faboce','rojo',false,1.667)
    for(let i=0;i<3;i++)g.line(W*.105+i*.114,2.977,W*.09+i*.114,3.333,.284,.046,cal)
  }
  for(let i=0;i<4;i++){
    const x=W*(i+.5)/4
    ventana(g,detalle,x,4.975,W*.158,1.461,nogal,'visillo',.053,3)
    vano(g,detalle,x,W*(i===1?.158:.19),2.558,i<2?nogal:hierro,['cochera','ferreteria','cortinaMetal','cortinaMetal'][i],
      [0x925745,0xfdede1,0xe4ded2,0xc9c8c3][i])
  }
}

function universalPagador(g,detalle){
  const {W,H,box,panel,label}=g
  const ladrillo=0xb05e45
  if(!detalle){
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,(H+3.528)/2,.013,W/3,H-3.528,0xfadac9,'ladrillo')
    box(W*.261,(H+3.53)/2,.354,W*.522,H-3.529,.736,ladrillo)
    box(W*.959,(H+3.531)/2,.38,W*.081,H-3.53,.771,ladrillo)
    for(const y of [3.523,6.711,H-.081])g.band(y,.17,.794,ladrillo)
    panel(W*.231,3.119,.161,W*.436,.742,0xd1812a)
    panel(W*.629,3.151,.159,W*.337,.777,cal)
    panel(W*.636,2.158,.071,W*.266,.635,cal)
    toldo(g,W*.227,2.94,W*.423,0xe2892d,false,.953)
  }else{
    label('SURTEK',W*.226,3.253,.182,W*.327,.346,hierro)
    label('WORKSAFE',W*.226,2.951,.182,W*.244,.189,cal)
    label('SU TIENDA AMIGA',W*.227,2.559,.968,W*.363,.136,cal)
    label('FERRETERÍA UNIVERSAL',W*.63,3.261,.178,W*.321,.194,rojo)
    label('DESDE 1974',W*.63,2.968,.178,W*.207,.193,hierro)
    label('3M',W*.636,2.158,.101,W*.096,.461,rojo)
  }
  vano(g,detalle,W*.226,W*.363,2.506,nogal,'ferreteria')
  vano(g,detalle,W*.636,W*.269,2.593,hierro,'cortinaMetal',0xaaa59e)
  vano(g,detalle,W*.906,1.135,2.703,nogal,'madera')
  for(const y of [3.635,6.821]){
    ventana(g,detalle,W*.258,y+1.471,W*.424,2.017,cal,'cristal',.759,5)
    ventana(g,detalle,W*.715,y+1.225,W*.316,2.268,cal,'visillo',.062,3)
    if(detalle)g.railing(W*.72,y,.737,W*.396,.938,cal)
  }
}

function crecerPagador(g,detalle){
  const {W,H,box,panel,label,band}=g
  const pino=0x185d4e
  if(!detalle){
    zocalo(g,3.59,0xd0bba6)
    for(const y of [3.741,7.073,H-.18])band(y,.181,.375,0xd8d5c8)
    box(W*.487,3.498,.352,W*.951,1.059,.733,pino)
    panel(W*.486,3.027,.735,W*.937,.052,0xbcc879)
    panel(W*.415,1.579,.088,W*.26,2.764,cal,'oficina')
    box(W*.415,.155,.156,W*.285,.103,.305,0x8e8172)
    for(let i=0;i<4;i++)box(W*(i+.5)/4,7.279,.116,.151,6.536,.232,0xe0d9c7)
  }else{
    label('CRECER',W*.271,3.516,.747,W*.263,.492,cal)
    label('INSTITUCIÓN FINANCIERA',W*.696,3.685,.75,W*.394,.197,cal)
    label('DE DESARROLLO',W*.697,3.378,.75,W*.246,.191,cal)
    g.frame(W*.415,1.584,.191,W*.256,2.766,pino)
    box(W*.416,1.558,.135,.062,2.776,.067,pino)
    panel(W*.415,1.524,.191,W*.254,.203,pino)
    label('CRECER',W*.411,1.526,.207,.703,.116,cal)
    for(const y of [3.382,3.594])g.ring(W*.089,y,.753,.168,.176,.043,0xe5ba51)
  }
  for(const [f,b] of [[.136,.19],[.76,.342]])vano(g,detalle,W*f,W*b,2.652,0xcccbc0,'cortinaMetal',0xe8e5d9)
  for(const y of [5.537,8.854])for(let i=0;i<4;i++)for(const s of lados)
    ventana(g,detalle,W*((i+.5)/4+.061*s),y,W*.092,2.044,0x846f5b,'oficina',.094,1)
}

export const ferreteriasPagador={
  amarillaPagador,maxiPagador,vergaraPagador,fabocePagador,universalPagador,crecerPagador,
}
