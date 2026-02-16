import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 24 - Funciones de Vite
 * Demuestra: Dev Server, HMR, Build optimizado
 */

function Ejemplo24() {
  const [modoActivo, setModoActivo] = useState('hmr');
  const [actualizaciones, setActualizaciones] = useState(['Servidor iniciado...']);

  const agregarActualizacion = (mensaje) => {
    setActualizaciones(prev => [
      ...prev.slice(-4),
      `[${new Date().toLocaleTimeString()}] ${mensaje}`
    ]);
  };

  const simularCambio = () => {
    agregarActualizacion('✓ Archivo detectado: App.jsx');
    setTimeout(() => agregarActualizacion('⚡ Módulo actualizado (HMR)'), 100);
    setTimeout(() => agregarActualizacion('✓ UI actualizada en vivo'), 200);
  };

  return (
    <div className="example-container" style={{ borderColor: '#00ffff' }}>
      <h3 className="example-title" style={{ color: '#00ffff' }}>
        Demuestra: Funciones de Vite
      </h3>

      {/* Selector de modo */}
      <div className="selector-grid selector-grid-3col" style={{ marginBottom: '1.5rem' }}>
        {[
          { id: 'hmr', label: 'HMR', icono: '⚡' },
          { id: 'dev-server', label: 'Dev Server', icono: '🖥️' },
          { id: 'build', label: 'Build', icono: '📦' }
        ].map(modo => (
          <button
            key={modo.id}
            className={`selector-button ${modoActivo === modo.id ? 'selector-button-active' : 'selector-button-inactive'}`}
            onClick={() => setModoActivo(modo.id)}
            style={{
              backgroundColor: modoActivo === modo.id ? '#00ffff' : '#1e1e2e',
              color: modoActivo === modo.id ? '#000' : '#00ffff',
              borderColor: '#00ffff'
            }}
          >
            {modo.icono} {modo.label}
          </button>
        ))}
      </div>

      {/* Contenido por modo */}
      <div className="example-content" style={{ borderColor: '#00ffff', borderLeftWidth: '4px', minHeight: '200px', marginBottom: '1.5rem' }}>
        {modoActivo === 'hmr' && (
          <>
            <p className="mt-0" style={{ color: '#00ffff', fontWeight: 'bold' }}>
              ⚡ Hot Module Replacement (HMR)
            </p>
            <p style={{ color: '#fff' }}>
              Actualiza módulos sin recargar la página. Mantiene el estado de la aplicación intacto.
            </p>
            <button
              onClick={simularCambio}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#00ffff',
                color: '#000',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              Simular cambio de archivo
            </button>
            <div style={{
              backgroundColor: '#0d0d1a',
              padding: '1rem',
              borderRadius: '4px',
              maxHeight: '150px',
              overflowY: 'auto',
              color: '#00ff88',
              fontSize: '0.85rem',
              lineHeight: '1.5'
            }}>
              {actualizaciones.map((act, idx) => (
                <div key={idx}>{act}</div>
              ))}
            </div>
          </>
        )}

        {modoActivo === 'dev-server' && (
          <>
            <p className="mt-0" style={{ color: '#00ffff', fontWeight: 'bold' }}>
              🖥️ Dev Server
            </p>
            <div style={{ color: '#fff', lineHeight: '1.8' }}>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Servidor HTTP local ultrarrápido
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Soporte nativo para módulos ES
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Recarga instantánea ({'{<}'} 50ms)
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Integración con TypeScript, JSX
              </p>
              <code className="tool-command" style={{ marginTop: '1rem' }}>
                npm run dev
              </code>
            </div>
          </>
        )}

        {modoActivo === 'build' && (
          <>
            <p className="mt-0" style={{ color: '#00ffff', fontWeight: 'bold' }}>
              📦 Build Optimizado
            </p>
            <div style={{ color: '#fff', lineHeight: '1.8' }}>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Utiliza Rollup para bundle
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Tree-shaking automático
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Code splitting inteligente
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                ✓ Minificación y compresión
              </p>
              <code className="tool-command" style={{ marginTop: '1rem' }}>
                npm run build
              </code>
            </div>
          </>
        )}
      </div>

      <div className="tool-info" style={{ color: '#00ffff' }}>
        <p className="mt-0" style={{ fontWeight: 'bold' }}>
          Resultado: Desarrollo ultrarrápido con experiencia fluida
        </p>
      </div>
    </div>
  );
}

export default Ejemplo24;
