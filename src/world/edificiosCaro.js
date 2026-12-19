import {rotonda} from './esquinaCircular'
import {ventana,alero} from './carpinteria'
import {plantaBaja,banderola} from './localesCentro'
import {rejas} from './edificiosPagador'
import {local,porton,puerta} from './predios'

const cal=0xf8f4eb,gris=0x909087,cobre=0xbb9b72,azul=0x305283,marfil=0xe8dbb6,
  vino=0x91402f,carmin=0xb33634,marron=0x654333,hierro=0x3f4141,negro=0x313031
const lados=[-1,1]
const bandera=[0xbc282c,0xf3c832,0x278555]

// Paños de bloques de vidrio translúcido sobre basamento de piedra gris.
function bloques(g,detalle,x,w,d){
  if(!detalle) {
    g.panel(x,1.989,d,w,1.552,0x879b98)
    g.panel(x,2.918,d,w,.241,0x79786e)
  }else {
    const n=Math.max(1,Math.round(w/.245))
    for(let i=0;i<n;i++){
      const u=x-w*.5+(i+.5)*w/n
      g.panel(u-w*.5/n,2.012,d+.017,.022,1.536,0x606f72)
      g.panel(u-w*.5/n+.033,2.024,d+.018,.025,1.516,0xb4c3b9)
      if(i%4===0)g.panel(u-w*.5/n,2.926,d+.014,.043,.253,cobre)
    }
    for(let j=0;j<=6;j++){
      g.panel(x,1.208+j*.261,d+.023,w,.022,hierro)
      g.panel(x,1.234+j*.261,d+.025,w,.021,0xc1c8bc)
    }
  }
}
function vidrioPetrolera(g,detalle,x,b,y,d,hojas,planta){
  if(!detalle){
    g.panel(x,y,d,b,1.603,planta?0xeae0d0:0xc4b3ab,'cortina')
    g.box(x,y-.831,d+.074,b,.114,.224,vino)
    g.panel(x,y+.833,d+.023,b,.095,cobre)
  }else{
    for(let i=0;i<=hojas;i++)g.panel(x+b*(i/hojas-.5),y,d+.05,.046,1.575,marfil)
    g.panel(x,y+.406,d+.052,b,.044,marfil)
  }
}

function ypfb(g,detalle){
  const {W,H,p,band,box,panel,label}=g,frente=p.calle==='6 DE OCTUBRE'
  const teja=0xb88473
  if(p.ochava){
    const {paño,pasos,losa,punto}=rotonda(g)
    if(!detalle){
      losa(3.467,.231,1.071,0xd7b7a4)
      losa(H-.181,.19,1.033,0xf1dec4)
    }
    for(let i=0;i<pasos;i++){
      const t=paño(i),m=t.W/2
      if(!detalle){
        t.panel(m,1.767,0,t.W,3.534,0xad9b85,'piedra')
        t.panel(m,7.318,.01,t.W,7.693,p.color,'estuco')
        t.band(7.232,.096,.108,0xa4654b)
      }
      bloques(t,detalle,m,t.W,.023)
      for(let j=0;j<2;j++)vidrioPetrolera(t,detalle,m,t.W,5.349+j*3.632,.051,1,j)
    }
    if(detalle){
      const d=punto(6)[1]+.902,x=W*.279,y=4.717
      const rombo=(a,b,c,z)=>g.quad([x-a,y,z],[x,y+b,z],[x+a,y,z],[x,y-b,z],c)
      rombo(1.446,.812,azul,d)
      rombo(1.233,.686,cal,d+.014)
      label('YPFB',x,y,d+.058,1.499,.565,carmin)
      for(const f of [.21,.337,.567,.896])box(W*f,4.065,d-.212,.061,1.125,.061,hierro)
      box(W*.722,4.632,d-.139,W*.542,1.556,.163,cal)
      g.ring(W*.722,4.783,d-.045,.36,.343,.053,gris)
      g.ring(W*.722,4.783,d-.031,.183,.275,.036,0x77915d)
      for(let i=-2;i<3;i++)g.line(W*.722+i*.041,4.715,W*.723+i*.078,4.941-Math.abs(i)*.047,d-.019,.064,0x777164)
      label('DISTRITO ORURO',W*.722,4.061,d-.023,2.362,.15,hierro)
      for(const s of lados){
        const x=W*.49+s*.266
        box(x,5.051,d-.657,.034,2.718,.032,negro)
        g.flag(x,5.872,d-.664,1.226*s,1.016,s===1?[azul]:bandera)
      }
    }
    return
  }
  if(!detalle){
    band(H-.088,.176,1.034,0xf0d9bd)
    band(3.577,.217,1.072,0xcaa899)
    band(7.24,.137,.122,0xae6e54)
    for(let i=0;i<6;i++)panel((i+.5)*W/6,1.777,.018,W/6,3.418,0xa39e94,'piedra')
  }
  const n=4,a=frente?W*.166:0,b=(W-a)/n
  for(let j=0;j<n;j++){
    const x=a+b*(j+.5)
    if(!detalle)box(a+b*j,7.347,.261,.274,7.486,.598,teja)
    for(let k=0;k<2;k++)vidrioPetrolera(g,detalle,x,b-.312,5.349+k*3.632,.043,5,k)
  }
  if(frente){
    if(!detalle){
      panel(a*.5,2.237,.051,a-.174,4.203,cal,'cochera')
      panel(a*.5,5.419,.042,a,1.763,0xe7d6ba)
      vidrioPetrolera(g,false,a/2,a-.051,8.981,.043,4,1)
    }else {
      vidrioPetrolera(g,true,a/2,a-.051,8.981,.043,4,1)
      for(const s of lados)for(let i=0;i<4;i++)
        g.frame(a*(.5+s*.239),.661+i*.917,.131,a*.341,.706,marfil,.056,.069)
      g.lamp(a*.13,3.782,.372)
    }
    const x=W*.724,w=W*.47
    if(!detalle){
      panel(x,1.633,.057,w,3.008,negro,'oficina')
      panel(x,1.571,.073,2.06,2.871,0xb97e60,'madera')
      box(x,.186,.407,w,.156,.796,0xc7c0ae)
      box(x,.333,.212,w-.086,.138,.423,gris)
    }else {
      const paso=w/22
      for(let i=0;i<22;i++){
        const v=x+(i-10.5)*paso,top= i<6||i>15 ? 3.055:2.514
        box(v,(top+.28)/2,.239,.044,top-.28,.051,marfil)
        for(const y of [1.098,1.824])
          g.frame(v,y,.297,paso*.58,.397,marfil,.032,.05)
      }
      for(const h of [.514,1.479,2.376])box(x,h,.286,w,.052,.051,marfil)
    }
  } else {
    bloques(g,detalle,W*.22,W*.44,.04)
    if(!detalle){
      panel(W*.59,1.66,.044,W*.256,3.087,0x4f6aa7,'cochera')
      panel(W*.589,2.527,.059,W*.254,1.286,0xc0d2e5,'oficina')
      panel(W*.865,1.83,.093,W*.202,1.776,0xdfd6c5,'cristal')
    }else{
      rejas(g,W*.59,2.516,.155,W*.26,1.203,cal)
      rejas(g,W*.865,1.826,.178,W*.208,1.769,cal)
    }
  }
}

const placaChocolate=0x9d6555
function orlaCaro(g,x,y,d,b,extremo=true){
  const {panel,quad}=g
  panel(x,y,d,b,.716,placaChocolate)
  if(extremo)for(const s of lados) {
    const a=x+s*b/2
    quad([a,y+.36,d],[a+.105*s,y+.198,d],[a+.105*s,y-.199,d],[a,y-.353,d],placaChocolate)
  }
}
function jesusMaria(g,detalle){
  const {W,H,p,band,box,panel,label}=g
  const teja=0xc37f5e
  if(p.ochava) {
    const {paño,pasos,punto,losa}=rotonda(g)
    if(!detalle){
      losa(5.012,.243,.565,marfil)
      losa(H-.137,.135,.606,teja)
    }
    for(let j=0;j<pasos;j++){
      const a=paño(j),b=a.W
      if(!detalle){
        a.panel(b/2,2.572,0,b,4.951,0xeee0c3,'azulejos')
        a.panel(b/2,9.563,.012,b,8.856,p.color,'estuco')
      }
      const inferior=j>=4&&j<=7,ventanilla=j>=1&&j<=2||j>=9&&j<=10
      if(!detalle&&(inferior||ventanilla)){
        a.panel(b/2,inferior?1.673:2.153,.059,b,inferior?3.045:2.032,inferior?cal:0xa17667,inferior?'botica':'cortinaMetal')
        a.panel(b/2,3.297,.078,b,.429,0x833b32)
        a.panel(b/2,4.216,.074,b,.964,0xbbb8b1,'oficina')
      }
      const k=j%6
      for(let nivel=0;nivel<2;nivel++){
        const y=7.757+nivel*4.036
        const t=paño(j,.525)
        if(!detalle){
          t.panel(t.W/2,y-.241,0,t.W,4.29,p.color,'estuco')
          if(k>0&&k<5){
            t.panel(t.W/2,y,.032,t.W,1.992,0xacc3c9,'oficina')
            t.band(y-1.05,.113,.147,teja)
            orlaCaro(t,t.W/2,y-1.906,.019,t.W,false)
          }
        }else if(k>0&&k<5)t.panel(.015,y,.063,.058,1.982,negro)
      }
    }
    if(detalle){
      const d=punto(6)[1]
      for(const s of lados)box(W*.5+s*1.156,1.64,d-.162,.134,3.005,.22,0xe9d7ae)
      banderola(g,W*.083,5.353,'FARMACIA JESÚS MARÍA','blanco',false,1.996,.572)
    }
    return
  }
  const n=Math.max(2,Math.round(W/4.028)), b=W/n
  if(!detalle){
    band(5.067,.192,.354,marfil)
    band(H-.126,.167,.367,teja)
  }
  for(let i=0;i<n;i++) {
    const x=(i+.5)*b
    if(!detalle){
      for(let h=0;h<2;h++)panel(x,1.363+2.443*h,.014,b,2.443,0xf0e1c7,'azulejos')
      panel(x,4.126,.06,b-.746,.99,0xccc8b7,'oficina')
      panel(x,1.689,.063,b-.751,3.09,i%2?cal:0xbd9681,i%2?'botica':'cortinaMetal')
      box(x,3.252,.119,b-.704,.418,.139,0x763633)
    }else panel(x,4.188,.084,.049,.986,0x7f7361)
    for(let j=0;j<2;j++){
      const y=7.757+j*4.036
      ventana(g,detalle,x,y,b-.751,1.953,teja,'visillo',.062,4)
      if(!detalle)orlaCaro(g,x,y-1.916,.062,b-.967)
    }
  }
}
function colmena(g,detalle){
  const {W,H,p,band,box,panel,label}=g,verde=0x8db07a
  const esq=p.ochava,ferreteria=p.calle==='POTOSÍ',pan=H<6
  const n=esq?1:pan?4:ferreteria?3:2,b=W/n
  if(!detalle){
    band(H-.147,.131,.532,cal)
    band(3.623,.978,.468,0xefece3)
    band(.489,.685,.063,0x877a63)
    if(!pan)band(H-.338,.276,.355,marfil)
    for(let j=0;j<n;j++)panel((j+.5)*b,.534,.071,b,.838,0x95958e,'piedra')
  }else{
    for(let x=.044;x<W-.067;x+=.135)panel(x,3.605,.489,.024,.935,gris)
    if(ferreteria&&!esq){
      banderola(g,W-.423,5.624,'LA COLMENA','blanco',true,1.06,.266)
      box(W/2,3.639,.553,W*.836,.901,.109,0x897952)
      label('FERRETERÍA LA COLMENA',W*.5,3.673,.624,W*.755,.393,cal)
      panel(W*.219,5.215,.238,W*.308,1.943,0x797365,'repuestos')
      label('BOSCH',W*.234,5.977,.253,1.663,.336,cal)
    }else if(esq){
      box(W/2,6.035,.301,.069,2.478,.094,hierro)
      g.flag(W/2,6.336,.358,1.051,.79,bandera)
      g.line(W*.89,.964,W*.89,5.872,.544,.058,negro)
      banderola(g,W*.89,5.544,'FERRETERÍA','oro',false,1.66,.29)
    }else if(pan){
      const x=W*.703
      box(x,2.916,.583,.089,.209,1.126,hierro)
      for(const s of lados){
        const a=g.plano(x+s*.064,.639+.637*s,x+s*.064,.639-.637*s)
        a.ring(.637,2.786,0,.017,.012,.567,cal,24)
        a.ring(.637,2.786,.015,.565,.565,.035,verde,24)
        a.label('SWEET',.632,2.844,.084,.974,.179,hierro)
        a.label('CAKE',.632,2.637,.087,.811,.17,verde)
      }
    }else{
      box(W*.5,3.649,.536,2.682,.921,.128,cal)
      label('RIDGID',W*.5,3.687,.614,2.132,.446,negro)
      panel(W*.5,3.361,.618,2.16,.059,carmin)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,ingreso=esq||pan&&i===2||ferreteria&&i===0
    if(!detalle) {
      const y=ingreso?1.632:1.98
      panel(x,y,.109,b*.628,ingreso?3.014:2.088,0xefe3ca,pan?'gastronomia':esq?'ferreteria':ingreso?'malla':'repuestos')
      g.frame(x,y,.193,b*.625,ingreso?2.975:2.083,verde,.083)
    }else if(ingreso)for(const s of lados)g.grille(x+s*b*.281,1.653,.212,.317,2.823,.171,verde)
    if(pan)continue
    ventana(g,detalle,x,5.915,1.29,2.216,cal,'cristal',.069,2)
    if(!detalle){
      box(x,4.807,.253,b*.603,1.163,.482,0x948b76)
      panel(x,4.831,.504,b*.611,1.055,0xb4ad9f,'piedra')
    }else {
      box(x,5.588,.437,b*.653,.041,.041,cal)
      for(let j=0;j<8;j++)panel(x+(j-3.5)*b*.084,5.481,.437,.036,.236,cal)
    }
  }
}

function naranjaCaro(g,detalle){
  const {W,H,p,box,band,panel,label}=g,esq=p.ochava,calle=p.calle==='CARO'
  if(!detalle){
    for(let j=0;j<4;j++)panel((j+.5)*W/4,.744,.021,W*.25,1.231,0x948067,'piedra')
    band(H-.885,.108,.182,marfil)
    band(H-.084,.122,.32,marfil)
    band(1.339,.102,.127,marfil)
  }
  for(let k=0;k<(esq?1:3);k++){
    const x=esq?W/2:(k+.529)*W/3
    if(calle&&k===2){
      if(!detalle){
        g.ring(x,5.887,.041,.011,.017,.347,hierro,17)
        g.ring(x,5.887,.073,.361,.36,.053,marron,17)
      }
    }else ventana(g,detalle,x,5.981,esq?1.926:calle?1.112:1.844,1.315,marron,'visillo',.046,esq?3:2)
    if(esq||k===2){
      if(!detalle)panel(x,1.677,.09,esq?1.813:1.298,3.098,0x936a49,'madera')
    }else{
      const a=calle?1.142:1.812
      ventana(g,detalle,x,2.211,a,1.361,marron,calle?'oficina':'ferreteria',.032,3)
      if(detalle&&calle)rejas(g,x,2.211,.181,a,1.41,hierro)
      if(detalle&&!calle&&k===1){
        panel(x,2.716,.182,a,.217,0xe8b95f)
        label('INSTALACIONES DE GAS NATURAL',x,2.702,.194,a*.979,.099,negro)
      }
    }
  }
  if(detalle&&esq){
    panel(.53,2.298,.129,.673,.987,cal,'afiches')
    g.ring(W-.654,3.534,.128,.02,.01,.357,azul,17)
    label('tigo',W-.654,3.491,.141,.489,.235,cal)
    panel(W-.57,2.355,.143,.557,.79,cal,'afiches')
  }
}
function alfredos(g,detalle){
  const {W,H,p,band}=g
  const n=p.ochava?1:3
  if(!detalle){
    for(let h=3.48;h<4.62;h+=.366)band(h,.142,.211,cal)
    band(.552,.833,.027,0xb16a50)
    band(H-.127,.22,.34,marfil)
  }
  for(let i=0;i<n;i++)ventana(g,detalle,W*(i+.5)/n,6.189,Math.min(W/n-.536,2.453),2.017,marron,'visillo',.059,3)
  plantaBaja(g,detalle,p.ochava?[local('ALFREDO’S','ropa','azul')]:p.locales,3.378)
}
function vivaCaro(g,detalle) {
  const {W,H,p,band,panel,label,box,quad}=g
  const verde=0xa4c046,n=p.ochava?1:p.ejes||3
  if(!detalle){
    band(H-.095,.161,.283,0xb09a77)
    band(.496,.765,.064,verde)
    const l=x=>.35*H+.113*H*Math.cos(.539+x*6.283/W)
    for(let j=0;j<12;j++){
      const a=j*W/12,b=a+W/12
      quad([a,.115,.016],[b,.115,.016],[b,l(b),.016],[a,l(a),.016],verde)
    }
    g.ring(W*.256,H*.417,.025,.027,.013,.705,verde,28)
    g.ring(W*.256,H*.417,.028,.725,.729,.088,cal,28)
  }else if(n>1){
    label('VIVA',W*.683,H*.748,.084,W*.293,.667,verde)
    label('estás vivo',W*.723,H*.642,.081,W*.184,.226,azul)
  }
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n
    if(!detalle){
      panel(x,1.646,.044,1.417,3.032,j===1||p.ochava?cal:0xb3bd74,j===1||p.ochava?'abarrotes':'madera')
      g.frame(x,1.646,.126,1.432,3.026,verde,.113)
    }else{
      if(j===1||p.ochava)rejas(g,x,1.679,.193,1.463,3.111,marron)
      if(!j&&p.nombre){
        box(x,3.498,.238,Math.min(W*.981,3.764),.997,.167,verde)
        label(p.nombre,x,3.524,.334,Math.min(3.366,W*.911),.356,cal)
      }
      if(j<n-1)panel(x+W*.439/n,1.589,.151,.912,1.247,cal,'afiches')
    }
  }
}
function sociedadCaro(g,detalle) {
  const {W,H,box,panel,band}=g
  if(!detalle){
    for(let j=0;j<6;j++)panel((j+.5)*W/6,1.755,.02,W/6,3.29,0x908876,'piedra')
    band(3.415,.192,.183,cal)
    band(H-.096,.216,.318,vino)
    panel(.236*W,1.635,.079,2.38,3.046,0xad724c,'madera')
    panel(.749*W,1.687,.081,W*.315,3.15,0xc1764b,'porton')
    panel(W*.473,1.812,.047,.732,1.382,hierro,'cristal')
    g.arch(W*.473,2.512,.119,.361,.354,.087,marfil,negro)
  }else{
    const x=W*.745
    g.ring(x,3.812,.103,.203,.213,.052,gris)
    g.line(x-.297,3.939,x+.322,3.758,.11,.043,cobre)
    box(x,6.513,.47,.048,2.954,.046,hierro,-.47)
    g.flag(x,7.572,1.143,1.087,.79,bandera)
    rejas(g,W*.473,1.882,.142,.744,1.561,marfil)
  }
  for(let i=0;i<3;i++){
    const x=W*(i+.482)/3
    ventana(g,detalle,x,5.835,2.37,1.792,vino,'visillo',.052,3)
    if(!detalle&&i>0){
      const y=H-.047
      g.quad([x-1.48,y,.04],[x+1.48,y,.04],[x,y+1.045,.04],[x,y+1.045,.04],marfil)
      g.panel(x,y+.371,.061,1.068,.482,0x916143,'cortina')
      for(const s of lados)g.line(x+s*1.541,y,x,y+1.116,.144,.133,vino)
    }
  }
}

function franjasCaro(g,detalle){
  const {W,H,band,p,panel,box}=g
  const alto=(H-3.399)/p.pisos
  if(!detalle) {
    band(.697,1.092,.019,0xb35344)
    band(H-.113,.197,.31,cal)
  }
  plantaBaja(g,detalle,p.locales,3.239)
  for(let j=0;j<p.pisos;j++){
    const y=3.381+j*alto
    for(let k=0;k<2;k++){
      const x=(k+.5)*W/2
      if(!detalle){
        panel(x,y+.643,.043,W*.477,1.217,cal,'ladrillo')
        box(x,y,.088,W*.5,.111,.164,cal)
      }
      ventana(g,detalle,x,y+2.11,W*.422,1.393,0x954534,'visillo',.046,4)
    }
  }
}
function tapialCaro(g,detalle) {
  const {W,H,panel,box,band,line,r}=g
  if(!detalle){
    for(let i=0;i<5;i++)panel(W*(i+.5)/5,H*.5,.01,W/5,H,0xe7ccc0,'ladrillo')
    for(const x of [.153,W*.342,W*.651,W-.153])box(x,H/2,.08,.29,H,.236,0x999283)
    panel(W/2,1.787,.046,W*.316,3.367,0x804336,'cochera')
    band(H-.058,.12,.149,gris)
  }else{
    for(let i=0;i<6;i++)box(W*i/5,H+.417,.064,.045,.943,.041,hierro)
    for(let i=0;i<4;i++)for(let j=0;j<10;j++){
      const u=t=>H+.341+i*.146-.132*Math.sin(t*Math.PI)
      line(W*j/10,u(j/10),W*(j+1)/10,u((j+1)/10),.068,.021,hierro)
    }
    for(const x of [W*.133,W*.814]){
      let y=.853
      for(let i=0;i<24;i++){
        const a=x+(i-12)*.109,h=1.036+r()*.934
        line(a,y,a+.11,h,.069,.032,i%3?azul:negro)
        y=h
      }
    }
  }
}
function blancaMontecinos(g,detalle){
  const {W,H,band,box,panel,p}=g
  if(!detalle){
    for(let i=0;i<5;i++)panel((i+.5)*W/5,.571,.021,W/5,.912,0x999282,'piedra')
    band(H-.18,.148,.227,0xc0a486)
    band(4.238,.122,.149,gris)
    band(1,.108,.152,0x998973)
    if(p.ochava){
      panel(W/2,1.767,.068,1.921,3.269,0x857059,'madera')
      panel(W*.491,1.563,.084,1.36,2.849,cal,'gastronomia')
      g.frame(W/2,1.851,.173,2.024,3.421,0xb1a394,.217)
    }else for(let j=0;j<=p.ejes;j++)box(j*W/p.ejes,4.931,.123,.231,1.546,.194,cal)
  }else if(p.ochava) {
    for(const s of lados)g.grille(W/2+s*.813,1.672,.186,.312,3.087,.119,marron)
  }
  if(!p.ochava)plantaBaja(g,detalle,p.locales,3.647)
}
export const edificiosCaro={ypfb,jesusMaria,colmena,naranjaCaro,alfredos,vivaCaro,sociedadCaro,franjasCaro,tapialCaro,blancaMontecinos}
