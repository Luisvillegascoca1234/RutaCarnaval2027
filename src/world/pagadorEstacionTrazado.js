import { casonaBallivian, fniBallivian, esquinaGris, ochavaTigo } from './pagadorEstacionEsquinas'

export function ajustarPagadorEstacion(align,bisel){
  if(align){
    // La FNI está retirada de la calzada. El cordón sigue en su sitio
    // y el damero se ensancha hacia las ventanas del edificio.
    align(-1.617,[-677.87,1753.39,-697.28,1825.55])
    align(.581,
      [-618.72,1749.18,-664.53,1743.96],[-617.61,1750.81,-666.39,1745.25],
      [-667.15,1754.33,-597.82,1762.98],[-668.26,1752.69,-595.97,1761.75,2])
    align(1.459,
      [-597.82,1762.98,-618.75,1848.68],[-595.97,1761.75,-617.66,1850.56])
  }
  if(!bisel)return
  bisel(-675.19,1742.95,-674.03,1744.53,2.452,'PAGADOR',casonaBallivian())
  bisel(-677.87,1753.39,-675.95,1752.02,2.511,'PAGADOR',fniBallivian())
  bisel(-667.15,1754.33,-668.26,1752.69,2.235,'PAGADOR',esquinaGris())
  bisel(-597.82,1762.98,-595.97,1761.75,2.267,'VELASCO GALVARRO',ochavaTigo())
}
