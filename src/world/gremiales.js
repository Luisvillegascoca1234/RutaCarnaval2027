import { cal, blanco, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { saliente } from './rodriguezPiezas'
import { mural } from './trajesLaPaz'

const coral=0xb95743, azul=0x263c63, piedra=0x9d8777, nogal=0x69352a, verde=0x496455

function revoqueBordados(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.011,W,H,0xc6b39a,'estuco',4.479,H)
    zocalo(g,.607,0xb3a58e,'piedra',.019)
    g.band(H-.071,.125,.212,0x8e6d4f)
    g.band(3.734,.068,.119,0xac9678)
  }
  for(const [i,f] of [.113,.364,.627,.871].entries()) {
    const x=W*f
    if(i===3) {
      vano(g,detalle,x,1.341,2.626,verde,'ropa',0x837469)
      if(detalle)for(const s of lados) {
        const u=x+.845*s
        panel(u,1.565,.082,.312,2.619,cal)
        for(const [j,l] of [...'BORDADOS'].entries())g.label(l,u,2.693-.32*j,.098,.207,.242,j%2?verde:0xc47936)
      }
    }else puertaVieja(g,detalle,x,1.389,i<2?2.964:2.65,[0x573b2d,0x903c2a,verde][i])
    if(!detalle){
      box(x,i<2?3.283:3.083,.086,1.794,.093,.195,0xe0c9ad)
      if(i<2)g.frame(x,1.674,.135,1.561,3.122,0xe0d0b7,.108,.113)
    }else if(i===1){
      panel(x,3.161,.17,1.029,.631,cal)
      mural(g,x,3.167,.178,.546,azul)
    }
  }
  if(detalle)saliente(g,.047*W,3.56,1.016,.675,cal,t=>t.label('BORDADOS',t.W/2,3.57,.014,.917,.151,azul))
}

function milenium(g,detalle) {
  const {W,H,panel,box,label}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.014,W,H,0xe4b275,'piedra',2.356,1.248)
    g.band(.403,.562,.052,0x754337)
    g.band(H-.132,.188,.31,0xd1ae8d)
    box(W*.421,3.366,.261,1.828,.146,.654,piedra)
  }
  for(const [x,b] of [[.165,3.463],[.442,1.772],[.679,1.781],[.876,1.49]])
    ventana(g,detalle,W*x,5.001,b,1.548,0x9c6740,'cortina',.051,b>2?5:3)
  vano(g,detalle,W*.176,W*.298,2.921,0x674433,'porton',0x685047)
  puertaVieja(g,detalle,W*.428,1.39,3.116,0x9e6539,.054,4)
  ventana(g,detalle,W*.674,1.977,1.813,1.539,nogal,'visillo',.058,3)
  vano(g,detalle,W*.907,1.449,2.902,nogal,'madera',0xa14c38)
  if(!detalle)return
  rejas(g,W*.674,1.969,.186,1.829,1.534,hierro)
  label('CENTRO SOCIAL MILENIUM 2000',W*.18,3.228,.126,.339*W,.273,azul)
  panel(W*.176,1.448,.147,W*.29,1.182,0x492f25)
  label('HUARI',W*.156,1.534,.153,W*.203,.439,0xd9643a)
  for(let i=0;i<3;i++){
    const b=.621-i*.121,x=W*.285,y=1.428
    for(const s of lados)g.line(x+s*b/2,y,x,y+b/2,.157,.025,0xdbb456)
    for(const s of lados)g.line(x+s*b/2,y,x,y-b/2,.157,.025,0xdbb456)
  }
}

function saludGremial(g,detalle) {
  const {W,H,p,box,panel,label}=g
  const d=.913, marco=0x463e36
  if(!detalle) {
    g.band(.264,.287,.154,0x357769)
    for(const [f,b,y,h,z] of [[.151,.289,3.63,H-3.63,.563],[.457,.322,3.56,H-3.56,d],
      [.291,.071,.148,H-.041,.626],[.683,.097,.158,H-.026,.496],[.944,.112,.149,H-.083,.286]]){
      box(f*W,y+h/2,z/2,b*W,h,z,p.color)
      box(f*W,y+h-.046,z/2,b*W+.076,.143,z+.21,0x88c8ab)
    }
    box(W*.456,6.668,.519,.331*W,.29,1.04,0xd39886)
    for(let j=0;j<4;j++)box(W*.459,.219+.143*j,1.057-j*.264,.317*W,.164,2.194-j*.557,0x55504a)
  }
  for(const [f,b,z] of [[.158,.212,.602],[.464,.289,.931],[.806,.127,.051]]){
    const x=W*f
    for(let j=0;j<2;j++){
      const y=5.329+3.149*j,h=f<.27?1.905:f<.58?2.72:3.164
      vidrios(g,detalle,x,y,b*W,h,z,0x777e78,true,Math.round(b*W/1.018),marco)
      if(!detalle)box(x,y-h/2,z+.042,b*W,.081,.152,coral)
    }
    if(f===.464) {
      vidrios(g,detalle,x,2.167,1.923,2.939,.061,0x969b91,false,3,marco)
      if(detalle){
        box(x+.131,1.878,.197,.047,.619,.072,cal)
        panel(x-.398,1.799,.123,.623,.851,cal,'afiches')
      }
    }else {
      ventana(g,detalle,x,1.946,b*W,2.261,marco,'visillo',.041,4)
      if(detalle)rejas(g,x,1.96,.136,b*W,2.306,marco)
    }
  }
  if(!detalle)return
  const x=W*.458
  panel(x,4.648,1.016,.319*W,1.623,0x287f9e)
  g.frame(x,4.648,1.059,.318*W,1.626,blanco,.038,.081)
  label('CENTRO DE SALUD GREMIAL',x,5.107,1.07,.296*W,.277,0x792d4b)
  for(const [j,l] of ['MEDICINA GENERAL','ODONTOLOGÍA','ENFERMERÍA'].entries())
    label(l,x,4.71-j*.222,1.074,2.184,.148,cal)
  for(const [a,b] of [[.377,.117],[.117,.377]])panel(W*.348,4.457,1.072,a,b,0xed6359)
  panel(W*.801,5.644,.113,.124*W,1.613,cal,'afiches')
  panel(.692*W,2.749,.536,.326,.832,cal)
  for(const [j,l] of [...'MÉDICO'].entries())label(l,.692*W,3.044-j*.11,.543,.099,.091,coral)
}

// En la esquina el nervio rojo cruza de lado a lado el ventanal.
// La pieza que sale hacia Rodríguez también hace de marquesina.
function federacionOruro(g,detalle) {
  const {W,H,p,box,panel,band,label}=g
  const beige=0xe0c6a6, rojo=0xc7523c, vidrio=0x77605f
  if(!detalle) {
    zocalo(g,.533,piedra,'baldosa')
    box(W/2,(H+3.721)/2,.447,W,H-3.721,.894,beige)
    band(H-.068,.129,1.029,cal)
    band(3.193,.176,.296,rojo)
    band(3.791,.199,.941,beige)
  }
  if(p.ochava) {
    vidrios(g,detalle,W/2,5.93,W,3.768,.919,vidrio,true,5,hierro)
    vano(g,detalle,.465*W,.441*W,2.997,rojo,'abarrotes',0x909074)
    for(const f of [.114,.843]){
      ventana(g,detalle,W*f,1.978,.208*W,1.978,cal,'abarrotes')
      if(detalle)rejas(g,W*f,2.018,.191,.209*W,2.129,cal)
    }
    if(!detalle) {
      for(const s of lados)g.line(W*.49,H-.178,W*(.488+s*.489),5.319,.993,.253,rojo)
      band(4.112,.452,1.064,beige)
      box(W*.499,4.681,1.011,W,.082,.061,hierro)
    }else{
      g.railing(W/2,4.281,1.062,W,.689,hierro)
      panel(W*.478,2.959,.318,.51*W,.489,rojo)
      label('TIENDA',W*.478,2.964,.325,.443*W,.231,cal)
    }
    return
  }
  if(p.rodriguez) {
    if(!detalle) {
      box(.279*W,5.733,.671,.543*W,5.493,1.356,rojo)
      box(.279*W,3.148,.619,.559*W,.235,1.472,coral)
      box(.748*W,5.921,.534,.427*W,2.583,1.069,beige)
    }
    vidrios(g,detalle,W*.273,5.957,W*.313,3.998,1.387,0x775f53,true,4,hierro)
    vidrios(g,detalle,W*.791,7.523,.319*W,.774,1.074,0x776757,false,4,hierro)
    vano(g,detalle,.201*W,1.872,2.967,piedra,'madera',0x78503e)
    for(const f of [.519,.828]){
      ventana(g,detalle,W*f,1.977,W*.24,2.312,blanco,'abarrotes')
      if(detalle)rejas(g,W*f,1.977,.143,W*.246,2.241,blanco)
    }
    if(detalle){
      g.line(W*.819,5.408,W,5.319,1.091,.247,rojo)
      g.grille(W*.201,1.624,.181,1.933,2.862,.245,hierro)
    }
    return
  }
  if(!detalle){
    band(4.507,.212,.991,0xb29678)
    band(5.424,.116,1.081,rojo)
    band(7.425,.216,1.031,0xe7d1ae)
    for(const s of lados)box(W*(.5+.475*s),6.052,.489,W*.053,4.578,.989,beige)
  }
  vidrios(g,detalle,W/2,6.382,W*.894,1.783,.925,0x987064,true,12,0x453734)
  for(const [j,f] of [.094,.239,.368,.528,.682,.813,.941].entries()){
    const x=f*W,b=W*(j%2?.137:.093)
    if(j%2) {
      vano(g,detalle,x,b,3.064,cal,j===3?'telas':'cortinaMetal',0xa39b8c)
    } else {
      ventana(g,detalle,x,1.986,b,2.018,cal,'telas')
      if(detalle)rejas(g,x,1.986,.221,b,2.046,blanco)
    }
    if(!detalle)panel(x,3.49,.037,b,.409,0x6a6e62,'cristal')
  }
  if(!detalle)return
  label('FEDERACIÓN DEPARTAMENTAL DE TRABAJADORES',W/2,8.192,1.031,W*.948,.29,azul)
  label('GREMIALES · ORURO',W/2,7.829,1.036,W*.486,.258,azul)
  panel(.231*W,3.243,.345,2.633,.813,0x518b96)
  label('Salón de belleza',.232*W,3.396,.351,1.951,.173,cal)
  label('SILVIA',.232*W,3.067,.351,1.479,.277,cal)
}

function salonGremial(g,detalle) {
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.737,0x9e8979)
    g.band(H-.091,.239,.452,cal)
    g.band(5.329,.058,.097,0xbfaa86)
  }
  for(let j=0;j<5;j++) {
    const x=W*(.14+j*.185), b=1.587
    ventana(g,detalle,x,3.438,b,4.515,0x9aa4a0,'cortina',.067,2)
    if(detalle) {
      rejas(g,x,3.446,.202,b,4.513,0x6f3d32)
      for(let k=0;k<6;k++)box(x,1.641+k*.591,.212,b+.024,.049,.078,0x924a37)
    }else panel(x,3.466,.034,b+.343,4.907,0x83817c)
  }
  if(detalle)garabato(g,.253,1.819,1.784,0x746051)
}

export const gremiales={revoqueBordados,milenium,saludGremial,federacionOruro,salonGremial}
