import { ventana } from './carpinteria'
import { cal, hierro, lados, garabato, vano } from './potosiNorteCasas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'
import { sinAparcar } from './potosiKaraoke'

const ladrillo=0xc6664a, piedra=0xb4a999, gris=0xafa696, aluminio=0xc5c4bc
const azul=0x1e3864, azulVidrio=0x285069, rojo=0x9d3334, oro=0xdbc052, borde=0xb69f79

// Los dos miradores redondos de Potosí tienen radios iguales. Los dos
// primeros antepechos son de hormigón y a partir del tercero se ve el
// ladrillo. Sobre ellos asoman tres plantas de frente rectangular.
function lineaCurva(g,detalle,i,base,h){
  const {W,box,quad,panel}=g
  const r=1.079,d=.229,y=base+i*h,puntos=[]
  const n=i===3?4:9
  for(const lado of lados){
    const t=lado<0?r+.068:W-r-.068
    for(let j=0;j<=n;j++){
      const a=Math.PI*j/n
      puntos.push([t-r*Math.cos(a),d+r*Math.sin(a)])
    }
  }
  const alto=h*.413,ventana=h*.453,color=i>1?ladrillo:piedra
  for(let j=1;j<puntos.length;j++){
    const [a,f]=puntos[j-1],[b,u]=puntos[j]
    const plano=g.plano(a,f,b,u)
    const centro=plano.W/2,medio=j===n+1
    if(!detalle){
      if(medio){
        const ancho=plano.W/3
        for(let k=0;k<3;k++){
          plano.panel((k+.5)*ancho,y+alto/2,0,ancho,alto,i>1?0xedd5c1:0xb4a696,i>1?'ladrillo':'cemento')
          plano.panel((k+.5)*ancho,y+alto+ventana/2,0,ancho,ventana,i===3?0x789aba:0xb4a5a0,i===3?'espejo':'cortina')
        }
      }else{
        plano.panel(centro,y+alto/2,0,plano.W,alto,color)
        const vidrio=[0x283440,0x877677,0x756760,0x284861][i]
        plano.panel(centro,y+alto+ventana/2,0,plano.W,ventana,(j+i)%5===0?azulVidrio:vidrio)
      }
      plano.panel(centro,y+h*.933,0,plano.W,h*.134,gris)
      if(i===0)quad([a,y,0],[b,y,0],[b,y,u],[a,y,f],0xab9d89)
      if(i===3)quad([a,y+h,0],[b,y+h,0],[b,y+h,u],[a,y+h,f],0xae9c85)
    }else{
      for(const c of [y+alto,y+alto+ventana])plano.box(centro,c,.019,plano.W+.018,.067,.046,borde)
      if(j%2===0||i===3)box(a,y+alto+ventana/2,f,.035,ventana,.042,hierro)
      if(i>1&&!medio)for(let k=0;k<8;k++)plano.panel(centro,y+alto*(k+.5)/8,.012,plano.W,.013,0xceb298)
    }
  }
  if(!detalle){
    for(const s of lados){
      const x=W/2+s*(W/2-.067)
      box(x,y+h/2,d/2,.079,h,d,gris)
    }
  }else for(let k=1;k<8;k++)panel((r*2+.067)+(W-4*r-.134)*k/8,y+alto+ventana/2,d+.028,.029,ventana,hierro)
}

function torreJoyero(g,detalle){
  const {W,H,panel,box}=g
  const inicio=3.043,alto=2.884,t=inicio+4*alto
  for(let i=0;i<4;i++)lineaCurva(g,detalle,i,inicio,alto)
  for(let j=0;j<3;j++){
    const h=(H-t)/3,y=t+(j+.5)*h
    if(!detalle){
      box(W/2,y,.589,W,h,1.188,0xac7055)
      for(let i=0;i<4;i++){
        const x=W*(i+.5)/4
        panel(x,y,1.194,W/4,h,0xe6c3aa,'ladrillo')
        panel(x,y+.338,1.214,W/4,1.478,0xb2c4d6,'espejo')
      }
      box(W/2,y-h/2+.055,.645,W,.124,1.334,piedra)
    }else{
      for(let k=0;k<=14;k++)box(.062+(W-.124)*k/14,y+.338,1.24,.037,1.491,.054,hierro)
      for(const s of lados)box(W/2,y+.338+s*.743,1.211,W,.085,.154,hierro)
    }
  }
  if(!detalle){
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,1.569,.016,W/4,2.93,0x926f5c,'baldosa')
    box(W/2,3.013,.348,W,.166,.713,gris)
    box(W/2,H+.042,.623,W,.191,1.342,cal)
    box(W/2,H+.298,-.783,W,.072,3.949,0xb9bab4)
  }
  vano(g,detalle,W*.075,1.115,2.634,0x73432d,'madera',0xd69f65)
  for(const [u,b,material] of [[.374,2.197,'optica'],[.848,2.227,'cristal']]){
    const x=W*u
    if(!detalle){
      panel(x,1.491,.051,b,2.694,0xc3bab1,material)
      continue
    }
    const c=u>.5?0x37614a:0x50362e
    for(let i=-6;i<=6;i++)box(x+i*b/12,2.538,.122,.027,.569,.034,c)
    if(u>.5)g.grille(x,1.221,.106,b,2.13,.272,c)
    else{
      box(x,2.228,.128,b,.053,.081,c)
      box(x,1.142,.106,.047,2.137,.079,c)
    }
  }
  if(!detalle)return
  cajaLuz(g,W*.183,1.952)
  garabato(g,.537*W,.704*W,1.364,0x413b39,.069)
  panel(.228*W,1.486,.129,.326,2.226,cal)
  letrasVerticales(g,'JOYERÍA',.228*W,1.487,.147,2.047,.239,rojo)
  colgante(g,.18*W,3.826,.837,1.538,azul,(f,x,y,d)=>{
    f.label('VAY',x,y+.544,d,.807,.174,oro)
    f.label('JOYAS',x,y+.288,d,.663,.133,cal)
    for(const s of lados)f.ring(x+.125*s,y-.13,d,.173,.192,.054,oro)
    f.label('ORO Y PLATA',x,y-.56,d,.709,.075,cal)
  },1.215)
}

// El edificio siguiente alterna las ventanas rectas de la izquierda
// con dos miradores rectangulares y el hueco de sus jambas laterales.
function miradoresEntel(g,detalle){
  const {W,H,box,panel,band}=g
  const inicio=3.208,paso=(H-inicio)/4
  if(!detalle){
    for(let i=0;i<5;i++)for(let j=0;j<7;j++){
      panel(W*(i+.5)/5,H*(j+.5)/7,.016,W/5,H/7,0xe7b5a7,'ladrillo')
    }
    band(.633,.155,.032,piedra)
    band(inicio,.656,.253,0xc3b9ac)
  }
  for(let i=0;i<4;i++){
    const y=inicio+i*paso
    ventana(g,detalle,W*.152,y+paso*.532,W*.238,paso*.56,aluminio,'visillo',.046,4)
    if(!detalle)box(W*.147,y+paso-.143,.093,W*.302,.556,.239,piedra)
    for(const [u,b] of [[.471,W*.307],[.825,W*.279]]){
      const x=W*u,d=u>.5?1.109:1.217
      const h=paso*.477
      if(!detalle){
        box(x,y+paso*.5,d/2,b,paso,d,0xaea18f)
        box(x,y+h*.49,d/2,b+.072,h,d+.077,0xc3b9a6)
        panel(x,y+h+(paso-h)/2,d+.017,b,paso-h,0xd4d7da,'visillo')
        box(x,y+h,d/2,b+.104,.083,d+.145,borde)
        box(x,y+paso-.014,d/2,b+.118,.126,d+.128,borde)
        if(i===3)box(x,H+.269,d/2,b+.231,.57,d+.314,0xc0b298)
      }else{
        for(let k=0;k<5;k++){
          const t=x+b*(k/4-.5)
          box(t,y+h+(paso-h)/2,d+.036,.042,paso-h,.052,aluminio)
          if(k&&k<4)panel(t,y+h*.5,d+.05,.016,h-.083,0x928572)
        }
      }
      for(const s of lados){
        const t=x+s*(b/2+.013)
        const lateral=s>0?g.plano(t,d,t,0):g.plano(t,0,t,d)
        if(!detalle)lateral.panel(d/2,y+h+(paso-h)/2,.019,d,paso-h,0xaab5b6,'cristal')
        else for(let k=0;k<3;k++)lateral.box(d*k/2,y+h+(paso-h)/2,.033,.033,paso-h,.038,aluminio)
      }
    }
  }
  const a=.156*W,x=.518*W,t=.833*W
  if(!detalle){
    panel(a,1.521,.047,2.364,2.679,0xe7d6bf,'cortinaMetal')
    panel(x,1.546,.037,1.693,2.756,0xb5a9a3,'cristal')
    panel(t,1.757,.047,2.679,2.167,0xd4c4b0,'cortinaMetal')
    box(W*.321,2.513,.118,1.664,.669,.284,azul)
    return
  }
  sinAparcar(g,a,1.572,.089,.446)
  panel(a+.394,2.032,.164,.649,.513,cal)
  g.label('GARAJE',a+.394,2.154,.181,.56,.114,hierro)
  g.label('24 HORAS',a+.394,1.914,.181,.574,.092,hierro)
  for(let i=-1;i<=1;i++)box(x+.864*i,1.42,.098,.03,2.304,.041,aluminio)
  box(x,1.192,.098,1.697,.044,.039,aluminio)
  panel(x+.258,1.784,.127,.47,.64,cal,'afiches')
  garabato(g,t-1.171,t+1.282,1.813,rojo,.079)
  garabato(g,t-1.026,t+.691,1.001,0x544039,.076)
  garabato(g,W*.289,W*.392,1.434,0x332f31,.056)
  panel(t+.535,5.842,1.156,.678,.426,cal)
  colgante(g,W-.098,4.489,1.707,.97,cal,(f,x,y,d)=>{
    f.ring(x-.577,y,d,.149,.181,.077,azul)
    f.ring(x-.577,y,d+.004,0,0,.068,rojo)
    f.label('aquí',x+.16,y+.172,d,.926,.232,rojo)
    f.label('Entel',x+.164,y-.168,d,1.221,.263,azul)
  },1.039)
}
export const casasMiradores={torreJoyero,miradoresEntel}
