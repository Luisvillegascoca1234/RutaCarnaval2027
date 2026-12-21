import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { rotonda } from './esquinaCircular'
import { cal, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { cajaLuz, chapas, tejado } from './potosiCasas'
import { lajas, prohibido } from './rodriguezPiezas'

const piedra = [0xcbad8d, 0xb89978, 0xbf925c, 0xcbb38b, 0xc69865, 0xb79467]
const cedro = 0x714331, vino = 0x6a283a, faja = 0xb89482

// Las tres caras del almacén comparten el antepecho rosado. La esquina
// tiene dos paños azules de suelo a techo y no una ventana por planta.
function licoreriaRodriguez(g, detalle) {
  const { W, H, p, panel, box, band, label } = g
  const lateral = p.laPaz
  if (!detalle) {
    zocalo(g, .69, 0xb19a87)
    box(W/2, 6.97, .25, W, H - 3.29, .5, lateral ? 0xece4d9 : p.color)
    for (const h of [3.44, 6.84, 9.89]) band(h, .427, .554, faja)
    band(H-.036, .116, .638, 0x71584b)
  }
  for (const y of [5.15, 8.37]) {
    if (p.ochava) {
      vidrios(g,detalle,W/2,y,W,2.77,.568,0x91d1ed,false,5,0x3d5a68)
      if (detalle) panel(W/2,y-.69,.62,W,.033,0x475259)
    } else {
      const n = lateral ? 1 : 2
      for (let j=0; j<n; j++) {
        const x = W * (lateral ? .432 : j ? .788 : .208)
        const b = lateral ? W*.469 : W*(j ? .317 : .25)
        vidrios(g,detalle,x,y,b,1.765,.543,0xb4deeb,false,4,0x695b50)
        if (!detalle) box(x,y-.944,.642,b+.109,.112,.229,0xb99880)
      }
    }
  }
  if (p.ochava) {
    const x = W*.452
    if (!detalle) {
      panel(W/2,1.78,.037,W,3.16,0x184737)
      panel(x,1.492,.059,W*.466,2.751,0x453d39,'abarrotes')
      panel(x+W*.364,1.81,.063,W*.27,2.786,0x142f47)
      g.frame(x,1.506,.184,W*.466,2.756,0x248550,.139,.193)
    } else {
      g.ring(W*.836,2.293,.088,0,0,.423,cal,20)
      g.ring(W*.836,2.294,.093,0,0,.387,0x255780,20)
      g.arch(W*.836,2.311,.1,.374,.368,.013,cal,0xbb3031,12,.005)
      label('pepsi',W*.838,1.641,.088,W*.257,.261,cal)
      panel(x-.753,1.256,.083,.466,1.779,0xe7d6b7,'afiches')
      label('ABUELO',x,3.036,.193,1.458,.146,cal)
    }
  } else if (lateral) {
    vano(g,detalle,W*.361,2.71,2.785,hierro,'afiches',0xfff5e9)
    if (detalle) {
      for (let j=0; j<4; j++) {
        panel(W*.636,1.024+j*.536,.054,1.297,.497,vino)
        label('ABUELO',W*.636,1.044+j*.536,.065,1.172,.191,cal)
      }
      label('entel',W*.844,1.969,.069,1.288,.33,0x285c90)
    }
  } else {
    puertaVieja(g,detalle,W*.451,1.274,2.842,cedro)
    for (const [f,b,y,h] of [[.163,2.215,2.18,1.273],[.791,2.68,1.62,2.847]]) {
      const x = f*W
      if (!detalle) {
        panel(x,y,.053,b,h,0xcbaf89,'abarrotes')
        g.frame(x,y,.146,b,h,0x694431,.123)
      } else rejas(g,x,y,.167,b,h,0x493733)
    }
    if (detalle) {
      panel(W*.16,1.01,.079,2.416,.873,vino)
      label('Ron',W*.16,1.266,.087,.579,.198,cal)
      label('ABUELO',W*.16,.941,.087,2.113,.334,cal)
      cajaLuz(g,W*.325,1.747)
    }
  }
}

// Dos quintas bajas separan la obra y la casa con mirador. Una conserva
// la teja envejecida, la otra tiene calamina y dos accesos de piedra.
function adobeRodriguez(g, detalle) {
  const { W, H, p, panel, box, r } = g
  const marco=0xb99a7d
  tejado(g,detalle,{metal:p.doble?1:0,alto:.953,tono:0x99644b,d:.5})
  if (!detalle) {
    g.mosaico(W/2,H/2,.012,W,H,p.color,'estuco',4.6,4.41)
    zocalo(g,.859,0x97806f,'cemento',.023)
    g.band(.951,.135,.091,0x9d836a)
  } else {
    // Bordes irregulares del revoque perdido y fisuras en el adobe.
    for (let x=.036; x<W-.33;) {
      const b=.168+.375*r(), y=.87+r()**2*.886
      g.quad([x,.903,.03],[x+b,.903,.03],[x+b,y,.03],[x,y+.246*r(),.03],0x9e7d64)
      x+=b*.888
    }
    for (const dx of [.29,.711,.844]) {
      let x=dx*W, y=H-.12
      for (let j=0; j<6; j++) {
        const a=x+.45*(r()-.46), b=y-r()*.253
        g.line(x,y,a,b,.032,.016,0x765c46)
        x=a; y=b
      }
    }
  }
  for (const f of p.doble ? [.128,.643] : [.273,.676]) {
    const x=W*f, alta=p.doble || f<.4, b=alta?1.141:1.467
    const h=alta?2.669:1.149, y=2.793-h/2
    if (alta) vano(g,detalle,x,b,h,cedro,'porton',p.doble?0x875d46:0xab5041,.061)
    else {
      ventana(g,detalle,x,y,b,h,cedro,'cortina',.059,3)
      if (detalle) rejas(g,x,y,.168,b,h,cedro)
    }
    if (!detalle) {
      for (const s of lados) box(x+s*(b/2+.136),y,.087,.272,h+.213,.172,marco)
      box(x,2.99,.083,b+.538,.421,.178,marco)
      box(x,3.228,.134,b+.693,.091,.264,0xe0c7a6)
      box(x,3.302,.155,b+.793,.079,.311,marco)
    } else {
      for (const s of lados) for (let j=0; j<h-.25; j+=.457)
        panel(x+s*(b/2+.143),y+h/2-j,.18,.283,.018,0x886b55)
      for (let j=-2; j<=2; j++) panel(x+.181*j,3.001,.183,.018,.282,0x96785c)
    }
  }
}

function miradorDurazno(g, detalle) {
  const { W, H, panel, box } = g
  const claro=0xf7e1bf, x=W*.823, b=W*.337
  if (!detalle) {
    g.band(3.211,.481,.269,0xe9b383)
    for (let i=1; i<=8; i++) g.band(.347+1.109*i,.047,.037,claro)
    box(.37*W,5.346,.092,.411,6.213,.192,0xd59c6c)
    panel(W*.329,1,.049,W*.648,1.771,0x977653)
    panel(W*.628,H/2,.072,.574,H,0x967653)
  } else {
    lajas(g,.038,W*.651,.124,1.748,.055,piedra)
    lajas(g,.628*W-.29,.628*W+.29,1.831,H-1.831,.086,piedra)
    cajaLuz(g,W*.673,1.88,.159)
    prohibido(g,x,2.293,.196)
  }
  vano(g,detalle,.122*W,1.194,2.762,claro,'madera',0xe6d4ba,.073)
  vano(g,detalle,x,b-.342,2.741,claro,'cochera',0xfff3df,.076)
  for (const f of [.277,.451,.559]) {
    ventana(g,detalle,W*f,2.052,.826,1.275,cal,'visillo',.079)
    if (detalle) rejas(g,W*f,2.049,.177,.828,1.279,cal)
  }
  for (const y of [4.663,7.641]) for (const f of [.181,.476]) {
    ventana(g,detalle,W*f,y,2.121,1.698,claro,'visillo',.066,6)
    if (detalle) panel(W*f,y-.29,.158,2.088,.043,claro)
  }
  // Mirador cilíndrico sobre el garaje. Los vidrios siguen la curva.
  const punto = i => [x+b*.682*Math.sin(i*.202), .06+b*.686*(Math.cos(i*.202)-Math.cos(.808))]
  for (let i=-4; i<4; i++) {
    const t=g.plano(...punto(i),...punto(i+1))
    if (!detalle) {
      t.panel(t.W/2,(H+3.153)/2,0,t.W,H-3.153,0xe6ac74)
      t.band(3.279,.238,.062,claro)
    }
    for (const y of [4.663,7.641]) {
      if (!detalle) {
        t.panel(t.W/2,y,.012,t.W,1.791,0xece4d9,'visillo')
        t.band(y-.987,.167,.14,claro)
        t.band(y+.937,.151,.079,claro)
      } else {
        t.panel(0,y,.046,.066,1.791,claro)
        for (const d of [-.48,.19,.576]) t.panel(t.W/2,y+d,.047,t.W,.041,claro)
      }
    }
    for (const y of [3.165,H]) {
      const pt=j=>{ const [a,d]=punto(j); return [a,y,d] }
      g.quad([x,y,0],pt(i),pt(i+1),[x,y,0],claro)
    }
  }
}

// Las aberturas de obra son huecos reales entre la losa y el fondo,
// visibles de perfil al venir de La Paz.
function losasRodriguez(g, detalle) {
  const { W, H, box, panel } = g
  const hormigon=0xa39b90
  if (!detalle) {
    box(W/2,H/2,-7.13,W,H,6.81,0xb77359)
    box(W/2,H/2,-3.717,W-.34,H,.17,0xe2d5c2)
    for (const s of lados) {
      const x=s<0?0:W
      box(x-s*.102,H/2,-1.858,.203,H,3.694,0xb66343)
      const t=g.plano(x,-10.41,x,-.063)
      t.mosaico(t.W/2,H/2,s*.014,t.W,H,0xf6d4be,'ladrillo',2.49,2.737)
      for (const f of [.072,.461,.961]) t.panel(t.W*f,H/2,s*.039,.244,H,hormigon)
      for (let j=1;j<=6;j++) t.panel(t.W/2,3.168*j,s*.04,t.W,.214,hormigon)
    }
    for (const f of [.021,.503,.979]) box(W*f,9.497,-.396,.369,18.977,.354,0xe2d5c7)
    for (let j=0;j<6;j++) {
      const y=1.563+j*3.168
      for (const f of [.269,.714]) {
        const x=W*f
        box(x,y,-1.68,.151,3.15,3.418,0xe8ddcf)
        panel(x-.678,y-.167,-3.595,.978,2.633,0x534439)
        panel(x+.767,y+.429,-3.593,1.081,.488,0x554b41)
      }
      for (const s of lados) {
        const x=W*(.5+s*.25), d=s<0?.59:.238
        box(x,y+1.505,-2.12+d,W/2,.289,4.366,hormigon)
        box(x,y+1.868,d-.02,W/2,.462,.17,0xc9bba8)
        box(x,y+1.367,d+.052,W/2,.163,.246,0xe7dac8)
      }
    }
    g.mosaico(W/2,20.075,-.036,W,2.613,0xd8ac91,'ladrillo',2.63,2.66)
    g.band(H,.166,.141,hormigon)
  } else {
    for (let i=0;i<13;i++) {
      const x=W*.34+i*W*.048
      panel(x,1.483+.206*g.r(),.125,.279,.962*g.r(),0xacb4b6,'afiches')
    }
    prohibido(g,W*.173,2.026,.199)
  }
  vano(g,detalle,W*.171,W*.333,2.987,0x425564,'metal',0x315775)
  chapas(g,detalle,W*.34,W,3.008,.08)
}

function ventanaTerracota(g, detalle, x, b) {
  ventana(g,detalle,x,1.991,b,1.532,cal,'visillo',.051,3)
  if (detalle) {
    for (let j=-4;j<=4;j++) g.panel(x,1.991+j*.166,.156,b,.054,0x5c3d36)
    for (const s of lados) g.panel(x+s*b*.29,1.991,.158,.051,1.512,0x573d37)
  }
}

function curvaTerracota(g, detalle) {
  const { W, H, p, box, panel, band, label } = g
  const base=0x829087
  if (p.ochava) {
    const { paño, pasos, punto, losa }=rotonda(g)
    if (!detalle) {
      for (let i=0;i<pasos;i++) {
        const t=paño(i)
        t.panel(t.W/2,H/2,0,t.W,H,p.color)
        t.panel(t.W/2,.482,.011,t.W,.842,base,'cemento')
      }
      losa(3.58,.126,.084,cal)
      losa(H-.041,.112,.127,cal)
    }
    for (const [a,b] of [[1,4],[6,10]]) {
      const t=g.plano(...punto(a,.081),...punto(b,.081))
      ventanaTerracota(t,detalle,t.W/2,t.W-.137)
    }
    return
  }
  if (!detalle) {
    zocalo(g,.796,base,'cemento')
    band(3.64,.126,.084,cal)
    band(H,.113,.127,cal)
    band(2.913,.056,.035,0xb56653)
    band(1.067,.039,.042,0xe3a48f)
  }
  if (p.laPaz) {
    const x=W*.361
    puertaVieja(g,detalle,x,1.261,2.703,0x602f26)
    vano(g,detalle,W*.746,3.052,2.961,cal,'metal',0x9d5142)
    if (detalle) {
      panel(x,3.036,.117,1.564,.415,0xffecd1)
      label('ARQUITECTO',x,3.039,.125,1.433,.21,0xb02922)
      panel(W*.098,2.711,.089,.583,.264,0xf0bb3b)
      panel(W*.098,2.711,.097,.418,.067,hierro)
      for (const s of lados)g.line(W*.098+.215,2.711,W*.098+.092,2.711+s*.084,.101,.046,hierro)
    } else {
      box(W*.857,4.097,-4.3,W*.268,3.816,5.69,0xd8886d)
      box(W*.853,6.121,-4.293,W*.281,.246,5.776,cal)
    }
  } else {
    ventanaTerracota(g,detalle,W*.214,1.842)
    puertaVieja(g,detalle,W*.468,1.429,2.691,0x743a2f)
    if (detalle) garabato(g,W*.536,W*.694,.411,0x586359)
  }
}

export const rodriguezPoniente = {
  licoreriaRodriguez, adobeRodriguez, miradorDurazno, losasRodriguez, curvaTerracota,
}
