// Sistema local de la cuadra. s=0 frente a Presidente Montes, s=82.35
// sobre La Plata. La puerta del colegio mira directamente al monumento.
const lados=[-1,1],verde=0x427364,cal=0xe9e6df,rojo=0xb44537,oro=0xdbac41,azul=0x476fa3
const centro=41.177

function equino({caja,tubo,globo,viga,paño},s,d){
 const piedra=0xccc9c1,acero=0x888b88
 caja(s,.316,d,4.632,.332,3.931,piedra)
 tubo(s,.318,d+1.553,1.687,.336,piedra)
 caja(s,1.279,d,2.647,1.676,2.367,0x4a4742)
 caja(s,3.11,d,1.916,5.403,2.147,cal)
 caja(s,3.198,d,2.081,4.857,1.772,0xcecfca)
 for(const [h,b,c] of [[5.119,2.128,piedra],[5.374,2.231,acero],[5.592,2.348,cal],[5.818,2.18,acero],[5.927,2.013,cal]])caja(s,h,d,b,.15,b+.192,c)
 for(const k of lados)caja(s+k*.787,1.791,d+1.103,.476,2.608,.246,0x474842)
 caja(s,3.515,d+1.096,.651,.384,.055,0x47453f)
 const bronce=0x3d5149,patina=0x596456,sombra=0x293c35
 globo(s,4.534,d+1.108,.273,bronce,.305)
 for(const k of lados)viga([s,4.329,d+1.134],[s+k*.344,4.692,d+1.145],.091,bronce)
 // Cuerpo, ancas, crin y extremidades de la escultura de bronce.
 const punto=(x,y,z)=>[s+x,6.02+y,d+z]
 const masa=(x,y,z,r,h,c=bronce)=>globo(...punto(x,y,z),r,c,h)
 const trazo=(a,b,r,c=bronce)=>viga(punto(...a),punto(...b),r,c)
 for(let i=0;i<6;i++)masa(0,1.007+i*.134,-.584+i*.213,.359+.044*Math.cos(i*1.27),.404+.053*Math.sin(i),i%3===0?patina:bronce)
 for(let i=0;i<4;i++)masa(-.056*i,1.824+i*.134,.534+i*.054,.326-.033*i,.349,i%2?bronce:patina)
 masa(-.222,2.366,.897,.224,.245)
 masa(-.298,2.215,1.119,.149,.156,patina)
 for(const k of lados){
   const x=k*.21
   trazo([x,.979,-.653],[x*1.26,.441,-.748+k*.19],.187)
   trazo([x*1.26,.441,-.748+k*.19],[x*1.15,.025,-.566+k*.21],.119,patina)
   masa(x*1.15,.061,-.519+k*.214,.125,.087,sombra)
   trazo([x,1.7,.48],[x*1.426,2.049+k*.143,1.071],.138)
   trazo([x*1.426,2.049+k*.143,1.071],[x*1.672,1.837+k*.231,1.329],.104,patina)
   masa(x*1.67,1.861+k*.231,1.346,.094,.088,sombra)
   trazo([x*.78-.212,2.509,.796],[x*.914-.214,2.684,.831],.057,patina)
   trazo([x*1.493,1.817,.184],[x*1.743,1.519,-.044],.149,sombra)
   trazo([x*1.743,1.519,-.044],[x*1.816,1.205,.04],.118)
 }
 trazo([0,1.148,-.852],[0,.687,-1.099],.211,sombra)
 trazo([0,.687,-1.099],[.098,.249,-1.178],.157,sombra)
 masa(0,1.691,-.142,.224,.353)
 masa(0,2.136,-.189,.268,.411)
 masa(0,2.506,-.161,.102,.143,patina)
 masa(0,2.713,-.129,.145,.192,patina)
 masa(0,2.819,-.169,.163,.101,sombra)
 for(const k of lados){
   trazo([k*.186,2.353,-.181],[k*.323,2.04,.015],.127)
   trazo([k*.323,2.04,.015],[k*.165,2.106,.389],.107,patina)
   trazo([k*.165,2.106,.389],[-.298+k*.112,2.139,1.102],.026,sombra)
   paño(punto(k*.284,2.388,-.196),punto(0,2.433,-.267),punto(0,1.063,-1.232),punto(.453*k,1.18,-1.289),sombra)
 }
}

function malla(g,x,d,X,D){
 const {caja,viga}=g,l=Math.hypot(X-x,D-d)
 const n=Math.ceil(l/3.861),pt=(u,y)=>[x+(X-x)*u,y,d+(D-d)*u]
 for(const [y,r,c] of [[.263,.213,cal],[.422,.043,verde],[1.981,.054,verde]])viga(pt(0,y),pt(1,y),r,c)
 for(let j=0;j<=n;j++)viga(pt(j/n,.29),pt(j/n,2.052),.069,verde)
 for(let j=0;j<l/.224;j++)viga(pt(j*.224/l,.411),pt(j*.224/l,1.984),.013,0x6d8a75)
 for(let i=1;i<6;i++)viga(pt(0,.421+i*.265),pt(1,.421+i*.265),.016,0x799585)
 for(const f of [0,1]){
   const [a,,b]=pt(f,0)
   caja(a,1.246,b,.423,2.267,.423,cal)
   caja(a,2.313,b,.507,.183,.507,0xf5f1e8)
   g.globo(a,2.497,b,.158,cal,.212)
 }
}
function columpio({caja,viga},x,d,c){
 for(const s of lados){
   for(const k of lados)viga([x+s*2.657,.224,d+k*1.121],[x+s*2.657,3.047,d],.086,c)
   viga([x+s*2.657,1.468,d-.631],[x+s*2.657,1.468,d+.631],.077,oro)
   for(const k of lados)viga([x+s*1.298+.311*k,3.029,d],[x+s*1.298+.311*k,.693,d+.091*s],.022,0x6a675b)
   caja(x+s*1.298,.714,d+.091*s,.722,.096,.378,rojo)
 }
 viga([x-2.763,3.038,d],[x+2.763,3.038,d],.099,c===oro?azul:oro)
}
function puesto({caja,paño},x,d,c){
 caja(x,.752,d,1.811,1.231,1.348,c)
 caja(x,1.342,d+.046,1.977,.083,1.524,cal)
 for(const a of lados){
   for(const b of lados)caja(x+a*.882,1.672,d+b*.604,.052,.977,.052,verde)
   paño([x-1.196,2.036,d+a*.981],[x+1.196,2.036,d+a*.981],[x+.3,2.48,d],[x-.3,2.48,d],c)
   paño([x+a*1.196,2.036,d-.981],[x+a*1.196,2.036,d+.981],[x+a*.303,2.48,d],[x+a*.303,2.48,d],0xcabfa6)
 }
 for(let i=0;i<7;i++)for(let j=0;j<3;j++)caja(x-.726+i*.242,1.416+j*.139,d+.535-j*.187,.213,.107,.211,[oro,azul,rojo,verde,cal][(i+j)%5])
}
export function parqueBolivar(conjunto,banco,farol) {
 conjunto(-1128.49,1425.61,.294979,(bloqueo,plantar)=>{
   // Los dos patios dejan libre un paseo que atraviesa el parque.
   const patios=[[-.138,32.127,-36.89],[49.273,76.652,-34.925]]
   const bancos=[[11.33,-10.952],[55.91,-10.538],[68.616,-10.611],[14.978,-.444],[69.36,-.498]]
   const puestos=[[33.402,-16.313,rojo],[47.97,-16.24,azul],[78.716,-12.693,0xab8360],[2.001,-10.583,0x376a9a],[53.489,-1.513,oro]]
   const arcos=[[6.831,-28.871],[28.129,-22.117],[36.229,-31.496],[46.817,-31.497],[63.32,-18.09]]
   const columpios=[[7,-16.618,verde],[13.149,-16.618,rojo],[19.374,-16.618,azul],[25.862,-22.348,oro],[56.117,-22.072,oro],[62.281,-22.072,azul],[68.432,-22.072,rojo]]
   const bordes=[]
   for(const [a,b,z] of patios){
     const izq=a>40?b:a,acceso=a>40?a:b
     for(const p of [[a,-11.766,b,-11.766],[a,z,b,z],[izq,z,izq,-11.766],[acceso,-11.766,acceso,-21.387],[acceso,-24.479,acceso,z]]){
       bordes.push(p)
       const [x,d,X,D]=p,n=Math.ceil(Math.hypot(X-x,D-d)/.31)
       for(let i=0;i<=n;i++)bloqueo(x+(X-x)*i/n,d+(D-d)*i/n,.194)
     }
   }
   for(const [s,d] of bancos)for(let i=-2;i<=2;i++)bloqueo(s+.425*i,d,.413)
   for(const [s,d] of puestos)for(const k of lados)bloqueo(s+.421*k,d,.824)
   for(const [s,d] of arcos)bloqueo(s,d,.211)
   for(const [s,d] of columpios)for(const k of lados){
     bloqueo(s+1.298*k,d,.402)
     for(const a of lados)bloqueo(s+k*2.657,d+1.121*a,.198)
   }
   for(const s of [36.197,46.212])plantar(s,-16.426,10.834,'bare')
   for(const s of [7.169,15.473,24.11])plantar(s,-10.173,5.973,'thin')
   // Árboles podados en redondo: los del parque y los del jardín del colegio.
   for(const [s,d] of [[53.758,-13.817],[63.16,-13.917],[72.06,-13.831]])plantar(s,d,5.391,'copa')
   for(const k of lados)for(const s of [7.573,13.467,20.132,26.237,33.686])plantar(centro+k*s,s<15?5.429:3.764,s<15?5.614:4.934,'copa')
   plantar(73.171,-26.271,11.617,'pine')
   plantar(4.582,-29.117,9.415,'pine')
   for(let s=0;s<=82.325;s+=.227)bloqueo(s,.029,.138)
   for(const k of lados)bloqueo(centro,-13.914+k*.566,1.152)
   return g=>{
     const {caja,globo,tubo,verde}=g
     // El patio de juegos al oeste no está incluido en el área verde
     // de origen. La plataforma se prolonga a lo largo de la cuadra.
     caja(40.992,.103,-24.821,81.184,.074,31.104,0xc6b9ac)
     caja(centro,.151,-25.427,17.043,.024,32,0xd6cabe)
     for(let j=0;j<10;j++)for(const k of lados){
       const x=centro+k*(2.766+2.889*(j%2))
       caja(x,.169,-11.038-2.883*j,1.938,.012,.496,cal)
       caja(x-k*.718,.169,-12.107-2.883*j,.502,.012,1.662,cal)
     }
     // Bajo los columpios el césped está pisado.
     for(const [a,b,z] of patios)verde.lecho([[a,.215,z],[b,.215,z]],[[a,.215,-11.766],[b,.215,-11.766]],{desgaste:.3,seco:.45,paso:2.4,troncos:columpios.map(([s,d])=>[s,d,2.3])})
     for(const p of bordes)malla(g,...p)
     equino(g,centro,-13.921)
     for(const p of puestos)puesto(g,...p)
     for(const p of columpios)columpio(g,...p)
     for(const [s,d] of bancos)banco(g,s,d,d< -5?-1:1)
     for(const [s,d] of arcos)farol(g,s,d,.15)
     for(const k of lados){
       for(const s of [12.217,27.627])caja(centro+k*s,.896,1.469,14.544,1.308,1.481,0x57603c)
       for(let j=0,u=4.75;j<21;j++){
         const l=1.15+.35*Math.sin(j*2.3+k)
         if(j%6!==4)verde.seto([centro+k*u,1.52,1.472],[centro+k*(u+l),1.52,1.472],1.12+.1*Math.sin(j*1.7),.3+.1*Math.sin(j*3.1),{especie:'ligustro'})
         u+=l
       }
       tubo(centro+3.864*k,3.566,-1.23,.052,7.158,0x595747)
       globo(centro+3.864*k,7.181,-1.236,.154,cal,.211)
     }
   }
 })
}
