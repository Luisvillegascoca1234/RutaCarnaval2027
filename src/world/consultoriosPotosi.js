import { balcon, ventana } from './carpinteria'
import { cal, garabato, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, colgante, letrasVerticales, tejado } from './potosiCasas'
import { cartelCurvo } from './rotulosMier'

const ocre=0xaf926a,azul=0x274a73,canela=0x8c5037,plomo=0xc4b599,granate=0x872d29,marfil=0xe4d6bc

// El patio entre la tintorería y la guardería es estrecho. El segundo
// piso avanza sobre las ventanas del fondo hasta la mitad del retiro.
function patioDiagonal(g,detalle){
  const {W,H,p,box,panel,band}=g
  const d=p.retiro,muro=g.plano(0,d,W,d)
  const b=W*.572,t=.624*W,c=0x563734
  if(!detalle){
    band(1.71,3.423,.21,0xc1b39b,d-.21)
    muro.mosaico(W/2,1.766,.015,W,3.318,0xd9ccbd,'cemento',3.421,2.551)
    for(const s of lados)box(s<0?.056:W-.056,3.763,d*.5,.108,7.524,d,0xa59b8f)
    box(W/2,H-1.527,.469,W,3.049,.937,0xd9c8b4)
    band(H-3.071,.154,1.039,marfil)
    band(H-.105,.191,1.014,plomo)
    muro.box(W/2,3.478,-.12,W+.033,.091,.738,0xc9c5b8,.094)
    muro.box(.151*W,2.946,.037,1.53,.331,.108,0x8f6e4e)
  }else{
    for(let i=.06;i<W;i+=.145)muro.box(i,3.507,-.109,.054,.064,.739,0xf6f2e6,.094)
    cajaLuz(muro,W*.284,1.643)
    for(const x of [W*.093,W*.251,W*.709]){
      g.line(x,H-2.919,x-.139,H+.155,1.134,.028,hierro)
    }
    for(let i=0;i<6;i++){
      const a=t-b/2+i*b/6
      muro.panel(a+b/12,1.41,.112,b/6-.056,2.422,0x734b41,'madera')
      muro.line(a+.019,i%2?.261:2.603,a+b/6-.021,i%2?2.603:.263,.143,.074,c)
    }
  }
  puertaVieja(muro,detalle,W*.146,1.247,2.528,c,.061)
  vano(muro,detalle,t,b,2.581,c,'madera',0x6c473a,.069)
  for(const [f,b,n] of [[.188,W*.254,3],[.632,W*.509,5]]){
    ventana(g,detalle,W*f,4.153,b,1.382,canela,'visillo',.052,n)
    ventana(g,detalle,W*f,6.656,b,1.319,nogal,'cristal',.982,n)
  }
  if(!detalle){
    panel(W*.189,4.704,.105,W*.252,.062,0x724836)
    box(W*.92,6.166,1.264,W*.169,.462,.706,plomo)
  }else{
    g.railing(W*.917,6.403,1.564,W*.162,.493,0x8c8c81)
  }
}

function sastreriasPotosi(g,detalle){
  const {W,H,box,panel,label,band}=g
  tejado(g,detalle,{metal:.244,d:.298,alto:.911})
  if(!detalle){
    zocalo(g,.562,0xa28a6c,'cemento')
    band(H-.178,.144,.256,0xd6ba91)
    band(3.871,.105,.093,0xb49c7e)
  }
  for(const [i,f] of [.131,.518,.853].entries()){
    const x=W*f
    ventana(g,detalle,x,5.596,i===1?1.693:1.184,2.207,nogal,'cristal',.037,2)
    balcon(g,detalle,x,4.323,i===1?2.157:1.593,0xb9a995,false,.451)
    if(detalle){
      for(const s of lados)g.box(x+s*(i===1?.914:.671),5.591,.075,.107,2.207,.211,ocre)
      for(let j=0;j<6;j++)g.ring(x+(j-2.5)*.228,4.848,.427,.042,.04,.024,0xa98e69)
    }
  }
  for(const [f,b,m] of [[.071,1.193,'ropa'],[.251,1.512,'madera'],[.525,2.292,'oficina'],[.856,1.416,'ropa']])
    vano(g,detalle,W*f,b,2.622,nogal,m,m==='madera'?0x994d3c:0xe6cfba,.066)
  const a=W*.521
  if(!detalle){
    box(a,3.313,.057,2.911,.989,.096,0x59889b)
    return
  }
  for(const s of lados){
    const f=g.plano(a+(s-1)*.724,s<0?.113:.593,a+(s+1)*.724,s<0?.593:.113)
    f.panel(f.W/2,3.31,.015,f.W,.951,0x5c889e)
    f.label('CENTRO ODONTOLÓGICO',f.W/2,3.623,.026,f.W*.94,.144,cal)
    f.label('GETSEMANÍ',f.W/2,3.417,.027,f.W*.651,.176,marfil)
    f.label('ORTODONCIA',f.W/2,3.136,.025,f.W*.749,.084,cal)
    f.label('PRÓTESIS DENTAL',f.W/2,3.016,.024,f.W*.822,.081,cal)
  }
  for(const x of [W*.135,W*.403,W*.956]){
    const claro=x===W*.403
    panel(x,1.697,.117,.381,2.121,claro?azul:marfil)
    letrasVerticales(g,'SASTRERÍA',x,1.711,.129,2.031,.318,claro?cal:hierro)
  }
  garabato(g,W*.306,W*.379,.829,0x756150)
  colgante(g,W*.183,5.038,1.122,1.704,0xe4d9c9,(f,x,y,d)=>{
    f.label('GUARDERÍA',x,y+.622,d,1.061,.152,granate)
    for(const [i,c] of [granate,0xf1bb29,0x439252,azul].entries())f.arch(x,y-.081,d,.412-.047*i,.414-.051*i,.046,c,null,12,0)
    f.label('ARCO IRIS',x,y-.239,d+.008,1.036,.188,azul)
    f.label('CUIDADO INFANTIL',x,y-.548,d,.981,.089,hierro)
  },.479)
  colgante(g,W*.942,4.765,.974,1.296,cal,(f,x,y,d)=>{
    f.label('SASTRERÍA',x,y+.481,d,.881,.108,azul)
    f.panel(x,y-.08,d,.881,.881,0xe6e9e4,'ropa')
  },.276)
  label('MODAS',W*.856,1.121,.137,.76,.179,cal)
}

function consultorioPotosi(g,detalle){
  const {W,H,box,panel,band,label,arch}=g
  const x=W*.183
  tejado(g,detalle,{metal:.145,d:.396})
  if(!detalle){
    band(H-.138,.126,.217,0xab8c68)
    zocalo(g,.612,0x82796d,'cemento')
    panel(W*.246,2.227,.037,W*.491,4.273,0x96b86a,'estuco')
    panel(W*.368,1.957,.051,W*.123,3.719,0x335579,'estuco')
    g.quad([0,3.911,.043],[W*.491,3.911,.043],[W*.427,5.266,.043],[W*.211,5.266,.043],0x94ae69)
    for(let i=0;i<2;i++)panel(W*(.755+i*.159),5.979,.045,1.073,1.079,0x765447,'cristal')
  }
  for(const [f,b,m] of [[.183,2.129,'abarrotes'],[.516,1.414,'madera'],[.845,1.722,'madera']]){
    const a=f*W
    vano(g,detalle,a,b,2.314,0x78342a,m,m==='madera'?0x8a4231:0xe9d4bb,.094)
    if(!detalle){
      arch(a,2.464,.172,b*.521,b*.455,.192,f<.2?0x7f9675:plomo,f<.2?0xde832c:0x443126,14,.092)
      for(const s of lados)box(a+s*(b*.524+.083),1.308,.148,.196,2.322,.064,f<.2?0x8ea26b:plomo)
    }else if(f>.2){
      for(let i=1;i<7;i++){
        const t=i*Math.PI/7
        g.line(a+.147*Math.cos(t),2.465+.146*Math.sin(t),a+b*.522*Math.cos(t),2.464+b*.458*Math.sin(t),.168,.033,0xac8556)
      }
    }
  }
  for(const f of [.209,.53]){
    const a=W*f
    ventana(g,detalle,a,5.769,1.406,2.192,0x703328,'cortina',.063,2)
    balcon(g,detalle,a,4.596,1.963,0xae926d,true,.52)
  }
  cartelCurvo(g,detalle,x,3.772,2.938,.881,.376,0x637b8b,[
    ['CONSULTORIO MÉDICO',.185,.94,.279,0xf2c2a0],
    ['VIRGEN DE URKUPIÑA',-.119,.837,.171,marfil],
  ])
  if(!detalle)return
  panel(x,2.23,.228,2.039,.213,cal)
  g.ring(x+.226,2.377,.253,0,0,.278,azul)
  label('tigo',x+.226,2.377,.277,.439,.135,cal)
  label('entel',W*.369,1.467,.067,1.227,.326,cal)
  g.line(W*.324,2.039,W*.361,1.921,.074,.076,0x4e9dc3)
  g.line(W*.361,1.921,W*.412,2.242,.074,.085,0x4e9dc3)
  panel(W*.044,2.23,.114,.377,1.423,cal)
  letrasVerticales(g,'FOTOCOPIA',W*.044,2.229,.13,1.312,.338,hierro)
  cajaLuz(g,W*.731,1.471,.062)
}

function pizzeriaPotosi(g,detalle){
  const {W,H,box,panel,label,band}=g
  tejado(g,detalle,{metal:1,d:.476,fondo:3.352,alto:.511})
  if(!detalle){
    zocalo(g,.596,0x9d917d,'cemento')
    band(H-.161,.204,.352,0x6e736b)
    band(H-.371,.189,.227,0xb7a886)
    band(H-.766,.062,.148,0xb0755e)
    g.arch(W*.624,2.501,.169,.811,.488,.246,0x914c38,0x4e3c30)
    panel(.251*W,3.572,.099,1.77,1.393,0xe1d1b6,'estuco')
  }else{
    const x=.251*W
    box(x,4.295,.114,1.852,.056,.125,0x664838)
    label('Pizzería',x,4.029,.129,1.41,.224,0xa4543b)
    label('EMPANADAS',x,3.656,.117,1.137,.145,0xa8725d)
    label('CAFÉ',x,3.346,.128,.698,.121,0x815348)
    label('TÉ',x,3.176,.129,.411,.103,0x85a659)
    box(.692*W,2.363,.287,.101,4.282,.119,0x78807e)
  }
  puertaVieja(g,detalle,W*.084,1.092,2.464,nogal,.066)
  puertaVieja(g,detalle,W*.428,1.42,2.598,nogal,.073)
  puertaVieja(g,detalle,W*.624,1.69,2.415,granate,.066)
  for(const f of [.231,.804,.933]){
    const x=W*f,b=f===.231?1.776:1.461
    ventana(g,detalle,x,1.811,b,1.532,0xd1c5b0,'oficina',.039,2)
    if(detalle){
      for(let i=0;i<7;i++)panel(x,1.103+i*.238,.176,b,.044,hierro)
      for(const s of lados)panel(x+s*b*.214,1.799,.174,.047,1.453,hierro)
    }
  }
}

export const consultoriosPotosi={patioDiagonal,sastreriasPotosi,consultorioPotosi,pizzeriaPotosi}
