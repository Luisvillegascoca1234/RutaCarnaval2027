import { altitude } from './grade'

// La puerta a la calle y el hastial no comparten eje. Tras la tapia
// del museo, la nave se prolonga en dirección al antiguo Hogar Penny.
// Luz y longitud aproximadas a partir de la vista aérea de Conchupata.
const x=-792.79,z=645.105,giro=-.091
const cal=0xf3e1c9, rosa=0xbb6453, teja=0xaf4931
const nivel=altitude(x,z)
const largo=39.716, radio=4.776
const alero=nivel+5.481, cumbre=nivel+8.864

function nave({caja,paño,viga}){
  caja(largo/2,alero/2,0,largo,alero,radio*2,rosa)
  for(const s of [-1,1]){
    const d=radio*s
    const esquina=[-.267,alero-.152,d*1.067], alto=[-.267,cumbre,0]
    const fin=([,y,b])=>[largo+.246,y,b]
    paño(esquina,alto,fin(alto),fin(esquina),teja)
    for(const a of [0,largo]){
      const cara=[a,alero,d]
      paño(cara,[a,cumbre,0],[a,alero,0],cara,rosa)
      viga([a-.061,cumbre,0],[a-.061,alero,d],.208,cal)
    }
    viga(esquina,fin(esquina),.146,cal)
    viga(esquina,alto,.193,cal)
    for(let j=1;j<135;j++){
      const a=j*largo/135
      viga([a,cumbre+.024,0],[a,alero-.104,d*1.067],.087,j%4?0xc3563b:0xc86349)
    }
    for(let i=0;i<6;i++)caja(2.817+i*6.714,nivel+2.426,d,.731,5.648,.572,0xdf9271)
  }
  caja(largo/2,cumbre+.053,0,largo+.726,.188,.237,0xc66c4d)
  caja(.449,cumbre+.565,0,.062,1.135,.066,0x58483d)
  caja(.449,cumbre+.813,0,.067,.053,.719,0x58483d)
}

export function patioDeSanMiguel(conjunto){
  conjunto(x,z,giro,(_,arbol)=>{
    for(const [a,b,h,t] of [[-4.789,-12.89,10.973,'pine'],[-2.761,-8.156,11.563,'copa'],
      [1.576,-8.871,9.413,'pine'],[5.773,-11.732,11.764,'copa'],[3.361,12.291,8.667,'pine']])arbol(a,b,h,t)
    return nave
  },{cotaAbsoluta:true})
}
