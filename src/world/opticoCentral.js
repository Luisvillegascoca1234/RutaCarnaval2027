import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { colgante, letrasVerticales } from './potosiCasas'

const azul=0x2a528a, letras=0x354060, rojo=0xb82d32, vino=0x743435
const nogal=0x58382e, gris=0x726862, borde=0xc7b8a3, crema=0xffedc6

function ojo(g,x,y,d,b){
  for(const s of lados){
    const p=i=>[x+b*(2*i/12-1),y+s*b*.497*Math.sin(i*Math.PI/12),d+.013]
    for(let j=0;j<12;j++)g.quad(p(j),p(j+1),[p(j+1)[0],y,d+.012],[p(j)[0],y,d+.012],cal)
  }
  g.ring(x,y,d+.021,0,0,b*.432,letras,20)
  g.ring(x+.049,y+.064,d+.028,.001,.001,.034,cal,10)
}

// Paño de planta alta continuo sobre tres puertas. El letrero a bandera
// queda centrado entre los dos locales, más alto que la caja del óptico.
function opticoCentral(g,detalle){
  const {W,H,panel,band,box,label}=g
  const x=W*.779
  for(const [f,b] of [[.089,.953],[.37,1.783],[.77,1.782]]){
    ventana(g,detalle,W*f,5.353,b,1.367,0x744735,'visillo',.042,b>1?3:2)
    if(!detalle){
      box(W*f,6.163,.074,b+.264,.103,.193,borde)
      g.arch(W*f,6.166,.174,.13,.08,.049,borde,borde,7,.051)
    }
  }
  for(const [f,b] of [[.071,.922],[.318,1.549],[.779,1.661]])
    puertaVieja(g,detalle,W*f,b,2.612,f<.6?0x624c42:nogal,.076)
  if(!detalle){
    g.mosaico(W*.5,1.869,.014,W,3.693,0xf7eee8,'estuco',3.176,1.932)
    panel(W*.237,.536,.028,W*.474,.796,0xb38766,'baldosa')
    panel(W*.737,.503,.031,W*.526,.739,0x694235)
    band(3.952,.101,.162,borde)
    band(6.652,.088,.181,borde)
    band(6.734,.064,.234,cal)
    band(H-.054,.093,.233,borde)
    box(x,3.045,.139,2.692,1.162,.282,rojo)
    return
  }
  box(.174*W,.542,.106,.527,.663,.181,cal)
  g.grille(.174*W,.542,.213,.523,.664,.263,hierro)
  for(const y of [2.049,2.328])panel(.136*W,y,.091,.235,.185,azul)
  label('CENTRO DE DIAGNÓSTICO EN GASTROENTEROLOGÍA',W*.304,3.362,.128,W*.526,.206,azul)
  label('ENDOSCOPIA DIGESTIVA',W*.317,3.067,.122,2.298,.178,azul)
  for(let i=0;i<13;i++)panel(.499*W,2.717-i*.106,.088,.858+.24*Math.sin(i),.026,i%3?0x7b7e8b:0xae7f75)
  for(const [a,y] of [[.169,1.361],[.61,1.523]]){
    ojo(g,W*a,y,.073,.238)
    label('LA ÓPTICA DE SUS OJOS',W*a,y-.316,.095,.979,.072,letras)
  }
  label('LABORATORIO',x-.347,3.472,.296,1.697,.159,cal)
  label('ÓPTICO',x-.188,3.197,.298,.966,.176,cal)
  label('CENTRAL',x,2.914,.302,1.037,.165,cal)
  label('LA ÓPTICA DE SUS OJOS',x+.383,2.617,.309,1.811,.127,cal)
  ojo(g,x+.871,3.214,.305,.347)
  for(let j=0;j<3;j++){
    label('LOC'[j],x-1.135+j*.205,3.307-j*.231,.329,.333,.382,j===1?hierro:letras)
    label('LOC'[j],W*.889+j*.21,2.423-j*.204,.113,.347,.361,j===1?hierro:rojo)
  }
  colgante(g,W*.598,4.484,2.298,.931,rojo,(t,u,y,d)=>{
    t.label('LABORATORIO',u,y+.293,d,1.461,.148,cal)
    t.label('ÓPTICO',u,y+.019,d,1.121,.201,cal)
    t.label('CENTRAL',u,y-.264,d,1.122,.176,cal)
    ojo(t,u+.846,y,d,.229)
    for(const s of lados)t.box(u+s*1.126,y,d,.051,.931,.034,cal)
  })
}

function cartelLupita(g,x,y,d,b){
  g.panel(x,y,d,b,.844,0x7bb9d1)
  g.label('RESTAURANT',x,y+.291,d+.016,b*.939,.133,letras)
  g.panel(x,y+.032,d+.016,b*.376,.317,0xc35135,'gastronomia')
  g.label('LUPITA',x,y-.271,d+.016,b*.811,.166,letras)
}

function laLicorera(g,detalle){
  const {W,H,panel,box,label}=g
  const a=W*.259, b=W*.571, x=W*.777
  for(const [f,w] of [[.078,1.018],[.426,.993],[.768,1.319]])
    puertaVieja(g,detalle,W*f,w,2.536,0x723e32,.065,2)
  if(!detalle){
    zocalo(g,.694,0x733c37,'piedra')
    box(W/2,H-.038,.071,W,.119,.183,borde)
    box(a,1.948,.051,1.179,1.197,.083,nogal)
    box(a,1.202,.107,1.371,.119,.233,borde)
    box(a,3.168,.22,1.396,.867,.137,gris)
    box(W*.428,3.189,.138,1.193,.734,.233,0xb89863)
    return
  }
  box(a,1.937,.114,1.15,.063,.049,0x956044)
  g.frame(a,1.943,.142,1.226,1.207,0x6e473f,.067,.063)
  panel(.209*W,.421,.063,.464,.499,cal)
  g.grille(.209*W,.421,.083,.46,.496,.116,hierro)
  cartelLupita(g,a,3.169,.304,1.359)
  colgante(g,.196*W,3.163,1.211,.804,cal,(t,u,y,d)=>cartelLupita(t,u,y,d,1.199),.373)
  g.ring(.426*W,3.187,.261,.006,.006,.302,letras,21)
  label('BOK2',.426*W,3.208,.27,.749,.18,crema)
  for(const [j,s] of ['DESAYUNOS','CAFÉ','SODAS','TÉS','MATES'].entries()){
    label(s,W*.534,2.431-j*.193,.065,.731,.122,[vino,azul,rojo,gris,azul][j])
    label(s,W*.353,2.411-j*.185,.067,.317,.113,j%2?gris:vino)
  }
  const rotulo=(t,a,y,d,w)=>{
    t.label('TRADICIÓN LICORERA',a+.154,y+.183,d,w*.687,.134,letras)
    t.label('LA',a-w*.392,y+.069,d+.013,w*.219,.281,vino,0,.399)
    t.label('LICORERA',a+.133,y-.08,d+.008,w*.866,.359,letras)
    t.label('LICORERA',a+.127,y-.062,d+.015,w*.827,.305,rojo)
  }
  rotulo(g,W*.689,3.049,.054,W*.309)
  colgante(g,b+.567,4.217,1.672,.804,0xd5d3cb,(t,u,y,d)=>rotulo(t,u,y,d,1.581))
  letrasVerticales(g,'LICORERA',W*.668,1.571,.083,1.987,.161,0xc2933e)
  label('HIELO',x+1.161,3.138,.067,1.139,.304,0x5c89ae)
  label('REDONDO EN BOLSA',x+1.131,2.597,.076,1.192,.118,letras)
  label('POR MAYOR Y MENOR',x+1.121,2.373,.076,1.193,.118,letras)
  garabato(g,.878*W,.963*W,1.054,0x4c454a,.057)
  g.line(.063,3.616,.994*W,3.838,.127,.023,0x5d5257)
}

export const localesDelOptico={opticoCentral,laLicorera}
