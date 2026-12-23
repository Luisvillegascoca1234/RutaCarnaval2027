import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cipres, garabato, vano,zocalo } from './potosiNorteCasas'
import { arcoFni } from './pagadorEstacionFni'
import { cespedVivo } from './jardinFachada'

const ladrillo=0xf5dacb, hormigon=0xb3aa9c, guindo=0x853536
const madera=0x6b4538, cal=0xefe4d3, metal=0x5c6869,ocre=0xba9056
const lados=[-1,1]

// Obra que asoma detrás de Cruz del Sur en la panorámica de Potosí.
// El hueco del descanso es visible sobre la cornisa de la consulta.
function obraBallivian(g,detalle){
  const { W,H,box,panel,plano }=g
  const paso=W/4,fondo=13.7
  if(!detalle){
    for(let j=0;j<5;j++)for(let i=0;i<4;i++){
      panel((i+.5)*paso,(j+.5)*H/5,.023,paso,H/5,j===4?0xb9b8b1:ladrillo,j===4?'cemento':'ladrillo')
    }
    for(let j=0;j<6;j++)box(W/2,j*H/5,.037,W,.231,.172,hormigon)
    for(let j=0;j<5;j++)box(.132+j*(W-.264)/4,H/2,.029,.254,H,.159,hormigon)
    box(W/2,H-.092,-fondo/2,W+.121,.224,fondo+.224,0xa69a88)
    box(W*.259,H+1.071,-9.641,3.971,2.167,4.102,0xbeb4a6)
    box(W*.862,H+.483,-3.213,4.195,.127,5.966,0x8d8070,-.059)
    for(const s of lados){
      box(W*.862+s*1.912,H+.298,-.573,.101,.703,.104,metal)
      box(W*.862+s*1.912,H+.241,-5.963,.103,.454,.109,metal)
    }
  }
  for(let i=0;i<4;i++){
    const x=(i+.5)*paso
    if(i===1)vano(g,detalle,x,1.431,2.848,madera,'madera',0xb79f7e,.151)
    else if(i===3)vano(g,detalle,x,paso-.593,2.624,metal,'cochera',0x8f9695,.143)
    else ventana(g,detalle,x,2.036,paso-.798,1.636,metal,'cortina',.154,4)
    for(let j=1;j<5;j++){
      const y=H*(j+.522)/5
      if(j===4){
        if(!detalle){
          box(x,y,.099,paso-.623,1.647,.153,0x4d4743)
          panel(x,y-.411,.182,paso-.786,.744,0xd1ad91,'ladrillo')
        }else box(x+.121,y,.144,.077,1.934,.119,madera)
      }else ventana(g,detalle,x,y,paso-.762,1.778,metal,'cristal',.173,3)
    }
  }
  const costado=plano(W,0,W,-fondo)
  for(let j=0;j<3;j++){
    const y=8.636+3.198*j
    if(!detalle){
      costado.panel(fondo*.531,y,.045,1.228,1.677,0x77695c,'cristal')
      costado.box(fondo*.531,y-.882,.087,1.523,.119,.303,hormigon)
      costado.box(fondo*.531,y+1.024,.134,1.237,.118,.589,0x8c6954)
    }else costado.frame(fondo*.531,y,.137,1.167,1.618,hormigon)
  }
}

function talleresFni(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    zocalo(g,1.011,0x92816f)
    band(H-.11,.214,.361,0x7e4842)
    band(H-.4,.132,.195,cal)
    band(4.153,.137,.163,0xa37b50)
    for(let i=0;i<=5;i++){
      const x=.166+(W-.332)*i/5
      box(x,H/2,.088,.245,H-.035,.175,0xe2cb9f)
      box(x,1.341,.152,.374,.168,.321,ocre)
      box(x,.719,.124,.315,1.195,.277,0xb19676)
    }
    for(let i=0;i<8;i++){
      panel((i+.5)*W/8,3.641,.025,W/8,4.963,0xc9b28a,'estuco')
    }
  }
  for(let i=0;i<5;i++){
    const x=(i+.5)*W/5
    if(i===2){
      vano(g,detalle,x,3.479,3.686,guindo,'porton',0x75473e,.139)
      if(detalle){
        panel(x,4.642,.073,.723,.39,0x324b67)
        g.label('U.T.O.',x,4.638,.082,.574,.209,cal)
      }
    }else{
      ventana(g,detalle,x,3.247,2.213,2.188,madera,'cortina',.161,5)
      if(detalle)rejas(g,x,3.249,.261,2.141,2.156)
    }
    if(!detalle){
      panel(x,5.252,.09,1.606,.546,0xb7ae9d,'cristal')
      box(x,5.539,.112,1.831,.103,.157,0xe8d6b8)
    }
  }
}

function tapiaFni(g,detalle){
  const {W,H,box,band}=g,x=W*.237
  if(!detalle){
    zocalo(g,1.126,0xae9377)
    band(1.299,.156,.134,0xc9ad8c)
    band(H-.06,.174,.211,0x975046)
    band(H-.298,.27,.096,cal)
    for(const a of [.232,x-2.159,x+2.159,W*.679,W-.211]){
      box(a,H*.516,.063,.31,H,.216,0xb78568)
      box(a,H+.019,.079,.488,.165,.326,guindo)
    }
    for(const a of [W*.398,W*.694,W*.83])cipres(g,a,-2.443,7.71+2.18*g.r(),1.69)
  }else garabato(g,W*.518,W*.624,1.978,0x9f8e79,.057)
  vano(g,detalle,x,3.806,3.832,guindo,'cochera',0x70433c,.096)
  if(detalle)for(const s of lados)g.line(x-1.834,2.031-1.796*s,x+1.834,2.031+1.796*s,.178,.073,0xad7a68)
}

// Huella del recinto detrás de las ventanas. Dos patios enlazados y
// volúmenes bajos de cubierta ligera en el interior de la manzana.
function patios(g,detalle){
  if(detalle)return
  const {box}=g
  box(22.1,.124,-31.37,79.164,.149,48.881,0xc4b6a2)
  for(const [a,b,d,f,h] of [[-15.84,6.881,-15.485,7.23,4.528],[-6.521,8.14,-35.387,46.441,6.952],
    [19.111,45.531,-36,7.869,5.528],[24.75,68.24,-57.341,7.656,5.49],
    [44.002,7.415,-31.813,41.329,7.623],[54.18,17.848,-20.63,6.441,6.071],[63.1,7.214,-34.27,33.228,5.546]]){
    box(a,h/2,d,b,h,f,0xd2b58c)
    const largo=b>f
    const cubierta=largo?g:g.plano(a,d-f/2,a,d+f/2)
    const x=largo?a:f/2,z=largo?d:0,l=largo?b:f,ancho=largo?f:b
    for(const s of lados){
      cubierta.box(x,h+.508,z+s*ancho*.25,l+.17,.167,Math.hypot(ancho*.5,1.1)+.269,s===-1?0xa28876:0x9a7564,s*Math.atan2(1.1,ancho*.5))
    }
    cubierta.box(x,h+1.088,z,l+.186,.166,.355,0x815548)
    for(let i=1;i<l/3.577;i++){
      const c=x-l/2+i*3.548
      for(const s of lados) cubierta.box(c,h*.577,z+s*ancho*.5,1.751,1.963,.078,0x595550)
    }
  }
  for(const [x,z]of [[8,-22],[34,-26],[7,-47],[27,-44],[53,-39]]){
    box(x,.209,z,5.11,.212,4.183,0x798054)
    cespedVivo(g,x-2.55,x+2.55,z+2.09,z-2.09,.315,0x798054)
    cipres(g,x,z,5.631+g.r()*3.17,1.411)
  }
}

function anexoFni(g,detalle){
  const {W,H,box,band,panel}=g
  patios(g,detalle)
  if(!detalle){
    zocalo(g,.911,0xb9977a)
    band(1.109,.071,.142,guindo)
    band(H-.456,.138,.147,0xd4b68e)
    band(H-.098,.161,.35,guindo)
    for(const x of [.132,W-.132])box(x,H*.5,.061,.304,H,.218,guindo)
  }
  for(let i=0;i<7;i++){
    const x=(i+.5)*W/7
    arcoFni(g,detalle,x,i===3,i===3?2.137:1.632)
    if(!detalle){
      panel(x,5.203,.049,1.481,.717,0xcab28a,'cristal')
      box(x,5.629,.09,1.621,.121,.158,0xb59572)
    }
    if(detalle)rejas(g,x,5.202,.137,1.454,.661,0x69403b)
  }
  if(detalle){
    panel(W/2,4.683,.079,1.628,.275,0x88453a)
    g.label('F.N.I.',W/2,4.689,.091,1.071,.21,cal)
  }
}

export const ingenieriaBallivian={obraBallivian,talleresFni,tapiaFni,anexoFni}
