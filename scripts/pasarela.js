// La pasarela tiene tres cotas posibles en la misma posición en planta.
// Comprobar tanto las rutas por clic como el cruce manual de cada peldaño.
export async function probarPasarela({check, blocked, findPath}) {
  const {escalerasBelzu,alturaBelzu,rutaPasarela,nivelPasarela,sobrePasarela,bancoBelzu,lucesBelzu}
    = await import('/src/world/pisoPasarela.js')
  const centro = {x:-494,z:130,altura:alturaBelzu}
  const cerca=(p,q)=>p && Math.hypot(p.x-q.x,p.z-q.z,(p.altura||0)-(q.altura||0))<.01
  function seguir(origen,destino,codigo){
    const pasos=rutaPasarela(origen.x,origen.z,origen.altura,destino.x,destino.z,!!destino.altura,blocked,findPath)
    check(cerca(pasos.at(-1)||origen,destino),'Destino inaccesible en '+codigo)
    let desde=origen,h=desde.altura
    for(const hasta of pasos){
      const n=Math.max(1,Math.ceil(Math.hypot(hasta.x-desde.x,hasta.z-desde.z)/.04))
      for(let i=1;i<=n;i++){
        const f=i/n,x=desde.x+(hasta.x-desde.x)*f, z=desde.z+(hasta.z-desde.z)*f
        const y=nivelPasarela(x,z,h)
        const referencia=(desde.altura||0)*(1-f)+(hasta.altura||0)*f
        if(y==null||Math.abs(y-referencia)>.194 || (!y&&blocked(x,z))){
          check(false,'Salto o bloqueo en '+codigo+' '+[x,z,y,h])
          return
        }
        h=y
      }
      desde=hasta
    }
    check(Math.abs(h-destino.altura)<.01,'Cota incorrecta en '+codigo)
  }
  for(const [i,e] of escalerasBelzu.entries()){
    const pie=e.ruta[0],salida=e.ruta.at(-1)
    check(!blocked(pie.x,pie.z),'Acceso tapado en la pasarela '+i)
    check(sobrePasarela(salida.x,salida.z),'Desembarco fuera de la pasarela '+i)
    seguir(pie,centro,'subida '+i)
    seguir(centro,pie,'bajada '+i)
    // Cambiar de intención con el peatón ya sobre el retorno central.
    const giro=e.ruta[6]
    seguir(giro,pie,'regreso '+i)
    seguir(giro,centro,'continuación '+i)
    check(blocked(e.x,e.z),'Pilar atravesable en la pasarela '+i)
  }
  for(const p of [...bancoBelzu,...lucesBelzu])check(!sobrePasarela(...p),'Obstáculo de la plataforma '+p)
  check(!blocked(centro.x,centro.z)&&nivelPasarela(centro.x,centro.z,0)===0,'Paso por debajo de la pasarela')
  check(nivelPasarela(-494,111,alturaBelzu)==null,'Altura fuera de la plataforma')
}
