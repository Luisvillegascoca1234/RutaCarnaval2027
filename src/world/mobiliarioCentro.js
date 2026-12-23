import { apoyosFlores } from './senalesFlores'
import { obstaculosSurtidor, abierto } from './centroObstaculos'
import { expositores } from './localesCentro'
import * as T from 'three'
import { random } from './path'
import { jardinesNorte } from './jardinesNorte'
import { arbolesSueltos } from './arbolesSueltos'
import { puestosMercado } from './puestosMercado'
import { calzada, pieDeAcera, tramos } from './ejesCentro'
import { streetViews } from './vistasCentro'
import { vueloAleman } from './sucreTrazado'
import { enAcera } from './enAcera'
import { murosDe } from './acometidas'
import { corrido, volado } from './tendidoVolados'

const metal=0x534f4b, cable=0x2e2927, poste=0x8c8171, claro=0xe8e0d1
const lados=[-1,1], tint=new T.Color()

// Los obstáculos se calculan con independencia del nivel de detalle.
// Así no cambian al caminar entre celdas ni al alejar la cámara.
export function equiparCentro(cell,lots) {
  const grid=new Map()
  const clave=(i,j)=>i*4096+j
  const colocar=(x,z,obj)=>{
    const c=cell(x,z)
    ;(c.equipo??=[]).push({x,z,...obj})
  }
  function disco(x,z,radio) {
    for(let i=Math.floor((x-radio)/9);i<=Math.floor((x+radio)/9);i++)
      for(let j=Math.floor((z-radio)/9);j<=Math.floor((z+radio)/9);j++){
        const key=clave(i,j)
        if(!grid.has(key))grid.set(key,[])
        grid.get(key).push({x,z,r2:radio*radio})
      }
  }
  const ocupado=(x,z)=>grid.get(clave(Math.floor(x/9),Math.floor(z/9)))?.some(p=>(p.x-x)**2+(p.z-z)**2<p.r2)??false
  jardinesNorte(cell,disco)
  arbolesSueltos(cell,disco)
  // El semáforo de la calzada que sale al norte se apoya en la
  // cabecera de la jardinera, a la izquierda del sentido de marcha.
  const giro=.2344
  colocar(-352.428,-183.802,{tipo:'semaforo',t:{
    dx:-Math.sin(giro),dz:Math.cos(giro),nx:Math.cos(giro),nz:Math.sin(giro),
    semaforo:'inicio',semicalzada:3.497,verde:true,
  }})
  // El brazo de cada semáforo de la avenida se apoya en la mediana
  // posterior al cruce. Dos cabezales y contador en cada sentido.
  for(const [x,z,s,giro,verde] of [
    [-457.824,-179.745,1,.1494,true],[-436.68,-176.943,-1,.1252,true],
    [-364.991,-167.887,1,.1252,false],[-345.411,-165.305,-1,.1378,false],
  ]){
    const dx=Math.cos(giro),dz=Math.sin(giro)
    disco(x,z,.297)
    colocar(x,z,{tipo:'semaforo',t:{dx,dz,nx:dz*s,nz:-dx*s,semicalzada:5.327,
      doble:true,semaforo:s===1?'inicio':'fin',verde,rojo:!verde}})
  }
  obstaculosSurtidor(disco)
  const extremos=[], muros=murosDe(lots)
  const conectar=(a,b,red)=>{
    const bajadas=a.t===b.t?muros.bajadas(a,b,red):null
    colocar((a.x+b.x)/2,(a.z+b.z)/2,{tipo:'cables',a,b,red,bajadas})
  }
  for(const t of tramos){
    const {L,punto,semilla,arboles=[],mercado,principal,pagador,lado,semaforo}=t
    const r=random(semilla+24), usados=[]
    const ocupar=(s,d,radio,obj)=>{
      const [x,z]=punto(s,d)
      usados.push(s)
      disco(x,z,radio)
      colocar(x,z,{...obj,t})
      return {x,z,t}
    }
    // Donde la acera real es más estrecha que la nominal, el soporte se
    // arrima al muro en lugar de quedar en la calzada.
    const hueco=(s,d,vuelo)=>{
      for(let k=d;k>.4-(t.ensanche||0);k-=.08)if(enAcera(...punto(s,k+vuelo)))return k
      return null
    }
    const alPie=(s,d,vuelo=.1)=>hueco(s,d,vuelo)??d
    // El borde de la banda, menos lo que le falte a la acera en ese punto.
    const alBorde=(s,d)=>d+Math.min(0,pieDeAcera(t,s)-t.anchoAcera)
    const fuerte=lado==='O'||lado==='N'
    if(t.cebraNegra)colocar(...punto(L/2),{tipo:'bordillo',t})
    if(t.baldosas)colocar(...punto(L/2),{tipo:'baldosas',t})
    if(semaforo){
      const s=semaforo==='inicio'?.637:L-.637
      ocupar(s,alPie(s,1.188),.316,{tipo:'semaforo'})
    }
    for(const [j,s] of arboles.entries()) {
      if(s>L-.723)continue
      const h=5.632+r()*2.92
      const estilo=t.copas?.[j]??t.copa??(t.poda||j%5===2?'bare':j%4===0?'thin':'pruned')
      // En una acera donde no cabe el alcorque no hay árbol.
      const d=hueco(s,1.15,.38)??hueco(s,1.15,.3)
      if(d===null)continue
      const [x,z]=punto(s,d)
      const c=cell(x,z)
      ;(c.arboles??=[]).push([x,z,h,estilo])
      ocupar(s,d,.201+h*.024,{tipo:'alcorque'})
    }
    // Jardineras a nivel de la acera. Se puede andar por la parte
    // interior, a la sombra de las copas, hasta la puerta del garaje.
    for(const [a,b,n,alto=1.24,forma] of t.setos||[]){
      const fin=Math.min(b,L-.16)
      if(fin-a<.68)continue
      colocar(...punto((a+fin)/2,.914),{tipo:'seto',t,largo:fin-a,n,alto,forma})
      for(let s=a+.14;s<fin;s+=.309){
        usados.push(s)
        disco(...punto(s,.914),alto>1?.539:.441)
      }
    }
    for(const s of t.macetas||[])ocupar(s,alBorde(s,1.245),.316,{tipo:'maceta',semilla:s})
    if(t.escolar)ocupar(t.escolar,alBorde(t.escolar,1.262),.235,{tipo:'escolar'})
    for(let s of t.bolardos||[]){
      // Junto a la esquina el bordillo se retira: el bolardo se queda en el tramo recto.
      for(let k=0;k<12&&!enAcera(...punto(s,alBorde(s,1.331)+.05));k++)s+=s>L/2?-.2:.2
      ocupar(s,alBorde(s,1.331),.205,{tipo:'bolardo'})
    }
    for(const s of t.balizas||[])ocupar(s,alBorde(s,1.3),.19,{tipo:'baliza'})
    if(t.baranda){
      const [a,b]=t.baranda
      colocar(...punto(a,alBorde((a+b)/2,1.346)),{tipo:'baranda',t,largo:b-a})
      for(let s=a;s<=b;s+=.226){
        usados.push(s)
        disco(...punto(s,alBorde((a+b)/2,1.346)),.218)
      }
    }
    for(const [i,s] of (t.sombrillas||[]).entries()){
      ocupar(s,alBorde(s,1.117),.398,{tipo:'puesto',color:(i+semilla)%4})
      for(const a of lados)disco(...punto(s+a*.362,alBorde(s,1.117)),.399)
    }
    if(mercado)continue
    // Cruzadas sobre la esquina, con bajantes de servicio hacia las
    // viviendas. La línea secundaria sólo tiene el haz de telefonía.
    const cantidad=t.postes?t.postes.length-1:Math.max(1,Math.round(L/(fuerte?36.41:54.78)))
    let anterior
    for(let i=0;i<=cantidad;i++){
      let s=i===0?(fuerte?2.056:6.23)+2.625*r():i===cantidad?L-(fuerte?3.158:7.253)-r()*2.8:L*i/cantidad+3.2*(r()-.5)
      if(t.postes?.[i]!==undefined)s=t.postes[i]
      s+=corrido(t,i)
      while(usados.some(d=>Math.abs(s-d)<1.713))s+=i===cantidad?-1.12:1.12
      if(s<.82 || s>L-.85 || anterior && s-anterior.s<9)continue
      const d=alPie(s,1.172+.098*r())
      const mensula=t.mensulas?.[i]??volado(t,i)
      const doble=t.doblePoste===i
      const a=ocupar(s,d,.314,{tipo:'poste',mensula,fuerte,doble,rojo:t.pintados?.includes(i),luz:fuerte||i%2===1,trafo:(fuerte&&i!==0&&r()<.27)||t.transformador===i,seed:semilla+i})
      if(doble)disco(...punto(s+1.68,d),.314)
      a.s=s
      a.mensula=mensula
      if(anterior)conectar(anterior,a,fuerte)
      if(i===0 || i===cantidad)extremos.push({...a,inicio:i===0,fuerte})
      anterior=a
    }
    if(principal && fuerte && L>44 && !t.sinSenal) {
      const s=L*.743
      if(usados.every(a=>Math.abs(s-a)>2.1))
        ocupar(s,alBorde(s,1.238),.24,{tipo:'senal',prohibir:!pagador||t.z0>875})
    }
    if(t.conos){
      for(const s of Array.isArray(t.conos)?t.conos:[18.6,35.9,53.1])ocupar(s,2.973,.257,{tipo:'cono'})
    }
    if(pagador && fuerte && (t.desde==='JUNÍN'||t.desde==='ADOLFO MIER'||t.desde==='SUCRE')){
      for(let s=10.4;s<L-6.7;s+=14.68+r()*3.742){
        const dCono=calzada(t,s).centro+(r()-.5)*.418
        const [cx,cz]=punto(s,dCono)
        if(streetViews.some(v=>Math.hypot(v.anchor.x-cx,v.anchor.z-cz)<1.05))continue
        ocupar(s,dCono,.257,{tipo:'cono'})
      }
    }
  }
  for(const a of extremos) {
    if(a.inicio)continue
    const {dx,dz,calle,lado}=a.t
    const b=extremos.find(b=>{
      if(!b.inicio||b.t.calle!==calle||b.t.lado!==lado)return false
      const x=b.x-a.x,z=b.z-a.z
      return x*dx+z*dz>0 && Math.hypot(x,z)<41 && Math.abs(x*dz-z*dx)<8.71
    })
    if(b)conectar(a,b,a.fuerte)
  }
  // Rejas y puestos que ocupan parte del ancho peatonal.
  for(const w of lots) {
    if (w.front?.plaza === 'bcp') {
      const u = w.width * 0.5 - 7.401, d = 1.349
      const x = w.x + w.u * u + w.v * d, z = w.z + w.v * u - w.u * d
      const c = cell(x, z)
      ;(c.arboles ??= []).push([x, z, 6.2, 'copa'])
      continue
    }
    const estilo=w.front?.estilo
    if(!estilo)continue
    const W=w.width
    const ocupar=(a,b,fondo)=>{
      for(let j=a+.045;j<b;j+=.205) {
        const u=W/2-j
        for(let d=.041;d<fondo;d+=.26)disco(w.x+w.u*u+w.v*d,w.z+w.v*u-w.u*d,.224)
      }
    }
    const apoyos=w.front.posteRotulos||apoyosFlores(w.front)
    if(apoyos){
      const [a,...distancias]=apoyos
      for(const d of distancias)disco(w.x+w.u*(W/2-a)+w.v*d,w.z+w.v*(W/2-a)-w.u*d,.324)
    }
    expositores(W,w.front.locales,(x,b)=>ocupar(x,x+b,.736))
    for(const [a,b,fondo] of w.front.ocupacion||[])ocupar(W*a,W*b,fondo)
    if(w.front.sillas)ocupar(W*.593-.229,W*.593+1.66,.677)
    if(estilo==='quioscos'){
      const n=w.front.numero
      for(let i=0;i<n;i++)if(abierto(w.front,i))ocupar(W*(i+.082)/n,W*(i+.918)/n,.852)
    }
    if(estilo==='lanas')for(let k=0;k<3;k++)ocupar(W*(.216+.253*k)-.832,W*(.216+.253*k)+.832,.87)
    if(estilo==='feriaCalamina')ocupar(.024*W,.677*W,1.185)
    if(estilo==='luminex'&&w.front.ochava)for(const k of lados)ocupar(W*(.49+k*.197)-.27,W*(.49+k*.197)+.27,.86)
    if(estilo==='clinicaU')for(const a of [.256,.446,.636])ocupar(W*a-1.233,W*a+1.233,1.184)
    if(estilo==='torreAlba')ocupar(0,W,.841)
    if(estilo==='esquinaVerdeMurguia')ocupar(0,W,.426)
    if(estilo==='patioReja'){
      const c=cell(w.x,w.z)
      ;(c.arboles??=[]).push([w.x-1.62*w.v,w.z+1.62*w.u,5.31,'thin'])
    }
    if(estilo==='muebles')for(let i=0;i<Math.floor(W/4);i++)ocupar(.482+i*3.935,1.783+i*3.935,.892)
    if(estilo==='costadoTorre'||estilo==='torreSucre')ocupar(0,W,.741)
    // Jardineras y gradas del Colegio Alemán sobre la acera ensanchada.
    if(estilo==='aleman')ocupar(.3,W-.3,vueloAleman)
    if(estilo==='granSucre')for(const a of [-1,1])ocupar(W/2+a*1.967-.264,W/2+a*1.967+.264,.419)
    if(estilo==='granRex')ocupar(W*.282,W*.772,.892)
    if(estilo==='comibol')ocupar(W*.512-2.55,W*.512+2.55,1.084)
    if(estilo==='clubMier'&&w.front.ochava)ocupar(W*.17,W*.83,.782)
    if(estilo==='proveedora'&&w.front.ochava)ocupar(W*.067,W*.933,1.032)
    if(estilo==='ignacioLeon'){
      for(const [i,h] of [2.742,3.411,2.216,3.167,0,0,2.981,3.416,2.72,3.114,2.188].entries()){
        if(!h)continue
        const u=W*(.5-(i+.5)/11), d=-1.137-.311*(i%2)
        const x=w.x+w.u*u+w.v*d,z=w.z+w.v*u-w.u*d
        const c=cell(x,z)
        ;(c.arboles??=[]).push([x,z,h,i===7||i===1?'thin':'pruned'])
      }
    }
    if(estilo==='encofrado')ocupar(0,W,.566)
    if(estilo==='saracho')ocupar(0,W,.623)
    if(estilo==='contraloria')ocupar(0,W,.859)
    if(estilo==='pintados')ocupar(0,W,.501)
    if(estilo==='jardin')ocupar(.296*W,W,.456)
    if(estilo==='campero'){
      const n=Math.round(W/3.062)
      for(let i=0;i<n;i++){
        if(w.front.accesos ? w.front.accesos.includes(i) : w.front.lonas==='azules'&&i===6||w.front.lonas==='blancas'&&i===4)continue
        ocupar(W*i/n,W*(i+1)/n,1.236)
      }
    }
  }
  puestosMercado(cell,disco,ocupado)
  return ocupado
}

function tendido(batch,a,b,red,bajadas){
  const {nx,nz}=a.t
  const punto=(p,y,d)=>[p.x+d*p.t.nx,y,p.z+d*p.t.nz]
  function unir(A,B,flecha,grosor) {
    let anterior=A
    for(let k=1;k<=9;k++) {
      const t=k/9
      const parte=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-4*flecha*t*(1-t),A[2]+(B[2]-A[2])*t]
      const desplazar=([x,y,z],d,h)=>[x+d*nx,y+h,z+d*nz]
      const color=tint.set(cable)
      batch.quad(anterior,parte,desplazar(parte,0,grosor),desplazar(anterior,0,grosor),color)
      batch.quad(anterior,parte,desplazar(parte,grosor,0),desplazar(anterior,grosor,0),color)
      anterior=parte
    }
  }
  if(red)for(const d of [-.711,0,.711])unir(punto(a,9.456,d+a.mensula),punto(b,9.456,d+b.mensula),.419,.021)
  const n=red?5:3
  for(let i=0;i<n;i++){
    const y=5.63+i*.148, d=.141+.105*Math.sin(i*5)
    const sujecion=p=>punto(p,y+(p.t.elevarCable||0),d+p.mensula*.613)
    unir(sujecion(a),sujecion(b),.427+.117*Math.cos(i*8),i===2?.052:.028)
  }
  // Acometidas: cada una acaba en el muro de una casa (acometidas.js).
  const {cerca,enfrente}=bajadas||{}
  if(cerca)unir(punto(a,5.671,-.048+a.mensula*.613),cerca,.445,.023)
  if(enfrente)unir(punto(a,6.128,.09+a.mensula*.613),enfrente,.465,.023)
}

export function mobiliario(batch,cylinder,obj,hojas) {
  const {x,z,t,tipo}=obj
  if(tipo==='cables')return batch.sinSombra(()=>tendido(batch,obj.a,obj.b,obj.red,obj.bajadas))
  const {dx,dz,nx,nz,punto,L}=t
  const giro=Math.atan2(-nz,nx)
  const pt=(d,y,s=0)=>[x+nx*d+dx*s,y,z+nz*d+dz*s]
  const caja=(d,y,s,w,h,f,c)=>batch.box(...pt(d,y,s),w,h,f,c,giro)
  const tubo=(d,y,s,b,h,c)=>batch.model(cylinder,...pt(d,y,s),b,h,b,c,giro)
  const tramo=(a,b,c,grosor=.046)=>{
    const u=b[0]-a[0],v=b[1]-a[1],d=b[2]-a[2]
    const yaw=Math.atan2(u,d)
    batch.box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,grosor,grosor,Math.hypot(u,v,d)+grosor*.52,c,yaw,-Math.atan2(v,Math.hypot(u,d)))
  }
  const curva=(a,b,c,grosor,color)=>{
    let anterior=a
    for(let i=1;i<=7;i++){
      const k=i/7,f=1-k
      const P=a.map((x,j)=>x*f*f+2*k*f*b[j]+k*k*c[j])
      tramo(anterior,P,color,grosor)
      anterior=P
    }
  }
  if(tipo==='seto'){
    const {largo,n,alto,forma}=obj
    const r=random(t.semilla+Math.round(29*largo))
    const ancho=alto>1?.991:.868, hierro=0x714e3d
    caja(0,.136,0,ancho,.044,largo,0x8c7960)
    for(const k of lados){
      caja(k*ancho/2,.149,0,.076,.062,largo+.051,0xad9984)
      caja(0,.159,k*largo/2,ancho,.079,.055,0x9d8f77)
      if(alto<=1||forma==='pino')continue
      // Varillas dobladas y una hilera de puntas hacia afuera.
      const d=k*ancho*.475
      caja(d,.559,0,.023,.027,largo,hierro)
      caja(0,.559,k*largo*.496,ancho,.024,.022,hierro)
      const m=Math.round(largo/.169)
      for(let i=0;i<=m;i++){
        const s=largo*(i/m-.5)
        const y=i%3?.631:.842
        caja(d,y/2+.072,s,.023,y-.134,.022,hierro)
        tramo(pt(d,y,s),pt(d+k*.051,y+.048,s+.008),hierro,.019)
      }
      for(let i=1;i<6;i++)caja((i-3)*ancho/6,.434,k*largo/2,.022,.576,.023,hierro)
    }
    const tonos=[0x596334,0x666e3d,0x717941,0x567153,0x405932]
    for(let i=0;i<n;i++){
      const s=largo*((i+.5)/n-.5), h=alto*(.924+r()*.184)
      const radio=Math.min(largo/n*.454,h*.368), y=h+.134-radio*.849
      tubo(0,y*.5+.055,s,.047+h*.011,y-.087,0x614733)
      const color=tonos[Math.floor(r()*tonos.length)]
      if(forma==='corte'){
        // Arbustos podados con caras planas en la jardinera frente a Huari.
        const z=radio*1.051,c=.281+h*.474
        caja(0,c,s,.921,h*.749,1.812*z,0x435333)
        for(const lado of lados)for(let k=0;k<5;k++){
          const a=s+((k-2)*.412+r()*.062)*z
          for(let j=0;j<4;j++){
            const b=c+(j-1.5)*h*.219+(r()-.5)*.117
            const d=lado*(.377+r()*.058),col=r()<.61?0x496236:0x537042
            batch.model(hojas,...pt(d,b,a),.179,.251+r()*.067,.187+r()*.046,col,r()*6)
          }
          batch.model(hojas,...pt(.222*lado,c+h*.39,a),.261,.158,.252,0x557142,r()*6)
        }
        continue
      }
      if(forma==='pino'){
        for(let j=0;j<4;j++){
          const u=.496-.068*j
          batch.model(hojas,...pt(0,.557+.421*j,s),u,.521,u,0x426140,r()*6)
          for(let i=0;i<6;i++){
            const a=(i+.47*j)*Math.PI/3
            batch.model(hojas,...pt(u*.809*Math.cos(a),.493+j*.429+r()*.277,s+u*.763*Math.sin(a)),
              .168,.411,.182,i%2?0x49643c:0x557241,a)
          }
        }
        continue
      }
      batch.model(hojas,...pt(0,y,s),radio,radio*.97,radio*1.02,color,r()*6)
      for(let j=0;j<8;j++){
        const a=j*2.412
        const parte=radio*(.421+r()*.218)
        const u=radio*.531*Math.cos(a),v=radio*.575*Math.sin(a)
        batch.model(hojas,...pt(u,y+radio*(r()-.452)*.632,s+v),parte,parte,parte,j%3?color:tonos[(i+j)%5],a)
      }
      if(alto>1.54&&i%3===0)batch.model(hojas,...pt(.016,y+radio*1.365,s),.766*radio,.842*radio,.754*radio,0x73753c,.331)
    }
  }else if(tipo==='maceta'){
    caja(0,.269,0,.468,.281,.557,0xa39279)
    caja(0,.421,0,.495,.076,.593,0xc5bbab)
    caja(0,.463,0,.43,.028,.533,0x615237)
    for(let j=0;j<13;j++){
      const a=j*2.391+obj.semilla
      const u=.154*Math.sin(a),v=.181*Math.cos(a),h=.58+.153*Math.sin(a*3)
      tramo(pt(u*.771,.476,v*.74),pt(u,h,v),[0x738341,0x809553,0xa39058,0x6c7439][j%4],.064)
      if(j%4===2)caja(u,h,v,.08,.052,.083,0xd7984c)
    }
  }else if(tipo==='baranda'){
    const colorPoste=t.barandaMetal?0x899791:t.barandaAzul?0x1f62aa:t.barandaAmarilla||t.barandaBicolor?0xe5b224:0xa8392d
    const colorRiel=t.barandaMetal?0x899791:t.barandaAzul?0xf0eee8:t.barandaAmarilla?0xe5b224:0xa8392d
    const n=Math.ceil(obj.largo/1.539)
    for(let i=0;i<=n;i++) {
      const s=obj.largo*i/n
      tubo(0,.563,s,.035,.897,colorPoste)
      tubo(0,.163,s,.063,.089,metal)
      tubo(0,1.015,s,.044,.071,colorPoste)
    }
    caja(0,.539,obj.largo/2,.047,.049,obj.largo,t.barandaAzul?colorPoste:colorRiel)
    caja(0,1.006,obj.largo/2,.047,.049,obj.largo,colorRiel)
  }else if(tipo==='bolardo'){
    tubo(0,.462,0,.047,.711,0x323535)
    for(let i=0;i<3;i++)tubo(0,.327+.163*i,0,.049,.074,0xe3b249)
  }else if(tipo==='baliza'){
    // Fuste negro con ranura de luz en las cuatro caras y dado metálico.
    caja(0,.235,0,.21,.24,.21,0xa7a8a3)
    caja(0,.79,0,.115,.88,.135,0x212224)
    caja(0,.86,0,.028,.6,.139,0xffeebd)
    caja(0,.86,0,.119,.6,.028,0xffeebd)
  }else if(tipo==='escolar'){
    tubo(0,1.315,0,.038,2.386,metal)
    for(const lado of lados){
      const vertices=(d,z)=>[pt(d,2.624-z,-.024*lado),pt(d+z,2.624,-.024*lado),pt(d,2.624+z,-.024*lado),pt(d-z,2.624,-.024*lado)]
      batch.quad(...vertices(0,.592),tint.set(0x403526))
      for(let i=0;i<2;i++){
        const p=(x,y)=>pt((x+i*.186-.121)*lado,2.582+y-i*.031,.112*lado)
        tramo(p(-.023,.193),p(.005,.076),cable,.064)
        tramo(p(-.023,.082),p(-.034,-.031),cable,.062)
        tramo(p(.044,.03),p(.125,-.012),cable,.033)
        tramo(p(-.138,-.006),p(-.044,.056),cable,.033)
        tramo(p(-.017,-.035),p(.076,-.179),cable,.041)
        tramo(p(-.031,-.033),p(-.088,-.151),cable,.041)
      }
      const v=vertices(0,.547)
      batch.quad(...v.map(p=>[p[0]+dx*.077*lado,p[1],p[2]+dz*.077*lado]),tint.set(0xeeb630))
    }
  }else if(tipo==='puesto'){
    const colores=[0x297996,0xe5dac1,0xc34a3b,0x32896a]
    const c=colores[obj.color]
    const rayas=[0xf3e9cd,0x497eae,0xe9b840,0xba4349,0x488367,0xf3dfcb]
    tubo(0,1.326,0,.021,2.41,metal)
    const p=(i,r,y)=>pt(r*Math.sin(i*Math.PI/6),y,r*Math.cos(i*Math.PI/6))
    for(let k=0;k<12;k++){
      const tela=obj.color===2?rayas[k%6]:k%2?c:claro
      const techo=(r,h,R,H)=>batch.quad(p(k,r,h),p(k+1,r,h),p(k+1,R,H),p(k,R,H),tint.set(tela))
      techo(0,2.528,.579,2.392)
      techo(.579,2.392,.944,2.231)
      techo(.944,2.231,.944,2.115)
    }
    caja(0,.656,0,.518,.625,1.022,c)
    caja(0,.963,0,.618,.071,1.163,0xd6b986)
    for(const s of lados)for(const f of lados)caja(.209*f,.274,.432*s,.085,.28,.23,metal)
    for(let i=0;i<7;i++)for(const s of lados)
      caja(s*.14,1.071,.148*(i-3),.239,.11+.055*(i%2),.134,rayas[(i+obj.color+s+7)%6])
    for(const s of lados)caja(-.258,1.219,.5*s,.033,.442,.045,metal)
    caja(-.255,1.456,0,.055,.053,1.068,claro)
    for(let j=0;j<5;j++)caja(-.23,1.311,(j-2)*.189,.062,.241,.153,rayas[5-j])
  }else if(tipo==='alcorque'){
    caja(0,.128,0,.652,.035,.811,0x6a5645)
    for(const s of lados){
      caja(s*.337,.152,0,.048,.064,.873,0x9f9788)
      caja(0,.152,s*.429,.665,.063,.053,0xbcb3a4)
    }
  }else if(tipo==='bordillo'){
    const n=Math.round(L/.363)
    for(let i=0;i<n;i++){
      const a=L*i/n-L/2,b=L*(i+1)/n-L/2
      const c=tint.set(i%2?0x292622:0xe6b737)
      const p=pieDeAcera(t,a+L/2)-1.5,q=pieDeAcera(t,b+L/2)-1.5
      batch.quad(pt(1.36+p,.127,a),pt(1.36+q,.127,b),pt(1.521+q,.127,b),pt(1.521+p,.127,a),c)
      batch.quad(pt(1.521+p,.127,a),pt(1.521+q,.127,b),pt(1.521+q,.008,b),pt(1.521+p,.008,a),c)
    }
  }else if(tipo==='baldosas'){
    if(t.baldosas==='damero'||t.baldosas==='facultad'){
      const colores=t.baldosas==='facultad'?[0xcec8bd,0x958e88]:[0xcdab74,0x964f3b]
      const celdas=Math.round(L/.288)
      const ancho=1.421+(t.ensanche||0), filas=Math.round(ancho/.284)
      const vertice=(i,j)=>{
        const s=L*i/celdas,fondo=Math.min(ancho,ancho+pieDeAcera(t,s)-1.5)
        const [a,b]=punto(s,1.447-ancho+j*fondo/filas)
        return [a,.121,b]
      }
      for(let i=0;i<celdas;i++)for(let j=0;j<filas;j++){
        batch.quad(vertice(i,j),vertice(i+1,j),vertice(i+1,j+1),vertice(i,j+1),
          tint.set(colores[(i+j)%2]))
      }
      return
    }
    const baldosas=[0xa46257,0xc78472,0xb27061,0x936255,0x905143]
    const n=Math.round(L/1.464)
    for(let i=0;i<n;i++) {
      const mitad=L*(i+.5)/n
      // La guarda exterior no sale de la acera donde se estrecha.
      const borde=(s,d)=>{
        const [a,b]=punto(s,d>.7?d+Math.min(0,pieDeAcera(t,s)-1.5):d)
        return [a,.12,b]
      }
      const l=mitad-L/(2*n)+.007,h=mitad+L/(2*n)-.007
      const inicio=.205-(t.ensanche||0)
      for(const d of [inicio,1.034]){
        batch.quad(borde(l,d-.137),borde(h,d-.137),borde(h,d+.137),borde(l,d+.137),tint.set(baldosas[(i+t.semilla)%5]))
      }
      if(i%2===0)batch.quad(borde(l,inicio+.138),borde(l+.222,inicio+.138),borde(l+.222,.896),borde(l,.896),tint.set(0xba7664))
    }
  }else if(tipo==='poste'){
    const {luz,fuerte,trafo,seed,mensula,doble}=obj
    const alto=fuerte?9.612:6.67
    const color=doble||seed%4===0?0x695446:poste
    tubo(0,alto*.5,0,.137,alto,color)
    // El transformador de la Policlínica de Rodríguez se apoya en dos
    // postes de madera. El paso libre continúa entre ellos y la pared.
    if(doble){
      tubo(0,alto*.5,1.68,.123,alto,color)
      for(const y of [4.587,5.612])caja(.036,y,.84,.294,.094,1.994,0x645243)
      caja(.017,5.067,.84,.841,.829,.966,0xc0c2b7)
      for(let i=0;i<7;i++)caja(.462,5.036,.454+i*.13,.098,.611,.044,0x999b94)
      for(const s of [.519,.84,1.161]){
        tubo(.109,5.616,s,.055,.28,0x544337)
        curva(pt(.109,5.759,s),pt(-.039,6.3,s*.47),pt(0,6.171),.019,cable)
      }
    }
    if(obj.rojo){
      tubo(0,1.718,0,.146,3.236,0xb3372a)
      tubo(0,3.329,0,.15,.076,0xefece2)
    }else{
      tubo(0,.712,0,.156,1.201,seed%3===1?0x983b2e:0xd8cebb)
      if(seed%3===1)tubo(0,1.572,0,.148,.489,0xddd7c8)
      for(let j=0;j<4;j++)caja(.147,1.773+.361*j,.017,.037,.168,.124,[0xd7b446,0xddd9ce,0x2d566f,0x9f8a69][(seed+j)%4])
    }
    if(fuerte) {
      caja(mensula/2,9.25,0,1.704+mensula,.125,.139,metal)
      for(const d of [-.711,0,.711]){
        tubo(d+mensula,9.403,0,.051,.264,cable)
        tubo(d+mensula,9.428,0,.078,.07,0x41332d)
      }
      for(const lado of lados)tramo(pt(0,8.674),pt(lado*.61+(lado>0?mensula:0),9.212),metal,.044)
    }
    if(luz){
      const y=fuerte?7.041:6.029
      curva(pt(0,y),pt(.279,y+.93),pt(1.867,y+1.075),.061,metal)
      caja(1.977,y+1.067,0,.612,.096,.254,0x807b71)
      caja(2.061,y+.986,0,.472,.084,.204,0xe6daaf)
    }
    if(trafo){
      caja(.02,6.465,0,1.293,.101,.634,metal)
      tubo(.42,7.143,0,.292,1.249,0x9b9c8d)
      for(const y of [6.659,7.436,7.773])tubo(.42,y,0,.32,.057,metal)
      for(const s of lados) {
        tubo(.4,7.953,s*.124,.064,.332,0x63574c)
        tramo(pt(.4,8.071,s*.124),pt(s*.714,9.426),cable,.019)
      }
    }
    const yRed=5.641+(t.elevarCable||0), extension=mensula*.613
    if(extension)tramo(pt(0,yRed-.693),pt(extension,yRed),metal,.055)
    for(let j=0;j<4;j++)caja(.113+extension/2,yRed+.175*j,0,.252+extension,.057,.209,cable)
    if(seed%3===0){
      caja(.169,5.279,.025,.316,.487,.259,0x454844)
      for(let j=0;j<16;j++) {
        const p=k=>pt(.173,5.178+.363*Math.cos(k*Math.PI/8),.307+.295*Math.sin(k*Math.PI/8))
        tramo(p(j),p(j+1),cable,.041)
      }
    }
  }else if(tipo==='cono'){
    caja(0,.04,0,.428,.079,.426,0xa9351d)
    const r=(k,h)=>pt((.171-h*.201)*Math.sin(k*Math.PI/6),h,(.171-h*.201)*Math.cos(k*Math.PI/6))
    for(const [a,b,c] of [[.071,.378,0xf04e15],[.378,.46,0xffead4],[.46,.71,0xfd5b1b]])for(let i=0;i<12;i++)
      batch.quad(r(i,a),r(i+1,a),r(i+1,b),r(i,b),tint.set(c))
  }else if(tipo==='senal'){
    tubo(0,1.508,0,.048,2.871,0x827f72)
    caja(0,2.574,0,.061,.628,.642,0x3f4244)
    caja(.041,2.574,0,.056,.592,.597,0xe5e3d1)
    for(let j=0;j<12;j++){
      const p=i=>pt(.089,2.574+.231*Math.cos(i*Math.PI/6),.231*Math.sin(i*Math.PI/6))
      tramo(p(j),p(j+1),0xa92d23,.042)
    }
    for(const h of [-1,0,1])caja(.084,2.574+.093*h,0,.043,.027,.121,0x252726)
    // Desde la calzada el norte queda a la derecha en la acera oeste.
    caja(.082,2.574,.057,.045,.207,.032,0x252726)
    if(obj.prohibir)tramo(pt(.118,2.378,.161),pt(.118,2.764,-.155),0xaa3025,.043)
  }else if(tipo==='semaforo'){
    const s=(t.semaforo==='inicio'?1:-1)*(t.frenteCruce?-1:1)
    const color=0x334737
    const vuelo=t.semicalzada+.298
    tubo(0,2.819,0,.093,5.61,color)
    tubo(0,.542,0,.11,.882,0xdad0bf)
    curva(pt(0,5.36),pt(0,6.503),pt(1.364,6.583),.124,color)
    const encendido=t.rojo||!t.verde&&!t.doble&&t.semilla%4===0?-1:1
    const focos=[[.086,3.332,.162*s]]
    tramo(pt(1.364,6.583),pt(vuelo+(t.doble?1.58:.18),6.583),color,.107)
    if(t.doble){
      for(const k of [-1,1])focos.push([vuelo+1.339*k,6.344,0])
      caja(vuelo,6.592,0,.916,.722,.216,0x202523)
      // Dos cifras de siete segmentos en el centro de la ménsula.
      const segmentos=[[-1,1],[0,1],[1,1],[0,0],[-1,-1],[0,-1],[1,-1]]
      const iluminado=encendido===1?0x4cd7a4:0xff5741
      for(const k of [-1,1]){
        const x=vuelo+k*.21
        const derecha=Math.sign(s*(nx*dz-nz*dx))
        const dos=k===-derecha
        for(const [i,[u,v]] of segmentos.entries()){
          const on=dos?i!==0&&i!==6:i!==3
          caja(x+u*derecha*.146,6.592+v*(u?.126:.25),s*.118,u?.036:.271,u?.218:.038,.017,on?iluminado:0x484641)
        }
      }
    }else focos.push([vuelo,5.969,0])
    for(const [d,y,f] of focos){
      caja(d,y,f,.461,1.149,.284,0x293732)
      caja(d,y,f+.141*s,.545,1.202,.052,0x242725)
      for(let j=-1;j<=1;j++){
        const h=y-j*.343
        caja(d,h+.137,f+.247*s,.261,.042,.187,0x29372b)
        const tinta=j!==encendido?0x131e1d:j===-1?0xfc3d30:0x4be286
        for(let k=0;k<10;k++){
          const q=i=>pt(d+.128*Math.cos(i*Math.PI/5),h+.128*Math.sin(i*Math.PI/5),f+.182*s)
          const centro=pt(d,h,f+.182*s)
          batch.quad(centro,q(k),q(k+1),centro,tint.set(tinta))
        }
      }
    }
  }
}
