import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { tejado, cajaLuz, colgante, letrasVerticales, guarda } from './potosiCasas'

const amarillo=0xeeb64d,rojo=0xc43036,azul=0x253d77, oro=0xf2c355

function saltena(g,x,y){
  const {quad,line,ring}=g
  const d=.059, borde=0x8e5026
  for(let i=0;i<10;i++){
    const p=k=>[x+.213*Math.cos(k*Math.PI/10),y-.316*Math.sin(k*Math.PI/10),d]
    quad([x,y+.182,d],p(i),p(i+1),[x,y+.182,d],oro)
    ring(x+.212*Math.cos(i*Math.PI/10),y-.305*Math.sin(i*Math.PI/10),d+.008,0,0,.026,0xd39731)
  }
  for(const s of lados){
    line(x+.159*s,y-.168,x+.287*s,y-.032,.087,.039,borde)
    line(x+.088*s,y-.272,x+.116*s,y-.365,.086,.041,borde)
    line(x+.116*s,y-.365,x+.178*s,y-.366,.086,.036,oro)
    ring(x+.065*s,y-.023,.089,0,0,.057,cal)
    ring(x+.074*s,y-.021,.094,0,0,.026,azul)
    ring(x+.276*s,y-.032,.095,0,0,.033,oro)
    line(x,y-.193,x+.089*s,y-.138,.097,.019,borde)
  }
}

function dientes(g,x,y){
  const {panel,ring,line,quad}=g
  panel(x,y,.066,1.542,1.109,0x574942)
  for(let i=-1;i<=1;i++)panel(x,y-.233*i,.069,1.518,.229,[0xa8907f,0x88847b,0x796d68][i+1])
  for(let j=-2;j<=2;j++){
    const u=x+.278*j,v=y+.084+.014*j*j
    ring(u,v,.073,0,0,.156,0xe3dcc4)
    for(const s of lados){
      const d=.086+.003*s
      const r=u+s*.119
      quad([u,v+.071,d],[r,v+.044,d],[u+.085*s,v-.342,d],[u,v-.142,d],0xebe1ca)
      line(r,v+.035,u+.085*s,v-.342,d+.019,.014,0x9f8b76)
    }
    ring(u+.047,v+.053,.112,0,0,.039,0xf8f7ef)
  }
}

function nexoSucre(g,detalle){
  const {W,box,panel,label,ring}=g
  const ancho=W*.409,x=W*.442
  if(!detalle){
    panel(x,2.099,.025,ancho,4.193,0xede6d1,'estuco')
    panel(.826*W,2.099,.026,.35*W,4.193,azul,'estuco')
    panel(x,.414,.032,ancho,.828,0x709ea2,'cemento')
    return
  }
  const texto='CERDEX',colores=[0x597c44,0xc98848,0x2f6c84,0xa5503b,0xd99041,0xb64943]
  for(let i=0;i<6;i++){
    const u=x+ancho*(i-2.5)*.148
    guarda(g,texto[i],u,3.673,.086,ancho*.138,.572,colores[i],hierro)
  }
  label('Centro Radiográfico Dental',x,3.203,.093,ancho*.797,.282,0x274878)
  const t=.601*W
  dientes(g,t,2.153)
  panel(t,1.373,.123,1.339,.297,oro)
  label('Cefalometría',t,1.376,.133,1.213,.102,hierro)
  const a=.288*W
  ring(a,1.355,.066,0,0,.234,0x3a84a2)
  for(const s of lados)ring(a+s*.086,1.411,.083,0,0,.066,cal)
  for(let i=0;i<7;i++)ring(a+.231*Math.cos(i*.492),1.472+.243*Math.sin(i*.492),.092,0,0,.053,0x4689a1)
  colgante(g,x+.741,3.708,.703,.783,azul,(f,u,v,d)=>{
    f.label('CERDEX',u,v+.142,d,.581,.112,cal)
    f.label('DENTAL',u,v-.153,d,.57,.079,0x85d0c2)
  })
  const u=W*.921
  for(const [j,c] of [0xbb3033,0x5a903a,0xe2c738].entries())ring(u-1.067+j*.153,2.38,.091+j*.002,0,0,.252+j*.078,c)
  ring(u,2.253,.116,.725,.728,.027,cal,24)
  label('tigo',u,2.26,.122,1.059,.466,cal)
  for(const s of lados)cajaLuz(g,W*.683+s*.189,1.884,.069)
  garabato(g,W*.678,W*.73,1.319,0x362f4f,.044)
  box(W*.816,1.933,.098,.048,3.523,.068,0x385384)
}

function nenitaPotosi(g,detalle){
  const {W,H,p,box,panel,label}=g
  const bisel=p.ochava,lateral=p.calle==='SUCRE'
  if(!detalle){
    zocalo(g,.412,0xa03937,'cemento')
    g.band(H-.056,.166,.374,0x694d3c)
  }
  if(bisel){
    const x=W*.502
    vano(g,detalle,x,W*.295,2.658,0x754630,'madera',0xd07e66)
    if(!detalle){
      box(W*.497,3.046,.193,W*.507,.473,.358,0x654327)
      panel(W*.497,3.046,.378,W*.488,.443,amarillo)
      return
    }
    label('SNACK NENITA',x,3.032,.388,W*.457,.213,hierro)
    saltena(g,W*.189,3.244)
    saltena(g,W*.854,3.298)
    for(const [u,t,y,h] of [[.224,'SALTEÑAS',1.785,2.086],[.793,'PUKAS',2.123,1.272]]){
      letrasVerticales(g,t,W*u+.017,y-.023,.062,h,.339,hierro)
      letrasVerticales(g,t,W*u,y,.075,h,.323,0xf5c559)
    }
    return
  }
  if(lateral){
    tejado(g,detalle,{d:.453,fondo:4.285,alto:1.33,tono:0xa68169})
    nexoSucre(g,detalle)
    ventana(g,detalle,W*.323,2.334,W*.101,1.132,0x6e4332,'visillo',.045,3)
    vano(g,detalle,W*.476,1.316,2.853,0x635049,'madera',0x8e5441)
    vano(g,detalle,W*.769,1.497,2.796,0x294276,'madera',0x415c9c)
    return
  }
  vanoBajo(g,detalle,W*.418,1.571)
  if(detalle){
    box(W*.819,3.381,.338,.052,.046,.677,0x79523d)
    g.plano(W*.819,.137,W*.819,.858).ring(.363,3.435,.054,0,0,.28,rojo)
  }
}

function vanoBajo(g,detalle,x,b){
  if(!detalle){
    g.panel(x,1.853,.044,b,1.311,0x842d31,'metal')
    g.box(x,1.159,.127,b+.151,.141,.287,0xab3537)
  }else for(let i=-5;i<=5;i++)g.panel(x+i*b/11,1.853,.072,.021,1.334,0x903f3b)
}

function quioscoPotosi(g,detalle){
  const {W,H,box,panel,line}=g
  if(!detalle){
    zocalo(g,.749,0x8c9183,'cemento')
    g.band(H-.103,.113,.374,0x594536)
    box(W*.666,1.394,.057,.341*W,2.518,.055,0x3f3231)
    panel(W*.666,1.428,.099,.317*W,2.421,0xbbb0a5,'abarrotes')
    return
  }
  panel(W*.248,2.002,.073,1.557,1.285,cal,'afiches')
  const a=.387*W,y=3.171
  let x=a,v=y
  for(let i=1;i<=8;i++){
    const t=i*Math.PI/2,q=a+.057*i*Math.cos(t+.74),r=y+.057*i*Math.sin(t+.74)
    line(x,v,q,r,.086,.04,0xd5b66a)
    x=q
    v=r
  }
}

export const snackNenita={nenitaPotosi,quioscoPotosi}
