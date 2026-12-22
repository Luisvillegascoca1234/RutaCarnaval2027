// Vereda oeste de Tarapacá, de Montesinos a Herrera, de las panorámicas de agosto
// de 2015. Cierra la vista al final de Herrera; las manzanas de enfrente son de la
// zona este.
import { c, calle, cerrada, frente, tapia } from './notacion'

// Edificio de cinco pisos de la esquina con Herrera: fajas crema, balcón de vidrio
// corrido en la esquina y zócalo ocre con rejas. Lo usan sus dos fachadas.
export const pisosEsquina = 0xeadcc0
export const vidrio = (a, b) => `U${a},${b},3.1,16.8,.75:eadcc0 F${+((a + b) / 2).toFixed(2)},${+(b - a - .3).toFixed(2)},2.15,3.6:5d6468^5+2.75!c`

export const cinturonTarapaca = calle('TARAPACÁ', 'TARAPACÁ', 'MONTESINOS', 'HERRERA',
  frente(233.59, 881.78, 'O', [
    c(0, 21.2, 3.6, 0xb3a289, '#0,21.2,.1,.6:9c8f7a!p V7.5,.9,.6,1.4!g V10.4,.9,.6,1.4!g V13.3,.9,.6,1.4!g V16.2,.9,.6,1.4!g P19.4,.9,2:6b4a3a #0,21.2,.6,3.4:a8957a!d =0,21.2,3.4,3.6,.25:8a5a48', { r: 't:8a6250' }),
    tapia(21.2, 24.4, 2.6, 0xa9977c, 'J22.8,2.7,2.3:4f9a7c'),
    tapia(24.4, 40.3, 3.1, 0xa38a6c, '#24.4,40.3,.1,3:927b5b!d =24.4,40.3,2.95,3.1,.12:8d7a60 =32,32.4,.1,3.1,.08:a99c86'),
    tapia(40.3, 43.4, 3, 0x7f4038, 'G41.8,2.9,2.8:7a3438'),
    tapia(43.4, 46, 3.4, 0xa38a6c, '#43.4,46,.1,3.2:927b5b!d'),
    // Casa crema de dos plantas con ventanas de reja y postigo verde.
    c(46, 56, 6.4, 0xd9ccb0, '#46,56,.1,.6:a99a80!p V47.2,1.3,.9,1 V49.4,1.3,.9,1 P51.2,1,1.7:3f8f6a G54.3,3,3.4:a9b8c4 V48.6,2.9,1,4.7:c9c4b8 V54,2.5,1,4.7:c9c4b8 =46,56,6.2,6.4,.3:8a6a54', { r: 'c' }),
    c(56, 59.4, 6.6, 0xc9c2b4, 'G57.4,2.4,2.5:b9c4cc V57.6,1.9,1.2,4.2:e6e6e2!v =56,59.4,6.4,6.6,.3:a9a298 =56,59.4,3,3.2,.2:b0a99c', { lad: 1 }),
    c(59.4, 75.99, 17.2, pisosEsquina, `#59.4,76,.1,3:dcb88c #59.4,76,.1,.5:c9a67c ${vidrio(69.8, 75.95)} U59.6,69.7,3.1,16.8,.35:eadcc0
      F61.8,3,1.6,3.9:4a4038^5+2.75!v F65.7,2.9,1.6,3.9:4a4038^5+2.75!v F68.5,1.8,1.6,3.9:4a4038^5+2.75!v =59.6,69.7,5.95,6.05,.4:f4ecdc^5+2.75 =59.4,76,16.8,17.2,.8:efe6d2
      R59.9,.8,1.3,1.2 P60.7,.7,2.2:9fb4c4 R62,.9,1.3,1.2 P63.3,1,2.2:e6e8e6 R65.8,1.9,1.3,1.2 R68.2,1.2,1.3,1.2 R70.4,1.8,1.3,1.2 R74.2,2.2,1.3,1.2`, { lad: 1 }),
  ], cerrada))
