import { rejas } from './edificiosPagador'
import { miradorCurvo } from './edificiosOctubre'
import { ventana } from './carpinteria'

const cal=0xf5f1e4,hierro=0x413e3a,castaño=0x79432f, guinda=0x8f3738
const lados=[-1,1]

function esquinaFlores(g,detalle){
  const {W,H,panel,band,box,label,line,quad,frame}=g
  const n=Math.round(W/4.68), paso=W/n, tono=0xddbc84
  if(!detalle){
    for(let i=0;i<n;i++)panel(paso*(i+.5),1.866,.012,paso,3.553,0xceae87,'azulejos')
    band(.383,.558,.045,0x815d53)
    band(3.641,.254,.76,tono)
    band(H-.467,.127,.34,guinda)
    band(H-.198,.385,.46,0xecd7b5)
  }
  for(let i=0;i<n;i++){
    const x=paso*(i+.5), b=paso*.812, entrada=i===n-1,vent=i===1
    const alto=vent?1.48:2.81,y=vent?1.844:1.54, ancho=entrada?1.782:b*.884
    if(!detalle){
      panel(x,y,.048,ancho,alto,entrada?0xb97553:vent?0xf1d8bd:0x93908b,entrada?'madera':vent?'visillo':'cortinaMetal')
      frame(x,y,.165,ancho,alto,guinda,.134)
    }else if(vent)rejas(g,x,y,.194,ancho,alto,guinda)
    else if(entrada)for(const a of lados){
      panel(x+a*.572,1.76,.073,.485,.774,0xe43626)
      label('OLA',x+a*.572,1.815,.091,.435,.172,cal)
    }
    // Paño de madera dividido en cinco luces y dos hojas en bisel.
    for(const j of [0,1]){
      const base=3.644+j*3.408,c=base+1.828
      if(!detalle){
        box(x,c,.396,b,2.12,.866,castaño)
        panel(x,c,.839,b-.127,1.975,0xffe9ca,'visillo')
        for(const s of lados){
          const a=x+s*b/2
          quad([a,c-1.05,.829],[a+s*.397,c-1.05,.096],[a+s*.397,c+1.055,.096],[a,c+1.055,.829],0x72594a)
          box(x,c+s*1.094,.446,b+.297,.15,.928,tono)
          quad([x-b*.49,c+s*1.179,.721],[x+b*.49,c+s*1.179,.721],[x,c+s*1.572,.721],[x,c+s*1.572,.721],guinda)
          box(x,c+s*1.393,.285,b+.061,.636,.856,tono)
        }
      }else{
        for(let k=0;k<=5;k++)panel(x+b*(k/5-.5),c,.857,.083,2.083,castaño)
        panel(x,c+.48,.862,b,.056,castaño)
        for(const s of lados)for(const a of lados)line(x,c+s*1.576,x+a*b*.483,c+s*1.199,.75,.059,cal)
      }
    }
  }
}

function carreteras(g,detalle){
  const {W,H,box,panel,label,band,p,frame}=g
  const costado=p.calle.startsWith('PROLONGACIÓN'),n=costado?4:8,b=W/n
  const madera=0x995938
  if(!detalle){
    for(let i=0;i<=n;i++)box(.103+(W-.206)*i/n,H/2,.065,.201,H,.198,0xe6d6ba)
    band(.52,.83,.137,0x726454)
    band(H-.078,.207,.339,cal)
  }
  for(let j=0;j<4;j++){
    const y=2.12+j*3.61
    if(!detalle){
      for(let i=0;i<n;i++)panel(b*(i+.5),y+1.717,.019,b,1.53,0xf1ddc4,'ladrillo')
      band(y+1.36,.102,.219,cal)
    }
    for(let i=0;i<n;i++){
      const x=(i+.5)*b, entrada=!j&&(costado||i===2)
      if(entrada){
        if(!detalle){
          panel(x,1.585,.082,b-.284,2.935,costado?cal:0xb6744c,costado?'cochera':'madera')
          frame(x,1.585,.249,b-.284,2.935,castaño,.094)
        }
      }else{
        ventana(g,detalle,x,y,b-.22,2.125,madera,'cortina',.105,4)
        if(detalle&&!j)rejas(g,x,y,.229,b-.145,2.22,hierro)
      }
    }
  }
  if(!costado&&detalle){
    box(2.535*b,3.648,.256,4.635,.813,.238,0xf7f2e8)
    label('ABC',b*2.052,3.718,.39,.935,.389,0x234e80)
    label('ADMINISTRADORA BOLIVIANA',b*2.725,3.784,.39,2.903,.166,hierro)
    label('DE CARRETERAS',b*2.725,3.532,.39,2.462,.178,hierro)
  }
}

function prolongacion(g,detalle){
  const {W,H,p,band,box,panel,arch}=g
  const alta=H>14,n=alta?4:2, piso=(H-3.673)/n
  if(!detalle){
    band(.426,.66,.107,0x71635b)
    band(3.543,.253,.937,p.marco)
    if(alta)arch(W*.5,H-.113,.427,W*.186,1.335,.189,cal,0x49778b)
  }
  for(let j=0;j<n;j++){
    const y=3.63+piso*j
    miradorCurvo(g,detalle,W*.283,W*.717,y,piso,1.198,p.color,'espejo',alta?.947:.737)
    if(!detalle)band(y+.117,.238,.34,p.marco)
    for(const s of lados)ventana(g,detalle,W*(.5+s*.357),y+piso*.531,W*.18,piso*.592,p.marco,alta?'espejo':'visillo',.072,4)
  }
  for(let i=0;i<5;i++){
    const b=W/5,x=b*(i+.5)
    if(!detalle){
      panel(x,1.768,.062,b-.417,3.187,i===2?0xd5d7d0:0xbcb8ad,i===2?'cristal':'cochera')
      box(x-b*.439,1.723,.144,.292,3.424,.303,p.marco)
    }else if(i===2)rejas(g,x,1.673,.163,b-.372,3.062,hierro)
  }
}

function policlinica(g,detalle){
  const {W,H,box,band,panel,label,round}=g
  const menta=0x4a9d93,n=13,b=W/n
  if(!detalle){
    band(.428,.655,.112,0x656962)
    for(const y of [3.793,H-.245])band(y,.388,.612,menta)
    box(W*.321,3.407,.655,7.881,.894,1.378,menta)
    round(W*.854,H+.117,H+1.57,-2.113,.683,0x4a4e48)
    round(W*.854,H+1.56,H+1.714,-2.113,.714,0x3b4040,.235)
  }else label('POLICLÍNICA',W*.321,3.397,1.367,5.357,.39,cal)
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.978,b*.891,2.321,menta,'oficina',.094,4)
    if(i===3||i===4){
      if(!detalle)panel(x,1.536,.032,b-.115,2.872,cal,'cristal')
    }else{
      ventana(g,detalle,x,1.949,b*.668,1.904,menta,'visillo')
      if(detalle)rejas(g,x,1.945,.157,b*.689,2.023,0x6f857c)
    }
  }
}

function auza(g,detalle) {
  const {W,H,p,band,box,panel,frame,label}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/3.8)), paso=W/n
  if(!detalle){
    band(.453,.701,.097,0x6f564f)
    band(3.518,.157,.824,cal)
    band(H-.151,.19,.457,guinda)
    band(4.547,1.977,.601,p.color)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*paso
    const puerta=p.ochava||i===1
    if(!detalle&&puerta){
      panel(x,1.517,.091,paso*.636,2.808,cal,p.ochava?'repuestos':'porton')
      frame(x,1.52,.188,paso*.634,2.809,cal,.105)
    }else if(!puerta){
      ventana(g,detalle,x,1.773,paso*.385,1.532,cal,'visillo')
      if(detalle)rejas(g,x,1.77,.159,paso*.415,1.535)
    }
    if(p.ochava){
      if(detalle){
        g.railing(x,5.413,.717,W-.126,.48,cal)
        box(x,4.647,.791,W*1.073,1.684,.126,guinda)
        panel(x,4.647,.863,W*1.044,1.601,0xe1ca98)
        label('TALLER DE RADIADORES',x,5.164,.883,W*.977,.21,hierro)
        label('AUZA',x,4.678,.884,W*.746,.602,0xb22421)
        label('REPARACIÓN Y LIMPIEZA',x,4.168,.883,W*.822,.159,hierro)
        label('VENTA DE REPUESTOS',x,3.967,.883,W*.787,.134,guinda)
      }
    }else{
      ventana(g,detalle,x,6.315,paso*.574,1.373,cal,'cristal',.57,3)
      if(!detalle){
        box(x,6.474,.276,paso,1.987,.546,guinda)
        if(!(i%2))box(x,4.563,.598,paso*.524,1.883,.059,0xf5dfd3)
      }
    }
  }
}

function tapiaOblitas(g,detalle){
  const {W,H,band,panel,box,line,p,w}=g
  const oeste=p.calle==='OBLITAS',a=oeste?W*.181:W*.079
  if(!detalle){
    band(H-.106,.216,.266,0xa78870)
    band(.476,.735,.062,0xc59c83)
    const n=Math.ceil(W/4)
    for(let i=0;i<n;i++)panel(W*(i+.5)/n,1.893,.018,W/n,2.76,0xccb4a3,'estuco')
    panel(a,1.437,.089,1.13,2.712,0x90513c,'madera')
    if(oeste)panel(W-.964,1.617,.091,1.652,3.116,0xa5544a,'cochera')
  }else{
    rejas(g,a,1.446,.174,1.162,2.685,0x754338)
    for(let i=0;i<14;i++){
      const x=W*.407+i*.237, y=1.556+.173*Math.sin(i)
      line(x,y-.33,x+.154,y+.316,.073,.023,0x685651)
      line(x+.154,y+.316,x+.331,y-.233,.074,.023,0x685651)
    }
    box(.542,1.854,.114,.322,.309,.142,0x988875)
  }
}

// Muros revestidos con laja y dos hojas de madera a inglete bajo
// una visera de chapa. El hastial y la casa quedan detrás del patio.
function cierreDeLaja(g,detalle){
  const {W,p,box,panel,quad,frame,line}=g
  const d=p.retiro, n=Math.ceil(W/2.36)
  if(!detalle){
    box(W/2,1.452,d-.068,W,2.786,.251,0x847562)
    for(let i=0;i<n;i++)panel((i+.5)*W/n,1.465,d+.065,W/n,2.731,0xb09d7d,'piedra')
    quad([0,3.495,d-.515],[W,3.495,d-.515],[W,2.838,d+.568],[0,2.838,d+.568],p.tejado)
    box(W/2,2.822,d+.555,W,.093,.095,p.tejado)
  }else {
    const ancho=Math.round(W/.159)
    for(let i=0;i<ancho;i++)box((i+.5)*W/ancho,3.182,d+.019,.048,.052,1.266,p.tejado,-.547)
  }
  for(const [x,b] of [[W*.252,2.624],[W*.631,1.072]]){
    if(!detalle){
      panel(x,1.461,d+.082,b,2.703,p.puerta,'madera')
      frame(x,1.461,d+.189,b,2.701,castaño,.072,.115)
      box(x,1.454,d+.116,.041,2.651,.051,castaño)
    }else{
      for(let i=-5;i<=5;i++)for(const s of lados){
        const h=i*.219,y=1.461+h
        const largo=Math.min(1.265-Math.abs(h),b*.484)
        line(x,y,x+s*largo,y-largo*Math.sign(h||1),d+.132,.029,castaño)
      }
      box(x+b*.321,1.477,d+.139,.127,.068,.081,hierro)
    }
  }
}
function casaHastial(g,detalle){
  const {W,H,p,quad,box,panel,frame,line}=g
  const retiro=p.retiro||0
  if(!detalle){
    quad([0,H,.02],[W,H,.02],[W/2,H+1.985,.02],[W/2,H+1.985,.02],p.color)
    for(const s of lados)line(W*.5,H+2.071,W*.5+s*(W*.5+.284),H-.014,.223,.192,0xd9d2c7)
    panel(W*.5,H+.831,.063,.175,.635,hierro)
    panel(W*.5,1.44,.084,1.123,2.745,0xab7766,'madera')
    frame(W*.5,1.441,.157,1.156,2.74,castaño)
    if(!p.tejado){
    box(W/2,.562,retiro+.135,W,.926,.267,0xc07a55)
    for(let i=0;i<=4;i++)box(.164+(W-.328)*i/4,1.111,retiro+.116,.302,2.151,.371,0xd39661)
    }
  }else if(!p.tejado){
    g.grille(W/2,1.521,retiro+.216,W-.256,1.213,.589,hierro)
    box(W/2,1.017,retiro+.123,W,.074,.327,guinda)
  }
  if(p.tejado)cierreDeLaja(g,detalle)
  for(const s of lados){
    const x=W*(.5+s*.275)
    ventana(g,detalle,x,1.814,W*.214,1.603,guinda,'visillo')
    if(detalle)rejas(g,x,1.814,.185,W*.22,1.623,hierro)
  }
}

export const edificiosNorte={esquinaFlores,carreteras,prolongacion,policlinica,auza,tapiaOblitas,casaHastial}
