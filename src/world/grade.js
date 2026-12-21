import * as T from 'three'

// Subida desde Presidente Montes hasta Petot. El cambio de rasante sigue
// los cruces de las manzanas. Pendiente inferida de las vistas de Mier y
// Bolívar, no una nivelación topográfica. La Cívica tiene su propia rampa.
const A = 0.958,
  B = 0.287,
  end = 368,
  slope = 0.066
export const uphill = (x, z) => -A * (x + 1040) - B * (z - 1131)
// Relieve local de Conchupata. El plano oriental sigue la traza de las
// gradas de Montesinos. Los otros tres devuelven la rasante al plano de
// la ciudad antes de la Ranchería y de Cochabamba. Alturas estimadas.
const cx = -817.8, cz = 754.2, mid = 775.45, skew = 0.06336, scale = 0.68, rise = 0.097
const u = (x, z) => x - cx + skew * (z - mid)
const v = (x, z) => (z - cz) * scale
// En la cima, la explanada del Faro y el paso a los pies del teatro
// comparten una meseta. Desde la arista oriental se sigue bajando por
// las mismas gradas. Las distancias aquí se miden sobre los ejes u y v.
const oeste = 64.8, norte = 19.176
const meseta = (x, z) => {
  const a = u(x,z), b = v(x,z)
  return Math.max(0, 100 - Math.max(0, a, -a-oeste, b, -b-norte))
}
// Chaflán suroeste. Caro pasa al pie de la escalinata de Presidente
// Montes y la calle de arriba continúa hacia Washington. El plano
// queda por encima del resto del cerro fuera de ese rincón.
const presX=1.054, presZ=1.26, presBase=85.3
const presidente=(x,z)=>presBase+presX*(x+902)-presZ*(z-738)
// El segundo plano devuelve el suelo a la pendiente anterior antes de
// las fachadas de Cochabamba. Ambos se encuentran al pie de las gradas.
const pieX=.41, pieZ=.245, pieBase=23.3
const bajoCaro=(x,z)=>pieBase+pieX*(x+918)+pieZ*(z-771)
const ladera=(x,z)=>Math.max(presidente(x,z),bajoCaro(x,z))
const cerro=(x,z)=>Math.max(0,Math.min(meseta(x,z),ladera(x,z)))*rise
// Entre La Plata y Presidente Montes suben por gradas León y Rodríguez.
// La pendiente se abre en abanico al norte de Avaroa. En el parque
// vuelve al suelo anterior antes del estanque, el busto y el teatro.
// Cada plano [x0,z0,dx,dz] se usa en el terreno, la cámara y el shader.
const altoLeon=5.811
const planosLeon=[
  [-805.42,527.85,-.168,-.0086],
  [-812.06,574,-.122,-.0709],
  [-995,528,.073,0],
  [-850,299,0,.084],
  [-855,660,0,-.071],
]
const alturaPlano=([a,b,u,v],x,z)=>u*(x-a)+v*(z-b)
function subidaLeon(x,z){
  if(z<=299||z>=660||x>=-793||x<=-995)return 0
  let h=altoLeon
  for(const plano of planosLeon)h=Math.min(h,alturaPlano(plano,x,z))
  return Math.max(0,h)
}

// Al incorporar cada plano sólo hay que cortar sus intersecciones
// con la superficie acumulada. Las caras previas ya son planas.
function recortarLeon(p,i,uv,rgb){
  const caras=[]
  for(let j=0;j<i.length;j+=3){
    const a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
    if(Math.min(p[a],p[b],p[c])>=-793||Math.max(p[a],p[b],p[c])<=-995||
      Math.min(p[a+2],p[b+2],p[c+2])>=660||Math.max(p[a+2],p[b+2],p[c+2])<=299)continue
    caras.push(j)
  }
  if(!caras.length)return
  let perfil=()=>altoLeon
  for(const plano of planosLeon){
    const antes=perfil,nuevo=(x,z)=>alturaPlano(plano,x,z)
    cortar(p,i,uv,rgb,(x,z)=>nuevo(x,z)-antes(x,z),[0],caras)
    perfil=(x,z)=>Math.min(antes(x,z),nuevo(x,z))
  }
  cortar(p,i,uv,rgb,perfil,[0],caras)
}

export const enLaderaFaro = (x,z) => cerro(x,z)>0 || subidaLeon(x,z)>0
export const altitude = (x, z) => Math.max(0, Math.min(end, uphill(x, z))) * slope + cerro(x, z) + subidaLeon(x,z)

// Compensar sólo el predio recién dibujado. La fachada, sus relieves,
// los rótulos y el techo pueden ir en mallas distintas. El zócalo
// absorbe la diferencia de cota sin levantar el umbral de la acera.
export function nivelarPredio(cota, p, inicio) {
  for (let i = inicio; i < p.length; i += 3) {
    const diferencia = cota - altitude(p[i], p[i + 2])
    const y = p[i + 1] - 0.15
    // La transición debe crecer en la parte alta de un solar largo
    // para que la cota de una hilada nunca invierta la de la anterior.
    const base = Math.max(0.96, 0.48 - diferencia)
    if (y > 0) p[i + 1] += diferencia * Math.min(1, y / base)
  }
}

// Un triángulo de calzada, de acera o de pintura no debe salvar el cambio
// de pendiente como una cuerda. Se subdividen sólo los que lo cruzan.
export function divideGrade(p, i, uv, rgb) {
  cortar(p, i, uv, rgb, uphill, [0, end])
  recortarLeon(p,i,uv,rgb)
  // Sólo hay que cortar los triángulos que pueden tocar la loma.
  // Cada esquina de la meseta tiene una bisectriz entre sus dos pendientes.
  const local = []
  for (let j = 0; j < i.length; j += 3) {
    const a = i[j]*3, b = i[j+1]*3, c = i[j+2]*3
    if (Math.min(p[a],p[b],p[c]) > cx+112 || Math.max(p[a],p[b],p[c]) < cx-112-oeste ||
        Math.min(p[a+2],p[b+2],p[c+2]) > cz+148 || Math.max(p[a+2],p[b+2],p[c+2]) < cz-148-norte/scale)
      continue
    local.push(j)
  }
  if (!local.length) return
  cortar(p, i, uv, rgb, u, [-100-oeste, -oeste, 0, 100], local)
  cortar(p, i, uv, rgb, v, [-100-norte, -norte, 0, 100], local)
  // Tras los cortes anteriores cada triángulo pertenece a una sola
  // banda. Sólo en los cuatro cuadrantes puede cambiar el plano activo.
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const du = (x,z) => a > 0 ? u(x,z) : -u(x,z) - oeste
    const dv = (x,z) => b > 0 ? v(x,z) : -v(x,z) - norte
    const esquina = local.filter(j => {
      const k = i[j]*3, l = i[j+1]*3, m = i[j+2]*3
      const x = (p[k]+p[l]+p[m])/3, z = (p[k+2]+p[l+2]+p[m+2])/3
      return du(x,z)>0 && du(x,z)<100 && dv(x,z)>0 && dv(x,z)<100
    })
    const previos=esquina.length
    cortar(p, i, uv, rgb, (x,z) => du(x,z)-dv(x,z), [0], esquina)
    for(let k=previos;k<esquina.length;k++)local.push(esquina[k])
  }
  // Cada triángulo ya está contenido en un plano de la meseta.
  // Dividir también donde el chaflán la corta y donde toca el suelo.
  const esquina=local.filter(j=>{
    const a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
    return presidente(p[a],p[a+2])<meseta(p[a],p[a+2]) ||
      presidente(p[b],p[b+2])<meseta(p[b],p[b+2]) ||
      presidente(p[c],p[c+2])<meseta(p[c],p[c+2])
  })
  cortar(p,i,uv,rgb,(x,z)=>presidente(x,z)-bajoCaro(x,z),[0],esquina)
  cortar(p,i,uv,rgb,ladera,[0],esquina)
  cortar(p,i,uv,rgb,(x,z)=>ladera(x,z)-meseta(x,z),[0],esquina)
}

function cortar(p, i, uv, rgb, altura, limites, local) {
  const levels = []
  const nivel = k => levels[k] ??= altura(p[3*k], p[3*k+2])
  const ajuste = x => Math.abs(x) < 1e-7 ? 0 : x
  for (const limit of limites) {
    const n = local ? local.length : i.length / 3
    for (let t = 0; t < n; t++) {
      const j = local ? local[t] : 3*t
      const a = i[j],
        b = i[j + 1],
        c = i[j + 2]
      if (
        Math.min(nivel(a), nivel(b), nivel(c)) >= limit - 1e-6 ||
        Math.max(levels[a], levels[b], levels[c]) <= limit + 1e-6
      )
        continue
      const lower = [],
        upper = []
      for (const [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        const h = ajuste(levels[u] - limit),
          k = ajuste(levels[v] - limit)
        if (h <= 0) lower.push(u)
        if (h >= 0) upper.push(u)
        if (h * k < 0) {
          const t = h / (h - k),
            idx = p.length / 3
          for (const arr of [p, uv, rgb]) {
            if (!arr) continue
            const dim = arr === uv ? 2 : 3
            for (let d = 0; d < dim; d++)
              arr.push(arr[u * dim + d] * (1 - t) + arr[v * dim + d] * t)
          }
          levels[idx] = limit
          lower.push(idx)
          upper.push(idx)
        }
      }
      i[j] = lower[0]
      i[j + 1] = lower[1]
      i[j + 2] = lower[2]
      const start = i.length
      i.push(upper[0], upper[1], upper[2])
      for (const q of [upper, lower]) if (q.length === 4) i.push(q[0], q[2], q[3])
      if (local) for (let k = start; k < i.length; k += 3) local.push(k)
    }
  }
}

export function gradedPavement() {
  const geo = new T.BufferGeometry()
  const p = [],
    uv = [],
    i = []
  for (let k = 0; k <= 36; k++)
    for (let j = 0; j <= 36; j++) {
      p.push(j * 100 - 2400, 0, k * 100 - 1100)
      uv.push(j / 36, 1 - k / 36)
      const a = k * 37 + j
      if (j && k) i.push(a - 38, a - 1, a - 37, a - 1, a, a - 37)
    }
  divideGrade(p, i, uv)
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(i)
  geo.computeVertexNormals()
  return geo
}

// El sistema local conserva y=0 al pie del caminante. Aplicamos el desnivel
// a cada vértice, incluidas instancias y vehículos, antes de la proyección.
// El mapa de sombras se calcula y se consulta en las mismas coordenadas locales.
const registered = new WeakSet()
const cerroGL = p => `max(0.,min(max(
  ${presBase}+${presX}*(${p}.x+902.)-${presZ}*(${p}.y-738.),
  ${pieBase}+${pieX}*(${p}.x+918.)+${pieZ}*(${p}.y-771.)),100.-max(0.,max(
  abs(${p}.x+${-cx+oeste/2}+${skew}*(${p}.y-${mid}))-${oeste/2},
  abs((${p}.y-${cz})*${scale}+${norte/2})-${norte/2}))))`
const leonGL=p=>{
  const perfil=planosLeon.reduce((prev,[x,z,u,v])=>
    `min(${prev},dot(${p}+vec2(${-x},${-z}),vec2(${u},${v})))`,String(altoLeon))
  return `max(0.,${perfil})`
}
const project = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  vec2 roadPoint=(modelMatrix*mvPosition).xz;
  float elevation=clamp(dot(roadPoint+vec2(1040.,-1131.),vec2(-${A},-${B})),0.,${end}.);
  float eyeLevel=clamp(dot(cameraPosition.xz+vec2(1040.,-1131.),vec2(-${A},-${B})),0.,${end}.);
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*((elevation-eyeLevel)*${slope}
      +${leonGL('roadPoint')}-${leonGL('cameraPosition.xz')}
      +(${cerroGL('roadPoint')}-${cerroGL('cameraPosition.xz')})*${rise});
`,
)
function prepare(mat) {
  if (!mat || mat.isShaderMaterial || registered.has(mat)) return
  registered.add(mat)
  const previous = mat.onBeforeCompile,
    cache = mat.customProgramCacheKey()
  mat.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer)
    shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', project)
  }
  mat.customProgramCacheKey = () => cache + '-westGrade'
}
function install(obj) {
  if (Array.isArray(obj.material)) obj.material.forEach(prepare)
  else prepare(obj.material)
}
export function applyGrade(scene) {
  scene.traverseVisible(install)
}
