import React, { useState } from 'react';

/**
 * Ejemplo 8 - State
 * Demuestra: useState, actualizaciones de estado, y re-renderización
 */
function Ejemplo8() {
  const [count, setCount] = useState(0);
  const [historial, setHistorial] = useState([]);

  // Forma segura de actualizar estado (usando función)
  const incrementar = () => {
    setCount(c => c + 1);
    setHistorial(h => [...h, `Incrementado a ${count + 1}`]);
  };

  const decrementar = () => {
    setCount(c => c - 1);
    setHistorial(h => [...h, `Decrementado a ${count - 1}`]);
  };

  const resetear = () => {
    setCount(0);
    setHistorial([]);
  };

  const duplicar = () => {
    setCount(c => c * 2);
    setHistorial(h => [...h, `Duplicado a ${count * 2}`]);
  };

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #ffaa00',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#ffaa00' }}>
        Demuestra: State y re-renderización
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        textAlign: 'center',
        border: '2px solid #ffaa00'
      }}>
        <p style={{ margin: '0 0 1rem 0', color: '#aaa', fontSize: '0.9rem' }}>
          Contador (State):
        </p>
        <div style={{
          fontSize: '3.5rem',
          color: '#ffaa00',
          fontWeight: 'bold',
          marginBottom: '1.5rem'
        }}>
          {count}
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.75rem'
        }}>
          <button
            onClick={incrementar}
            style={{
              padding: '0.75rem',
              backgroundColor: '#00ff88',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            +1
          </button>
          <button
            onClick={decrementar}
            style={{
              padding: '0.75rem',
              backgroundColor: '#ff6b6b',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            -1
          </button>
          <button
            onClick={duplicar}
            style={{
              padding: '0.75rem',
              backgroundColor: '#9d00ff',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            x2
          </button>
          <button
            onClick={resetear}
            style={{
              padding: '0.75rem',
              backgroundColor: '#00ffff',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {historial.length > 0 && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          border: '1px solid #00ff88'
        }}>
          <h4 style={{ margin: '0 0 0.75rem 0', color: '#00ff88' }}>
            Historial ({historial.length}):
          </h4>
          <ul style={{
            margin: 0,
            paddingLeft: '1.5rem',
            color: '#aaa',
            fontSize: '0.9rem'
          }}>
            {historial.map((item, index) => (
              <li key={index} style={{ marginBottom: '0.25rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#ffaa00',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Concepto clave - State:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>State es local y privado de cada componente</li>
          <li>Cambiar state dispara una re-renderización</li>
          <li>Usar función en setCount((c) {'=>'} c + 1) es más seguro</li>
          <li>Actualizaciones de estado son asincrónicas</li>
          <li>Múltiples setState se pueden combinar en una acción</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo8;
