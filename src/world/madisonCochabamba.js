import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { letrasVerticales } from './potosiCasas'
import { losasOchava } from './losasOchava'

const azul=0x254575, celeste=0x436296, verde=0x619781, amarillo=0xf2c96e
const rojo=0xbf4931, vino=0x843730, castano=0x55362e, papel=0xf7e9cd, metal=0xb0aa9e

// Dos placas cruzadas junto a los semáforos. La posición del soporte
// se comparte con la colisión, para poder pasar por detrás del poste.
function nombresDelCruce(g,detalle){
  const [x,d]=g.p.posteRotulos
  if(!detalle)g.round(x,.083,3.581,d,.049,metal)
  for(const s of lados){
    const y=s===1?3.214:2.699
    const t=g.plano(x-.611,d-.633*s,x+.611,d+.633*s)
    const c=t.W/2
    if(!detalle){
      t.box(c,y,0,t.W,.564,.068,metal)
      continue
    }
    const a=c-.42*s, b=c+.423*s
    t.panel(c,y,.044,t.W-.024,.545,azul)
    t.panel(c,y+.191,.053,t.W-.024,.161,cal)
    t.label('estoy con',c-.094,y+.19,.067,.548,.078,azul)
    t.label('tigo',c+.411,y+.19,.067,.312,.115,azul)
    t.label(s===1?'6 de Octubre':'Cochabamba',a,y-.018,.065,.821,.096,cal)
    t.label(s===1?'5609 - 5699':'404 - 480',a,y-.187,.068,.611,.072,cal)
    t.box(b+.016*s,y-.082,.079,.503,.063,.022,cal)
    t.quad([b-.104*s,y+.047,.091],[b-.302*s,y-.081,.091],
      [b-.109*s,y-.209,.091],[b-.109*s,y-.209,.091],cal)
    t.box(c,y,.078,.041,.539,.037,metal)
  }
}

function puertaMadison(g,detalle){
  const {W,panel,label,box}=g
  const x=W*.479
  nombresDelCruce(g,detalle)
  puertaVieja(g,detalle,x,1.722,2.714,0x582c25,.098,4)
  if(!detalle){
    panel(W/2,1.959,.021,W,3.919,rojo)
    for(const f of [.049,.955])panel(f*W,5.103,.041,.093*W,2.441,verde)
    panel(W/2,6.335,.041,W,.282,verde)
    box(x,3.367,.121,2.164,.989,.163,vino)
    box(x,2.842,.268,2.342,.079,.542,cal,.187)
    return
  }
  letrasVerticales(g,'MADISON',.111*W,2.026,.069,3.213,.391,cal)
  label('GRUPO',x+.462,3.692,.219,.603,.099,papel)
  label('MILCAR',x+.527,3.533,.226,.768,.163,papel)
  panel(x+.329,3.203,.216,1.374,.422,0xe9cdc0,'libros')
  label('SEÑOR DE VERA CRUZ',x+.257,2.98,.227,1.269,.081,cal)
  g.ring(x-.619,3.508,.218,.001,.001,.245,amarillo,21)
  for(const s of lados)g.ring(x-.627+s*.082,3.532,.232,0,0,.028,castano)
  g.line(x-.737,3.433,x-.553,3.398,.24,.033,castano)
  for(const [j,c] of [azul,verde,celeste].entries()){
    const u=W-.598+j*.124
    g.line(u,.432,u+.291,2.979,.079,.117,c)
    g.line(u,.433,u+.292,2.977,.083,.019,papel)
  }
}

function ladoSeis(g,detalle){
  const {W,panel,label,box}=g
  const x=W*.636
  if(!detalle){
    panel(x,2.077,.024,.725*W,3.864,0xcf5137,'estuco')
    panel(x,1.403,.074,1.973,1.609,0xda5f41)
    panel(x,1.417,.09,1.387,.912,0xabc6af,'libros')
    panel(x,.591,.086,1.963,.542,0x9ca655)
    box(x,2.278,.111,2.236,.139,.229,vino)
    return
  }
  for(const [j,s] of ['PAPELES FINOS','LÍNEA ESCOLAR','MATERIAL DE ESCRITORIO'].entries())
    label(s,x,3.377-.267*j,.049,2.123,.176,cal)
  g.lamp(W*.463,3.711,.691)
  for(const f of [.191,.312])box(f*W,1.701,.074,.053,3.353,.082,castano)
  panel(W*.172,1.744,.061,.769,2.292,0xb1ac8e,'cortinaMetal')
  panel(W*.173,1.006,.081,.743,.811,0xb7a47f,'libros')
}

function ladoCochabamba(g,detalle){
  const {W,box,panel,label}=g
  const a=W*.154,b=W*.506,c=W*.846
  if(!detalle){
    zocalo(g,.712,0x8f7f6b)
    g.mosaico(.687*W,2.302,.016,W*.626,2.911,0xc4b69f,'estuco',2.46,2.11)
    panel(a,2.779,.039,W*.309,2.081,rojo)
    panel(a,1.328,.047,1.951,1.739,0x94a346,'cortinaMetal')
    panel(a,1.25,.072,1.918,1.58,0x99b75e,'madera')
    for(let i=0;i<5;i++)panel(a+.391*i-.763,1.076,.097,.361,1.066+i*.158,0xc8c6b6,'madera')
    panel(b,1.593,.066,2.509,2.922,0x583734,'madera')
    panel(c,1.651,.066,2.417,3.069,0x624636,'madera')
    panel(b,3.374,.048,3.326,.828,vino)
    panel(b,3.373,.063,3.232,.718,0xc1bca3)
  }else{
    label('MADISON',a,3.489,.075,3.239,.403,cal)
    label('EN LA ESCUELA',a,3.023,.073,3.005,.257,papel)
    label('Y LA OFICINA',a,2.643,.071,2.833,.259,papel)
    label('MINOLCOPY',b,3.373,.083,2.947,.368,0x365c84)
    g.ring(b-.422,3.169,.13,.005,.005,.219,azul,17)
    label('tigo',b-.417,3.171,.146,.375,.134,cal)
    garabato(g,.656*W,.748*W,1.178,0xa55336,.083)
    panel(b+.653,1.895,.118,.441,.761,cal,'afiches')
    panel(c,2.913,.079,2.316,.266,0x866858,'cristal')
    for(const s of lados)letrasVerticales(g,'FOTOCOPIAS',c+s*1.012,1.642,.155,1.96,.176,0xaad681)
    box(.693*W,3.407,.069,.054,.972,.118,0xb99641)
    g.ring(.696*W,2.948,.133,.042,.004,.103,hierro)
    label('486',.696*W,2.948,.149,.189,.077,amarillo)
  }
  for(const x of [b-.499,c+.314]){
    if(!detalle)panel(x,1.461,.101,1.088,2.649,0xbab19b,'libros')
    else for(const s of lados)box(x+s*.566,1.487,.153,.073,2.718,.136,castano)
  }
}

function madisonCochabamba(g,detalle){
  const {W,H,p,box}=g
  const giro=p.ochava,seis=p.calle==='6 DE OCTUBRE'
  const perfil=losasOchava(g,!seis||giro,seis||giro,.415)
  if(!detalle){
    perfil.losa(3.986,.102,.119,0xac9a86,0)
    perfil.losa(7.261,.091,.095,0xb9a389,0)
    perfil.losa(H-.103,.247,.097,0x827560,0)
    perfil.losa(H,.393,.11,0xc2ad91,0)
  }
  const n=giro||seis?1:3
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    for(const [y,w,h] of [[4.998,.561,1.737],[8.814,.724,1.575]]){
      ventana(g,detalle,x,y,W*w/n,h,castano,'visillo',.048,4)
      if(!detalle)box(x,y-h*.5-.098,.18,W*w/n+.293,.142,.307,0xe0d2bc)
    }
  }
  if(giro)puertaMadison(g,detalle)
  else if(seis)ladoSeis(g,detalle)
  else ladoCochabamba(g,detalle)
}

export const esquinaDeLosPapeles={madisonCochabamba}
