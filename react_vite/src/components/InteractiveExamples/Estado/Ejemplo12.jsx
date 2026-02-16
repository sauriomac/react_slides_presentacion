import React, { useState } from 'react';

/**
 * Ejemplo 12 - Virtual DOM
 * Demuestra: Cómo React usa Virtual DOM para optimizar cambios
 */

function Ejemplo12() {
  const [contador, setContador] = useState(0);
  const [lista, setLista] = useState(['Item 1', 'Item 2', 'Item 3']);
  const [mostrarDiff, setMostrarDiff] = useState(false);
  const [renderCount, setRenderCount] = useState(0);

  const incrementarContador = () => {
    setContador(c => c + 1);
    setRenderCount(r => r + 1);
  };

  const agregarItem = () => {
    setLista([...lista, `Item ${lista.length + 1}`]);
    setRenderCount(r => r + 1);
  };

  const eliminarItem = (index) => {
    setLista(lista.filter((_, i) => i !== index));
    setRenderCount(r => r + 1);
  };

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #00ffff',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#00ffff' }}>
        Demuestra: Virtual DOM y Optimización
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <h4 style={{ color: '#00ffff', marginTop: 0 }}>Contador (Solo cambia este valor):</h4>
        <div style={{
          fontSize: '2.5rem',
          color: '#ffaa00',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '1rem',
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px'
        }}>
          {contador}
        </div>
        <button
          onClick={incrementarContador}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#ffaa00',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginBottom: '1rem'
          }}
        >
          Incrementar
        </button>

        <h4 style={{ color: '#00ff88', marginTop: '1.5rem' }}>Lista de items:</h4>
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          border: '1px solid #00ff88'
        }}>
          {lista.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.5rem',
                padding: '0.5rem',
                backgroundColor: '#1e1e2e',
                borderRadius: '4px'
              }}
            >
              <span style={{ color: '#00ff88' }}>{item}</span>
              <button
                onClick={() => eliminarItem(idx)}
                style={{
                  padding: '0.25rem 0.75rem',
                  backgroundColor: '#ff6b6b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '0.85rem'
                }}
              >
                Quitar
              </button>
            </div>
          ))}
          <button
            onClick={agregarItem}
            style={{
              width: '100%',
              padding: '0.5rem',
              backgroundColor: '#00ff88',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '0.75rem'
            }}
          >
            Agregar Item
          </button>
        </div>

        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px',
          border: '1px solid #9d00ff',
          marginTop: '1rem'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', color: '#9d00ff', fontWeight: 'bold' }}>
            Veces que React detectó cambios: <strong>{renderCount}</strong>
          </p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#aaa' }}>
            React solo actualiza el DOM para los elementos que cambiaron, no toda la página.
          </p>
        </div>
      </div>

      <div
        onClick={() => setMostrarDiff(!mostrarDiff)}
        style={{
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          border: '1px solid #00ffff',
          cursor: 'pointer'
        }}
      >
        <h4 style={{ margin: '0 0 0.75rem 0', color: '#00ffff' }}>
          {mostrarDiff ? '▼' : '▶'} Flujo del Virtual DOM (Click para expandir)
        </h4>

        {mostrarDiff && (
          <ol style={{ margin: '1rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong style={{ color: '#ff00ff' }}>setState/useState</strong> - Llamas setContador(n+1)
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong style={{ color: '#ff00ff' }}>Renderizado Virtual</strong> - React crea un nuevo VDOM en memoria (rápido, no toca el DOM real)
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong style={{ color: '#ff00ff' }}>Diff Algorithm</strong> - React compara el VDOM anterior vs. el nuevo VDOM
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong style={{ color: '#ff00ff' }}>Identificar cambios</strong> - React identifica qué nodos cambió (solo el contador, no la lista)
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong style={{ color: '#ff00ff' }}>Actualizar DOM real</strong> - React actualiza SOLO esos nodos en el DOM real (más rápido)
            </li>
            <li>
              <strong style={{ color: '#ff00ff' }}>Repaint/Reflow</strong> - El navegador repinta solo las áreas afectadas
            </li>
          </ol>
        )}
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#00ffff',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Ventajas del Virtual DOM:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Renderizado eficiente - Solo actualiza lo necesario</li>
          <li>Más rápido - Evita operaciones costosas en el DOM real</li>
          <li>Abstracción - No necesitas tocar el DOM manualmente</li>
          <li>Mejora de performance - Batch updates y reconciliación</li>
          <li>Multiplataforma - Mismo concepto en React Native</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo12;
