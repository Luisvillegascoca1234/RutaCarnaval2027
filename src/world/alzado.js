import * as T from 'three'
import { random } from './path'
import { lantern } from './lantern'
import { swatches } from './materialesCentro'

const tint = new T.Color()
const { sin, cos, PI, hypot } = Math
const sides = [-1, 1]

// Coordenadas de alzado en metros. x=0 a la izquierda al mirar desde la
// calle. d positivo sobresale hacia la acera. Se acumula en las mismas
// mallas de cada celda, sin objetos de escena por ventana o por letra.
export function alzado(w, models, paint, signs, text) {
  const { x, z, u, v, width: W, h: H } = w
  const yaw = Math.atan2(-v, u)
  const retiro=w.front.retiro||0
  const pt = (a, y, d) => [x + u * (W / 2 - a) + v * (d-retiro), y, z + v * (W / 2 - a) - u * (d-retiro)]
  // Lienzo auxiliar para los muros medianeros y los retornos de un patio.
  function plano(x1,d1,x2,d2) {
    const [x,,z]=pt((x1+x2)/2,0,(d1+d2)/2)
    const [a,,b]=pt(x1,0,d1),width=hypot(x2-x1,d2-d1)
    return alzado({...w,start:false,end:false,limites:undefined,x,z,width,u:2*(a-x)/width,v:2*(b-z)/width,front:{...w.front,retiro:0}},models,paint,signs,text)
  }
  const box = (a, y, d, width, h, depth, c, pitch = 0) =>
    models.box(...pt(a, y, d), width, h, depth, c, yaw, pitch)
  const quad = (a, b, c, d, col) => models.quad(pt(...a), pt(...b), pt(...c), pt(...d), tint.set(col))
  const panel = (a, y, d, width, h, col, tile) => {
    const l = a - width / 2, r = a + width / 2, lo = y - h / 2, hi = y + h / 2
    const out = tile ? paint : models
    out.quad(pt(l, lo, d), pt(r, lo, d), pt(r, hi, d), pt(l, hi, d), tint.set(col), ...(tile ? swatches[tile] : []))
  }
  // Paño con la muestra repetida a un tamaño fijo en metros. La trama
  // sigue el origen del alzado, de modo que las hiladas continúan de un
  // machón al dintel vecino. Las piezas del borde recortan la muestra.
  const mosaico = (a, y, d, width, h, col, tile, sw, sh) => {
    const [u0, u1, v0, v1] = swatches[tile]
    const l = a - width / 2, r = a + width / 2, lo = y - h / 2, hi = y + h / 2
    for (let x = l; x < r - 1e-4;) {
      const fx = x / sw - Math.floor(x / sw + 1e-6), X = Math.min(r, x + (1 - fx) * sw)
      for (let b = lo; b < hi - 1e-4;) {
        const fy = b / sh - Math.floor(b / sh + 1e-6), B = Math.min(hi, b + (1 - fy) * sh)
        paint.quad(pt(x, b, d), pt(X, b, d), pt(X, B, d), pt(x, B, d), tint.set(col),
          u0 + (u1 - u0) * fx, u0 + (u1 - u0) * (fx + (X - x) / sw),
          v0 + (v1 - v0) * fy, v0 + (v1 - v0) * (fy + (B - b) / sh))
        b = B
      }
      x = X
    }
  }
  // turn orienta la cara hacia la calle. roll permite girar la palabra
  // entera en el plano del letrero, como en las cortinas pintadas.
  const label = (word, a, y, d, width, h, col, turn = 0, roll = 0) => {
    if (!word || !signs) return
    const u = cos(turn), v = sin(turn), c = cos(roll), l = sin(roll)
    text(signs, word, Math.min(width, /^[Ii1]$/.test(word)?h*.372:word.length*h*1.26), h,
      (s, t) => {
        const x = s * c - t * l
        return [a + x * u, y + s * l + t * c, d + x * v]
      }, col, pt)
  }
  const line = (a, y, b, top, d, size, col) => {
    const q = size / (2 * hypot(b - a, top - y) || 1)
    const dx = (top - y) * q, dy = (a - b) * q
    quad([a-dx,y-dy,d], [b-dx,top-dy,d], [b+dx,top+dy,d], [a+dx,y+dy,d], col)
  }
  const band = (y, h, depth, col, d = 0) => box(W / 2, y, d + depth / 2, W, h, depth, col)
  // Arco elíptico, con intradós visible incluso mirando de costado.
  function arch(a, y, d, rx, ry, rim, col, fill, n = 18, recess = .105) {
    const p = (i, t, z) => [a + cos(PI * i / n) * (rx + t), y + sin(PI * i / n) * (ry + t), z]
    for (let i = 0; i < n; i++) {
      if (fill != null) quad([a,y,d-recess],p(i,0,d-recess),p(i+1,0,d-recess),[a,y,d-recess],fill)
      quad(p(i,0,d),p(i+1,0,d),p(i+1,rim,d),p(i,rim,d),col)
      if (recess) quad(p(i,0,d-recess),p(i+1,0,d-recess),p(i+1,0,d),p(i,0,d),col)
    }
  }
  function round(a, lo, hi, d, r, col, rt = r, n = 10) {
    const p = (i, radius, y) => [a+radius*cos(2*PI*i/n),y,d+radius*sin(2*PI*i/n)]
    for (let i = 0; i < n; i++) quad(p(i,r,lo),p(i+1,r,lo),p(i+1,rt,hi),p(i,rt,hi),col)
  }
  function ring(a, y, d, rx, ry, thick, col, n = 12) {
    const p = (i, t) => [a+(rx+t)*cos(2*PI*i/n),y+(ry+t)*sin(2*PI*i/n),d]
    for (let i = 0; i < n; i++) quad(p(i,0),p(i+1,0),p(i+1,thick),p(i,thick),col)
  }
  function frame(a, y, d, width, h, c, t = .069, depth = .116) {
    for (const s of sides) {
      box(a+s*(width+t)*.5,y,d-depth/2,t,h,depth,c)
      box(a,y+s*(h+t)*.5,d-depth/2,width+2*t,t,depth,c)
    }
  }
  function railing(a, bottom, d, width, h, color, ornament = false) {
    for (const dy of [0.054, h-.136, h]) box(a,bottom+dy,d,width,.04,.05,color)
    const count = Math.max(2,Math.round(width/(ornament ? .345 : .155)))
    for(let i=0;i<=count;i++){
      const x = a - width/2 + i*width/count
      panel(x,bottom+h/2,d,.029,h,color)
      if(ornament && i<count){
        const cx = x + width/count*.5
        ring(cx,bottom+h*.59,d+.006,width/count*.44,h*.213,.017,color)
        ring(cx,bottom+h*.255,d+.006,width/count*.29,h*.115,.018,color,8)
      }
    }
  }
  function flag(a,y,d,width,height,colors) {
    const point = (i,t) => {
      const f=i/8
      return [a+f*width,y+height*(.5-t)-.28*f+.049*sin(8*f),d+(.045+.135*f)*sin(10*f+t*1.3)]
    }
    for(let i=0;i<8;i++) for (const [j,c] of colors.entries()) {
      const s=j/colors.length,t=(j+1)/colors.length
      quad(point(i,s),point(i+1,s),point(i+1,t),point(i,t),c)
    }
  }
  function lamp(a,y,d) {
    lantern((x,...args)=>box(a-x,...args),(p,q,r,s,c)=>quad(...[p,q,r,s].map(([x,y,d])=>[a-x,y,d]),c),0,y,d)
  }
  function grille(a,y,d,b,h,step,c) {
    const n=Math.ceil(b/step)
    for(let i=0;i<n;i++) for (const s of sides) {
      const x = a - b/2 + (i+.5)*b/n
      for (let j=0;j<4;j++) {
        const f=s*(j%2 ? -1 : 1)*b/(2*n)
        line(x-f,y-h/2+j*h/4,x+f,y-h/2+(j+1)*h/4,d,.02,c)
      }
    }
  }
  // Árbol del lote, de la biblioteca de arboles/. Sólo lo planta la celda, no
  // el detalle que se añade de cerca.
  function arbol(a, d, h, porte, o, y = 0) {
    if (!models.arboleda) return
    const [x, , z] = pt(a, 0, d), [especie, alto, forma] = models.reparto?.(x, z, h, porte) ?? ['olmo', h]
    models.arboleda.plantar(x, y, z, alto, especie, { ...forma, ...o })
  }
  return { arbol,W,H,w,p:w.front,pt,plano,box,quad,panel,mosaico,band,line,label,arch,round,ring,frame,railing,flag,lamp,grille,r:random(w.seed) }
}
