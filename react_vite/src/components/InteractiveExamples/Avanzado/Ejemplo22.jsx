import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 22 - Flujo de Desarrollo
 * Demuestra: Pasos para crear y desarrollar una aplicación React
 */

function Ejemplo22() {
  const [pasoActual, setPasoActual] = useState(0);

  const pasos = [
    {
      numero: 1,
      titulo: 'Crear Proyecto',
      comando: 'npm create vite@latest mi-app -- --template react',
      descripcion: 'Inicializa un nuevo proyecto React con Vite',
      icono: '📦'
    },
    {
      numero: 2,
      titulo: 'Instalar Dependencias',
      comando: 'cd mi-app && npm install',
      descripcion: 'Descarga todas las dependencias necesarias',
      icono: '📥'
    },
    {
      numero: 3,
      titulo: 'Iniciar Dev Server',
      comando: 'npm run dev',
      descripcion: 'Levanta el servidor de desarrollo con HMR',
      icono: '🚀'
    },
    {
      numero: 4,
      titulo: 'Diseñar Componentes',
      comando: 'src/components/MyComponent.jsx',
      descripcion: 'Crea los componentes de tu aplicación',
      icono: '🧩'
    },
    {
      numero: 5,
      titulo: 'Implementar Estado',
      comando: 'useState, useEffect, Context API',
      descripcion: 'Agrega lógica y estado a los componentes',
      icono: '⚡'
    },
    {
      numero: 6,
      titulo: 'Build para Producción',
      comando: 'npm run build',
      descripcion: 'Genera el bundle optimizado para producción',
      icono: '📦'
    }
  ];

  return (
    <div className="example-container" style={{ borderColor: '#ff6b6b' }}>
      <h3 className="example-title" style={{ color: '#ff6b6b' }}>
        Demuestra: Flujo de Desarrollo
      </h3>

      {/* Timeline */}
      <div className="selector-grid">
        {pasos.map((paso, idx) => (
          <div
            key={idx}
            className="timeline-item"
            onClick={() => setPasoActual(idx)}
            style={{
              backgroundColor: pasoActual === idx ? '#1e1e2e' : '#0d0d1a',
              borderColor: pasoActual === idx ? '#ff6b6b' : '#444'
            }}
          >
            <div className="timeline-icon">
              {paso.icono}
            </div>
            <div className="timeline-content">
              <p className="timeline-title" style={{ color: '#ff6b6b' }}>
                Paso {paso.numero}: {paso.titulo}
              </p>
              <p className="timeline-description">
                {paso.descripcion}
              </p>
            </div>
            <span style={{ color: '#ff6b6b' }}>
              {pasoActual === idx ? '◀ ▶' : '→'}
            </span>
          </div>
        ))}
      </div>

      {/* Detalle del paso actual */}
      <div className="example-content" style={{ borderColor: '#ff6b6b', borderLeftWidth: '4px' }}>
        <p className="mt-0" style={{ color: '#ff6b6b', fontWeight: 'bold' }}>
          Paso {pasos[pasoActual].numero}: {pasos[pasoActual].titulo}
        </p>
        <code className="tool-command">
          {pasos[pasoActual].comando}
        </code>
        <p className="mb-0" style={{ color: '#fff', fontSize: '0.9rem' }}>
          {pasos[pasoActual].descripcion}
        </p>
      </div>

      <div style={{
        marginTop: '1rem',
        textAlign: 'center',
        color: '#aaa',
        fontSize: '0.85rem'
      }}>
        Paso {pasoActual + 1} de {pasos.length}
      </div>
    </div>
  );
}

export default Ejemplo22;
