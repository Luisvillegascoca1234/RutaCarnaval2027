const gris=0xb0a696,tablon=0x9a7049,hierro=0x584d41,ladrillo=0xda9b7b

// Calamina atada a listones. En la obra grande alternan el óxido, los
// recortes de chapa y una cancela de dos hojas con paso peatonal.
function calamina(g,detalle,a,b,y,colores){
  const {box,panel,r}=g
  const n=Math.ceil((b-a)/.812),l=(b-a)/n
  for(let i=0;i<n;i++){
    const x=a+l*(i+.5), h=y+r()*.138, d=.191+i%2*.011
    const c=colores[i%colores.length]
    if(!detalle){
      panel(x,h/2+.118,d,l+.021,h,c,'metal')
      if(i%4===0)box(x,1.642,.114,.112,3.071+r()*.68,.12,tablon)
    }else{
      for(let j=0;j<6;j++)panel(x+l*((j+.5)/6-.5),h/2+.123,d+.021,.014,h,0x676360)
      for(const s of [1.21,2.308])panel(x,s,.235,.036,.041,0x595348)
      if(i%3)for(let j=0;j<9;j++)panel(x+l*(r()-.5),.395+r()*2.035,.242,.033+r()*.047,.051,0xb5a998)
    }
  }
}

function ladrillos(g,a,b,y,h,d,tono=0xf5e4d6){
  const n=Math.ceil((b-a)/2.591)
  for(let i=0;i<n;i++)g.panel(a+(b-a)*(i+.5)/n,y,d,(b-a)/n,h,tono,'ladrillo')
}

// Segunda mitad de las cuatro losas de la esquina. En este costado las
// dos cajas de escalera se ven por los huecos entre columnas, a medio piso.
export function obraOblitasEste(g,detalle){
  const {W,H,box,panel,frame,r}=g
  const D=13.138,v=3.394,parrilla=[0,.093,.284,.458,.543,.732,.881,.99]
  calamina(g,detalle,0,W*.528,2.591,[0x8a5243,0x786760,0xa6a9a5,0x8c4e42,0x487b77,0x828989])
  calamina(g,detalle,W*.744,W,2.651,[0x90908d,0x775e4e,0x7f7b73])
  if(!detalle){
    box(.636*W,1.701,.164,.216*W,3.165,.092,0xa0332c)
    panel(.636*W,1.711,.219,.215*W,3.101,0x99322e,'cemento')
    panel(W*.788,1.461,.247,1.402,2.69,0xbfaa8a,'madera')
    panel(W*.093,3.042,.236,W*.184,.875,0x918d85,'cortinaMetal')
    for(const x of [.168,.211])panel(W*x,2.987,.213,.865,.823,x===.211?0x3d8179:0xa59c8f,'metal')
    box(W/2,.147,-D/2,W,.219,D,0x98846a)
    box(W-.118,H/2,-D/2,.236,H,D,ladrillo)
    box(W/2,H/2,.121-D,W,H,.237,ladrillo)
    box(W/2,H/2,-D,W-.333,H-.018,.043,0x9e674c)
    for(const [a,b] of [[0,.084],[.467,.534]]){
      const x=(a+b)*W/2, l=(b-a)*W
      for(let j=0;j<4;j++){
        const y=H-(4-j)*v
        const alto=j===0?y+v-.194:v
        for(let k=0;k<18;k++){
          const d=-2.43-(k<9?k:17-k)*.306
          const u=x+l*(k<9?.237:-.237)
          box(u,y+v-alto*(17-k)/18-.08,d,l*.491,.196,.312,0xa69684)
        }
        box(x,y+v-alto/2-.077,-5.928,l,.205,1.551,gris)
        box(x,y+v-alto/2-.074,-.21,l,.353,.464,gris)
      }
    }
    // La medianera de la calle 6 está detrás del primer tramo de escalera.
    for(let j=0;j<4;j++){
      const y=H-(3-j)*v
      const pared=g.plano(W-.248,0,W-.248,-D)
      const fuera=g.plano(W+.002,-D,W+.002,0)
      ladrillos(g,0,W,y-1.74,3.426,.272-D,0xe0b5a1)
      for(const muro of [pared,fuera]){
        ladrillos(muro,0,D,y-1.74,3.417,.006)
        muro.box(D*.5,y-.09,.014,D,.385,.056,gris)
        for(let i=0;i<=3;i++)muro.box(.17+(D-.34)*i/3,y-1.73,.012,.324,3.392,.065,gris)
      }
      const vuelo=j?.729:.051
      box(W/2,y,(vuelo-D)/2,W,.22,D+vuelo,0xd0c7b6)
      for(const [a,b] of [[.08,.466],[.535,1]]){
        const x=(a+b)*W/2,l=(b-a)*W
        box(x,y-.114,vuelo-.117,l,.428,.234,gris)
        box(x,y-.122,-2.653,l-.24,.067,6.239+vuelo,0xe7dfd2)
      }
      for(const k of parrilla)box(k*W,y-.185,-3.594,.349,.442,8.247,gris)
      for(const d of [-2.429,-6.542,-10.716])box(W*.5,y-.213,d,W,.351,.411,0x9c9283)
      if(!j)for(const k of parrilla.slice(1))box(k*W,H*.5,-.17,.43,H,.494,gris)
      for(const k of [.093,.458,.543,.881,.99]){
        const d=-3.914-j*2.579
        box(k*W,H*.5,d,.407,H,.435,0x93897b)
      }
      for(const d of [-.943,-1.86,-2.748,-3.701,-4.626,-5.371])box(W*.5,y-.159,d,W,.093,.077,0x958468)
      for(let i=1;i<12;i++)box(W*i/12,y-.165,-2.507,.088,.075,6.569,0x927f6d)
    }
    ladrillos(g,.72*W,W,2.109,3.652,-.248)
    box(W*.72,1.957,-3.17,.218,3.848,6.302,ladrillo)
    for(const k of [.042,.118,.235,.316,.379]){
      const x=W*k,h=.415+r()*1.407
      box(x,h/2+.26,-2.471,1.318,h,1.317,ladrillo)
      ladrillos(g,x-.66,x+.66,h/2+.26,h,-1.806)
    }
    return
  }
  for(const x of [.528,.636,.744])box(W*x,1.683,.224,.038,3.144,.029,0x782721)
  frame(W*.669,1.317,.242,1.062,2.261,0x882e2b,.024,.02)
  panel(W*.683,1.773,.251,.171,.126,0xd68b2c)
  for(const y of [.299,2.597,3.135])box(W*.636,y,.248,W*.214,.02,.056,0x922e2b)
  for(const y of [.566,1.217,1.888,2.543])for(const k of [-1,1])frame(W*.788+.333*k,y,.297,.515,.54,0x79624b,.047,.061)
  for(const k of parrilla.slice(1)){
    const x=k*W
    for(const m of [-.159,.159])for(const a of [-.16,.16])box(x+m,H+.586,-.174+a,.021,1.288,.027,hierro)
    for(let j=0;j<3;j++)box(x,H+.179+j*.244,-.196,.342,.018,.347,0x77644a)
  }
  for(const [a,b] of [[.003,.456],[.536,.883]]){
    const n=Math.floor((b-a)*W/.461)
    box((a+b)*W/2,H+.061,.684,(b-a)*W,.344,.184,tablon)
    for(let j=0;j<=n;j++){
      const x=(a+(b-a)*j/n)*W
      box(x,H-1.498,.655,.07,3.526,.077,j%2?tablon:0xbfa17d)
      box(x,H-.412,.573,.107,.137,1.152,tablon)
      if(j%3===1)g.line(x,H-3.187,x+.819,H-.468,.721,.061,0xc59f73)
    }
    box((a+b)*W/2,H-.43,.681,(b-a)*W,.136,.154,0xb3936b)
    box((a+b)*W/2,H-1.597,.681,(b-a)*W,.09,.072,tablon)
  }
}

// Huecos a través del espesor del tabique. Los vanos laterales dejan ver
// hasta el revoco y el cielo raso, el central se divide en dos luces.
export function ladrilloOblitas(g,detalle){
  const {W,H,box,round,panel}=g
  const fondo=11.684,paso=(H-3.27)/4
  calamina(g,detalle,0,.76*W,3.028,[0xb0a593,0xb7b0a6,0x8d624e,0xaba69d,0x958877])
  calamina(g,detalle,.76*W,W,3.201,[0x819781,0x67877c])
  if(detalle){
    g.frame(.856*W,1.438,.269,1.303,2.603,0x365d4a,.074,.11)
    panel(.856*W,1.518,.284,.058,.168,0x595341)
    for(const k of [.014,.974])round(k*W,.124,H+.214,.334,.051,0xd0cbc0)
    return
  }
  const tint=0xeee4db
  box(W/2,H/2,-fondo,W,H,.225,0xc6c1b4)
  for(const x of [.012,.333,.673,.99])box(x*W,H/2,-5.082,.216,H,9.922,0xe3d8bf)
  for(const s of [0,1]){
    const p=g.plano(s?W:0,s?0:-fondo,s?W:0,s?-fondo:0)
    p.box(fondo/2,H/2,-.127,fondo,H,.221,0xac664b)
    for(let i=0;i<5;i++){
      const y=H-(4-i)*paso
      ladrillos(p,0,fondo,y-1.68,paso,.031)
      p.band(y-.192,.359,.061,gris)
    }
    for(const k of [.019,.329,.671,.979])p.box(k*fondo,H/2,.046,.282,H,.079,gris)
  }
  for(let j=0;j<=4;j++){
    const y=H-(4-j)*paso
    box(W/2,y-.112,-fondo/2,W,.268,fondo+.48,0xe9dbca)
    box(W/2,y-.172,.089,W,.375,.37,0x8c8579)
    if(j===4)break
    for(const [i,k] of [.172,.499,.837].entries()){
      const x=k*W, w=W*(i===1?.337:.325), luz=i===1?W*.166:W*.242
      const d=i===1?.213:.022, base=i===1?1.23:.968
      const pieza=(a,b,h,t)=>{
        box(a,y+h+t/2,d-.119,b,t,.259,ladrillo)
        ladrillos(g,a-b/2,a+b/2,y+h+t/2,t,d+.014,tint)
      }
      pieza(x,w,.006,base)
      pieza(x,w,2.616,paso-2.988)
      if(i===1)box(x,y+1.946,d-.121,.091,1.419,.299,0xead8c2)
      for(const s of [-1,1])pieza(x+s*(w+luz)/4,(w-luz)/2,base,2.616-base)
      box(x,y+1.467,-7.04,luz+.889,2.942,.243,0xbab6a4)
    }
  }
  round(W*.728,H,H+1.525,-2.765,.714,0x313333,.815,12)
  for(const y of [.28,.534,.79,1.041,1.365])round(W*.728,H+y,H+y+.061,-2.765,.756+.058*y,0x454744)
  round(W*.728,H+1.525,H+1.679,-2.765,.831,0x3c4241,.31)
}
