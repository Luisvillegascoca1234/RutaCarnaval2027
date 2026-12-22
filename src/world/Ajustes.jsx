import React from 'react'
import { Drama, X } from 'lucide-react'

export const VELOCIDAD_MAX = 20

function Interruptor({ nombre, valor, cambiar }) {
  return (
    <label className="fila">
      <span>{nombre}</span>
      <input
        type="checkbox"
        role="switch"
        checked={valor}
        onChange={(e) => cambiar(e.target.checked)}
      />
    </label>
  )
}

function Opciones({ nombre, valor, opciones, cambiar }) {
  return (
    <div className="fila" role="group" aria-label={nombre}>
      <span>{nombre}</span>
      <div className="opciones">
        {opciones.map(([id, texto]) => (
          <button key={id} aria-pressed={valor === id} onClick={() => valor !== id && cambiar(id)}>
            {texto}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Ajustes({
  aerea,
  cambiarVista,
  tarde,
  cambiarLuz,
  musica,
  cambiarMusica,
  completa,
  cambiarCompleta,
  debug,
  cambiarDebug,
  comparar,
  cambiarComparar,
  abrirCarnaval,
  cerrar,
}) {
  return (
    <div
      className="velo"
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrar()
      }}
    >
      <section className="ajustes" role="dialog" aria-modal="true" aria-label="Ajustes">
        <header>
          <h2>Ajustes</h2>
          <button className="hud-boton" aria-label="Cerrar ajustes" onClick={cerrar} autoFocus>
            <X />
          </button>
        </header>
        <Opciones
          nombre="Vista"
          valor={aerea}
          opciones={[
            [false, 'Primera persona'],
            [true, 'Aérea'],
          ]}
          cambiar={cambiarVista}
        />
        <Opciones
          nombre="Luz"
          valor={tarde}
          opciones={[
            [false, 'Día'],
            [true, 'Atardecer'],
          ]}
          cambiar={cambiarLuz}
        />
        <Interruptor nombre="Música" valor={musica} cambiar={cambiarMusica} />
        {document.fullscreenEnabled && (
          <Interruptor nombre="Pantalla completa" valor={completa} cambiar={cambiarCompleta} />
        )}
        <Interruptor
          nombre="Modo debug"
          valor={debug.activo}
          cambiar={(activo) => cambiarDebug({ activo })}
        />
        {debug.activo && (
          <div className="ajustes-debug">
            <label className="fila">
              <span>
                Velocidad <b>{debug.velocidad}×</b>
              </span>
              <input
                type="range"
                min="1"
                max={VELOCIDAD_MAX}
                value={debug.velocidad}
                onChange={(e) => cambiarDebug({ velocidad: +e.target.value })}
              />
            </label>
            <Interruptor
              nombre="Atravesar paredes"
              valor={debug.paredes}
              cambiar={(paredes) => cambiarDebug({ paredes })}
            />
            <Interruptor
              nombre="Volar"
              valor={debug.volar}
              cambiar={(volar) => cambiarDebug({ volar })}
            />
            <Interruptor
              nombre="Comparar con Street View"
              valor={comparar}
              cambiar={cambiarComparar}
            />
          </div>
        )}
        <button className="fila ajustes-carnaval" onClick={abrirCarnaval}>
          <span>
            <Drama />
            Carnaval
          </span>
        </button>
      </section>
    </div>
  )
}
