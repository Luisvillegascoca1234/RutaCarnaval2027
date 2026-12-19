import { ventana } from './carpinteria'
import { rotonda } from './esquinaCircular'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'

const vainilla=0xe7d6b2, rosado=0xb66b57, marco=0x8e5830, reja=0x6a302b
const piso=3.929, vuelo=.774

function banderaHuari(g,x){
  const {box,label}=g
  for(const [y,c] of [[6.259,0xe5dac4],[5.777,0x296140]]){
    box(x,y,.877,.149,.507,1.622,c)
    box(x,y+.246,.853,.189,.044,1.757,hierro)
  }
  for(const s of lados){
    const a=x+s*.084, theta=-s*Math.PI/2
    label('HUARI',a,6.243,.868,1.459,.332,0x9a362e,theta)
    label('RESTAURANT',a,5.906,.87,1.278,.139,cal,theta)
    label('ALCATRAZ',a,5.701,.87,1.413,.208,cal,theta)
  }
  box(x,6.554,.265,.072,.624,.827,hierro)
}

function hojaAlta(g,detalle,x,y,b,h,d,chaflan=true,vidrio='cortina'){
  const {panel,box,quad}=g
  const hojas=Math.round(b/.538)
  if(!detalle){
    panel(x,y,d,b+.131,h+.083,0x44372c)
    panel(x,y,d+.019,b,h,0xd1c4b8,vidrio)
    box(x,y-h/2-.068,d+.074,b-(chaflan?.898:0),.127,.226,rosado)
  }else{
    for(let j=0;j<=hojas;j++)box(x-b*.5+b*j/hojas,y,d+.058,.047,h,.064,marco)
    for(const dy of [.5,-.215,-.501])box(x,y+h*dy,d+.062,b,.067,.076,marco)
  }
  if(chaflan&&!detalle)for(const s of lados){
    const a=x+s*(b/2+.071),e=y-h/2-.084
    quad([a,e,d+.108],[a-s*.683,e,d+.108],[a,e+.676,d+.108],[a,e,d+.108],vainilla)
  }
}

function cornisa(g,detalle,a,b,y){
  const {box,panel,quad}=g
  const x=(a+b)/2,B=b-a
  if(!detalle){
    box(x,y-.453,.074,B-.027,.926,.274,vainilla)
    panel(x,y-.436,.226,B-.666,.515,rosado)
    for(const s of lados){
      const u=x+s*(B/2-.334)
      quad([u,y-.693,.226],[u+s*.277,y-.44,.226],[u,y-.178,.226],[u,y-.693,.226],rosado)
    }
  }else{
    for(const u of [a+.129,b-.129])box(u,y-1.021,.093,.183,.301,.293,0xc9b896)
    box(x,y-.84,.15,B,.073,.176,0xd3b590)
  }
}

function planta(g,detalle){
  const {W,band}=g
  if(!detalle){
    zocalo(g,piso-.128,0xaca089,'piedra')
    band(.194,.163,.072,rosado)
    band(piso-.031,.112,.106,rosado)
    band(piso+.052,.062,.079,0xcd9677)
    for(const x of [.071,W-.071])g.box(x,piso/2,.027,.117,piso,.071,0xb39577)
  }
}

function rejilla(g,detalle,x,y,b,h){
  if(!detalle){
    g.panel(x,y,.048,b,h,0xaba888,'oficina')
    g.box(x,y-h/2-.046,.072,b+.163,.089,.141,rosado)
  }else{
    g.frame(x,y,.157,b,h,reja,.059,.093)
    rejas(g,x,y,.147,b,h,reja)
    g.grille(x,y,.157,b*.934,h*.952,b*.566,reja)
  }
}

// El zócalo de piedra y los ventanales de madera siguen el radio de la
// esquina. La última planta pasa por delante con una arista recta.
function giroAlcatraz(g,detalle){
  const {paño,pasos,punto,losa}=rotonda(g)
  const {W,H,quad}=g
  if(!detalle){
    losa(.105,6.778,.006,vainilla)
    losa(.121,.199,.076,rosado)
    losa(piso-.058,.115,.104,rosado)
    losa(4.566,.091,.155,rosado)
    losa(6.568,.091,.217,0xc1aa81)
  }
  for(let i=0;i<pasos;i++){
    const h=paño(i,.022)
    if(!detalle){
      h.panel(h.W/2,2.057,.004,h.W,3.663,0xaca089,'piedra')
      h.panel(h.W/2,2.461,.041,h.W,1.873,0x96987e,'oficina')
      h.panel(h.W/2,5.422,.057,h.W,1.613,0xbdafa2,'cortina')
      if(i%4===0)h.box(.019,5.431,.066,.169,1.911,.168,vainilla)
      if(i%4===0)h.box(.017,2.437,.071,.167,2.214,.192,0xaa9d83)
    }else{
      h.box(.024,5.422,.102,.051,1.639,.075,marco)
      for(const y of [4.618,5.052,6.207])h.box(h.W/2,y,.114,h.W,.064,.071,marco)
      rejas(h,h.W/2,2.458,.142,h.W,1.849,reja)
      for(const y of [1.536,3.349])h.box(h.W/2,y,.143,h.W,.059,.081,reja)
    }
  }
  const [x,z]=punto(0,vuelo),[u,v]=punto(1,vuelo)
  const extremo=[W/2,z+(W*.5-x)*(v-z)/(u-x)]
  for(const [a,b] of [[[x,z],extremo],[extremo,punto(pasos,vuelo)]]){
    const plano=g.plano(...a,...b)
    if(!detalle){
      plano.panel(plano.W/2,8.921,.002,plano.W,H-6.857,vainilla)
      for(const y of [6.863,H])quad([W*.5,y,-1.069],[a[0],y,a[1]],[b[0],y,b[1]],[W*.5,y,-1.069],vainilla)
    }
    hojaAlta(plano,detalle,plano.W*.5,8.686,plano.W*.801,2.012,.046,false)
    cornisa(plano,detalle,0,plano.W,H)
  }
}

function sobrePagador(g,detalle){
  const {W,H,panel,box}=g
  const a=W*.381,b=W*.537,c=W*.723
  if(!detalle){
    box(a/2,9.851,vuelo*.411,a,5.987,.911,vainilla)
    box((W+b)/2,8.93,vuelo*.411,W-b,H-6.868,.911,vainilla)
    box(a/2,12.834,-1.391,a,.154,4.461,vainilla)
    box(a/2,11.813,-1.804,a,1.978,3.634,vainilla)
    const u=(a+b)/2,d=b-a
    box(u,8.756,.071,d,8.276,.229,vainilla)
    g.quad([a,12.895,.185],[b,12.895,.185],[u,13.278,.185],[u,13.278,.185],vainilla)
    panel(u,8.257,.202,d*.854,7.229,0xc2d4d4,'espejo')
    box(u,4.58,.254,d*.413,.119,.229,rosado)
    for(const s of lados){
      box(u+s*d*.186,8.279,.254,.079,7.347,.112,rosado)
      g.line(u+s*d*.187,4.59,u+s*d*.432,5.363,.263,.074,rosado)
    }
    g.arch(u,11.916,.313,d*.174,.406,.079,rosado,0x426776,10,.027)
  }else{
    for(let i=0;i<7;i++)box((a+b)/2,5.257+i, .226,b-a-.26,.028,.028,hierro)
    for(const v of [a-.081,b+.017,c+.147])box(v,5.419,.146,.065,10.641,.064,0x797c76)
  }
  for(const [l,r] of [[0,a*.616],[a*.616,a],[b,c],[c,W]]){
    const x=(l+r)/2,w=r-l,alto=r<=a
    hojaAlta(g,detalle,x,5.457,w*.837,1.646,.034,r!==W)
    hojaAlta(g,detalle,x,8.677,w*.823,2.033,vuelo+.048,r!==W)
    if(alto)hojaAlta(g,detalle,x,11.421,w*.799,1.434,vuelo+.037,false,'verde')
    else cornisa(g.plano(l,vuelo,r,vuelo),detalle,0,w,H)
  }
  for(const [t,w] of [[.143,.236],[.338,.076]])vano(g,detalle,W*t,W*w,3.271,reja,'metal',0x873d38)
  rejilla(g,detalle,(a+b)/2,2.921,(b-a)*.843,.953)
  rejilla(g,detalle,W*.631,2.421,W*.143,1.877)
  rejilla(g,detalle,W*.812,2.421,W*.139,1.877)
  rejilla(g,detalle,W*.943,2.421,W*.081,1.877)
}

function sobreFlores(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    box(W/2,8.926,vuelo*.437,W,H-6.862,.874,vainilla)
    box(W/2,6.815,.296,W,.218,1.004,vainilla)
  }
  for(let i=0;i<3;i++){
    const x=W*(i+.5)/3,w=W/3
    hojaAlta(g,detalle,x,5.428,w*.817,1.599,.026)
    hojaAlta(g,detalle,x,8.693,w*.809,2.022,vuelo+.034)
    const paño=g.plano(x-w/2,vuelo,x+w/2,vuelo)
    cornisa(paño,detalle,0,w,H)
    if(detalle)box(x+w/2-.082,5.467,.104,.067,10.459,.087,0x898681)
  }
  const x=W*.203
  if(!detalle){
    box(x,1.825,.069,2.126,3.381,.122,reja)
    panel(x,1.779,.136,1.833,3.147,0x241d19)
    box(x,.187,.179,2.047,.155,.399,0xa6a299)
    box(x,3.88,.247,1.097,.678,.111,0x292920)
    g.arch(x,4.205,.313,.339,.454,.034,0xd0b688,0x30281f,16,.017)
    panel(W*.061,2.611,.061,W*.088,1.752,0xbc3227)
  }else{
    label('ALCATRAZ',x,3.86,.322,1.003,.202,0xe1c898)
    label('AQUÍ',W*.061,3.17,.076,W*.078,.228,cal)
    panel(W*.061,2.477,.085,W*.068,.835,0xe8a18c,'abarrotes')
    banderaHuari(g,x+.049)
    for(const s of lados)box(x+s*.916,1.795,.219,.141,3.191,.213,nogal)
    box(W*.733,3.81,.177,1.614,.805,.108,0xe3c575)
    label('IMPRENTA',W*.733,4.002,.249,1.519,.216,0x823126)
    label('IMPRESIONES',W*.733,3.671,.249,1.464,.161,hierro)
  }
  for(const f of [.419,.586,.76,.917]){
    if(f===.419||f===.76){
      if(!detalle)panel(W*f,2.514,.079,W*.134,1.892,0xa84c49,'cortinaMetal')
      else g.frame(W*f,2.514,.147,W*.134,1.892,reja)
    }else vano(g,detalle,W*f,W*.127,3.286,reja,'cortinaMetal',0xa84c49)
  }
}

function alcatrazFlores(g,detalle){
  if(g.p.ochava)return giroAlcatraz(g,detalle)
  planta(g,detalle)
  if(g.p.calle==='PAGADOR')sobrePagador(g,detalle)
  else sobreFlores(g,detalle)
}

// La casa contigua tiene pilares verdes que sobresalen de la cornisa y
// terminan a medio muro. Una llanta colgada distingue la puerta del taller.
function agujasFlores(g,detalle){
  const {W,H,box,band,panel}=g
  const verde=0x236660
  if(!detalle){
    band(.437,.643,.051,verde)
    band(H-.951,.081,.169,verde)
    band(H-1.071,.119,.127,0xb09974)
    box(W*.605,H-.381,-.116,W*.67,.669,.187,0xaf6e51)
    panel(W*.341,3.482,.026,1.281,1.336,0x9f917f,'cemento')
    for(let j=0;j<8;j++){
      const x=.111+(W-.222)*j/7
      box(x,H-1.698,.079,.126,3.789,.189,verde)
    }
  }else{
    box(W*.428,3.018,.384,.058,.054,.756,hierro)
    g.ring(W*.428,2.883,.731,.138,.138,.091,0x302f2b,12)
  }
  for(let i=0;i<7;i++)ventana(g,detalle,.111+(W-.222)*(i+.5)/7,H-1.951,(W-.222)/7-.193,1.427,marco,'cortina',.036,2)
  vano(g,detalle,W*.151,W*.252,4.248,0x78413c,'metal',0xa54d41,.054)
  vano(g,detalle,W*.341,W*.088,2.46,nogal,'gastronomia',0xa2abaa,.063)
  for(const [f,b,h] of [[.618,.149,2.555],[.879,.173,1.144]]){
    if(h>2)vano(g,detalle,W*f,W*b,h,verde,'cortinaMetal',0x934938,.064)
    else if(!detalle)panel(W*f,1.98,.076,W*b,h,0x8b4336,'cortinaMetal')
    else g.frame(W*f,1.98,.144,W*b,h,verde)
  }
  ventana(g,detalle,W*.733,1.944,W*.085,1.211,verde,'oficina',.067,2)
}

function ventaFlores(g,detalle){
  const {W,H,panel,label,box,band}=g
  const roja=0xbc3029
  if(!detalle){
    band(.52,.791,.047,roja)
    band(1.103,.166,.053,roja)
    band(H-.056,.079,.125,0x9a7264)
    box(W*.524,2.991,.287,W*.69,.851,.611,roja)
    panel(W*.536,1.363,.134,W*.267,2.313,0x393325)
    panel(W*.536,1.618,.143,W*.241,.87,0x987960,'abarrotes')
    panel(W*.536,.642,.161,W*.265,.931,roja)
    g.ring(W*.814,1.966,.085,.012,.012,.204,roja,14)
  }else{
    label('Coca-Cola',W*.524,2.978,.603,W*.631,.486,cal)
    label('Coca-Cola',W*.815,1.967,.089,.411,.089,cal)
    for(let j=0;j<3;j++){
      const x=(.467+j*.063)*W
      box(x,.648,.176,.143,.541,.046,0x7e3429)
      panel(x,.678,.204,.139,.163,cal)
    }
  }
}

export const casasAlcatraz={alcatrazFlores,agujasFlores,ventaFlores}
