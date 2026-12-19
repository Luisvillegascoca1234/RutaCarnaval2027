import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'
import {vano,garabato} from './potosiNorteCasas'

const franja=0xb53532, crema=0xe5c086, bordo=0x603c32,cal=0xf3ebd6
const verde=0x245b53,oro=0xb67d33
const lados=[-1,1]

// El voladizo arranca en el tercer piso. En la fachada de Vásquez se
// quiebra sobre cada eje. La puerta está del lado de Belzu.
function colegioMedico(g,detalle){
  const {W,H,box,band,panel,plano,p}=g
  if(!detalle){
    band(.648,1.113,.056,franja)
    band(3.318,.48,.089,franja)
    band(6.486,.354,.114,franja)
    band(H-.187,.315,.231,franja)
  }
  if(p.ochava){
    if(!detalle){
      box(W/2,9.931,.369,W,6.927,.801,crema)
      for(const y of [6.661,9.831,H-.211])band(y,.343,.119,franja,.734)
    }else{
      let h=12.684
      for(const t of 'COLEGIO MÉDICO'){
        if(t!==' ')g.label(t,W*.541,h,.874,.419,.339,0x343d3b)
        h-=.41
      }
    }
  }else if(p.calle==='VÁSQUEZ'){
    const u=W/4
    for(let i=0;i<4;i++){
      const a=i*u,x=a+u/2
      for(const y of [2.067,4.979]){
        ventana(g,detalle,x,y,u-.298,1.671,bordo,'visillo',.087,4)
        if(detalle)rejas(g,x,y,.206,u-.32,1.641,0x49342f)
      }
      if(!detalle){
        box(a+.074,3.417,.088,.196,6.281,.155,franja)
        box(x,6.531,.498,u,.171,1.062,crema)
        box(x,H-.044,.483,u,.123,.971,0x9b7454)
      }
      const fachadas=[
        plano(a,.047,a+u*.361,1.085),plano(a+u*.361,1.085,a+u*.771,1.085),
        plano(a+u*.771,1.085,a+u,.047)
      ]
      for(let j=0;j<3;j++){
        const f=fachadas[j]
        if(!detalle){
          f.panel(f.W/2,9.96,0,f.W,6.763,crema)
          for(const y of [6.602,9.874,H-.24])f.band(y,.401,.11,franja)
        }
        if(j===2)continue
        for(const y of [8.294,11.728]){
          ventana(f,detalle,f.W*.501,y,f.W-.202,2.068,bordo,'cortina',.064,2)
          if(!detalle)f.box(f.W/2,y-1.093,.116,f.W,.154,.226,franja)
        }
      }
    }
    if(detalle)garabato(g,W*.211,W*.577,.773,0x805442,.087)
    return
  }else{
    const acceso=W*.772
    for(const t of [.218,.412,.581,.962]){
      const x=W*t
      if(!detalle)box(x,3.412,.059,.181,6.494,.114,franja)
      if(t===.962)continue
      for(const s of lados)for(const y of [2.145,4.948]){
        const a=x+s*.386
        if(!detalle){
          panel(a,y,.042,.443,2.17,0xc1b3a3,'visillo')
          box(a,y-1.186,.112,.513,.186,.216,franja)
        }else rejas(g,a,y,.112,.448,2.142,bordo)
      }
    }
    vano(g,detalle,acceso,2.619,2.878,bordo,'cristal',0x836b50,.097)
    ventana(g,detalle,acceso,4.979,2.408,1.728,bordo,'visillo',.07,4)
    if(!detalle){
      for(const s of lados){
        box(acceso+s*1.434,3.123,.12,.219,6.131,.313,franja)
        const puerta=plano(acceso+s*1.274,.126,acceso+s*1.583,.915)
        rejas(puerta,puerta.W*.5,1.679,.026,puerta.W,2.747,bordo)
      }
      for(const y of [.266,.403])box(acceso,y,.166,2.674,.146,y<.3?.852:.534,0xaba495)
      box(W*.609,9.868,.447,W*.789,6.783,.961,crema)
      for(const y of [6.619,9.833,H-.24])box(W*.605,y,.942,W*.786,.297,.123,franja)
    }
    for(const y of [8.024,11.672]){
      for(const a of [.214,.401,.581,.968]) {
        const x=a*W
        if(!detalle)box(x,y+.158,.957,.181,3.163,.113,franja)
      }
      for(const a of [.241,.401,.578]){
        ventana(g,detalle,a*W,y,.395,2.04,bordo,'visillo',.981,1)
      }
      ventana(g,detalle,W*.773,y+.125,2.69,.746,bordo,'visillo',.98,4)
    }
  }
}

function ingenierosBelzu(g,detalle){
  const {W,H,panel,box,quad,line,label}=g
  const a=3.448,b=W-.727,paso=(b-a)/4
  if(!detalle){
    box(W/2,.168,-5.427,W,.229,10.856,0xb8aea1)
    box(a/2,2.364,-.563,a,4.667,1.151,cal)
    box(a/2,4.516,-.51,a,.279,1.228,verde)
    box(W/2,3.919,-10.754,W,7.802,6.426,cal)
    box(W*.689,4.513,-8.024,4.112,8.918,1.398,0xe7e5de)
    for(let i=0;i<3;i++){
      const z=-7.248
      box(W*.689,3.137+i*2.527,z,4.136,.282,.251,verde)
      panel(W*.689,2.032+i*2.539,z+.053,2.152,1.685,0xa9beb8,'espejo')
    }
    box(W*.687,7.844,-7.12,3.572,1.422,.462,0xd9d6cb)
    box((W+a)/2,.865,-.194,W-a,1.513,.437,cal)
    box(W/2,.476,-.09,W,.669,.262,verde)
    box((W+a)/2,1.594,-.137,W-a,.118,.367,verde)
    panel(W-.309,1.965,.028,.692,3.803,0x163e38,'cochera')
    for(let i=0;i<=4;i++){
      const x=a+i*paso
      box(x,2.312,-.126,.227,3.894,.328,cal)
      box(x,4.256,-.126,.327,.132,.464,0xbfb5a2)
      g.round(x,4.353,4.627,-.122,.076,verde)
      g.ring(x,4.565,-.066,0,0,.119,oro)
    }
  }else{
    label('S.I.B.',W*.688,8.022,-6.875,2.047,.541,0x476677)
    label('ORURO',W*.688,7.497,-6.877,1.687,.261,0x476677)
    for(let i=0;i<4;i++){
      const v=t=>[a+(i+t)*paso,3.437+.42*Math.max(0,1-Math.abs(3*t-1.5)),.026]
      for(let j=0;j<14;j++){
        const P=v(j/14),Q=v((j+1)/14)
        const x=P[0],y=P[1]
        panel(x,(y+1.744)/2,.041,.032,y-1.336,verde)
        line(x,y,Q[0],Q[1],.048,.062,verde)
        if(j===0||j===13)continue
        quad([x-.042,y+.181,.044],[x+.042,y+.181,.044],[x,y+.303,.044],[x,y+.303,.044],verde)
      }
    }
    box((a+b)/2,2.111,.029,b-a,.153,.081,verde)
  }
  vano(g,detalle,a*.507,2.394,2.731,oro,'cochera',0xca9956,.078)
  if(detalle){
    g.ring(a*.507,2.353,.214,.338,.338,.056,0xb22c2f)
    label('E',a*.507,2.354,.226,.355,.446,0x354c79)
    line(a*.507-.249,2.095,a*.507+.249,2.603,.237,.055,0xb22c2f)
    panel(a-.32,3.308,.041,.498,.21,0x284764)
    label('650',a-.32,3.309,.049,.377,.138,cal)
  }
}

export const colegiosBelzu={colegioMedico,ingenierosBelzu}
