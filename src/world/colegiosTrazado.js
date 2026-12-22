// Interiores de manzana que ocupan los colegios del oeste y sus vecinos
// abiertos: el bloque de la esquina y el salón del Anglo Americano, la
// terraza y la nave del coliseo del Colegio Alemán, las canchas del club
// de tenis, el jardín del pabellón de teja y el auditorio del Postel.
// Las cubiertas interiores genéricas no deben tapar esos volúmenes.
// Contorno del club de tenis en OSM (586634068): las casas genéricas
// del este de la manzana quedan fuera.
const clubTenis=[[-1543,1200],[-1506.3,1211.8],[-1522.4,1262.4],[-1508.3,1266.7],
  [-1523.4,1305.9],[-1557.2,1295.2],[-1542.5,1262.4],[-1543,1205.1]]

// Baptista al sur de Sucre, entre el coliseo del Colegio Alemán y el Oruro
// Tenis Club, es más angosta que el tramo norte del Anglo Americano (~5,7 m
// de calzada frente a ~7,6 m). Cada pareja lleva el muro y el bordillo a su
// alineación real sin quebrar las esquinas de Sucre ni el giro sur.
export const esquinasBaptistaSur=[
  [-1551.74,1198.69,-1550.64,1199.03],[-1549.89,1254.17,-1548.74,1254.13],
  [-1550.28,1197.58,-1549.37,1197.86],[-1548.39,1254.22,-1547.44,1254.19],
  [-1541.03,1201.94,-1542.32,1201.56],[-1539.27,1254.52,-1540.62,1254.57],
  [-1542.6,1199.91,-1543.51,1199.64],[-1540.78,1254.47,-1541.73,1254.50],
]
function dentro(x,z,anillo){
  let v=false
  for(let i=0,j=anillo.length-1;i<anillo.length;j=i++){
    const [a,b]=anillo[i],[c,d]=anillo[j]
    if(b>z!==d>z && x<(c-a)*(z-b)/(d-b)+a)v=!v
  }
  return v
}
// Jardines, cocheras y traseras de Linares, Murguía, Petot, Camacho y
// Washington. Cada franja va del extremo izquierdo al derecho del frente,
// mirando desde la calle, y se mete `fondo` metros en la manzana entre las
// abscisas s0 y s1.
const franjas=[
  [-1489.75,1308.99,-1405.18,1329.24,0,87,14],[-1408.4,1339.37,-1493.09,1319.09,0,87,16],
  [-1462.07,1225.3,-1489.75,1308.99,0,88,13],[-1502.11,1312.59,-1472.24,1222.29,0,95,11],[-1502.11,1312.59,-1472.24,1222.29,53,62,24],
  [-1468.97,1212.2,-1443.02,1130.08,0,86,11],[-1468.97,1212.2,-1443.02,1130.08,28,63,15],
  [-1305.57,1358.38,-1226.14,1382.84,0,83,14],[-1229.9,1392.77,-1308.9,1368.44,0,83,12],[-1229.9,1392.77,-1308.9,1368.44,0,37,18],
  [-1246.5,1434.9,-1229.9,1392.77,0,45,14],[-1226.14,1382.84,-1197.16,1302.71,0,22,10],
  [-1505.44,1322.65,-1558.89,1305.08,0,56,18],[-1519.27,1364.46,-1505.44,1322.65,0,44,17],
  [-1280.37,1279.01,-1305.57,1358.38,0,83,11],[-1405.18,1329.24,-1379.89,1249.62,0,83,11],
  [-1319.06,1365.38,-1399.2,1341.8,0,83,13],[-1319.06,1365.38,-1399.2,1341.8,19,36,30],
  // Petot al sur de Murguía: jardín de la casa blanca, edificio de cuatro
  // plantas y sus vecinos; enfrente, el solar, la ruina y la torre crema.
  [-1434.04,1420.12,-1408.4,1339.37,0,24,12],[-1434.04,1420.12,-1408.4,1339.37,23,40,29],[-1434.04,1420.12,-1408.4,1339.37,40,85,18],
  [-1399.2,1341.8,-1426.08,1426.43,0,22,21],[-1399.2,1341.8,-1426.08,1426.43,22,43,11],[-1399.2,1341.8,-1426.08,1426.43,43,53,32],[-1457.59,1491,-1436.44,1430.46,0,64,13],[-1428.81,1431.36,-1450.5,1493.43,0,66,10],[-1434.04,1420.12,-1518.31,1394.45,12,33,9],
].map(([a,b,c,d,s0,s1,fondo])=>{ const L=Math.hypot(c-a,d-b); return {a,b,u:(c-a)/L,v:(d-b)/L,s0,s1,fondo} })
const enFranja=(x,z)=>franjas.some(f=>{
  const s=(x-f.a)*f.u+(z-f.b)*f.v, h=(x-f.a)*f.v-(z-f.b)*f.u
  return s>f.s0-1.5 && s<f.s1+1.5 && h>-1 && h<f.fondo
})
export function enPatiosColegios(x,z){
  if(x>-1600 && x< -1190 && z>1125 && z<1500 && enFranja(x,z))return true
  // Casa interior que asomaba sobre el jardín blanco de Linares.
  if(Math.hypot(x+1436.4,z-1174.1)<1)return true
  if(x>-1543 && x< -1503 && z>1158 && z<1207)return true
  if(x>-1632 && x< -1545 && z>1168 && z<1262)return true
  if(dentro(x,z,clubTenis))return true
  if(x>-1600 && x< -1547 && z>1135 && z<1188.19+(x+1549.81)*.3162)return true
  return x>-1393 && x< -1305 && z>1288 && z<1345
}
