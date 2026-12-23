// Fondo del volumen de una casa y lo que se recorta cada medianera en su
// línea trasera. En una esquina las paredes van a inglete para no atravesar el
// frente de la otra calle; la cubierta tiene que acabar sobre las mismas paredes.
// inicio es el extremo -width/2 del lote y fin el opuesto.
export function medianeras(w) {
  const { width, limites } = w, s = width / 2
  let dz = w.front.fondo ?? (w.m < 170 && w.m > 76 && w.side < 0 && w.dist < 14 ? 0.32 : Math.min(7.5, s * 1.6))
  if (limites) dz = Math.min(dz, fondoLibre(limites, width))
  // Mitre the party walls at street corners. A full rectangular extrusion can
  // protrude through the shopfront on the next street, hiding its windows.
  const inset = Math.min(s * 0.83, dz * 0.44)
  return {
    dz,
    inicio: Math.max(w.start ? inset : 0, limites ? limites.inicio * dz - limites.izq : 0),
    fin: Math.max(w.end ? inset : 0, limites ? limites.fin * dz - limites.der : 0),
  }
}

// El mayor fondo que admite el lote: el de la manzana o aquel en que los dos
// recortes casi se juntan.
export function fondoLibre({ inicio, fin, izq, der, fondo }, width) {
  return Math.min(fondo, inicio ? (izq + width * 0.84) / inicio : fondo, fin ? (der + width * 0.84) / fin : fondo)
}
