import React, { useState, useEffect } from 'react';

/**
 * Ejemplo 11 - Estructura de Carpetas
 * Demuestra: Cómo organizar un proyecto React
 */

// Estructura de carpetas simulada
const folderStructure = {
  name: 'src/',
  type: 'folder',
  children: [
    {
      name: 'components/',
      type: 'folder',
      description: 'Componentes reutilizables',
      children: [
        { name: 'Header.jsx', type: 'file' },
        { name: 'Button.jsx', type: 'file' },
        { name: 'Card.jsx', type: 'file' }
      ]
    },
    {
      name: 'pages/',
      type: 'folder',
      description: 'Vistas/rutas principales',
      children: [
        { name: 'Home.jsx', type: 'file' },
        { name: 'About.jsx', type: 'file' },
        { name: 'Dashboard.jsx', type: 'file' }
      ]
    },
    {
      name: 'hooks/',
      type: 'folder',
      description: 'Custom hooks reutilizables',
      children: [
        { name: 'useLocalStorage.js', type: 'file' },
        { name: 'useCounter.js', type: 'file' },
        { name: 'useFetch.js', type: 'file' }
      ]
    },
    {
      name: 'services/',
      type: 'folder',
      description: 'Lógica de APIs y servicios',
      children: [
        { name: 'apiClient.js', type: 'file' },
        { name: 'authService.js', type: 'file' }
      ]
    },
    {
      name: 'styles/',
      type: 'folder',
      description: 'Estilos globales y utilidades',
      children: [
        { name: 'index.css', type: 'file' },
        { name: 'variables.css', type: 'file' }
      ]
    },
    { name: 'App.jsx', type: 'file', description: 'Componente raíz' },
    { name: 'main.jsx', type: 'file', description: 'Punto de entrada' }
  ]
};

const FolderItem = ({ item, level = 0, expandAll = true }) => {
  const [expanded, setExpanded] = useState(expandAll);
  const indent = level * 20;

  // Sincronizar el estado cuando cambia expandAll
  React.useEffect(() => {
    setExpanded(expandAll);
  }, [expandAll]);

  if (item.type === 'file') {
    return (
      <div style={{ marginLeft: `${indent}px`, marginBottom: '0.25rem', color: '#00ff88' }}>
        📄 {item.name}
        {item.description && (
          <span style={{ color: '#aaa', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
            - {item.description}
          </span>
        )}
      </div>
    );
  }

  return (
    <div style={{ marginLeft: `${indent}px`, marginBottom: '0.5rem' }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          cursor: 'pointer',
          color: '#ff00ff',
          fontWeight: 'bold',
          marginBottom: '0.25rem'
        }}
      >
        {expanded ? '📁 ' : '📂 '}{item.name}
        {item.description && (
          <span style={{ color: '#aaa', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
            - {item.description}
          </span>
        )}
      </div>
      {expanded && item.children && (
        <div>
          {item.children.map((child, idx) => (
            <FolderItem key={idx} item={child} level={level + 1} expandAll={expandAll} />
          ))}
        </div>
      )}
    </div>
  );
};

function Ejemplo11() {
  const [expandirTodo, setExpandirTodo] = useState(true);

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
        Demuestra: Estructura de Carpetas
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #ff00ff'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <button
            onClick={() => setExpandirTodo(!expandirTodo)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff00ff',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {expandirTodo ? 'Contraer todo' : 'Expandir todo'}
          </button>
        </div>

        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          maxHeight: '400px',
          overflowY: 'auto'
        }}>
          <div style={{ color: '#fff', lineHeight: '1.8' }}>
            <FolderItem item={folderStructure} expandAll={expandirTodo} />
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#ff00ff',
        lineHeight: '1.6',
        marginBottom: '1rem'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Beneficios de esta estructura:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Escalabilidad - Fácil agregar nuevos componentes</li>
          <li>Mantenibilidad - Código organizado y encontrable</li>
          <li>Reutilización - Hooks y servicios centralizados</li>
          <li>Modularidad - Separación de responsabilidades</li>
          <li>Colaboración - Equipos trabajando en paralelo</li>
        </ul>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.85rem',
        color: '#00ff88',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, fontWeight: 'bold' }}>
          Nota: Esta es una estructura flexible. Ajusta según las necesidades de tu proyecto.
        </p>
      </div>
    </div>
  );
}

export default Ejemplo11;
