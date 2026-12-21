import { cal, hierro, lados } from './potosiNorteCasas'

const hueso=0xe8dfcb,bronce=0xaa8954,humo=0x958b79,rojo=0xa44c36, nogal=0x5f3727

// Los dos cuerpos centrales son anchos. En los más angostos, hacia
// Cochabamba, el vidrio se pliega alrededor de antepechos de revoque.
function mirador(g,detalle,a,b,estrecho){
  const {H,box,quad}=g
  const base=3.959,paso=(H-base-.413)/4
  const vuelo=estrecho?1.029:.893
  const sesgo=estrecho?.695:.572
  const perfiles=[[a,.04],[a+sesgo,vuelo],[b-sesgo,vuelo],[b,.04]]
  if(!detalle){
    for(const y of [base,H-.064])quad(...perfiles.map(([x,d])=>[x,y,d]),cal)
    box(a+.078,(H+base)/2,.074,.119,H-base,.176,0x7e8989)
  }
  for(let i=0;i<3;i++){
    const v=g.plano(...perfiles[i],...perfiles[i+1])
    const {W,panel,band}=v
    const cara=i===1
    if(!detalle){
      panel(W/2,(base+H)/2,0,W,H-base,0xe6ddc7,'cemento')
      band(base+.114,.218,.084,hueso,-.01)
      band(H-.211,.362,.113,0xd3ac8a)
      if(cara)panel(W/2,base+.786,.012,W,1.233,cal)
    }
    for(let j=0;j<4;j++){
      const y=base+paso*(j+.725),h=1.456
      if(!detalle){
        panel(W/2,y,.034,W,h,0xc4b4b1,j===0?'cortina':'cristal')
        panel(W/2,y-h*.5-.048,.049,W,.092,bronce)
        if(cara&&j>0)panel(W/2,y-paso*.494,.012,W,paso-h-.135,estrecho?cal:0xc9947e,'cemento')
        if(!cara&&estrecho){
          const x=i===0?0:W,u=W-x,r=.576
          for(const s of lados){
            const Y=y+s*h/2
            v.quad([x,Y,.048],[u,Y,.048],[x,Y-r*s,.048],[x,Y-r*s,.048],hueso)
          }
        }
      }else{
        const n=cara?(estrecho?4:8):2
        for(let k=0;k<n;k++)panel((k+.5)*W/n,y,.068,.058,h,0x865b3a)
        panel(W/2,y+.274,.062,W,.055,bronce)
        panel(W/2,y+h*.492,.063,W,.064,nogal)
        if(cara)for(const s of lados)panel(W*.5+s*(W/2-.051),y-.746,.054,.097,1.428,0xc39d78)
      }
    }
  }
}

// Las caras inferiores de los vanos enrejados están cortadas a 45°.
function recorte(g,detalle,x,b,y,puerta=false){
  const {panel,box}=g
  const a=x-b/2,k=Math.min(.517,b*.197),h=3.641-y
  if(!detalle){
    panel(x,.5*(3.641+y),.039,b,h,0xce9a80,'cortina')
    panel(x,y/2,.029,b-2*k,y,0xb36549)
    for(const s of lados){
      const u=x+s*b*.5
      const e=u-s*k
      g.quad([u,y,.174],[e,y,.174],[u,y+k,.174],[u,y+k,.174],hueso)
      g.line(e,y,u,y+k,.179,.061,0x62503f)
    }
    if(puerta){
      panel(x,1.458,.065,2.218,2.744,0x2b2824,'cristal')
      box(x,.193,.216,2.429,.133,.378,humo)
    }
    return
  }
  const n=Math.ceil(b/(puerta?.291:.154))
  for(let i=0;i<=n;i++){
    const c=a+i*b/n
    const corte=Math.max(0,k-Math.min(i,n-i)*b/n)
    const Y=puerta&&Math.abs(c-x)<1.127?.219:y+corte
    panel(c,(3.64+Y)/2,.095,.022,3.64-Y,hierro)
    if(i%4===0)panel(c,(3.64+Y)/2,.107,.061,3.64-Y,bronce)
  }
  panel(x,3.276,.113,b,.046,hierro)
  if(puerta)g.grille(x,y+h/2,.118,b,h,.399,hierro)
}

function polifuncionalEconomia(g,detalle){
  const {W,H,panel,box,label}=g
  const x=.415*W,b=W*.144
  const cortes=[.013,.288,.591,.794,.989]
  for(let i=0;i<4;i++){
    mirador(g,detalle,W*cortes[i],W*cortes[i+1]-.136,i>=2)
  }
  const d=.189
  if(!detalle){
    g.band(.218,.399,.024,0x825247)
    g.band(H-.071,.157,.09,0xcdab8c)
    panel(x,1.958,.061,b,3.596,0x7f352a,'madera')
    panel(x,3.428,.085,b,.762,0x6c5e4b,'malla')
    panel(x-.106,1.334,.104,1.264,2.345,0x1d191b)
    box(W*.44,3.902,.252,W*.281,.298,.536,0x675844)
  }else{
    label('POLIFUNCIONAL DE ECONOMÍA',W*.437,3.893,.537,W*.257,.24,0xf7d287)
    g.frame(x-.106,1.351,d,1.331,2.391,nogal,.075,.085)
    for(const s of lados){
      panel(x+s*1.465,1.757,d,.654,.923,0xebe2cc,'afiches')
      panel(x+s*1.46,1.789,d+.013,.534,.719,s>0?cal:rojo)
      for(let i=0;i<7;i++)panel(x+s*1.462,2.031-i*.054,d+.022,.387-.221*g.r(),.014,s>0?hierro:cal)
    }
    panel(.563*W,1.086,.157,.914,1.782,0x2d5387)
    label('EL MUNDO',.563*W,1.497,.171,.839,.149,cal)
    label('DESCUBRE',.563*W,1.268,.171,.729,.093,cal)
    label('INSTITUTO',.563*W,.713,.171,.699,.101,cal)
    panel(.626*W,.893,.149,1.78,1.167,0x318367)
    label('LÍDERES',.626*W,1.217,.164,1.429,.232,cal)
    panel(.633*W,.743,.166,1.368,.627,0xe4d6bd,'afiches')
    for(const f of cortes.slice(1,-1))box(W*f,H*.5,.155,.093,H-.178,.105,0x808a8b)
  }
  recorte(g,detalle,W*.151,W*.213,1.017,true)
  recorte(g,detalle,W*.528,W*.052,.86)
  recorte(g,detalle,W*.693,W*.137,1.437)
  recorte(g,detalle,W*.892,W*.143,1.437)
}

export const polifuncionalUTO={polifuncionalEconomia}
