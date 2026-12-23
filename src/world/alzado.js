import { pasta } from './carpinteria'
import { CHAPA, HIERRO, MADERA, TABLA, TELA, Tinta } from './materia'
import { random } from './path'
import { lantern } from './lantern'
import { swatches } from './materialesCentro'

const tint = new Tinta()
const { sin, cos, PI, hypot } = Math
const sides = [-1, 1]

// Vidrios y vitrinas: cada hueco toma su propio trozo de la muestra, a veces
// del revés, para que dos ventanas vecinas no repitan el mismo reflejo ni los
// mismos estantes. En un hueco angosto se recorta en vez de apretar el género.
const POR_HUECO = new Set(['cristal','visillo','cortina','oficina','verde','espejo',
  'libros','botica','telas','ropa','abarrotes','celulares','gastronomia','optica',
  'frutas','zapatos','ferreteria','repuestos'])
// Materiales con pieza: ancho y alto de su muestra en la pared, y piezas por
// hilada. Así un ladrillo mide lo mismo en un machón que en una medianera.
const PIEZA = { ladrillo: [2.3, 2.1, 10], piedra: [2.4, 1.8, 4], azulejos: [1.2, 1.2, 6], baldosa: [1.5, 1.5, 6] }
const suerte = (x, y, z) => {
  const t = sin(x * 12.9898 + y * 37.719 + z * 78.233) * 43758.5453
  return t - Math.floor(t)
}

// Un listón suelto se reconoce por su tamaño y su color: barra de hierro o
// madera, con la veta a lo largo. Los claros quedan como los pida cada casa.
const liston = (c, b, h, fondo = 0) => {
  const largo = Math.max(b, h, fondo)
  if (largo < .5 || b + h + fondo - largo - Math.min(b, h, fondo) > .17) return c
  if (c < 1 << 24) {
    const m = pasta(c)
    if (m === CHAPA) return c
    c |= m
  }
  return c >>> 24 === MADERA >>> 24 && h < largo ? c - MADERA + TABLA : c
}

const oscura = (c) => c < 1 << 24 && Math.max(c >> 16, c >> 8 & 255, c & 255) < 0x5a
const PAPELES = [0xffffff, 0xf1ead9, 0xe3d6b8, 0xcfcbc2, 0xffffff, 0xb9b1a2].map((c) => new Tinta(c))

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
    models.box(...pt(a, y, d), width, h, depth, liston(c, width, h, depth), yaw, pitch)
  const quad = (a, b, c, d, col) => models.quad(pt(...a), pt(...b), pt(...c), pt(...d), tint.set(col))
  let hueco = [0, 0, 0, 0, 9]
  // Carteles pegados uno a uno. Un aviso o una revista es uno solo; un tablero
  // se reparte con huecos de pared, papeles torcidos, rasgados o comidos por el
  // sol, y todos caben enteros.
  function carteles(a, y, d, width, h, col) {
    const [u0, u1, v0, v1] = swatches.afiches, U = (u1 - u0) / 5, V = (v1 - v0) / 4
    const [X, , Z] = pt(a, y, d), azar = (i, j) => suerte(X + i * 1.7, y + j * 2.3, Z)
    const suelto = width < .75 && h < 1
    // Dentro de un local los carteles van en la luna, con el papel detrás.
    const [l, r, lo, hi, fondo] = hueco, luna = !suelto && a - width / 2 > l - .02 && a + width / 2 < r + .02 &&
      y - h / 2 > lo - .02 && y + h / 2 < hi + .02 && h > (hi - lo) * .75 && d > fondo && d < fondo + .1
    if (luna) {
      panel(a, y, d, width, h, col, 'libros')
      d += .006
    }
    const n = suelto ? 1 : Math.max(1, Math.floor(width / .54)), m = suelto ? 1 : Math.max(1, Math.floor(h / .72))
    const paso = width / n, alza = h / m
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const k = azar(i, j), q = azar(j + 9, i + 4), s = azar(i + 21, j + 13)
      if (!suelto && n * m > 2 && k < (luna ? .62 : j === 0 ? .55 : .34)) continue
      const b = suelto ? width : Math.min(paso * .9, .36 + .1 * q), t = suelto ? h : Math.min(alza * .88, b * 1.38)
      const x = a - width / 2 + paso * (i + .5) + (suelto ? 0 : (paso - b) * (s - .5) * .7), c = y - h / 2 + alza * (j + .5) + (suelto ? 0 : (alza - t) * (q - .5) * .7)
      const giro = suelto ? 0 : (s - .5) * .11, cg = cos(giro), sg = sin(giro)
      // Lo rasgado pierde el pie, en diagonal; lo viejo amarillea y se apaga.
      const falta = !suelto && s > .7 ? .2 + .4 * q : 0, sesgo = falta && (k > .6 ? .13 : -.1)
      const fila = Math.floor(q * 3.99), hoja = Math.floor(s * 41 % 1 * 4.99)
      const p = (g, w) => pt(x + g * b * cg - w * t * sg, c + g * b * sg + w * t * cg, d + .004 * ((i + j) % 2))
      tint.set(col)
      if (!suelto) tint.multiply(PAPELES[Math.floor(k * 97 % 1 * PAPELES.length)])
      paint.quad(p(-.5, falta - .5 + sesgo), p(.5, falta - .5 - sesgo), p(.5, .5), p(-.5, .5), tint,
        u0 + U * (hoja + .03), u0 + U * (hoja + .97), v0 + V * (fila + .02 + falta * .94), v0 + V * (fila + .98))
    }
  }
  const panel = (a, y, d, width, h, col, tile) => {
    const l = a - width / 2, r = a + width / 2, lo = y - h / 2, hi = y + h / 2
    if (!tile && width > .6 && h > 1.2) hueco = oscura(col) ? [l, r, lo, hi, d] : hueco
    if (!tile) return models.quad(pt(l, lo, d), pt(r, lo, d), pt(r, hi, d), pt(l, hi, d), tint.set(liston(col, width, h)))
    if (tile === 'afiches') return carteles(a, y, d, width, h, col)
    const pieza = PIEZA[tile]
    if (pieza && (width > pieza[0] * 1.2 || h > pieza[1] * 1.2)) return mosaico(a, y, d, width, h, col, tile, ...pieza)
    let [u0, u1, v0, v1] = swatches[tile]
    let n = 1
    if (pieza) {
      // Un paño chico enseña sólo las piezas que le caben, desde una entera.
      const [X, , Z] = pt(a, y, 0), k = suerte(X, y, Z), U = u1 - u0, V = v1 - v0
      const b = Math.min(1, width / pieza[0]), t = Math.min(1, h / pieza[1])
      u0 += U * Math.floor((1 - b) * pieza[2] * k) / pieza[2]
      u1 = u0 + U * b
      v1 = v0 + V * t
    }
    if (POR_HUECO.has(tile)) {
      const [X, , Z] = pt(a, y, 0), k = suerte(X, y, Z), forma = width / h
      if (forma < .75) {
        const parte = (u1 - u0) * Math.max(.34, forma / .85)
        u0 += (u1 - u0 - parte) * k
        u1 = u0 + parte
      } else if (forma > 2.3) n = Math.min(4, Math.round(forma / 1.4))
      if (k * 7 % 1 > .5) [u0, u1] = [u1, u0]
    }
    for (let i = 0; i < n; i++) {
      const L = l + width * i / n, R = l + width * (i + 1) / n, giro = i % 2
      paint.quad(pt(L, lo, d), pt(R, lo, d), pt(R, hi, d), pt(L, hi, d), tint.set(col), giro ? u1 : u0, giro ? u0 : u1, v0, v1)
    }
  }
  // Paño con la muestra repetida a un tamaño fijo en metros. La trama
  // sigue el origen del alzado, de modo que las hiladas continúan de un
  // machón al dintel vecino. Las piezas del borde recortan la muestra. En los
  // materiales con pieza cada altura corre unas cuantas piezas a un lado, para
  // que una medianera alta no enseñe la muestra apilada.
  const mosaico = (a, y, d, width, h, col, tile, sw, sh) => {
    const [u0, u1, v0, v1] = swatches[tile], n = PIEZA[tile]?.[2]
    const l = a - width / 2, r = a + width / 2, lo = y - h / 2, hi = y + h / 2
    for (let b = lo; b < hi - 1e-4;) {
      const j = Math.floor(b / sh + 1e-6), fy = b / sh - j, B = Math.min(hi, b + (1 - fy) * sh)
      const corre = n ? Math.floor(n * suerte(w.seed, j, 1)) / n : 0
      for (let x = l; x < r - 1e-4;) {
        const q = x / sw + corre, fx = q - Math.floor(q + 1e-6), X = Math.min(r, x + (1 - fx) * sw)
        paint.quad(pt(x, b, d), pt(X, b, d), pt(X, B, d), pt(x, B, d), tint.set(col),
          u0 + (u1 - u0) * fx, u0 + (u1 - u0) * (fx + (X - x) / sw),
          v0 + (v1 - v0) * fy, v0 + (v1 - v0) * (fy + (B - b) / sh))
        x = X
      }
      b = B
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
      quad(p(i+1,0,d),p(i,0,d),p(i,rim,d),p(i+1,rim,d),col)
      if (recess) quad(p(i+1,0,d-recess),p(i,0,d-recess),p(i,0,d),p(i+1,0,d),col)
    }
  }
  function round(a, lo, hi, d, r, col, rt = r, n = 10) {
    const p = (i, radius, y) => [a+radius*cos(2*PI*i/n),y,d+radius*sin(2*PI*i/n)]
    for (let i = 0; i < n; i++) quad(p(i+1,r,lo),p(i,r,lo),p(i,rt,hi),p(i+1,rt,hi),col)
  }
  function ring(a, y, d, rx, ry, thick, col, n = 12) {
    const p = (i, t) => [a+(rx+t)*cos(2*PI*i/n),y+(ry+t)*sin(2*PI*i/n),d]
    for (let i = 0; i < n; i++) quad(p(i+1,0),p(i,0),p(i,thick),p(i+1,thick),col)
  }
  function frame(a, y, d, width, h, c, t = .069, depth = .116) {
    for (const s of sides) {
      box(a+s*(width+t)*.5,y,d-depth/2,t,h,depth,c)
      box(a,y+s*(h+t)*.5,d-depth/2,width+2*t,t,depth,c)
    }
  }
  function railing(a, bottom, d, width, h, color, ornament = false) {
    if (color < 1 << 24) color |= HIERRO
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
      quad(point(i+1,s),point(i,s),point(i,t),point(i+1,t),TELA|c)
    }
  }
  function lamp(a,y,d) {
    lantern((x,...args)=>box(a-x,...args),(p,q,r,s,c)=>quad(...[p,q,r,s].map(([x,y,d])=>[a-x,y,d]),c),0,y,d)
  }
  function grille(a,y,d,b,h,step,c) {
    if (c < 1 << 24) c |= HIERRO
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
    if (!models.arboleda?.plantar) return
    const [x, , z] = pt(a, 0, d), [especie, alto, forma] = models.reparto?.(x, z, h, porte) ?? ['olmo', h]
    models.arboleda.plantar(x, y, z, alto, especie, { ...forma, ...o })
  }
  const planta = (que, puntos, ...resto) => models.apuntar?.(que, puntos.map((p) => pt(...p)), resto)
  return { arbol,planta,W,H,w,p:w.front,paint,models,pt,plano,box,quad,panel,mosaico,band,line,label,arch,round,ring,frame,railing,flag,lamp,grille,r:random(w.seed) }
}
