import { ajustarPagadorEstacion } from './pagadorEstacionTrazado'
import { predio } from './predios'
import {
  institutoAldana, tiendaSoriaAldana, tejaSeisAldana, rejaSeisAldana,
  verdePotosiAldana, balconPotosiAldana, tapiaPotosiAldana, curvaPotosiAldana,
  nayjama, balconPagadorAldana, escuelaAldana, cafeAldana, puntaAldana,
} from './aldanaEsquinas'

// El callejón de la pared de piedra se abre hacia la estación. Mover
// juntos el borde del pavimento y el de la manzana mantiene la acera.
export function ajustarAldana(align,bisel){
  ajustarPagadorEstacion(align,bisel)
  if(align){
    align({muro:.443,borde:1.043},
      [-988.6,1554.86,-1065.45,1535.23],[-987.61,1556.67,-1067.37,1536.29],
      [-1068.76,1545.32,-992.08,1564.92],[-1069.74,1543.52,-990.1,1563.87])
    align({muro:.223,borde:.823},
      [-897.15,1583.98,-973.42,1559.27],[-896.26,1585.85,-975.31,1560.23],
      [-976.86,1569.3,-900.81,1593.94],[-977.78,1567.42,-898.88,1592.99])
    align({muro:.01,borde:.61},
      [-797.89,1617.27,-882.14,1588.94],[-796.92,1619.17,-884.09,1589.86],
      [-885.8,1598.89,-801.09,1627.38],[-886.72,1597,-799.22,1626.42])
    align({muro:.434,borde:1.034},
      [-656.17,1663.43,-787.82,1620.6],[-655.09,1665.36,-789.71,1621.56],
      [-791.02,1630.7,-658.65,1673.77],[-792,1628.81,-656.87,1672.77])
    align({muro:.318,borde:.918},
      [-579.38,1688.19,-646.07,1666.75,2],[-578.34,1690.06,-647.85,1667.74,2],
      [-648.55,1677.1,-603.66,1692.06],[-649.62,1675.16,-601.85,1691.09])
  }
  if(!bisel)return
  // La reja tijera y el portón teja ocupan ochavas planas. Los miradores
  // sobre Pagador y la punta del edificio del mural tienen planta curva.
  const calle='ALDANA'
  bisel(-1065.45,1535.23,-1067.37,1536.29,2.45,calle,{...institutoAldana(),curva:2.45})
  bisel(-992.08,1564.92,-990.1,1563.87,2.443,calle,predio(1,'retornoPiedraAldana',6.52,0xb9ac92,[],{curva:2.443}))
  bisel(-973.42,1559.27,-975.31,1560.23,2.397,calle,tiendaSoriaAldana())
  bisel(-882.14,1588.94,-884.09,1589.86,2.166,calle,tejaSeisAldana())
  bisel(-885.8,1598.89,-886.72,1597,2.105,calle,rejaSeisAldana())
  bisel(-797.89,1617.27,-796.92,1619.17,2.23,calle,verdePotosiAldana())
  bisel(-787.82,1620.6,-789.71,1621.56,2.513,calle,balconPotosiAldana())
  bisel(-801.09,1627.38,-799.22,1626.42,3.235,calle,tapiaPotosiAldana())
  bisel(-791.02,1630.7,-792,1628.81,4.25,calle,{...curvaPotosiAldana(),curva:4.25})
  bisel(-656.17,1663.43,-655.09,1665.36,3.48,calle,nayjama())
  bisel(-646.07,1666.75,-647.85,1667.74,2.542,calle,{...balconPagadorAldana(),curva:2.542})
  bisel(-648.55,1677.1,-649.62,1675.16,3.075,calle,escuelaAldana())
  bisel(-603.66,1692.06,-601.85,1691.09,4.236,calle,{...puntaAldana(),curva:4.236})
  bisel(-579.38,1688.19,-578.34,1690.06,2.775,calle,cafeAldana())
}

// Entre los pilares de Velasco y el edificio de la estación hay dos
// patios sin viviendas. Coordenadas locales de la entrada y el andén.
export function enAndenAldana(x,z){
  // El surtidor frente a los taxis ocupa un segundo patio sin casas.
  if(x>=-636&&x<=-610&&z>=1719&&z<=1751){
    const a=x+618.72,b=z-1749.75
    const s=.255*a-.967*b,d=-.967*a-.255*b
    if(s>0&&s<26.2&&d>0&&d<17.33)return true
  }
  if(x< -575 || x> -523 || z<1672 || z>1740)return false
  const u=x+565.024,v=z-1695.295
  const s=.97145*v-.23724*u,d=.97145*u+.23724*v
  return s> -21.8 && s<32.6 && d>0 && d<34.6
}
