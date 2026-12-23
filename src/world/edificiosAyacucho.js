import {ventana,balcon} from './carpinteria'
import {banderola,plantaBaja} from './localesCentro'
import {local,puerta,cortina} from './predios'
import {patino} from './casaPatino'
import {HIERRO,CHAPA} from './materia'
import {colegioBethania,capillaBethania} from './bethania'

const cal=0xf6f3ea, arena=0xc4b693, humo=0xd5d0c5, rojo=0xb02227, azul=0x1f3961, hier=0x37332f
const {PI,cos,sin}=Math
const lados=[-1,1]

// Las tres cornisas de Jeannette rodean la ochava. Las fajas verticales
// sobresalen de la terraza y se repiten al sur sobre la librería.
function jeannette(g,detalle){
  const {W,H,p,band,box,panel,ring,label}=g
  const centro=W/2, frente=p.ochava, libreria=p.calle==='6 DE OCTUBRE'&&!frente
  const ancho=libreria?W-2.62:W
  const n=frente?1:libreria?6:4
  const verde=0x226359
  if(!detalle){
    band(6.97,.97,.11,0xbad3c9)
    for(let i=0;i<3;i++)band(6.56+i*.343,.174,.268,cal)
    band(6.309,.176,.529,0xe9e3d1)
    band(H-.092,.16,.095,cal)
    for(let k=0;k<n;k++)panel((k+.5)*W/n,.668,.029,W/n,1.076,arena,'piedra')
    if(frente||libreria){
      const x=frente?centro:W-1.373
      if(libreria){
        box(x,6.249,.142,2.694,5.132,.319,0x94b4af)
        ring(x,5.111,.317,.002,.002,.458,azul,18)
        ring(x,5.111,.342,.478,.478,.091,cal,24)
      }
      for(const k of [-1,0,1]){
        const h=(k?H+.319:H+.758)-6.398
        box(x+k*.843,6.394+h/2,.267,.422,h,.637,cal)
      }
    }
  }
  for(let j=0;j<n;j++){
    const x=ancho*(j+.5)/n,b=Math.min(ancho/n*.673,2.03)
    ventana(g,detalle,x,5.221,b,1.576,0xdcccae,'visillo',.041,4)
    if(detalle) {
      for(const y of [4.793,5.16])panel(x,y,.115,b,.046,0xe5d9c0)
      box(x,6.144,.104,b+.259,.146,.232,cal)
    }
  }
  if(frente){
    if(!detalle){
      panel(centro,1.535,.054,2.18,2.82,0x806e58,'botica')
      box(centro,2.839,.079,2.185,.276,.097,verde)
      box(centro,3.966,.207,W*.895,1.37,.269,rojo)
      panel(centro,3.687,.351,W*.869,.657,0xcc3636)
      box(centro,5.217,.489,.038,2.704,.041,0x7f5733)
      g.flag(centro,6.152,.533,.648,.87,[rojo,0xf2b632,verde])
    }else{
      for(const d of [.363,.37])label('FARMACIA',centro,4.227,d,W*.816,d>.365?.49:.554,d>.365?azul:cal)
      label('Jeannette',centro+.148,3.691,.38,W*.556,.33,cal)
      label('+',centro-W*.329,3.68,.39,.479,.477,0xfdd048)
      for(const s of lados){
        const a=centro+s*(centro-.104)
        banderola(g,a,5.35,'FARMACIA','blanco',true)
        banderola(g,a,3.706,'JEANNETTE','blanco',false,1.264)
      }
      g.lamp(W-.355,3.063,.836)
    }
    return
  }
  const lista=libreria?[cortina(verde),local('','libros'),local('','libros'),cortina(verde),puerta('porton'),cortina(verde)]:[puerta(),cortina(verde),puerta('porton'),cortina(verde)]
  plantaBaja(g,detalle,lista,3.162)
  if(!libreria)return
  if(!detalle) {
    box(W/3,2.831,.163,W*.303,.654,.158,rojo)
    for(let j=0;j<4;j++)panel((.22+.076*j)*W,2.839,.256,W*.073,.562,cal,'afiches')
    return
  }
  banderola(g,W*.157,3.272,'LIBRERÍA','rojo',true)
  banderola(g,W*.517,3.497,'CENTRAL','vino',false,1.682)
  for(const f of [1/12,7/12,11/12]){
    label('FARMACIA',W*f,2.09,.189,1.776,.253,cal)
    label('JEANNETTE',W*f,1.127,.189,1.773,.196,cal)
    g.line(W*f-.421,1.884,W*f,1.559,.2,.128,0xf4bd45)
    g.line(W*f+.421,1.884,W*f,1.559,.2,.128,0xf4bd45)
    g.arch(W*f,1.89,.207,.353,.124,.045,0xf4bd45,null,12,.021)
    g.arch(W*f+.043,1.756,.213,.148,.243,.043,verde,null,11,.013)
    g.ring(W*f+.164,1.802,.222,.014,.012,.061,0xf4bd45)
    panel(W*f,1.428,.209,.095,.281,0xf4bd45)
    panel(W*f,1.283,.209,.441,.047,0xf4bd45)
  }
}

function rosario(g,detalle){
  const {W,H,p,box,panel,band,label,arch,quad,line}=g
  const a=W/2, n=p.ejes||1, h=4.294
  if(!detalle){
    band(.493,.761,.049,0xa9433b)
    for(const [y,t,d] of [[4.012,.141,.129],[4.18,.193,.224],[H-.661,.151,.124],[H-.374,.242,.28],[H-.111,.196,.431]])band(y,t,d,0xe0d5bd)
  }
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n
    balcon(g,detalle,x,h,Math.min(2.662,W/n-.166),cal,true,.597)
    ventana(g,detalle,x,5.568,1.497,2.187,0x6d4436,'visillo')
    if(!detalle){
      arch(x,6.676,.216,.82,.577,.145,cal,hier,14,.158)
      for(const s of lados)box(x+s*.907,5.479,.128,.244,2.36,.228,0xe6dbc7)
    }else{
      arch(x,6.676,.281,.884,.654,.068,0xd5cab6,null,16,.053)
      for(const s of lados) {
        box(x+s*.907,6.681,.171,.362,.153,.312,0xdfd4bb)
        for(const u of [-1,0,1])panel(x+s*.907+u*.062,5.549,.248,.031,2.059,cal)
      }
      for(let i=0;i<=6;i++)line(x,6.695,x+.793*cos(i*PI/6),6.695+.525*sin(i*PI/6),.177,.029,0x584637)
    }
  }
  if(!p.ochava){
    plantaBaja(g,detalle,p.locales,3.57)
    if(detalle&&p.calle==='6 DE OCTUBRE')banderola(g,W-.53,4.646,'SASTRERÍA JOHANSSON','blanco')
    return
  }
  if(!detalle){
    panel(a,1.329,.083,1.603,2.44,0x7b6556,'libros')
    panel(a+.123,1.341,.092,1.348,2.437,0x271d17)
    arch(a,2.548,.192,.832,.669,.126,0x9f8163,hier,18,.101)
    return
  }
  label('LIBRERÍA   “ROSARIO”',a,3.73,.238,W-.279,.301,rojo)
  for(const k of lados){
    for(let i=0;i<6;i++)box(a+k*(i%2?.983:.96),.32+.401*i,.121,i%2?.373:.329,.386,.224,0xb19a79)
    panel(a+k*1.435,1.682,.177,.509,1.169,cal,'afiches')
  }
  const q=(t,r)=>[a+cos(t*PI/9)*(.845+r),2.543+sin(t*PI/9)*(.669+r),.233]
  for(let k=0;k<9;k++){
    const d=k%2?.271:.396
    quad(q(k,0),q(k+.974,0),q(k+.974,d),q(k,d),k%2?0xa38e6a:0xb09c7e)
    line(a,2.558,a+.83*cos(k*PI/9),2.558+.659*sin(k*PI/9),.163,.032,0xd2c4a7)
  }
  arch(a,2.557,.194,.148,.169,.042,cal,null,8,.032)
}

function madison(g,detalle){
  const {W,H,p,band,panel,box,label}=g
  const esquina=p.ochava,n=esquina?1:Math.round(W/3.64), b=W/n
  if(!detalle){
    band(3.936,1.637,.049,0xede0c7)
    band(H-.113,.172,.165,arena)
    band(H-.571,.135,.122,0xe6dbbe)
    for(let j=0;j<n;j++){
      const x=b*(j+.5)
      panel(x,.741,.041,b,1.235,0xb19c78,'piedra')
      panel(x,4.548,.055,b,1.423,0xe8debf,'azulejos')
    }
  }else{
    for(let y=5.593;y<H-.65;y+=.599)g.panel(W/2,y,.074,W,.032,0xb2a893)
    const n=Math.round(W/.52)
    for(let i=0;i<n;i++){
      g.line(i*W/n,H-.517,(i+1)*W/n,H-.159,.102,.051,cal)
      g.line(i*W/n,H-.159,(i+1)*W/n,H-.517,.102,.051,cal)
    }
  }
  for(let j=0;j<n;j++){
    const x=b*(j+.5)
    ventana(g,detalle,x,4.55,b*.602,1.296,arena,'cortina',.086,3)
    if(!esquina){
      if(!detalle)panel(x,1.404,.072,b*.701,2.557,j%3?0xc2aea1:0x796658,j%3?'cortinaMetal':'madera')
      if(detalle)g.frame(x,1.404,.21,b*.701,2.557,hier)
      continue
    }
    if(!detalle){
      panel(x,1.479,.081,b,2.776,0xf8da5f)
      panel(x,1.35,.094,b*.57,2.411,0xd5bda2,'libros')
      for(const s of lados)panel(x+s*.389*b,1.493,.108,b*.198,2.016,cal,'afiches')
      box(x,2.689,.169,W,.453,.191,rojo)
      box(x,3.463,.141,W,.971,.164,0xebd359)
    }else{
      label('LIBRERÍA',x,3.679,.236,W*.641,.289,azul)
      label('HAUSSLER',x,3.333,.236,W*.777,.311,azul)
      for(const k of lados)label('MADISON',x+W*.246*k,2.685,.277,W*.435,.217,cal)
    }
  }
}

function esquinaNaranja(g,detalle){
  const {W,H,p,band,box,panel}=g
  const n=p.ochava?1:Math.round(W/4.18),b=W/n
  if(!detalle){
    // El zócalo queda por debajo de los alféizares.
    band(.24,.46,.161,0x756557)
    // En 2022 la esquina NE de 6 de Octubre y Ayacucho luce crema con franja roja viva.
    band(3.55,.86,.78,0xd92d27)
    for(const h of [6.863,10.328,13.769])band(h,.537,.169,0xf1ece0)
  }
  for(let j=0;j<n;j++){
    const x=b*(j+.5)
    for(let i=0;i<4;i++){
      const y=i?1.903+3.416*i:1.66
      const porton=!i&&(p.ochava||j%4===2)
      const b1=porton?b*.891:i===0?b*.647:b*.875
      const h=porton?2.967:2.137
      ventana(g,detalle,x,y,b1,h,0xe5dfce,porton?'cochera':i%2?'visillo':'cortina',.024,4)
      if(detalle&&i<=1){
        for(let s=.102;s<b1;s+=.157)panel(x+s-b1/2,y,.128,.029,h,cal)
        for(let s=.131;s<h;s+=.397)panel(x,y+s-h/2,.129,b1,.026,cal)
      }
    }
  }
  if(p.ochava||p.calle!=='6 DE OCTUBRE')return
  const x=W*.528,y1=6.43,h=2.434,b1=W*.296
  const base=g.plano(x-b1*.5,.173,x+b1*.5,.173)
  if(!detalle){
    box(x,y1+h/2,.34,b1,h,.543,0xcc7e46)
    for(const f of [0,2.3])g.quad([x-b1/2,y1+f,.671],[x-b1/2,y1+.396+f,.671],[x+b1/2,y1-1.998+f,.671],[x+b1/2,y1-2.394+f,.671],0xaaa497)
  }
  ventana(base,detalle,b1*.5,y1+1.386,b1*.942,1.682,0xd5d1c4,'cortina',.443,8)
}

function espejoAyacucho(g,detalle){
  const {W,H,box,panel,quad,line}=g
  const b=W*.706,x=W*.498
  plantaBaja(g,detalle,g.p.locales,3.49)
  if(!detalle){
    box(x,8.136,.196,b,9.263,.348,0x1f3037)
    for(let j=0;j<6;j++)panel(x+b*((j+.5)/6-.5),8.159,.382,b/6,9.081,0xb8d1cf,'espejo')
    for(const s of lados){
      const k=x+s*b*.499
      quad([k,3.568,.381],[k,12.739,.381],[k+b*.161*s,10.582,.176],[k+b*.161*s,5.713,.176],0x365060)
    }
    for(const [f,y] of [[-.412,8.222],[.159,8.222],[.433,11.807]])g.frame(x+b*f,y,.624,1.842,1.862,0xc57454,.214,.328)
    g.frame(x-b*.123,8.579,.632,1.913,8.339,0xbf6f53,.261,.312)
    box(x+.029*b,8.22,.448,.57,9.483,.182,0x62655c)
  }else{
    for(let j=1;j<6;j++)panel(x+b*(j/6-.5),8.159,.402,.061,9.081,0x27363e)
    for(let y=4.986;y<12.6;y+=1.504)line(x-b/2,y,x+b/2,y,.404,.064,0x343e40)
  }
}

function ladrilloAyacucho(g,detalle){
  const {W,H,box,band,panel}=g
  plantaBaja(g,detalle,g.p.locales,3.128)
  if(!detalle){
    box(W/2,4.42,.197,W,2.471,.383,humo)
    const n=Math.ceil(W/2.3)
    for(let i=0;i<n;i++){
      panel((i+.5)*W/n,4.426,.396,W/n,2.437,0xf3ede9,'ladrillo')
      panel((i+.5)*W/n,.575,.012,W/n,.918,0x888179,'piedra')
    }
    for(let j=0;j<3;j++)band(H-.145-j*.258,.165,.24+j*.059,cal)
  }
  for(const k of lados){
    const x=W*(.5+k*.235)
    ventana(g,detalle,x,4.812,W*.352,1.173,humo,'cortina',.412,5)
    if(detalle) for(let i=.048;i<W*.352;i+=.121)panel(x-W*.176+i,4.821,.516,.029,1.25,cal)
  }
  if(detalle){
    box(W/2,4.285,.453,1.049,.694,.134,cal)
    g.label('DENTISTA',W/2,4.316,.525,.962,.186,rojo)
  }
}

// Mirador de madera sobre el ochavo sureste de Soria. El cuerpo cerrado
// queda sólo sobre la puerta de esquina. El resto son balcones de forja.
function miradorMadera(g,detalle){
  const {W,H,p,band,box,panel,frame,label,plano}=g
  const nogal=0x664437, n=p.ochava?1:p.ejes||Math.round(W/3.578),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++)panel(b*(i+.5),.478,.027,b,.764,0x988e83,'piedra')
    for(let y=.94;y<4.25;y+=.52)band(y,.067,.093,0xefe0bf)
    band(H-.324,.218,.262,arena)
    band(H-.093,.119,.417,nogal)
  }
  if(p.ochava){
    if(!detalle){
      panel(W/2,1.971,.111,1.819,3.572,0xecd9d0,'madera')
      frame(W/2,1.971,.246,1.831,3.589,cal,.232,.268)
      box(W/2,3.945,.166,2.323,.201,.383,humo)
      box(W/2,5.942,.527,W,3.33,1.054,nogal)
      box(W/2,4.269,.572,W+.204,.211,1.218,0x593f31)
      box(W/2,7.778,.485,W+.412,.239,1.591,nogal)
    }
    const cara=(q,n)=>{
      for(let i=0;i<n;i++){
        const x=q.W*(i+.5)/n
        ventana(q,detalle,x,6.379,q.W/n-.146,2.043,nogal,'visillo',.018,2)
        if(detalle){
          for(const y of [5.967,6.561])q.panel(x,y,.112,q.W/n,.035,nogal)
          q.frame(x,4.864,.096,q.W/n-.139,.66,0x875f49,.052,.093)
        }
      }
    }
    cara(plano(0,1.054,W,1.054),4)
    cara(plano(0,0,0,1.054),1)
    cara(plano(W,1.054,W,0),1)
    if(detalle){
      box(W/2,4.848,1.173,1.582,.526,.104,cal)
      label('SE VENDE',W/2,4.866,1.231,1.36,.227,hier)
    }
    return
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5), puerta=i===Math.floor(n/2)
    const alto=puerta?3.483:2.563
    if(!detalle){
      const h=puerta?1.923:2.372
      panel(x,h,.109,1.689,alto,cal,puerta?'madera':'visillo')
      frame(x,h,.226,1.684,alto,humo,.213,.227)
      box(x,3.867,.133,2.272,.183,.274,cal)
    }else if(!puerta)for(let j=-5;j<=5;j++)panel(x+j*.158,2.366,.163,.039,alto,hier)
    ventana(g,detalle,x,5.896,1.558,2.669,nogal,'cortina')
    balcon(g,detalle,x,4.384,2.384,humo,true,.591)
    if(!detalle)frame(x,5.904,.196,1.715,2.812,cal,.174,.2)
  }
  if(detalle&&p.calle==='SORIA GALVARRO')banderola(g,W*.62,3.512,'ABOGADO','blanco')
}

function donato(g,detalle){
  const {W,H,p,box,panel,label,quad,line,band}=g
  const esquina=p.ochava
  const n=esquina?4:Math.round(W/3.008),b=W/n, fin=p.calle==='AYACUCHO'?n-1:0
  const crema=0xe2d9c7, vidrio=0x7f9fd6, perfil=CHAPA|0x5b4437, forja=HIERRO|0x1e3157
  if(!detalle){
    band(.565,.881,.071,0xa2a099)
    band(H-.462,1.013,.281,crema)
    if(esquina){
      quad([0,H,.263],[W,H,.263],[W/2,H+.817,.263],[W/2,H+.817,.263],humo)
      panel(W/2,4.941,.249,W*.819,1.291,cal)
      for(const j of [-1,0,1])panel(W/2+j*.893,2.331,.099,.232,j?1.429:2.011,hier,'oficina')
    }
  }else if(esquina){
    for(const [s,a,c] of [[-1,'UNIDAD','DONATO'],[1,'EDUCATIVA','VÁSQUEZ']]){
      label(a,W*(.5+s*.242),5.304,.269,W*.288,.215,azul)
      label(c,W*(.5+s*.242),4.931,.269,W*.292,.277,azul)
      for(const y of [5.049,H+.187]){
        const k=y>6?.586:1,x=W/2
        line(x+s*.457*k,y+.412*k,x+s*.367*k,y-.123*k,.285,.052,azul)
        line(x+s*.457*k,y+.412*k,x,y+.523*k,.285,.052,azul)
        line(x+s*.367*k,y-.123*k,x,y-.441*k,.285,.052,azul)
      }
    }
    label('D V',W/2,5.094,.292,.624,.335,azul)
  }
  for(let j=0;j<n;j++){
    const x=b*(j+.5),faja=esquina||Math.abs(j-fin)<3
    if(!detalle) {
      box(Math.max(.115,j*b),faja?9.457:6.026,.128,.243,faja?3.23:10.128,.241,crema)
      if(!esquina){
        const porton=j===fin
        if(porton)panel(x,2.038,.053,b*.929,3.765,0xa39481,'cochera')
        else{
          panel(x,2.5,.03,b*.55,1.5,vidrio,'cristal')
          box(x,1.7,.1,b*.63,.1,.2,cal)
        }
      }
      const ancho=faja?b:b*.762
      panel(x,6.427,.089,ancho,1.726,vidrio,'cristal')
      panel(x,9.593,.057,faja?b-.134:b*.758,1.84,vidrio,'cristal')
      box(x,5.542,.115,ancho,.104,.221,cal)
      box(x,8.62,.115,b,.097,.226,cal)
    }else{
      if(!esquina&&j!==fin){
        g.frame(x,2.5,.09,b*.55-.1,1.4,perfil,.055,.06)
        for(const f of lados)panel(x+f*b*.09,2.5,.06,.04,1.42,perfil)
        // Reja volada con las puntas por encima y dos pletinas.
        const a=b*.33, vuelo=.27
        for(let k=-7;k<=7;k++)panel(x+k*a/7,2.52,vuelo,.022,1.86,forja)
        for(const y of [1.86,3.1]){
          box(x,y,vuelo,2*a+.05,.05,.02,forja)
          for(const f of lados)box(x+f*a,y,vuelo/2,.03,.05,vuelo,forja)
        }
        for(const f of lados)for(const d of [.09,.18])panel(x+f*a,2.52,d,.02,1.7,forja)
      }
      for(const [y,h,t] of [[6.427,1.726,faja?b:b*.762],[9.593,1.84,faja?b-.134:b*.758]]){
        for(const f of lados)panel(x+f*t*.17,y,.104,.045,h,perfil)
        for(const f of lados)panel(x+f*(t/2-.03),y,.104,.06,h,perfil)
        for(const f of lados)panel(x,y+f*(h/2-.03),.105,t,.06,perfil)
      }
    }
  }
}

function espejoPotosi(g,detalle){
  const {W,H,p,box,panel,frame,quad}=g
  const n=p.ejes||3,b=W/n, arco=0xc47757
  const alto=H-3.823
  if(!detalle) {
    for(let j=0;j<n*3;j++)panel(W*(j+.5)/(n*3),3.559+alto/2,.164,b/3,alto,0xb7a695,'espejo')
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(!detalle){
      panel(x,1.943,.071,b*.618,3.048,0xb3b4aa,i===1?'oficina':'espejo')
      for(const k of lados)box(x+k*b*.32,1.846,.127,.261,3.395,.273,arco)
      for(let m=0;m<2;m++)box(x,.179+.191*m,.451-.112*m,b-.041,.194,.884-.221*m,0xb2a69b)
      // Voladizos achaflanados y antepechos color ladrillo.
      const y=8.314+(i%2)*.659,cx=b*.216
      box(x,y,.526,2*cx,2.109,.682,0x40545e)
      frame(x,y,.941,2*cx,2.118,arco,.189,.79)
      for(const k of lados)quad([x+k*cx,y+1.061,.942],[x+k*cx,y+1.296,.942],[x+k*b*.442,11.284,.269],[x+k*b*.442,10.894,.269],arco)
      panel(x,y,.889,2*cx,2.102,0xb9c3cc,'espejo')
      for(const k of lados)box(x+k*b*.466,H-.573,.153,b*.108,.901,.357,p.color)
    }else{
      for(const k of lados)panel(x+k*b*.169,3.55+alto/2,.184,.047,alto,hier)
      panel(x,6.883,.187,b,.063,hier)
      panel(x,10.169,.186,b,.049,hier)
    }
  }
}
export const edificiosAyacucho={aquarella,casaMascara,patino,donato,miradorMadera,jeannette,rosario,madison,esquinaNaranja,espejoAyacucho,ladrilloAyacucho,espejoPotosi,colegioBethania,capillaBethania}

// La culata al sur de la casa de teja asoma por encima del retranqueo
// contiguo. Interpretación geométrica de la máscara y la gola de plumas.
function casaMascara(g,detalle){
  const {W,H,band}=g
  plantaBaja(g,detalle,g.p.locales,3.518)
  if(!detalle){
    band(.597,.328,.047,0xedd1ad)
    band(H-.199,.291,.228,0x783d2f)
    for(let i=0;i<W/.23;i++)g.box(.127+i*.23,H-.062,.22,.142,.106,.341,i%3?0xa0583e:0xc17142)
  }
  const paño=g.plano(W+.032,.005,W+.032,-2.79)
  const {ring,panel,line,quad}=paño
  const x=paño.W*.517,y=2.529
  const oro=0xe6b142,verde=0x1e897a,azul=0x215374,menta=0x44c6b7,guinda=0xa92d43,negro=0x272329
  if(!detalle){
    panel(paño.W/2,H/2,0,paño.W,H,0x755660)
    quad([0,H,.012],[paño.W,H,.012],[paño.W,H*.317,.012],[0,H*.577,.012],0x20878b)
    panel(paño.W/2,.693,.01,paño.W,1.152,0x76543b,'piedra')
    return
  }
  const circulo=(a,b,r,c,d)=>ring(a,b,d,.002,.002,r,c,14)
  for(let i=0;i<34;i++){
    const t=(.159+.674*i/33)*PI
    const l=1.169+.137*sin(i*13)
    line(x+.498*cos(t),y-.318*sin(t),x+l*cos(t),y-l*.923*sin(t),.027,.181,i%3?humo:cal)
  }
  circulo(x,y,.824,negro,.03)
  for(const s of lados){
    const cara=(a,b,d)=>[x+s*a,y+b,d]
    for(const [i,c] of [0xbe4940,0xe1aa43,0x318b77].entries()){
      const u=i*.229
      quad(cara(.06,.211,.036+i*.004),cara(.122+u,1.29-.148*i,.036+i*.004),cara(.308+u,1.168-.152*i,.036+i*.004),cara(.496,.272,.036+i*.004),c)
    }
    const o=x+s*.476
    for(const [i,c] of [azul,oro,negro,menta,cal,negro].entries())circulo(o,y+.103,.357-i*.055,c,.051+.004*i)
    for(let j=0;j<5;j++){
      const t=.57*j
      circulo(o+s*.423*cos(t),y+.067+.431*sin(t),.069,j%2?rojo:oro,.069)
    }
    line(o,y+.312,x+s*.863,y+.889,.082,.077,guinda)
    line(x+s*.863,y+.889,x+s*1.185,y+.718,.082,.072,oro)
    quad(cara(.29,.142,.081),cara(.029,.297,.081),cara(.025,-.246,.081),cara(.233,-.163,.081),verde)
    line(x+s*.431,y-.303,x+s*.223,y-.54,.092,.149,rojo)
    for(let j=0;j<3;j++)line(x+s*(.074+.104*j),y-.362,x+s*(.081+.094*j),y-.463,.099,.066,cal)
  }
  circulo(x,y-.036,.124,oro,.088)
}

function aquarella(g,detalle){
  const {W,H,p,box,panel,label,band}=g
  const n=p.ochava?2:Math.round(W/2.376)
  const verde=0x58a293
  if(!detalle){
    band(5.024,.883,.697,0x928376)
    band(H-.181,.292,.821,arena)
    for(let i=0;i<n;i++)panel((i+.5)*W/n,6.47,.648,W/n,2.039,0xd6a495,'ladrillo')
    if(p.calle==='POTOSÍ'&&!p.ochava)box(W/2,2.268,-.743,W,4.498,1.286,cal)
  }
  plantaBaja(g,detalle,p.ochava?[local('','oficina'),cortina(verde)]:p.locales,2.704)
  for(let i=0;i<n;i++){
    const a=W*(i+.5)/n
    ventana(g,detalle,a,6.179,W/n*.651,1.151,0x716058,'cortina',.664,2)
    if(!detalle)panel(a,4.003,.045,W/n*.728,.781,0x188594)
    else {
      label('Aquarella',a,3.956,.062,W/n*.613,.173,cal)
      g.arch(a,4.091,.079,.233,.121,.018,cal,null,8,.019)
    }
  }
  if(detalle&&p.ochava)label('Aquarella',W/2,3.161,.085,W*.869,.496,0x66594b)
}
