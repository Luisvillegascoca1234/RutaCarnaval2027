import { predio } from './predios'

// El tramo de las jardineras es algo más ancho que el resto. El quiebre
// de la ochava occidental de Oblitas ya está en el contorno de origen.
export function ajustarPotosiNorte(align,bisel){
  if(align){
    align(-1.978,
      [-369.65,-117.04,-391.37,15.78,2],[-378.45,19.27,-358.96,-116.91],
      [-393.61,26.35,-399.73,117.34,2],[-389.12,117.79,-379.79,29.85])
    align(-1.108,
      [-367.92,-118.5,-391.68,17.28,2],[-380.17,20.74,-360.26,-118.41],
      [-393.29,24.86,-398.39,118.9,2],[-390.78,119.22,-381.13,28.33])
    align(-1.39,[-403.53,152.27,-416.48,262.18],[-405.85,262.6,-392.96,153.14])
    align(-.82,[-401.86,150.88,-415.15,263.72],[-407.53,264.02,-394.28,151.5])
    align(-1.39,[-417.66,272.75,-428.45,373.15],[-417.82,373.49,-407.05,273.16])
    align(-.82,[-416,271.3,-427.1,374.67],[-419.48,374.92,-408.39,271.59])
    align(-1.076,[-429.75,383.72,-443.67,486.11],[-433.02,486.43,-419.09,384.05])
    align(-.624,[-428.03,382.26,-442.36,487.55],[-434.72,487.78,-420.4,382.49])
  }
  if(bisel){
    const calle = 'POTOSÍ'
    for(const [x,z,u,v] of [[-211.65,-307.77,-209.84,-309.05],[-201.08,-306.51,-202.26,-308.15]]){
      bisel(x,z,u,v,1.86,'PJE. ARCILIA ORTUÑO',
        predio(1,'verjaSotomayorOrtu',1.91,0xbca488,[],{curva:1.86,customBlock:true,muroHasta:0,sinPlaca:true}))
    }
    bisel(-215.83,-97.5,-214.15,-98.08,3.46,'SARGENTO FLORES',
      predio(1,'alcatrazFlores',10.99,'marfil',[],{curva:3.46,plainRoof:true,sinPlaca:true}))
    bisel(-256.12,-127.51,-251.29,-126.01,5.612,'LIRA',
      predio(1,'vivaFlores',10.139,0xb76952,[],{plainRoof:true,fondo:2.967,sinPlaca:true}))
    bisel(-240.7,-116.91,-240.24,-118.41,2.556,'LIRA',
      predio(1,'ventaFlores',4.15,0xe3dcd3,[],{plainRoof:true,sinPlaca:true}))
    bisel(-243.38,-167.81,-242.23,-166.23,3.234,'SARGENTO FLORES',
      predio(1,'portonFlores',3.351,0xd3c095,[],{customBlock:true,muroHasta:0,sinPlaca:true}))
    bisel(-344.15,-179.9,-346.65,-178.72,3.636,calle,
      predio(1,'obraAros',17.066,0xc7bfb1,[],{customBlock:true,muroHasta:4.442,sinPlaca:true}))
    bisel(-353.57,-151.68,-354.82,-153.37,2.63,calle,
      predio(1,'obraFlores',7.82,'cemento',[],{curva:2.63,customBlock:true,muroHasta:3.33}))
    bisel(-368.07,-127.61,-366.79,-126.08,2.672,calle,
      predio(1,'dedicatoriasLira',5.248,0xe0cda8,[],{plainRoof:true,customRoof:true,sinPlaca:true}))
    bisel(-358.96,-116.91,-360.26,-118.41,1.614,calle,
      predio(1,'tapiaJardinLira',2.755,0xc7b495,[],{customBlock:true,sinPlaca:true}))
    bisel(-357.36,-127.51,-359.11,-126.01,3.635,calle,
      predio(1,'casaLira',3.86,'cal',[],{curva:3.635,plainRoof:true,sinPlaca:true}))
    bisel(-369.65,-117.04,-367.92,-118.5,2.3,calle,
      predio(1,'esquinaLira',4.15,0xd5bcae,[],{roof:'zinc',sinPlaca:true}))
    bisel(-379.79,29.85,-381.13,28.33,2.813,calle,
      predio(1,'vanosOblitas',7.28,0xc6c5ba,[],{plainRoof:true}))
    bisel(-399.73,117.34,-398.39,118.9,1.59,calle,
      predio(1,'adobeVillarroel',4.284,0xc48d7b,[],{curva:1.59,roof:'tile',plainRoof:true}))
    bisel(-389.12,117.79,-390.78,119.22,3.57,calle,
      predio(1,'heladeriaVillarroel',7.375,0xe8ae54,[],{plainRoof:true,customRoof:true,ocupacion:[[.012,.312,.795],[.69,.976,.795]]}))
    bisel(-403.53,152.27,-401.86,150.88,2.7,calle,
      predio(1,'canchaEspana',3.765,0xe1d3c1,[],{customBlock:true}))
    bisel(-392.96,153.14,-394.28,151.5,2.59,calle,
      predio(1,'casaParqueUnion',7.57,'cal',[],{customBlock:true,muroHasta:3.193}))
    bisel(-416.48,262.18,-415.15,263.72,2.313,calle,
      predio(1,'champagnePotosi',9.134,0xcf9956,[],{plainRoof:true}))
    bisel(-405.85,262.6,-407.53,264.02,2.916,calle,
      predio(1,'torreAromaPotosi',31.263,0xe8a274,[],{plainRoof:true,customRoof:true}))
    bisel(-417.66,272.75,-416,271.3,2.314,calle,
      predio(1,'verdeAromaPotosi',7.389,0xc7dda8,[],{plainRoof:true}))
    bisel(-428.45,373.15,-427.1,374.67,2.17,calle,
      predio(1,'esquinaCalPotosi',4.154,0xcdb4a5,[],{roof:'zinc'}))
    bisel(-417.82,373.49,-419.48,374.92,2.562,calle,
      predio(1,'triangulosPotosi',3.126,0xc27571,[],{plainRoof:true}))
    bisel(-429.75,383.72,-428.03,382.26,2.663,calle,
      predio(1,'alerosRodriguezPotosi',6.737,0xe1ded0,[],{plainRoof:true,roof:'zinc'}))
    bisel(-419.09,384.05,-420.4,382.49,2.188,calle,
      predio(1,'policromiaRodriguez',6.864,0xb4aca2,[],{plainRoof:true}))
    bisel(-443.67,486.11,-442.36,487.55,2.387,calle,
      predio(1,'almacenLeonPotosi',6.975,0xdcdcd3,[],{plainRoof:true}))
    bisel(-433.02,486.43,-434.72,487.78,2.62,calle,
      predio(1,'piedraLeonPotosi',7.062,0xc4b29f,[],{plainRoof:true}))
  }
}
