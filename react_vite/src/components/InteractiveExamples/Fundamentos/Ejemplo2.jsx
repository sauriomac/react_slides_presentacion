import React, { useState } from 'react';

/**
 * Ejemplo 2: ¿Qué es React? - Componente Saludo Interactivo
 * Demuestra declaratividad y props en React
 */
const Saludo = ({ nombre }) => {
  return <h3 style={{ color: '#667eea', margin: '0.5rem 0' }}>Hola {nombre}</h3>;
};

export const Ejemplo2 = () => {
  const [nombre, setNombre] = useState('React');
  const [apellido, setApellido] = useState('');

  const nombreCompleto = apellido ? `${nombre} ${apellido}` : nombre;

  return (
    <div style={{ 
      marginTop: '1rem', 
      padding: '1rem', 
      backgroundColor: '#f0f4f8', 
      borderRadius: '8px',
      border: '2px solid #667eea'
    }}>
      <h4 style={{ color: '#667eea', marginBottom: '1rem' }}>Componente Saludo</h4>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#555' }}>
          Nombre:
        </label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Escribe tu nombre"
          style={{
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ddd',
            fontSize: '1rem',
            width: '200px'
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#555' }}>
          Apellido:
        </label>
        <input
          type="text"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          placeholder="Escribe tu apellido"
          style={{
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ddd',
            fontSize: '1rem',
            width: '200px'
          }}
        />
      </div>

      <div style={{
        backgroundColor: '#fff',
        padding: '1rem',
        borderRadius: '4px',
        border: '1px solid #e8e8ed',
        marginBottom: '1rem'
      }}>
        <Saludo nombre={nombreCompleto} />
        <p style={{ fontSize: '0.9rem', color: '#555', margin: '0.5rem 0 0 0' }}>
          El componente recibe <code style={{ backgroundColor: '#e8f4f8', padding: '0.2rem 0.4rem' }}>nombre</code> como prop
        </p>
      </div>

      <p style={{ fontSize: '0.9rem', color: '#555' }}>
        Código: <code style={{ backgroundColor: '#e8f4f8', padding: '0.2rem 0.4rem' }}>{'<Saludo nombre={nombreCompleto} />'}</code>
      </p>
    </div>
  );
};

export default Ejemplo2;
