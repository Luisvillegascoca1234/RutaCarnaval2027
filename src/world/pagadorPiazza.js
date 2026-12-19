import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { cal, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { vidrios } from './octubreNortePiezas'

const pino=0x364f48,bronce=0x7e5941,guardapolvo=0xe3bc8b
const rojo=0xab3b36,amarillo=0xe2ac3d,azul=0x2c3c68,celeste=0x64aabb

function persianasSucre(g,detalle){
  const {W,H,panel,band,box,label}=g
  if(!detalle){
    zocalo(g,.692,0x923e30)
    band(H-.143,.141,.371,0x865140)
    band(H-.44,.12,.206,0xc5835f)
    panel(W*.781,1.846,.084,W*.113,1.877,0xd5be9a,'zapatos')
    panel(W*.781,2.797,.115,W*.118,.572,0x877161,'cortinaMetal')
    panel(W*.607,1.573,.031,.621,.987,cal,'afiches')
    box(W*.241,3.315,.131,W*.128,.79,.244,0x873239)
  }else{
    g.frame(W*.781,1.991,.203,W*.113,2.07,bronce)
    for(let i=-1;i<=1;i++)panel(W*.781+i*.399,1.937,.157,.049,1.773,nogal)
    panel(W*.781,2.26,.164,W*.109,.056,bronce)
    banderola(g,W*.965,3.647,'RHINO LACOSTE','oro',false,1.218)
    banderola(g,W*.319,4.524,'entel','negro',false,1.931)
    label('PAGADOR',W*.241,3.305,.267,W*.111,.268,cal)
    garabato(g,W*.512,W*.591,.897,0x7c6751,.082)
    for(const f of [.228,.495])g.grille(W*f,1.533,.202,W*.096,2.707,.205,bronce)
    for(const f of [.054,.339,.931])box(W*f,2.166,.176,.106,4.162,.097,0x785241)
  }
  for(const [f,m] of [[.091,'cortinaMetal'],[.228,'malla'],[.363,'cortinaMetal'],[.495,'cortinaMetal']])
    vano(g,detalle,W*f,W*.093,2.74,nogal,m,0xa8715e)
}

function rejaRadial(g,detalle,x,b,marco){
  const {panel,line,ring}=g
  ventana(g,detalle,x,2.068,b,2.631,marco,'visillo',.064,4)
  if(!detalle)return
  for(let i=-3;i<=3;i++)panel(x+i*b/7,1.682,.186,.026,1.814,marco)
  for(const y of [1.35,2.207,2.397,2.81])panel(x,y,.196,b,.033,marco)
  for(const s of lados)line(x-s*b/2,2.354,x+s*b/2,3.294,.188,.027,marco)
  ring(x,2.824,.211,.096,.092,.021,marco)
}

function piazza(g,detalle){
  const {W,H,band,box,panel,label,ring}=g
  const a=W*.871
  if(!detalle){
    zocalo(g,.461,0x837665)
    band(H-.117,.184,.297,pino)
    band(H-.341,.081,.194,0x859775)
    for(const y of [1.367,1.694,5.113,5.365,6.442,6.655])band(y,.037,.027,pino)
    for(const f of [.271,.601])box(W*f,H/2,.161,.087,H-.215,.076,pino)
    panel(a,3.641,.168,1.931,1.189,cal)
    panel(a,3.584,.173,1.879,.781,rojo)
    box(W*.32,3.419,.239,W*.183,1.183,.442,azul)
    panel(W*.315,2.18,.095,W*.156,1.256,0xb3b098)
    box(W*.269,1.703,.237,.672,1.688,.429,azul)
  }else{
    label('PIAZZA',a,3.591,.193,1.716,.301,cal)
    label('TROFEOS Y MEDALLAS',a,3.303,.194,1.699,.127,cal)
    for(let i=-2;i<=2;i++){
      const x=a+i*.33,y=1.12+(i%2)*.16
      g.quad([x-.067,y,.179],[x+.067,y,.179],[x+.128,y+.427,.178],[x-.128,y+.427,.178],amarillo)
      box(x,y-.054,.163,.041,.152,.057,0xbc9148)
      panel(x,y-.164,.188,.226,.063,0xcf9c51)
      for(const s of lados)ring(x+s*.134,y+.278,.175,.043,.072,.012,amarillo,8)
    }
    for(const [i,c] of [rojo,amarillo,pino].entries()){
      ring(a+.411,2.296,.196+i*.008,0,0,.244-i*.064,c)
      panel(a+.32+i*.093,1.927,.189,.083,.481,c)
    }
    label('BancoSol',W*.32,3.192,.472,W*.151,.456,cal)
    label('MÁS CERCA',W*.366,2.269,.174,.979,.172,pino)
    panel(W*.269,1.747,.458,.559,1.357,0xb8bbd6,'afiches')
    ring(W*.321,3.751,.472,0,0,.153,amarillo)
    for(let j=-2;j<=2;j++){
      const u=j*.503
      g.line(W*.321+.18*Math.sin(u),3.752+.18*Math.cos(u),
        W*.321+.304*Math.sin(u),3.752+.304*Math.cos(u),.476,.062,j%2?rojo:amarillo)
    }
    panel(W*.282,.946,.522,.487,1.468,cal,'afiches')
    ring(W*.093,2.275,.063,0,0,.122,0x9d7b35)
  }
  for(const f of [.071,.184,.313,.429,.544,.672,.765,.876])
    ventana(g,detalle,W*f,5.719,1.958,1.449,pino,'visillo',.044,3)
  for(const f of [.184,.429,.544])rejaRadial(g,detalle,W*f,1.409,pino)
  for(const [f,b,h,m] of [[.061,1.217,2.774,'madera'],[.313,1.229,2.579,'malla'],
    [.672,1.247,2.718,'madera'],[.765,1.581,2.654,'cortinaMetal'],[.871,2.044,2.791,'cristal']])
    vano(g,detalle,W*f,b,h,pino,m,m==='madera'?0x608574:0xd6d1c4)
}

function tiendaLimpieza(g,detalle){
  const {W,H,panel,box,band}=g
  const x=W*.473
  if(!detalle){
    zocalo(g,.638,0xa38e7d)
    band(H-.113,.16,.464,0x835343)
    band(H-.39,.128,.171,0x9b7b5c)
    panel(W*.824,2.256,.018,W*.351,4.163,0xdbc6aa,'estuco')
    for(const f of [.363,.581])panel(W*f,1.349,.219,.673,1.826,cal,'afiches')
    for(let j=0;j<16;j++)box(W*(j+.5)/16,H-.251,.166,.104,.138,.371,0x644326)
  }else{
    for(const f of [.217,.859]){
      const x=W*f
      for(let j=-2;j<=2;j++)panel(x+j*.209,1.878,.181,.033,2.058,0x503f32)
    }
    for(const f of [.372,.569])panel(W*f,1.754,.236,.499,1.389,cal,'abarrotes')
    garabato(g,W*.081,W*.143,1.458,0x978274)
  }
  // El cartel plegado sobresale sobre la vitrina, las dos caras se leen
  // en direcciones opuestas al caminar hacia la Murguía o hacia la Sucre.
  for(const s of lados){
    const a=x+s*1.396
    const paño=s<0?g.plano(a,.131,x,1.154):g.plano(x,1.154,a,.131)
    if(!detalle){
      paño.panel(paño.W/2,3.486,.014,paño.W,1.322,0xdb623e)
      paño.quad([0,2.828,.023],[paño.W,2.828,.023],[paño.W,3.121,.023],[0,3.892,.023],0x519055)
    }else{
      paño.label('CENTRO DE',paño.W*.529,3.959,.038,paño.W*.777,.175,cal)
      paño.label('LIMPIEZA',paño.W*.579,3.714,.038,paño.W*.759,.192,azul)
      for(let j=0;j<3;j++)paño.ring(paño.W*(.203+j*.267),3.164,.066,0,0,.162,[azul,cal,amarillo][j])
    }
  }
  for(const f of [.217,.859]){
    ventana(g,detalle,W*f,1.885,1.162,2.064,nogal,'visillo')
  }
  vano(g,detalle,x,W*.235,2.718,bronce,'abarrotes')
  vano(g,detalle,W*.05,1.225,2.662,nogal,'madera')
  vano(g,detalle,W*.712,1.14,2.517,0x765b47,'madera')
}

function primavera(g,detalle){
  const {W,H,band,box,panel,label}=g,h=(H-3.587)/4
  const damasco=0xca8655
  if(!detalle){
    zocalo(g,3.446,0xce8d5e,'baldosa')
    band(3.378,.463,.527,damasco)
    band(H-.188,.294,.731,damasco)
    for(const f of [.168,.714,.972])box(W*f,H/2+1.692,.26,W*.065,H-3.517,.577,damasco)
    box(W*.647,H/2+1.721,.211,W*.096,H-3.444,.452,damasco)
    for(const f of [.209,.905])box(W*f,H/2+1.815,.242,.166,H-3.286,.513,guardapolvo)
    panel(W*.934,1.533,.181,.333,2.393,cal,'afiches')
  }else{
    label('EDIF.',W*.213,2.129,.151,1.156,.18,bronce)
    label('PRIMAVERA',W*.213,1.822,.151,1.253,.179,nogal)
    banderola(g,W*.954,3.224,'CONSULTORIO DENTAL','verde',false,1.765)
    for(let j=0;j<12;j++)panel(W*.802,.384+j*.197,.194,W*.287,.028,0x938679)
    for(let j=-2;j<=2;j++)panel(W*.802+j*.503,1.518,.182,.029,2.526,0xa89b86)
    for(let j=0;j<4;j++)panel(W*.378,.511+j*.521,.129,W*.14,.076,cal)
  }
  for(const [f,b,m] of [[.093,1.172,'madera'],[.378,1.341,'zapatos'],[.551,1.383,'ropa'],[.802,W*.267,'cristal']])
    vano(g,detalle,W*f,b,2.829,nogal,m)
  for(let i=0;i<4;i++){
    const y=3.557+i*h
    for(const [a,b,d] of [[.015,.149,.622],[.243,.516,1.025],[.516,.635,.456],[.748,.961,.301]]){
      const x=W*(a+b)/2,w=W*(b-a)
      if(!detalle){
        box(x,y+h*.5,d/2,w,h,d,0x493b34)
        box(x,y+.137,d+.03,w,.27,.146,damasco)
        box(x,y+.32,d+.018,w,.077,.135,guardapolvo)
        box(x,y+h-.108,d+.006,w,.168,.098,damasco)
      }
      vidrios(g,detalle,x,y+h*.526,w,h*.817,d+.011,0xb8a694,true,w>1.571?4:2)
    }
  }
}

export function bajosTorreMurguia(g,detalle){
  const {W,p,box,panel,label}=g
  if(!detalle){
    for(const [f,b,m] of p.ochava?[[.248,.344,'malla'],[.68,.497,'ropa']]:
      [[.174,.307,'ropa'],[.405,.107,'cortinaMetal'],[.571,.171,'cristal'],[.806,.274,'ropa']])
      panel(W*f,1.812,.095,W*b,3.377,0xdfd8c9,m)
  }else{
    for(let i=0;i<17;i++)panel(W/2,.331+i*.187,.162,W-.321,.033,0xd3c8b4)
    for(let j=0;j<7;j++)box(W*(.032+j*.156),1.831,.177,.046,3.367,.051,cal)
    for(const f of [.044,.469,.971])box(W*f,1.774,.231,.175,3.327,.394,cal)
    if(p.ochava){
      panel(W*.51,5.187,.784,W*.669,1.016,cal)
      label('ODONTOLOGÍA',W*.522,5.431,.799,W*.471,.223,azul)
      label('INTEGRAL ESPECIALIZADA',W*.517,5.187,.799,W*.522,.147,celeste)
      label('ODONTOPEDIATRÍA Y ESTÉTICA',W*.51,4.882,.799,W*.584,.129,0x347373)
    }else for(let j=0;j<5;j++){
      const x=W*.715+j*.533
      panel(x,1.551,.136,.471,.874,j%2?rojo:0x596d86)
      g.ring(x,2.126,.134,0,0,.151,0xdfc7a6,9)
    }
  }
}

export const alzadosPiazza={persianasSucre,piazza,tiendaLimpieza,primavera}
