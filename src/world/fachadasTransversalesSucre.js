import { dosAguas } from './colegiosPiezas'
import { medidaTsu, hueco, techo, mata, canales, setoTsu, escala, lajas, pintada, volumen, tono, lados, cal, tejaRoja } from './piezasTransversalesSucre'
import { cespedVivo } from './jardinFachada'

// Fachadas singulares de Camacho, Petot y Linares entre Bolívar y Sucre.
// Panorámicas de agosto de 2015 (fuentes-centro.md). Las abscisas `s` son
// metros desde Bolívar medidos en alzados ortorrectificados; `escala` las
// lleva al alzado, con a=0 a la izquierda mirando desde la calle.
const igual=a=>a
const marron=0x47342d, guindo=0x74363a

// Petot, vereda oeste, esquina con Bolívar: planta baja encalada con
// zócalo de tablas azul pizarra y plantas altas voladas entre pilastras.
// La cara de Bolívar reutiliza este alzado: `ejes` son las pilastras y
// `vanos` los huecos de la planta baja [tipo, centro, ancho, alto, color]
// (b portón blanco); `rehundidos` marca los paños a ras de la pared.
function azulPetotTsu(g,detalle){
  const {W,H,p,box,panel,band,quad}=g
  const azul=0x4a6474, crema=0xe4dfd3, blanco=0xf1efe8
  const k=W/(p.width||W), base=3.35
  const pisos=Math.max(1,Math.round((H-base-.5)/3)), alto=3.1
  const n0=Math.max(1,Math.round(W/4.4))
  const ejes=(p.ejes||Array.from({length:n0+1},(_,i)=>i*(p.width||W)/n0)).map(a=>a*k)
  const hundido=i=>(p.rehundidos||[]).includes(i)
  if(!detalle){
    for(let i=0,n=Math.ceil(W/.36);i<n;i++)panel((i+.5)*W/n,.47,.03,W/n-.03,.94,i%2?azul:tono(azul,.9))
    panel(W/2,.47,.02,W,.94,tono(azul,.55))
    panel(W/2,.96,.035,W,.05,tono(azul,.7))
    for(let i=1;i<ejes.length;i++){
      const a=ejes[i-1], b=ejes[i], m=(a+b)/2
      if(hundido(i-1)){
        // Paño a ras con una visera azul sobre la ventana.
        box(m,H-1.35,.3,b-a,.34,.6,azul)
        continue
      }
      box(m,(base+H)/2,.25,b-a,H-base,.5,crema)
      box(m,base+.04,.26,b-a,.12,.54,azul)
      // Ondas del pretil: un realce suave junto a cada pilastra.
      for(const e of [a+.45,b-.45])box(e,H+.08,.25,.9,.16,.5,crema)
    }
    ejes.forEach((e,i)=>{
      const a=Math.min(W-.2,Math.max(.2,e)), v=hundido(i)&&hundido(i-1)?.1:.58
      box(a,(base+H+.35)/2,v/2,.4,H-base+.35,v,azul)
      // Ménsula en cuña bajo cada pilastra.
      quad([a-.2,base-.5,.02],[a+.2,base-.5,.02],[a+.2,base,v],[a-.2,base,v],tono(azul,.8))
      for(const s of lados)quad([a+s*.2,base-.5,.02],[a+s*.2,base,v],[a+s*.2,base,.02],[a+s*.2,base-.5,.02],azul)
    })
    band(H-.02,.06,.12,tono(crema,.92))
  }
  for(let j=0;j<pisos;j++)for(let i=1;i<ejes.length;i++){
    const h=hundido(i-1), x=(ejes[i-1]+ejes[i])/2, b=Math.min(2.4,ejes[i]-ejes[i-1]-.85)
    if(b<.6)continue
    const y=base+2.1+alto*j-(h?.3:0)
    hueco(g,detalle,['v',x-b/2,x+b/2,y-.72,y+.72,{d:h?0:.5,rec:azul,banda:.08,marco:blanco,alf:azul,hojas:b>1.7?4:2,tela:j%2?'cortina':'visillo'}],igual)
  }
  for(const [t,a,b=1.3,h,col] of p.vanos||[]){
    const x=a*k, r={rec:azul,banda:.09}
    if(t==='b'||t==='p')hueco(g,detalle,['p',x-b/2,x+b/2,.12,.12+(h??2.5),{...r,col:col??0xeceae2,montante:b>1.1?.3:0,hojas:b>2?4:2,marco:blanco}],igual)
    else hueco(g,detalle,['v',x-b/2,x+b/2,1.25,1.25+(h??1.45),{...r,marco:0xd9d6cc,reja:0xdedbd0,barras:'c',hojas:2,alf:azul}],igual)
  }
}

// Torre angosta de vidrio azul (siete niveles). El portón de tablas, nº
// 1620, abre bajo una viga ocre; sobre él, un patinejo con dos cuerpos
// crema de ventanas y un tejadillo; arriba el vidrio toma todo el ancho.
function vidrioPetotTsu(g,detalle){
  const {W,H,box,panel,label}=g, X=escala(g)
  const vidrio=0x31456c, viga=0x8a6240, cr=0xd9d2c4
  const pn=X(22.95)
  if(!detalle){
    volumen(g,0,pn,-.02,-9,0,H-.8,0xa8604a)
    volumen(g,pn,W,-1.3,-9,0,H-.8,0xa8604a)
    volumen(g,pn,W,-.02,-1.4,7.9,H-.8,0xa8604a)
    for(const [a,b,v] of [[0,X(24.2),.22],[X(22.1),W,.22]])box((a+b)/2,1.75,v/2,b-a,3.5,v,0x7d4a34)
    box(W/2,3.55,.16,W,.75,.32,viga)
    box(W/2,3.96,.18,W,.09,.42,0x5d3a28)
    panel(pn/2,(4+H-.8)/2,.02,pn-.06,H-4.8,vidrio,'espejo')
    panel((pn+W)/2,(7.9+H-.8)/2,.02,W-pn-.06,H-8.7,tono(vidrio,.92),'espejo')
    // Remate de ladrillo escalonado.
    box(pn/2,H-.55,-.1,pn,.6,.2,0xc4744f)
    box((pn+W)/2,H-.35,-.1,W-pn,.85,.2,0xc4744f)
    // Patinejo: cuerpos crema volados y tejadillo de teja.
    for(const y of [5.95,7.2])box((pn+W)/2+.1,y,-.55,W-pn-.35,1.05,1.3,cr)
    panel((pn+W)/2,5.2,-1.28,W-pn,2.4,0xb06a58)
    for(let i=0;i<4;i++)box(pn+.2+i*.26,4.95-.05*i,-.5+.05*i,.22,.1,.75,tejaRoja)
  }else{
    for(let y=5.2;y<H-1;y+=1.18)panel(pn/2,y,.05,pn,.045,0x1d2740)
    for(let y=8.4;y<H-1;y+=1.18)panel((pn+W)/2,y,.05,W-pn,.045,0x1d2740)
    for(const a of [pn/3,pn*2/3])panel(a,(4+H-.8)/2,.05,.045,H-4.8,0x1d2740)
    panel((pn+W)/2,(7.9+H-.8)/2,.05,.045,H-8.7,0x1d2740)
    for(const y of [9.4,11.8,14.1])for(const a of [pn*.5,(pn+W)/2])if(y<H-1.2)panel(a,y,.055,.62,.85,0x6d5e4c,'cortina')
    label('1620',X(23.05),2.35,.1,.7,.16,0xd8b45a,0,-.35)
  }
  hueco(g,detalle,['p',22.1,24.15,.1,3.15,{d:.02,col:0x6d2f24,est:'tabla',hojas:3,montante:.42,marco:0x2a1d18}],X)
  for(const y of [5.95,7.2])hueco(g,detalle,['v',21.85,22.6,y-.28,y+.32,{d:.12,marco:0x5b4636,alf:false,tela:'cortina',hojas:2}],X)
}

// Pasaje con reja naranja: callejón de cemento entre medianeras blancas,
// con un bloque de tres plantas al fondo. Una hoja queda entreabierta.
function pasajePetotTsu(g,detalle){
  const {W,box,panel,railing,label}=g, X=escala(g)
  const naranja=0xd8602f, fondo=-17
  const a=X(35), b=X(33.15)
  if(!detalle){
    box(W/2,.02,fondo/2,W,.04,-fondo,0x9d988f)
    volumen(g,0,.22,0,fondo,0,5.5,0xe9e4d8)
    volumen(g,W-.22,W,0,fondo,0,5.9,0xd9c8ae)
    for(const [d,y] of [[-3,2],[-5,3.6],[-7.5,1.9],[-10,3.2]])box(.24,y,d,.05,1.15,.75,0x5a5148)
    box(W/2,4.4,fondo-.5,W,8.8,1,0xd2a98c)
    for(const y of [1.6,4.6,7.4])panel(W/2,y,fondo+.02,1.5,1.2,0x46505c,'cristal')
    // Bastidor y chapa baja de la hoja cerrada.
    box((a+b)/2,.5,.04,b-a,.62,.05,naranja)
    for(const y of [.17,.83,1.62,2.18])box((a+b)/2,y,.05,b-a,.06,.07,naranja)
    for(const x of [a,b])box(x,1.17,.05,.08,2.06,.08,naranja)
    // Hoja entreabierta, vista casi de canto.
    box(W-.36,.5,-.35,.06,.62,.75,naranja)
    for(const y of [.83,1.62,2.18])box(W-.36,y,-.35,.05,.06,.75,naranja)
    box((a+b)/2-.05,1.78,.1,.42,.6,.03,0xf2f0e8)
  }else{
    railing((a+b)/2,.85,.05,b-a-.08,1.3,naranja)
    for(let d=-.05;d>-.75;d-=.13)box(W-.36,1.5,d,.025,1.3,.025,naranja)
    label('NO',(a+b)/2-.05,1.92,.125,.24,.14,0xb3302a)
    label('ESTACIONAR',(a+b)/2-.05,1.66,.125,.36,.055,0x2a2a2a)
  }
}

// Instituto de informática: casa de una planta gris con paños naranja.
// El pendón de cursos está apoyado junto a la puerta, bajo el escudo verde.
function informaticaPetotTsu(g,detalle){
  const {box,label,quad}=g, X=escala(g)
  medidaTsu(g,detalle)
  const a=X(39.55), v=0x5b9a4c
  if(!detalle){
    // Pendón de pie, algo inclinado contra la pared.
    quad([a-.5,.62,.42],[a+.5,.62,.42],[a+.5,2.42,.2],[a-.5,2.42,.2],v)
    quad([a-.5,2.05,.255],[a+.5,2.05,.255],[a+.5,2.42,.21],[a-.5,2.42,.21],0xeef0e4)
    quad([a+.02,.75,.42],[a+.48,.75,.42],[a+.48,1.5,.325],[a+.02,1.5,.325],0xdfe6d2)
    box(X(41.05),3.95,.1,.86,.86,.08,0x3d7a3c)
    box(X(41.05),3.95,.15,.56,.56,.03,0x9cbf73)
  }else{
    label('INFORMÁTICA',a,2.24,.245,.86,.105,0x2c6b35)
    ;['WORD','EXCEL','POWER POINT','DISEÑO WEB','CONTABLES','MATEMÁTICAS'].forEach((t,i)=>
      label(t,a-.2,1.9-i*.17,.29+i*.022,.5,.07,cal))
  }
}

// Portón de madera en espiga bajo un tejaroz de teja, entre machones
// enchapados de piedra laja; detrás asoma la medianera de adobe.
function portonTejaPetotTsu(g,detalle){
  const {W,box,mosaico,quad,panel}=g, X=escala(g), verde=0x7e8271
  if(!detalle){
    volumen(g,0,W,-.02,-.4,0,3.95,verde)
    volumen(g,0,.4,-.4,-7,0,6.2,0xb59a7e)
    quad([.2,6.2,-.4],[.2,6.2,-7],[.2,4.7,-7],[.2,4.7,-7],0xa88c70)
    for(const [s0,s1] of [[47.15,46.2],[52,51.05]]){
      const a=(X(s0)+X(s1))/2,b=Math.abs(X(s1)-X(s0))
      box(a,1.9,.04,b,3.8,.12,0x9d8468)
      mosaico(a,1.9,.104,b,3.8,0xc2a07c,'piedra',1.5,.55)
    }
    techo(g,false,{t:'teja',y:4.12,alto:.62,d0:0,fondo:1.5,vuelo:.95,ladoA:.95,ladoB:-.15,c:0xcf8a7e,cumbrera:.5,sofito:0x7a4a32})
    box(W/2-.4,3.98,.45,W+.7,.14,.8,0x7a4a32)
  }else techo(g,true,{t:'teja',y:4.12,alto:.62,d0:0,fondo:1.5,vuelo:.95,c:0xcf8a7e,cumbrera:.5})
  hueco(g,detalle,['p',47.45,50.5,.12,3.55,{col:0xa56b42,est:'espiga',hojas:2,rec:0x6d7162,banda:.16}],X)
  if(!detalle)panel(X(48.75),2.45,.1,.3,.36,0xe8d9b0)
}

// Edificio rosa y blanco de la esquina con Bolívar. La curva de cinco
// plantas (hasta a=5,5) la dibuja la acera de Bolívar; aquí siguen un
// paño liso, la caja de escalera, y dos cuerpos volados de seis plantas
// separados por un hueco con riostras doradas.
function torreRosaPetotTsu(g,detalle){
  const {W,H,box,panel,line,railing}=g, X=escala(g)
  const rosa=0xc88a86, blanco=0xf1efe9, repisa=0xe2ddd4, dorado=0xc2a45f, fondo=-12
  const a0=5.5, sue=5.2, planta=2.6
  const cuerpos=[[X(11.85),X(14.9)],[X(16.2),W]], huecos=[[X(9.95),X(11.85)],[X(14.9),X(16.2)]]
  if(!detalle){
    volumen(g,a0,X(9.95),0,fondo,0,13.3,rosa)
    volumen(g,X(9.95),W,0,fondo,0,H-.3,rosa)
    g.quad([a0,H-.29,0],[W,H-.29,0],[W,H-.29,fondo],[a0,H-.29,fondo],0xcfc8bd)
    panel((a0+W)/2,.4,.02,W-a0,.8,0xebe6dc)
    // Paño blanco volado que recoge la curva de la esquina.
    box((a0+X(9.95))/2,(sue+13.5)/2,.25,X(9.95)-a0,13.5-sue,.5,blanco)
    box((X(8.2)+X(9.95))/2,13.95,.25,X(9.95)-X(8.2),.9,.5,blanco)
    box(X(10.9),H+.2,-1.2,1.9,1,2.2,rosa)
    for(const [a,b] of cuerpos){
      box((a+b)/2,(sue+H)/2,.25,b-a,H-sue,.5,blanco)
      box((a+b)/2,H+.05,.2,b-a+.1,.1,.62,repisa)
    }
    for(const a of [X(14.95),X(16.15),X(9.98)])box(a,2.6,.06,.12,5.2,.12,tono(rosa,.85))
  }else{
    // Juntas del revestimiento blanco.
    for(const [a,b] of cuerpos){
      for(let y=sue+.65;y<H;y+=.65)panel((a+b)/2,y,.505,b-a,.018,0xd8d3c8)
      for(let x=a+.62;x<b-.1;x+=.62)panel(x,(sue+H)/2,.505,.018,H-sue,0xd8d3c8)
    }
    for(const [a,b] of huecos)for(let y=6.7;y<H-2.4;y+=planta){
      line(a+.05,y,b-.05,y+planta-.2,.42,.07,dorado)
      line(a+.05,y+planta-.2,b-.05,y,.42,.07,dorado)
      for(const q of [0,planta-.2])panel((a+b)/2,y+q,.42,b-a,.05,dorado)
    }
    // Mostrador y toldillo del puesto de la tienda sur.
    railing(X(17.2),.1,.5,.8,.8,0x7a4b2c)
  }
  const pinta=(s0,s1,y,h,o={})=>hueco(g,detalle,['v',s0,s1,y-h/2,y+h/2,{marco:0x3e3430,alf:o.d?repisa:tono(rosa,1.1),tela:'cortina',...o}],X)
  for(const [s0,s1] of [[12.1,14.4],[17.2,19.8]]){
    pinta(s0,s1,4.45,.95)
    for(let j=0;j<4;j++)pinta(s0+.05,s1-.05,6.75+planta*j,1.2,{d:.5,hojas:3,tela:j%2?'visillo':'cortina'})
  }
  // Escalera: ventanales a media altura; hueco sur: ventanas bajas.
  for(let j=0;j<5;j++)pinta(10.45,11.4,3.1+planta*j,1.75,{alf:false,tela:'cristal',hojas:1,travesano:[.33,.66]})
  for(let j=0;j<5;j++)pinta(15.05,16.05,4.5+planta*j,.55,{tela:'cristal',hojas:2})
  hueco(g,detalle,['p',9.05,9.85,.12,2.45,{col:0x4a2c26,filas:5}],X)
  hueco(g,detalle,['v',7.3,8.4,1.4,2.45,{marco:marron,reja:0x3a3330,barras:'c',alf:tono(rosa,1.1),tela:'cortina'}],X)
  hueco(g,detalle,['l',12.1,14.3,.15,2.4,{tela:'ropa'}],X)
  hueco(g,detalle,['v',14.98,16.12,1.55,2.35,{marco:0x35504c,reja:0x35504c,barras:'c',alf:tono(rosa,1.1),tela:'cristal'}],X)
  hueco(g,detalle,['l',16.7,20.1,.15,2.35,{tela:'abarrotes',mostrador:0x9a5a30}],X)
  if(!detalle)g.quad([X(16.4),2.75,.05],[X(16.4),2.45,1.15],[X(20.2),2.45,1.15],[X(20.2),2.75,.05],0xa86a48)
}

// Jardín tras un murete de piedra parda con juntas blancas, pilares del
// mismo aparejo y un seto alto; al sur, el portón de reja morada.
function setoPetotTsu(g,detalle){
  const {W,box,railing,panel}=g, X=escala(g), fin=X(52.05), junta=0xd8cfc4, parda=0x7d5a4c, talla=[.27,.17]
  const pilares=[40.35,43.95,46.45,49.05,52.05,55.2]
  if(!detalle){
    box(fin/2,.5,-.12,fin,1,.3,junta)
    box(fin/2,1.05,-.1,fin,.1,.42,0x8c4a3c)
    for(const s of pilares){
      const a=X(s), b=s>55?.95:.46
      box(a,1.25,-.1,b,2.5,.44,junta)
      box(a,2.55,-.1,b+.12,.1,.56,0xd5d0c6)
    }
    // Casa baja de calamina, retirada tras el jardín.
    volumen(g,X(41),X(51.6),-5.2,-11,0,3.35,0xe7dfd0)
    techo(g,false,{t:'zinc',a0:X(41),a1:X(51.6),d0:-5.2,fondo:11,y:3.35,alto:1.25,vuelo:.45,c:0xbfc5c5,hastial:0xe7dfd0})
    box(W/2,.03,-2.8,W,.06,5.2,0x6f7a4a)
    cespedVivo(g,X(41),X(51.6),-1,-5.2,.06,0x6f7a4a)
    panel(X(53.5),.42,-.02,2.3,.62,0x7d3f33)
    volumen(g,X(52.2),W,-6,-6.3,0,3.4,0xf1eee7)
    volumen(g,W-.2,W,-.4,-6.2,0,3.6,0xf3f0ea)
  }else{
    lajas(g,0,fin,.02,.98,.036,parda,talla)
    for(const s of pilares){
      const b=s>55?.95:.46
      lajas(g,X(s)-b/2,X(s)+b/2,.02,2.48,.126,parda,talla)
    }
    railing(X(53.5),.1,.02,2.35,2.3,0x5c2a48)
    panel(X(53.35),1.3,.05,.09,2.5,0x6a2038)
    for(let a=X(46.7);a<X(48.8);a+=.16)panel(a,1.55,.02,.025,.95,0x55302c)
  }
  setoTsu(g,detalle,X(40.5),X(51.8),-.62,3.3)
}

// Tapia blanca de remate naranja con portón de rombos; al fondo del patio
// asoma una casa blanca con cubierta a un agua.
function tapiaPetotTsu(g,detalle){
  const {W,H,box,panel,label}=g, X=escala(g), cal1=0xf1ece2
  if(!detalle){
    volumen(g,0,W,0,-.26,0,H,cal1)
    box(W/2,H+.03,-.13,W,.12,.4,0xd9692e)
    panel(W/2,.16,.012,W,.32,0x4f4b47)
    const c0=X(33.9), c1=X(37.8), f=-3.3, q=(a,b,y0,y1,y2,y3,c)=>g.quad([a,y0,f],[b,y1,f],[b,y2,f],[a,y3,f],c)
    volumen(g,c0,c1,f-.02,-9,0,5.35,0xf4f1ea)
    q(c0,c1,3.5,3.5,6.25,5.4,0xf4f1ea)
    g.quad([c1,5.3,f],[c1,5.3,-9],[c1,6.25,-9],[c1,6.25,f],0xf4f1ea)
    g.quad([c0-.35,5.38,f+.35],[c1+.4,6.4,f+.35],[c1+.4,6.4,-9.2],[c0-.35,5.38,-9.2],0xb9bcbb)
    g.line(c0-.35,5.34,c1+.4,6.34,f+.36,.13,0xe9e6de)
    panel(X(35.4),5,f+.02,1,.95,0x9b7f8c)
    panel(X(36.7),5.05,f+.02,1.15,.8,0x4f5a63,'cortina')
  }else{
    label('FABY',X(36.45),2.05,.03,.95,.3,0x2c2c30,0,-.08)
    label('TE AMO',X(36.45),1.66,.03,1,.24,0x2c2c30,0,-.08)
  }
  hueco(g,detalle,['p',31.6,34.1,.12,2.6,{col:0x2b2b2d,est:'rombo',hojas:3,rec:0xd9d2c5,banda:.08}],X)
  hueco(g,detalle,['c',35.35,35.9,.9,2.7,{}],X)
  hueco(g,detalle,['c',37.05,38.3,.9,2.7,{}],X)
}

// Tapias rosadas: `teja` les pone albardilla de teja, `repisa` la línea de
// imposta y `kiosko` un puesto azul con sombrilla en esa abscisa.
function tapiaRosaPetotTsu(g,detalle){
  const {W,H,p,box,panel}=g, X=escala(g), c=p.color
  const alto=p.teja?H-.45:H
  if(!detalle){
    volumen(g,0,W,0,-.3,0,alto,c)
    panel(W/2,.25,.012,W,.5,0x8f7f78)
    if(!p.teja)box(W/2,H+.02,-.15,W,.1,.42,tono(c,.86))
    if(p.repisa)box(W/2,3.2,.07,W,.12,.14,tono(c,.86))
  }
  if(p.teja)techo(g,detalle,{t:'teja',y:alto,alto:.45,d0:0,fondo:.75,vuelo:.35,cumbrera:.4,c:0xc67a62,sofito:0x8a5a48,ladoA:0,ladoB:0})
  for(const [s0,s1,y0,y1,col,n] of p.pintadas||[])pintada(g,detalle,X(s0),X(s1),y0,y1,col,n)
  for(const v of p.vanos||[])hueco(g,detalle,v,X)
  if(p.kiosko&&!detalle){
    const a=X(p.kiosko)
    box(a,.95,.3,1.5,1.9,.55,0x2f67a8)
    panel(a,1.35,.585,1.2,.7,0x3a3531,'abarrotes')
    box(a,2.52,.35,2.3,.06,.8,0x3f7fc0)
    for(const s of lados)box(a+s*.7,2.2,.3,.05,.65,.05,0xc9ccd0)
  }
}

// Casa blanca de tres plantas: zócalo de sillar con escalera, terraza de
// antepecho de piedra, mirador curvo de vidrio y, a ras de calle, el
// cuerpo del garaje guindo con el alero de losa.
function chaletCurvoPetotTsu(g,detalle){
  const {W,box,panel,quad,railing}=g, X=escala(g)
  const blanco=0xf2efe8, gris=0xa8a298, sillar=0xe5dfd0, teja=0xb07a62
  const cu=X(62.1), rx=X(59.5), rr=1.75, rd=-1.55
  const curva=(y0,y1,e,c,n=14)=>{
    const P=(i,y)=>[rx-Math.cos(Math.PI*i/n)*(rr+e),y,rd+Math.sin(Math.PI*i/n)*(rr+e)]
    for(let i=0;i<n;i++)quad(P(i,y0),P(i+1,y0),P(i+1,y1),P(i,y1),c)
  }
  const e0=X(58.25), e1=X(60.9), t0=X(56.5), t1=X(61.2), junta=0xbdb5a6
  if(!detalle){
    volumen(g,X(56.3),cu+.1,-1.6,-9.5,0,9.1,blanco)
    volumen(g,cu,W,0,-9.5,0,8.9,blanco)
    // Alero de losa, volado sobre la vereda.
    box((X(56.3)+cu)/2,9.2,-4.7,cu-X(56.3)+.6,.2,9.9,0xe4dfd5)
    box((cu+W)/2,9,-4.2,W-cu+.25,.18,9.9,0xe4dfd5)
    box((cu+W)/2,9.12,-4.2,W-cu+.4,.06,10.2,0x8f8a84)
    // Zócalo de sillar que sube con la escalera.
    quad([e0,0,.02],[cu,0,.02],[cu,3.35,.02],[e1,3.35,.02],junta)
    quad([e0,0,.02],[e1,3.35,.02],[e0,1.9,.02],[e0,1.9,.02],junta)
    volumen(g,X(58.9),cu,0,-1.6,0,1.8,sillar)
    line3(g,e0,1.9,e1,3.35,.05,.1,0xf4f1ea)
    for(const [s,b] of [[56.45,.36],[57.85,.6]]){
      box(X(s),1.25,-.1,b,2.5,.4,s<57?0xd8cfc4:junta)
      box(X(s),2.56,-.1,b+.16,.13,.56,teja)
    }
    // Antepecho de piedra parda de la terraza y dintel volado.
    box((t0+t1)/2,3.3,-1.05,t1-t0,.8,.2,0xd8cfc4)
    box((t0+t1)/2,3.74,-1.05,t1-t0+.1,.1,.32,teja)
    box((X(58)+cu)/2,5.95,-.9,cu-X(58)+.2,.16,1.5,0xded8cc)
    // Mirador curvo: antepecho blanco, vidrio ahumado y dintel.
    curva(6.15,7.05,0,blanco); curva(7.05,8.85,-.03,0xa9ada0); curva(8.85,9.1,0,blanco)
    // Paños grises bajo las ventanas del cuerpo sur.
    for(const [y0,y1] of [[3.55,4.3],[6.35,7.15]])panel((X(62.8)+X(65))/2,(y0+y1)/2,.015,2.15,y1-y0,gris)
    box(cu-.05,4.6,.1,.12,8.4,.12,0x8b9498)
  }else{
    // Sillares crema escalonados bajo la rampa y piedra parda arriba.
    lajas(g,e0,cu,.03,1.86,.036,sillar,[.42,.26])
    for(let i=0;i<4;i++){
      const a=e0+(e1-e0)*(i+1)/4, y=1.9+1.45*i/4
      lajas(g,a-(e1-e0)/4*.35,cu,y,y+.34,.036,sillar,[.42,.3])
    }
    lajas(g,X(57.85)-.3,X(57.85)+.3,.03,2.45,.106,sillar,[.3,.24])
    lajas(g,X(56.45)-.18,X(56.45)+.18,.03,2.45,.106,0x7d5a4c,[.2,.17])
    lajas(g,t0,t1,2.92,3.68,-.94,0x7d5a4c,[.27,.17])
    for(let i=0;i<=10;i++){
      const u=Math.PI*i/10
      box(rx-Math.cos(u)*rr,7.95,rd+Math.sin(u)*rr,.05,1.8,.05,0x8f9088)
    }
    for(const y of [7.62,8.25])curva(y-.02,y+.02,.01,0x8f9088)
    // Reja de entrada, de barrotes crema y pardos.
    for(let i=0;i<9;i++)panel(X(56.7)+.06+i*.09,1.3,.05,.06,2.35,i%2?0x7a4a35:0xe3d5b4)
    railing((X(61.2)+cu)/2,3.45,-1.02,cu-X(61.2),1.6,0x6e2f34)
  }
  hueco(g,detalle,['p',58.2,60.8,3.8,5.75,{d:-1.55,col:0x7a3234,est:'cuarteron',hojas:4,filas:3}],X)
  hueco(g,detalle,['p',62.75,65.2,.1,2.95,{col:0x7c4346,est:'nervio',hojas:2}],X)
  for(const [y0,y1] of [[4.4,5.5],[7.25,8.4]])
    hueco(g,detalle,['v',62.8,65,y0,y1,{marco:0x5a3230,reja:0x2f2b2a,hojas:4,alf:0xe4dfd5,tela:'cristal'}],X)
}
const line3=(g,a,y,b,top,d,size,c)=>g.line(a,y,b,top,d,size,c)

// Linares, esquina con Bolívar: dos chalés pareados de estilo
// neocolonial. Muros arena con listeles pardos, zócalo y machones de
// piedra, plantas altas voladas, miradores poligonales, hastiales de teja
// y chimeneas. La ochava es un pabellón en diagonal tras un porche.
function chaletLinaresTsu(g,detalle){
  const {W,box,panel,quad,mosaico,railing,line,label}=g, X=escala(g)
  const muro=0xf3e0b8, lis=0x7d4a35, piedra=0xdcb893, zoc=0xd6a68b, techoC=0xc4694a
  const madera=0x4b352b, repisa=0xba7c58, soffit=0xeadfc6
  const retiro=-.35, vuelo=.15, sue=3.15
  const lista=(q,a0,a1,y0,y1,d)=>{for(let y=y0+.3;y<y1-.08;y+=.43)q.panel((a0+a1)/2,y,d,a1-a0,.05,lis)}
  const ojiva=(q,a,b,y0,y1,d,rejaO)=>{
    // Ventana de remate apuntado.
    hueco(q,detalle,['v',a-b/2,a+b/2,y0,y1,{d,marco:madera,alf:repisa,...rejaO}],igual)
    if(!detalle)q.quad([a-b/2,y1-.01,d+.02],[a+b/2,y1-.01,d+.02],[a,y1+b*.45,d+.02],[a,y1+b*.45,d+.02],madera)
  }
  // Paredes auxiliares: pabellón de la ochava y su retorno a Bolívar.
  const pab=g.plano(-1.45,-2.11,1.5,retiro), por=g.plano(-1.745,-1.04,0,0), w=pab.W
  if(!detalle){
    // Zócalo corrido de piedra, con la reja de la entrada sobre el tramo norte.
    const z0=.15
    box((z0+W)/2,.47,-.14,W-z0,.94,.28,zoc)
    mosaico((z0+W)/2,.47,.006,W-z0,.94,zoc,'piedra',4.4,2.4)
    box((z0+W)/2,.97,-.1,W-z0,.08,.36,tono(zoc,1.1))
    box((z0+X(5.75))/2,.2,-1,X(5.75)-z0,.4,1.6,0x9c8c74)
    // Cuerpo principal: norte alto, sur bajo y ala de la entrada.
    volumen(g,X(5.75),X(14.7),retiro,-7.4,0,6.9,muro)
    volumen(g,X(14.7),W,retiro,-7.4,0,6,muro)
    volumen(g,1.45,X(5.75),-1.3,-4.2,0,6.3,muro)
    volumen(g,-.5,1.5,-2.2,-4.2,0,6.3,muro)
    lista(g,1.5,X(5.75),0,6.3,-1.285)
    lista(g,X(5.75),W,.95,3.1,retiro+.013)
    lista(g,X(14.7),W,sue,6,retiro+.013)
    lista(g,X(9.2),X(11.3),sue,6.9,retiro+.013)
    // Plantas altas voladas con su canto blanco.
    for(const [s0,s1] of [[5.75,9.2],[11.3,14.7]]){
      box((X(s0)+X(s1))/2,(sue+6.9)/2,(vuelo+retiro)/2,X(s1)-X(s0),6.9-sue,vuelo-retiro,muro)
      box((X(s0)+X(s1))/2,sue+.08,-.05,X(s1)-X(s0)+.06,.3,.52,0xf2e8d2)
      lista(g,X(s0),X(s1),sue+.35,6.9,vuelo+.013)
    }
    // Hastial del chalé sur, asimétrico como en la foto.
    const h0=X(11.3), hc=X(12.05), h1=X(14.7)
    quad([h0,6.9,vuelo],[hc,6.9,vuelo],[hc,9.45,vuelo],[h0,8.75,vuelo],muro)
    quad([hc,6.9,vuelo],[h1,6.9,vuelo],[h1,6.95,vuelo],[hc,9.45,vuelo],muro)
    for(let y=7.3;y<9.2;y+=.43){
      const f=(9.45-y)/2.5, b=Math.min(h1,hc+f*(h1-hc))
      const a=y<8.75?h0:hc-(9.45-y)*(hc-h0)/.7
      panel((a+b)/2,y,vuelo+.013,b-a-.04,.05,lis)
    }
    volumen(g,h0,hc+.7,vuelo,-3,6.9,8.1,muro)
    // Faldones: cumbrera en profundidad sobre el hastial y aleros de teja
    // hacia la calle a los lados.
    const faldon=(a0,y0,a1,y1,d0,d1,c)=>a1>a0?quad([a0,y0,d1],[a0,y0,d0],[a1,y1,d0],[a1,y1,d1],c):quad([a0,y0,d0],[a0,y0,d1],[a1,y1,d1],[a1,y1,d0],c)
    const T0=X(9.3), T1=X(15.75), dv=vuelo+.85
    faldon(T0,7.05,hc,9.75,dv,-6.5,techoC)
    faldon(T1,5.95,hc,9.75,dv,-6.5,techoC)
    quad([T0,6.95,-6.5],[hc,9.65,-6.5],[hc,9.65,dv],[T0,6.95,dv],soffit)
    quad([hc,9.65,-6.5],[T1,5.85,-6.5],[T1,5.85,dv],[hc,9.65,dv],soffit)
    line(T0,6.95,hc,9.65,dv+.01,.22,0xf0e6d0)
    line(hc,9.65,T1,5.85,dv+.01,.22,0xf0e6d0)
    techo(g,false,{t:'teja',a0:X(5.3),a1:X(9.95),d0:vuelo,fondo:7.4,y:7,alto:1.6,vuelo:.72,c:techoC,sofito:soffit,cumbrera:.5,hastial:muro})
    techo(g,false,{t:'teja',a0:X(14.75),a1:W,d0:retiro,fondo:7.4,y:6.02,alto:1.45,vuelo:.72,c:techoC,sofito:soffit,cumbrera:.5,hastial:muro})
    techo(g,false,{t:'teja',a0:-.4,a1:X(5.5),d0:-1.3,fondo:4.2,y:6.3,alto:1.1,vuelo:.4,c:techoC,sofito:soffit})
    // Machón de piedra con capitel y chimenea.
    const m=X(10.2)
    box(m,4.2,.02,.88,8.4,.5,piedra)
    mosaico(m,4.2,.275,.88,8.4,piedra,'piedra',3.6,2.2)
    box(m,3.42,.05,1.12,.24,.66,repisa)
    box(m,9.4,-1.4,.95,3.1,.9,piedra)
    mosaico(m,9.4,-.945,.95,3.1,piedra,'piedra',3.6,2.2)
    box(m,10.95,-1.4,1.25,.16,1.2,repisa)
    // Miradores poligonales de los dos cuerpos volados.
    for(const [s0,s1,izq] of [[5.8,7.1,true],[12.75,14.65,false]]){
      const a=X(s0), b=X(s1), q=.36, d0=vuelo, d1=vuelo+.36
      const A=izq?a+q:a, B=izq?b:b-q
      for(const [y0,y1,c] of [[3.85,4.15,repisa],[4.15,6.15,0x77716a],[6.15,6.55,muro]]){
        quad([A,y0,d1],[B,y0,d1],[B,y1,d1],[A,y1,d1],c)
        if(izq)quad([a,y0,d0],[A,y0,d1],[A,y1,d1],[a,y1,d0],c)
        else quad([a,y0,d0],[a,y0,d1],[a,y1,d1],[a,y1,d0],c)
        if(izq)quad([b,y0,d1],[b,y0,d0],[b,y1,d0],[b,y1,d1],c)
        else quad([B,y0,d1],[b,y0,d0],[b,y1,d0],[B,y1,d1],c)
      }
      quad([a,3.85,d0],[b,3.85,d0],[B,3.85,d1],[A,3.85,d1],repisa)
      quad([A,6.55,d1],[B,6.55,d1],[b,6.55,d0],[a,6.55,d0],muro)
    }
    // Balcones con losa.
    box(X(5.05),3.2,-.62,1.5,.22,1.25,0xf2e8d2)
    box(X(15.5),3.12,-.02,1.62,.2,.72,0xf2e8d2)
    // Pabellón de la ochava.
    pab.panel(w/2,3.15,0,w,6.3,muro,'cemento')
    lista(pab,0,w,.6,6.2,.013)
    dosAguas(pab,0,w,0,-2.6,6.2,1.9,techoC,{paralela:false,vuelo:.5,hastial:muro})
    pab.quad([-.5,6.1,-2.6],[w/2,8,-2.6],[w/2,8,.5],[-.5,6.1,.5],soffit)
    pab.quad([w/2,8,-2.6],[w+.5,6.1,-2.6],[w+.5,6.1,.5],[w/2,8,.5],soffit)
    pab.line(-.5,6.12,w/2,8.02,.51,.18,0xf0e6d0)
    pab.line(w/2,8.02,w+.5,6.12,.51,.18,0xf0e6d0)
    pab.box(w/2,4.1,.08,.8,8.2,.3,piedra)
    pab.mosaico(w/2,4.1,.235,.8,8.2,piedra,'piedra',3.6,2.2)
    pab.box(w/2,8.6,-.5,.8,1.5,.8,piedra)
    pab.box(w/2,9.4,-.5,1.05,.15,1.05,repisa)
    pab.box(w/2,sue,.1,w,.24,.24,0xf2e8d2)
    const ret=g.plano(-.5,-4.2,-.5,-2.11)
    ret.panel(ret.W/2,3.15,0,ret.W,6.3,muro,'cemento')
    lista(ret,0,ret.W,.6,6.2,.013)
    // Porche: tejadillo a dos aguas sobre dos columnas y cancela gris.
    const b=por.W
    for(const a of [.14,b-.14])por.box(a,1.3,-.16,.22,2.6,.22,0xefe9dc)
    dosAguas(por,-.05,b+.05,0,-1.05,2.6,.72,techoC,{paralela:false,vuelo:.2,hastial:muro})
    por.box(b/2,.06,-.4,b,.12,.8,0xa9a094)
  }else{
    techo(g,true,{t:'teja',a0:X(5.3),a1:X(9.95),d0:vuelo,fondo:7.4,y:7,alto:1.6,vuelo:.72,c:techoC,cumbrera:.5})
    techo(g,true,{t:'teja',a0:X(14.75),a1:W,d0:retiro,fondo:7.4,y:6.02,alto:1.45,vuelo:.72,c:techoC,cumbrera:.5})
    for(const s of [6.8,7.8,8.75])box(X(s),6.82,.5,.09,.15,.72,madera)
    for(const s of [15.6,16.5,17.4])box(X(s),5.84,0,.09,.15,.72,madera)
    // Canales de teja de los dos faldones del hastial.
    canales(g,X(9.3),X(15.75),X(12.05),7.05,5.95,9.75,vuelo+.85,-6.4,techoC)
    canales(pab,-.5,w+.5,w/2,6.2,6.2,8.1,.5,-3.1,techoC)
    canales(por,-.25,por.W+.25,por.W/2,2.6,2.6,3.32,.2,-1.25,techoC)
    // Barandillas torneadas y reja de la entrada con puntas.
    for(const [s,b,d] of [[5.05,1.45,-.03],[15.5,1.55,.3]]){
      const a=X(s)
      for(let i=0;i<=7;i++)box(a-b/2+b*i/7,3.72,d,.05,.86,.05,madera)
      for(const y of [3.36,4.16])box(a,y,d,b+.06,.07,.08,madera)
    }
    railing((.15+X(6.4))/2,.98,-.08,X(6.4)-.15,1.5,0x56646d)
    for(let a=.25;a<X(6.4);a+=.31)g.ring(a+.15,1.85,-.07,.13,.13,.02,0x56646d,8)
    // Parteluces de los miradores.
    for(const [s0,s1,izq] of [[5.8,7.1,true],[12.75,14.65,false]]){
      const A=X(s0)+(izq?.36:0), B=X(s1)-(izq?0:.36), d=vuelo+.375, n=izq?2:4
      for(let i=0;i<=n;i++)panel(A+(B-A)*i/n,5.15,d,.07,2,madera)
      for(const y of [4.18,4.85,5.5,6.12])panel((A+B)/2,y,d,B-A,.055,madera)
      panel((A+B)/2,5.15,d-.012,B-A-.08,1.9,0xffffff,'visillo')
    }
    por.railing(por.W/2,.1,-.16,por.W-.4,2.1,0x566a7c)
    pab.panel(w/2,3.44,.24,.86,.2,repisa)
    label('te Amo',X(8.98),1.8,retiro+.05,.8,.26,0x2a2a2a,0,.05)
    label('Sheila',X(9.05),1.4,retiro+.05,.85,.26,0x2a2a2a,0,.03)
    label('Cy Mena',X(15.45),1.25,retiro+.05,.9,.2,0x3a3636,0,.05)
  }
  // Pabellón: dos ventanas por planta a cada lado de la chimenea.
  for(const [a,b] of [[.28,1.15],[w-1.15,w-.28]]){
    hueco(pab,detalle,['v',a,b,3.95,5.45,{d:.01,marco:madera,alf:repisa}],igual)
    const c=a<1?[a+.2,b]:[a,b-.2]
    hueco(pab,detalle,['v',...c,6.15,7.05,{d:.01,marco:madera,alf:repisa}],igual)
    hueco(pab,detalle,['v',a,b,.9,2.7,{d:.01,marco:madera,reja:0x2b2b2b,alf:false,tela:'cristal'}],igual)
  }
  const v=(s0,s1,y0,y1,o)=>hueco(g,detalle,['v',s0,s1,y0,y1,{marco:madera,alf:repisa,...o}],X)
  const reja={reja:0x2b2523,barras:'v',alf:false,tela:'cortina'}
  v(6.45,8.45,1.02,2.85,{d:retiro,...reja})
  v(11.55,14.45,1.02,2.65,{d:retiro,...reja})
  v(7.9,8.45,4.15,6.15,{d:vuelo}); v(11.45,12.2,4.15,6.1,{d:vuelo})
  v(9.35,9.65,4.95,5.75,{d:retiro,hojas:1}); v(10.8,11.15,4.95,5.75,{d:retiro,hojas:1})
  v(15.2,15.65,1.8,2.6,{d:retiro,reja:0x2b2523,barras:'c',hojas:1})
  v(16.35,17.9,1.35,2.65,{d:retiro,...reja,alf:0xc4553c})
  hueco(g,detalle,['p',15.3,15.85,3.25,5.3,{d:retiro,col:madera,filas:3,montante:.4}],X)
  hueco(g,detalle,['p',4.5,5.2,3.35,5.4,{d:-1.29,col:madera,filas:3,montante:.4}],X)
  ojiva(g,X(17),1.3,3.65,4.7,retiro,{hojas:2})
  ojiva(g,X(12.45),.6,7,7.9,vuelo,{hojas:1})
  ojiva(g,X(5.35),.55,1.2,2.5,-1.29,{reja:0x2b2523})
}

// Casa blanca de dos plantas retirada tras un jardín: muro del garaje con
// albardilla roja, pilares con sombrerete, verja con puntas y, al fondo,
// la fachada con arcos rebajados, balcón y cornisa guinda.
function jardinBlancoTsu(g,detalle){
  const {W,box,panel,arch,railing,flag}=g, X=escala(g)
  const blanco=0xf4efe0, rojo=0xb8604c, vino=0x7d3833, f=-4.6, H=8.2, h0=X(36.6), h1=X(46.4)
  if(!detalle){
    box(X(38.2),1.7,-.13,X(40)-.01,3.4,.26,blanco)
    box(X(38.2),3.44,-.12,X(40)+.06,.1,.38,rojo)
    box(X(38.2),.33,.005,X(40),.66,.02,0x8b3d3a)
    for(const [s0,s1] of [[39.98,40.72],[41.62,42.4],[44.15,44.55],[46.5,46.9]]){
      const a=(X(s0)+X(s1))/2, b=X(s1)-X(s0)
      box(a,1.27,-.12,b,2.54,.36,blanco)
      box(a,.33,-.11,b+.01,.66,.37,0x8b3d3a)
      box(a,2.6,-.12,b+.16,.13,.52,rojo)
    }
    box((X(42.4)+W)/2,.38,-.12,W-X(42.4),.76,.26,0x8f5148)
    box((X(42.4)+W)/2,.78,-.12,W-X(42.4),.09,.4,rojo)
    box(W/2,.12,f/2,W,.24,-f,0xb5ad9f)
    volumen(g,W-.22,W,-.3,f,0,3.5,blanco)
    volumen(g,X(42.6),X(46.3),-.6,-2.6,.2,.5,0x6a7f45)
    cespedVivo(g,X(42.6),X(46.3),-.6,-2.6,.49,0x7a8450)
    // Casa del fondo.
    volumen(g,h0,h1,f,-12,0,H,blanco)
    box((h0+h1)/2,H+.1,-8.1,h1-h0+.9,.12,8.4,0x5f5752)
    box((h0+h1)/2,H-.02,-8.1,h1-h0+.6,.14,8,0xe9e3d4)
    for(const [y,h,v] of [[4.42,.13,.09],[4.2,.09,.05],[7.62,.13,.08]])box((h0+h1)/2,y,f+v/2,h1-h0,h,v,vino)
    box(X(41.25),4.38,f+.42,1.9,.14,.84,0xe6dfd0)
    for(const [s,b] of [[41.3,1.15],[44.2,1.3]]){
      const a=X(s)
      arch(a,2.95,f+.08,b/2,.2,.3,rojo,0x3a211e,12,.06)
      for(const q of lados)box(a+q*(b/2+.15),2.65,f+.05,.3,.62,.09,rojo)
    }
    box(X(46.15),4.1,f+.1,.1,8,.1,0x3b3b3b)
    flag(X(41.1),5.6,f+.62,.5,.62,[0xbd292f,0xeab323,0x198051])
  }else{
    railing(X(41.17),.08,-.05,X(41.6)-X(40.75),1.95,0x232323)
    for(const [s0,s1] of [[42.42,44.12],[44.58,46.48]]){
      const a=(X(s0)+X(s1))/2, b=X(s1)-X(s0)
      railing(a,.84,-.1,b,1.2,0x232323,true)
      for(let x=a-b/2+.1;x<a+b/2;x+=.17)panel(x,2.16,-.1,.03,.22,0x232323)
    }
    railing(X(41.25),4.44,f+.8,1.85,.9,0x5a2a26,true)
    for(const s of [40.6,41.9])box(X(s),4.62,f+.6,.24,.3,.24,0xa8502f)
  }
  // Macetas y arbustos del jardín.
  for(const [s,d,q,h] of [[41.75,-1.3,.3,1.5],[43.2,-1.5,.45,1],[44.9,-1.2,.4,.8],[45.8,-1.7,.5,1.3]])mata(g,detalle,X(s),.5,d,q,h)
  const s=(s0,s1,y0,y1,o)=>hueco(g,detalle,['v',s0,s1,y0,y1,{d:f,marco:0x6e2c28,reja:0x4a2a28,barras:'c',alf:0x8e4038,...o}],X)
  hueco(g,detalle,['p',37.05,39.5,.06,2.5,{col:0x25282b,hojas:4,filas:5,rec:rojo,banda:.07}],X)
  s(37.6,38.5,5.25,7.3); s(43.75,44.65,5.25,7.3)
  hueco(g,detalle,['p',40.85,41.7,4.5,7.3,{d:f,col:0x6e2c28,montante:.5,filas:3}],X)
  hueco(g,detalle,['p',40.75,41.85,.6,2.95,{d:f,col:0x4f2622,filas:4}],X)
  s(43.6,44.8,1.7,2.95,{alf:rojo})
}

// Camacho, vereda este: departamentos de cinco plantas con tres cuerpos
// de coronación curva, balcones de canto rosado y persianas ocre.
function curvosCamachoTsu(g,detalle){
  const {W,H,box,panel,arch,railing}=g
  const blanco=0xf2efe9, rosado=0xc98a8c, base=2.95, planta=(H-base-.55)/4
  const n=3, m=W/n
  if(!detalle){
    volumen(g,0,W,-.02,-10,0,H-.35,0xa39c93)
    panel(W/2,(base+H-.35)/2,.01,W,H-.35-base,blanco)
    box(W/2,base,.3,W,.18,.8,rosado)
    for(let j=1;j<4;j++)box(W/2,base+planta*j,.28,W,.14,.76,rosado)
    for(let i=0;i<n;i++){
      const a=i*m
      // Cuerpo curvo a la izquierda de cada módulo, más alto que la losa.
      box(a+m*.31,(base+H)/2,.42,m*.56,H-base,.84,blanco)
      arch(a+m*.31,H,.84,m*.28,.62,.001,blanco,blanco,14,.84)
      box(a+m*.62,(base+H)/2,.32,.14,H-base+.2,.64,rosado)
    }
  }
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){
    const a=i*m, y=base+planta*j
    hueco(g,detalle,['v',a+m*.08,a+m*.54,y+.75,y+planta-.35,{d:.84,marco:0x7b5f3a,alf:rosado,tela:'cortina',vidrio:0xe8c98a,hojas:3}],igual)
    hueco(g,detalle,['p',a+m*.68,a+m*.94,y+.1,y+planta-.4,{col:0x8a6a3e,filas:3}],igual)
    if(!detalle)box(a+m*.81,y+.5,.6,m*.32,.8,.08,j%2?blanco:tono(blanco,.96))
    else railing(a+m*.81,y+.9,.6,m*.32,.18,0x8d8580)
  }
  for(let i=0;i<n;i++){
    const a=i*m
    hueco(g,detalle,['k',a+m*.06,a+m*.58,.12,2.6,{col:[0xb3ada0,0x8f8a80,0xa79f92][i]}],igual)
    hueco(g,detalle,['p',a+m*.7,a+m*.9,.12,2.5,{col:0x5a3c30,montante:.35}],igual)
  }
}

// Camacho, vereda oeste: bloque angosto de cemento sin pintar con las
// losas de la terraza a la vista y un mirador hacia el patio vecino.
function cementoCamachoTsu(g,detalle){
  const {W,H,box}=g
  const cem=0xa9a196, pardo=0x6f6158
  if(!detalle){
    volumen(g,0,W,-.02,-10,0,H-2.6,cem)
    for(let j=1;j<4;j++)box(W/2,j*2.75,.18,W,.2,.4,tono(cem,.86))
    // Terraza cubierta del último nivel, sobre pilares.
    box(W/2,H-.1,-3.4,W+.3,.2,7.4,0xe6e2d9)
    box(W/2,H-2.35,-.1,W,.5,.2,0xe6e2d9)
    for(const a of [.2,W/2,W-.2])for(const d of [-.25,-6.6])box(a,H-1.3,d,.3,2.3,.3,cem)
    volumen(g,.6,W-1.6,-3,-6.6,H-2.6,H-.2,tono(cem,.94))
    box(W*.3,H+.9,-5,2.2,1.9,2.2,cem)
    // Mirador del patio sur, con antepecho pardo.
    for(let j=1;j<3;j++){
      box(-.4,j*2.75+1.4,-2.6,.8,2.4,2.4,pardo)
      box(-.82,j*2.75+1.75,-2.6,.03,1.2,1.9,0xe9dcb4)
    }
    for(const a of [.14,W-.14])box(a,(H-2.6)/2,.1,.28,H-2.6,.24,pardo)
  }
  for(let j=0;j<3;j++)for(const f of [.27,.72]){
    const a=W*f, y=j*2.75
    if(j)hueco(g,detalle,['v',a-.85,a+.85,y+.95,y+2.25,{marco:0x4a4038,alf:cem,tela:j%2?'cortina':'cristal'}],igual)
  }
  hueco(g,detalle,['p',W*.08,W*.56,.1,2.45,{col:0x5a4a40,est:'nervio'}],igual)
  hueco(g,detalle,['p',W*.68,W*.86,.1,2.35,{col:0x4a3128}],igual)
}

// Camacho, vereda este: tres plantas de cemento claro con un machón
// blanco más alto, tres ventanas por planta, pretil volado y toldo rojo.
function toldoRojoCamachoTsu(g,detalle){
  const {W,H,box,line,band}=g
  medidaTsu(g,detalle)
  if(!detalle){
    box(.75,(2.8+H+.6)/2,.3,1.5,H+.6-2.8,.6,0xf5f4ef)
    box(W/2+.4,H-.62,.38,W-.8,1.25,.76,0xeeebe4)
    band(2.86,.3,.42,0xe8e5de)
    for(const y of [3.35,6.15])box(W/2+.75,y,.06,W-1.5,.14,.12,0x2f2c2b)
    // Marquesina de lona con letrero de refresco, sin marca legible.
    g.quad([W*.3,3,.1],[W*.3,2.76,1.05],[W*.93,2.76,1.05],[W*.93,3,.1],0xc3212a)
    g.quad([W*.3,2.42,1.05],[W*.93,2.42,1.05],[W*.93,2.76,1.05],[W*.3,2.76,1.05],0xd0242d)
  }else{
    // La cinta blanca del refresco, ondulada sobre la cenefa.
    for(let i=0;i<8;i++)line(W*(.33+i*.072),i%2?2.53:2.65,W*(.402+i*.072),i%2?2.65:2.53,1.065,.05,cal)
  }
}

// La ochava de Linares la llena el porche de chaletLinaresTsu.
const ochavaLinaresTsu=()=>{}

export const fachadasTransversalesSucre={
  medidaTsu,azulPetotTsu,vidrioPetotTsu,pasajePetotTsu,informaticaPetotTsu,portonTejaPetotTsu,
  torreRosaPetotTsu,tapiaPetotTsu,tapiaRosaPetotTsu,setoPetotTsu,chaletCurvoPetotTsu,chaletLinaresTsu,jardinBlancoTsu,
  ochavaLinaresTsu,curvosCamachoTsu,cementoCamachoTsu,toldoRojoCamachoTsu,
}
