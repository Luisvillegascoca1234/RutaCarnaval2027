// El cartel a la izquierda de la imprenta orienta al hospital. El que
// antecede al colegio se lee en sentido contrario, hacia el centro.
const blanco=0xf3f2e9,verde=0x147558,metal=0xb7b4a4,oro=0xe3ab4c,tinta=0x373933
const lados=[-1,1]

export function apoyosFlores(p){
  if(p.estilo==='oculosVenecia')return [1.474,1.173,14.328]
  if(p.cartelFlores)return [7.68,1.184,14.748]
}

export function senalesFlores(g,detalle){
  const postes=apoyosFlores(g.p)
  if(!postes)return
  const [x,a,b]=postes,east=g.p.cartelFlores
  const t=g.plano(x,b,x,a)
  const {W,box,quad,line,panel,ring,label}=t
  const y=6.394
  if(!detalle){
    for(const d of [a,b]){
      g.round(x,.094,7.154,d,.119,metal)
      g.round(x,.135,.784,d,.156,0x807b74)
    }
    for(const k of lados)box(W/2,y+k*.423,0,W,.059,.118,metal)
    for(let i=1;i<12;i++)box(W*i/12,y,-.094,.049,.914,.042,metal)
    box(W/2,y,.1,W-1.711,1.229,.093,blanco)
    panel(W/2,y,.151,W-1.819,1.148,verde)
    return
  }
  function flecha(px,girar=false){
    const d=.179
    box(px,y-(girar?.174:.052),d,.16,girar?.476:.619,.032,blanco)
    if(girar){
      line(px,y+.025,px+.193,y+.236,d,.166,blanco)
      line(px+.137,y+.217,px+.625,y+.217,d,.169,blanco)
      quad([px+.493,y-.006,d],[px+.794,y+.212,d],[px+.493,y+.437,d],[px+.493,y+.437,d],blanco)
    }else{
      quad([px-.239,y+.145,d],[px+.239,y+.145,d],[px,y+.432,d],[px,y+.432,d],blanco)
    }
  }
  function aviso(cx,ancho,n){
    const alto=n===2?.259:.244
    return (s,i)=>label(s,cx,y+((n-1)/2-i)*.316,.172,ancho,alto,blanco)
  }
  function placa(px,c){
    panel(px,y,.159,1.283,1.149,tinta)
    panel(px,y,.168,1.231,1.098,c)
  }
  function limite(px){
    placa(px,oro)
    for(const k of lados)quad([px-.208,y+.427*k,.179],[px+.21,y+.427*k,.179],[px,y+.188*k,.179],[px,y+.188*k,.179],tinta)
    label('3.5 m',px,y,.185,.706,.223,tinta)
  }
  if(east){
    placa(1.558,blanco)
    ring(1.558,y,.175,.443,.443,.061,0xad352d,22)
    line(1.22,y-.332,1.89,y+.342,.197,.057,0xae3d33)
    line(1.624,y-.318,1.624,y+.184,.178,.093,tinta)
    line(1.324,y+.143,1.624,y+.143,.178,.081,tinta)
    flecha(2.705)
    ;['AV. 6 DE AGOSTO','TERMINAL'].forEach(aviso(4.497,2.895,2))
    limite(6.731)
    placa(8.011,blanco)
    ring(8.011,y,.174,.482,.482,.048,0xb93d35,24)
    label('40',8.011,y+.114,.185,.429,.322,tinta)
    label('km/h',8.011,y-.158,.189,.501,.155,tinta)
    ;['CENTRO','PARQUE DE LA','UNIÓN'].forEach(aviso(10.086,2.369,3))
    flecha(W-1.843,true)
  }else{
    flecha(1.384)
    ;['HOSPITAL','OBRERO','F. MEDICINA'].forEach(aviso(2.649,1.863,3))
    limite(4.347)
    for(const [i,s] of ['CENTRO','MILITAR','DEPORTIVO','SAN PEDRO'].entries())label(s,5.731,y+.349-.221*i,.173,1.209,.131,blanco)
    ring(6.808,y,.168,.171,.171,.095,blanco)
    for(const k of lados){
      line(6.808,y+k*.186,6.808,y+k*.396,.175,.059,blanco)
      line(6.808+k*.181,y,6.808+k*.369,y,.175,.06,blanco)
    }
    placa(8.426,oro)
    label('A 300 m',8.426,y+.392,.178,.964,.146,tinta)
    ring(8.426,y-.071,.182,.186,.186,.077,tinta)
    for(const k of lados){
      line(8.426,y-.561,8.426+k*.463,y-.087,.175,.044,tinta)
      line(8.426,y+.346,8.426+k*.463,y-.087,.175,.044,tinta)
    }
    ;['PLAZA','SEBASTIÁN','PAGADOR'].forEach(aviso(10.139,1.937,3))
    flecha(W-1.799,true)
  }
}

// El separador deja un paso transversal sin reja en medio de la cuadra.
// Las lámparas simples hacia la acera son rojas, de doble brazo en los cruces.
export function alamedasFlores(conjunto){
  const alameda=(L,divisiones,arboles,luces,arbustos,puntas=[])=>(obstaculo,arbol)=>{
    const tramos=[]
    let a=.38
    for(const e of [...divisiones,L+1.26]){
      const b=e-1.541
      tramos.push([a,b])
      for(let s=a+.13;s<b;s+=.488)obstaculo(s,0,1.065)
      a=e+1.541
    }
    for(const x of arboles)arbol(x,0,7.033+.827*Math.sin(x*.311),'bare')
    return ({caja,tubo,globo,viga,paño})=>{
      const claro=0xbcb19d, alambre=0x4b6444
      caja(L/2,.088,0,L,.146,2.476,0xc9bdab)
      // Remate redondo donde se apoya el semáforo.
      for(const k of puntas){
        const s=k<0?0:L,n=8,p=Array.from({length:n+1},(_,i)=>[s+k*1.6*Math.sin(i*Math.PI/n),-1.238*Math.cos(i*Math.PI/n)])
        for(let i=0;i<n;i++){
          const [a,b]=p[i],[c,d]=p[i+1]
          paño([s,.161,0],[s,.161,0],[a,.161,b],[c,.161,d],0xc9bdab)
          caja((a+c)/2,.08,(b+d)/2,Math.hypot(c-a,d-b)+.03,.16,.1,claro,Math.atan2(-(d-b),c-a))
        }
      }
      for(const [a,b] of tramos){
        const c=(a+b)/2,f=b-a
        caja(c,.191,0,f,.082,2.068,0x82814e)
        for(const k of lados){
          const d=k*1.021
          caja(c,.226,d,f,.177,.111,claro)
          for(const h of [.387,.816])caja(c,h,d,f,.024,.03,alambre)
          const n=Math.max(1,Math.ceil(f/.756))
          for(let j=0;j<=n;j++)caja(a+j*f/n,.579,d,.032,.756,.031,alambre)
          caja(c+k*f/2,.215,0,.135,.164,2.022,claro)
        }
      }
      for(const [i,x] of arbustos.entries()){
        const d=i%2?.183:-.174,alto=i%3?1.119:1.417
        tubo(x,.63,d,.079,.841,0x756248)
        for(const k of lados){
          globo(x+k*.259,alto,d-k*.152,.764,k===1?0x4b642a:0x586f31,.738)
          globo(x-.046,alto+.354,d+k*.179,.571,0x637c37,.591)
        }
      }
      for(const x of luces){
        tubo(x,4.511,0,.088,8.845,0xa6322c)
        tubo(x,.722,0,.132,1.269,0x8d2d2e)
        for(const k of lados){
          viga([x,8.748,0],[x,9.036,k*.619],.081,0x9b4835)
          caja(x,9.017,k*.734,.356,.141,.575,metal)
          caja(x,8.932,k*.789,.317,.069,.408,blanco)
        }
      }
    }
  }
  // Entre La Paz y Vásquez, con tres pasos entre los parterres.
  conjunto(-720.6,-211.6,.1291,alameda(130.8,[33.2,65.8,98.1],
    [6.7,17.1,26.3,49.4,71.2,81.3,92.4,117.8],[11.6,55.3,86.8,125.4],[37.4,42.8]))
  conjunto(-578.36,-197.79,.1494,alameda(121.315,[31.174,80.392],
    [11.046,25.786,37.244,48.324,58.156,73.486,91.584,105.367],[15.227,45.646,72.816,104.12],[6.387,23.416,40.383,63.086,76.332,94.924,114.059],[1]))
  conjunto(-437.024,-176.949,.12517,alameda(72.637,[34.19],
    [7.021,20.588,51.745,64.711],[3.918,36.491,67.817],[12.119,26.719,42.027,55.357,69.647],[-1,1]))
  conjunto(-345.696,-165.434,.1378,alameda(42.821,[],
    [7.017,17.513,32.137,38.051],[4.654,26.943],[11.884,23.895,35.844],[-1]))
}
