import { cal, hierro, lados, vano } from './potosiNorteCasas'

const rojo=0xb34d41, verde=0x9bb353, claro=0xe7d6ba, granito=0x844f43
// Las tres cajas de cristal redondeadas se adelantan en distinto grado.
// Cada sección del arco tiene la misma modulación que la vidriera recta.
function mirador(g,detalle,x,centro) {
  const radio=centro?1.113:.627
  const ventana=(i)=>{
    const a=(i/10-.5)*Math.PI
    return [x+Math.sin(a)*radio,.481+Math.cos(a)*radio]
  }
  for(let i=0;i<10;i++) {
    const q=g.plano(...ventana(i),...ventana(i+1)),b=q.W
    const altura=centro?4.234:3.926
    for(let k=0;k<2;k++){
      const y=3.184+k*altura
      if(!detalle){
        q.panel(b/2,y+altura*.5,.002,b+.006,altura,0x995c43)
        for(const [h,alto,c] of [[.239,.482,granito],[.649,.334,rojo],[.976,.319,verde],[1.207,.145,rojo]]){
          q.panel(b/2,y+h,.011,b+.01,alto,c,h<.25?'piedra':null)
        }
        const vidrio=altura-1.307
        q.panel(b/2,y+1.32+vidrio/2,.015,b+.006,vidrio,0x847554,'espejo')
        q.panel(b/2,y+.815,.016,b+.007,.062,cal)
        q.panel(b/2,y+1.147,.017,b+.008,.058,cal)
      } else {
        for(const t of [0,1.306])q.box(b/2,y+t,.058,b+.036,.088,.143,t?claro:rojo)
        if(i%3===2)q.panel(b/2,y+altura/2+.657,.04,.027,altura-1.324,hierro)
        if(i===3||i===8)q.panel(b*.58,y+altura/2+.661,.038,.072,altura-1.33,0x8d9185)
      }
    }
    const a=3.184+altura*2
    if(!detalle) {
      q.panel(b/2,a+.239,.01,b+.004,.478,verde)
      q.box(b/2,a+.484,.018,b+.051,.13,.193,rojo)
      q.box(b/2,a+.571,.014,b+.051,.052,.215,cal)
      g.quad([x,a+.51,.471],[ventana(i)[0],a+.51,ventana(i)[1]],
        [ventana(i+1)[0],a+.51,ventana(i+1)[1]],[x,a+.51,.471],0xb27957)
    }
  }
}

function letrero(g,x){
  const {box,panel,label,ring}=g
  const a=1.439
  box(x,4.269,a-.102,2.559,1.684,.164,hierro)
  panel(x,4.269,a,2.504,1.641,0xe9debb)
  g.frame(x,4.269,a+.025,2.49,1.636,0x516878,.053,.062)
  for(const [j,texto] of ['COFRADÍA','APÓSTOL','SANTIAGO DE PUMPURI','Y','CONGREGACIÓN DE LA','VIRGEN DEL SOCAVÓN'].entries())
    label(texto,x-.244,4.841-j*.231,a+.019,1.778,j===0?.161:.119,0x4f3831)
  // Figura del manto pintada sobre la chapa.
  const u=x+.916
  ring(u,4.742,a+.021,0,0,.136,0x9f6a3c)
  g.quad([u-.075,4.673,a+.037],[u+.056,4.673,a+.037],[u+.246,3.749,a+.037],[u-.228,3.749,a+.037],0x993e35)
  for(let k=0;k<4;k++)g.line(u-.092-.034*k,4.364-.162*k,u+.114+.031*k,4.439-.162*k,a+.042,.039,0xdeaf53)
}

export function cofradiaAroma(g,detalle){
  const {W,H,box,panel,band}=g
  const muro=0xae6a52
  if(!detalle){
    band(3.083,.247,1.079,rojo)
    box(W/2,(3.148+H)/2,.243,W,H-3.148,.515,muro)
    for(let i=0;i<2;i++){
      const y=5.843+3.927*i
      panel(W/2,y,.521,W-.205,2.603,0x664c3c,'oficina')
      panel(W/2,y+1.606,.521,W-.192,.596,claro,'piedra')
      panel(W/2,y+1.347,.538,W-.194,.117,rojo)
    }
    band(H-.071,.15,.715,cal)
    for(const f of [.035,.307,.688,.976]){
      const x=W*f
      box(x,7.424,.531,.217,8.616,.347,verde)
      for(const y of [4.08,7.477,8.167,10.996])box(x,y,.568,.271,.216,.366,rojo)
    }
  }
  for(const f of [.168,.5,.834])mirador(g,detalle,f*W,f===.5)
  vano(g,detalle,.129*W,1.371,2.725,0x643c27,'madera',0xf5c881)
  for(const [f,b,y,h,c] of [[.337,1.88,2.051,1.734,0xca9d59],[.724,3.97,1.517,2.733,0xc4bdb1]]){
    const x=f*W
    if(!detalle)panel(x,y,.036,b,h,0x674a3b,'cristal')
    else{
      g.frame(x,y,.142,b,h,c)
      const n=Math.round(b/.196)
      for(let i=0;i<n;i++)box(x+b*((i+.5)/n-.5),y,.145,.026,h,.041,c)
      for(const s of lados)g.grille(x,y+s*h*.228,.184,b,h*.316,.276,c)
    }
  }
  if(!detalle){
    for(const f of [.032,.218,.473,.977]){
      for(let k=0;k<3;k++){
        const y=.173+k*.93
        for(const [dy,h,c] of [[.144,.289,granito],[.44,.311,rojo],[.75,.265,verde],[.618,.079,cal],[.9,.053,cal]])
          g.round(f*W,y+dy-h/2,y+dy+h/2,.095,.178,c)
      }
    }
    for(let i=0;i<4;i++)box(W*.34,.242+.268*i,.038,1.916,.269,.114,i%2?granito:claro)
    return
  }
  letrero(g,W*.296)
  for(const s of lados)box(W*.294+s*.987,3.536,.927,.079,.763,1.018,0x573e35)
  for(let j=0;j<5;j++)box(W*(.134+j*.184),2.928,.802,.169,.085,.208,0xeee3c6)
}
