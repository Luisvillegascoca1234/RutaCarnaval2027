import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const nogal=0x704331,cobre=0xb66d4e

function paredNoviembre(g,detalle){
  const {W,H,band,panel,label}=g
  if(!detalle){
    zocalo(g,.582,0x9f7b72,'cemento')
    band(H-.098,.137,.453,0x817362)
    band(H-.342,.072,.088,0xb39e7e)
    for(let k=0;k<4;k++)panel(W*(k+.5)/4,2.014,.018,W*.25,2.813,k%2?0xbfac8e:0xc8b899,'cemento')
    panel(W*.831,1.847,.031,W*.324,2.663,0xbc978a,'cemento')
  }else{
    const c=0xdec8b2
    label('TUTO',W*.738,2.607,.047,W*.111,.284,c)
    label('PRESIDENTE',W*.746,2.225,.047,W*.142,.196,c)
    garabato(g,W*.646,W*.816,.894,0x936156,.05)
    garabato(g,W*.829,W*.983,.832,0x696b63,.05)
    g.grille(W*.895,2.312,.123,.919,1.115,.253,hierro)
  }
  for(const f of [.158,.532])vano(g,detalle,W*f,1.165,2.776,nogal,'madera',0xac7856)
  ventana(g,detalle,W*.895,2.312,.977,1.127,nogal,'visillo',.057,2)
}

function marquesinaCristo(g,detalle){
  const {W,H,box,panel,line}=g
  const terracota=0xb56548,marmol=0xded2b4,vino=0x673d33,crema=0xf0eadb
  // El salón de la entrada principal da a una escalinata ancha. A
  // cada lado quedan el paño de las vitrinas y la puerta enrejada.
  if(!detalle){
    zocalo(g,.824,0xa4967c)
    panel(W*.277,2.538,.031,W*.547,4.681,0xbda786,'espejo')
    for(let j=0;j<5;j++)box(W*.433,.213+.131*j,.52-j*.093,W*.228,.144,1.024-j*.171,0xb28378)
    box(W*.194,(H+5.047)/2,.612,W*.388,H-5.047,1.214,terracota)
    box(W*.452,(H+5.053)/2,.437,W*.125,H-5.046,.86,0xe5d1b1)
    box(W*.935,(H+4.855)/2,.444,W*.125,H-4.855,.858,crema)
    for(const f of [.012,.108,.208,.302,.424,.545])box(f*W,2.586,.089,.216,4.904,.194,terracota)
    box(W*.276,4.063,.119,W*.555,.176,.19,marmol)
    box(W*.727,2.878,.042,W*.231,3.975,.102,terracota)
    box(W*.926,2.823,.057,W*.116,.561,.099,0x625952)
    g.band(H-.237,.271,1.362,0xe1d7c6)
  }else{
    // Cartel de dos caras sobre el lado norte del acceso.
    const a=W*.578
    box(a,3.686,1.127,.112,1.059,2.285,0x545256)
    for(const s of lados){
      const cara=a+s*.078,giro=-s*Math.PI/2
      g.label('CRISTO VIENE',cara,3.691,1.127+.296*s,1.428,.207,cal,giro)
      g.label('CV',cara,3.756,1.127-.717*s,.488,.322,0x50a7c7,giro)
      g.label('IGLESIA',cara,3.516,1.127-.717*s,.429,.107,cal,giro)
    }
    for(let x=W*.031;x<W*.302;x+=.414)panel(x,2.526,.125,.039,4.407,hierro)
    for(const y of [1.638,2.617,3.516,4.866])panel(W*.27,y,.128,W*.53,.041,hierro)
    for(const f of [.117,.269,.403])box(W*f,5.063,.617,.153,.134,1.234,terracota)
    g.grille(W*.729,2.448,.179,W*.061,3.879,.323,hierro)
    for(let i=0;i<3;i++)box(W*.852,.334+.436*i,.359,.498,.418,.511,0xb4804e)
    garabato(g,W*.519,W*.607,1.081,0x5d6159,.106)
    panel(W*.569,2.187,.079,.438,.645,cal,'afiches')
  }
  for(const f of [.358,.483]){
    if(!detalle){
      panel(W*f,2.236,.073,W*.094,2.902,0x774737,'madera')
      panel(W*f,2.571,.099,W*.083,1.752,0x82665b,'espejo')
    }else{
      for(let i=0;i<4;i++)panel(W*(f+(i-1.5)*.02),2.559,.123,.041,1.816,vino)
      for(const y of [1.958,2.411,3.135])panel(W*f,y,.13,W*.083,.036,vino)
    }
  }
  vano(g,detalle,W*.059,W*.064,3.344,nogal,'malla',0x655245)
  vano(g,detalle,W*.926,W*.114,2.526,0xafa699,'oficina')
  for(let i=0;i<3;i++){
    const x=W*(.652+i*.077)
    if(!detalle){
      panel(x,i===1?2.305:2.749,.115,W*.068,i===1?4.285:3.403,0xaba784,i===1?'malla':'espejo')
      panel(x,3.902,.127,W*.069,.113,crema)
    }else if(i!==1)g.grille(x,2.558,.178,W*.067,2.842,.249,hierro)
  }
  ventana(g,detalle,W*.925,4.127,W*.077,.861,nogal,'visillo',.048,3)
  for(const f of [.039,.19,.342,.498,.866])
    if(!detalle)box(W*f,(H+5.077)/2,.698,W*.02,H-5.075,1.349,terracota)
  for(let i=0;i<3;i++){
    const y=6.559+i*3.123
    for(const f of [.114,.269,.439,.927]){
      const ancho=f>.4?W*.084:W*.115,d=f>.4?.907:1.247
      ventana(g,detalle,W*f,y,ancho,1.791,nogal,'visillo',d,4)
      if(detalle)g.frame(W*f,y,d+.192,ancho+.112,1.927,cobre,.092,.107)
    }
    for(let j=0;j<3;j++){
      const x=W*(.62+j*.08)
      ventana(g,detalle,x,y,W*.068,1.411,nogal,'visillo',.046,3)
      if(detalle)g.frame(x,y,.229,W*.076,1.592,cobre,.117,.163)
    }
  }
  // El pequeño carrito rojo permanece pegado a la pared de los vidrios.
  const x=W*.209,c=0xb62e2c
  if(!detalle){
    box(x,1.152,.457,1.958,1.484,.736,c)
    box(x,1.966,.448,2.144,.118,.874,0x566867,-.091)
    box(x,.746,.463,1.989,.157,.775,0xe8b956)
  }else{
    for(const s of lados){
      g.ring(x+s*.666,.438,.725,.193,.186,.066,hierro)
      box(x+.966*s,1.457,.816,.043,.87,.052,0x504839)
      line(x+.039*s,.64,x+s*.891,.258,.865,.029,0xe4c975)
    }
    g.ring(x,.534,.876,.247,.109,.038,cal)
  }
}

function jhasminPagador(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    panel(W*.296,1.903,.026,W*.581,3.706,0xc5877a)
    panel(W*.802,1.919,.021,W*.382,3.701,0xe5d6bd)
    panel(W*.803,3.195,.119,W*.316,.763,0x4a6394)
    for(const x of [.024,.621,.974])box(x*W,H/2,.092,.123,H,.115,0x9a8c7d)
    for(const y of [3.734,H-.117])g.band(y,.166,.583,0x8c7661)
    for(let i=0;i<3;i++)panel((i+.5)*W/3,(H+3.729)/2,.176,W/3,H-3.726,0xda977c,'ladrillo')
  }else{
    g.label('AUTOMOTIVOS',W*.803,3.319,.132,W*.287,.194,cal)
    g.label('JHASMIN',W*.803,3.057,.135,W*.247,.277,0xb5def2)
    g.label('ES SAN',W*.499,3.187,.059,W*.183,.266,0x42606a)
    box(W*.355,.828,.424,.731,1.251,.063,cal)
    for(let j=0;j<3;j++)for(const k of [-1,0,1])g.ring(W*.355+.211*k,.518+.323*j,.476,.064,.072,.039,hierro,7)
  }
  vano(g,detalle,W*.215,W*.271,2.756,nogal,'repuestos')
  vano(g,detalle,W*.499,W*.125,2.888,nogal,'madera',0xbf8852)
  vano(g,detalle,W*.807,W*.259,2.594,nogal,'cortinaMetal',0x786052)
  for(const x of [.255,.761])ventana(g,detalle,W*x,5.315,W*.393,1.568,nogal,'visillo',.218,5)
}

export const cristoVienePagador={paredNoviembre,marquesinaCristo,jhasminPagador}
