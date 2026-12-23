// Mercadería de las vitrinas del atlas. Cada celda es un local de unos dos
// metros visto desde la acera: rótulos sin marca, género agrupado por caras
// como en una tienda y baldas que enseñan el canto o el tablero según su altura.
const LADO = 384, OJO = 196

export function pintarVitrina(c, nombre, r) {
  const { PI, sin, cos, floor, max, min } = Math
  const entre = (a, b) => a + (b - a) * r()
  const pick = (l) => l[floor(r() * l.length)]
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col
    c.fillRect(x, y, w, h)
  }
  const grad = (x, y, X, Y, ...cols) => {
    const g = c.createLinearGradient(x, y, X, Y)
    cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k))
    return g
  }
  const ovalo = (x, y, a, b, col, giro = 0) => {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, a, b, giro, 0, PI * 2)
    c.fill()
  }
  const figura = (pts, col) => {
    c.fillStyle = col
    c.beginPath()
    for (const p of pts) p.length > 2 ? c.quadraticCurveTo(...p) : c.lineTo(...p)
    c.closePath()
    c.fill()
  }
  const trazo = (pts, ancho, col) => {
    c.strokeStyle = col
    c.lineWidth = ancho
    c.lineCap = c.lineJoin = 'round'
    c.beginPath()
    for (const p of pts) p.length > 2 ? c.quadraticCurveTo(...p) : c.lineTo(...p)
    c.stroke()
  }
  const ENVASE = ['#a8322b', '#d9b64a', '#c96f35', '#3c6c96', '#7e2f36', '#3f6e58', '#dcd3c2', '#5b4a63', '#b8935a', '#8d9194', '#ece6d8', '#2f4d84', '#c4553f', '#6f9a4b', '#e3a63f']
  // Volumen: canto derecho y pie en sombra, filo izquierdo a la luz.
  const bulto = (x, y, w, h) => {
    rect(x, y, w, h, grad(x, 0, x + w, 0, '#ffffff30', '#ffffff08', '#00000010', '#0000004d'))
    rect(x, y, w, max(1, h * .05), '#ffffff38')
    rect(x, y + h * .82, w, h * .18, '#00000026')
  }
  const cilindro = (x, y, w, h) => rect(x, y, w, h, grad(x, 0, x + w, 0, '#00000059', '#ffffff14', '#ffffff66', '#00000008', '#0000006b'))
  const renglones = (x, y, w, n, col = '#2b2328', alto = 1.5, paso = 3.6) => {
    for (let i = 0; i < n; i++) rect(x + (i % 2) * w * .06, y + i * paso, w * (i ? entre(.55, .9) : 1), alto, col)
  }
  function balda(y, col = '#7c6448', canto = '#a98c68') {
    const vuelo = (y - OJO) * .075
    if (vuelo > 0) rect(0, y - 1, LADO, vuelo, grad(0, y - 1, 0, y + vuelo, canto, col))
    else rect(0, y + 4 , LADO, -vuelo, '#0d0b0cd0')
    rect(0, y + max(0, vuelo), LADO, 4, canto)
    rect(0, y + max(0, vuelo), LADO, 1, '#ffffff50')
    rect(0, y + max(0, vuelo) + 4, LADO, 10, grad(0, y + max(0, vuelo) + 4, 0, y + max(0, vuelo) + 14, '#0000008c', '#00000000'))
  }
  const etiqueta = (x, y, w = 11) => {
    rect(x, y, w, 6, '#f3ecd6')
    rect(x + 1.5, y + 2, w - 4, 1.4, '#b3322c')
  }
  function caja(x, y, w, h, col, tapa = pick(ENVASE)) {
    rect(x, y - h, w, h, col)
    const k = floor(r() * 3)
    if (k === 0) {
      rect(x, y - h, w, h * .3, tapa)
      renglones(x + w * .14, y - h * .56, w * .68, 2)
    } else if (k === 1) {
      rect(x + w * .12, y - h * .84, w * .76, h * .26, '#fbf6e9')
      renglones(x + w * .2, y - h * .78, w * .56, 2, '#3a2c35')
      ovalo(x + w * .5, y - h * .3, w * .26, h * .14, tapa)
    } else {
      rect(x, y - h * .5, w, h * .2, tapa)
      renglones(x + w * .14, y - h * .86, w * .66, 3)
    }
    bulto(x, y - h, w, h)
  }
  function frasco(x, y, w, h, vidrio, tapa, papel) {
    const q = w * .3
    figura([[x + q, y - h * .86], [x + w - q, y - h * .86], [x + w - q, y - h * .72], [x + w, y - h * .7, x + w, y - h * .56], [x + w, y], [x, y], [x, y - h * .56], [x, y - h * .7, x + q, y - h * .72]], vidrio)
    rect(x + q * .85, y - h, w - q * 1.7, h * .15, tapa)
    if (papel) {
      rect(x, y - h * .48, w, h * .33, papel)
      renglones(x + w * .16, y - h * .4, w * .6, 2, '#33262b')
    }
    cilindro(x, y - h * .6, w, h * .6)
    rect(x + w * .24, y - h * .82, w * .1, h * .7, '#ffffff66')
  }
  function lata(x, y, w, h, col) {
    rect(x, y - h, w, h, '#b9b6ae')
    rect(x, y - h * .88, w, h * .76, col)
    rect(x + w * .12, y - h * .66, w * .7, h * .26, '#f6eed9')
    rect(x + w * .22, y - h * .58, w * .5, h * .08, '#4a2b2b')
    cilindro(x, y - h, w, h)
    ovalo(x + w / 2, y - h, w / 2, 1.8, '#dad7cf')
  }
  function bolsa(x, y, w, h, col) {
    figura([[x + 1, y - h], [x + w - 1, y - h], [x + w + 1, y - h * .5, x + w - 1, y], [x + 1, y], [x - 1, y - h * .5, x + 1, y - h]], col)
    for (let k = 1; k < w - 1; k += 2) rect(x + k, y - h, 1, 3, '#ffffff66')
    ovalo(x + w * .5, y - h * .52, w * .34, h * .17, '#f4ecd6e6')
    renglones(x + w * .27, y - h * .58, w * .44, 2, '#7d2a2a')
    rect(x + 1, y - h, w - 2, h, grad(x, 0, x + w, 0, '#0000004d', '#ffffff4d', '#ffffff00', '#ffffff33', '#00000059'))
  }
  // Una cara de género: el mismo artículo repetido, como se repone una balda.
  function fila(y, alto, hacer, hueco = 1.4) {
    for (let x = entre(3, 8); x < LADO - 8;) {
      const [w, n, dibujar] = hacer(alto)
      for (let i = 0; i < n && x + w < LADO - 3; i++) {
        c.save()
        dibujar(x, y)
        c.restore()
        x += w + hueco
      }
      x += r() < .22 ? entre(4, 12) : 1.5
    }
  }
  function sala(pared, claro, luzFria) {
    rect(0, 0, LADO, LADO, grad(0, 0, 0, LADO, claro, pared, pared))
    rect(0, 0, LADO, 30, '#2a2826')
    rect(0, 30, LADO, 16, grad(0, 30, 0, 46, '#0000009c', '#00000000'))
    for (const x of [30, 214]) {
      rect(x - 12, 8, 164, 20, luzFria ? '#cfe0e659' : '#f0dcae4a')
      rect(x, 14, 140, 6, luzFria ? '#f4fcff' : '#fff5da')
    }
  }
  function mostrador(y, frente, tapa, vitrina) {
    rect(0, y + 8, LADO, LADO - y, grad(0, y, 0, LADO, frente, '#1c1816'))
    if (vitrina) {
      rect(8, y + 12, LADO - 16, LADO - y - 40, vitrina)
      rect(8, y + 12, LADO - 16, 12, '#fff8e090')
    }
    rect(0, y, LADO, 9, tapa)
    rect(0, y, LADO, 2, '#ffffff80')
    rect(0, y + 9, LADO, 5, '#0000007a')
  }

  const locales = {
    libros() {
      sala('#5b4a3b', '#7d6a55')
      const h = 53
      for (let i = 0; i < 6; i++) {
        const y = 50 + h * (i + 1) - 4
        rect(0, y - h, LADO, h, grad(0, y - h, 0, y, '#0000008a', '#00000026'))
        if (i === 5) fila(y, h, () => {
          const col = pick(ENVASE), n = 4 + floor(r() * 5), w = entre(34, 44)
          return [w, 1, (x) => {
            for (let k = 0; k < n; k++) {
              rect(x + entre(-1.5, 1.5), y - 5 * (k + 1), w, 4.4, k % 3 ? col : pick(ENVASE))
              rect(x + w - 5, y - 5 * (k + 1) + 1, 5, 2.4, '#efe7d2')
            }
          }]
        })
        else fila(y, h, () => {
          const col = pick(ENVASE)
          if (r() < .24) {
            const w = entre(25, 32), a = entre(37, 43)
            return [w, 1 + floor(r() * 2), (x) => {
              rect(x, y - a, w, a, col)
              rect(x + w * .12, y - a * .9, w * .76, a * .2, '#f5eedb')
              renglones(x + w * .2, y - a * .86, w * .58, 2, '#3a2a30')
              ovalo(x + w * .5, y - a * .38, w * .3, a * .2, pick(ENVASE))
              rect(x + w * .3, y - a * .4, w * .4, a * .14, '#ffffff55')
              bulto(x, y - a, w, a)
            }]
          }
          const coleccion = r() < .4, w0 = entre(5, 11), a0 = entre(32, 43)
          const w = w0, n = coleccion ? 4 + floor(r() * 6) : 1
          return [w, n, (x) => {
            const a = coleccion ? a0 : a0 * entre(.85, 1)
            if (!coleccion && r() < .1) {
              c.translate(x + w, y)
              c.rotate(-.13)
              c.translate(-x - w, -y)
            }
            rect(x, y - a, w, a, col)
            rect(x, y - a * .88, w, 2.2, '#efdcaa')
            rect(x, y - a * .2, w, 1.8, '#efdcaa')
            rect(x + w * .36, y - a * .78, w * .3, a * .46, '#fdf5dfc0')
            bulto(x, y - a, w, a)
          }]
        }, .7)
        balda(y)
      }
    },
    botica() {
      sala('#c9d3cd', '#e4ece6', true)
      const h = 47
      for (let i = 0; i < 5; i++) {
        const y = 47 + h * (i + 1) - 3
        rect(0, y - h, LADO, h, grad(0, y - h, 0, y, '#1f35305c', '#1f353012'))
        fila(y, h, () => {
          const tono = pick(['#f7f4ec', '#f3f5f3', '#eef3f4', '#f5eee0', '#dfeae6'])
          const tapa = pick(['#2f7f5f', '#2c5f9b', '#b23a35', '#d58a35', '#4a9aa5', '#7b4a86'])
          const k = r()
          if (k < .24) {
            const w = entre(11, 15), a = entre(27, 36), v = pick(['#6e3e1f', '#f2efe6', '#3d7a62', '#e9eef0'])
            return [w, 3 + floor(r() * 3), (x) => frasco(x, y, w, a, v, tapa, '#fbf8ef')]
          }
          const w = entre(15, 31), a = entre(14, 34), pilas = a < 19 ? 2 : 1
          return [w, 2 + floor(r() * 3), (x) => {
            for (let p = 0; p < pilas; p++) {
              const Y = y - p * (a + .8)
              rect(x, Y - a, w, a, tono)
              rect(x, Y - a, w * .2, a, tapa)
              renglones(x + w * .3, Y - a * .76, w * .56, 2, tapa, 2, 4)
              rect(x + w * .3, Y - a * .24, w * .4, 1.3, '#6d747a')
              bulto(x, Y - a, w, a)
            }
          }]
        })
        balda(y, '#b9c6c2', '#f0f5f2')
      }
      mostrador(290, '#dfe6e1', '#f6faf7', '#e7efec')
      fila(352, 40, () => {
        const t = pick(['#d7698a', '#5c9fc4', '#e0b34d', '#79a874', '#8b6fb0']), w = entre(15, 24)
        return [w, 3, (x) => caja(x, 354, w, entre(26, 36), '#fbf7f0', t)]
      }, 3)
      rect(0, 356, LADO, 28, '#c8d3cd')
      for (const [x, y, w, a] of [[186, 361, 12, 20], [182, 365, 20, 12]]) rect(x, y - 1, w, a, '#1f8a5c')
    },
    telas() {
      sala('#5e4a40', '#836b58')
      const dibujos = [
        (x, y, w, h, a) => { for (let k = 0; k < h; k += 11) rect(x, y + k, w, 4, a) },
        (x, y, w, h, a) => { for (let k = 5; k < h; k += 10) for (let j = 4; j < w; j += 8) ovalo(x + j + (k % 20 < 10 ? 3 : 0), y + k, 2.1, 2.1, a) },
        (x, y, w, h) => { for (let k = 0; k < w; k += 2.6) rect(x + k, y, 2, h, pick(['#b4302f', '#e2a93b', '#2f6b55', '#d15d83', '#2c4378', '#ebe2cc', '#5a2a48'])) },
        (x, y, w, h, a) => { for (let k = 6; k < h; k += 17) { ovalo(x + w * .5, y + k, 5.4, 5.4, a); ovalo(x + w * .5, y + k, 2.2, 2.2, '#f1d98c') } },
        () => {},
      ]
      // Rollos de pie contra la pared y piezas dobladas en las baldas de abajo.
      rect(0, 44, LADO, 148, grad(0, 44, 0, 192, '#000000a0', '#00000030'))
      for (let x = 2; x < LADO - 12;) {
        const w = entre(19, 30), alto = entre(116, 136), y = 190 - alto, col = pick(['#8d2f3b', '#d7cbb6', '#36587a', '#a5743c', '#3f6a56', '#c57b7e', '#2b2f45', '#e4d7bd', '#6b4d78', '#b9a24e'])
        rect(x, y, w, alto, col)
        pick(dibujos)(x, y, w, alto, pick(['#f0e4c8c0', '#7b2230c0', '#22304ec0', '#e0b85ac0']))
        cilindro(x, y, w, alto)
        ovalo(x + w / 2, y, w / 2, 4.4, '#cbb794')
        ovalo(x + w / 2, y, w / 5, 1.9, '#4d3c2d')
        x += w + 1.4
      }
      balda(190)
      for (const y of [252, 312, 372]) {
        rect(0, y - 56, LADO, 56, grad(0, y - 56, 0, y, '#000000a8', '#00000038'))
        for (let x = 3; x < LADO - 22;) {
          const w = entre(56, 70), n = 4 + floor(r() * 2)
          for (let k = 0; k < n; k++) {
            const a = 9.4, Y = y - (k + 1) * (a + .7), col = pick(ENVASE), d = entre(-2, 2)
            figura([[x + d, Y + 2], [x + d, Y, x + d + 4, Y], [x + d + w - 2, Y], [x + d + w - 2, Y + a], [x + d + 4, Y + a], [x + d, Y + a, x + d, Y + a - 2]], col)
            if (r() < .45) for (let j = 5; j < w - 4; j += 5) rect(x + d + j, Y, 2, a, '#fff3d355')
            rect(x + d, Y, w - 2, a, grad(0, Y, 0, Y + a, '#ffffff4d', '#ffffff00', '#00000059'))
          }
          x += w + 3
        }
        balda(y)
      }
    },
    ropa() {
      sala('#8b8175', '#b1a695')
      const TELA = ['#2f3f5e', '#7a2c33', '#d9cfbd', '#3d5c4c', '#b9793f', '#3a3438', '#92989c', '#5d7f9d', '#c0a068', '#84506a', '#1f2a36', '#b64c3d']
      const prenda = (x, y, col, tipo, e = 1) => {
        c.translate(x, y)
        c.scale(e, e)
        trazo([[0, 0], [0, -6], [3, -11, 5, -7]], 1.6, '#c9c6bd')
        figura([[-9, 1], [0, 6, 9, 1], [20, 5], [29, 14, 33, 60], [35, 80], [25, 82], [22, 46], [23, 106], [-23, 106], [-22, 46], [-25, 82], [-35, 80], [-33, 60], [-29, 14, -20, 5]], col)
        c.save()
        c.clip()
        if (tipo === 'chompa') for (const [q, k] of [[34, '#e9dfc8'], [41, '#b7433a'], [48, '#e9dfc8']]) {
          rect(-36, q, 72, 3, k)
          for (let i = -34; i < 34; i += 7) figura([[i, q + 7], [i + 3.5, q + 3.4], [i + 7, q + 7]], k)
        }
        if (tipo === 'cuadros') for (let i = -34; i < 36; i += 9) {
          rect(i, 0, 3, 110, '#f3e9d238')
          rect(-36, i + 38, 72, 3, '#1a162138')
        }
        rect(-36, 0, 72, 108, grad(-34, 0, 34, 0, '#00000073', '#00000000', '#ffffff2b', '#00000014', '#00000080'))
        for (let i = 0; i < 6; i++) trazo([[entre(-20, 20), entre(20, 60)], [entre(-22, 22), 80, entre(-22, 22), 106]], 2.4, '#0000001f')
        c.restore()
        trazo([[-22, 46], [-20, 24]], 1.2, '#00000066')
        trazo([[22, 46], [20, 24]], 1.2, '#00000066')
        if (tipo === 'chamarra') {
          trazo([[0, 5], [0, 105]], 1.8, '#d5d0c3')
          rect(-17, 66, 12, 1.8, '#00000088')
          rect(5, 66, 12, 1.8, '#00000088')
          rect(-23, 99, 46, 7, '#0000003d')
          figura([[-10, 0], [0, 6, 10, 0], [13, 10], [0, 15, -13, 10]], '#00000042')
        } else if (tipo === 'camisa' || tipo === 'cuadros') {
          figura([[-9, 1], [0, 13], [-13, 13]], '#ffffff59')
          figura([[9, 1], [0, 13], [13, 13]], '#ffffff40')
          for (let i = 20; i < 100; i += 13) ovalo(0, i, 1.3, 1.3, '#fff7e4')
          trazo([[0, 13], [0, 105]], 1, '#00000059')
        } else {
          ovalo(0, 2, 10, 5, '#0000006b')
          rect(-22, 100, 44, 6, '#0000002e')
        }
      }
      rect(0, 46, LADO, 150, grad(0, 46, 0, 196, '#0000006b', '#0000001f'))
      rect(0, 58, LADO, 4, '#d6d2c8')
      // Entre las prendas de frente cuelgan otras de canto, apretadas.
      for (let x = 2; x < LADO; x += entre(6.5, 10)) {
        const w = entre(8, 12), a = entre(104, 128), col = pick(TELA)
        figura([[x, 74], [x + w / 2, 62, x + w, 74], [x + w + 1, 74 + a], [x - 1, 74 + a]], col)
        rect(x - 1, 66, w + 2, a + 8, grad(x, 0, x + w, 0, '#ffffff33', '#00000000', '#0000008c'))
      }
      const tipos = ['chamarra', 'chompa', 'camisa', 'cuadros', 'polera']
      for (const [i, x] of [40, 116, 194, 270, 346].entries()) {
        c.save()
        prenda(x, 70, TELA[(i * 5 + 1) % TELA.length], tipos[i], 1.12)
        c.restore()
      }
      for (const y of [262, 318, 374]) {
        rect(0, y - 58, LADO, 58, grad(0, y - 58, 0, y, '#00000073', '#00000010'))
        for (let x = 6; x < LADO - 40; x += 54) {
          const jean = r() < .4, n = 4 + floor(r() * 3), col = jean ? '#34506f' : pick(TELA)
          for (let k = 0; k < n; k++) {
            const Y = y - (k + 1) * 7.6, d = entre(-1.5, 1.5), tono = jean ? pick(['#34506f', '#27374d', '#5c7894']) : k % 2 ? col : pick(TELA)
            figura([[x + d + 3, Y], [x + d + 45, Y], [x + d + 49, Y + 3.6, x + d + 45, Y + 7.2], [x + d + 3, Y + 7.2], [x + d - 1, Y + 3.6, x + d + 3, Y]], tono)
            rect(x + d, Y, 48, 7.2, grad(0, Y, 0, Y + 7.2, '#ffffff42', '#ffffff00', '#00000066'))
          }
        }
        balda(y, '#8f8577', '#cfc5b3')
        for (let x = 6; x < LADO - 40; x += 54) etiqueta(x + 17, y - 1 + max(0, (y - OJO) * .075), 13)
      }
    },
    abarrotes() {
      sala('#6a5540', '#93795a')
      const altos = [58, 50, 50, 54]
      let y = 46
      for (const [i, h] of altos.entries()) {
        y += h
        const Y = y - 4
        rect(0, y - h, LADO, h, grad(0, y - h, 0, y, '#00000094', '#00000022'))
        fila(Y, h, () => {
          const col = pick(ENVASE)
          if (i === 0) {
            const w = entre(11, 15), a = entre(40, 48), v = pick(['#d7a83a', '#3a2119', '#8f1f22', '#d8762b', '#2f6b49', '#e8e4d8'])
            return [w, 3 + floor(r() * 4), (x) => frasco(x, Y, w, a, v, pick(['#c2372f', '#f0e9d8', '#2f5f9b']), pick(['#f5ecd3', '#c93a30', '#f0c24d']))]
          }
          if (i === 1) {
            const w = entre(15, 19), a = entre(18, 21)
            return [w, 3 + floor(r() * 3), (x) => {
              lata(x, Y, w, a, col)
              lata(x, Y - a - 1.4, w, a, col)
            }]
          }
          if (i === 2) {
            const w = entre(22, 29), a = entre(33, 41)
            return [w, 2 + floor(r() * 3), (x) => bolsa(x, Y, w, a, col)]
          }
          const w = entre(19, 32), a = entre(30, 45), tapa = pick(ENVASE)
          return [w, 2 + floor(r() * 3), (x) => caja(x, Y, w, a, col, tapa)]
        })
        balda(Y)
      }
      // Quintales abiertos al pie: arroz, azúcar, harina, fideo.
      rect(0, y, LADO, LADO - y, grad(0, y, 0, LADO, '#120e0c', '#2c231b'))
      for (let k = 0; k < 6; k++) {
        const x = 2 + k * 64, a = entre(76, 96), t = pick(['#d9cfb6', '#c8b48c', '#e6e0d0', '#cfd5d6'])
        figura([[x + 3, LADO - a], [x - 3, LADO - a * .4, x + 2, LADO], [x + 58, LADO], [x + 65, LADO - a * .4, x + 57, LADO - a]], t)
        ovalo(x + 30, LADO - a, 27, 8, '#9f8f70')
        ovalo(x + 30, LADO - a - 1, 24, 6, pick(['#f6f1e2', '#e2b765', '#b9824c', '#f1ead6', '#8b2f2a']))
        rect(x, LADO - a, 60, a, grad(x, 0, x + 60, 0, '#00000059', '#ffffff2e', '#00000000', '#00000073'))
        rect(x + 14, LADO - a * .62, 32, 22, '#2f5a8e59')
        renglones(x + 18, LADO - a * .62 + 5, 24, 3, '#5b2020b0', 2.4, 5)
      }
    },
    celulares() {
      sala('#b9c4cc', '#dfe7ec', true)
      for (let y = 50; y < 232; y += 11) rect(0, y, LADO, 1.6, '#7e8b9459')
      const FUNDA = ['#1b1e26', '#c23b46', '#2f6fb0', '#e6e1d6', '#3a8f7a', '#e09a38', '#7a5aa6', '#d774a0', '#8d969e', '#243b63']
      for (const [i, y] of [58, 118, 178].entries()) for (let x = 8; x < LADO - 22; x += 26.4) {
        const col = FUNDA[floor(r() * FUNDA.length)]
        rect(x + 9, y - 4, 2.4, 7, '#5a646c')
        if (i === 1 && x > 90 && x < 300) {
          rect(x, y, 22, 50, '#f8f6f0')
          rect(x, y, 22, 14, pick(['#c23b46', '#2f6fb0', '#e09a38', '#3a8f7a']))
          trazo([[x + 5, y + 42], [x + 4, y + 22, x + 11, y + 22], [x + 18, y + 22, x + 17, y + 42]], 1.8, '#24262b')
          rect(x + 2.6, y + 38, 5, 7, '#4a4e55')
          rect(x + 14.6, y + 38, 5, 7, '#4a4e55')
        } else {
          figura([[x + 4, y], [x + 18, y], [x + 22, y, x + 22, y + 4], [x + 22, y + 44], [x + 22, y + 48, x + 18, y + 48], [x + 4, y + 48], [x, y + 48, x, y + 44], [x, y + 4], [x, y, x + 4, y]], col)
          rect(x + 3, y + 4, 7.5, 10, '#00000073')
          ovalo(x + 6.7, y + 7, 2, 2, '#9fb0c0')
          ovalo(x + 6.7, y + 11, 1.6, 1.6, '#7a8896')
          rect(x, y, 22, 48, grad(x, y, x + 22, y + 48, '#ffffff55', '#ffffff00', '#00000040'))
        }
        rect(x + 2, y + 50, 20, 3, '#00000033')
      }
      mostrador(240, '#2c3b4d', '#d7e6ee', '#e4ecef')
      for (const y of [296, 346]) {
        rect(8, y, LADO - 16, 4, '#9fc0ce')
        rect(8, y + 4, LADO - 16, 8, '#3a4a5559')
        for (let x = 16; x < LADO - 34; x += 31) {
          const a = 35, tono = pick(['#2f7fc2', '#d2527c', '#33a08a', '#6d55b8', '#e0893b', '#2b3f66'])
          figura([[x + 4, y - a], [x + 24, y - a], [x + 22, y], [x, y]], '#14161b')
          figura([[x + 5.5, y - a + 2.5], [x + 22.4, y - a + 2.5], [x + 20.4, y - 3], [x + 2, y - 3]], grad(x, y - a, x + 20, y, tono, '#dfeaf2', tono))
          for (let k = 0; k < 6; k++) rect(x + 6 + (k % 3) * 5, y - 15 + floor(k / 3) * 5, 3, 3, '#ffffffc0')
          etiqueta(x + 5, y + 5, 13)
        }
      }
      rect(0, 356, LADO, 28, '#23303f')
    },
    gastronomia() {
      sala('#8a5f3e', '#b98d5c')
      rect(0, 46, LADO, 56, grad(0, 46, 0, 102, '#00000085', '#0000001f'))
      fila(100, 50, () => {
        const w = entre(13, 18), v = pick(['#7b2d22', '#d9a03c', '#39231a', '#efe7d3', '#5a7c3d']), a = entre(32, 44)
        return [w, 3, (x) => frasco(x, 100, w, a, v, '#d8cdb5', '#f6eccf')]
      }, 3)
      balda(100)
      const masa = ['#d59a4b', '#c98038', '#e2b368', '#b96f30']
      for (const [i, y] of [160, 220].entries()) {
        rect(0, y - 56, LADO, 56, grad(0, y - 56, 0, y, '#0000008f', '#5a34181f'))
        for (let k = 0; k < 4; k++) {
          const x = 6 + k * 95
          figura([[x, y - 16], [x + 88, y - 16], [x + 84, y], [x + 4, y]], '#8c6238')
          for (let q = 0; q < 5; q++) rect(x + 1 + q * 17.6, y - 15, 1.4, 14, '#5e3d20')
          for (let fila = 0; fila < 3; fila++) for (let q = 0; q < 6; q++) {
            const X = x + 10 + q * 13.5 + (fila % 2) * 6, Y = y - 15 - fila * 7.5, m = pick(masa)
            if ((k + i) % 3 === 0) {
              ovalo(X, Y, 9.5, 5, '#8a4f1f', -.35)
              ovalo(X - .5, Y - 1, 8.6, 4.2, m, -.35)
              trazo([[X - 5, Y + .5], [X + 4, Y - 3]], 1, '#f7dda0')
            } else if ((k + i) % 3 === 1) {
              ovalo(X, Y, 7.6, 6.4, '#8f5522')
              ovalo(X - .5, Y - 1, 6.8, 5.4, m)
              ovalo(X - 2, Y - 3, 2.8, 1.6, '#f6dca4a0')
            } else {
              ovalo(X, Y, 8.6, 6, '#8a4a20')
              ovalo(X, Y - .8, 7.8, 5, '#d98f3d')
              for (let t = -5; t < 6; t += 2.6) ovalo(X + t, Y + 3.4, 1.3, 1.5, '#f0b968')
              ovalo(X - 1, Y - 2.4, 3.4, 1.4, '#fbe0a099')
            }
          }
        }
        balda(y)
      }
      mostrador(248, '#7b2e24', '#e9dcc0', '#f3e6ca')
      for (const [k, x] of [22, 92, 162, 232, 302].entries()) {
        const y = 340, b = ['#f7ead8', '#5b2f1e', '#f2c9cf', '#fdf6e6', '#c98a43'][k], g = ['#c3423d', '#f5e6cd', '#b33a4c', '#e2a23c', '#6b3a1f'][k]
        ovalo(x + 28, y + 2, 35, 6, '#b9b2a3')
        rect(x, y - 34, 56, 34, b)
        ovalo(x + 28, y, 28, 5, b)
        ovalo(x + 28, y - 34, 28, 6.5, '#ffffff')
        ovalo(x + 28, y - 34, 26, 5.6, b)
        rect(x, y - 19, 56, 3.4, g)
        for (let q = 0; q < 7; q++) ovalo(x + 6 + q * 7.4, y - 35 + (q % 2) * 3, 3, 2.8, g)
        cilindro(x, y - 32, 56, 34)
      }
      rect(0, 352, LADO, 32, grad(0, 352, 0, LADO, '#a33a2b', '#5a1f18'))
      rect(0, 358, LADO, 2.4, '#f0cf8d')
    },
    optica() {
      sala('#98a4a7', '#b6c0c2', true)
      for (const [i, y] of [88, 130, 172, 214, 256].entries()) {
        rect(6, y - 32, LADO - 12, 34, grad(0, y - 32, 0, y, '#a3afb3', '#c3cdcf'))
        for (let x = 14; x < LADO - 46; x += 52) {
          const sol = (i + floor(x / 52)) % 3 === 0, aro = pick(['#1d1c20', '#5b3421', '#8a2532', '#1f3c66', '#a88b4c', '#50565c'])
          const redonda = r() < .4, Y = y - 13
          for (const X of [x + 10, x + 32]) {
            const p = redonda
              ? [[X - 9, Y], [X - 9, Y - 9, X, Y - 9], [X + 9, Y - 9, X + 9, Y], [X + 9, Y + 9, X, Y + 9], [X - 9, Y + 9, X - 9, Y]]
              : [[X - 9.5, Y - 6], [X + 9.5, Y - 6], [X + 9, Y + 6, X + 2, Y + 7], [X - 9, Y + 7, X - 9.5, Y - 6]]
            figura(p, sol ? grad(X, Y - 8, X + 4, Y + 8, '#20262d', '#7a6a55') : '#b9d3da80')
            trazo([...p, p[0].slice(0, 2)], sol ? 2.4 : 2, aro)
            trazo([[X - 5, Y - 2], [X - 1, Y - 5]], 1.3, '#ffffffc0')
          }
          trazo([[x + 18.5, Y - 3], [x + 21, Y - 6, x + 23.5, Y - 3]], 2, aro)
          trazo([[x + .5, Y - 4], [x - 3, Y - 5]], 2, aro)
          trazo([[x + 41.5, Y - 4], [x + 45, Y - 5]], 2, aro)
          rect(x + 2, y - 2, 38, 2, '#0000002b')
        }
        rect(6, y + 2, LADO - 12, 3.4, '#9fb6bc')
        rect(6, y + 5.4, LADO - 12, 5, '#2438403d')
      }
      mostrador(280, '#3d5d6b', '#cfdadc', '#b4c0c3')
      for (let x = 20; x < LADO - 40; x += 46) {
        figura([[x + 3, 322], [x + 34, 322], [x + 38, 344], [x, 344]], pick(['#6b2f35', '#2d4a68', '#2b2b2f', '#8a6a42', '#3c6456']))
        rect(x + 6, 328, 26, 2, '#ffffff59')
        etiqueta(x + 12, 347, 14)
      }
      rect(0, 358, LADO, 26, '#2c4652')
    },
    frutas() {
      sala('#6b5a40', '#94805a')
      const GENERO = [['#c8362b', '#7d1712'], ['#e0922f', '#9c5714'], ['#7f9f3c', '#4a6420'], ['#e3bf45', '#a37c1a'], ['#a3482f', '#5e2113'], ['#5f8a3a', '#2f4d1c'], ['#d9694a', '#8d3320'], ['#8b6a43', '#54391f'], ['#6b2f4c', '#381427']]
      // Racimos de plátano colgados del travesaño.
      rect(0, 50, LADO, 3, '#a9a294')
      for (let x = 24; x < LADO; x += 62) {
        trazo([[x, 52], [x, 60]], 1.6, '#4b3a22')
        for (let k = -4; k <= 4; k++) {
          trazo([[x, 60], [x + k * 5.4, 76, x + k * 3.7, 95 - Math.abs(k)]], 6.4, '#8d6c1d')
          trazo([[x, 60], [x + k * 5.4 - 1, 76, x + k * 3.7 - 1, 94 - Math.abs(k)]], 4, k % 3 ? '#e4c04c' : '#cfae3c')
        }
      }
      for (const [i, y] of [158, 232, 306, 380].entries()) {
        rect(0, y - 62, LADO, 62, '#0000003d')
        for (let k = 0; k < 4; k++) {
          const x = 3 + k * 95.5, [claro, hondo] = GENERO[(i * 4 + k * 2 + (i % 2)) % GENERO.length], R = (i + k) % 3 === 0 ? 8.6 : 7
          rect(x, y - 40, 92, 30, '#2a1b10')
          for (let q = 0; q < 34; q++) {
            const n = floor(q / 8), X = x + 8 + (q % 8) * 11 + (n % 2) * 5 + entre(-1, 1), Y = y - 42 + n * 7.6 + entre(-1.5, 1.5)
            if (X > x + 88) continue
            ovalo(X, Y, R, R, hondo)
            ovalo(X - 1.1, Y - 1.3, R - 1.7, R - 1.8, claro)
            ovalo(X - 2.7, Y - 3.2, R * .3, R * .22, '#fff8dfb8', -.6)
          }
          for (let q = 0; q < 2; q++) {
            rect(x, y - 18 + q * 9.4, 92, 8, pick(['#b08350', '#a37443', '#bd925f']))
            rect(x, y - 18 + q * 9.4, 92, 1.4, '#ffffff40')
            rect(x, y - 11 + q * 9.4, 92, 1.4, '#00000059')
          }
          rect(x, y - 20, 5, 20, '#7d5730')
          rect(x + 87, y - 20, 5, 20, '#7d5730')
          trazo([[x + 47, y - 34], [x + 47, y - 20]], 1.6, '#5b4630')
          rect(x + 34, y - 52, 26, 17, '#f7f0da')
          renglones(x + 38, y - 47, 18, 2, '#a02a26', 2.6, 5.4)
        }
      }
    },
    zapatos() {
      sala('#8d8578', '#b7ad9c')
      const CUERO = ['#23212a', '#5f3420', '#8c5a32', '#a8322f', '#ece6d9', '#2c4a78', '#4c5a4a', '#6c6f76', '#7a2740', '#c19a62']
      const zapato = (x, y, col, k) => {
        c.translate(x, y)
        if (k === 0) { // deportivo
          figura([[1, -5], [0, -20, 4, -22], [12, -23, 15, -19], [24, -13, 31, -11], [44, -9, 45, -3], [1, -3]], col)
          figura([[0, -4.4], [46, -4.4], [47, 0, 43, 0], [3, 0], [0, 0, 0, -4.4]], '#f3efe4')
          for (let i = 0; i < 4; i++) trazo([[16 + i * 3.8, -18 + i * 1.7], [20 + i * 3.8, -13 + i * 1]], 1.4, '#fbf7ec')
          figura([[5, -8], [16, -9, 26, -5], [12, -5]], '#ffffff80')
        } else if (k === 1) { // botín
          figura([[1, -3], [1, -34], [17, -35], [18, -20, 25, -15], [42, -13, 43, -3]], col)
          rect(0, -3, 44, 3, '#1a1614')
          rect(0, -3, 13, 5, '#1a1614')
          trazo([[2, -31], [17, -32]], 2, '#00000055')
          for (let i = 0; i < 4; i++) trazo([[14, -29 + i * 4], [19 + i, -27 + i * 4]], 1.2, '#e2d8c0')
        } else if (k === 2) { // taco
          figura([[2, -17], [4, -22, 9, -20], [18, -8, 40, -7], [46, -3, 41, -1], [24, -1], [14, -6, 8, -9], [5, 0], [2.6, 0], [3, -10, 2, -17]], col)
          figura([[9, -18], [18, -9, 32, -7], [16, -6, 9, -18]], '#00000066')
        } else { // de vestir
          figura([[1, -4], [1, -15, 4, -17], [14, -18, 18, -14], [30, -12, 42, -9], [47, -6, 45, -3], [1, -3]], col)
          rect(1, -3, 45, 3, '#191410')
          rect(1, -3, 12, 5, '#191410')
          figura([[5, -16], [14, -17, 18, -14], [12, -12, 5, -16]], '#0000007a')
        }
        figura([[3, -13], [14, -12, 26, -9], [15, -9, 4, -10]], '#ffffff4d')
      }
      for (let i = 0; i < 6; i++) {
        const y = 98 + i * 55
        rect(0, y - 52, LADO, 54, grad(0, y - 52, 0, y, '#00000085', '#00000014'))
        for (let x = 7; x < LADO - 44; x += 62.5) {
          const col = pick(CUERO), k = (i + floor(x / 62)) % 4
          c.save()
          zapato(x + 9, y - 4.4, col, k)
          c.restore()
          c.save()
          rect(x, y - 1, 50, 2, '#00000059')
          zapato(x, y, col, k)
          c.restore()
        }
        balda(y, '#978d7d', '#d8cebb')
        for (let x = 7; x < LADO - 44; x += 62.5) etiqueta(x + 16, y - 1 + max(0, (y - OJO) * .075), 14)
      }
    },
    ferreteria() {
      sala('#8d7654', '#ae9468')
      for (let y = 54; y < 226; y += 9) for (let x = 5; x < LADO; x += 9) rect(x, y, 1.8, 1.8, '#4a3a2473')
      const MANGO = ['#b8342b', '#d8a02f', '#2f5f98', '#2f2f33', '#c9682b', '#3d7a4d'], ACERO = '#c2c5c6', HONDO = '#6d7276'
      const util = [
        (x, y, m) => { rect(x + 9, y + 8, 5, 52, '#a8713c'); rect(x + 9, y + 34, 5, 26, m); figura([[x, y], [x + 16, y - 1], [x + 24, y + 5, x + 25, y + 9], [x + 16, y + 9], [x, y + 9]], HONDO); rect(x, y, 16, 2, ACERO) },
        (x, y, m) => { figura([[x + 1, y + 52], [x + 9, y + 2], [x + 15, y + 2], [x + 22, y + 52]], ACERO); for (let k = 6; k < 50; k += 4) figura([[x + 15 + k * .14, y + k], [x + 18 + k * .14, y + k + 2], [x + 15 + k * .14, y + k + 4]], HONDO); figura([[x, y + 50], [x + 24, y + 50], [x + 21, y + 66, x + 12, y + 66], [x + 2, y + 66, x, y + 50]], m); ovalo(x + 12, y + 57, 5, 3.4, '#8d7654') },
        (x, y, m) => { trazo([[x + 8, y + 2], [x + 11, y + 20]], 5, HONDO); trazo([[x + 17, y + 2], [x + 12, y + 20]], 5, ACERO); ovalo(x + 11.6, y + 20, 4.4, 4.4, HONDO); trazo([[x + 11, y + 24], [x + 2, y + 38, x + 6, y + 56]], 5, m); trazo([[x + 13, y + 24], [x + 22, y + 38, x + 18, y + 56]], 5, m) },
        (x, y) => { rect(x + 8, y + 8, 7, 46, ACERO); rect(x + 10, y + 12, 2, 36, HONDO); ovalo(x + 11.5, y + 6, 8.6, 8, ACERO); figura([[x + 7, y - 4], [x + 16, y - 4], [x + 14, y + 7], [x + 9, y + 7]], '#8d7654'); ovalo(x + 11.5, y + 56, 7.6, 7, ACERO); ovalo(x + 11.5, y + 56, 3.7, 3.4, '#8d7654') },
        (x, y, m) => { for (let k = 0; k < 3; k++) { rect(x + 2 + k * 8, y + 26, 2.6, 32, ACERO); rect(x + k * 8, y + 2, 6.4, 25, m); rect(x + 1.4 + k * 8, y + 2, 1.6, 25, '#ffffff59') } },
        (x, y, m) => { for (const [R, k] of [[14, '#2a2c2e'], [12, m], [9.4, '#2a2c2e'], [8, m], [5.4, '#8d7654']]) ovalo(x + 12, y + 20, R, R * 1.25, k) },
      ]
      for (const [i, y] of [60, 134].entries()) for (let k = 0; k < 12; k++) {
        const x = 6 + k * 31.4, n = floor(k / 2 + i * 2) % 6
        c.save()
        c.translate(2.4, 3)
        c.globalAlpha = .3
        util[n](x, y, '#000')
        c.restore()
        util[n](x, y, MANGO[(n + i * 3) % 6])
      }
      rect(0, 214, LADO, 170, grad(0, 214, 0, 384, '#1c1510', '#33271b'))
      balda(212)
      for (let x = 5; x < LADO - 30; x += 38) {
        const y = 288, col = pick(['#f1ede2', '#c8433a', '#2f6ea5', '#e0b13e', '#4b8a5b', '#d9d4c6'])
        rect(x, y - 46, 34, 46, '#b7b6b0')
        rect(x, y - 38, 34, 31, col)
        rect(x + 5, y - 32, 24, 13, '#fbf7ea')
        renglones(x + 8, y - 29, 17, 2, '#37303a', 2, 4.4)
        cilindro(x, y - 46, 34, 46)
        ovalo(x + 17, y - 46, 17, 3.6, '#dad9d3')
        trazo([[x + 2, y - 43], [x + 17, y - 27, x + 32, y - 43]], 1.2, '#7c7b78')
      }
      balda(288)
      for (let x = 4; x < LADO - 30;) {
        const w = entre(36, 52), n = 2, col = pick(['#c29a63', '#b78c55', '#3f6c94', '#a93c33', '#cda974'])
        for (let k = 0; k < n; k++) {
          const Y = 370 - k * 31
          rect(x, Y - 30, w, 30, col)
          rect(x + w * .2, Y - 23, w * .6, 14, '#f5edd8')
          renglones(x + w * .27, Y - 20, w * .44, 2, '#3a2c2a', 2, 5)
          bulto(x, Y - 30, w, 30)
        }
        x += w + 2
      }
      balda(370)
    },
    repuestos() {
      sala('#5b5a58', '#7f7d78', true)
      const neumatico = (x, y, R) => {
        ovalo(x, y, R, R, '#17181a')
        for (let a = 0; a < 6.28; a += .2) trazo([[x + cos(a) * R * .9, y + sin(a) * R * .9], [x + cos(a + .08) * R, y + sin(a + .08) * R]], 2, '#34363a')
        ovalo(x, y, R * .8, R * .8, '#26282b')
        trazo([[x - R * .7, y - R * .1], [x - R * .55, y - R * .62, x, y - R * .72]], 1.6, '#6b6f75')
        ovalo(x, y, R * .58, R * .58, '#0c0c0d')
        ovalo(x, y, R * .54, R * .54, '#b9bcbd')
        for (let k = 0; k < 5; k++) ovalo(x + cos(k * 1.257 - 1.57) * R * .34, y + sin(k * 1.257 - 1.57) * R * .34, R * .12, R * .14, '#2a2c2f')
        ovalo(x, y, R * .14, R * .14, '#7b7f82')
      }
      // Arriba, colgado de la barra: correas, discos de freno, volantes y mangueras.
      rect(0, 46, LADO, 92, grad(0, 46, 0, 138, '#000000a0', '#00000030'))
      rect(0, 52, LADO, 3.4, '#b9bcbd')
      const colgado = [
        (x) => { for (let k = 0; k < 3; k++) { const X = x + 7 + k * 9, a = 60 + 7 * ((k * 5 + floor(x)) % 3); for (const [g, col] of [[5, '#0d0e10'], [1.3, '#4a4d52']]) trazo([[X - 5, 60], [X - 5, 52 + a], [X, 58 + a, X + 5, 52 + a], [X + 5, 60], [X, 48, X - 5, 60]], g, col) } rect(x + 5, 72, 22, 15, '#e0b32f'); renglones(x + 7, 75, 17, 3, '#222', 2, 4) },
        (x) => { ovalo(x + 17, 92, 17, 17, '#9da1a3'); ovalo(x + 17, 92, 15, 15, '#c6c9ca'); for (let k = 0; k < 12; k++) ovalo(x + 17 + cos(k * .524) * 11.6, 92 + sin(k * .524) * 11.6, 1.3, 1.3, '#44474a'); ovalo(x + 17, 92, 7.6, 7.6, '#7b7f82'); ovalo(x + 17, 92, 3.6, 3.6, '#1c1d1f'); rect(x + 16, 54, 2, 22, '#55585b') },
        (x) => { ovalo(x + 18, 94, 18, 18, '#131416'); ovalo(x + 18, 94, 14, 14, '#4f4e4c'); trazo([[x + 5, 92], [x + 31, 92]], 5.4, '#1b1c1f'); trazo([[x + 18, 94], [x + 18, 109]], 5.4, '#1b1c1f'); ovalo(x + 18, 94, 6, 6, '#b43a2e'); rect(x + 17, 54, 2, 23, '#55585b') },
        (x) => { for (const [R, col] of [[16, '#1a1b1d'], [13, '#3c3f43'], [11, '#17181a'], [8, '#4b4a48']]) ovalo(x + 16, 96, R, R * 1.24, col); rect(x + 14, 54, 4, 26, '#c9a23a'); ovalo(x + 16, 114, 2.6, 2.6, '#c9ccc9') },
      ]
      for (let x = 6, k = 0; x < LADO - 34; x += 38.6, k++) colgado[[0, 1, 0, 2, 3, 0, 1, 2, 0, 3][k % 10]](x)

      // Bidones de aceite, con asa y etiqueta grande.
      rect(0, 140, LADO, 74, grad(0, 140, 0, 214, '#000000a8', '#00000033'))
      fila(212, 72, () => {
        const grande = r() < .62, w = grande ? 36 : 24, a = grande ? 64 : 47
        const col = pick(['#d9ab2b', '#b5352c', '#2b5c98', '#26292d', '#d8d3c4', '#2f7a55']), otro = pick(['#f3ead2', '#d9ab2b', '#b5352c'])
        return [w, 2 + floor(r() * 2), (x) => {
          const y = 212
          figura([[x, y], [x, y - a * .74], [x + w * .1, y - a * .84], [x + w * .56, y - a * .86], [x + w * .6, y - a], [x + w * .9, y - a], [x + w * .92, y - a * .84], [x + w, y - a * .74], [x + w, y]], col)
          figura([[x + w * .14, y - a * .68], [x + w * .5, y - a * .72], [x + w * .5, y - a * .8], [x + w * .2, y - a * .79]], '#00000080')
          rect(x + w * .62, y - a - 4, w * .26, 6, '#17181a')
          rect(x + w * .1, y - a * .58, w * .8, a * .44, otro)
          rect(x + w * .1, y - a * .5, w * .8, a * .13, '#7d231d')
          ovalo(x + w * .5, y - a * .25, w * .16, a * .07, '#c98a1e')
          bulto(x, y - a * .8, w, a * .8)
        }]
      })
      balda(212, '#6b6e70', '#b3b6b6')

      // Filtros: de aceite, con su culata acanalada, y de aire, de papel plisado.
      rect(0, 226, LADO, 52, grad(0, 226, 0, 278, '#000000a8', '#00000033'))
      fila(276, 50, () => {
        const col = pick(['#d2622a', '#2b5c98', '#e6e1d3', '#c9a02c', '#24272b'])
        if (r() < .6) return [25, 2 + floor(r() * 3), (x) => {
          const y = 276
          rect(x, y - 35, 25, 35, col)
          rect(x + 1.4, y - 43, 22, 9, col)
          for (let k = 0; k < 7; k++) rect(x + 2 + k * 3.2, y - 43, 1.3, 9, '#00000066')
          rect(x, y - 24, 25, 11, col === '#e6e1d3' ? '#b5352c' : '#f1ecde')
          rect(x + 4, y - 21, 15, 2, '#26262a')
          rect(x, y - 4, 25, 4, '#1c1d1f')
          cilindro(x, y - 43, 25, 43)
        }]
        return [44, 1 + floor(r() * 2), (x) => {
          for (const y of [276, 254]) {
            rect(x, y - 20, 44, 20, '#d9d2bd')
            for (let k = 0; k < 44; k += 2.6) rect(x + k, y - 17, 1.1, 14, '#5b523f')
            rect(x, y - 21, 44, 4, '#cf5f28')
            rect(x, y - 4, 44, 4, '#cf5f28')
            cilindro(x, y - 21, 44, 21)
          }
        }]
      })
      balda(276, '#6b6e70', '#b3b6b6')

      // Al pie, llantas de pie apoyadas unas en otras: lo primero que se ve.
      rect(0, 290, LADO, 94, grad(0, 290, 0, 384, '#0d0d0e', '#2f2d2a'))
      for (let x = 30; x < LADO + 20; x += 54) neumatico(x, 336, 42)
    },
    afiches() {
      // Veinte carteles sueltos en cuadrícula de 5 × 4: `alzado.js` pega cada
      // uno por separado, así que ninguno pisa a su vecino.
      rect(0, 0, LADO, LADO, '#a39a89')
      const PAPEL = ['#e9e2cf', '#efe9da', '#e4dcc4', '#dfe0da', '#ead9b4', '#e8e4d8'], TINTA = ['#a8463c', '#41628c', '#4b7d66', '#c39a3f', '#85475a', '#b9714a']
      const w = LADO / 5, h = LADO / 4
      for (let n = 0; n < 20; n++) {
        const k = n % 4, pleno = n % 5 === 2, m = w * .1
        const f = pleno ? pick(TINTA) : pick(PAPEL), t = pleno ? '#f3ead2' : pick(['#39343a', '#7d3530', '#33476a']), t2 = pleno ? '#ead9b4' : pick(TINTA)
        c.save()
        c.translate((n % 5) * w, floor(n / 5) * h)
        c.beginPath()
        c.rect(1, 1, w - 2, h - 2)
        c.clip()
        rect(0, 0, w, h, f)
        if (k === 0) {
          rect(m, h * .08, w - 2 * m, h * .12, t)
          rect(m, h * .24, (w - 2 * m) * .74, h * .05, t2)
          ovalo(w / 2, h * .53, w * .29, h * .16, t2)
          ovalo(w / 2, h * .5, w * .1, h * .07, f)
          rect(w * .36, h * .56, w * .28, h * .09, f)
          renglones(m, h * .77, w - 2 * m, 4, t, h * .02, h * .05)
        } else if (k === 1) {
          renglones(m, h * .08, w - 2 * m, 2, t, h * .08, h * .13)
          rect(m, h * .38, w - 2 * m, h * .3, t2)
          for (let i = 0; i < 4; i++) figura([[m + (w - 2 * m) * i / 4, h * .68], [m + (w - 2 * m) * (i + .5) / 4, h * entre(.44, .56)], [m + (w - 2 * m) * (i + 1) / 4, h * .68]], '#3d3a3c')
          renglones(m, h * .75, w - 2 * m, 4, t, h * .02, h * .048)
        } else if (k === 2) {
          rect(0, 0, w, h * .25, t2)
          renglones(m, h * .07, w - 2 * m, 2, '#fbf3dc', h * .05, h * .09)
          renglones(m, h * .34, w - 2 * m, 7, t, h * .02, h * .056)
          rect(m, h * .8, w - 2 * m, h * .1, t)
        } else {
          // Aviso de tira y recorta: casi todo papel y letra menuda.
          rect(m, h * .1, w - 2 * m, h * .09, t)
          renglones(m, h * .27, w - 2 * m, 8, '#5b565a', h * .014, h * .056)
          for (let i = 0; i < 6; i++) if (r() < .7) rect(w * (.06 + i * .15), h * .8, w * .12, h * .18, '#cfc7b3')
        }
        // Dobleces, sol y agua sucia.
        for (let i = 0; i < 4; i++) trazo([[entre(0, w), 0], [entre(0, w), h / 2, entre(0, w), h]], .8, i % 2 ? '#ffffff4d' : '#6b5f4a2e')
        for (let i = 0; i < 3; i++) rect(entre(0, w), entre(0, h * .5), entre(2, 7), h, '#8d7f662b')
        rect(0, 0, w, h, grad(0, 0, w, h, '#fff6dc4d', '#ffffff14', '#6b5a4040'))
        c.restore()
      }
    },
  }
  locales[nombre]()
  if (nombre === 'afiches') return
  const blanca = nombre === 'botica' || nombre === 'optica' || nombre === 'celulares'
  if (blanca) rect(0, 0, LADO, LADO, '#141a2226')
  else {
    // La luz de los tubos llega al género aunque la fachada esté en sombra.
    c.globalCompositeOperation = 'screen'
    rect(0, 0, LADO, LADO, grad(0, 0, 0, LADO, '#4a4030', '#3a3229', '#2c2723'))
    c.globalCompositeOperation = 'source-over'
  }
  // El vidrio: penumbra en los costados, cielo arriba y un reflejo sesgado.
  rect(0, 0, LADO, LADO, grad(0, 0, LADO, 0, '#0a0c1140', '#0a0c1100', '#0a0c1100', '#0a0c1100', '#0a0c1138'))
  figura([[118, 0], [196, 0], [66, LADO], [-12, LADO]], '#cfe2ea12')
  figura([[214, 0], [238, 0], [108, LADO], [84, LADO]], '#cfe2ea12')
}
