import { ventana } from './carpinteria'
import { cal, hierro, lados, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const sillar=0x897a67, zinc=0x928e84, adobe=0xc1ac91, madera=0x695644
const teja=0xbc7961, tiza=0xe1d6c1, gris=0x928e7d, negro=0x413b38

// El portón no cierra la boca del garaje. La calamina la cruza
// y continúa sobre las dos ventanas de la casa de la esquina.
function garajeLira(g,detalle){
  const {W,H,box,panel,quad}=g
  const x=W/2, fondo=6.534
  if(!detalle){
    box(x,.077,-5.976,W,.156,12.078,0x827665)
    for(const s of lados){
      const u=x+s*(x-.074)
      box(u,1.848,-2.865,.148,3.645,5.918,s>0?adobe:cal)
      box(u,3.093,-8.41,.189,6.152,5.641,teja)
      box(u,1.817,.05,.152,3.632,.228,0xbeb09f)
      box(u,1.586,-fondo,.293,3.173,.347,gris)
    }
    const lado=g.plano(.163,-5.411,.163,.032)
    lado.mosaico(lado.W/2,1.976,0,5.444,3.778,0xdfd9c9,'estuco',2.3,3.7)
    lado.panel(1.398,1.48,.013,1.427,2.676,0x989188,'cochera')
    lado.panel(2.969,1.513,.022,.721,2.727,0xac9b85,'madera')
    lado.panel(2.17,3.524,.056,2.69,.091,0x89705b)
    box(x,4.223,-10.987,W+.021,8.457,.382,0x56443a)
    // Pabellón del fondo sobre el vehículo, ladrillo entre vigas.
    box(x,5.991,-fondo,W,5.706,.32,0xa8836d)
    g.mosaico(x,5.987,-fondo+.166,W,5.57,0xda9a81,'ladrillo',2.391,1.493)
    for(const y of [3.182,5.967,8.712])box(x,y,.241-fondo,W,.191,.431,gris)
    box(.276*W,6.013,.194-fondo,.163,5.71,.308,gris)
    box(x,3.036,-8.354,W,.23,4.681,gris)
    box(x,H-.06,.173,W+.054,.14,.921,madera)
    quad([0,H,.688],[W,H,.688],[W,H+.201,-1.323],[0,H+.201,-1.323],0xb8b0a1)
  }else{
    for(let j=0;j<29;j++){
      const u=(j+.5)*W/29
      box(u,H+.109,-.317,.026,.057,2.016,zinc,-.102)
    }
    for(const s of lados)box(x+s*(x-.213),H-.171,-.373,.1,.092,2.162,madera,-.091)
    for(let j=0;j<5;j++)box(x,3.079,-6.544-.813*j,W,.093,.099,madera)
    for(let j=0;j<2;j++){
      g.round(W-.358,.17,.63,-3.656-j*.46,.198,j?0xe9dbb1:0x63564b)
      g.round(W-.358,.493,.569,-3.656-j*.46,.207,0x8c3f35)
    }
    box(x,2.888,-6.647,.812,.042,.145,0xd6cca5)
    // Caja de herramientas y borriqueta junto a la rueda.
    box(.468,.335,-4.243,.444,.305,.268,0x973c2c)
    box(.468,.477,-4.243,.457,.064,.307,0xbc4832)
    for(const s of lados)g.line(W-.436+s*.136,.177,W-.436,.502,-4.265,.057,negro)
    panel(W-.432,.526,-4.261,.264,.059,zinc)
  }
}

// La recarga se anuncia en un disco sobre la puerta estrecha de la
// derecha. Hay una sola ventana de atención, entre las dos puertas.
function recargasLira(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,g.p.color,'estuco',2.91,2.217)
    zocalo(g,1.027,sillar,'cemento',.016)
    band(2.933,.242,.137,tiza)
    band(3.264,.092,.12,0xc1ac8e)
    band(3.606,.157,.098,0xc1ad90)
    band(H-.133,.201,.269,0xb5a082)
    band(H-.023,.099,.311,0x8e7862)
    box(W*.124,.191,.186,1.377,.147,.411,gris)
  }else{
    const x=W*.838
    for(let k=0;k<3;k++){
      for(let j=0;j<6;j++){
        const a=1.521+j*.476+k%2*.219
        panel(a,.342+k*.32,.031,.459,.307,(j+k)%3?0x998c76:0x817565,'piedra')
      }
    }
    cajaLuz(g,W*.041,2.181)
    box(.193,1.136,.132,.304,.466,.197,0xc88930)
    panel(W*.319,.733,.059,.364,.43,0x998d75,'malla')
    for(let j=0;j<5;j++)box(W*.473+(j-2)*.303,2.013,.157,.031,1.229,.054,cal)
    for(let j=0;j<8;j++)panel(W*.473,1.479+j*.148,.173,1.422,.024,0xc1bcab)
    box(x,3.247,.178,.471,.096,.359,gris)
    g.ring(x,3.179,.379,0,0,.252,0x193669,24)
    g.ring(x,3.179,.39,.235,.235,.012,tiza,24)
    g.label('Aquí',x,3.289,.397,.183,.061,cal)
    g.label('TIGO',x,3.149,.404,.347,.106,cal)
    panel(x,1.774,.208,.836,1.371,0xdaa872,'afiches')
    for(const s of lados)panel(x,1.72+s*.557,.231,.764,.204,s<0?0x3763a7:0xc75e3e)
    panel(.244*W,3.016,.152,.174,.092,negro)
    for(let j=0;j<14;j++){
      const u=.181+(W-.361)*g.r(),y=3.331+g.r()*.582
      g.line(u,y,u+.087,y-.108,.122,.037,0x9b9078)
    }
  }
  puertaVieja(g,detalle,W*.142,1.019,2.602,0x45312c,.064)
  ventana(g,detalle,W*.473,2.007,1.422,1.22,negro,'abarrotes',.042,4)
  puertaVieja(g,detalle,W*.838,1.047,2.571,0x74513e,.066)
}

export const garajesLira={ garajeLira, recargasLira }
