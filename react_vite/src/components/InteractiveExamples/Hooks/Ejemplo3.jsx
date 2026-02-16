import React, { useState, useEffect } from 'react';

/**
 * Ejemplo 3 - ¿Qué Trae React?
 * Demuestra: useState, useEffect, y cómo React reacciona a cambios
 */
function Ejemplo3() {
  const [contador, setContador] = useState(0);
  const [titulo, setTitulo] = useState('Mi Aplicación');

  // useEffect: se ejecuta cuando 'contador' cambia
  useEffect(() => {
    document.title = `Contador: ${contador}`;
    console.log('El contador cambió a:', contador);
  }, [contador]);

  // useEffect: se ejecuta solo una vez al montar
  useEffect(() => {
    console.log('Componente Ejemplo3 se montó');
    return () => console.log('Componente Ejemplo3 se desmontó');
  }, []);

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
        Demuestra: useState, useEffect y hooks
      </h3>

      <div style={{ marginBottom: '1rem' }}>
        <p>
          <strong>Título:</strong>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            style={{
              marginLeft: '0.5rem',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              backgroundColor: '#1e1e2e',
              color: '#00ff88',
              fontFamily: 'monospace'
            }}
          />
        </p>
        <p style={{ fontSize: '0.9rem', color: '#9d00ff', fontStyle: 'italic' }}>
          Cambia el título - verás que el estado (state) se actualiza en tiempo real
        </p>
        <div style={{
          backgroundColor: '#1e1e2e',
          padding: '1rem',
          borderRadius: '6px',
          marginTop: '0.5rem',
          border: '1px solid #ff00ff'
        }}>
          <h4 style={{ color: '#ff00ff', marginTop: 0 }}>Título actual (useState):</h4>
          <div style={{ fontSize: '1.5rem', color: '#ff00ff', fontWeight: 'bold' }}>
            "{titulo}"
          </div>
          <p style={{ fontSize: '0.85rem', color: '#00ffff', margin: '0.5rem 0 0 0' }}>
            📍 Lo que ves aquí es el estado actualizado
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1rem',
        border: '1px solid #00ffff'
      }}>
        <h4 style={{ color: '#00ffff', marginTop: 0 }}>Contador (useState):</h4>
        <div style={{ fontSize: '2.5rem', color: '#ffaa00', fontWeight: 'bold', textAlign: 'center' }}>
          {contador}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button
          onClick={() => setContador(contador + 1)}
          style={{
            flex: 1,
            padding: '0.75rem',
            backgroundColor: '#ff00ff',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Incrementar
        </button>
        <button
          onClick={() => setContador(0)}
          style={{
            flex: 1,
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
          Reset
        </button>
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
          Qué está pasando:
        </p>
        <ul style={{ marginBottom: 0, paddingLeft: '1.5rem', color: '#fff' }}>
          <li><strong>useState</strong> - Almacena 2 estados: contador y título</li>
          <li><strong>Título</strong> - Se actualiza en tiempo real en la caja de arriba</li>
          <li><strong>Contador</strong> - Se muestra en números grandes abajo</li>
          <li><strong>useEffect</strong> - Ejecuta lógica cuando el contador cambia</li>
          <li>Comprueba la consola (F12) para ver los logs de useEffect</li>
          <li>El título del navegador se actualiza por useEffect (mira la pestaña del navegador)</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo3;
