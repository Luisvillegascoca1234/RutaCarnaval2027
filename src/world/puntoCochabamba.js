import { balconSocavon } from './edificiosCochabamba'
import { cal, garabato, hierro, lados } from './potosiNorteCasas'
import { letrasVerticales } from './potosiCasas'

const azul=0x2f6fab, cielo=0x60b3cd, reja=0x524c48

// La cornisa continúa hacia los tres balcones de la farmacia. El
// rótulo de Entel sobresale a la izquierda de la bandera de la botica.
function puntoCochabamba(g,detalle){
  const {W,H,band,panel,box,label,quad}=g
  const a=W*.277,x=W*.69
  if(!detalle){
    band(H-.946,.154,.226,0xa59a87)
    band(H-.014,.122,.206,cal)
    panel(.5*W,1.809,.019,W,3.523,cal)
    quad([0,.14,.026],[W,.14,.026],[W,1.381,.026],[0,.511,.026],azul)
    quad([0,3.603,.029],[W,3.603,.029],[W,2.967,.029],[W*.678,2.937,.029],azul)
    panel(a,1.511,.067,1.539,2.767,hierro)
    panel(a,1.549,.089,1.43,2.432,0xc9cac0,'libros')
    panel(x,2.018,.081,1.349,1.634,0xdcc6aa,'celulares')
    box(a,3.456,.264,2.078,.819,.554,0xd9e5df)
    panel(x,2.703,.107,1.341,.186,0xacb2ae,'cortinaMetal')
  }else{
    g.lamp(W*.043,3.756,.673)
    label('punto',a-.421,3.475,.568,1.009,.271,cielo)
    g.ring(a+.479,3.468,.558,.066,.002,.303,cielo,25)
    label('entel',a+.479,3.477,.586,.577,.199,cal)
    panel(x+.166,3.048,.048,1.493,.475,cal)
    label('punto',x+.174,3.107,.061,1.098,.258,azul)
    for(const s of lados){
      const u=a+s*.929
      panel(u,1.739,.111,.253,1.84,0x274374)
      letrasVerticales(g,s===1?'TRÁMITES':'FOTOS',u,1.759,.137,1.709,.15)
      box(x+s*.709,1.921,.107,.06,1.66,.094,reja)
    }
    panel(x,2.219,.118,1.22,.562,0x342e31)
    label('FOTOS',x,2.341,.141,.756,.171,cal)
    label('TRÁMITES',x,2.111,.141,.713,.134,cal)
    garabato(g,W*.852,.961*W,1.527,0x4a5b6a,.086)
    box(a-.399,1.576,.147,.523,1.624,.102,0xd9d7ca)
    panel(a-.398,1.194,.213,.49,.582,0xd7d2c8,'afiches')
    g.line(.091,6.721,W,7.111,.284,.028,0x675344)
  }
  balconSocavon(g,detalle,W*.587)
}

export const puntoDeCopias={puntoCochabamba}
