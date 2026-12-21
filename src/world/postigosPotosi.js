import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { sillares } from './aldanaPiedra'
import { rejas } from './edificiosPagador'

const hueso=0xe5d8bc, canela=0xad926b, tierra=0x7a5441, cedro=0x69332b
const oscuro=0x433332, canteria=[0x9f8a70,0x79644f,0xaa8c73,0x947558,0x8e8074]

// Dos rejas con un aro en el centro bajo la franja continua de estuco.
// Por el lado de la farmacia queda una tercera puerta, de madera.
function arosPotosi(g,detalle){
  const {W,H,box,panel,band}=g
  const tonos=[0xb28f75,0xd6c5a9,0xa78169,0x8b604e]
  if(!detalle){
    g.mosaico(W*.5,2.062,.014,W,3.916,0xefe1ba,'azulejos',2.176,2.088)
    g.mosaico(W*.5,H*.721,.009,W,H*.556,0xe1cdae,'estuco',2.435,1.834)
    zocalo(g,.631,0xa78466,'piedra',.027)
    for(const y of [.741,3.948,5.068,6.848,H-.079])band(y,.118,.195,hueso)
    band(7.001,.149,.465,0xb3a18b)
    for(const f of [.211,.478,.747])box(W*f,5.856,.076,.683,1.692,.153,0xd6c6a7)
  }else{
    for(const f of [.042,.267,.431,.614,.713,.918]){
      for(let i=0;i<13;i++){
        const x=W*f,y=.274+i*.291
        panel(x,y,.035,.212,.271,tonos[(i+1)%4])
        panel(x,y,.042,.149,.221,0xa69175,'baldosa')
      }
    }
    garabato(g,.545*W,.66*W,1.396,0x447b77,.056)
    g.line(.127,3.842,W-.122,3.801,.215,.028,hierro)
  }
  for(const f of [.181,.516]){
    const x=W*f
    vano(g,detalle,x,1.306,2.679,canela,'madera',0xb89474,.065)
    if(detalle){
      g.grille(x,1.496,.212,1.304,2.672,.187,0x9c9583)
      for(let i=0;i<14;i++)panel(x,.253+i*.191,.223,1.302,.018,0xb4aa99)
      g.ring(x,1.647,.228,.229,.238,.035,cal,20)
    }
  }
  puertaVieja(g,detalle,W*.823,1.522,3.041,cedro,.063,5)
  for(const f of [.166,.518,.828]){
    const a=W*f,b=W*(f===.518?.275:.235)
    ventana(g,detalle,a,5.977,b,1.579,cedro,'cortina',.181,4)
    if(detalle){
      for(let j=-1;j<=1;j++)panel(a,5.934+.362*j,.276,b,.042,cedro)
    }
  }
}

function arcoTejaPotosi(g,detalle){
  const {W,H,box,panel,band}=g
  tejado(g,detalle,{alto:1.792,d:.647,fondo:3.516,tono:0xb99378,cano:0xac956e})
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xd1c1a3,'estuco',3.181,3.664)
    band(H-.201,.217,.363,hueso)
    band(H-.335,.096,.221,0xa89271)
    zocalo(g,.842,0x856b57)
    band(1.017,.092,.146,canela)
  }else{
    sillares(g,.018,W-.022,.135,.824,canteria,.02,.407)
    cajaLuz(g,W*.732,1.855)
    garabato(g,.006*W,.174*W,1.242,hierro,.093)
    garabato(g,.837*W,.991*W,1.143,0x514742,.078)
    for(const f of [.22,.79])box(W*f,H-.464,.086,.05,.691,.078,tierra)
  }
  for(const f of [.192,.537,.844]){
    const x=W*f,centro=f===.537
    const b=centro?1.644:1.412,alto=centro?2.622:3.052
    vano(g,detalle,x,b,alto,oscuro,'madera',0x77432f,.109)
    if(!detalle){
      if(centro)g.arch(x,alto+.112,.27,b*.518,.856,.174,hueso,oscuro)
      else{
        panel(x,2.907,.147,b,.452,0x393839)
        box(x,3.317,.129,b+.451,.133,.262,hueso)
      }
      for(const s of lados)box(x+s*(b/2+.116),alto/2+.142,.151,.187,alto+.083,.207,0xc6b397)
    }else{
      for(let j=-3;j<=3;j++)panel(x+j*.185,1.365,.138,.023,2.43,0x41251d)
      if(centro){
        for(let i=1;i<8;i++){
          const a=i*Math.PI/8
          g.line(x,alto+.123,x+Math.cos(a)*b*.508,alto+.123+Math.sin(a)*.832,.186,.038,tierra)
        }
        g.arch(x,alto+.11,.318,b*.594,.949,.052,0xab9372,null,21,.052)
        box(x,3.687,.268,.243,.307,.198,hueso)
      }else{
        for(let i=-2;i<=2;i++)panel(x+i*.223,2.919,.181,.04,.438,tierra)
      }
    }
  }
}

function postigosPotosi(g,detalle){
  const {W,H,box,panel,band,p}=g
  const verde=p.verde,hoja=verde?0x53322a:0x36302b
  const altos=verde?[.256,.748]:[.162,.536,.846]
  const puertas=verde?[.26,.733]:[.158,.504,.843]
  const base=verde?.847:.914
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,p.color,'estuco',3.167,3.281)
    zocalo(g,base,verde?0x7e644d:0x975648,'cemento',.016)
    band(base+.102,.113,.143,hueso)
    band(H-.086,.192,.303,verde?0xce9c7a:0xc9bfac)
    band(verde?4.419:6.723,.139,.171,hueso)
    if(verde)band(4.593,.258,.127,0xcfbaa4)
  }else{
    if(verde)sillares(g,0,W,.142,.792,canteria,.028,.469)
    else{
      garabato(g,.113,W*.086,1.318,hierro)
      garabato(g,W*.65,W*.767,1.679,0x396d75)
      g.line(.12,6.268,.471*W,6.134,.146,.03,hierro)
      g.line(.471*W,6.134,.979*W,6.319,.146,.03,hierro)
      for(const f of [.37,.679]){
        const x=W*f
        g.line(x,.387,x+.201,6.271,.095,.041,cal)
        cajaLuz(g,x,1.624)
      }
    }
    garabato(g,W*.313,W*.416,1.143,verde?0xe1d6c8:0x3c3a3d)
    if(verde)for(const f of [.113,.64])cajaLuz(g,W*f,1.626)
  }
  for(const f of puertas){
    const x=W*f,b=verde?1.554:f===.504?1.794:1.582,h=verde?3.064:2.841
    vano(g,detalle,x,b,h,hoja,'madera',verde?0x743c32:0x524440,.116)
    if(!detalle){
      g.frame(x,h/2+.142,.121,b+.132,h+.087,verde?cal:0x9e9488,.117,.143)
      panel(x,h-.126,.151,b,.352,0x383333)
    }else{
      for(let i=-2;i<=2;i++)panel(x+i*b*.194,h-.128,.182,.033,.381,0x796451)
      for(const s of lados){
        for(let i=0;i<3;i++)g.frame(x+s*.235*b,.569+i*.726,.166,b*.402,.593,hoja,.035,.039)
        if(f===.504){
          const a=x+s*(b/2+.052)
          for(let i=0;i<12;i++)g.line(a-.075,.239+i*.216,a+.069,.294+i*.216,.247,.107,i%2?hierro:0xe3b331)
        }
      }
      if(verde)panel(x+b*.659,2.793,.138,.279,.154,0xc6c4a1)
    }
  }
  for(const f of altos){
    const a=W*f,t=verde?5.398:5.296,b=verde?2.097:1.753,h=verde?1.609:1.376
    ventana(g,detalle,a,t,b,h,oscuro,'cortina',.056,verde?4:3)
    if(!detalle){
      g.frame(a,t,.07,b+.098,h+.081,hueso,.103,.097)
      box(a,t-h*.5-.161,.131,b+.397,.096,.336,hueso)
    }
  }
}

function ladrilloPegatinas(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    g.mosaico(W*.5,4.117,.011,W,8.228,0xb3a18c,'cemento',2.126,2.724)
    g.mosaico(W*.5,H-1.415,.027,W,2.837,0xe8c5ab,'ladrillo',2.019,1.316)
    zocalo(g,1.049,0xb49972,'baldosa',.021)
    band(1.244,.054,.084,cal)
    band(7.874,.098,.097,0xa89174)
    band(H-.097,.14,.214,0x89614b)
    for(const f of [.034,.519,.955])box(W*f,5.355,.041,.116,4.922,.112,0x9c8e82)
  }else{
    for(const f of [.377,.444])cajaLuz(g,W*f,1.781,.109)
    garabato(g,W*.807,W*.976,1.374,0x933d33,.067)
    for(let i=0;i<6;i++)box((.051+i*.133)*W,H+.245,-.091,.025,.663,.025,tierra)
  }
  puertaVieja(g,detalle,W*.186,1.471,3.089,cedro,.034,4)
  ventana(g,detalle,W*.644,2.349,1.586,2.121,oscuro,'visillo',.086,3)
  if(detalle)rejas(g,W*.644,2.354,.204,1.571,2.104,0xb4ad9c)
  for(const f of [.224,.682]){
    const x=W*f
    ventana(g,detalle,x,5.656,1.849,1.81,cedro,'oficina',.125,3)
    ventana(g,detalle,x,9.227,1.914,1.342,nogalClaro,'visillo',.124,4)
    if(detalle)for(const s of lados)panel(x,5.654+s*.22,.212,1.762,.047,cedro)
    else box(x,4.614,.254,2.013,.109,.5,0x998363)
  }
}

const nogalClaro=0x794435
export const frenteSaracho={arosPotosi,arcoTejaPotosi,postigosPotosi,ladrilloPegatinas}
