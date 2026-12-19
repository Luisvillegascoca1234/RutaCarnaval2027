import {garabato,cal,nogal,hierro,vano,zocalo,lados} from './potosiNorteCasas'
import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'

function adobeFrenteParque(g,detalle) {
  const {W,H,box,panel,band,p,label}=g
  const uto=p.uto, c=0x60544c
  if(!detalle) {
    for(let j=0;j<4;j++)panel((j+.5)*W/4,H/2,.009,W/4,H,p.color,'estuco')
    band(H-.731,.097,.113,0xb7a48b)
    band(H-.079,.123,.147,0xa48867)
    zocalo(g,.463,0x847361,'piedra',.022)
    for(const f of [.028,uto?.318:.438,.968]){
      const x=W*f
      box(x,H-.344,.099,.361,.746,.202,0xbba890)
      box(x,H+.043,.124,.461,.078,.244,0xb7a083)
    }
    if(uto){
      box(W*.571,H-.28,.112,W*.38,.526,.131,0xc3aa8e)
      panel(W*.412,2.416,.036,.608,.447,0xe4dfca)
    }
  }
  if(uto) {
    vano(g,detalle,W*.139,W*.231,2.65,0x503328,'porton',0x977965)
    vano(g,detalle,W*.341,.948,2.532,0x7c4738,'madera',0xda8476)
    if(detalle) {
      label('UNIVERSIDAD TÉCNICA DE ORURO',W*.571,H-.285,.187,W*.354,.159,0x393f42)
      label('FCAPV · UTO',W*.412,2.524,.073,.553,.093,0x2c4449)
      for(let j=0;j<3;j++)panel(W*.412,2.411-.071*j,.077,.45,.019,0x374d51)
      panel(W*.143,2.224,.115,.361,.475,cal)
      g.ring(W*.143,2.225,.132,.133,.133,.027,0xb52b2d)
      label('E',W*.143,2.228,.14,.116,.169,hierro)
      g.line(W*.143-.117,2.115,W*.143+.117,2.352,.142,.033,0xa93227)
    }
  }
  for(const f of uto?[.564,.871]:[.114,.41,.749,.923]){
    const x=f*W,b=1.339
    ventana(g,detalle,x,1.691,b,1.702,c,'visillo',.071)
    if(detalle){
      rejas(g,x,1.692,.196,b,1.721,c)
      for(const s of lados){
        g.line(x+.596*s,2.494,x,1.711,.188,.026,c)
        g.line(x+.596*s,.883,x,1.711,.188,.026,c)
      }
    }
  }
  if(detalle){
    const tono=uto?0xa88b73:0xae9166
    for(let j=0;j<15;j++) {
      const x=W*(.047+.89*g.r()),y=2.926+g.r()*.859
      panel(x,y,.024,.083+.443*g.r(),.072+.29*g.r(),tono,'estuco')
    }
    if(!uto){
      garabato(g,.182,W*.286,.55,0x869987,.059)
      g.ring(W*.913,2.276,.223,.021,.011,.233,0x234689)
      label('tigo',W*.913,2.292,.231,.429,.121,cal)
      panel(W*.90,1.64,.229,1.039,.618,0xdbd7c4,'afiches')
    }
  }
}

function balconParque(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,3.654,0xe1d6c3,'baldosa')
    for(let j=1;j<10;j++)panel(W/2,.133+j*.397,.04,W,.026,0x847967)
    box(W/2,H-.164,.192,W,.364,.425,0xe0cdb2)
    for(const s of lados)box(W*(.5+s*.484),H-1.328,.123,.254,2.612,.252,0xeee4d0)
    g.band(3.806,.067,.174,0xc0a888)
  }
  for(const [f,b] of [[.224,2.393],[.726,1.757]]){
    vano(g,detalle,W*f,b,2.791,nogal,f>.5?'madera':'porton',0xddae8a,.078)
    ventana(g,detalle,W*f,4.629,b,1.609,nogal,'visillo',.053,4)
    if(detalle)g.grille(W*f,4.629,.192,b+.093,1.656,.221,0x6e4737)
  }
  if(detalle)for(const f of [.083,.494,.57])panel(f*W,2.108,.066,.413,.471,0x93afcb,'afiches')
}

function tapiaBanderaAroma(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,1.116,0x79796f)
    box(W*.442,H-1.263,.048,W*.746,.116,.178,0xb89a79)
    g.band(H-.076,.161,.342,0xad8563)
    for(const f of [.05,.823])box(f*W,H*.496,.014,.173,H,.081,0xc2a47e)
  }else{
    box(W*.283,4.134,.159,.052,2.115,.045,hierro)
    g.flag(W*.283,4.716,.196,.671,1.037,[0xb92a24,0xf7ce3a,0x12835d])
    panel(W*.256,2.465,.046,.381,.467,0x957959)
    garabato(g,W*.742,W*.803,1.378,0x806d55)
    for(let i=0;i<19;i++)panel(W*(.11+g.r()*.81),3.63+g.r()*1.812,.024,.348*g.r(),.632*g.r(),0xb49e82,'estuco')
  }
  for(const f of [.092,.37]){
    ventana(g,detalle,W*f,2.276,1.611,1.205,nogal,'cortina')
    if(detalle)rejas(g,W*f,2.276,.133,1.611,1.203,nogal)
  }
  for(const f of [.222,.522,.907])vano(g,detalle,W*f,1.115,2.621,nogal,'madera',f<.3?0xfac18e:0xb6866b)
}

function tiendaBarrioAroma(g,detalle){
  const {W,H,panel,box,label}=g
  if(!detalle) {
    g.band(.551,.838,.013,0xa83430)
    g.band(1.02,.084,.053,cal)
    g.band(H-.716,.094,.118,0xbfb7a8)
    box(W/2,2.951,.141,W*.749,.499,.269,0xe7d3b2)
  }
  vano(g,detalle,W*.544,W*.596,2.766,0x555d57,'abarrotes')
  if(detalle) {
    rejas(g,W*.544,1.685,.222,W*.594,1.995,0x3d4c46)
    label('TIENDA DE BARRIO',W/2,3.023,.281,W*.688,.144,0x972f2f)
    panel(W/2,2.873,.286,W*.68,.122,0xe3afa1,'abarrotes')
    box(W*.178,1.677,.163,.294,.409,.223,0x796f61)
  }
}

export const fachadasParqueUnion={adobeFrenteParque,balconParque,tapiaBanderaAroma,tiendaBarrioAroma}
