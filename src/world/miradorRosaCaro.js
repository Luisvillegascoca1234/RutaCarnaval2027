import { cal,hierro,lados,garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'

const caoba=0x753320, bronce=0x765449, rosado=0xd07a74, vino=0x964c49
const rojizo=0xb7715a, base=3.783

// En el eje de la entrada el cristal sube desde la banderola hasta el
// arco de coronación. Cada tramo tiene su propia normal también en los
// tapajuntas, el alero inferior y las dos hojas abiertas del centro.
function miradorBronce(g,detalle,b){
  const {H,W,plano,quad}=g
  const x=W/2, alto=(H-base)/4
  const paso=i=>{
    const t=(i-3.5)/3.5
    return [x+b*t/2,.454+1.069*(1-t*t),.737*(1-t*t)]
  }
  for(let i=0;i<7;i++){
    const [a,d,h]=paso(i),[c,e,k]=paso(i+1),f=plano(a,d,c,e),w=f.W
    if(!detalle){
      quad([a,base,0],[c,base,0],[c,base,e],[a,base,d],0xabb3a2)
      quad([a,H+h+.241,d],[c,H+k+.241,e],[c,H+k+.241,-.54],[a,H+h+.241,-.54],vino)
      f.quad([0,H-.162,0],[w,H-.162,0],[w,H+k,0],[0,H+h,0],0x887169)
      f.quad([0,H+h,.043],[w,H+k,.043],[w,H+k+.19,.043],[0,H+h+.19,.043],cal)
      f.quad([0,H+h+.19,.047],[w,H+k+.19,.047],[w,H+k+.259,.047],[0,H+h+.259,.047],vino)
      for(let j=0;j<4;j++){
        const y=base+alto*j
        f.panel(w/2,y+alto*.5,.019,w,alto,i===3?0xbacbd9:i%2?0xb38370:0xc49871,'espejo')
        f.panel(w/2,y+.104,.039,w,.19,rojizo)
      }
      continue
    }
    for(let j=0;j<12;j++){
      const y=base+alto*j/3
      f.panel(w/2,y,.054,w,.026,bronce)
      if(i!==3||(j!==4&&j!==8))continue
      const top=y+alto/3-.051
      f.quad([0,top,.055],[w,top,.055],[w,y,.218],[0,y,.218],0x6f645c)
      f.box(w/2,y,.191,w,.049,.147,bronce)
    }
    f.panel(.011,(H+base+h)/2,.052,.021,H-base+h,bronce)
    f.line(.004,H+h+.228,w,H+k+.228,.079,.037,rosado)
  }
  if(!detalle){
    g.box(x,H+.365,-.394,b,.813,.297,cal)
    g.box(x,H+1.427,.164,.054,1.373,.054,hierro)
    g.flag(x,H+2.067,.164,.873,.665,[0xcd3533,0xffcb38,0x389352])
  }
}

// El rótulo está en el retorno junto a la casa del 553. Al mirar la
// torre de frente quedan a la vista las dos puertas y los cuatro postes.
function accesoAcuarius(g,detalle){
  const {W,box,quad,p}=g, d=p.retiro
  const pared=g.plano(W-.012,0,W-.012,d),vieja=g.plano(.012,d,.012,0)
  const agua=0x6fb2ba
  if(!detalle){
    box(W/2,.087,d/2,W,.163,d+.027,0xbdb9b2)
    box(W/2,(base+g.H)/2,d/2,W,g.H-base,d+.014,cal)
    for(const x of [W*.183,W*.817]){
      const a=x-1.673,b=x+1.673
      quad([a,.262,0],[b,.262,0],[b,.166,d],[a,.166,d],0x978f86)
      for(const i of lados)box(x+1.531*i,.218,.338,.127,.173,.693,0xb6b1a4,.064)
    }
    pared.panel(d/2,1.856,.017,d,3.521,0x2c4a9c)
    vieja.panel(d/2,1.857,.017,d,3.528,0xc3bdb0)
    vieja.band(1.823,.065,.087,0x958e7b)
    g.band(2.064,.103,.042,cal)
  }else{
    pared.arch(d/2,2.492,.053,.479,.654,.185,cal,null,19,0)
    const letras='CENTRO SOCIAL'
    for(let i=0;i<letras.length;i++){
      const a=(i+.5)*Math.PI/letras.length
      pared.label(letras[i],d/2-.574*Math.cos(a),2.492+.745*Math.sin(a),.069,.114,.132,agua,0,Math.PI/2-a)
    }
    pared.panel(d/2,2.344,.061,1.337,.332,cal)
    pared.label('ACUARIUS',d/2,2.339,.073,1.275,.253,0x4294a3)
    pared.ring(d/2,1.818,.067,.314,.332,.012,cal,22)
    pared.label('tigo',d/2,1.832,.074,.512,.186,cal)
    for(const [i,c] of [0xce6156,0xbcd045,0xe3d250].entries())pared.ring(.23+i*.093,1.991-i*.027,.061+i*.001,0,0,.087,c)
    for(let i=0;i<5;i++)vieja.label('OCIAL'[i],.445+i*.193,2.779-i*i*.022,.055,.174,.232,agua,0,-.115*i)
    garabato(vieja,.122,d-.172,1.367,0x637182,.044)
  }
}

function miradorRosaCaro(g,detalle){
  const {W,H,box,panel,band}=g,x=W/2,b=W*.232,ala=(W-b)/2,alto=(H-base)/4
  accesoAcuarius(g,detalle)
  const vuelo=g.plano(0,g.p.retiro,W,g.p.retiro)
  miradorBronce(vuelo,detalle,b)
  if(!detalle){
    g.mosaico(x,base/2,.023,W,base,0xc7c4aa,'azulejos',2.09,1.492)
    band(.264,.294,.043,0x918478)
    panel(x,3.137,.083,b,1.019,0x9a8472,'cristal')
    box(x,3.665,.216,b,.222,.476,0xaca88c)
  }else{
    for(let i=-4;i<=4;i++)panel(x+i*b*.118,3.136,.107,.042,1.023,caoba)
    panel(x,3.013,.111,b,.069,caoba)
    panel(x+b*.551,2.732,.173,.492,.291,0x4d7779)
    g.label('ACUARIUS',x+b*.551,2.729,.184,.431,.079,cal)
  }
  for(const s of lados){
    const a=x+s*(b/2+ala/2)
    puertaVieja(g,detalle,a,ala*.692,3.199,caoba,.066,4)
    puertaVieja(g,detalle,x+s*b*.313,b*.316,2.419,caoba,.062,4)
    const {box,panel}=vuelo
    if(!detalle){
      box(a,(H+base)/2,.226,ala,H-base,.459,cal)
      box(a,base-.221,.311,ala,.467,.641,rosado)
      for(const f of [-.423,.192,.439]){
        const u=a+s*ala*f
        box(u,base+(H-base)/2,.571,.218,H-base+.242,.298,rosado)
        if(f<0)box(u-s*.15,base+(H-base)/2,.607,.067,H-base+.169,.229,vino)
      }
      box(a+.318*s*ala,H+.057,.278,ala*.291,.193,.836,rosado)
      box(a,H-.073,.271,ala,.135,.714,vino)
    }
    for(let j=0;j<4;j++){
      const y=base+alto*(j+.51)
      for(const [f,ancho,n] of [[-.115,.533,3],[.318,.208,2]]){
        const u=a+s*ala*f,w=ala*ancho,h=1.738
        if(!detalle){
          panel(u,y,.481,w,h,0xd5b691,'cortina')
          box(u,y-.942,.579,w+.146,.138,.271,rosado)
          box(u,y+.912,.549,w+.098,.123,.222,bronce)
        }else{
          for(let i=0;i<=n;i++)panel(u+w*(i/n-.5),y,.524,.037,h,bronce)
          if(j===0)panel(u,y+.421,.527,w,.049,bronce)
        }
      }
    }
  }
}

export const cristalCurvoDeCaro={miradorRosaCaro}
