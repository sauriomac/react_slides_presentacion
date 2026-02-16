import React, { useState } from 'react';

/**
 * Ejemplo 7 - Props
 * Demuestra: Props como parámetros, valores por defecto, y cómo pasarlos entre componentes
 */

// Componente hijo que recibe props
const Usuario = ({ nombre = 'Invitado', rol = 'Usuario', activo = true, children }) => {
  return (
    <div style={{
      backgroundColor: activo ? '#1e1e2e' : '#3d2d3d',
      border: `2px solid ${activo ? '#00ff88' : '#999'}`,
      borderRadius: '6px',
      padding: '1rem',
      opacity: activo ? 1 : 0.6
    }}>
      <h4 style={{ margin: '0 0 0.5rem 0', color: activo ? '#00ff88' : '#999' }}>
        {nombre}
      </h4>
      <p style={{ margin: '0 0 0.5rem 0', color: '#aaa', fontSize: '0.9rem' }}>
        Rol: <span style={{ color: '#ffaa00', fontWeight: 'bold' }}>{rol}</span>
      </p>
      <p style={{ margin: '0', color: '#999', fontSize: '0.85rem' }}>
        Estado: <span style={{ color: activo ? '#00ff88' : '#ff6b6b', fontWeight: 'bold' }}>
          {activo ? 'Activo' : 'Inactivo'}
        </span>
      </p>
      {children && (
        <p style={{ margin: '0.5rem 0 0 0', color: '#00ffff', fontSize: '0.9rem' }}>
          {children}
        </p>
      )}
    </div>
  );
};

function Ejemplo7() {
  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: 'Ana García', rol: 'Admin', activo: true, nota: 'Desarrolladora senior' },
    { id: 2, nombre: 'Carlos López', rol: 'Editor', activo: true, nota: 'Gestor de contenidos' },
    { id: 3, nombre: 'Sofia Rodríguez', rol: 'Viewer', activo: false, nota: 'Usuario suspendido' }
  ]);

  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoRol, setNuevoRol] = useState('Usuario');

  const roles = ['Admin', 'Editor', 'Usuario', 'Viewer'];

  const agregarUsuario = () => {
    if (nuevoNombre.trim()) {
      const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre: nuevoNombre,
        rol: nuevoRol,
        activo: true,
        nota: 'Nuevo usuario'
      };
      setUsuarios([...usuarios, nuevoUsuario]);
      setNuevoNombre('');
      setNuevoRol('Usuario');
    }
  };

  const alternarEstado = (id) => {
    setUsuarios(usuarios.map(u =>
      u.id === id ? { ...u, activo: !u.activo } : u
    ));
  };

  const eliminarUsuario = (id) => {
    setUsuarios(usuarios.filter(u => u.id !== id));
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
        Demuestra: Props entre componentes
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <h4 style={{ color: '#00ffff', marginTop: 0 }}>Agregar usuario:</h4>
        
        <div style={{ marginBottom: '0.75rem' }}>
          <input
            type="text"
            placeholder="Nombre del usuario"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              marginBottom: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #00ffff',
              backgroundColor: '#2d2d44',
              color: '#00ffff',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
          <select
            value={nuevoRol}
            onChange={(e) => setNuevoRol(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              marginBottom: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ffaa00',
              backgroundColor: '#2d2d44',
              color: '#ffaa00',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          >
            {roles.map(rol => (
              <option key={rol} value={rol}>{rol}</option>
            ))}
          </select>
        </div>

        <button
          onClick={agregarUsuario}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#00ffff',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '0.95rem'
          }}
        >
          Agregar Usuario
        </button>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem'
      }}>
        <p style={{ margin: '0 0 1rem 0', color: '#00ffff', fontWeight: 'bold' }}>
          {usuarios.length} usuario{usuarios.length !== 1 ? 's' : ''}:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {usuarios.map((usuario) => (
            <div key={usuario.id}>
              <Usuario 
                nombre={usuario.nombre} 
                rol={usuario.rol} 
                activo={usuario.activo}
              >
                {usuario.nota}
              </Usuario>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button
                  onClick={() => alternarEstado(usuario.id)}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    backgroundColor: usuario.activo ? '#9d00ff' : '#00ff88',
                    color: '#1e1e2e',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}
                >
                  {usuario.activo ? 'Desactivar' : 'Activar'}
                </button>
                <button
                  onClick={() => eliminarUsuario(usuario.id)}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    backgroundColor: '#ff6b6b',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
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
          Concepto clave - Props:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Props se pasan como atributos: {'<Usuario nombre={...} rol={...} />'}</li>
          <li>Valores por defecto: nombre = 'Invitado', rol = 'Usuario'</li>
          <li>Children: contenido entre etiquetas de apertura y cierre</li>
          <li>Props son de solo lectura (inmutables) en el componente hijo</li>
          <li>El padre controla el estado, el hijo solo lo recibe</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo7;
