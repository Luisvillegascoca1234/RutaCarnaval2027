import { seguirContinuo, seguirTrazado } from '../seguirMuro'
import { altitude } from '../grade'
import { enAcera } from '../enAcera'
import { caserioOeste } from './caserio'
import { plazuelasOeste } from './plazuelas'

// Árboles, postes, canchas y coches de la zona oeste. Los postes siguen la
// línea que se ve en las panorámicas de cada calle; su paso exacto es estimado.
// x,z,ángulo hacia la calzada. El guion une el tendido con el poste anterior.
const postes = `
-1602.2,1074.2,1.67 -1632.8,1083.8,1.09- -1662.9,1099.3,1.09- -1682.7,1122.8,0.27- -1691.2,1154.2,0.26- -1698.9,1182.6,0.26- -1707.4,1213.3,0.35- -1718.4,1243.4,0.35- -1728.6,1271.6,0.35-
-1739.0,1300.0,0.35- -1557.9,1521.5,-1.64 -1540.2,1524.7,-1.00- -1515.8,1541.6,-0.97- -1496.0,1555.1,-0.99- -1402.7,1594.0,-1.28 -1379.5,1604.0,-0.82- -1370.9,1623.4,-0.37- -1587.5,1082.7,-1.27
-1559.0,1091.6,-1.27- -1525.5,1102.0,-1.27- -1302.8,641.9,-1.23 -1334.7,630.5,-1.23- -1366.1,619.2,-1.23- -1395.4,608.9,-1.24- -1417.8,601.2,-1.24- -1447.0,591.3,-1.26- -983.9,666.0,0.4
-1008.8,663.2,1.81- -1035.8,652.8,2.04- -1061.2,636.4,2.15- -1088.4,620.7,2.09- -1114.1,606.1,2.09- -1143.1,596.1,1.86- -896.2,679.3,1.58 -927.8,678.9,1.58- -962.0,681.2,1.47-
-1388.7,595.2,0.29 -1395.7,627.1,0.07- -1387.4,660.3,-0.44- -1380.2,690.7,-0.03- -1381.7,724.0,0.06- -1386.3,757.3,0.15- -1401.6,736.1,2.65 -1420.8,707.2,2.44- -1441.6,684.1,2.37-
-1467.3,661.6,2.24- -1586.4,607.0,1.83 -1618.2,598.5,1.83- -1647.6,590.7,1.83- -1670.5,571.2,2.46- -1025.3,610.7,1.65 -1048.6,594.7,2.31- -1073.0,571.4,2.2- -1198.4,504.8,0.83
-1223.9,525.8,1.02- -1249.4,538.1,1.27- -1280.6,545.6,1.48- -1313.4,547.4,1.56- -1341.5,542.7,1.78- -1368.3,531.9,1.96- -1398.1,518.3,2.03- -1428.5,503.1,2.03- -1454.8,490.0,2.03-
-1483.0,477.9,1.86- -1288.9,633.6,-3.01 -1284.8,602.9,-3.01- -1771.7,1127.4,2.84 -1548.7,1261.5,-0.07 -1560.2,1291.3,0.45- -1576.9,1314.2,0.77- -1601.4,1338.6,1.04- -1629.5,1351.8,1.21-
-1658.6,1367.4,0.83- -1681.7,1388.3,0.83- -1703.7,1408.3,0.83- -1408.7,716.4,-2.86 -1403.8,686.8,3.03- -1417.2,656.3,2.47- -1435.5,633.4,2.47- -1439.7,606.1,-2.85-
-1221.9,1677.9,0.34 -1231.9,1706.2,0.34- -1241.8,1733.5,0.34- -1476.3,1000.4,1.86 -1508.0,991.0,1.86-
`
// x,z,alto y forma (c copa, p conífera), leídos en la imagen de satélite.
const arboles = `
-1581.0,1262.0,9p -1577.0,1272.0,10p -1574.0,1282.0,9p -1582.0,1282.0,8p -1569.0,1281.0,7p -1582.5,1295.0,8p -1586.2,1208.1,7p -1551.0,1262.0,5c -1555.0,1266.0,5c
-1540.0,1384.0,4c -1532.5,1378.0,4c -1606.2,1389.0,4c -1614.0,1385.5,4c -1514.0,1342.0,4c -1498.0,1446.2,6c -1556.5,1480.0,5c -1551.0,1483.5,5c -1386.2,720.8,7c
-1412.5,784.0,8c -1261.0,569.0,7c -1237.0,560.0,3c -1236.0,570.0,3c -1238.0,550.0,3c -1107.5,624.0,5c -1297.0,617.0,6c -1003.0,632.0,6c -1734.0,1085.0,7c
-1740.0,1090.0,7c -1727.8,1091.3,6c -1646.0,1117.0,7c -1646.1,1177.3,6c -1665.0,1165.0,5c -1667.2,1199.1,7p -1657.6,1206.5,8p -1650.6,1198.5,7p -1445.5,1485.0,4c
-1447.5,1490.0,4c -1436.5,1460.0,4c -1391.0,1490.0,6p -1390.0,1503.0,7p -1393.2,1512.0,6p -1386.0,1480.0,6p -1342.5,1515.0,6c -1275.0,1583.0,7p -1277.0,1592.0,7p
-1329.0,1625.0,6c -1325.0,1632.0,5c -1292.0,1455.0,4c -1285.0,1460.0,3c -1557.0,1477.0,4c -1401.0,607.0,5c -1406.5,605.1,4c -1412.0,603.2,8p -1416.5,601.7,5c
-1424.0,599.1,4c -1410.8,596.5,3c -1416.8,594.4,2.6c -1423.8,592.0,3c -1431.8,589.3,3.5c -1347.3,626.0,4c -1073.4,647.6,7p
`
// x,z,giro,tipo y color. Coches de vecinos, arrimados a la acera sin postes.
const coches = `
-1646.3,1100.9,2.05,jb9bfc2 -1676.3,1126.1,2.88,w4a5257 -1714.9,1255.5,5.96,hb9bfc2 -1729.3,1298.1,5.96,heceeec -1609.2,1514.6,4.9,w6d1f2c -1602.3,1513.5,1.75,w4a5257 -1586.5,1510.9,1.75,j8a2f2f -1506.2,1526.6,4.04,w47564b -1460.0,1558.1,0.97,sd9dbd9
-1420.4,1572.5,4.65,hd9dbd9 -1364.1,1595.8,0.67,s2a2c2e -1550.0,1090.2,1.28,j4a5257 -1543.3,1092.2,1.28,j2a2c2e -914.9,579.8,2.68,j2a2c2e -1086.6,627.5,1.04,hb9bfc2 -1100.4,619.5,4.18,md9dbd9 -960.9,686.7,4.82,h1f2f55 -1408.7,738.4,3.62,w8a2f2f
-1433.6,701.8,3.82,jeceeec -1452.7,681.6,0.77,j4a5257 -1474.5,664.6,0.9,w47564b -1480.0,660.4,4.07,w1f2f55 -1650.4,597.5,4.4,m4a5257
-1222.2,1689.4,5.94,ja8262b -1228.6,1707.3,5.94,wd9dbd9 -946.1,624.6,2.44,w2c3550 -957.2,636.7,2.38,s4a5257
`
const lista = (texto) => texto.trim().split(/\s+/)
const tipos = { h: 'hatch', s: 'sedan', w: 'wagon', j: 'jeep', m: 'micro' }

// Baranda y farolas rojas donde las gradas dejan la Washington.
function bocaDeGradas(conjunto) {
  conjunto(-1068, 641.7, 0, () => ({ viga, tubo }) => {
    const P = Array.from({ length: 6 }, (_, k) => [3.4 - 6.8 * k / 5, 1.9 - 4.3 * k / 5]), hierro = 0xc9ccc8
    P.forEach(([x, z], k) => {
      tubo(x, .5, z, .035, 1, hierro)
      if (k) for (const y of [.35, .66, 1]) viga([P[k - 1][0], y, P[k - 1][1]], [x, y, z], .045, hierro)
    })
    for (const [x, z] of [[3.7, 1.2], [-4.2, -3.4]]) { tubo(x, 2.6, z, .07, 5.2, 0xb02a2c); viga([x, 5.2, z], [x + .6, 5.5, z - 1.1], .05, 0xb02a2c) }
  })
}
export function conjuntosOeste(conjunto, piezas) {
  caserioOeste(conjunto)
  bocaDeGradas(conjunto)
  let previo
  for (const [i, poste] of lista(postes).entries()) {
    const unido = poste.endsWith('-'), [X, Z, g] = (unido ? poste.slice(0, -1) : poste).split(',').map(Number), [x, z] = alBordillo(...seguirTrazado(X, Z), g)
    tendido(conjunto, x, z, g, unido && previo, i)
    previo = [x, z, g]
  }
  for (const arbol of lista(arboles)) {
    const [x, z, h] = arbol.split(',')
    conjunto(+x, +z, 0, (_, plantar) => { plantar(0, 0, parseFloat(h), h.endsWith('p') ? 'pine' : 'copa'); return () => {} })
  }
  cancha(conjunto)
  plazuelasOeste(conjunto, altitude)
}

// El poste va en la acera, a un paso del bordillo. Los leídos en la foto que caen
// en la calzada o dentro de una casa se corren de frente hasta ese sitio.
function alBordillo(x, z, g) {
  const u = Math.cos(g), v = Math.sin(g), pisa = (d) => enAcera(x + u * d, z + v * d)
  for (let d = 0; d < 4; d += .1) {
    if (pisa(0) ? pisa(d) : !pisa(-d)) continue
    const corre = pisa(0) ? (d > 1.6 || d < .3 ? d - .4 : 0) : -d - .3
    return pisa(corre) ? [x + u * corre, z + v * corre] : [x, z]
  }
  return [x, z]
}

function tendido(conjunto, x, z, g, previo, i) {
  const madera = i % 4 === 1, tono = madera ? 0x6f5b49 : 0x9a978f, alto = madera ? 7.4 : 8.2
  conjunto(x, z, 0, (obstaculo) => {
    obstaculo(0, 0, .13)
    const y = altitude(x, z), u = Math.cos(g), v = Math.sin(g)
    return ({ tubo, viga, caja, paño, sinSombra }) => {
      tubo(0, y + alto / 2 - .2, 0, madera ? .11 : .13, alto + .4, tono)
      const cruce = [y + alto - .35, y + alto - 1.5]
      viga([-u * .5, cruce[0], -v * .5], [u * .75, cruce[0], v * .75], .09, tono)
      if (i % 2 === 0) {
        viga([0, y + alto - 1.1, 0], [u * 1.5, y + alto - .65, v * 1.5], .06, 0x7f8482)
        caja(u * 1.65, y + alto - .65, v * 1.65, .5, .12, .22, 0xc9ccc8, Math.PI / 2 - g)
      }
      if (i % 9 === 4) tubo(u * .35, y + alto - 2.2, v * .35, .27, .8, 0x7d8583)
      if (!previo) return
      // Tres hilos con su comba hasta el poste anterior.
      const [a, b, h] = previo, X = a - x, Z = b - z, Y = altitude(a, b) - y, L = Math.hypot(X, Z), nu = -Z / L * .025, nv = X / L * .025
      sinSombra(() => { for (const [s, c] of [[-.45, 0], [.68, 0], [.12, 1]]) {
        const p = [s * u, s * v], q = [X + s * Math.cos(h), Z + s * Math.sin(h)], n = 5
        const en = (f) => [p[0] + (q[0] - p[0]) * f, cruce[c] + Y * f - .028 * L * 4 * f * (1 - f), p[1] + (q[1] - p[1]) * f]
        for (let k = 0; k < n; k++) {
          const A = en(k / n), B = en((k + 1) / n)
          paño([A[0] - nu, A[1], A[2] - nv], [B[0] - nu, B[1], B[2] - nv], [B[0] + nu, B[1] + .03, B[2] + nv], [A[0] + nu, A[1] + .03, A[2] + nv], 0x2c2d2e)
        }
      } })
    }
  }, { cotaAbsoluta: true })
}

// Cancha de césped sintético junto a la subida de la Panamericana.
function cancha(conjunto) {
  const [A, B, C, D] = [[-1669.2, 1122], [-1656.8, 1118.4], [-1663.5, 1146.5], [-1675.9, 1145]].map((p) => seguirContinuo(...p)), X = -1666, Z = 1133
  const en = (s, t) => [0, 1].map((k) => (A[k] * (1 - s) + B[k] * s) * (1 - t) + (D[k] * (1 - s) + C[k] * s) * t)
  const P = (s, t, y) => { const [x, z] = en(s, t); return [x - X, altitude(x, z) + y, z - Z] }
  conjunto(X, Z, 0, () => ({ paño }) => {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) paño(P(i / 6, j / 10, .3), P((i + 1) / 6, j / 10, .3), P((i + 1) / 6, (j + 1) / 10, .3), P(i / 6, (j + 1) / 10, .3), j % 2 ? 0x4f8a48 : 0x467d41)
    const raya = (s, t, S, T, e) => { for (let k = 0; k < 6; k++) { const a = [s + (S - s) * k / 6, t + (T - t) * k / 6], b = [s + (S - s) * (k + 1) / 6, t + (T - t) * (k + 1) / 6], q = s === S ? [.008, 0] : [0, .005]; paño(P(a[0] - q[0], a[1] - q[1], e), P(b[0] - q[0], b[1] - q[1], e), P(b[0] + q[0], b[1] + q[1], e), P(a[0] + q[0], a[1] + q[1], e), 0xe9ece4) } }
    for (const r of [[.05, .04, .95, .04], [.05, .96, .95, .96], [.05, .5, .95, .5], [.05, .04, .05, .96], [.95, .04, .95, .96]]) raya(...r, .36)
  }, { cotaAbsoluta: true })
}

// Coches parados: aparcado(x, z, giro, tipo, color, franja, extension). La
// extensión es un identificador de grupo y no puede repetirse entre zonas.
export function aparcadosOeste(aparcado) {
  for (const [i, coche] of lista(coches).entries()) {
    const [x, z, giro, t] = coche.split(','), color = parseInt(t.slice(1), 16)
    aparcado(...seguirTrazado(+x, +z), +giro, tipos[t[0]], color, color, 60000 + i)
  }
}
