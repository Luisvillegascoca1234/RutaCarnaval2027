import { rotonda } from './esquinaCircular'
import { rejas } from './edificiosPagador'
import { garabato,lados,vano } from './potosiNorteCasas'
import { pavés } from './potosiNorteAromaEste'
import { lajas } from './rodriguezPiezas'

const blanco=0xf2efe6, sombra=0x34353a, oliva=0xacb178, hierro=0x62656a
const pizarras=[0x343a3e,0x272e35,0x404549,0x454c50,0x242831]

// La junta muy clara rodea la piedra negra incluso en el arco de la esquina.
function basamento(g,detalle){
  if(!detalle)g.panel(g.W/2,1.64,.009,g.W,3,0x45474a,'piedra')
  else{
    g.panel(g.W/2,1.64,.021,g.W,3,0xd1cebc)
    lajas(g,0,g.W,.137,3,.032,pizarras,.543)
  }
}

function persiana(g,detalle,x,b){
  vano(g,detalle,x,b,2.42,hierro,'cortinaMetal',0xd4d5d6,.078)
  if(detalle){
    rejas(g,x,2.766,.166,b,.391,blanco)
    garabato(g,x-b*.343,x+b*.235,1.652,0x5b5d62,.101)
  }
}

function franja(g,detalle,x,b,y,d,color,n,curvo=false){
  const h=1.731
  if(!detalle){
    g.panel(x,y,d,b,h+.12,sombra)
    g.panel(x,y,d+.011,b-.038,h,color,'visillo')
    g.box(x,y-h/2-.09,d+.015,b+(curvo?.022:.129),.154,.289,blanco)
    return
  }
  for(let j=0;j<=n;j++)g.panel(x+b*(j/n-.5),y,d+.029,.043,h+.078,hierro)
  for(const s of lados)g.panel(x,y+h*.5*s,d+.036,b,.052,0xb6b5ae)
}

function curvaDelPaves(g,detalle){
  const {p,W,H,box,band}=g
  const base=3.159, vuelo=.548, y1=5.317, y2=8.396
  if(p.ochava){
    const {punto,losa,paño,pasos}=rotonda(g)
    if(!detalle){
      losa(.092,base-.092,.004,sombra)
      losa(base,H-base,vuelo,blanco)
      losa(H,.167,vuelo+.098,0xcac6ba)
    }
    // Tres cierres rectos en planta baja. Arriba, hojas tangentes al vuelo.
    for(const [a,b] of [[0,3],[3,9],[9,12]]){
      const t=g.plano(...punto(a,.144),...punto(b,.144))
      basamento(t,detalle)
      if(a===3)persiana(t,detalle,t.W/2,t.W-.185)
      else{
        if(!detalle)t.panel(t.W/2,2.556,.061,t.W*.713,.621,0x333638)
        else rejas(t,t.W/2,2.556,.083,t.W*.722,.642,0x93908a)
      }
    }
    for(let j=0;j<pasos;j++)for(const y of [y1,y2]){
      const t=paño(j,vuelo+.027)
      franja(t,detalle,t.W/2,t.W+.003,y,0,y===y1?0xe1e9eb:0xffede0,1,true)
    }
    return
  }
  basamento(g,detalle)
  const d=p.tupiza?0:W*.53
  const a=p.tupiza?0:W*.476
  const b=p.tupiza?W:a
  if(!detalle){
    box(b/2,(H+base)/2,vuelo/2,b,H-base,vuelo,blanco)
    box(b/2,H+.054,vuelo/2,b,.173,vuelo+.243,0xd5cec0)
    band(H-.049,.112,.121,blanco)
  }
  if(p.tupiza){
    for(const y of [y1,y2]){
      franja(g,detalle,W*.747,W*.49,y,vuelo+.025,0xe4dcd0,4)
      franja(g,detalle,W*.256,W*.421,y,vuelo+.025,0xe2ebec,4)
    }
    persiana(g,detalle,W*.774,W*.315)
    persiana(g,detalle,W*.329,W*.409)
    return
  }
  for(const y of [y1,y2]){
    franja(g,detalle,a*.497,a*.919,y,vuelo+.025,y===y1?0xfff6e9:0xf2e5e2,3)
    franja(g,detalle,d+.214,1.038,y,.045,0xb1a395,2)
  }
  pavés(g,detalle,W*.833,5.869,1.548,4.651)
  pavés(g,detalle,W*.833,9.335,1.566,.847)
  persiana(g,detalle,W*.209,W*.359)
  vano(g,detalle,d+.174,1.327,2.799,0x915631,'madera',0xd7a478,.087)
  if(detalle){
    for(const s of lados)for(let j=0;j<4;j++)
      g.line(d+.174,.427+j*.117,d+.174+s*.588,.766+j*.117,.117,.026,0x714635)
    box(W*.954,1.829,.145,.287,.396,.147,0xddd8c7)
    g.panel(W*.954,1.829,.233,.213,.156,sombra)
  }
}

// Tres caras con marcos blancos. La franja verde sigue los quiebros de
// la carpintería y termina a distinta altura en cada una de las torres.
function ventanaVerde(g,detalle,x,b,y,d,n){
  const alto=1.784
  if(!detalle){
    g.panel(x,y,d,b+.057,alto+.09,0x664e41)
    g.panel(x,y,d+.014,b,alto,0xcbbb9d,'visillo')
    g.box(x,y-alto/2-.063,d+.044,b+.156,.137,.322,oliva)
    return
  }
  for(let j=0;j<=n;j++)g.panel(x+b*(j/n-.5),y,d+.039,.056,alto+.048,blanco)
  for(let j=0;j<=4;j++)g.panel(x,y+alto*(j/4-.5),d+.044,b,.047,blanco)
}

function miradoresDeAvaroa(g,detalle){
  const {W,p,box,panel}=g
  const base=3.346
  if(!detalle)g.mosaico(W/2,1.748,.022,W,3.187,0xae7645,'azulejos',1.941,1.827)
  for(const [f,a] of [[.316,1.218],[.545,1.684],[.814,1.337]]){
    const x=f*W
    ventanaVerde(g,detalle,x,a,2.331,.06,4)
    if(detalle)rejas(g,x,2.32,.191,a+.122,1.811,blanco)
  }
  for(const [f,b] of [[.136,2.563],[.688,1.265]]){
    const x=f*W
    vano(g,detalle,x,b,2.886,blanco,'cochera',blanco,.067)
    if(detalle){
      const n=f<.25?4:2
      for(let j=0;j<n;j++)for(const y of [.877,2.248])
        g.frame(x+b*((j+.5)/n-.5),y,.136,b/n-.139,1.124,0xc7c5bc,.043,.044)
    }
  }
  if(!detalle){
    g.band(3.609,.632,.591,oliva)
    box(W*.529,6.737,.196,.912,6.383,.393,0x5a5245)
  }else{
    box(W*.42,2.413,.143,.682,.541,.242,blanco)
    for(const s of lados)panel(W*.42+s*.159,2.446,.279,.23,.137,0x545152)
    for(const s of lados)g.round(W*.529+s*.223,3.368,10.144,.487,.092,blanco)
  }
  for(const [a,b,h] of [[0,W*.487,10.126],[W*.567,W,10.738]]){
    const x=(a+b)/2, anch=b-a, l=x-anch*.258,r=x+anch*.258
    if(!detalle){
      box(x,(h+base)/2,.271,anch,h-base,.551,p.color)
      box(x,h-.074,.289,anch,.156,.745,oliva)
      box(x,(h+base)/2,.561,r-l,h-base,.635,p.color)
      for(const y of [3.587,6.661,h-.431]){
        box(x,y,.376,anch,.652,.568,oliva)
        box(x,y+.084,.749,r-l,.646,.624,oliva)
      }
      for(const s of lados)box(x+s*(anch/2-.076),(h+base)*.5,.59,.172,h-base,.258,blanco)
    }
    for(const y of [5.159,8.221]){
      for(const s of lados)ventanaVerde(g,detalle,x+s*anch*.371,.793,y,.598,2)
      ventanaVerde(g,detalle,x,1.782,y+.073,.902,3)
    }
  }
}

export const esquinasDeAvaroa={ curvaDelPaves,miradoresDeAvaroa }
