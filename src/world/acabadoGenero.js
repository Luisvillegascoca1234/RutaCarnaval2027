import * as T from 'three'

// Acabado de lo menudo: género, telas, plásticos, puertas y candados. No es
// pared, así que no se le salta la pintura ni le chorrea el alero; lleva sólo
// un grano fino que se funde a los pocos metros y el polvo que sube del suelo.
export function acabadoGenero() {
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = 'varying vec3 sitio;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsitio=position;')
    shader.fragmentShader = `varying vec3 sitio;
      float grano(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      {
      float cerca=1.-smoothstep(3.,14.,length(vViewPosition));
      float n=grano(floor(sitio*220.))*.6+grano(floor(sitio*61.))*.4;
      // La veta y las arrugas corren de arriba abajo.
      float hebra=grano(vec3(floor((sitio.x+sitio.z*1.7)*95.),floor(sitio.y*3.),7.));
      diffuseColor.rgb*=1.+cerca*(.1*(n-.5)+.07*(hebra-.5));
      diffuseColor.rgb*=1.-.2*exp(-max(0.,sitio.y-.12)*7.);
      }`)
  }
  mat.customProgramCacheKey = () => 'genero-v1'
  return mat
}
