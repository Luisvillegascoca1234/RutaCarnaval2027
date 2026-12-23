import { CHAPA, HIERRO, MADERA, MOLDURA } from './materia'
import { hoja, hojaCerca, hojaLejos } from './puertasCentro'

const hierro=HIERRO|0x383937, cal=0xf5eddb, sombra=0x3b3431, cedro=0x704333
const lados=[-1,1]

// De qué es un perfil se sabe por su color: los pardos son madera barnizada,
// los casi negros hierro y el resto aluminio o chapa pintada.
export const pasta=c=>{
  const r=c>>16, v=c>>8&255, b=c&255
  return r>b*1.28&&r<195&&v>r*.35&&v<r*.9?MADERA:Math.max(r,v,b)<0x4c?HIERRO:CHAPA
}
export const marca=(materia,c)=>c<1<<24?materia|c:c
export const perfil=c=>c<1<<24?pasta(c)|c:c
export const yeso=c=>marca(MOLDURA,c)

// Ventana enrasada, recercado, travesaño y alféizar independientes.
// Los travesaños finos sólo se cargan al entrar en la cuadra.
export function ventana(g, detalle, x, y, b, h, marco, tile, d=.028, hojas=2) {
  const {panel,box}=g, liston=perfil(marco)
  if(!detalle) {
    panel(x,y,d,b+.144,h+.164,sombra)
    panel(x,y,d+.013,b,h,0xffffff,tile)
    panel(x,y+h*.46,d+.02,b,h*.074,0x433e38)
    box(x,y-h*.5-.065,d+.079,b+.281,.121,.211,yeso(marco))
    return
  }
  for(const s of lados){
    panel(x+s*b*.5,y,d+.06,.084,h+.078,liston)
    panel(x,y+s*h*.5,d+.061,b,.07,liston)
  }
  for(let i=1;i<hojas;i++) panel(x-b/2+b*i/hojas,y,d+.072,.044,h,liston)
  panel(x,y+h*.225,d+.073,b,.048,liston)
}

export function balcon(g,detalle,x,y,b,color,forja=false,vuelo=.651) {
  const c=yeso(color)
  const {box,panel,railing}=g
  if(!detalle){
    box(x,y,vuelo/2,b,.16,vuelo,c)
    box(x,y-.118,vuelo*.451,b-.116,.087,vuelo*.834,c)
    return
  }
  railing(x,y+.075,vuelo-.053,b-.069,.838,hierro,forja)
  for(const s of lados){
    const a=x+s*(b/2-.04)
    box(a,y+.915,vuelo/2,.049,.046,vuelo,hierro)
    for(let k=.117;k<vuelo;k+=.149)box(a,y+.496,k,.027,.832,.029,hierro)
    if(b>1.21) {
      box(a-s*.28,y-.261,vuelo*.314,.188,.311,vuelo*.61,c)
      panel(a-s*.28,y-.259,vuelo*.623,.113,.214,0x8c7f70)
    }
  }
}

export function alero(g,detalle,tono=0x795843) {
  const pintura=perfil(tono)
  const {W,H,band,box,p}=g
  if(!detalle) {
    band(H-.027,.13,.401,pintura)
    band(H-.24,.189,.187,p.color)
    return
  }
  if(p.estilo==='adobe' || p.estilo==='portal'||p.estilo==='casona'){
    for(let a=.225;a<W;a+=.526)box(a,H-.136,.189,.107,.165,.497,pintura)
  }else{
    for(let a=.446;a<W-.3;a+=.738){
      box(a,H-.339,.17,.142,.395,.269,pintura)
      box(a,H-.227,.246,.171,.153,.256,pintura)
    }
  }
  band(H-.44,.062,.195,pintura)
}

function rejas(g,x,y,b,h) {
  const {panel}=g
  const n=Math.max(4,Math.round(b/.166))
  for(let j=1;j<n;j++)panel(x+(j/n-.5)*b,y,.142,.028,h,hierro)
  for(const s of lados)panel(x,y+s*h*.312,.146,b,.031,hierro)
}

// Vanos de una casa sin tiendas. cerca: el tercer nivel, sólo las hojas.
export function plantaCasa(g,detalle,h=3.4,cerca=false){
  if(g.models.boca)return g.models.boca(()=>plantaCasa(g,true,h,true))
  const {W,p,w,panel,frame,box,arch}=g
  const estilo=p.estilo
  const marco=perfil(p.marco || [cedro,0x543937,0x473e35,0x525e5c,0x773e33][w.seed%5])
  const arcos=estilo==='portal'||estilo==='portada'||estilo==='patio'
  const n=p.ejes || Math.max(1,Math.round(W/(arcos?3.85:3.38))),paso=W/n
  const acceso=arcos?Math.floor(n*.5):w.seed%n
  for(let i=0;i<n;i++){
    const x=paso*(i+.5), principal=i===acceso
    const puerta=principal || (arcos&&i%2===0) || (i===0&&w.seed%3===1)
    const b=Math.min(paso-.524,principal?(arcos?2.81:2.18):puerta?1.34:1.45)
    const alto=Math.min(h-.228,puerta?(arcos?2.803:2.81):1.582)
    const y=puerta?.157+alto*.5:1.924
    if(cerca){
      if(puerta)hojaCerca(g,hoja(w,i,principal?'porton':'madera'),x,.157,b,alto,.055)
      continue
    }
    if(puerta) {
      if(!detalle) {
        panel(x,y,.018,b+.074,alto+.079,sombra)
        hojaLejos(g,hoja(w,i,principal?'porton':'madera'),x,y,b,alto,.043)
        if(arcos)arch(x,y+alto*.5,.161,b*.5,principal?.841:.576,.175,yeso(0xcebc9f),marco,13)
      }else{
        frame(x,y,.159,b,alto,arcos?yeso(0xd3c6af):marco,arcos?.166:.056,.146)
        box(x,y,.084,.059,alto,.051,marco)
        for(const side of lados)box(x+side*.124,1.182,.119,.055,.159,.052,0xaa894f)
        if(principal)box(x,.164,.173,b+.29,.089,.367,0xa69b89)
      }
    } else {
      ventana(g,detalle,x,y,b,alto,marco,i%2?'cortina':'visillo')
      if(detalle)rejas(g,x,y,b,alto)
    }
  }
}

// Casonas republicanas, medianeras de adobe y viviendas de dos plantas.
export function casas(g,detalle,base) {
  const {W,H,w,p,panel,box,band,arch,frame}=g
  const estilo=p.estilo, republicana=['casona','cornisa','portal','balcones'].includes(estilo)
  const arqueado=estilo==='portal', galeria=estilo==='balconCorrido'
  const balcones=estilo==='balcones'||arqueado
  const marco=p.marco||[0x593d33,0x7f4936,0x385958,0x5a6563,0x743c2e][w.seed%5]
  const moldura=yeso(p.moldura || (w.seed%4===2?0xe7d1ac:cal))
  const pisos=p.pisos || Math.max(1,Math.round((H-base-.33)/3.16))
  const alto=(H-base-.388)/pisos
  const n=p.ejes || Math.max(1,Math.round(W/(galeria?3.28:republicana?3.014:3.74))), paso=W/n
  if(!detalle && republicana){
    for(const s of lados)box(W/2+s*(W/2-.18),H*.5,.054,.3,H,.157,moldura)
    band(base,.163,.196,moldura)
    band(base-.179,.088,.157,moldura)
  }
  for(let j=0;j<pisos;j++){
    const by=base+j*alto
    if(galeria)balcon(g,detalle,W*.5,by,W-.1,p.color,false,.947)
    for(let i=0;i<n;i++){
      const x=paso*(i+.5), largo=balcones||galeria
      const b=Math.min(paso*.73,republicana?1.34:galeria?2.132:2.236)
      const h=Math.min(alto*(largo?.761:.562),largo?2.493:1.826)
      const y=by+(largo?.095+h/2:alto*.53)
      ventana(g,detalle,x,y,b,h,marco,['visillo','cortina','cristal','visillo','oficina'][(i+j*3+w.seed)%5],.033,b>2?3:2)
      if(!detalle && arqueado)arch(x,y+h/2,.169,b/2,.476,.143,moldura,marco,12,.122)
      if(detalle && republicana){
        for(const s of lados)panel(x+s*(b/2+.139),y,.049,.13,h+.1,moldura)
        if(!arqueado) {
          box(x,y+h/2+.122,.101,b+.414,.143,.183,moldura)
          if((i+w.seed)%2===0)box(x,y+h/2+.249,.096,.27,.221,.207,moldura)
        }
      }
      if(balcones)balcon(g,detalle,x,by+.037,Math.min(b+.687,paso-.22),moldura,arqueado,.639)
    }
  }
  if(detalle && estilo==='cornisa'){
    const a=W*.5
    frame(a,H-.849,.139,Math.min(4,W*.662),.436,moldura,.075,.13)
  }
}

export function cintas(g,detalle,base) {
  const {W,H,w,p,band,box,panel}=g
  const style=p.estilo
  const ancha=['galeria','cinta','mirador','listones'].includes(style)
  const listones=style==='listones', bruto=style==='ladrillo', vuelo=style==='mirador'
  const marco=p.marco||[0x665146,0x3d4144,0x564945,0xb3b7ad,0x513732][w.seed%5]
  const pisos=p.pisos||Math.max(1,Math.round((H-base-.239)/2.985))
  const altura=(H-base-.209)/pisos
  const n=p.ejes || Math.max(1,Math.round(W/(ancha?4.64:3.787))),mod=W/n
  const saliente=vuelo?.793:style==='galeria'?.481:listones?.31:.208
  if(!detalle) {
    band(base,.214,saliente+.26,p.alero||p.color)
    band(H-.053,.137,saliente+.172,p.alero||p.color)
    if(!bruto)box(W*.5,(H+base)/2,saliente*.5,W-.061,H-base,saliente,p.color)
    else for(let i=0;i<=n;i++)box(Math.min(W-.12,Math.max(.12,i*mod)),H/2,.052,.225,H,.141,0xb8aea0)
  }
  for(let j=0;j<pisos;j++) {
    const piso=base+altura*j, h=altura*(ancha?.667:.54)
    if(j>0 && !detalle)band(piso,bruto?.271:.117,saliente+.061,bruto?0xaca299:p.alero||p.color)
    for(let i=0;i<n;i++){
      const x=(i+.5)*mod
      const b=mod*(ancha?.929:.713), y=piso+altura*.524
      const t=style==='galeria'&&j<2?'espejo':style==='oficinas'?'oficina':['cristal','visillo','cortina','oficina'][(w.seed+i+2*j)%4]
      const d=bruto?.013:saliente+.009
      ventana(g,detalle,x,y,b,h,marco,t,d,Math.max(2,Math.round(b/.814)))
      if(!detalle && listones)box(x-mod*.46,piso+altura*.5,d+.181,.239,altura,.386,cal)
      if(detalle && style==='cinta' && (i+j+w.seed)%4===0)
        panel(x-b*.246,y+h*.282,d+.073,b*.418,h*.334,0x273236,'cristal')
      if(detalle && vuelo && i===n-1 && j===0) {
        box(x,piso+.37,saliente+.194,b*.81,.249,.374,0xaa6045)
        for(let k=-2;k<=2;k++)g.planta('flores',[[x+k*b*.155,piso+.47,saliente+.2]],.17,.3,[0xc8504a,0xe0a03c,0xd9879a][(w.seed+k+2)%3])
      }
    }
  }
}
