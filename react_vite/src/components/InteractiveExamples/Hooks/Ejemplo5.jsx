import React, { useState } from 'react';

/**
 * Ejemplo 5 - Componentes
 * Demuestra: Componentes funcionales reutilizables con props y children
 */

// Componente reutilizable Tarjeta
const Tarjeta = ({ titulo, children, color = '#667eea' }) => {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: `3px solid ${color}`,
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem'
    }}>
      <h4 style={{ margin: '0 0 0.5rem 0', color }}>{titulo}</h4>
      <div style={{ color: '#555', fontSize: '0.95rem' }}>{children}</div>
    </div>
  );
};

function Ejemplo5() {
  const [tarjetas, setTarjetas] = useState([
    { id: 1, titulo: 'React', color: '#ff00ff', contenido: 'Librería para UIs interactivas' },
    { id: 2, titulo: 'Componentes', color: '#00ff88', contenido: 'Piezas reutilizables' },
    { id: 3, titulo: 'Props', color: '#00ffff', contenido: 'Datos del padre al hijo' }
  ]);

  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');

  const colores = ['#ff00ff', '#00ff88', '#00ffff', '#ffaa00', '#9d00ff'];

  const agregarTarjeta = () => {
    if (titulo.trim() && contenido.trim()) {
      const nuevaTarjeta = {
        id: tarjetas.length + 1,
        titulo,
        contenido,
        color: colores[tarjetas.length % colores.length]
      };
      setTarjetas([...tarjetas, nuevaTarjeta]);
      setTitulo('');
      setContenido('');
    }
  };

  const eliminarTarjeta = (id) => {
    setTarjetas(tarjetas.filter(t => t.id !== id));
  };

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #ff00ff',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#ff00ff' }}>
        Demuestra: Componentes reutilizables
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #ff00ff'
      }}>
        <h4 style={{ color: '#ff00ff', marginTop: 0 }}>Agregar nueva tarjeta:</h4>
        <div style={{ marginBottom: '0.75rem' }}>
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              marginBottom: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ff00ff',
              backgroundColor: '#2d2d44',
              color: '#ff00ff',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
          <textarea
            placeholder="Contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ff00ff',
              backgroundColor: '#2d2d44',
              color: '#ff00ff',
              fontFamily: 'monospace',
              boxSizing: 'border-box',
              minHeight: '60px',
              resize: 'vertical'
            }}
          />
        </div>
        <button
          onClick={agregarTarjeta}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#ff00ff',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '0.95rem'
          }}
        >
          Agregar Tarjeta
        </button>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem'
      }}>
        <p style={{ margin: '0 0 1rem 0', color: '#00ffff', fontWeight: 'bold' }}>
          {tarjetas.length} tarjeta{tarjetas.length !== 1 ? 's' : ''}:
        </p>
        {tarjetas.map((tarjeta) => (
          <div key={tarjeta.id} style={{ marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <Tarjeta titulo={tarjeta.titulo} color={tarjeta.color}>
                {tarjeta.contenido}
              </Tarjeta>
              <button
                onClick={() => eliminarTarjeta(tarjeta.id)}
                style={{
                  padding: '0.5rem 0.75rem',
                  backgroundColor: '#9d00ff',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginTop: '0.25rem'
                }}
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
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
          Concepto clave:
        </p>
        <p>El componente Tarjeta es reutilizable - recibe props (titulo, contenido, color) y puede usarse muchas veces con diferentes valores. Los children permiten pasar contenido HTML dentro del componente.</p>
      </div>
    </div>
  );
}

export default Ejemplo5;
