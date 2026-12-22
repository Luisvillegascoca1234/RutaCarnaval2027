import { altitude } from '../grade'
import { caserioOeste } from './caserio'

// Árboles, postes, canchas y coches de la zona oeste. Los postes siguen la
// línea que se ve en las panorámicas de cada calle; su paso exacto es estimado.
// x,z,ángulo hacia la calzada. El guion une el tendido con el poste anterior.
const postes = `
-1602.2,1074.2,1.67 -1632.8,1083.8,1.09- -1662.9,1099.3,1.09- -1682.7,1122.8,0.27- -1691.2,1154.2,0.26- -1698.9,1182.6,0.26- -1707.4,1213.3,0.35- -1718.4,1243.4,0.35- -1728.6,1271.6,0.35-
-1739.0,1300.0,0.35- -1558.6,1510.6,-1.71 -1534.6,1514.7,-0.95- -1510.5,1531.7,-0.95- -1483.8,1549.8,-0.99- -1399.9,1582.7,-1.24 -1372.5,1594.5,-0.68- -1358.6,1622.8,-0.36- -1587.5,1082.7,-1.27
-1560.7,1091.1,-1.27- -1528.8,1100.9,-1.27- -1302.8,641.9,-1.23 -1330.7,631.9,-1.23- -1360.7,621.2,-1.23- -1395.8,608.7,-1.24- -1418.2,601.1,-1.24- -1447.7,591.1,-1.26- -980.1,656.8,0.4
-994.1,666.7,1.81- -1025.6,658.0,2.04- -1052.9,641.8,2.15- -1081.5,624.6,2.09- -1109.0,609.0,2.09- -1141.2,596.7,1.86- -896.2,679.3,1.58 -926.0,678.9,1.58- -957.8,680.7,1.47-
-1388.7,595.2,0.29 -1395.9,629.0,0.07- -1387.1,660.8,-0.44- -1380.3,688.7,-0.03- -1381.4,718.6,0.06- -1385.0,748.4,0.15- -1400.8,737.4,2.65 -1419.3,709.1,2.44- -1440.5,685.3,2.37-
-1463.1,664.9,2.24- -1570.8,611.1,1.83 -1599.7,603.5,1.83- -1630.4,595.3,1.83- -1657.4,585.2,2.29- -1674.2,562.9,3.03- -1025.3,610.7,1.65 -1050.4,593.1,2.31- -1075.1,569.9,2.2-
-1207.2,512.8,0.83 -1233.3,531.1,1.12- -1263.8,542.4,1.37- -1291.6,546.7,1.48- -1322.7,546.6,1.78- -1352.2,538.5,1.96- -1379.5,527.1,1.98- -1409.2,512.8,2.03- -1437.3,498.7,2.03-
-1467.6,483.5,2.03- -1288.9,633.6,-3.01 -1771.7,1127.4,2.84 -1780.6,1098.3,2.84- -1548.7,1261.5,-0.07 -1559.3,1289.3,0.45- -1577.8,1315.1,0.77- -1600.5,1338.1,1.04- -1629.1,1351.6,1.21-
-1655.8,1365.5,1.02- -1679.4,1386.3,0.83- -1701.0,1405.9,0.83- -1405.0,680.5,2.76 -1418.5,654.7,2.47- -1439.6,627.8,2.62- -1438.7,602.6,-2.85-
`
// x,z,alto y forma (c copa, p conífera), leídos en la imagen de satélite.
const arboles = `
-1581.0,1262.0,9p -1577.0,1272.0,10p -1574.0,1282.0,9p -1582.0,1282.0,8p -1569.0,1281.0,7p -1582.5,1295.0,8p -1586.2,1208.1,7p -1551.0,1262.0,5c -1555.0,1266.0,5c
-1540.0,1384.0,4c -1532.5,1378.0,4c -1606.2,1389.0,4c -1614.0,1385.5,4c -1514.0,1342.0,4c -1498.0,1446.2,6c -1556.5,1480.0,5c -1551.0,1483.5,5c -1386.2,720.8,7c
-1412.5,784.0,8c -1261.0,569.0,7c -1237.0,560.0,3c -1236.0,570.0,3c -1238.0,550.0,3c -1107.5,624.0,5c -1297.0,617.0,6c -1003.0,632.0,6c -1734.0,1085.0,7c
-1740.0,1090.0,7c -1727.8,1091.3,6c -1646.0,1117.0,7c -1646.1,1177.3,6c -1665.0,1165.0,5c -1667.2,1199.1,7p -1657.6,1206.5,8p -1650.6,1198.5,7p -1445.5,1485.0,4c
-1447.5,1490.0,4c -1436.5,1460.0,4c -1391.0,1490.0,6p -1390.0,1503.0,7p -1393.2,1512.0,6p -1386.0,1480.0,6p -1342.5,1515.0,6c -1275.0,1583.0,7p -1277.0,1592.0,7p
-1329.0,1625.0,6c -1325.0,1632.0,5c -1292.0,1455.0,4c -1285.0,1460.0,3c -1557.0,1477.0,4c
`
// x,z,giro,tipo y color. Coches de vecinos, arrimados a la acera sin postes.
const coches = `
-1646.3,1100.9,2.05,jb9bfc2 -1676.3,1126.1,2.88,w4a5257 -1688.6,1169.3,6.02,h1f2f55 -1702.7,1219.5,5.96,hd9dbd9 -1705.0,1226.1,2.82,j8a2f2f -1713.9,1252.7,5.96,h6d1f2c -1719.1,1267.8,5.96,jb79b56 -1724.2,1283.0,5.96,j2a2c2e -1619.0,1516.3,4.89,w47564b
-1591.4,1511.7,1.75,s47564b -1564.8,1505.0,1.87,h8a2f2f -1514.9,1518.2,0.95,w2a2c2e -1509.3,1522.5,4.1,m6d1f2c -1391.4,1578.6,4.37,hd9dbd9 -1378.3,1584.0,1.12,s4a5257 -1372.0,1587.0,1.12,h8a2f2f -1348.9,1626.3,3.59,mb9bfc2 -1345.4,1632.3,0.48,h6d1f2c
-1552.9,1089.4,1.28,h8a2f2f -1526.1,1097.3,1.28,s47564b -901.4,554.1,5.82,j8a2f2f -908.4,568.5,2.68,heceeec -911.5,574.8,2.68,j47564b -1042.7,655.4,4.13,m1f2f55 -1048.7,651.8,4.13,jeceeec -1086.3,629.1,4.2,jb9bfc2 -980.6,690.3,4.82,w1f2f55
-1399.1,757.0,0.48,j6d1f2c -1406.4,742.8,0.48,meceeec -1419.9,718.9,0.67,h2a2c2e -1424.3,713.5,0.67,sd9dbd9 -1442.3,692.4,3.91,wb9bfc2 -1462.5,673.7,4.05,j2a2c2e -1468.1,669.5,4.05,jb9bfc2 -1480.8,659.8,0.94,seceeec
`
const lista = (texto) => texto.trim().split(/\s+/)
const tipos = { h: 'hatch', s: 'sedan', w: 'wagon', j: 'jeep', m: 'micro' }

export function conjuntosOeste(conjunto, piezas) {
  caserioOeste(conjunto)
  let previo
  for (const [i, poste] of lista(postes).entries()) {
    const unido = poste.endsWith('-'), [x, z, g] = (unido ? poste.slice(0, -1) : poste).split(',').map(Number)
    tendido(conjunto, x, z, g, unido && previo, i)
    previo = [x, z, g]
  }
  for (const arbol of lista(arboles)) {
    const [x, z, h] = arbol.split(',')
    conjunto(+x, +z, 0, (_, plantar) => { plantar(0, 0, parseFloat(h), h.endsWith('p') ? 'pine' : 'copa'); return () => {} })
  }
  cancha(conjunto)
}

function tendido(conjunto, x, z, g, previo, i) {
  const madera = i % 4 === 1, tono = madera ? 0x6f5b49 : 0x9a978f, alto = madera ? 7.4 : 8.2
  conjunto(x, z, 0, (obstaculo) => {
    obstaculo(0, 0, .13)
    const y = altitude(x, z), u = Math.cos(g), v = Math.sin(g)
    return ({ tubo, viga, caja, paño }) => {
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
      for (const [s, c] of [[-.45, 0], [.68, 0], [.12, 1]]) {
        const p = [s * u, s * v], q = [X + s * Math.cos(h), Z + s * Math.sin(h)], n = 5
        const en = (f) => [p[0] + (q[0] - p[0]) * f, cruce[c] + Y * f - .028 * L * 4 * f * (1 - f), p[1] + (q[1] - p[1]) * f]
        for (let k = 0; k < n; k++) {
          const A = en(k / n), B = en((k + 1) / n)
          paño([A[0] - nu, A[1], A[2] - nv], [B[0] - nu, B[1], B[2] - nv], [B[0] + nu, B[1] + .03, B[2] + nv], [A[0] + nu, A[1] + .03, A[2] + nv], 0x2c2d2e)
        }
      }
    }
  }, { cotaAbsoluta: true })
}

// Cancha de césped sintético junto a la subida de la Panamericana.
function cancha(conjunto) {
  const [A, B, C, D] = [[-1669.2, 1122], [-1656.8, 1118.4], [-1663.5, 1146.5], [-1675.9, 1145]], X = -1666, Z = 1133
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
    aparcado(+x, +z, +giro, tipos[t[0]], color, color, 60000 + i)
  }
}
