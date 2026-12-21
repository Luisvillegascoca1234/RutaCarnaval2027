import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { rejas } from './edificiosPagador'
import { sillares } from './aldanaPiedra'
import { cajaLuz } from './potosiCasas'

const cantera=0xab9984, nogal=0x58372b, ocre=0xb29c77, humo=0xb5a998
const carmin=0x892b32, azul=0x294971, cerceta=0x37636b

// Potosí sube en cuatro ejes de huecos. La ventana más ancha del
// primer nivel va sobre el ochavo, entre las dos persianas de madera.
function ochavaMontesinos(g,detalle){
  const {W,H,p,box,band,panel,r}=g
  const giro=p.ochava, sobrePotosi=p.calle==='POTOSÍ'&&!giro
  const ejes=sobrePotosi?[.111,.339,.666,.899]:[.5]
  const piedra=0x94836c
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xe2dac9,'estuco',4.315,3.487)
    zocalo(g,1.003,piedra)
    band(H-.107,.159,.312,cantera)
    band(H-.278,.109,.206,ocre)
    band(6.909,.058,.101,cantera)
    if(sobrePotosi){
      box(.476*W,H*.494,.081,.101,H-.311,.157,0x706b69)
      panel(W*.606,1.439,.017,2.259,2.277,0xe8decc,'cemento')
    }else if(!giro){
      box(W*.5,H+.345,-.072,W,.863,.285,0xe8ddc7)
      band(H+.786,.095,.226,cantera,-.148)
    }
  }else{
    sillares(g,.007,W-.007,.118,.976,[piedra,0x938369,0xb3a17e],.022,.346)
    if(sobrePotosi){
      garabato(g,W*.72,W*.857,1.48,0x39778e,.063)
      garabato(g,W*.738,W*.806,.956,0x37798b,.084)
      garabato(g,W*.376,W*.411,.918,0x655753,.088)
      let a=.687*W
      for(let i=0;i<9;i++){
        const b=a+(r()-.45)*.517
        g.line(a,10.391-i*.719,b,10.391-(i+1)*.719,.017,.014,humo)
        a=b
      }
      box(W*.697,8.918,.102,.029,3.498,.029,hierro)
      box(W*.697,7.258,.098,.348,.091,.109,hierro)
    }else if(giro)garabato(g,.111,W*.161,1.019,0x62544b,.088)
  }
  for(const [i,f] of ejes.entries()){
    const x=f*W
    for(const [y,h] of [[5.697,1.607],[8.799,1.248]]){
      const b=(giro?2.396:1.914)-(y>8?.281:0)
      ventana(g,detalle,x,y,b,h,nogal,i===3?'visillo':'cortina',.045,b>1.88?4:3)
      if(!detalle)box(x,y-h/2-.097,.152,b+.318,.123,.317,cantera)
      else{
        panel(x,y+.224,.153,b,.052,nogal)
        for(let j=0;j<6;j++){
          const alto=.19+.582*r()
          panel(x+(r()-.5)*b,y-h/2-.103-alto/2,.016,.029+r()*.055,alto,0xb8ab93)
        }
      }
    }
  }
  if(giro){
    puertaVieja(g,detalle,W*.499,1.723,2.921,0x703d33,.088,3)
    if(detalle)panel(W*.763,2.412,.103,.267,.131,hierro)
  }else if(sobrePotosi){
    vano(g,detalle,W*.128,2.669,2.186,nogal,'porton',0x6c3931,.079)
    for(const f of [.497,.966]){
      const x=W*f-.343
      ventana(g,detalle,x,2.047,1.381,1.602,nogal,'visillo',.097,3)
      if(detalle)rejas(g,x,2.047,.217,1.394,1.644,hierro)
    }
    for(const f of [.362,.624,.862]){
      const x=W*f
      puertaVieja(g,detalle,x,1.375,2.717,nogal,.09)
      if(detalle){
        panel(x-.959,2.776,.072,.249,.141,0x624934)
        if(f===.362)g.grille(x,2.627,.239,1.36,.714,.189,hierro)
      }
    }
  }else{
    vano(g,detalle,W*.491,2.314,2.387,nogal,'porton',0x754f47,.081)
    if(detalle)garabato(g,.067,W*.142,1.78,0x706056,.099)
  }
}

// El letrero de equipos de oficina cruza la puerta y la ventana,
// en una construcción mucho más baja que sus dos medianeras.
function fertecoPotosi(g,detalle){
  const {W,H,box,band,panel,label}=g
  const a=.118*W,b=.448*W,x=W*.773,t=W*.596
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xd3d0c5,'estuco',2.672,2.446)
    band(H-.127,.168,.193,cantera)
    band(H-.506,.095,.211,0xc0b9ac)
    zocalo(g,.496,0xa79b89,'piedra',.025)
    box(t,3.288,.119,W*.756,1.139,.204,cal)
    panel(x,1.865,.076,1.323,1.336,cerceta,'oficina')
  }else{
    const w=W*.756
    for(let i=0;i<5;i++)panel(t,2.95-i*.048,.228,w-.041,.048,[0xc6dfeb,0x7da4c3,0x86a4b2,0xb0cbd1,0xadaf99][i])
    label('SERVICIO INTEGRAL EN EQUIPOS DE OFICINA',t-.261,3.743,.244,w*.778,.135,azul)
    label('FERTECO',t-.119,3.379,.244,w*.746,.422,carmin)
    label('Canon   MINOLTA   brother   bizhub',t-.178,2.943,.252,w*.667,.132,azul)
    for(const s of lados){
      const u=t+s*w*.433,h=s===1?.831:.468
      panel(u,3.319,.235,s===1?.574:.352,h,0x303036)
      panel(u-.025,3.412,.242,.278,.131,0xd3cfbc)
      for(let i=0;i<4;i++)panel(u-.026,3.323-i*.061,.251,.232,.048,0x9ea8aa)
    }
    g.frame(x,1.864,.161,1.328,1.372,cerceta)
    g.grille(x,1.865,.208,1.288,1.361,.176,0xaab5ab)
    box(x,1.862,.172,.068,1.367,.081,cerceta)
    panel(x,1.162,.151,1.634,.078,cerceta)
    for(const s of lados)label('FERTECO',x+s*.337,2.112,.222,.531,.117,cal)
    cajaLuz(g,W*.028,2.047,.123)
    g.ring(.289*W,2.904,.078,0,0,.108,nogal)
    garabato(g,W*.223,W*.322,.863,0x927965,.061)
  }
  puertaVieja(g,detalle,a,.897,2.447,0x807469,.073)
  vano(g,detalle,b,1.11,2.463,cerceta,'porton',0x4c8688,.072)
  if(detalle)for(let i=-1;i<=1;i++)panel(b+i*.357,2.441,.182,.324,.269,0x5d7170,'cristal')
}

export const casasEsquinaFerteco={ochavaMontesinos,fertecoPotosi}
