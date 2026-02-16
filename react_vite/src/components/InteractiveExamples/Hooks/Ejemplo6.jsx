import React, { useState } from 'react';

/**
 * Ejemplo 6 - JSX
 * Demuestra: Renderizado condicional y expresiones JavaScript en JSX
 */
function Ejemplo6() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [mostrarMensaje, setMostrarMensaje] = useState(true);

  const esAdulto = edad >= 18;
  const tieneNombre = nombre.trim().length > 0;

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #00ff88',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#00ff88' }}>
        Demuestra: JSX y renderizado condicional
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ff88'
      }}>
        <h4 style={{ color: '#00ff88', marginTop: 0 }}>Ingresa datos:</h4>
        
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ color: '#00ffff', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Nombre:
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              backgroundColor: '#2d2d44',
              color: '#00ff88',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ color: '#ffaa00', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Edad:
          </label>
          <input
            type="number"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            placeholder="Tu edad"
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ffaa00',
              backgroundColor: '#2d2d44',
              color: '#ffaa00',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <label style={{ color: '#9d00ff', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={mostrarMensaje}
            onChange={(e) => setMostrarMensaje(e.target.checked)}
            style={{ cursor: 'pointer' }}
          />
          Mostrar mensaje de bienvenida
        </label>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ff88'
      }}>
        <h4 style={{ color: '#00ff88', marginTop: 0 }}>Resultado (Renderizado condicional):</h4>

        {mostrarMensaje && (
          <div>
            {tieneNombre ? (
              <div>
                <p style={{ fontSize: '1.1rem', color: '#00ff88', fontWeight: 'bold', margin: '0.5rem 0' }}>
                  Hola {nombre}
                </p>
                {esAdulto ? (
                  <p style={{ color: '#00ffff', margin: '0.5rem 0' }}>
                    Eres mayor de edad (edad: {edad})
                  </p>
                ) : (
                  <p style={{ color: '#ffaa00', margin: '0.5rem 0' }}>
                    Eres menor de edad (edad: {edad})
                  </p>
                )}
              </div>
            ) : (
              <p style={{ color: '#9d00ff', fontStyle: 'italic', margin: '0.5rem 0' }}>
                Ingresa tu nombre para ver el saludo
              </p>
            )}
          </div>
        )}

        {!mostrarMensaje && (
          <p style={{ color: '#999', fontStyle: 'italic', margin: '0.5rem 0' }}>
            El mensaje está oculto. Activa la casilla para verlo.
          </p>
        )}
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#00ff88',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Concepto clave - Renderizado condicional en JSX:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Operador ternario: {'condition ? <ElementoA /> : <ElementoB />'}</li>
          <li>Renderizado lógico: {'condition && <Elemento />'}</li>
          <li>Expresiones JavaScript dentro de {'{ }'} en JSX</li>
          <li>Las condiciones se evalúan dinámicamente cuando el estado cambia</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo6;
