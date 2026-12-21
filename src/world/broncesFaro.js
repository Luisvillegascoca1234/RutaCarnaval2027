// Figuras estáticas de las dos peanas. En coordenadas de la pieza,
// el frente mira a +z. El bronce y las aristas más claras comparten
// la misma malla por celda que los muros de la explanada.
const bronce=0x564537, oscuro=0x40372f, patina=0x746149, filo=0x907854
const {cos,sin,PI}=Math, lados=[-1,1]

function molde(g,x,y,z,a,k){
  const punto=(u,h,d)=>[x+k*(u*cos(a)+d*sin(a)),y+k*h,z+k*(d*cos(a)-u*sin(a))]
  const esfera=(u,h,d,r,t,col=bronce)=>g.globo(...punto(u,h,d),r*k,col,t*k)
  const barra=(p,q,b,col=bronce)=>g.viga(punto(...p),punto(...q),b*k,col)
  // Perfil elíptico. Cada hilera permite desplazar el eje respecto
  // de la anterior para marcar la cadera, las rodillas y los hombros.
  function colada(filas,n=9){
    const p=([u,h,d,r,l],i)=>punto(u+r*cos(2*PI*i/n),h,d+l*sin(2*PI*i/n))
    for(let j=1;j<filas.length;j++){
      const f=filas[j-1],t=filas[j]
      for(let i=0;i<n;i++)
        g.paño(p(f,i),p(f,i+1),p(t,i+1),p(t,i),t[5]??bronce)
    }
  }
  function cabeza(u,v,d,boina=false){
    esfera(u,v+.039,d,.059,.096,oscuro)
    colada([[u,v+.085,d+.032,.043,.05],[u,v+.157,d,.091,.107],
      [u,v+.246,d-.008,.098,.108,patina],[u,v+.293,d-.013,.057,.067,oscuro]])
    esfera(u,v+.276,d-.023,.111,.063,oscuro)
    esfera(u+.059,v+.272,d+.019,.052,.04)
    esfera(u,v+.175,d+.105,.018,.032,patina)
    for(const i of lados){
      esfera(u+.092*i,v+.171,d-.011,.015,.028,patina)
      barra([u+.016*i,v+.218,d+.1],[u+.061*i,v+.224,d+.079],.013,oscuro)
    }
    if(boina)esfera(u-.022,v+.28,d,.143,.074,bronce)
  }
  function pierna(u,t,d=0,bota=false){
    const m=(u+t)/2
    colada([[t,.047,d,.072,.103],[t,.12,d,.078,.084,oscuro],[t,.173,d,.064,.074],
      [m,.414,d*.58+.012,.077,.083,patina],[m,.487,d*.48+.029,.081,.092],
      [u,.819,0,.101,.114],[u,.954,0,.108,.127]],7)
    esfera(t,.062,d+.072,.09,.049,oscuro)
    if(bota)for(const h of [.172,.278,.363])
      barra([m-.071,h,d+.034],[m+.068,h+.023,d+.049],.024,patina)
  }
  function tronco(chaqueta){
    colada([[0,.844,0,.188,.143],[0,.899,0,.181,.144,oscuro],[.009,1.014,0,.161,.131],
      [.016,1.176,.004,.198,.148],[.019,1.353,.016,.225,.136,patina],
      [.014,1.408,.003,.171,.115],[.005,1.448,0,.072,.077,oscuro]],12)
    for(const j of lados){
      esfera(.199*j,1.319,.014,.091,.099)
      if(chaqueta)barra([.09*j,1.404,.106],[0,1.165,.165],.038,oscuro)
    }
    barra([0,1.399,.12],[.033,1.104,.149],.03,patina)
  }
  function brazo(i,codo,mano){
    barra([.214*i,1.319,.019],codo,.136)
    esfera(...codo,.081,.087)
    barra(codo,mano,.113,patina)
    esfera(...mano,.067,.078,bronce)
  }
  return {punto,esfera,barra,colada,cabeza,pierna,tronco,brazo}
}

function guitarra(g,{punto,barra}){
  // Caja, boca y seis clavijas. El eje sigue la inclinación del mástil.
  const m=(u,h,d)=>[.879*u-.477*h,1.149+.477*u+.879*h,.324+d]
  const p=(...args)=>punto(...m(...args))
  const caja=[[-.463,.011],[-.458,.105],[-.417,.176],[-.354,.212],[-.263,.219],
    [-.191,.192],[-.139,.144],[-.094,.129],[-.048,.148],[.018,.175],[.084,.169],
    [.133,.143],[.182,.071],[.194,0]]
  const borde=caja.concat(caja.slice(1,-1).reverse().map(([u,h])=>[u,-h]))
  for(let i=0;i<borde.length;i++){
    const l=borde[i],r=borde[(i+1)%borde.length]
    for(const d of [-.154,0])g.paño(p(...l,d),p(...r,d),p(-.109,0,d),p(-.109,0,d),patina)
    g.paño(p(...l,0),p(...l,-.154),p(...r,-.154),p(...r,0),oscuro)
    barra(m(...l,.003),m(...r,.003),.009,filo)
  }
  for(let j=0;j<18;j++){
    const q=k=>p(.072*cos(k*PI/9)-.044,.072*sin(k*PI/9),.012)
    g.paño(q(j),q(j+1),p(-.044,0,.012),p(-.044,0,.012),0x322b22)
  }
  barra(m(.083,0,-.043),m(.634,0,-.043),.094,oscuro)
  barra(m(.627,0,-.031),m(.813,0,-.031),.106,bronce)
  barra(m(-.267,-.082,.02),m(-.267,.082,.02),.027,oscuro)
  for(let i=0;i<3;i++){
    const u=.666+i*.055,h=(i-1)*.021
    barra(m(u,-.084,-.038),m(u,.084,-.038),.02,patina)
    barra(m(-.263,h,.024),m(.783,h,.023),.005,filo)
  }
}

// La estatua de la guitarra y el pie de micrófono a su derecha.
export function cantor(g,x,y,z){
  const pieza=molde(g,x,y,z,1.427,1.714)
  const {cabeza,tronco,pierna,brazo,barra,esfera}=pieza
  pierna(-.081,-.14,-.022)
  pierna(.084,.291,.047)
  tronco(true)
  cabeza(.008,1.427,.02)
  brazo(-1,[-.391,1.291,.227],[-.132,1.212,.372])
  brazo(1,[.372,1.104,.091],[.473,1.391,.289])
  guitarra(g,pieza)
  barra([-.536,.004,.271],[-.536,1.687,.271],.023,oscuro)
  barra([-.711,1.535,.271],[-.133,1.654,.271],.023,oscuro)
  esfera(-.129,1.651,.27,.044,.049,filo)
  for(let j=0;j<3;j++){
    const v=j*.116
    for(let i=0;i<8;i++){
      const p=k=>[-.529+(.267-v)*cos(k*PI/16),v+(.267-v)*sin(k*PI/16),.271]
      barra(p(i),p(i+1),.017)
    }
  }
}

export function pareja(g,x,y,z){
  for(const i of lados){
    const {tronco,pierna,cabeza,brazo,barra,esfera,colada}=molde(g,x+.031*i,y,z-.393*i,1.645+i*1.082,1.718)
    tronco(false)
    cabeza(0,1.423,.011,i<0)
    for(const k of lados)pierna(.095*k,.138*k,.037*k,true)
    if(i<0){
      brazo(-1,[-.348,1.156,.128],[-.157,1.053,.361])
      brazo(1,[.224,1.094,.25],[-.112,1.239,.361])
      barra([-.195,.03,.375],[-.102,1.449,.357],.065,oscuro)
      barra([-.203,.032,.369],[-.183,.435,.368],.104)
      barra([-.097,1.405,.356],[-.079,1.609,.356],.026,patina)
    }else{
      colada([[.019,.147,0,.315,.259],[.017,.226,0,.299,.252,patina],[0,.821,0,.188,.15],[0,.907,0,.173,.147]])
      for(let j=0;j<6;j++){
        const u=.224-.081*j
        barra([u,.187,.262-Math.abs(u)*.405],[u*.51-.064,.811,.156-Math.abs(u)*.164],.022,patina)
      }
      brazo(-1,[-.231,1.059,.178],[.166,1.241,.344])
      brazo(1,[.307,1.143,.207],[.187,1.082,.344])
      barra([.188,0,.356],[.188,1.674,.356],.032,patina)
      esfera(.188,1.682,.356,.123,.135)
      for(const k of lados)barra([.184,1.457,.356],[.188+k*.088,1.457,.356],.048,filo)
    }
  }
}

// Busto de Avaroa sobre la plataforma de las tres vigas cruzadas.
// El cuello de la levita, las solapas y el bigote se leen de perfil.
export function bustoAvaroa(g,x,y,z){
  const k=1.736
  const {colada,cabeza,esfera,barra}=molde(g,x,y-.956*k,z,1.736,k)
  colada([[0,.956,0,.153,.121],[0,1.031,0,.171,.124,oscuro],
    [0,1.289,.015,.263,.145],[0,1.359,.01,.238,.131,patina],
    [0,1.411,0,.142,.119],[0,1.448,0,.079,.082,oscuro]],14)
  cabeza(0,1.426,.011)
  esfera(0,1.508,.076,.061,.049,oscuro)
  for(const i of lados){
    barra([0,1.589,.112],[.057*i,1.568,.108],.018,oscuro)
    barra([.076*i,1.417,.102],[.114*i,1.32,.157],.043,filo)
    barra([.114*i,1.32,.157],[0,1.137,.15],.027,patina)
    barra([.07*i,1.395,.11],[0,1.228,.168],.031,oscuro)
  }
  for(const v of [1.018,1.078,1.138])esfera(0,v,.141,.011,.01,filo)
}
