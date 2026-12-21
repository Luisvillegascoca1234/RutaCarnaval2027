import * as T from 'three'

// Subida desde Presidente Montes hasta Petot. El cambio de rasante sigue
// los cruces de las manzanas. Pendiente inferida de las vistas de Mier y
// Bolívar, no una nivelación topográfica. La Cívica tiene su propia rampa.
const A = 0.958,
  B = 0.287,
  end = 368,
  slope = 0.066,
  escStart = 356,
  escSpan = 48,
  escSlope = 0.145,
  plazaStart = 404,
  plazaSpan = 44,
  plazaSlope = 0.036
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
// Relieve topográfico real del sector Socavón / Plaza del Folklore / El Tobogán
// (Copernicus DEM GLO-30 + IGM RGMO-47). Avenida Cívica (u <= 356) permanece intacta;
// al oeste la escarpa sube +8.54 m hasta el Atrio y +1.85 m de sur a norte por la plaza.
// Al norte de z = 945.5 la ladera del Tobogán y Baptista sube al 24% hasta RGMO-47 (+22 m).
const altoPlazaN = 1.85
const planosPlazaN = [
  [-1420, 1020, 0, -0.025],
  [-1040 - escStart / A, 1131, -A * 0.045, -B * 0.045],
  [-1420, 750, 0, 0.035],
  [-1800, 900, 0.035, 0],
]
const altoTob = 18
const planosTob = [
  [-1429, 945.5, 0, -0.24],
  [-1412, 932, -0.82 * 0.34, -0.57 * 0.34],
  [-1040 - 380 / A, 1131, -A * 0.18, -B * 0.18],
  [-1429, 715, 0, 0.14],
  [-1640, 900, 0.14, 0],
]
const alturaPlano=([a,b,u,v],x,z)=>u*(x-a)+v*(z-b)
function poliedro(alto,planos,caja,x,z){
  if(x<=caja[0]||x>=caja[1]||z<=caja[2]||z>=caja[3])return 0
  let h=alto
  for(const plano of planos)h=Math.min(h,alturaPlano(plano,x,z))
  return Math.max(0,h)
}
const cajaLeon=[-995,-793,299,660]
const cajaPlazaN=[-1800,-1297,750,1020]
const cajaTob=[-1640,-1311,715,945.5]
const subidaLeon=(x,z)=>poliedro(altoLeon,planosLeon,cajaLeon,x,z)
const plazaNorte=(x,z)=>poliedro(altoPlazaN,planosPlazaN,cajaPlazaN,x,z)
const laderaTobogan=(x,z)=>poliedro(altoTob,planosTob,cajaTob,x,z)

// Al incorporar cada plano sólo hay que cortar sus intersecciones
// con la superficie acumulada. Las caras previas ya son planas.
function recortarPoliedro(p,i,uv,rgb,alto,planos,caja){
  const [minX,maxX,minZ,maxZ]=caja
  const caras=[]
  for(let j=0;j<i.length;j+=3){
    const a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
    if(Math.min(p[a],p[b],p[c])>=maxX||Math.max(p[a],p[b],p[c])<=minX||
      Math.min(p[a+2],p[b+2],p[c+2])>=maxZ||Math.max(p[a+2],p[b+2],p[c+2])<=minZ)continue
    caras.push(j)
  }
  if(!caras.length)return
  let perfil=()=>alto
  for(const plano of planos){
    const antes=perfil,nuevo=(x,z)=>alturaPlano(plano,x,z)
    cortar(p,i,uv,rgb,(x,z)=>nuevo(x,z)-antes(x,z),[0],caras)
    perfil=(x,z)=>Math.min(antes(x,z),nuevo(x,z))
  }
  cortar(p,i,uv,rgb,perfil,[0],caras)
}

export const enLaderaFaro = (x,z) => cerro(x,z)>0 || subidaLeon(x,z)>0
export function socavonRelief(x, z) {
  const s = uphill(x, z)
  const esc = Math.max(0, Math.min(escSpan, s - escStart)) * escSlope
  const plazaW = Math.max(0, Math.min(plazaSpan, s - plazaStart)) * plazaSlope
  return esc + plazaW + plazaNorte(x, z) + laderaTobogan(x, z)
}
export const altitude = (x, z) =>
  Math.max(0, Math.min(end, uphill(x, z))) * slope + cerro(x, z) + subidaLeon(x, z) + socavonRelief(x, z)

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

// Compensación rígida a una cota horizontal absoluta para geometrías en
// coordenadas de mundo (terrazas, gradas, muros con zócalo enterrado).
export function nivelarCota(cota, p, inicio = 0) {
  for (let i = inicio; i < p.length; i += 3) p[i + 1] += cota - altitude(p[i], p[i + 2])
}

// Altura local sobre altitude(x, z) correspondiente a un plano horizontal a cota + hLocal.
export const floorAtDatum = (cota, hLocal, x, z) => cota + hLocal - altitude(x, z)

// Un triángulo de calzada, de acera o de pintura no debe salvar el cambio
// de pendiente como una cuerda. Se subdividen sólo los que lo cruzan.
export function divideGrade(p, i, uv, rgb) {
  cortar(p, i, uv, rgb, uphill, [0, escStart, end, plazaStart, plazaStart + plazaSpan])
  recortarPoliedro(p, i, uv, rgb, altoLeon, planosLeon, cajaLeon)
  recortarPoliedro(p, i, uv, rgb, altoPlazaN, planosPlazaN, cajaPlazaN)
  recortarPoliedro(p, i, uv, rgb, altoTob, planosTob, cajaTob)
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
const glNum = (n) => {
  const s = String(n)
  return s.includes('.') || s.includes('e') || s.includes('E') ? s : s + '.'
}
const cerroGL = (p) => `max(0.,min(max(
  ${glNum(presBase)}+${glNum(presX)}*(${p}.x+902.)-${glNum(presZ)}*(${p}.y-738.),
  ${glNum(pieBase)}+${glNum(pieX)}*(${p}.x+918.)+${glNum(pieZ)}*(${p}.y-771.)),100.-max(0.,max(
  abs(${p}.x+${glNum(-cx + oeste / 2)}+${glNum(skew)}*(${p}.y-${glNum(mid)}))-${glNum(oeste / 2)},
  abs((${p}.y-${glNum(cz)})*${glNum(scale)}+${glNum(norte / 2)})-${glNum(norte / 2)}))))`
const polyGL = (alto, planos, p) => {
  const perfil = planos.reduce(
    (prev, [x, z, u, v]) =>
      `min(${prev},dot(${p}+vec2(${glNum(-x)},${glNum(-z)}),vec2(${glNum(u)},${glNum(v)})))`,
    glNum(alto),
  )
  return `max(0.,${perfil})`
}
const gradeFnGL = `
float westGradeAlt(vec2 p){
  float u=dot(p+vec2(1040.,-1131.),vec2(${glNum(-A)},${glNum(-B)}));
  float s=clamp(u,0.,${glNum(end)})*${glNum(slope)}
    +clamp(u-${glNum(escStart)},0.,${glNum(escSpan)})*${glNum(escSlope)}
    +clamp(u-${glNum(plazaStart)},0.,${glNum(plazaSpan)})*${glNum(plazaSlope)};
  return s+${polyGL(altoLeon, planosLeon, 'p')}
    +${polyGL(altoPlazaN, planosPlazaN, 'p')}
    +${polyGL(altoTob, planosTob, 'p')}
    +${cerroGL('p')}*${glNum(rise)};
}
`
const commonGrade = `#include <common>\n${gradeFnGL}`
const commonFixed = `#include <common>\nuniform float uGradeDatum;\n${gradeFnGL}`
const projectGrade = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  vec2 roadPoint=(modelMatrix*mvPosition).xz;
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*(westGradeAlt(roadPoint)-westGradeAlt(cameraPosition.xz));
`,
)
const projectFixed = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*(uGradeDatum-westGradeAlt(cameraPosition.xz));
`,
)

// Nivelación horizontal por shader para edificios, graderías o estaciones
// construidos en grupos/InstancedMesh sobre terreno en pendiente.
export function levelMaterial(mat, cota) {
  if (!mat || mat.isShaderMaterial) return mat
  mat.userData.gradeDatum = cota
  if (mat.userData._gradeDatumUniform) mat.userData._gradeDatumUniform.value = cota
  return mat
}
export function levelObject(obj, cota) {
  const cloned = new Map()
  const tag = (mat) => {
    if (!mat || mat.isShaderMaterial) return mat
    const clash = typeof mat.userData.gradeDatum === 'number' && mat.userData.gradeDatum !== cota
    const alreadyTerrain = registered.has(mat) && !mat.userData._gradeDatumUniform
    if (clash || alreadyTerrain) {
      if (!cloned.has(mat)) {
        const copy = mat.clone()
        copy.userData = { ...mat.userData, gradeDatum: cota }
        delete copy.userData._gradeDatumUniform
        cloned.set(mat, copy)
      }
      return cloned.get(mat)
    }
    return levelMaterial(mat, cota)
  }
  obj.traverse((child) => {
    if (!child.material) return
    if (Array.isArray(child.material)) child.material = child.material.map(tag)
    else child.material = tag(child.material)
  })
  return obj
}

function prepare(mat) {
  if (!mat || mat.isShaderMaterial || registered.has(mat)) return
  registered.add(mat)
  const fixed = typeof mat.userData?.gradeDatum === 'number'
  const datumUniform = fixed ? (mat.userData._gradeDatumUniform ??= { value: mat.userData.gradeDatum }) : null
  const previous = mat.onBeforeCompile,
    cache = mat.customProgramCacheKey()
  mat.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer)
    if (fixed) shader.uniforms.uGradeDatum = datumUniform
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', fixed ? commonFixed : commonGrade)
      .replace('#include <project_vertex>', fixed ? projectFixed : projectGrade)
  }
  mat.customProgramCacheKey = () => cache + (fixed ? '-fixedGrade' : '-westGrade')
}
function install(obj) {
  if (Array.isArray(obj.material)) obj.material.forEach(prepare)
  else prepare(obj.material)
}
export function applyGrade(scene) {
  scene.traverseVisible(install)
}
