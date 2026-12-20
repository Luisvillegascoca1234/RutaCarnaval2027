// Bolívar, de La Plata a Presidente Montes. Los cuatro edificios se leen
// desde el jardín, de izquierda a derecha. Detalles de la captura de 2015.
import { bcpPlaza } from './bcpPlaza'
const bone=0xfff1d8, white=0xf5f2e9, brass=0xad8354, brown=0x63432e, dark=0x30292b,
  metal=0x424641, green=0x205257, blue=0x214376, red=0xb03539
const sides=[-1,1], tricolor=[0xb82832,0xf4c333,0x187348]
const { PI,cos,sin }=Math

function balcony(g,x,y,w,d,stone,balusters,detail){
  const {box,round,railing}=g
  if(!detail){
    box(x,y,d/2,w,.19,d,stone)
    box(x,y-.13,d*.49,w-.1,.115,d*.967,stone)
    for(const s of sides){
      const a=x+s*(w/2-.252)
      box(a,y-.37,d*.36,.36,.51,d*.72,stone)
      box(a,y-.704,d*.225,.275,.19,d*.45,stone)
      box(a,y-.86,d*.17,.226,.19,d*.34,stone)
      box(a,y+.53,d-.1,.3,.96,.3,stone)
    }
    if(balusters)box(x,y+1,d-.1,w,.142,.327,stone)
    return
  }
  for(const s of sides){
    const a=x+s*(w/2-.252)
    for(let j=-2;j<=2;j++)box(a+j*.054,y-.4,d*.72,.029,.425,.047,white)
    for(let j=0;j<3;j++)box(a,y-.257+j*.072,d*.387,.45,.038,d*.765,stone)
    box(a,y+1.004,d-.1,.367,.127,.359,stone)
    box(a,y+.164,d-.1,.353,.195,.348,stone)
    box(a,y+.88,d/2,.051,.066,d-.16,metal)
    for(let k=.264;k<d-.2;k+=.14)box(a,y+.47,k,.025,.84,.022,metal)
  }
  if(balusters){
    const n=Math.ceil((w-.82)/.229)
    for(let j=0;j<n;j++){
      const a=x+(w-.785)*((j+.5)/n-.5)
      round(a,y+.146,y+.428,d-.11,.077,stone,.05,6)
      round(a,y+.428,y+.661,d-.11,.05,white,.097,6)
      round(a,y+.661,y+.969,d-.11,.097,stone,.056,6)
    }
    box(x,y+.17,d-.1,w,.162,.32,stone)
  }else railing(x,y+.09,d-.082,w-.6,.913,metal,true)
}

function casement(g,x,y,width,h,d,frame,detail,n=2){
  const {panel,box}=g
  if(!detail){
    box(x,y,d-.08,width+.15,h+.15,.166,frame)
    panel(x,y,d+.01,width-.035,h-.048,0xf4f4f3,'cortina')
  }else{
    for(let j=1;j<n;j++)panel(x+width*(j/n-.5),y,d+.027,.061,h,frame)
    for (const t of [-.203,.246,.412])panel(x,y+t*h,d+.03,width,.048,frame)
    for(let j=0;j<n*2;j++)panel(x+width*((j+.5)/(n*2)-.5),y+h*.335,d+.039,.027,h*.338,frame)
  }
}

function relief(g,a,y,d,r,col) {
  const {ring,panel,line}=g
  ring(a,y,d,r*.64,r*.72,r*.25,col)
  panel(a,y,d-.008,r*1.37,1.52*r,col)
  for(const s of sides){
    line(a,y-r*.57,a+s*1.87*r,y+r*.41,d,.083,col)
    ring(a+1.44*r*s,y+r*.223,d+.008,r*.43,r*.411,r*.147,col)
    ring(a+2.02*r*s,y+r*.467,d+.006,r*.217,r*.268,r*.157,col,8)
  }
}

function municipio(g,detail){
  const {p,W,H,box,panel,band,arch,line,round,quad,ring,flag}=g
  const facade=p.plaza==='alcaldia', bevel=p.plaza==='ochava'
  const n=bevel ? 1 : facade ? 7 : 5, step=W/n
  const ochre=0xe9c79b,stone=0xa19889
  if(!detail){
    panel(W/2,H/2,0,W,H,p.color,'cemento')
    band(.705,1.35,.115,stone)
    band(1.364,.166,.213,0x8a857c)
    band(5.72,.21,.301,bone)
    band(5.924,.237,.451,0xf8ddbd)
    band(10.67,.28,.327,bone)
    band(11.044,.51,.473,0xf5e4ce)
    band(11.37,.173,.71,bone)
    band(11.758,.703,.087,ochre)
    band(12.144,.147,.212,bone)
    for(let j=0;j<=n;j++){
      const x=Math.max(.169,Math.min(W-.169,j*step))
      box(x,8.311,.078,.325,4.61,.272,bone)
      box(x,11.789,.11,.348,.638,.204,bone)
    }
    if(bevel){
      round(W/2,1.46,10.8,-.01,.89,ochre,.891,18)
      for(const y of [1.55,5.78,6.07,10.62,11.24]) round(W/2,y-.092,y+.071,-.01,1.035,bone,1.03,18)
      for(const y of [2.2,2.89]){box(W/2,y,.92,.62,.461,.078,0x55544c);panel(W/2,y,.967,.47,.244,0xa99b78)}
      return
    }
  }else{
    if(bevel)return
    for(let j=0;j<31;j++){
      const y=.183+j*.344
      panel(W/2,y,.013,W,.014,0xc2a788)
      if(y<1.31)panel(W/2,y,.124,W,.018,0x807c75)
    }
    for(let x=.14;x<W;x+=.258)box(x,10.763,.39,.158,.198,.217,bone)
    for(const y of [5.499,5.586,6.11,10.484,10.87,11.29])band(y,.056,.447,white)
  }
  for(let j=0;j<n;j++){
    const x=(j+.5)*step, door=facade&&j===3, first=j===0||j===n-1
    const base=door?.179:1.395, radius=door?1.1:1.012, top=4.12
    if(!detail){
      box(x,(base+top)/2,.117,2*radius+.105,top-base,.168,dark)
      panel(x,(top+base)/2,.213,radius*2-.08,top-base,door?0x817966:0xd2c4b3,door?'madera':'visillo')
      arch(x,top,.339,radius,.787,.153,p.color,0x292f2c)
      for(const s of sides)box(x+s*(radius+.071),(base+top)/2,.169,.158,top-base,.339,bone)
      box(x,5.041,.19,.274,.431,.344,bone)
      box(x,8.11,.102,2.08,3.23,.236,bone)
      if(door){
        for(let k=0;k<3;k++)box(x,.158+k*.114,.63-k*.135,2.24,.163,.36,stone)
        panel(x,2.136,.227,.68,3.82,0x201f1e)
        for(const s of sides)panel(x+s*.682,.994,.358,.67,1.08,green)
      }
    }else{
      // Reja verde petróleo con lanzas y calados semicirculares.
      for(let k=-6;k<=6;k++){
        const a=x+radius*k/6.7
        const h=top+.761*Math.sqrt(1-(k/6.7)**2)-base
        panel(a,base+h/2,.377,.032,h,green)
        if(k%2===0)panel(a,top+.114,.395,.047,.188,brass)
        if(Math.abs(k)<6){
          ring(a,top-.22,.392,.061,.117,.016,green,8)
          if(!door)ring(a,base+.28,.395,.056,.113,.016,green,8)
        }
      }
      for(const h of [base+.063,base+.433,2.31,3.732,4.034,4.22])
        box(x,h,.385,radius*1.985,.039,.04,green)
      arch(x,4.045,.401,.291,.32,.036,green,null,10,0)
      for(const s of sides){
        ring(x+s*.194,4.156,.398,.086,.091,.018,green)
        box(x+s*.887,8.16,.229,.112,3.057,.19,white)
      }
      box(x,6.574,.298,2.19,.141,.291,bone)
      box(x,9.699,.207,2.186,.167,.27,white)
      if(!first&&!door)relief(g,x,6.303,.303,.227,white)
      if(first||door)relief(g,x-step*.487,9.728,.34,.224,bone)
    }
    casement(g,x,8.114,1.558,2.793,.311,0x895d3f,detail)
    if(first||door)balcony(g,x,5.989,door?3.36:2.92,1.25,bone,true,detail)
    if(facade&&detail&&(j===1||j===5)){
      const at=(k,t)=>[x-.508+.927*t+(j===1?-1:1)*.81*k,6.788-3.294*k+.257*t*k,.428+.798*k+.27*sin(PI*k)]
      for(let q=0;q<10;q++)for(let f=0;f<3;f++)
        quad(at(q/10,f/3),at(q/10,(f+1)/3),at((q+1)/10,(f+1)/3),at((q+1)/10,f/3),tricolor[f])
    }
    if(door&&detail){
      for(const s of sides){
        box(x+s*.629,8.451,.958,.049,4.665,.049,metal)
        flag(x+s*.629,9.805,1.019,-1.518,1.07,s<0?tricolor:[0x982439])
      }
      for(const a of [-1,1])box(x+a*1.37,2.77,.239,.412,.571,.097,0x50473f)
    }
  }
}

function luzio(g,detail) {
  const {W,H,panel,box,band,frame,grille,quad,label,lamp,r}=g
  const plaster=0xe9e6e0,trim=0xc8c6b8,navy=0x273e73
  if(!detail){
    panel(W/2,H/2,.002,W,H,plaster,'estuco')
    for(let j=0;j<4;j++)panel(W*(j+.5)/4,7.997,.014,W*.25,7.35,j===1?0xd6ccca:0xf3f2ef,'estuco')
    band(4.236,.19,1.133,trim)
    band(11.598,.179,.235,0xcdc5b4)
    for(let j=0;j<8;j++){
      const x=(j+.5)*W/8
      panel(x,3.894,.066,W/8-.091,.522,0xe2dfce,'cristal')
      for (const y of [6.108,9.323]){
        box(x,y,.082,W/8-.085,1.978,.157,0x706a62)
        panel(x,y,.18,W/8-.19,1.839,0xd5d2c3,'visillo')
        box(x,y-1.013,.114,W/8,.124,.355,0xb2aa9a)
      }
    }
    for(const [x,w,id] of [[.063,.114,'celulares'],[.19,.123,'oficina'],[.374,.226,'cristal'],[.622,.247,'botica'],[.846,.169,'libros'],[.962,.062,'porton']]){
      panel(x*W,1.825,.082,w*W,3.378,white,id)
      box((x+w/2)*W,1.88,.04,.138,3.546,.309,plaster)
    }
    panel(W*.374,1.364,.097,W*.224,2.47,0x292728)
    panel(W*.374,2.968,.098,W*.224,.72,0xdcd2c2,'cristal')
    box(W*.625,3.493,.371,W*.25,.933,.713,white)
    box(W*.625,4.164,.59,W*.255,.118,1.36,navy)
    box(W*.85,2.189,.225,W*.183,.284,.294,red)
    return
  }
  for(let j=0;j<8;j++){
    const x=(j+.5)*W/8
    for(const y of [6.108,9.323]){
      frame(x,y,.247,W/8-.215,1.843,trim,.063,.081)
      for(let k=-1;k<=1;k++)panel(x+k*W/32,y,.25,.044,1.827,white)
      for(const f of [.61,-.34])panel(x,y+f,.251,W/8-.133,.04,white)
    }
    panel(x,3.9,.106,.074,.52,trim)
  }
  for(let j=0;j<60;j++){
    const x=r()*W,y=[4.616,7.692,10.88][j%3]+(r()-.5)*.49
    for(let k=0;k<8;k++)panel(x+(r()-.5)*.42,y+(r()-.5)*.151,.023,.046+r()*.159,.018+r()*.053,0xb6aba3)
  }
  for(const side of sides){
    grille(W*(.374+side*.073),1.381,.236,W*.079,2.432,.286,0xa2a699)
    frame(W*(.374+side*.073),1.381,.239,W*.079,2.432,0x898e80,.044)
    panel(W*(.374+side*.079),1.5,.257,.55,.786,white,'afiches')
  }
  for(let j=0;j<10;j++){
    for(let k=0;k<2;k++){
      const x=W*.26+j*.509,d=.23+k*.438
      quad([x,.142,d],[x+.508,.142,d],[x+.508,.142,d+.437],[x,.142,d+.437],(j+k)%2?white:0x4f4c49)
    }
  }
  for(let j=0;j<=6;j++)panel(W*(.261+j*.0373),2.998,.193,.059,.742,trim)
  for(const x of [.12,.17,.216,.549,.61,.669,.84,.891])box(W*x,1.472,.19,.064,2.72,.143,white)
  for(const x of [.51,.63,.75])box(W*x,1.56,.217,.203,2.919,.329,white)
  for(const x of [.55,.689])panel(W*x,2.885,.264,W*.108,.329,0xbebabc,'cortinaMetal')
  for(let j=0;j<5;j++)box(W*.064,2.585+j*.059,.235,W*.123,.048,.082,blue)
  panel(W*.064,3.199,.221,W*.127,.681,0xf3ebdf)
  label('ENTEL',W*.064,3.256,.235,2.285,.282,navy)
  label('TARJETAS',W*.064,3.011,.235,2.119,.112,red)
  panel(W*.374,3.492,.169,W*.227,.317,0xe7e3d5)
  label('EDIF. LUZIO',W*.374,3.492,.183,2.28,.185,0x37484b)
  label('FARMACORP',W*.608,3.472,.739,3.978,.393,navy)
  panel(W*.725,3.486,.738,.648,.659,0x276f92)
  label('24 H',W*.725,3.517,.747,.553,.154,white)
  box(W*.846,1.339,.298,.461,2.191,.16,white)
  for(const [i,ch] of [...'LIBRERÍA'].entries())label(ch,W*.846,2.163-.235*i,.402,.244,.186,i%2?green:red)
  lamp(W*.494,3.74,1.214)
  lamp(W*.978,3.74,1.194)
}

function palais(g,detail) {
  const {W,H,box,panel,arch,band,round,quad,label,railing,ring}=g
  const salmon=0xe6a278, pink=0xda9687, cornice=0xf3debf,shutter=0x655047
  const b=W/5
  if(!detail){
    panel(W/2,H/2,.001,W,H,salmon,'cemento')
    for(let k=0;k<5;k++){
      const a=(.5+k)*b
      box(a,7.815,.122,b-.018,14.95,.259,salmon)
      box(a,2.394,.226,1.77,3.161,.143,dark)
      panel(a,2.392,.31,1.65,3.132,shutter,'cortinaMetal')
      arch(a,3.96,.478,.878,.864,.162,cornice,0x4e362d)
      const depth=.418+.68*(1-Math.abs(2-k)*.5)
      box(a,9.813,depth*.5,b,9.06,depth,salmon)
      for(const y of [5.36,5.64,9.41,13.945,14.248,14.77])
        box(a,y,depth/2+.154,b+.036,y===5.64?.24:.149,depth+.387,cornice)
      box(a,9.972,depth/2+.609,b+.021,.235,depth+1.226,cornice)
      box(a,14.581,depth/2+.204,b+.02,.251,depth+.523,white)
    }
    for(let i=0;i<5;i++)box(W/2,.175+i*.154,.693-.128*i,W-.99,.179,1.536-.26*i,0x998779)
    arch(W/2,14.776,1.625,1.726,1.251,.245,cornice,0xe6b283)
    arch(W/2,14.778,1.728,1.865,1.386,.095,white)
  }
  for(let i=0;i<=5;i++){
    const x=i*b
    for(const s of sides){
      if((!i&&s<0)||(i===5&&s>0)) continue
      const a=x+s*.27,d=i===0||i===5?.609:.994
      if(!detail){
        box(a,.632,d,.531,1.236,.657,0x968677)
        round(a,1.153,4.777,d,.213,pink,.185,12)
        box(a,4.918,d,.529,.264,.548,cornice)
        box(a,5.124,d,.597,.165,.606,white)
      }else{
        for(const y of [1.158,1.249,4.526,4.619,4.756])
          round(a,y,y+.082,d,.253,white,.243,12)
        relief(g,a,4.887,d+.288,.118,bone)
      }
    }
    if(i===5)continue
    const a=x+b*.5,depth=.418+.68*(1-Math.abs(2-i)*.5)
    for(const y of [7.402,11.842]){
      casement(g,a,y,1.369,2.389,depth+.069,brown,detail,3)
      if(!detail){
        for(const s of sides)box(a+s*.998,y,depth+.071,.223,3.903,.221,cornice)
        box(a,y+1.34,depth+.104,1.822,.232,.255,cornice)
      }else{
        for(const s of sides)relief(g,a+s*.968,y+1.287,depth+.243,.128,white)
        box(a,y+1.534,depth+.22,1.98,.122,.251,bone)
      }
    }
    if(!detail)continue
    railing(a,10.098,depth+1.12,b,.828,metal,true)
    for(const s of sides){
      const edge=a+s*b*.5
      box(edge,10.49,depth+.97,.048,.789,.46,metal)
      box(a+s*.94,9.52,depth+.401,.396,.577,.663,cornice)
      relief(g,a+s*.94,9.551,depth+.764,.137,white)
      panel(a+s*.866,2.871,.574,.128,2.079,white)
      for(const y of [2.42,2.83,3.42,3.86])ring(a+s*.846,y,.614,.094,.154,.047,white)
    }
    if(i===0||i===4)continue
    // Los tres medallones cuelgan sobre las puertas, por delante del par de columnas.
    const swag=(j,k)=>[a+1.167*cos(j*PI/20),5.524-(1.034+k)*sin(j*PI/20),1.629-k*.252]
    for(let j=0;j<20;j++)for(let t=0;t<3;t++){
      const q=.101*t
      quad(swag(j,q),swag(j+1,q),swag(j+1,q+.096),swag(j,q+.096),t%2?0xcebcaa:white)
    }
    arch(a,5.432,1.633,.679,.472,.117,bone,0xcbb8a3)
    box(a,5.266,1.579,1.348,.498,.16,0xd4c3b1)
    if(i===2){
      label('PALAIS',a,5.458,1.69,1.047,.184,0x47312a)
      label('CONCERT',a,5.205,1.699,1.107,.167,0x47312a)
      relief(g,a,15.41,1.789,.496,white)
    }else relief(g,a,5.396,1.692,.297,bone)
    for(let j=0;j<11;j++)ring(a-.604+j*.121,5.433+.458*sin(j*PI/10),1.714,.052,.058,.071,bone,7)
  }
  if(detail){
    for(const s of sides){
      const x=W/2+s*5.991
      for(const [j,c] of (s>0?[0x9a2536]:[0xa22639,0xe5b551,0x547d69,0x415784,white,0x9a2536]).entries())
        panel(x+j*.129,10.341,1.774,s>0?.74:.134,5.297,c)
    }
    g.flag(W/2-1,10.947,2.296,2.338,.688,tricolor)
  }
}
// La torre se retranquea respecto al basamento antiguo. Los cilindros tienen
// montantes radiales, antepechos, anillos y una cúpula con sus propios gajos.
function torre(g){
  const {W,box,panel,round,quad,label,ring}=g
  const glass=0x20575c, post=0x183a43, rim=0xe3d9c8
  const cx=W*.422
  box(cx,21.67,-12.05,13.62,19.73,14.17,0xd7d4c6)
  box(cx,31.628,-12.05,13.84,.342,14.47,rim)
  box(cx-4.362,23.1,-6.413,2.751,21.18,5.125,glass)
  for(const x of [cx-5.77,cx-3.02])
    box(x,23.26,-5.792,.412,22.42,5.761,rim)
  for(let j=0;j<6;j++){
    const y=14.45+3.365*j
    panel(cx-4.41,y,-3.824,2.28,3.244,0xf2f5ed,'verde')
    for(const s of sides){
      const x=cx+6.831*s
      for(let i=0;i<5;i++)box(x,y-1.169,-6.024-i*2.642,.082,2.31,2.254,glass)
    }
    box(cx-4.388,y+1.644,-4.633,2.861,.178,1.969,rim)
  }
  function rotunda(a,d,r,lo,h,count){
    const top=lo+h, n=r>2?30:16
    const point=(i,y,R)=>[a+R*sin(i*PI*2/n),y,d+R*cos(i*PI*2/n)]
    for(let j=0;j<count;j++){
      const y=lo+j*h/count
      for(let i=0;i<n;i++){
        const hue=[0x266068,0x2c6c70,0x22555c,0x295f66,0x387879][(i+j)%5]
        quad(point(i,y,r),point(i+1,y,r),point(i+1,y+h/count,r),point(i,y+h/count,r),j===count-1?0x183643:hue)
        quad(point(i,y,r+.021),point(i+.057,y,r+.021),point(i+.057,y+h/count,r+.021),point(i,y+h/count,r+.021),post)
      }
      for(const f of [.016,.16,.864])round(a,y+h/count*f,y+h/count*f+.059,d,r+.035,post,r+.035,n)
    }
    for(const y of [top-.991,top-.16])round(a,y,y+.189,d,r+.24,rim,r+.24,n)
    for(let k=0;k<8;k++){
      const rad=(t)=>r*cos(PI*t/16)
      const height=(t)=>top+1.177*r*sin(PI*t/16)
      round(a,height(k),height(k+1),d,rad(k),k%3?0x347881:0x20616a,rad(k+1),n)
      for(let i=0;i<n;i+=2){
        const p=(a,t)=>point(a,height(t)+.02,rad(t)+.018)
        quad(p(i,k),p(i+.062,k),p(i+.062,k+1),p(i,k+1),post)
      }
    }
    round(a,top+r,top+1.177*r+1.91,d,.039,metal)
  }
  rotunda(cx,-5.411,3.104,12.214,18.26,6)
  rotunda(cx+5.394,-6.867,1.64,12.095,15.391,5)
  for(let j=0;j<3;j++)rotunda(cx+6.411,-9.8-3.62*j,1.58,12.121,15.903,5)
  box(W/2,12.148,-4.606,W,1.373,8.9,0x304249)
  box(W/2,12.86,-4.6,W+.24,.244,9.14,rim)
  box(W/2,13.88,-3.328,W-.061,1.947,5.311,0xa5b6c4)
  box(cx,14.402,-.376,5.017,1.516,.654,0x213b46)
  ring(cx,14.377,.023,.926,.922,.11,rim,24)
  for(const s of sides)for(let j=0;j<3;j++)panel(cx+s*(1.38+.342*j),14.36,.014,.107,.107,bone)
}

function eden(g,detail){
  const {p,W,H,band,panel,box,frame,flag,grille,label}=g
  const entrance=p.plaza==='viva', side=p.plaza==='edenMontes', n=entrance?1:side?6:3
  if(!detail){
    const nx=Math.ceil(W/6.77)
    for(let i=0;i<nx;i++) for(let j=0;j<3;j++)
      panel(W*(i+.5)/nx,H*(j+.5)/3,.001,W/nx,H/3,0xb6c2c0,'piedra')
    band(.619,1.05,.149,0x9d917f)
    band(1.138,.124,.198,0xcbc1b4)
    band(10.119,.253,.412,bone)
    band(10.456,.425,.55,white)
    band(10.777,.164,.717,bone)
    band(11.185,.751,.036,0x374951)
    band(11.638,.169,.416,bone)
    if(!side&&!entrance)torre(g)
    if(entrance){
      band(12.152,1.053,.019,0x3e535b)
      band(12.854,.226,.334,bone)
      g.round(W/2,12.957,14.31,-1.468,1.946,0x839bb3,1.717,18)
      g.round(W/2,14.31,15.789,-1.468,1.717,0x849bb0,.097,18)
    }
  }
  if(detail&&!side&&!entrance){
    label('EDÉN',W*.422,14.376,.085,1.637,.411,0xefceb0)
    label('HOTEL',W*.422,15.509,-.369,2.945,.501,white)
  }
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n,door=entrance||!j
    const width=entrance?2.407:door?1.498:1.914
    const bottom=door?.158:1.136
    if(!detail){
      panel(x,(4.323+bottom)/2,.169,width,4.323-bottom,0xf4f3e9,'verde')
      frame(x,(4.323+bottom)/2,.23,width,4.323-bottom,0xa69270,.065,.191)
      if(!door)panel(x,1.664,.181,width,.962,0x719588)
      if(entrance)box(x,4.948,.299,2.69,.815,.41,0x383733)
    }else{
      for(const y of [4.432,8.929]){
        const b=y<5?width:1.607
        box(x,y,.18,b+.233,.186,.351,bone)
        for(const s of sides) {
          g.ring(x+s*b*.5,y-.091,.375,.136,.152,.069,white)
          box(x+s*b*.526,y-.239,.214,.123,.462,.222,bone)
        }
        relief(g,x,y,.393,.115,white)
      }
      if(entrance){
        label('VIVA',x,4.963,.521,2.097,.482,0xb9ce58)
        grille(x,1.267,.347,width,2.18,.391,0xcbc8b8)
        g.ring(x,2.941,.243,.351,.351,.159,red,24)
        g.ring(x,2.941,.247,.221,.221,.138,0xe8ac38,24)
      }else if(!door){
        for(let k=0;k<3;k++)panel(x,1.913-k*.046,.238,width,.044,tricolor[k])
        label('VIVA',x,1.611,.246,.578,.138,0x1f4642)
      }
      const a=x+.528
      box(a,9.74,.688,.039,2.09,.043,metal,-.465)
      flag(a,10.053,1.052,-1.141,.788,[tricolor,[0x912433],[white,red,blue],[0xbd3635,white]][j%4])
    }
    casement(g,x,7.483,entrance?2.293:1.435,2.676,.187,0x885a39,detail,entrance?3:2)
    balcony(g,x,5.635,Math.min(3.242,W/n-.085),1.163,white,false,detail)
  }
}

function lobby(g,detail) {
  const {W,H,panel,box,round,band,label}=g
  if(detail){
    label('HOTEL EDÉN',W*.54,2.937,1.191,4.598,.365,brass)
    for(let j=0;j<4;j++)box(W*.544+(j-1.5)*.827,1.459,.286,.052,2.588,.089,brass)
    return
  }
  panel(W/2,H/2,0,W,H,0x355b58)
  for(let j=0;j<17;j++){
    const h=H/17
    for(let k=0;k<8;k++)panel(W*(k+.5)/8,(j+.5)*h,.027,W/8-.065,h-.062,0xe0efdf,'verde')
  }
  for(const a of [.27,.762]){
    round(W*a,5.003,H,-.094,1.666,0x2a5b5a,1.68,20)
    for(let i=0;i<17;i++)round(W*a,5.122+1.096*i,5.169+1.096*i,-.094,1.69,0x1f3435,1.69,20)
    round(W*a,4.117,5.12,-.091,.305,bone,1.755,20)
    round(W*a,H-.063,H+.161,-.094,1.846,bone,1.843,20)
  }
  for(const x of [.29,W-.29])box(x,H/2,.199,.572,H,.492,bone)
  band(H,.216,.596,bone)
  box(W*.54,3.176,.551,6.387,.859,1.219,0x29424a)
}

function retorno(g,detail) {
  const {p,W,H,panel,band,box,label,arch}=g
  const library=p.plaza==='biblioteca', bank=p.plaza==='banco'
  if(p.plaza==='reja'){
    if(!detail)panel(W/2,H/2,.012,W,H,0x162423)
    else g.grille(W/2,1.834,.129,W-.084,3.39,.185,0x428981)
    return
  }
  if(!detail){
    panel(W/2,H/2,0,W,H,p.color,'cemento')
    band(.599,1.13,.107,0x96887b)
    band(H-.421,.178,.396,white)
    band(H-.18,.209,.516,bone)
    if(bank)band(3.549,.826,.347,0x2f714f)
  }
  if(library){
    if(detail){
      label('BIBLIOTECA MUNICIPAL',W/2,5.016,.322,W*.63,.275,0x5d503d)
      g.grille(W/2,1.41,1.069,W*.682,2.626,.333,metal)
    }else{
      for(let j=0;j<3;j++){
        const a=W*(j+1)/4
        arch(a,2.977,.244,1.271,1.246,.237,bone,0x635647)
        panel(a,1.552,.067,2.559,2.882,0x735947,'madera')
      }
      band(5.473,.233,.553,bone)
    }
    return
  }
  const n=Math.round(W/3.49)
  for(let j=0;j<n;j++){
    const a=W*(j+.5)/n
    if(!detail)panel(a,1.643,.156,W/n-.59,2.991,white,bank?'verde':'madera')
    else g.frame(a,1.643,.231,W/n-.59,2.991,bone,.119,.208)
    const floors=Math.round((H-3.61)/3.383)
    for(let k=0;k<floors;k++)
      casement(g,a,3.532+(H-3.832)*(k+.5)/floors,W/n*(bank?.842:.491),1.86,.185,brown,detail,3)
  }
  if(detail&&bank)label('BANCO NACIONAL DE BOLIVIA',W/2,3.527,.364,W*.881,.29,white)
}

export function plazaSur(g,detail) {
  switch(g.p.plaza){
    case 'alcaldia':case 'municipio':case 'ochava':return municipio(g,detail)
    case 'luzio':return luzio(g,detail)
    case 'palais':return palais(g,detail)
    case 'viva':case 'eden':case 'edenMontes':return eden(g,detail)
    case 'lobby':return lobby(g,detail)
    case 'bcp':return bcpPlaza(g,detail)
    case 'bcpSide':return
    default:return retorno(g,detail)
  }
}
