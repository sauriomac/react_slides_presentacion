import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 23 - Vite
 * Demuestra: Características y ventajas de Vite
 */

function Ejemplo23() {
  const [seccionActiva, setSeccionActiva] = useState('que-es');

  const secciones = {
    'que-es': {
      titulo: '¿Qué es Vite?',
      contenido: `Vite es un construtor y servidor de desarrollo ultramoderno para aplicaciones web.
      
Característica principal: Velocidad extrema en desarrollo gracias a:
• Transpilación on-demand (solo lo que usas)
• Hot Module Replacement (HMR) instantáneo
• Build optimizado con Rollup`,
      icono: '⚡'
    },
    'ventajas': {
      titulo: 'Ventajas',
      contenido: `- Inicio de servidor en milisegundos
- Actualización de módulos al instante
- Soporte nativo para TypeScript, JSX, CSS
- Build optimizado automático
- Mejor rendimiento que Webpack
- Configuración mínima`,
      icono: '🎯'
    },
    'comparacion': {
      titulo: 'Vite vs Webpack',
      contenido: `VITE:
- Tiempo inicio: <100ms
- Actualización módulos: <50ms
- Config: Mínima
- Ideal para: Nuevos proyectos

WEBPACK:
- Tiempo inicio: >1s
- Actualización módulos: 100-500ms
- Config: Compleja
- Ideal para: Proyectos legacy`,
      icono: '⚖️'
    }
  };

  return (
    <div className="example-container" style={{ borderColor: '#ffd700' }}>
      <h3 className="example-title" style={{ color: '#ffd700' }}>
        Demuestra: Vite - Herramienta de Desarrollo
      </h3>

      {/* Selector de secciones */}
      <div className="selector-grid selector-grid-3col" style={{ marginBottom: '1.5rem' }}>
        {Object.entries(secciones).map(([key, seccion]) => (
          <button
            key={key}
            className={`selector-button selector-button-${seccionActiva === key ? 'active' : 'inactive'}`}
            onClick={() => setSeccionActiva(key)}
            style={{
              backgroundColor: seccionActiva === key ? '#ffd700' : '#1e1e2e',
              color: seccionActiva === key ? '#000' : '#ffd700',
              borderColor: '#ffd700'
            }}
          >
            {seccion.icono} {seccion.titulo}
          </button>
        ))}
      </div>

      {/* Contenido de la sección activa */}
      <div className="example-content" style={{ borderColor: '#ffd700', borderLeftWidth: '4px', whiteSpace: 'pre-wrap' }}>
        <p className="mt-0" style={{ color: '#ffd700', fontWeight: 'bold', marginBottom: '1rem' }}>
          {secciones[seccionActiva].icono} {secciones[seccionActiva].titulo}
        </p>
        <p className="mb-0" style={{ fontSize: '0.95rem' }}>
          {secciones[seccionActiva].contenido}
        </p>
      </div>

      {/* Comandos de Vite */}
      <div className="tool-info" style={{ marginTop: '1.5rem', color: '#ffd700' }}>
        <p className="mt-0" style={{ fontWeight: 'bold' }}>
          Comandos principales:
        </p>
        <code className="tool-command">
{`npm create vite@latest mi-app -- --template react
npm install
npm run dev      # Inicia dev server
npm run build    # Build optimizado
npm run preview  # Vista previa del build`}
        </code>
      </div>
    </div>
  );
}

export default Ejemplo23;
