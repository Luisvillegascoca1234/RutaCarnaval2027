// node scripts/cinturon-datos.mjs salida.json : contornos finales, ejes y rejilla de
// relieve y paseo que necesita scripts/cinturon.py para rodear la ciudad.
import fs from 'node:fs'
import { createServer } from 'vite'
const s=await createServer({plugins:[{name:'x',enforce:'pre',transform(t,id){ if(id.split('?')[0].endsWith('/world/hill.js')) return t.replace('function westernRange()','export function westernRange()').replace('const getSierra','export const getSierra').replace('function getGallo','export function getGallo') }}],root:process.cwd(),configFile:false,server:{middlewareMode:true,hmr:false,ws:false},logLevel:'error',appType:'custom',optimizeDeps:{noDiscovery:true}})
try{ const L=p=>s.ssrLoadModule('/src/world/'+p); const data=(await L('startBlocks.js')).default,{originalRing}=await L('lineaMunicipal.js'),H=await L('hill.js'),{altitude}=await L('grade.js'),{nearest}=await L('path.js'),{zonaPaseo}=await L('ejesCentro.js'),{aceras}=await L('cuadras.js')
 const campos=[H.getGallo(),H.getSierra(),...H.westernRange()]
 const propias=data.blocks.length-(await L('cinturon.json')).default.blocks.length
 const hill=[],alt=[],anda=[]; const X0=-2300,Z0=-1000,P=10,NX=360,NZ=340
 for(let j=0;j<NZ;j++){ for(let i=0;i<NX;i++){ const x=X0+i*P,z=Z0+j*P; let h=0; for(const c of campos) h=Math.max(h,c.at(x,z)||0); hill.push(+(h||0).toFixed(1)); alt.push(+altitude(x,z).toFixed(1)); anda.push(zonaPaseo(x,z,nearest(x,z).dist)?1:0) } }
 fs.writeFileSync(process.argv[2],JSON.stringify({declaradas:aceras.map(a=>[a.x,a.z].join()),blocks:data.blocks.slice(0,propias).map(([t,...r])=>[t,...r]),orig:data.blocks.slice(0,propias).map(([t,...r])=>r.map(originalRing)),roads:data.roads,parks:data.parks,grid:{X0,Z0,P,NX,NZ,hill,alt,anda}}))
 console.log(propias,data.roads.length,'hill>1',hill.filter(h=>h>1).length,'max',Math.max(...hill),'alt',Math.min(...alt),Math.max(...alt),'anda',anda.reduce((a,b)=>a+b))
}finally{await s.close()}
