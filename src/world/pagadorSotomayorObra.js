import { arcoEsquina } from './esquinaCircular'
import { ventana } from './carpinteria'
import { cal, lados, hierro, vano, garabato } from './potosiNorteCasas'
import { faldon } from './pagadorSotomayorCubiertas'

const cemento=0xaba297, ladrillo=0xba6b51, rosa=0xdbaa9c
const calamina=0xb1b2ab, oscuro=0x5d574f

function bloque(g,a,b,lo,hi,d,c) {
  const n=Math.ceil((b-a)/2.766),w=(b-a)/n
  for(let j=0;j<n;j++)g.panel(a+w*(j+.5),(lo+hi)/2,d,w,hi-lo,c,'ladrillo')
}

// Obra junto a la clínica y edificio de cinco niveles del 4516.
// Las medianeras quedan descubiertas sobre los chalets bajos vecinos.
function medianera(g,alto,pisos){
  const {W,p,plano}=g
  for(const s of lados){
    const pared=s<0?plano(0,-p.fondo,0,0):plano(W,0,W,-p.fondo)
    const pasos=Math.max(2,Math.round(p.fondo/3.594)),principal=pisos===5?4:pisos
    const h=alto/pisos
    for(let i=0;i<principal;i++){
      bloque(pared,0,p.fondo,i*h,(i+1)*h,.011,0xe1baa9)
      pared.panel(p.fondo/2,(i+1)*h-.141,.039,p.fondo,.233,cemento)
    }
    if(principal<pisos)bloque(pared,s<0?0:2.869,s<0?p.fondo-2.869:p.fondo,4*h,alto,.011,0xe1baa9)
    for(let i=0;i<=pasos;i++){
      const v=(p.fondo-.214)*i/pasos+.109
      const altura=(s<0?p.fondo-v:v)<2.82?h*principal:alto
      pared.panel(v,altura/2,.042,.216,altura,cemento)
    }
  }
}

function obraPagadorNorte(g,detalle) {
  const {p,W,H,box,panel,label}=g,cruda=p.cruda
  const pisos=cruda?3:5,h=H/pisos,c=cruda?cemento:0x9d9488
  if(!detalle){
    medianera(g,H,pisos)
    box(W/2,H/2,-p.fondo/2-1.438,W-.054,H,p.fondo-2.876,ladrillo)
    box(W/2,h/2,-1.479,W-.042,h,2.936,0xa89484)
    bloque(g,0,W,.073,h,.011,cruda?0xdbb4a3:0xd0bfad)
    if(!cruda){
      for(let i=0;i<3;i++)panel(W*(i+.5)*.221,h/2,.028,W*.221,h,0xb7b4a6,'piedra')
      panel(W*.431,1.429,.058,1.112,2.647,0x302c2b)
      panel(W*.424,2.298,.072,1.132,.733,0xa49574,'madera')
      panel(W*.166,2.426,.051,2.571,.169,0x63514a)
      panel(W*.613,1.756,.051,1.433,1.974,calamina,'metal')
    }
    for(let j=1;j<pisos;j++){
      const y=j*h,vuelo=!cruda&&j>1?.642:.012
      const b=j===4?W*.673:W,x=j===4?W*.516:W/2
      const a=x-b/2
      box(x,y-.082,-1.521+vuelo/2,b,.214,3.096+vuelo,c)
      box(x,y+.493,vuelo-.067,b,.984,.192,cruda?0xb46a50:c)
      if(cruda)bloque(g,a,a+b,y+.038,y+.981,vuelo+.039,0xe5b099)
      box(x,y+.973,vuelo+.026,b+.042,.067,.283,0xc5b9ab)
      panel(x,y+h*.518,-2.823,b-.017,h-.182,0x6d6559,'cemento')
      const ejes=cruda?[.014,.322,.679,.98]:[.023,.361,.479,.626,.973]
      for(const f of ejes){
        const u=a+b*f,column=cruda||f===.626?.229:.316
        box(u,y+h*.524,vuelo-.117,column,h-.062,.275,f===.626?ladrillo:c)
        if(f===.626)panel(u,y+h*.576,vuelo+.041,column,h*.671,0xeab49d,'ladrillo')
      }
      if(!cruda&&j>1){
        for(const u of [.349,.482])box(a+b*u,y+h*.491,vuelo+.044,b*.091,h,.133,0x858076)
        if(j===2)box(W*.238,y+h*.96,vuelo+.052,.672,h*2.111,.117,0xb9aa95)
      }
      if(j===4){
        box(x,H-.012,-1.713,b+.36,.215,5.107,c)
        box(W*.5,y-.086,-1.132,W,.21,3.523,c)
        for(const s of lados)box(x+s*b/2,y+h*.482,-1.154,.174,h,3.694,c)
      }
    }
    if(cruda){
      box(W/2,H-.108,-1.396,W+.074,.222,3.406,cemento)
      const x=W*.641
      for(const s of lados)box(x+.634*s,H+.529,-2.011,.139,1.167,.149,cemento)
      box(x,H+1.046,-2.092,1.763,.113,1.789,cemento)
      g.round(x,H+1.111,H+2.416,-2.127,.681,0x425257,.647,12)
      g.round(x,H+2.415,H+2.551,-2.127,.676,0x344448,.268,12)
      for(let k=0;k<5;k++)g.round(x,H+1.199+.254*k,H+1.245+.254*k,-2.127,.695,0x2b3b3e,.691,10)
    }
  }
  if(cruda){
    for(const f of [.164,.842])vano(g,detalle,W*f,2.695,2.808,oscuro,'cortinaMetal',0xb2b4b1,.065)
    vano(g,detalle,W*.495,3.154,2.875,0x24754e,'metal',0x46ae66,.064)
    if(!detalle){
      panel(W*.573,1.557,.107,.627,2.714,0x29322c)
      box(W*.536,1.509,.149,.053,2.798,.075,0x3b8d5b)
    }else{
      for(let j=0;j<9;j++){
        const x=W*(.073+.106*j)
        box(x,H-.207,.198,.119,.147,.703,0x76553a)
        for(const s of lados)g.round(x+s*.083,H-.198,H+.518+g.r()*.697,-.113,.014,hierro,.014,5)
      }
      for(let i=0;i<4;i++)panel(W*.5,1.223+i*.206,.132,2.961,.033,0x397a58)
    }
  }else{
    vano(g,detalle,W*.837,3.013,2.817,0x98968c,'metal',0xe0e4dc,.063)
    if(detalle){
      for(const [i,t] of ['NECESITO','MAESTROS','AYUDANTES'].entries())label(t,W*.56,3.891-.215*i,.056,.963,.151,0xd8d6c7)
      label('4516',W*.681,1.878,.104,.571,.352,cal)
      for(let i=0;i<7;i++)box(W*.283+.232*i,.167+.147*g.r(),.134,.302,.19,.187,i%3?0x8c786a:calamina,.241*g.r())
    }
  }
}

function paredCurva(g,detalle){
  const {W,p}=g
  const {punto,pasos}=arcoEsquina(W,p.curva)
  for(let j=0;j<pasos;j++){
    const trozo=g.plano(...punto(j),...punto(j+1))
    const b=trozo.W
    if(!detalle){
      trozo.box(b/2,.384,-.139,b+.023,.768,.256,0x978272)
      trozo.panel(b/2,.472,.009,b,.572,0xbea78e,'piedra')
      trozo.box(b/2,1.352,-.134,b+.019,1.181,.271,j%3?0xb36d5d:0xb97262)
      trozo.box(b/2,1.937,-.137,b+.024,.078,.295,0xad7563)
    }else{
      for(let k=0;k<8;k++){
        trozo.panel(b/2,.763+.148*k,.023,b,.016,0xcda490)
        if((k+j)%2===0)trozo.panel(b/2,.831+.148*k,.024,.019,.149,0xcda490)
      }
      trozo.line(.037,1.95,.072,2.023,.008,.048,0x99b1a8)
      trozo.line(.133,1.936,.103,2.033,.013,.035,0x87958f)
    }
  }
}

function muroSotomayor(g,detalle){
  const {W,H,box,panel,p}=g
  if(p.ochava)return paredCurva(g,detalle)
  const l=3.382,r=W-4.462,m=(l+r)/2
  if(!detalle){
    box(m,H/2,-.128,r-l,H,.261,0xe0b59b)
    box(m,.291,-.135,r-l,.551,.282,0xb38473)
    box(m,H,-.133,r-l+.012,.091,.293,0xb6836b)
    for(const x of [.743,l])box(x,H/2,-.14,x===l?.393:1.485,H,.314,0xe2b6a1)
    box(W-2.231,.949,-.108,4.465,1.902,.232,rosa)
    box(W-2.231,.37,-.126,4.466,.739,.263,0x957a66)
    box(W-2.235,1.921,-.126,4.47,.108,.299,0xba8273)
    for(const x of [r,W-.175])box(x,1.073,-.145,.349,2.149,.377,0xd58772)
    // Vivienda interior y tapia divisoria del chalet orientado a Sotomayor.
    box(W*.218,3.195,-10.274,W*.426,6.354,5.831,0xe1b78a)
    box(W*.219,6.418,-10.234,W*.454,.135,6.427,0x8e928c)
    box(r,1.656,-2.102,.187,3.298,4.135,0xc6b5a6)
    box(W/2,.092,-2.239,W,.084,4.391,0xab917c)
    panel((W+r)/2,1.339,.021,W-r,1.141,0xedb2a8,'ladrillo')
    g.round(6.318,H,7.129,-7.071,.015,hierro,.011,5)
    box(2.314,2.999,-.023,2.11,.232,.264,0x9a6b4d)
  }else{
    garabato(g,3.804,6.228,1.193,0x765450,.043)
    garabato(g,7.931,14.816,1.573,0x514844,.037)
    for(let i=0;i<27;i++)g.line(r+.123+i*.153,1.945,r+.173+i*.153,2.087,.014,.041,0xb3baba)
    for(let i=0;i<10;i++)panel(1.371+.19*i,1.612,.164,.047,2.608,0x6e3d32)
    g.arch(2.293,2.149,.186,.459,.539,.046,hierro,null,10,.048)
  }
  for(let i=0;i<4;i++)ventana(g,detalle,1.31+1.741*i,5.044,1.097,1.489,0x874733,'cortina',-7.315,2)
  vano(g,detalle,2.341,1.913,2.68,hierro,'porton',0xd99877,.062)
  if(!detalle)faldon(g,0,3.269,3.128,.128,1.867,.327,calamina)
}

export const obrasPagadorSotomayor={obraPagadorNorte,muroSotomayor}
