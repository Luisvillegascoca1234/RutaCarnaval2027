import { cajaLuz } from './potosiCasas'
import { cal, garabato, hierro, lados, vano, vino, zocalo } from './potosiNorteCasas'
import { cartelCurvo } from './rotulosMier'
import { cubiertaOchava } from './cubiertaOchava'

const plomo=0x897f73,ocre=0xcdba92,marfil=0xe9dcca,azul=0x233b65

// La arista corta de la manzana forma ángulos de 34° con Pagador y
// de 56° con Mier. Los dos faldones se encuentran sobre esa diagonal.
const cubierta={d:.389,alto:.921,avance:2.531,pendienteIzq:.3051,pendienteDer:.52735,fascia:marfil}

function letrasPuerta(g,x,b){
  const {label,panel}=g
  panel(x,1.23,.153,b,2.06,0x574944,'cristal')
  panel(x,1.229,.184,.071,2.086,marfil)
  for(const [k,lineas] of [
    ['IMPRESOS','RECIBOS','FACTURAS','REVISTAS','AFICHES'],
    ['LIBROS','TARJETAS','CALENDARIOS','SOBRES','VOLANTES'],
  ].entries()){
    const a=x+b*(k?.247:-.247)
    for(const [i,t] of lineas.entries())label(t,a,2.004-.142*i,.186,b*.381,.087,cal)
    panel(a,.955,.181,b*.462,.053,marfil)
  }
}

function puestoCerrado(g,x){
  const {box,panel}=g
  box(x,.93,.326,1.307,1.611,.556,0x195c8c)
  for(let i=0;i<15;i++)box(x+.086*(i-7),.943,.615,.043,1.589,.041,0x2372ac)
  for(const h of [.193,.936,1.742])box(x,h,.354,1.351,.048,.594,0x3e7ba1)
  box(x,1.791,.314,1.388,.059,.647,plomo)
  box(x,.949,.692,.071,.109,.038,ocre)
  panel(x-.169,1.423,.653,.244,.146,marfil,'afiches')
}

function modernaMier(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const corte=p.ochava
  cubiertaOchava(g,detalle,true,corte,0xa36448,plomo,
    corte?cubierta:{...cubierta,pendienteIzq:cubierta.pendienteDer})
  // La curva azul mira hacia Pagador. La segunda placa y las dos
  // puertas de la imprenta están sobre el paño largo de Adolfo Mier.
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xe9e2d5,'estuco',2.419,3.144)
    zocalo(g,.785,0x9b4d48,'baldosa',.021)
    for(let j=0;j<5;j++)panel(W/2,.896+j*.488,.029,W,.02,0xbfb4a3)
    band(H-.113,.189,.366,marfil)
    band(H-.282,.091,.236,cal)
  }
  if(corte){
    const x=W*.501
    vano(g,detalle,x,W*.801,2.724,plomo,'libros',0x8e7965,.059)
    cartelCurvo(g,detalle,x,3.822,W*1.416,.857,.994,azul,[
      ['INDUSTRIA GRÁFICA',.231,.836,.189,ocre],
      ['LA MODERNA',-.09,.951,.375,0xef6a48],
    ])
    if(!detalle)return
    panel(x,3.066,.116,W*.822,.317,marfil,'afiches')
    panel(x,2.583,.212,W*.811,.331,0x692d2a,'cortinaMetal')
    letrasPuerta(g,x,W*.784)
    return
  }
  const a=W*.339
  for(const [i,[f,b,m]] of [[.339,1.674,'libros'],[.763,1.863,'libros'],[.942,1.445,'cristal']].entries()){
    const u=W*f,c=i===2?cal:0x69362e
    vano(g,detalle,u,b,3.158,c,m,0xb9a698,.058)
    if(!detalle){
      panel(u,2.854,.094,b,.674,i?0x44362c:0x79372e)
      continue
    }
    panel(u,2.529,.168,b+.06,.074,c)
    for(let j=-4;j<=4;j++)panel(u+.102*b*j,2.895,.142,.032,.664,c)
  }
  if(!detalle){
    for(const [l,r] of [[0,a-.914],[a+.915,W*.763-1.017],[W*.763+1.018,W*.942-.803]]){
      box((l+r)/2,3.136,.076,r-l,.119,.149,marfil)
      box((l+r)/2,3.06,.062,r-l,.044,.122,cal)
    }
    box(a,3.722,.204,3.227,.998,.384,azul)
    return
  }
  panel(a,2.516,.147,1.641,.636,0x813936,'cortinaMetal')
  letrasPuerta(g,a,1.607)
  label('INDUSTRIA GRÁFICA',a,4.082,.411,2.276,.139,cal)
  label('LA MODERNA',a,3.828,.411,2.886,.299,0xefa273)
  label('DIVISIÓN OFFSET',a+.731,3.596,.412,1.262,.091,cal)
  for(const [i,t] of ['LIBROS    TARJETAS','INVITACIONES    REVISTAS'].entries())
    label(t,a-.888,3.521-.128*i,.418,1.23,.091,ocre)
  for(const x of [W*.018,W*.538,W*.865]){
    box(x,2.029,.103,.071,3.876,.089,plomo)
    box(x,4.071,.219,.082,.329,.349,plomo,.622)
  }
  garabato(g,2.09,a-1.049,1.234,hierro,.051)
  garabato(g,a+1.288,W*.637,1.083,0x665a56,.052)
  puestoCerrado(g,1.203)
  cajaLuz(g,W*.844,1.571,.083)
  const x=W*.681
  box(x,1.058,.346,.846,1.628,.088,vino)
  for(const s of lados)box(x+s*.388,.569,.281,.061,.929,.068,hierro)
  for(let i=0;i<3;i++)panel(x,1.612-.518*i,.397,.79,.46,cal,'afiches')
}

export const graficaModerna={modernaMier}
