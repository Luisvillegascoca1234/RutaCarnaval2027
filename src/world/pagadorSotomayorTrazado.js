import { predio } from './predios'
import { policlinicaSotomayor } from './pagadorSotomayor'

export function ajustarPagadorSotomayor(align,bisel){
  if(!bisel)return
  const calle='PAGADOR'
  bisel(-195.99,-162.11,-194.84,-160.45,3.1,calle,{...policlinicaSotomayor(),curva:3.1})
  bisel(-163.26,-302.3,-161.41,-303.61,2.4,calle,
    predio(1,'muroSotomayor',1.96,0xcc8278,[],{customBlock:true,muroHasta:0,curva:2.4,sinPlaca:true}))
  bisel(-160.7,-312.68,-159.58,-311.05,1.62,calle,
    predio(1,'tapiaPagadorNorte',4.56,0xcaba9d,[],{tipo:'esquina',roof:'zinc',sinPlaca:true}))
  bisel(-198.35,-119.46,-200.03,-119.14,1.63,calle,
    predio(1,'cocheraSargento',4.26,0xb2a091,[],{roof:'zinc',sinPlaca:true}))
}
