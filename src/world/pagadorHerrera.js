import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const azul=0x354566,rojo=0xb3332a,cobre=0x854636,marfil=0xe8dbc8

// 1 de Noviembre. El letrero se apoya justo encima de la persiana de
// la ochava. Los retranqueos entre las pilastras continúan por Pagador.
function madcasPagador(g,detalle){
  const {W,H,p,panel,band,box}=g
  const b=W*(p.ochava?.572:.32),ox=W*.538
  const marco=p.marco
  if(!detalle){
    zocalo(g,1.073,0x505352,'cemento')
    box(W/2,(H+3.418)/2,.428,W,H-3.418,.847,cal)
    for(let i=0;i<3;i++)band(3.537+i*3.375,.046,.932,0xa09582)
    band(H-.173,.273,1.073,cal)
    const pilastras=p.ochava?[.054,.951]:[.05,.208,.621,.946]
    for(const f of pilastras)box(W*f,(H+3.642)/2,.926,.151,H-3.867,.137,marco)
  }
  for(let i=0;i<3;i++){
    const y=5.351+3.307*i
    for(const f of p.ochava?[.5]:[.131,.422,.787]){
      const w=f<.15?W*.083:b
      ventana(g,detalle,W*f,y,w,1.885,cobre,'espejo',.882,f<.15?1:3)
      if(!detalle)box(W*f,y-.999,.942,w+.087,.092,.204,marco)
    }
  }
  if(p.ochava){
    vano(g,detalle,W*.5,W*.684,2.753,0xb5b1a2,'cortinaMetal',0xc6c4bc)
    if(!detalle)box(W/2,3.767,.982,2.114,.864,.074,0xf2d99f)
    else{
      g.label('AUTOPARTES',W/2,3.964,1.029,1.736,.213,rojo)
      g.label('MADCAS',W/2,3.651,1.032,1.822,.333,0x38718b)
    }
  }else{
    vano(g,detalle,ox,W*.117,2.768,cobre,'madera',0x915640)
    for(const f of [.318,.815])vano(g,detalle,W*f,W*.252,2.931,0x99988b,'cortinaMetal',0xa7a7a2)
  }
}

function cirugiaPagador(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W*.546
  if(!detalle){
    box(W*.173,(H+3.584)/2,.473,W*.329,H-3.584,.934,cal)
    box(W*.679,(H+6.644)/2,.564,W*.634,H-6.643,1.098,cal)
    for(let i=0;i<3;i++)box(W*.687,6.818+i*3.181,.792,W*.636,.146,.883,marfil)
    box(x,3.602,.44,W*.276,.783,.114,cal)
    for(let i=0;i<4;i++)box(x+(.5-i/3)*W*.291,5.028,.221,.147,3.012,.426,cal)
    for(const f of [.056,.268])panel(W*f,1.508,.123,W*.042,2.682,0xcdd9f3,'afiches')
    panel(W*.871,2.99,.124,W*.189,.347,0xa7b8c3)
  }else{
    label('CENTRO',x,3.819,.508,W*.16,.174,rojo)
    label('CIRUGÍA PLÁSTICA',x,3.584,.509,W*.229,.151,azul)
    label('ZAMY',W*.868,2.989,.148,W*.165,.187,cal)
    // El anuncio circular de la tienda sobresale del pilar, mirando
    // tanto a 1 de Noviembre como a Herrera.
    box(W*.07,3.059,.449,.063,.087,.897,0x625545)
    for(const s of lados){
      const cara=g.plano(W*.07+.047*s,.803+s*.45,W*.07+.047*s,.803-s*.45)
      cara.ring(.45,3.09,.021,.005,.005,.398,cal,16)
      cara.label('3M',.45,3.088,.033,.522,.252,rojo)
    }
    for(let i=0;i<16;i++)panel(W*(.368+i*.0217),1.57,.149,.041,2.817,hierro)
  }
  vano(g,detalle,W*.163,W*.178,2.838,0x777267,'repuestos')
  vano(g,detalle,x,W*.359,2.964,hierro,'cochera',0xdbd8ce)
  vano(g,detalle,W*.871,W*.177,2.782,0x66635d,'repuestos')
  for(let i=0;i<4;i++)ventana(g,detalle,W*.174,5.048+i*3.103,W*.22,1.703,0xb6ab97,'visillo',.974,3)
  for(let i=0;i<3;i++)ventana(g,detalle,W*.683,8.396+i*3.139,W*.612,1.645,0x736050,'visillo',1.147,8)
  ventana(g,detalle,x,5.193,W*.327,2.148,0x716251,'espejo',.058,6)
  ventana(g,detalle,W*.87,5.298,W*.176,1.799,0x746451,'visillo',.087,3)
}

// Obra de Chávez, con los forjados abiertos detrás del antepecho y dos
// paños de distinta profundidad en la losa de la fachada.
function chavezPagador(g,detalle){
  const {W,H,box,panel}=g
  const hormigon=0xa89e85
  if(!detalle){
    for(const f of [.071,.246,.328,.553,.721,.951]){
      const d=f<.5?.359:.786
      box(f*W,(H+3.581)/2,d,.231,H-3.192,.245,hormigon)
    }
    for(let i=0;i<2;i++){
      const y=3.504+3.57*i
      panel(W*.5,y+1.805,.048,W,3.528,0x443b30)
      for(const s of lados)box(W*(.5+s*.494),y+1.828,.442,.091,3.587,.876,0xad6547)
      for(const f of [.246,.752])box(W*f,y+3.546,.527,W*.504,.285,f<.5?.623:1.327,hormigon)
    }
    for(let j=0;j<4;j++)panel(W*(j+.5)/4,4.124,.364,W*.25,1.061,0xdeb69f,'ladrillo')
    box(W/2,3.523,.332,W,.357,.799,hormigon)
    panel(W*.767,3.999,1.003,W*.324,.886,0x346b82)
  }else{
    for(const y of [6.868,H-.294])for(let x=.25;x<W;x+=.627)
      box(x,y,.534,.085,.125,x<W/2?.806:1.267,0x80674a)
    for(const f of [.244,.333,.715])for(const s of lados)box(W*f+.058*s,H+.263,.514,.018,1.032,.022,hierro)
    g.label('CHÁVEZ',W*.767,4.087,1.029,W*.27,.402,cal)
    g.label('REPUESTOS',W*.768,3.743,1.029,W*.253,.141,cal)
    g.label('TOYOTA',W*.77,2.398,.095,W*.167,.175,0xddbb34)
  }
  vano(g,detalle,W*.217,W*.313,2.89,hormigon,'cortinaMetal',0xddd7ce)
  vano(g,detalle,W*.468,W*.091,2.893,0xc4c2ab,'porton',0xe2d9bd)
  vano(g,detalle,W*.768,W*.321,2.893,0x7a7164,'repuestos')
}

function autopartsUniversal(g,detalle){
  const {W,H,panel,label,box}=g
  if(!detalle){
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,H-.433,.022,W*.25,.854,0xd48668,'ladrillo')
    zocalo(g,.879,0xb69e86)
    panel(W*.367,3.273,.063,W*.442,.353,cal)
    panel(W*.367,2.969,.074,W*.445,.269,0xe0cfaa)
    panel(W*.773,3.133,.067,W*.361,.533,0x37322f)
    panel(W*.241,1.869,.054,W*.16,1.779,0xd5d1b9,'cortinaMetal')
    panel(W*.879,1.945,.048,W*.141,1.587,0xdbad4c,'repuestos')
  }else{
    label('AUTOPARTS UNIVERSAL',W*.367,3.283,.087,W*.408,.238,azul)
    label('CORREAS     TOYOTA NISSAN',W*.367,2.969,.095,W*.413,.167,rojo)
    label('REPUESTOS PARA MAQUINARIA PESADA',W*.773,3.252,.096,W*.354,.131,cal)
    label('CATERPILLAR',W*.702,3.017,.097,W*.211,.214,0xf6d07a)
    g.ring(W*.235,1.934,.095,.474,.331,.043,rojo)
    label('TOYOTA',W*.235,1.311,.095,W*.137,.181,rojo)
    for(let i=0;i<6;i++){
      const x=W*(i%2?.337:.579),y=2.429-i*.336
      panel(x,y,.116,.319,.27,i%2?rojo:cal)
      label(['NGK','TOYO','TP','NPR','NIK','KYB'][i],x,y,.136,.262,.117,i%2?cal:rojo)
    }
    for(const y of [.426,.839,1.258])box(W*.685,y,.167,W*.146,.076,.179,0xf0ba37)
    g.grille(W*.879,1.945,.099,W*.142,1.587,.236,hierro)
  }
  vano(g,detalle,W*.083,W*.105,2.748,cobre,'madera',0xa87043)
  vano(g,detalle,W*.456,W*.166,2.602,cobre,'repuestos')
  vano(g,detalle,W*.688,W*.162,2.643,hierro,'repuestos')
}

function estrellasPagador(g,detalle){
  const {W,H,box,panel,quad}=g
  const turquesa=0x39938b,jade=0xa9c79e,oro=0xa47d49
  if(!detalle){
    zocalo(g,.929,0x847b6e,'cemento')
    panel(W*.575,1.974,.029,W*.162,1.934,0x978a73,'cortinaMetal')
    for(const y of [1.544,2.901])g.band(y,.063,.03,0x9e8c68)
  }else{
    garabato(g,W*.71,W*.829,.49,0x735143,.034)
    for(const j of [0,1,2]){
      const x=W*(j===2?.4:.102+j*.112),b=W*.091
      g.frame(x,1.518,.113,b,2.542,turquesa,.067,.052)
      g.arch(x,1.946,.126,b*.437,.427,.054,turquesa,null,12,.038)
      for(let i=0;i<6;i++){
        const t=(i+.5)*Math.PI/6
        g.line(x,1.834,x+.428*b*Math.cos(t),1.934+.436*Math.sin(t),.144,.027,turquesa)
      }
      for(const s of lados)g.line(x,1.832,x+s*b*.391,.312,.145,.066,turquesa)
    }
  }
  vano(g,detalle,W*.157,W*.245,2.851,turquesa,'cochera',0xb17c43)
  vano(g,detalle,W*.402,W*.097,2.841,turquesa,'madera',0xb77b3f)
  vano(g,detalle,W*.792,W*.207,2.619,0x937344,'repuestos')
  for(const [x,b] of [[.159,.318],[.659,.682]]){
    const d=x<.3?.266:.796
    if(!detalle){
      box(W*x,(H+3.333)/2,d/2,W*b,H-3.333,d,jade)
      panel(W*x,H-.477,d+.021,W*b,.527,0x47769e)
    }else for(let i=0;i<Math.round(W*b/.479);i++)
      panel(W*(x-b/2)+.259+i*.479,H-.478,d+.038,.428,.432,0x859d58,'azulejos')
    for(const f of x<.3?[.156]:[.4,.623,.878]){
      const w=W*(f===.623?.237:f<.2?.235:.116)
      ventana(g,detalle,W*f,5.273,w,1.873,0x574c3d,'visillo',d+.041,f<.2||f===.623?5:2)
      if(detalle){
        const n=Math.max(2,Math.round(w/.493))
        panel(W*f,3.937,d+.032,w,.389,0x965951)
        for(let i=0;i<n;i++){
          const u=W*f+((i+.5)/n-.5)*w
          for(let j=0;j<8;j++){
            const a=j*Math.PI/4
            const pt=(t,r)=>[u+r*Math.cos(t),3.932+r*Math.sin(t),d+.048]
            quad(pt(a-.393,.084),pt(a,.189),pt(a+.393,.084),pt(a,0),marfil)
          }
          g.ring(u,3.932,d+.066,.036,.036,.029,oro,6)
        }
      }
    }
  }
}

export function rodimport(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    panel(W*.224,3.235,.127,2.236,.683,azul)
    box(W*.627,H+.749,-.626,.598,1.523,.804,0xb66545)
    box(W*.627,H+1.563,-.626,.713,.161,.916,0xba8e6c)
    panel(W*.63,H+1.281,-.209,.276,.216,hierro)
    for(const x of [.326,.921])for(let i=0;i<3;i++)
      box(W*x+(i-1)*.241,7.243,.556,.124,6.326,.286,cal)
  }else{
    g.label('RODIMPORT',W*.224,3.324,.142,1.97,.257,cal)
    g.label('REPUESTOS',W*.224,3.081,.142,1.846,.146,cal)
    g.grille(W*.856,2.292,.142,.811,.917,.246,0x9c9281)
  }
  vano(g,detalle,W*.224,W*.291,2.661,0x816b52,'cortinaMetal',0xc6c7be)
  vano(g,detalle,W*.564,W*.309,3.056,0x786450,'cortinaMetal',0xc0c0ac)
  ventana(g,detalle,W*.856,2.291,.768,.912,cal,'visillo',.047,1)
}

export const esquinasHerreraPagador={
  madcasPagador,cirugiaPagador,chavezPagador,autopartsUniversal,estrellasPagador,
}

// Del chaflán hacia el norte, la franja amarilla corresponde a San Luis
// y a las dos persianas de Felipe. Fabals ocupa el par de vanos contiguos.
export function persianasSanLuis(g,detalle){
  const {W,panel,box,label}=g
  if(!detalle){
    panel(W*.688,2.197,.028,W*.624,2.658,0xebe1c7)
    panel(W*.246,3.152,.104,W*.184,.653,0xc8523a)
    for(const f of [.068,.461,.551]){
      const b=W*(f===.068?.098:.078)
      panel(f*W,1.925,.081,b,1.833,0xb5a795,'cortinaMetal')
      box(f*W,1.003,.119,b+.038,.096,.192,0xc9bfae)
    }
    panel(W*.693,1.867,.102,W*.157,1.683,cal,'repuestos')
    panel(W*.693,2.685,.116,W*.161,.427,0x8e7b68,'cortinaMetal')
  }else{
    label('AUTOPARTS',W*.246,3.265,.131,W*.165,.155,cal)
    label('SAN LUIS',W*.246,3.059,.132,W*.166,.203,cal)
    label('FELIPE',W*.492,3.196,.085,W*.177,.324,rojo)
    label('AUTOMOTIVOS',W*.703,3.184,.079,W*.225,.319,azul)
    label('FABALS',W*.902,3.191,.081,W*.142,.316,rojo)
    for(const [j,t] of ['REPUESTOS','TOYOTA','ACCESORIOS'].entries()){
      const x=W*[.783,.802,.982][j]
      for(const [k,q] of [...t].entries())label(q,x,2.692-k*(2/t.length),.122,.132,.163,j===1?azul:rojo)
    }
    for(let i=0;i<3;i++)g.ring(W*(.633+.063*i),.591,.103,.213,.144,.035,0x70554b)
    garabato(g,W*.071,W*.154,.926,hierro,.054)
  }
  vano(g,detalle,W*.247,W*.16,2.596,0x8f6a43,'repuestos')
  vano(g,detalle,W*.887,W*.146,2.788,0x8c5b42,'repuestos')
}
