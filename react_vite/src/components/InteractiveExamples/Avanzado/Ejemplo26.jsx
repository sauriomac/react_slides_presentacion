import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 26 - Resumen Conceptual
 * Demuestra: Ecosistema React y herramientas clave
 */

function Ejemplo26() {
  const [categoriaActiva, setCategoria] = useState('react');

  const conceptos = {
    react: {
      titulo: '⚛️ React',
      color: '#61dafb',
      items: [
        { nombre: 'Componentes', desc: 'Unidades reutilizables de UI' },
        { nombre: 'JSX', desc: 'Sintaxis HTML en JavaScript' },
        { nombre: 'Hooks', desc: 'useState, useEffect, useContext' },
        { nombre: 'Virtual DOM', desc: 'Optimización de cambios' },
        { nombre: 'Props & State', desc: 'Flujo de datos' }
      ]
    },
    herramientas: {
      titulo: '🛠️ Herramientas',
      color: '#ffd700',
      items: [
        { nombre: 'Vite', desc: 'Dev server ultrarrápido' },
        { nombre: 'ESBuild', desc: 'Transpilación en Go' },
        { nombre: 'Rollup', desc: 'Bundler para producción' },
        { nombre: 'Babel', desc: 'Transpilador JS' },
        { nombre: 'Node.js', desc: 'Runtime de JavaScript' }
      ]
    },
    estado: {
      titulo: '🗂️ Manejo de Estado',
      color: '#ff69b4',
      items: [
        { nombre: 'useState', desc: 'Estado local en componentes' },
        { nombre: 'useReducer', desc: 'Lógica compleja de estado' },
        { nombre: 'Context API', desc: 'Estado global simple' },
        { nombre: 'Redux', desc: 'Estado global predecible' },
        { nombre: 'Zustand', desc: 'Estado global minimalista' }
      ]
    },
    avanzado: {
      titulo: '🚀 Avanzado',
      color: '#00ff88',
      items: [
        { nombre: 'TypeScript', desc: 'Tipado estático' },
        { nombre: 'React Router', desc: 'Enrutamiento SPA' },
        { nombre: 'Testing', desc: 'Jest, RTL' },
        { nombre: 'Performance', desc: 'Optimizaciones' },
        { nombre: 'Deploy', desc: 'Vercel, Netlify' }
      ]
    }
  };

  const activo = conceptos[categoriaActiva];

  return (
    <div className="example-container" style={{ borderColor: '#00ff88' }}>
      <h3 className="example-title" style={{ color: '#00ff88' }}>
        Demuestra: Resumen Conceptual
      </h3>

      {/* Selector de categorías */}
      <div className="selector-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', marginBottom: '1.5rem' }}>
        {Object.entries(conceptos).map(([key, cat]) => (
          <button
            key={key}
            className={`selector-button ${categoriaActiva === key ? 'selector-button-active' : 'selector-button-inactive'}`}
            onClick={() => setCategoria(key)}
            style={{
              backgroundColor: categoriaActiva === key ? cat.color : '#1e1e2e',
              color: categoriaActiva === key ? '#000' : cat.color,
              borderColor: cat.color
            }}
          >
            {cat.titulo}
          </button>
        ))}
      </div>

      {/* Contenido de la categoría activa */}
      <div className="example-content" style={{ borderColor: activo.color, borderLeftWidth: '4px', marginBottom: '1.5rem' }}>
        <p className="mt-0" style={{ color: activo.color, fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
          {activo.titulo}
        </p>

        <div className="selector-grid-1col">
          {activo.items.map((item, idx) => (
            <div
              key={idx}
              className="example-content-item"
              style={{
                borderLeft: `3px solid ${activo.color}`
              }}
            >
              <span style={{ color: activo.color, fontWeight: 'bold' }}>
                {item.nombre}
              </span>
              <span style={{ color: '#aaa', fontSize: '0.85rem' }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Flujo integrado */}
      <div className="tool-info" style={{ color: '#00ff88' }}>
        <p className="mt-0" style={{ fontWeight: 'bold' }}>
          📊 Flujo Integrado:
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.5rem',
          textAlign: 'center',
          color: '#fff',
          fontSize: '0.85rem',
          lineHeight: '1.8'
        }}>
          <div style={{ backgroundColor: '#1e1e2e', padding: '0.75rem', borderRadius: '4px', color: '#61dafb' }}>
            Código<br/>↓<br/>Componentes
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            →
          </div>
          <div style={{ backgroundColor: '#1e1e2e', padding: '0.75rem', borderRadius: '4px', color: '#ffd700' }}>
            Vite<br/>↓<br/>HMR
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            →
          </div>
          <div style={{ backgroundColor: '#1e1e2e', padding: '0.75rem', borderRadius: '4px', color: '#00ff88' }}>
            Deploy<br/>↓<br/>Producción
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ejemplo26;
