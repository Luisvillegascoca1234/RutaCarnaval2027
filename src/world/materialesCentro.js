import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { random } from './path'

const {sin}=Math

// Muestras dibujadas, independientes de la altura de la casa. El atlas no
// contiene fotografías. Una celda es un paño, una hoja o una vitrina.
const tiles = [
  'cristal','visillo','cortina','oficina','verde','espejo','malla','madera',
  'libros','botica','telas','ropa','abarrotes','celulares','gastronomia','optica',
  'metal','cortinaMetal','cochera','porton','piedra','ladrillo','estuco','cemento',
  'frutas','zapatos','ferreteria','repuestos','afiches','azulejos','baldosa','lona',
]
export const swatches = Object.fromEntries(tiles.map((name,i)=>{
  const u=(i%8)/8, v=1-Math.floor(i/8)/4
  return [name,[u+.0009,u+.1241,v-.2482,v-.0018]]
}))

// Cached 256×256 speckle stamp replaces 32 × 3,500 = 112,000 individual fillRect calls.
let speckleTile = null
function getSpeckleTile() {
  if (speckleTile) return speckleTile
  const n = 256
  const cv = document.createElement('canvas')
  cv.width = cv.height = n
  const c = cv.getContext('2d')
  const r = random(19564 ^ 0x4c4c)
  const dark = new Path2D(),
    light = new Path2D()
  // Exact same speckle density as 3,500 per 384×384 tile (3500 * 256² / 384² ≈ 1556).
  for (let j = 0; j < 1556; j++) {
    ;(j & 1 ? dark : light).rect(r() * n, r() * n, 0.5 + r() * 2, 0.5 + r() * 2)
  }
  c.fillStyle = '#371f1427'
  c.fill(dark)
  c.fillStyle = '#fff4dc1e'
  c.fill(light)
  speckleTile = cv
  return cv
}

function bakeCentro(scale) {
  const cv = document.createElement('canvas')
  cv.width=3072*scale
  cv.height=1536*scale
  const c=cv.getContext('2d')
  c.scale(scale,scale)
  const r=random(19564)
  const pick=(arr)=>arr[Math.floor(r()*arr.length)]
  const palette=['#a9322a','#ebe1b9','#d08349','#47769b','#8b3336','#40685b','#ded5c8','#433945','#bf9c60','#929493','#e9e3d4','#34518c']
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const oval=(x,y,w,h,color)=>{
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,y,w,h,0,0,Math.PI*2)
    c.fill()
  }
  const grad=(x,y,X,Y,...colors)=>{
    const g=c.createLinearGradient(x,y,X,Y)
    colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k))
    return g
  }
  function paper(x,y,w,h,color){
    rect(x,y,w,h,color)
    rect(x+1,y+2,w*.09,h-2,'#fffbf04f')
    rect(x+w*.86,y,w*.14,h,'#15091252')
    const rows=Math.floor(r()*4)+1
    for(let i=0;i<rows;i++)rect(x+w*.17,y+h*.2+3*i,w*(.28+.47*r()),1.6,'#291b1fa3')
    rect(x+w*.1,y+h*.61,w*.69,h*.108,pick(palette))
  }
  function interior(name) {
    const pharmacy=name==='botica', books=name==='libros', parts=name==='repuestos', phones=name==='celulares'
    const food=name==='gastronomia', textiles=name==='telas', tools=name==='ferreteria'
    const clothes=name==='ropa', optics=name==='optica', shoes=name==='zapatos', fruit=name==='frutas'
    rect(0,0,384,384,grad(0,0,58,370,pharmacy?'#aac3b3':'#2a2a2b','#49433b','#1f1d20'))
    rect(0,0,384,56,grad(0,0,0,56,'#201f25','#6a6654','#322d29'))
    for(let i=0;i<3;i++)rect(25+i*122,27,86,3.7,'#fffde9')
    const rows=clothes?2:books?7:phones||textiles||fruit?5:shoes||pharmacy||optics?6:4
    for(let i=0;i<rows;i++){
      const h=319/rows,y=51+(i+1)*h
      rect(0,y-h,384,h,grad(0,y-h,0,y,'#0706079c','#0000','#07071a26'))
      for(let x=4;x<378;){
        const w = books ? 5+12*r() : clothes ? 59 : shoes ? 52 : optics ? 39 : phones ? 26 : tools ? 23 : parts ? 55 : food ? 49 : textiles||fruit ? 64 : 16+r()*17
        const top=y-(.48+.46*r())*h, tone=pick(palette)
        if(clothes) {
          const k=y-h+8
          rect(x+29,k-5,2,18,'#a8a6a4')
          c.fillStyle=tone
          c.beginPath()
          for(const [u,v] of [[1,23],[19,10],[24,13],[33,13],[40,10],[58,23],[56,61],[46,60],[44,37],[48,116],[12,116],[14,37],[3,61]]) c.lineTo(x+u,k+v)
          c.fill()
          for(let j=0;j<10;j++)rect(x+13+r()*31,k+39,1+r()*2,44+r()*30,'#15091322')
          rect(x+12,k+40,34,3,'#ffffff36')
          oval(x+30,k+15,6,5,'#17172399')
        }else if(optics){
          const yy=y-h*.41
          rect(x+1,yy,36,2,'#ceb485')
          for(const xx of [x+10,x+27]){
            oval(xx,yy,8.1,6.7,'#121314')
            oval(xx,yy,6.7,5.4,r()<.49?'#817762':'#3c4b4c')
            rect(xx-3,yy-4,5,1,'#ffffffa8')
          }
          rect(x+15,yy+9,10,6,'#cec5ae')
        }else if(fruit){
          rect(x,y-31,w-3,31,pick(['#90613d','#855c39','#345139']))
          const fruitCol=pick(['#c9993a','#9f3125','#9eaa52','#618441','#bd6637'])
          for(let j=0;j<26;j++){
            const a=x+5+r()*(w-12),b=y-18-r()*23
            oval(a,b,5,6,fruitCol)
            oval(a-2,b-2,1.5,2,'#fff6d86b')
          }
          rect(x,y-14,w-3,3,'#bd9c70')
        }else if (parts){
          const a=x+24
          // Almacenes de Pagador. Rodamientos y correas colgadas, filtros
          // en su caja, aceites y resortes sobre estanterías angostas.
          const pieza = (Math.floor(x/56)+i*3)%6
          if(pieza===0 || pieza===5){
            for(const k of [0,1]){
              const A=a-8+k*18
              oval(A,y-39,13,26,'#17191e')
              oval(A,y-39,10.1,23,'#383532')
              oval(A,y-39,8.7,21,'#201e1d')
              rect(A-5,y-61,11,8,k===0?'#f2c355':'#b64236')
              rect(A-1,y-71,2,9,'#afa8a3')
            }
          }else if(pieza===1 || pieza===4){
            const cols=pieza===1?3:2
            for(let k=0;k<cols;k++){
              const b=47/cols
              for(let l=0;l<(k%2===0?3:2);l++)paper(x+k*(b+1),y-17-l*17,b,16,pick(palette))
            }
          }else if(pieza===2){
            for(let k=0;k<2;k++){
              const X=x+25*k
              rect(X+4,y-51,16,13,'#cebf92')
              rect(X+1,y-42,22,41,tone)
              rect(X+2,y-35,19,13,'#ead891')
              rect(X+14,y-38,7,37,'#29171242')
              rect(X+1,y-38,2,36,'#fffef974')
              rect(X+2,y-32,14,4,'#b83524')
            }
          }else{
            oval(a,y-25,22,24,'#18191d')
            oval(a,y-25,16,17,'#989692')
            for(let j=0;j<6;j++)oval(a+10*Math.cos(1.047*j),y-25+10*Math.sin(1.047*j),4,4.6,'#343237')
            oval(a,y-25,4,4,'#cfb789')
          }
        }else if(shoes){
          oval(x+21,y-11,20,7,tone)
          rect(x+1,y-24,16,14,tone)
          rect(x,y-7,41,3,'#ede1cd')
          for(let j=0;j<4;j++)rect(x+15+j*3,y-19+j*1.5,2,5,'#e2d8c6')
        }else if(textiles){
          for(let j=0;j<6;j++){
            rect(x,y-9-j*9,w-3,8,pick(palette))
            for(let k=0;k<8;k++)rect(x+2+r()*(w-6),y-8-j*9,1,6,'#f1e1bf5c')
            rect(x,y-4-j*9,w-3,2,'#1b162a42')
          }
        }else if(phones){
          rect(x+2,y-47,22,43,'#10131b')
          rect(x+4,y-43,18,32,grad(x,y-43,x+18,y-15,tone,'#252734'))
          rect(x+6,y-7,15,4,'#e0c596')
        }else if(food){
          for(let j=0;j<6;j++)oval(x+8+r()*32,y-8-j*4,12,7,pick(['#c98033','#e6b15d','#966037']))
          rect(x,y-5,w,4,'#ded9cf')
        }else if(tools){
          rect(x+6,y-58,5,51,'#b0ada1')
          rect(x+4,y-28,9,25,tone)
          rect(x+2,y-59,13,9,'#787773')
        }else{
          paper(x,top,w-1,y-top,pharmacy?pick(['#f3ece1','#bfcfc1','#d2d5c4']):tone)
          if(pharmacy) rect(x,top+6,w-1,4,pick(palette))
        }
        x+=w+1
      }
      rect(0,y-2,384,5,pharmacy?'#c4d6d5':'#866b51')
      rect(0,y+2,384,2,'#191921')
    }
    for(const x of [0,189,380]) rect(x,0,4,384,'#27283198')
    rect(0,0,384,384,grad(0,0,388,0,'#06061073','#34404b15','#06061629','#13101d70'))
    rect(0,0,384,384,grad(45,0,320,384,'#7da2b635','#fafafa14','#68839513','#1614195a'))
  }
  for(const [i,name] of tiles.entries()){
    c.save()
    c.translate((i%8)*384,Math.floor(i/8)*384)
    c.beginPath();c.rect(0,0,384,384);c.clip()
    if (i<=5) {
      const green=name==='verde', blue=name==='espejo'
      rect(0,0,384,384,grad(0,0,22,384,green?'#40716b':blue?'#5c889f':'#3c4b5a',green?'#244d4a':blue?'#314956':'#20262d',green?'#4e7873':blue?'#526573':'#384047'))
      for(let x=0;x<384;x+=28){
        const h=65+r()*160
        rect(x,384-h,28,h,'#10152635')
        for(let j=0;j<h-16;j+=28)rect(x+5,391-h+j,13,12,'#aac5ce16')
      }
      if (name==='visillo'||name==='cortina'){
        const end=name==='visillo'?384:116
        const lace=name==='visillo'?new Path2D():null
        for(let k=0;k<2;k++) for(let x=0;x<end;x+=9+r()*8) {
          const a=k===0?x:384-x
          const y=17+6*r()
          rect(a,y,15,384,grad(a,y,a+16,y,'#9b887871','#dbd4bf9c','#8e796b6c','#514f4a6e'))
          if(lace)for(let j=1;j<42;j++)lace.rect(a+4+2*sin(j),y+j*8,4,3)
        }
        if(lace){c.fillStyle='#ebede13a';c.fill(lace)}
      }
      if(name==='oficina')for(let j=0;j<29;j++)rect(0,10*j,384,7,'#c3bca572')
      for(let j=0;j<8;j++)rect(r()*384,0,1+r()*6,384,'#ffffff0a')
      rect(0,0,384,384,grad(0,0,64,300,'#090b1044','#fff0','#b6dbe012','#17252d14'))
    }else if(name==='malla'){
      rect(0,0,384,384,'#262828')
      c.strokeStyle='#a7a89b';c.lineWidth=2;c.beginPath()
      for(let y=0;y<384;y+=16)for(let x=0;x<384;x+=32){
        c.moveTo(x,y);c.lineTo(x+16,y+16);c.lineTo(x+32,y)
      }
      c.stroke()
    }else if (name==='madera'||name==='porton'){
      rect(0,0,384,384,'#704538')
      const plankGrain=new Path2D()
      for(let x=0;x<384;x+=32){
        rect(x,0,31,384,grad(x,0,x+32,0,'#38201a','#995e3e','#77442b','#48281b'))
        for(let k=0;k<19;k++) plankGrain.rect(x+r()*31,r()*384,1,r()*200)
      }
      c.fillStyle='#23121242';c.fill(plankGrain)
      if(name==='madera')for(let j=0;j<3;j++)for(let k=0;k<2;k++){
        const x=13+185*k,y=13+124*j
        rect(x,y,169,111,'#381d15');rect(x+4,y+3,162,105,'#946044');rect(x+9,y+6,151,100,'#4b2820');rect(x+14,y+10,141,89,'#72402d')
      }
      const grainLight=new Path2D(),grainDark=new Path2D()
      for(let x=0;x<720;x++)(r()>.5?grainLight:grainDark).rect(r()*384,r()*384,.5+r()*1.7,r()*67)
      c.fillStyle='#eba6601c';c.fill(grainLight)
      c.fillStyle='#1507002e';c.fill(grainDark)
      for(const x of [20,350])for(const y of [33,307]){rect(x,y,10,33,'#251e1c');rect(x,y,10,1,'#bb8858')}
    }else if (i>=8&&i<16||i>=24&&i<=27) interior(name)
    else if(name==='cortinaMetal'||name==='cochera'||name==='metal'){
      const roll=name==='cortinaMetal'
      rect(0,0,384,384,'#a5a4a1')
      for(let j=0;j<384;j+=roll?11:22) {
        const t=roll?grad(0,j,0,j+11,'#6c6a68','#f7f5f3','#cac9c5','#868785'):grad(j,0,j+22,0,'#aaa9a5','#dadad9','#e9e7e0','#989590')
        if(roll)rect(0,j,384,11,t)
        else rect(j,0,22,384,t)
      }
      for(let j=0;j<100;j++)rect(384*r(),384*r(),1.5,100*r(),'#592c1445')
      if(name==='cochera')for(let j=0;j<4;j++){rect(0,j*123,384,8,'#716e6b');rect(j*125,0,8,384,'#838386')}
      rect(0,0,384,384,grad(0,0,0,384,'#080811a9','#0000','#14080315','#190f0f45'))
    }else if (name==='lona'){
      rect(0,0,384,384,'#fffffa')
      for(let j=0;j<384;j+=7)rect(j,0,6,384,grad(j,0,j+7,0,'#18111523','#fff0','#1a0b1123'))
      rect(0,0,384,384,grad(0,0,0,384,'#33303766','#fff0','#fff1','#0e09082e'))
    }else if(name==='afiches'){
      rect(0,0,384,384,'#73685c')
      for(let j=0;j<19;j++)paper(r()*360-10,r()*360-10,53+r()*87,65+r()*88,pick(palette))
    }else {
      const brick=name==='ladrillo',stone=name==='piedra',wall=name==='estuco'||name==='cemento'
      const a=brick?64:stone?96:64,b=brick?27:stone?42:64
      rect(0,0,384,384,'#a59b8f')
      for(let j=0;j<384;j+=b)for(let k=-(brick||stone?(j/b)%2*a/2:0);k<384;k+=a){
        const tone=brick?pick(['#d58862','#bd7354','#be6750','#bd6047','#b67455','#db9278']):wall?'#f4f2ee':pick(['#dedcd7','#e7e5e0','#d1cfc8','#f0ede7'])
        rect(k,j,a-(wall?0:2),b-(wall?0:2),tone)
        if(stone){rect(k,j,a-3,3,'#fffdf5aa');rect(k+4,j+5,a-10,b-10,'#2e221120')}
      }
      if(wall){
        c.fillStyle='#59342313'
        c.beginPath()
        for(let k=0;k<(name==='estuco'?36:14);k++){
          const a=r()*384,b=r()*384,t=r()*12
          for(let j=0;j<40;j++){
            const cx=a+t*(r()-.5)*2,cy=b+t*(r()-.5),rx=r()*t*.52,ry=.5+r()*t*.32
            c.moveTo(cx+rx,cy)
            c.ellipse(cx,cy,rx,ry,0,0,Math.PI*2)
          }
        }
        c.fill()
      }
    }
    c.restore()
  }
  c.fillStyle=c.createPattern(getSpeckleTile(),'repeat')
  c.fillRect(0,0,3072,1536)
  if (speckleTile) {
    speckleTile.width = 0
    speckleTile.height = 0
    speckleTile = null
  }
  return cv
}

let cachedCentro=null
export function materialesCentro() {
  const scale = isPhone() ? .375 : isCoarse() ? .5 : 1
  if(cachedCentro && cachedCentro.scale===scale) return cachedCentro.tex
  const tex=new T.CanvasTexture(null)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  let cv=null
  let baked=false
  Object.defineProperty(tex.source,'data',{
    configurable:true,
    enumerable:true,
    get(){
      if(!baked){
        baked=true
        cv=bakeCentro(scale)
      }
      return cv
    },
    set(v){
      cv=v
    },
  })
  releaseCanvasOnUpload(tex)
  tex.addEventListener('dispose',()=>{
    if(cachedCentro?.tex===tex) cachedCentro=null
    if(cv){ cv.width=0; cv.height=0; cv=null }
  })
  cachedCentro={scale,tex}
  return tex
}
