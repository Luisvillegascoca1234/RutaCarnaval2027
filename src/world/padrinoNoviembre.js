import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, tejado } from './potosiCasas'
import { saliente } from './rodriguezPiezas'

const tiza=0xe0d2bb, guinda=0x883f42, acero=0x8d9093, gris=0xaba598
const nogal=0x5d3c33, piedra=0xbfab94, cobre=0x7e5042, cornisa=0xe7dfd4

function rejaAros(g,x,b){
  const f=0x703d38
  for(let j=0;j<=6;j++)g.panel(x+b*(j/6-.5),2.54,.211,.023,2.984,f)
  for(const y of [1.13,1.436,2.082,2.26,3.143,3.587,3.929]){
    g.box(x,y,.222,b,.03,.027,f)
  }
  for(const y of [1.62,2.839,3.357]){
    for(let i=0;i<3;i++)g.ring(x+b*(i-1)/3,y,.228,b/6-.018,.132,.016,f,9)
  }
}

function cartelPadrino(g,x){
  saliente(g,x,4.012,1.781,1.024,0x262e35,cara=>{
    const a=cara.W*.597,y=4.129
    cara.panel(cara.W*.497,3.71,.022,cara.W*.978,.346,0xd0bd56)
    cara.panel(cara.W*.217,4.179,.028,.506,.602,0x97826e,'afiches')
    cara.panel(cara.W*.767,3.751,.034,.427,.26,0x547e9d,'celulares')
    cara.label('El',a-.347,y+.211,.038,.212,.179,cal)
    cara.label('Padrino',a+.012,y-.046,.039,1.027,.277,cal)
    for(const s of lados)cara.line(a+.104*s,y+.244,a+.232*s,y+.286,.044,.046,cal)
    cara.panel(a+.027,y+.264,.046,.472,.035,cal)
    cara.panel(a+.193,y+.162,.047,.026,.196,cal)
  })
}

// Las tres bandas sobre los vanos y los dentículos de la cornisa
// mantienen la separación irregular entre los grupos de ventanas.
function elPadrino(g,detalle){
  const {W,H,box,panel,band}=g
  const ejes=[.069,.185,.294,.402,.546,.653,.76,.914]
  const b=W*.076
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,g.p.color,'estuco',3.737,3.47)
    zocalo(g,.921,0x93484b,'cemento',.021)
    for(const y of [.421,.749,1.033])panel(W/2,y,.028,W,.026,tiza)
    for(let i=0;i<3;i++){
      for(let a=i%2?.189:.671;a<W;a+=1.136)panel(a,.275+i*.314,.031,.023,.294,tiza)
    }
    for(const [y,h,d,c] of [[H-.108,.217,.22,cornisa],[H-.703,.131,.464,tiza],
      [H-.812,.118,.559,cal],[H-.914,.124,.435,cornisa],[H-1.03,.134,.289,tiza],
      [H-1.439,.111,.223,cornisa],[H-1.541,.083,.187,cal]]){
      band(y,h,d,c)
    }
    for(const [f,w] of [[.068,.129],[.294,.362],[.652,.362],[.91,.154]]){
      box(W*f,4.429,.154,W*w,.117,.304,cornisa)
      box(W*f,4.513,.201,W*w+.102,.081,.379,cal)
    }
  }else{
    cartelPadrino(g,W*.849)
    for(let x=.088;x<W;x+=.149)box(x,H-1.08,.318,.083,.114,.082,cal)
    const x=.472*W
    box(x,6.166,.24,.059,3.924,.074,0x70695f)
    g.line(x,4.142,x+.172,4.322,.29,.064,hierro)
    g.ring(x+.109,4.321,.293,0,0,.06,acero)
    garabato(g,.828*W,.875*W,1.562,tiza,.042)
  }
  for(const [i,f] of ejes.entries()){
    const x=f*W,w=i===0||i===7?b*.91:b
    ventana(g,detalle,x,6.193,w,1.976,cal,'cortina',.042,2)
    if(i===0||i===7){
      puertaVieja(g,detalle,x,w+.207,3.937,guinda,.061,3)
    }else if(i===2){
      vano(g,detalle,x,w,3.495,guinda,'cortinaMetal',0xb74944)
      if(!detalle)panel(x,3.822,.064,w,.366,0x462e2a,'cristal')
    }else{
      ventana(g,detalle,x,2.481,w,2.832,cornisa,'cortina',.051,2)
      if(detalle)rejaAros(g,x,w)
    }
    if(!detalle){
      for(const s of lados){
        const a=x+s*(w/2+.101)
        box(a,2.624,.093,.209,3.104,.187,g.p.color)
        box(a,6.23,.081,.187,2.071,.173,g.p.color)
        box(a,4.211,.178,.201,.236,.166,cal)
        box(a,4.137,.198,.227,.071,.19,tiza)
      }
      box(x,7.31,.139,w+.348,.218,.265,g.p.color)
      box(x,7.282,.171,.226,.266,.182,cal)
      box(x,5.141,.137,w+.131,.093,.219,tiza)
    }
  }
  if(detalle){
    const x=.76*W
    for(const s of lados){
      const a=x+.121*s
      g.quad([a-.142,5.193,.079],[a+.143,5.191,.081],[a+.189,5.052,.61],[a-.091,5.021,.496],
        s<0?0xb63431:cal)
    }
    g.ring(.914*W,3.713,.194,.15,.053,.027,0xb59961)
  }
}

// Los primeros paños de ladrillo vuelan sobre los cuatro medidores,
// dos cortinas de chapa y la ventana pegada a la casona.
function ladrilloPadrino(g,detalle){
  const {W,H,panel,box}=g
  const d=.664,base=3.475,alto=(H-base)/3
  if(!detalle){
    g.mosaico(W/2,1.764,.018,W,3.399,0xe9dbc0,'azulejos',2.354,2.362)
    g.band(2.169,.076,.043,0x674737)
    box(W/2,(base+H)/2,d/2,W,H-base,d,0xaa6d55)
    g.mosaico(W/2,(base+H)/2,d+.012,W,H-base,0xdb9680,'ladrillo',2.351,1.505)
    for(const f of [.021,.5,.981])box(f*W,(base+H)/2,d+.039,.231,H-base,.082,0xb19e8b)
    for(let i=0;i<4;i++)g.band(base+i*alto-.057,.156,d+.097,0xb2a698)
    for(let i=0;i<9;i++)box(.073+i*.053,1.623-i*.151,.047,.131,2.852-i*.253,.144,0xad9074)
  }else{
    box(.164*W,5.601,.811,.08,4.444,.092,0xcfcdc4)
    box(.164*W,3.343,.437,.092,.092,.806,0xcac8bf)
    g.line(.164*W,3.376,.077*W,2.881,.094,.079,0xcac8bf)
    for(let i=0;i<4;i++)cajaLuz(g,.618+i*.384,1.949,.096)
  }
  for(const f of [.362,.601])vano(g,detalle,W*f,1.704,2.762,0x6b6e74,'cortinaMetal',acero,.061)
  ventana(g,detalle,.842*W,2.156,1.267,1.391,hierro,'cristal',.051,2)
  if(detalle)rejas(g,.842*W,2.156,.134,1.233,1.366,hierro)
  for(let k=0;k<3;k++)for(const f of [.259,.743]){
    const y=base+(k+.496)*alto,x=W*f,w=.349*W
    ventana(g,detalle,x,y,w,2.026,hierro,'cortina',d+.064,5)
    if(detalle)panel(x,y+.513,d+.157,w,.066,hierro)
  }
}

function puertasDePlomo(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.007,W,H,g.p.color,'estuco',3.393,3.241)
    g.band(3.627,1.886,.02,cal)
    g.band(.457,.094,.093,piedra)
    g.band(.341,.161,.065,gris)
    g.band(H-.151,.227,.381,0xc3ae8e)
    g.band(H-.33,.107,.246,0xb29e7d)
  }else{
    cajaLuz(g,W*.559,1.479)
    garabato(g,W*.067,W*.267,1.132,0x598188,.052)
    box(.247,H-.106,.377,.081,.386,.779,0x6c5144)
    for(let i=0;i<2;i++){
      const x=.956+1.121*i
      g.line(x,4.633,x+.346,4.711,.213,.044,0x67584d)
      box(x+.367,4.741,.229,.103,.132,.134,0x806d56)
    }
    for(let j=0;j<3;j++)g.line(.11,4.451+j*.066,W-.01,4.161+j*.104,.136,.018,hierro)
  }
  for(const f of [.391,.861]){
    const x=f*W, ancho=f>.6?1.319:1.458,h=f>.6?2.369:2.929
    vano(g,detalle,x,ancho,h,0xb3aaa0,'cemento',0xc9cfd1,.046)
    ventana(g,detalle,x,5.96,1.182,1.639,cal,'cristal',.036,3)
    if(detalle){
      box(x,.158+h/2,.096,.043,h,.058,0x8e918e)
      for(const s of lados)for(let j=0;j<4;j++){
        g.frame(x+s*ancho*.243,.434+j*h*.227,.134,ancho*.393,h*.173,acero,.032,.053)
      }
      if(f<.6)g.panel(x,h-.093,.141,ancho-.061,.419,0x4b5554,'cristal')
      g.panel(x,5.796,.115,1.17,.041,cal)
    }
  }
}

function tejaFrenteFlamingo(g,detalle){
  const {W,H,box,panel}=g
  tejado(g,detalle,{d:.634,alto:1.972,fondo:4.239,tono:0xb37958,cano:0x99917e})
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,g.p.color,'estuco',2.892,2.54)
    zocalo(g,.471,0x9e8b77,'piedra',.025)
    g.band(.634,.129,.174,0xd2bf9e)
    g.band(H-.193,.233,.457,0xe0d3b5)
  }else{
    garabato(g,.207*W,.344*W,1.654,0x813a33,.053)
    garabato(g,.237*W,.366*W,1.248,0x786e65,.054)
    for(let j=0;j<5;j++)garabato(g,.838*W,.937*W,1.255+j*.21,0x504239,.055)
  }
  for(const f of [.119,.458,.626,.764]){
    const x=W*f,b=f===.626?1.092:1.157
    if(f===.626){
      ventana(g,detalle,x,1.825,b,1.814,nogal,'cortina',.054,2)
      if(detalle)rejas(g,x,1.825,.211,b,1.937,0x853432)
    }else{
      vano(g,detalle,x,b,2.806,cobre,'madera',f===.119?nogal:0x865344,.195)
      if(detalle)for(let j=0;j<3;j++)panel(x,.918+j*.66,.223,b,.068,cobre)
    }
    if(!detalle){
      for(const s of lados)box(x+s*(b*.5+.131),1.648,.179,.246,2.956,.36,tiza)
      box(x,3.167,.193,b+.57,.307,.378,cal)
      box(x,3.345,.196,b+.74,.071,.462,tiza)
    }
  }
}

export const padrinoNoviembre={
  elPadrino, ladrilloPadrino, puertasDePlomo, tejaFrenteFlamingo,
}
