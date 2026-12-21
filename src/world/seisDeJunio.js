import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, vano, garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const revoque=0xdac7aa, paño=0xe4cead, losa=0xb9ad9c, chapa=0x5b5652, vidrio=0x433532

// Las dos alas del Edificio 6 de Junio avanzan en planos distintos.
// En el quiebre quedan el ingreso y tres balcones, uno de ellos cerrado.
function ala(g,detalle,inicio,fin,ventanas,desde=1) {
  const f=g.plano(...inicio,...fin)
  const {W,H,box,panel}=f
  if(!detalle){
    f.mosaico(W/2,H/2,0,W,H,revoque,'cemento',4.8,3.93)
    box(W/2,H-.074,.069,W+.044,.16,.302,losa)
    for(let j=1;j<=4;j++){
      const y=3.372+(j-1)*3.014
      panel(W/2,y+1.576,.019,W-.035,2.572,paño)
      for(const x of ventanas)panel(x*W,y+.487,.027,1.05,.56,revoque)
    }
  }
  for(let j=desde;j<=4;j++)for(const k of ventanas){
    const x=k*W,y=2.08+3.014*j
    ventana(f,detalle,x,y,j===0?.902:1.011,j===0?1.781:1.33,vidrio,'visillo',.044,1)
    if(!detalle)box(x,y-(j===0?.96:.744),.115,1.245,.092,.312,0xe1d4bf)
    else if(j===0)rejas(f,x,y,.182,.886,1.827,cal)
    else panel(x,y-.204,.14,1.054,.078,vidrio)
  }
  return f
}

function marquesina(g,detalle,b) {
  const {box,quad}=g
  const paso=b/10
  if(!detalle) {
    // Un solo pliegue continuo, con la cara inferior y las testas a la vista.
    const v=(i,d,h=0)=>[paso*i,3.34+(i%2?.424:0)+h,d]
    for(let i=0;i<10;i++){
      quad(v(i,-.481),v(i+1,-.481),v(i+1,1.09),v(i,1.09),0xa79782)
      quad(v(i,1.09,.086),v(i+1,1.09,.086),v(i+1,-.481,.086),v(i,-.481,.086),losa)
      quad(v(i,1.09),v(i+1,1.09),v(i+1,1.09,.086),v(i,1.09,.086),0xded3bd)
    }
    box(b/2,3.103,.172,b,.566,.372,0xcabb9f)
  }
  for(const [k,f] of [[.106,.15],[.294,.155],[.506,.222],[.713,.125],[.893,.162]]){
    const x=b*k
    vano(g,detalle,x,b*f,2.541,chapa,'cortinaMetal',0x6e6760,.062)
    if(detalle){
      g.panel(x,2.624,.122,b*f,.139,hierro)
      if(k===.506||k===.893)garabato(g,x-b*f*.41,x+b*f*.4,1.225,0xb7aea0,.129)
    }
  }
}

function balconCentral(g,detalle,a,b) {
  const {box,panel}=g
  const w=b-a,x=(a+b)/2
  if(!detalle){
    box(x,8.416,-2.337,w,16.832,1.444,revoque)
    panel(x,1.55,-1.601,w-.106,2.963,0x474038,'malla')
    box(x,15.8,-1.543,w+.094,2.25,.366,paño)
    box(x+.373,16.443,-1.419,.838,.24,.176,0x958375)
    box(a-.454,3.628,.187,1.374,.088,1.829,losa)
  }
  vano(g,detalle,a-.529,1.113,2.695,nogal,'metal',0x8f8881,.077)
  const puntos=[[a,-1.614],[a,.011],[a+w*.411,.564],[b,.564],[b,-1.614]]
  for(const j of [0,2,4]){
    const y=j===0?.956:3.36+(j-1)*3.014
    const alto=j===0?1.446:1.054
    if(!detalle){
      g.quad([a,y,-1.626],[a,y,.016],[a+w*.411,y,.571],[b,y,.571],losa)
      g.quad([a,y,-1.626],[b,y,.571],[b,y,-1.626],[a,y,-1.626],losa)
    }
    for(let i=0;i<4;i++){
      const t=g.plano(...puntos[i],...puntos[i+1]),m=t.W/2
      if(!detalle){
        t.box(m,y+alto/2,0,t.W,alto,.114,revoque)
        for(const h of [y,y+alto])t.box(m,h,0,t.W+.039,.112,.217,losa)
      }
      if(j===2)ventana(t,detalle,m,y+1.825,t.W-.097,1.413,0xbcb9b4,'cristal',.039,3)
      if(j===0&&detalle){
        rejas(t,m,y+2.211,.063,t.W,1.44,0xc3bdb3)
        t.grille(m,y+2.211,.073,t.W,1.44,.28,cal)
      }
    }
    if(!detalle){
      box(x,y+3.031,-.432,w+.134,.118,2.562,losa)
      box(b-.06,y+1.544,.546,.117,3.06,.096,paño)
    }
    if(j===4)ventana(g,detalle,x,y+1.245,w-.26,2.314,vidrio,'cristal',-1.563,3)
  }
  if(detalle){
    panel(x,1.821,.632,.429,.527,0x766a5d,'metal')
    panel(a+.33,1.915,.34,.357,.178,hierro)
    garabato(g,b-.86,b-.091,1.235,hierro,.638)
  }
}

function jardin(g,detalle,a,b) {
  const {box,quad,r}=g
  const w=b-a,x=(a+b)/2
  if(!detalle) {
    box(x,.119,-.582,w,.217,1.253,0x7e6c51)
    box(x,.237,.057,w,.372,.159,0x8b8075)
    box(x,.996,.078,w,.044,.046,0x8e8478)
    for(let i=0;i<22;i++) {
      const v=a+w*(i+.5)/22
      box(v,.501,-.52,.298+r()*.16,.443+r()*.352,.407,i%3?0x576139:0x64562f)
    }
    return
  }
  for(let i=0;i<38;i++){
    const u=a+w*i/38
    g.line(u,.394,u+.083,.99,.081,.031,losa)
    g.line(u+.083,.99,u+w/38,.394,.081,.031,losa)
  }
  for(let i=0;i<76;i++){
    const v=a+r()*w,m=-.191-.651*r()
    for(const s of lados){
      const u=v+s*(.12+.049*r()),h=.581+r()*.62
      quad([v-.063,.404,m],[v+.06,.404,m],[u+.027,h,m-.162],[u-.026,h+.109,m-.15],i%3?0x7d8037:0x986139)
    }
  }
}

function edificioJunio(g,detalle){
  const {W,H,box,panel,label}=g
  const a=.421*W,b=.565*W,c=W*.918
  if(!detalle){
    box(W/2,H/2,-6.048,W-.038,H,7.662,revoque)
    box(a/2,H/2,-1.768,a,H,1.143,revoque)
    panel(a/2,1.843,.014,a,3.692,0xbcad96)
    const bordes=[[0,-.427],[.087*W,0],[a-1.269,0],[a,-1.146],[a,-1.626],[b,-1.626],[b,-1.063],[c,-1.063],[W,-2.281]]
    for(let i=1;i<bordes.length;i++){
      const [x,d]=bordes[i-1],[u,e]=bordes[i]
      g.quad([x,H,d],[u,H,e],[u,H,-2.322],[x,H,-2.322],losa)
    }
    g.plano(0,-2.33,0,-.427).panel(.95,H/2,.002,1.909,H,revoque)
    g.plano(a,-1.146,a,-1.643).panel(.249,H/2,.002,.496,H,revoque)
    g.plano(b,-1.643,b,-1.063).panel(.29,H/2,.002,.58,H,paño)
    box(W*.307,H+.452,-1.718,1.047,.932,.781,paño)
    panel(W*.307,H+.728,-1.321,.65,.111,losa)
  }
  ala(g,detalle,[0,-.427],[.087*W,0],[.5])
  ala(g,detalle,[.087*W,0],[a-1.269,0],[.302,.697])
  ala(g,detalle,[a-1.269,0],[a,-1.146],[.5])
  balconCentral(g,detalle,a,b)
  ala(g,detalle,[b,-1.063],[c,-1.063],[.822],0)
  ala(g,detalle,[c,-1.063],[W,-2.281],[.5],0)
  ala(g,detalle,[W,-2.281],[W,-9.896],[.256,.684],0)
  marquesina(g,detalle,a-.954)
  jardin(g,detalle,b+.014,W)
  if(detalle){
    const u=b+1.8
    label('Edificio',u,2.927,-.981,1.074,.188,0x524336)
    label('6 de JUNIO',u,2.601,-.98,1.489,.221,0x524336)
    panel(u,2.049,-1.007,.545,.216,0x8d7e70)
    label('659',u,2.049,-.988,.413,.135,cal)
    for(const y of [3.76,6.826,12.797]){
      box(u,y,-.824,.094,.113,.555,chapa)
      g.round(u,y,y+.274,-.585,.168,0x877c70,.111)
    }
    for(const [x,d] of [[b+.13,-.946],[c-.131,-.914],[a-.2,-.795]]){
      g.round(x,.279,H-.156,d,.061,0xe0dbca)
      for(let h=.782;h<H;h+=2.43)box(x,h,d,.174,.055,.179,chapa)
    }
  }
}

// Se ve el segundo pabellón por encima de las hojas del garaje contiguo.
// La escalera se deja calada para conservar esa vista en diagonal.
function escaleras(g,detalle) {
  const {W,box,panel}=g
  if(!detalle){
    box(W/2,6.946,-10.886,W,13.892,5.916,0xddcfb6)
    box(.658,6.439,-5.815,1.316,12.878,4.342,0xd1c6b2)
    box(W*.837,6.346,-5.833,W*.326,12.692,4.66,0xd7cab0)
    box(W*.374,12.789,-6.052,W*.617,.15,5.137,losa)
  }
  for(let j=0;j<4;j++){
    const y=.184+j*3.07
    ventana(g,detalle,W*.758,y+1.483,1.038,1.404,nogal,'visillo',-3.434)
    ventana(g,detalle,W*.918,y+1.483,.956,1.404,nogal,'visillo',-3.434)
    if(!detalle)panel(W*.356,y+1.752,-7.913,W*.483,1.675,0x46433c,'cristal')
    for(let k=0;k<2;k++){
      const x0=k?W*.536:W*.237,x1=k?W*.237:W*.536
      const v=y+k*1.535,d=-3.904-1.44*k,m=(x0+x1)/2
      if(!detalle){
        const ext=k?1:-1
        box(x0+ext*.818,v,d-.61,1.739,.22,1.584,losa)
        box(x1-ext*.818,v+1.535,d-.61,1.739,.22,1.584,losa)
        if(!k)for(const f of [.109,.67])box(W*f,y+1.471,-3.785,.199,3.119,.209,paño)
        g.quad([x0,v,d],[x1,v+1.535,d],[x1,v+1.535,d-1.376],[x0,v,d-1.376],losa)
        g.line(x0,v,x1,v+1.535,d,.247,0xe1d6be)
        g.line(x0,v+.836,x1,v+2.371,d,.051,hierro)
      }else{
        g.railing(x1+(k?-.818:.818),v+1.63,d,1.739,.79,hierro)
        for(let i=0;i<11;i++){
          const f=(i+.5)/11,x=m+(f-.5)*(x1-x0),h=v+1.535*f
          box(x,h,d-.671,Math.abs(x1-x0)/11,.141,1.34,losa)
          g.line(x,h,x,h+.858,d+.014,.029,hierro)
        }
      }
    }
  }
}

function tapiaJunio(g,detalle) {
  const {W,box,panel,label}=g
  escaleras(g,detalle)
  const l=.317*W,m=W*.62,n=W*.911
  if(!detalle) {
    box(l/2,1.692,-.16,l,3.384,.32,0xc3c0ae)
    box((m+n)/2,1.642,-.19,n-m,3.284,.38,0xb77759)
    g.mosaico((m+n)/2,1.642,.054,n-m,3.284,0xe5c7b6,'ladrillo',2.51,1.473)
    for(const [k,h] of [[.036,3.532],[.297,3.148],[.466,3.296],[.967,3.622]]){
      box(k*W,h/2,0,k===.466?.994:.525,h,.391,losa)
    }
    panel(l/2,1.287,.018,l-.384,2.317,0xb8bdb6,'metal')
    for(const s of lados)g.line(l/2,.195+(s+1)*1.115,l-.221,2.249-(s+1)*.92,.048,.053,hierro)
    panel(W*.376,1.493,.109,W*.136,2.734,0xe4d6bc,'estuco')
    box(W*.551,1.352,.047,.155*W,2.703,.166,cal)
    g.ring(W*.552,1.314,.14,0,0,.928,hierro,18)
    g.ring(W*.552,1.314,.15,0,0,.853,0xb7362c,18)
  }else{
    for(let i=0;i<15;i++)panel(W*(.483+.00981*i),1.38,.142,.019,2.604,0xc3b9ac)
    label('S',W*.552,1.316,.168,1.323,1.423,0xf6b42b)
    for(let i=1;i<20;i++)box(l*i/20,2.527,.02,.027,.216,.027,hierro)
    for(const k of [.335,.368])cajaLuz(g,k*W,1.422,.159)
    garabato(g,W*.644,W*.809,.791,hierro,.071)
  }
}

export const seisDeJunio={edificioJunio,tapiaJunio}
