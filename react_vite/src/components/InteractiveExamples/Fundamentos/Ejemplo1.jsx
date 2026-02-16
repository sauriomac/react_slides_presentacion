import React, { useState } from 'react';

/**
 * Ejemplo 1: Etimología de React - Contador Interactivo
 * Demuestra cómo React reacciona a cambios de estado
 */
export const Ejemplo1 = () => {
  const [contador, setContador] = useState(0);

  return (
    <div style={{ 
      marginTop: '1rem', 
      padding: '1rem', 
      backgroundColor: '#f0f4f8', 
      borderRadius: '8px',
      border: '2px solid #667eea'
    }}>
      <h4 style={{ color: '#667eea', marginBottom: '1rem' }}>Contador Interactivo</h4>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button 
          onClick={() => setContador(contador + 1)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#667eea',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          +1
        </button>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
          Contador: {contador}
        </span>
        <button 
          onClick={() => setContador(0)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#764ba2',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Reset
        </button>
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#555' }}>
        Cada clic ejecuta: <code style={{ backgroundColor: '#e8f4f8', padding: '0.2rem 0.4rem' }}>setContador(contador + 1)</code>
      </p>
    </div>
  );
};

export default Ejemplo1;
