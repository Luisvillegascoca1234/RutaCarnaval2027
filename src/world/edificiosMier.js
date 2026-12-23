import { ventana, balcon, alero } from './carpinteria'
import { plantaBaja } from './localesCentro'
import { rejas } from './edificiosPagador'
import { miradorCurvo } from './edificiosOctubre'
import { CHAPA, MADERA, MOLDURA, SILLAR } from './materia'
import { tinte } from './piezasBolivarEste'

const lados=[-1,1]
const cal=0xf5efe2, marfil=0xe4d5c1, arena=0xcbb18f, vino=0x773539, hierro=0x394244, nogal=0x65382a
const tricolor=[0xb12330,0xeebe32,0x20734b]

// Carteleras ilustradas en el propio alzado. Cada una combina un cielo,
// cumbres en dos planos, un disco de luz y su franja de horarios.
function cartel(g,x,y,i){
  const {quad,panel,label,ring}=g
  const fondo=[0x2f4b5b,0xf1dcab,0x195779,0x20678d,0x412c40][i]
  const frente=[0x1c2c38,0xad4e31,0x182342,0x142437,0x772c39][i]
  const sol=i%2?0xe4912e:0xf7c762
  const titulo=['ALTURA','EL VIAJE','NOCHE','SALAR','DIABLADA'][i]
  panel(x,y,.132,1.332,2.174,fondo)
  panel(x,y+.835,.147,1.321,.274,frente)
  label('SALA '+(1+i%2),x,y+.839,.176,.832,.153,cal)
  const centro=x+(i%2===0?.173:-.126)
  ring(centro,y+.25,.159,.001,.001,.328,sol,22)
  for(let k=0;k<2;k++){
    const p=j=>[x-.656+j*.218,y+(j%2?.21:-.012)+.169*Math.cos(j*4.142+i+k)-k*.234,.175+.01*k]
    for(let j=0;j<6;j++){
      const a=p(j),b=p(j+1)
      quad(a,b,[b[0],y-.598,a[2]],[a[0],y-.598,a[2]],k?frente:0xc8af8d)
    }
  }
  label(titulo,x,y-.724,.188,1.194,.19,i===1?vino:cal)
  panel(x,y-.947,.193,1.163,.037,sol)
}

// Letrero circular de canto, suspendido sobre la marquesina del Gran Rex.
function discoRex(g){
  const {W,box,quad,label}=g
  const x=W*.5,y=7.31,d=1.674, bronce=0xd8b772
  for(const h of [y-1.169,y+1.238])box(x,h,d*.763,.047,.063,d*1.558,hierro)
  for(const s of lados){
    const giro=-s*Math.PI/2
    const q=(i,r,a)=>[x+s*a,y+Math.cos(i*Math.PI/16)*r,d+Math.sin(i*Math.PI/16)*r]
    for(let i=0;i<32;i++) {
      quad(q(i,0,.081),q(i,1.166,.081),q(i+1,1.166,.081),q(i,0,.081),0x3c3931)
      quad(q(i,1.137,.089),q(i+1,1.137,.089),q(i+1,1.198,.089),q(i,1.198,.089),bronce)
      quad(q(i,1.196,.089),q(i+1,1.196,.089),q(i+1,1.196,0),q(i,1.196,0),hierro)
    }
    label('GRAN',x+s*.096,y+.607,d,1.342,.326,bronce,giro)
    label('REX',x+s*.097,y-.031,d,1.859,.554,cal,giro)
    label('CINE',x+s*.097,y-.628,d,.915,.196,bronce,giro)
  }
}

function granRex(g,detalle){
  const {W,H,box,band,quad,panel,label,frame}=g
  const a=W*.53, b=W*.463
  if(!detalle){
    band(2.139,4.131,.036,0xe28a2e)
    band(H-.062,.154,.346,0xd07d5e)
    for(let i=0;i<3;i++)box(a,.172+.133*i,.447-.13*i,b+.681,.154,.867-.26*i,0xab9b83)
    for(let i=0;i<6;i++){
      const x=a+(i-2.5)*b/6
      panel(x,1.865,.055,b/6-.018,2.845,0x693323)
      panel(x,1.894,.062,b/6-.292,2.424,0x977d78,'cristal')
    }
    const n=16
    const v=(i,h)=>[a+(i/n-.5)*(b+1.671),h,.233+1.366*Math.sqrt(Math.max(0,1-(2*i/n-1)**2))]
    for(let i=0;i<n;i++){
      quad(v(i,4.19),v(i+1,4.19),v(i+1,4.57),v(i,4.57),0xccb99b)
      quad(v(i,4.441),v(i+1,4.441),v(i+1,4.508),v(i,4.508),marfil)
      for(const h of [4.19,4.568])quad([v(i,h)[0],h,.024],v(i,h),v(i+1,h),[v(i+1,h)[0],h,.024],0xb0a897)
    }
    box(a,3.721,.135,b+.047,.878,.167,0x387388)
    for(let k=0;k<=8;k++){
      const x=a+(k-4)*b/8
      box(x,8.663,.123,.166,8.09,.252,0xdf8d6b)
    }
    for(const s of lados) {
      const x=a+s*(b/2+1.075)
      box(x,8.617,.109,1.521,8.119,.214,0xd37859)
      for(let j=0;j<3;j++)panel(x+s*(.99+j*.485),8.032,.097,.378,6.613,0x3d302b,'cristal')
    }
    panel(W*.064,1.524,.046,1.181,2.762,0xeadac7,'madera')
  }else{
    for(let i=0;i<6;i++){
      const x=a+(i-2.5)*b/6
      frame(x,1.889,.166,b/6-.26,2.446,nogal,.099,.13)
      for(let j=1;j<3;j++)panel(x+(j-1.5)*(b/6-.261)/3,1.889,.128,.053,2.439,nogal)
      for(let j=1;j<6;j++)panel(x,.693+j*.39,.131,b/6-.223,.073,nogal)
    }
    for(const s of lados){
      box(a+s*b*.327,4.112,.792,.127,.097,1.268,0x706d60)
      box(a+s*b*.327,4.043,.788,.082,.052,1.118,0xf0edcc)
    }
    label('CINEMA',a-b*.193,3.733,.242,b*.437,.497,cal)
    panel(a+b*.168,3.719,.235,1.214,.712,0xaf2f29)
    label('3D',a+b*.168,3.711,.252,1.109,.532,cal)
    label('GRAN REX',a+b*.364,3.738,.243,b*.194,.176,cal)
    for(const [i,k] of [.085,.182,.265,.811,.915].entries())cartel(g,W*k,1.943,i)
    discoRex(g)
    box(a+b*.228,5.34,.386,.07,2.366,.061,0x51463c)
    g.flag(a+b*.228,5.843,.402,1.38,.866,tricolor)
  }
  for(let j=0;j<8;j++){
    const x=a+(j-3.5)*b/8
    ventana(g,detalle,x,6.512,b/8-.268,3.896,nogal,'cristal',.061,1)
    if(detalle)for(let i=0;i<7;i++)panel(x,4.984+i*.49,.15,b/8-.194,.044,nogal)
  }
}

function comibol(g,detalle){
  const {W,H,panel,box,band,label,quad,ring}=g
  const a=W*.512, b=6.264, recerco=MOLDURA|0xc3c5c6
  if(!detalle){
    band(1.047,2.09,.024,0x926152)
    band(2.1,.05,.034,0x844a3e)
    band(H-.169,.236,.373,0xc7beab)
    panel(a,4.436,.041,b,8.393,0xefdfc9,'estuco')
    for(const s of lados){
      box(a+s*b*.478,H/2,.153,.274,H,.31,0xf4f2e9)
      const l=a+s*b*.629
      quad([a,H+.261,0],[a,H+.261,1.93],[l,H-.992,1.93],[l,H-.992,0],0xdcd4c1)
      quad([a,H+.261,1.93],[l,H-.992,1.93],[l,H-1.196,1.93],[a,H+.062,1.93],cal)
    }
    for(let i=0;i<4;i++)box(a,.149+.128*i,.54-.117*i,b*.813,.214,1.088-.238*i,0xb7b6a8)
    panel(a,2.124,.089,b*.63,3.144,0xe89079,'madera')
    panel(a,3.778,.1,b*.635,.234,0x704740,'cristal')
    const x=a
    quad([x,5.74,.076],[x+.693,5.38,.076],[x+.488,4.662,.076],[x,4.298,.076],vino)
    quad([x,5.74,.076],[x-.693,5.38,.076],[x-.488,4.662,.076],[x,4.298,.076],vino)
    ring(a,5.019,.094,.002,.002,.403,cal,20)
  }else{
    const nombre='COLEGIO COMIBOL ORURO'
    for(let i=0;i<nombre.length;i++) {
      const q=(i/(nombre.length-1)-.5)*2.161
      label(nombre[i],a+2.562*Math.sin(q),4.582+1.618*Math.cos(q),.156,.209,.277,0xa8443c)
    }
    label('COMIBOL',a,5.089,.179,.708,.139,0x226676)
    label('ORURO',a,4.874,.179,.586,.085,vino)
    label('FUNDADO   1985',a,4.142,.167,1.887,.176,vino)
    for(let i=0;i<9;i++)box(a+(i-4)*.427,2.146,.143,.047,3.047,.079,0xb66653)
  }
  for(const s of lados){
    const w=(s>0?W-a:a)-b/2, n=7
    for(let j=0;j<n;j++){
      const x=a+s*(b*.5+(j+.5)*w/n)
      for(const y of [3.163,6.765]){
        const ancho=w/n*.69
        if(!detalle){
          for(const k of lados)box(x+k*(ancho/2+.11),y,.06,.2,2.05,.12,recerco)
          box(x,y+.95,.06,ancho+.42,.2,.12,recerco)
          box(x,y-.98,.11,ancho+.62,.19,.22,recerco)
        }
        ventana(g,detalle,x,y,ancho,1.709,cal,'cristal',.061,3)
        if(detalle)rejas(g,x,y,.151,w/n*.714,1.697,0x4d5657)
      }
    }
    // Hendiduras del revoque: la sombra arriba y el canto de abajo al sol.
    if(detalle){
      const l=s>0?a+b/2+.3:0, r=s>0?W:a-b/2-.3
      for(const y of [2.72,3.34,3.96,4.58,5.2]){
        panel((l+r)/2,y,.012,r-l,.02,tinte(g.p.color,.56))
        panel((l+r)/2,y-.018,.012,r-l,.016,tinte(g.p.color,1.05))
      }
    }
  }
}

function arcosMier(g,detalle){
  const {W,H,box,panel,band,arch,round}=g
  const n=7,b=W/n
  if(!detalle){
    band(.631,1.227,.067,0x6a5048)
    for(let i=0;i<10;i++)band(1.411+i*.467,.05,.067,0x9e6a54)
    band(5.911,.316,.983,marfil)
    band(6.994,.155,.917,marfil)
    band(H-.759,.168,.317,marfil)
    band(H-.269,.388,.548,cal)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    const principal=i===3
    const a=principal?.142:1.14
    const h=3.916-a
    if(!detalle){
      panel(x,a+h*.5,.072,b*.637,h,principal?0xb8a183:0xabbab4,principal?'porton':'metal')
      arch(x,3.921,.174,b*.32,.953,.173,cal,0x555547)
      for(const s of lados)box(x+s*(b*.32+.086),a+h/2,.138,.168,h,.191,cal)
      for(const s of lados)box(x+s*(b*.5-.124),10.24,.171,.242,6.832,.346,cal)
      const l=x-b*.5+.181
      box(l,5.49,.405,.411,.497,.71,marfil)
      box(l,5.276,.21,.378,.279,.328,marfil)
    }else{
      rejas(g,x,a+h/2,.211,b*.62,h,0x444846)
      for(let j=0;j<9;j++){
        const y=6.14
        const t=x+(j-4)*b/9
        round(t,y,y+.741,.819,.067,cal,.112,6)
        round(t,y+.226,y+.481,.819,.105,cal,.041,6)
      }
    }
    for(let j=0;j<2;j++)ventana(g,detalle,x,8.199+j*3.335,b*.531,j?1.63:2.679,nogal,'visillo',.059,3)
  }
}

function ornamentar(g,x,b,base,moldura){
  const {line,panel,quad}=g
  const ancho=Math.min(1.391,b*.441)
  quad([x-ancho,base,.161],[x+ancho,base,.161],[x,base+.516,.161],[x,base+.516,.161],g.p.color)
  panel(x,base,.198,2*ancho,.102,moldura)
  for(const s of lados)line(x+s*ancho,base,x,base+.523,.217,.117,moldura)
}

function galerias(g,detalle){
  const {W,H,p,box,panel,band}=g
  const joyeria=p.estilo==='joyerias'
  const n=p.ejes||p.locales.length
  const b=W/n,h=H*.49
  const moldura=joyeria&&p.color!==0xc6644c ? cal : marfil
  const color=p.marco||nogal
  plantaBaja(g,detalle,p.locales,h-.566)
  alero(g,detalle,moldura)
  if(!detalle){
    band(.341,.557,.011,0x8e7f6a)
    for(let i=0;i<6;i++)band(.756+i*(h-.871)/6,.071,.037,moldura)
    band(h,.162,.279,moldura)
    band(h+.174,.08,.181,0xbba087)
    for(let i=0;i<=n;i++){
      const x=.159+i*(W-.318)/n
      box(x,H*.743,.091,.229,H*.481,.164,moldura)
      if(joyeria)box(x,h/2,.05,.209,h,.108,moldura)
    }
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5), ventanita=joyeria&&p.color===0xb7aea2
    const y=ventanita?h+2.11:h+1.614
    const alto=ventanita?1.674:2.626
    ventana(g,detalle,x,y,1.431,alto,color,'visillo',.054,2)
    if(!ventanita)balcon(g,detalle,x,h+.238,1.988,moldura,true,.638)
    if(detalle){
      if(joyeria)ornamentar(g,x,b,h-.623,moldura)
      for(const s of lados)box(x+s*.849,y,.066,.179,alto+.244,.166,moldura)
      box(x,y+alto*.5+.144,.104,1.983,.193,.227,moldura)
      box(x,y+alto*.5+.279,.146,.347,.154,.196,moldura)
      box(x-b/2+.125,H-.716,.154,.323,.314,.312,moldura)
    }
  }
}

function clubMier(g,detalle){
  const {W,H,p,box,band,panel}=g
  if(!detalle) {
    band(.52,1.0,.1,SILLAR|0xa08f70)
    band(1.05,.07,.15,SILLAR|0xb3a283)
    band(4.34,.08,.27,MOLDURA|0xd9d2c0)
    band(4.24,.12,.17,MOLDURA|0xcfc7b4)
    band(H-.151,.414,.355,0x9f4e4a)
  }
  if(p.ochava){
    if(!detalle) {
      panel(W/2,2.306,.032,W*.594,4.217,0x574940,'porton')
      g.frame(W/2,2.194,.182,W*.609,4.272,0xb19a72,.233,.184)
      box(W/2,.16,.381,W*.667,.116,.811,0x776556)
      box(W/2,4.973,.713,W+.261,.637,1.439,0x9c5654)
      panel(W/2,(H+5.167)/2,.042,W*.938,H-5.167,0x233542)
      for(let j=0;j<=6;j++)box(.18+(W-.36)*j/6,(H+5.436)/2,.285,.19,H-4.667,.539,cal)
    }else{
      for(let j=0;j<26;j++)box((j+.5)*W/26,4.936,1.449,.067,.633,.239,0xc5897b)
      for(const i of [1,3,5])box(.18+(W-.36)*i/6,5.112,.813,.241,.867,1.732,cal)
      panel(W/2,4.189,.398,.71,.287,0xa07f59)
      g.label('CLUB ORURO',W/2,4.199,.409,.656,.09,cal)
    }
    return
  }
  const n=11,b=W/n, ocre=MADERA|0xa2702f, claroYeso=MOLDURA|0xe0dac9, hondo=tinte(p.color,.62)
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    const claro=i>0&&i<5||i>6, luna=i===2||i===3||i>6
    const l=x-b*.41, r=x+b*.41, lo=1.1, hi=3.4
    if(!detalle){
      if(luna){
        // Derrame de las jambas y del dintel, que en la sombra queda oscuro.
        g.quad([l-.1,hi+.17,.014],[r+.1,hi+.17,.014],[r,hi,.014],[l,hi,.014],hondo)
        for(const s of lados){const u=s<0?l:r;const q=[[u,lo,.014],[u+s*.1,lo,.014],[u+s*.1,hi+.17,.014],[u,hi,.014]];g.quad(...(s>0?q:[q[1],q[0],q[3],q[2]]),tinte(p.color,s>0?.8:1.12))}
        panel(x,(lo+hi)/2,.025,r-l,hi-lo,0x6a6157,'cristal')
        for(const s of lados)box(x+s*(r-l)/2,(lo+hi)/2,.06,.07,hi-lo+.07,.09,ocre)
        box(x,hi,.06,r-l+.07,.07,.09,ocre)
        box(x,lo+.03,.07,r-l+.07,.08,.12,ocre)
      }
      if(claro)panel(x,6.992,.035,b*.521,3.468,0x9c8062,'cortina')
      const k=x-b*.369
      box(k,7.62,.176,.167,4.83,.35,claroYeso)
      mensula(g,k,.3,4.86,5.42,.48,claroYeso)
      box(k,H-.342,.298,.223,.844,.693,claroYeso)
    }else{
      if(luna)panel(x,(lo+hi)/2-.5,.07,r-l,.04,ocre)
      if(claro){
        for(const s of lados)panel(x+s*b*.257,7.001,.083,.061,3.643,nogal)
        panel(x,7.62,.08,b*.5,.05,nogal)
        box(x,5.181,.127,b*.582,.11,.26,claroYeso)
      }
    }
  }
  if(!detalle){
    const x=5.62*b
    box(x,H/2-.1,.1,.1,H-.3,.1,CHAPA|0x9d6a57)
    for(const y of [1.5,3.7,6,8.4])box(x,y,.08,.17,.05,.15,CHAPA|0x7c5143)
  }
}

// Ménsula con el vientre en bisel, como la de las pilastras del club.
function mensula({quad},x,w,y0,y1,d,c){
  const l=x-w/2,r=x+w/2,m=y0+(y1-y0)*.52
  quad([l,m,d],[r,m,d],[r,y1,d],[l,y1,d],c)
  quad([l,y0,.06],[r,y0,.06],[r,m,d],[l,m,d],tinte(c,.8))
  quad([l,y1,d],[r,y1,d],[r,y1,0],[l,y1,0],c)
  quad([l,y0,.06],[l,m,d],[l,y1,d],[l,y1,0],tinte(c,.95))
  quad([r,m,d],[r,y0,.06],[r,y1,0],[r,y1,d],tinte(c,.95))
}

function farmaciaJose(g,detalle){
  const {W,H,box,band,panel}=g
  plantaBaja(g,detalle)
  const alto=(H-3.493)/5
  if(!detalle){
    box(W*.53,(H+3.412)/2,.309,W*.199,H-3.412,.657,0x2f4351)
    band(H-.071,.192,.702,cal)
  }
  for(let i=0;i<5;i++){
    const y=3.483+alto*i
    for(const [l,r] of [[.014,.426],[.637,.98]]){
      miradorCurvo(g,detalle,l*W,r*W,y,alto,.706,cal,'cortina',.574)
      if(!detalle)box(W*(l+r)/2,y+.307,.736,W*(r-l)-.878,.388,.104,0xab474c)
    }
    if(!detalle)for(let j=-1;j<=1;j++)panel(W*(.53+j*.063),y+alto/2,.653,W*.062,alto-.036,0x9fbacc,'espejo')
  }
}

export const edificiosMier={granRex,comibol,arcosMier,casaReal:galerias,joyerias:galerias,clubMier,farmaciaJose}
