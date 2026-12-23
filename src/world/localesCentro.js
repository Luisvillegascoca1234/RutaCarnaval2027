// Vitrinas y carpintería a escala de peatón. Los marcos, retornos de
// persianas y toldos sí tienen profundidad para verse de perfil al caminar.
import { marca, perfil } from './carpinteria'
import { CARTEL, CHAPA, MADERA, PIEDRA, PULIDO, TELA } from './materia'
import { gremio, muestrario } from './gremiosTienda'
import { esEstudio, escaparateFotos, hoja, hojaLejos, localCerca, persiana as cortina, semilla } from './puertasCentro'
const papel=0xfffaed, negro=MADERA|0x292629, metal=CHAPA|0x424343, laton=CHAPA|0xb89755
const colores = {
  azul:[0x235786,papel], marino:[0x1d345e,0xf8d480], tigo:[0x264d8c,papel],
  fie:[0x155086,0xf0c65b], rojo:[0xb02529,papel], blanco:[0xf4f0e9,0xa12327],
  vino:[0x802630,0xfbeac2], naranja:[0xe78122,0x292629], amarillo:[0xf2ba32,0x312934],
  oro:[0xdbc190,0x5d3824], verde:[0x21805d,papel], viva:[0x8ea635,papel],
  agua:[0x92c3c0,0x194551], negro:[0x272726,papel], gris:[0xc5bfb5,0x323238],
  celeste:[0x438cb4,papel], morado:[0x553e7e,papel], rosa:[0xb34360,papel],
}
const lados=[-1,1]

export function banderola(g, x, y, titulo, paleta, alto=false, largo=1.45, salida=0) {
  const {box,label}=g, [bg,fg]=colores[paleta]
  const h=alto ? Math.max(1.89, titulo.length*.334) : .69
  const b=alto ? .59 : largo, d=.29+b*.5+salida
  for (const k of lados) {
    box(x,y+k*h*.427,.32+salida/2,.066,.061,.64+salida,metal)
    box(x,y+k*h*.427,.061,.148,.21,.122,metal)
  }
  box(x,y,d,.117,h+.055,b+.046,metal)
  box(x,y,d,.137,h,b,CARTEL|bg)
  for (const s of lados) {
    const giro=-s*Math.PI/2
    if(alto)for(let j=0;j<titulo.length;j++)
      label(titulo[j],x+s*.08,y+(titulo.length/2-j-.5)*(h-.132)/titulo.length,d,.36,.255,fg,giro)
    else {
      const [primero,...resto]=titulo.split(' ')
      if(resto.length&&titulo.length>9 && b<2.68) {
        label(primero,x+s*.08,y+.154,d,b*.88,.161,fg,giro)
        label(resto.join(' '),x+s*.08,y-.126,d,b*.89,.235,fg,giro)
      } else label(titulo,x+s*.08,y,d,b*.91,.283,fg,giro)
    }
  }
}

export function toldo(g,x,y,b,color,rayas,vuelo=1.01) {
  const {box,quad}=g
  const n=rayas?Math.max(3,2*Math.round(b*1.57)+1):1
  for(let i=0;i<n;i++){
    const a=x-b/2+i*b/n, f=a+b/n
    const c=marca(TELA,i%2?papel:color)
    quad([a,y,.092],[a,y-.31,vuelo],[f,y-.31,vuelo],[f,y,.092],c)
    quad([a,y-.3,vuelo],[a,y-.473,vuelo],[f,y-.473,vuelo],[f,y-.3,vuelo],c)
    if(rayas)quad([a,y-.457,vuelo], [a+b/n*.25,y-.547,vuelo+.009],
      [f-b/n*.25,y-.547,vuelo+.009],[f,y-.457,vuelo],c)
  }
  box(x,y-.344,vuelo-.039,b,.037,.061,metal)
  for(const s of lados)box(x+s*(b/2-.067),y-.339,vuelo/2,.04,.037,vuelo,metal)
}

// El fondo oscuro y los laterales se afilan hacia la puerta del patio.
function paso(g,x,b,h,detalle) {
  const {quad,panel,box}=g, l=x-b/2, r=x+b/2
  if(!detalle) {
    panel(x,.14+h/2,.024,b,h,MADERA|0x1e1c1b)
    panel(x,.21+h*.32,.029,b*.442,h*.639,0x372d26)
    panel(x,.16+h*.265,.035,b*.313,h*.509,0x716355,'cristal')
    quad([l,.13,.076],[r,.13,.076],[x+b*.295,.493,.044],[x-b*.295,.493,.044],PIEDRA|0x81766a)
    return
  }
  for (const s of lados){
    const a=x+s*b/2
    quad([a,.12,.074],[x+s*b*.29,.48,.04],[x+s*b*.29,h*.87,.04],[a,h+.124,.074],s===1?0x514a41:0x413a33)
    box(a,1.38,.109,.086,2.53,.137,metal)
  }
  box(x,.158,.163,b+.091,.086,.32,PIEDRA|0x99918a)
  panel(x,h*.84,.081,.264,.054,0xe2d8b8)
}

function vitrina(g,c,x,b,h,detalle,marco,orden) {
  const {panel,box,grille,frame}=g
  const m=c.material, persiana=m==='cortinaMetal', garaje=m==='cochera'||m==='metal'
  const madera=m==='madera'||m==='porton'
  const hi=h+.121, y=.121+h/2
  if(m==='pasaje')return paso(g,x,b,h,detalle)
  if(persiana || garaje || madera || m==='malla'){
    const borde=madera?perfil(marco):metal
    if(!detalle) {
      panel(x,y,.024,b+.085,h+.058,negro)
      if(persiana)panel(x,y,.04,b-.083,h-.049,cortina(g.w,orden,c.color))
      else if(m==='malla')panel(x,y,.04,b-.083,h-.049,c.color || 0xffffff,m)
      else hojaLejos(g,hoja(g.w,orden,m,c.color),x,y,b-.083,h-.049,.04)
      return
    }
    for(const s of lados)box(x+s*b*.495,y,.107,.078,h,.143,borde)
    box(x,hi-.045,.118,b+.09,.132,.174,borde)
    if(persiana) {
      box(x,.235,.098,b,.109,.097,CHAPA|0x585854)
      box(x,.414,.12,.207,.082,.073,metal)
      box(x,.32,.147,.071,.118,.057,laton)
    } else if(m!=='malla') {
      box(x,y,.088,.052,h,.064,borde)
      for(const s of lados)box(x+s*.097,1.17,.139,.045,.188,.058,madera?laton:metal)
      if(madera && h>2.7) {
        panel(x,hi-.257,.136,b-.072,.381,0xc4c5b8,'cristal')
        for(let i=0;i<5;i++)panel(x+b*(i-2)*.19,hi-.257,.147,.042,.381,borde)
        box(x,hi-.45,.149,b,.069,.118,borde)
      }
    }
    return
  }
  const n=Math.max(1,Math.round(b/1.5)),w=b/n
  const entrada=x+(c.invertir?-1:1)*(b-w)/2
  const marcoLocal=perfil(c.marco || (m==='oficina'? 0xb2b3aa:marco))
  if(!detalle) {
    panel(x,y,.022,b+.13,h+.071,negro)
    if(esEstudio(c))escaparateFotos(g,orden,{x,b,h,puerta:entrada},false)
    else if(gremio(c))muestrario(g,gremio(c),semilla(g.w,orden),{x,b,h,puerta:entrada},false)
    else for(let j=0;j<n;j++){
      const X=x-b/2+w*(j+.5)
      const puerta=n>1 && Math.abs(X-entrada)<.05
      panel(X,y,.041,w-.041,h-.06,0xffffff,puerta?'cristal':m)
      if(puerta)panel(X,y+.127,.065,w*.82,h*.64,0xb8af96,m)
    }
    return
  }
  frame(x,y,.143,b,h,marcoLocal,.068,.12)
  for(let i=1;i<n;i++)box(x-b/2+w*i,y,.088,.047,h,.076,marcoLocal)
  panel(x,hi-.45,.137,b,.06,marcoLocal)
  panel(x,.272,.088,b,.236,marcoLocal)
  box(x,.159,.169,b+.081,.08,.371,PIEDRA|0xa59c8b)
  if(!c.reja) {
    const a=entrada+(c.invertir?1:-1)*w*.29
    box(a,1.23,.173,.032,.51,.038,CHAPA|0xcac5b1)
    for (const s of lados)box(a,1.23+.228*s,.133,.03,.03,.095,CHAPA|0xb1ad9d)
    if(c.nombre && b>2.8) {
      panel(entrada,1.68,.121,.376,.155,CARTEL|papel)
      g.label('ABIERTO',entrada,1.68,.133,.326,.065,0x9a2726)
    }
  } else grille(x,y,.182,b,h,.315,0x989485)
}

// Expositores de cerámica en la vereda de Ayacucho. Se comparte la
// posición con el paso a pie para dejar libre el resto de la acera.
export function expositores(W,lista,colocar) {
  if(!lista?.some(c=>c.muestras))return
  const unidad=(W-.196)/lista.reduce((s,k)=>s+(k.parte||1),0)
  let a=.098
  for (const c of lista) {
    const ancho=unidad*(c.parte||1)
    if(c.muestras&&ancho>1.8)colocar(a+.32,Math.min(1.85,ancho*.45))
    a+=ancho
  }
}

function expositor(g,l,w){
  const {box,quad}=g
  const colores=[0xe8d5c1,0x6f6760,0xf5eee2,0xc99979,0x9e6046,0x346c82,0xc5aa8d,0xd6a252,0xebdcc2,0xc7cec4,0x8096a1,0x724f3f]
  box(l+w/2,.189,.474,w+.1,.144,.543,MADERA|0x494239)
  const posicion=(x,y)=>[l+x,.242+y,.751-y*.251]
  quad(posicion(0,0),posicion(w,0),posicion(w,1.67),posicion(0,1.67),0x463a32)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const x=w*i/4,y=.417*j
    const p=(a,b)=>{const q=posicion(x+a,y+b);q[2]+=.014;return q}
    quad(p(.01,.01),p(w/4-.01,.01),p(w/4-.01,.405),p(.01,.405),PULIDO|colores[(4*j+i+g.w.seed)%colores.length])
  }
  for(const s of [l,l+w])box(s,1.045,.519,.062,1.736,.065,MADERA|0x483733)
}

// Un tablero de afiches es de un estudio de fotos. La que copia o imprime
// tiene estantes de papel, y la de seguridad, herrajes y alarmas.
const rubro=c=>c.material!=='afiches'||!c.nombre||esEstudio(c)?c
  :{...c,material:/SEGUR/.test(c.nombre)?'ferreteria':'libros'}

// Reparto de los locales a lo ancho del predio, común a los tres niveles.
function huecos({W},lista,techo) {
  const unidad=(W-.196)/lista.reduce((s,k)=>s+(k.parte||1),0)
  let a=.098
  return lista.map(rubro).map((c)=>{
    const parte=unidad*(c.parte||1), x=a+parte*.5, nombre=c.nombre
    const b=Math.max(.32,Math.min(parte-(nombre?.length?.15:.36),nombre?6.8:c.material==='madera'?1.56:4.42))
    const grande=nombre && parte>3.5, bajo=techo<3.23
    const cartel=grande&&!bajo?.795:.578
    const h=Math.min(3.21,techo-(nombre?cartel+.147:.37)), n=Math.max(1,Math.round(b/1.5))
    const hueco={c,a,parte,x,b,h,cartel,puerta:x+(c.invertir?-1:1)*(b-b/n)/2}
    a+=parte
    return hueco
  })
}
export function menudoLocales(g,lista=g.p.locales,techo=3.57) {
  for(const [i,hueco] of huecos(g,lista,techo).entries())localCerca(g,i,hueco)
}

export function plantaBaja(g,detalle,lista=g.p.locales,techo=3.57) {
  const {W,w,p,r,box,panel,label}=g
  if(!lista.length)return
  if(g.models.boca)return g.models.boca(()=>menudoLocales(g,lista,techo))
  if(detalle)expositores(W,lista,(x,b)=>expositor(g,x,b))
  const marco=p.marco || [0x473832,0x5f4032,0x465353,0x716b5f,0x474447][w.seed%5]
  for(const [i,{c,a,parte,x,b,h,cartel}] of huecos(g,lista,techo).entries()) {
    const nombre=c.nombre, [fondo,letra]=colores[c.tinta]
    vitrina(g,c,x,b,h,detalle,marco,i)
    if(nombre) {
      const y=techo-.5*cartel-.042, L=Math.min(parte-.06,b+.52)
      if(!detalle) {
        box(x,y,.137,L,cartel,.254,CARTEL|fondo)
        if(c.toldo)toldo(g,x,techo-cartel+.038,L-.05,c.tinta==='blanco'?letra:fondo,c.toldo==='rayas',c.vuelo)
      } else {
        const alto=Math.min(.383,cartel*.46,L/(nombre.length*.68+.7))
        const logo=L>3.4 && ['botica','optica'].includes(c.material)
        const icono=x-L*.5+.438
        if(logo) {
          if(c.material==='botica') {
            panel(icono,y,.278,.465,.152,CARTEL|letra)
            panel(icono,y,.279,.152,.465,CARTEL|letra)
          } else {
            for (const s of lados)g.ring(icono+s*.148,y,.281,.117,.092,.025,letra)
            panel(icono,y+.018,.28,.079,.023,letra)
          }
        }
        label(nombre,x+(logo?.325:0),y+.011,.28,L*(logo?.78:.905),alto,letra)
        if((w.seed+i)%3===0)panel(x,y-cartel*.416,.282,L*.993,.049,CARTEL|letra)
        if(c.bandera)banderola(g,a+parte-.292,techo+.436,c.bandera,c.tinta)
        if(c.vertical)banderola(g,a+.311,techo+1.276,c.vertical,c.tinta,true)
      }
    }else if(detalle && h < techo-.56 && r()<.46) {
      panel(x,h+.32,.046,b,.218,MADERA|0x413833)
      for(let k=.12;k<b;k+=.189)panel(x-b/2+k,h+.32,.056,.029,.209,perfil(marco))
    }
  }
}
