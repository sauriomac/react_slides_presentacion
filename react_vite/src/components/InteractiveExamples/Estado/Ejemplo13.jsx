import React, { useState } from 'react';

/**
 * Ejemplo 13 - Versiones de React
 * Demuestra: Evolución y novedades en cada versión
 */

const versions = [
  {
    version: '16.0',
    year: '2017',
    nombre: 'Fiber',
    color: '#ff00ff',
    novedades: [
      'Arquitectura Fiber completamente nueva',
      'Mejor rendimiento y renderización',
      'Mejor soporte para manejo de errores',
      'Fragmentos (Fragment)'
    ],
    ejemplo: 'Cambio interno revolucionario que mejoró performance'
  },
  {
    version: '16.8',
    year: '2019',
    nombre: 'Hooks',
    color: '#00ff88',
    novedades: [
      'useState - State en componentes funcionales',
      'useEffect - Ciclo de vida en funcionales',
      'Custom Hooks - Reutilizar lógica',
      'Fin de la necesidad de componentes de clase'
    ],
    ejemplo: 'const [count, setCount] = useState(0)'
  },
  {
    version: '17',
    year: '2020',
    nombre: 'No New Features',
    color: '#00ffff',
    novedades: [
      'Mejoras en JSX Transform',
      'Mejor soporte para event delegation',
      'Gradual upgrades - coexistencia de versiones',
      'Preparación para React 18'
    ],
    ejemplo: 'Versión estable de transición'
  },
  {
    version: '18',
    year: '2022',
    nombre: 'Concurrence',
    color: '#ffaa00',
    novedades: [
      'Concurrent Rendering',
      'Automatic batching',
      'Suspense para data fetching',
      'useTransition y useDeferredValue'
    ],
    ejemplo: 'const [isPending, startTransition] = useTransition()'
  },
  {
    version: '19',
    year: '2024',
    nombre: 'Actions',
    color: '#9d00ff',
    novedades: [
      'Server Actions',
      'Form Actions mejorados',
      'useActionState hook',
      'Mejor integración con SSR'
    ],
    ejemplo: '"use server" para funciones del servidor'
  }
];

function Ejemplo13() {
  const [versionSeleccionada, setVersionSeleccionada] = useState(1);
  const version = versions[versionSeleccionada];

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: `2px solid ${version.color}`,
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: version.color }}>
        Demuestra: Evolución de React
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: `1px solid ${version.color}`,
        overflowX: 'auto'
      }}>
        <div style={{ display: 'flex', gap: '0.5rem', minWidth: 'fit-content' }}>
          {versions.map((v, idx) => (
            <button
              key={idx}
              onClick={() => setVersionSeleccionada(idx)}
              style={{
                padding: '0.75rem 1.25rem',
                backgroundColor: versionSeleccionada === idx ? v.color : '#2d2d44',
                color: versionSeleccionada === idx ? '#1e1e2e' : '#fff',
                border: `2px solid ${v.color}`,
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
            >
              v{v.version}
            </button>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: `1px solid ${version.color}`
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <p style={{ margin: '0 0 0.5rem 0', color: '#aaa', fontSize: '0.9rem' }}>Versión</p>
            <p style={{ margin: 0, fontSize: '2.5rem', color: version.color, fontWeight: 'bold' }}>
              {version.version}
            </p>
          </div>
          <div>
            <p style={{ margin: '0 0 0.5rem 0', color: '#aaa', fontSize: '0.9rem' }}>Año / Nombre</p>
            <p style={{ margin: 0, fontSize: '1.5rem', color: version.color, fontWeight: 'bold' }}>
              {version.year} - {version.nombre}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 0.75rem 0', color: version.color, fontWeight: 'bold' }}>
            Novedades principales:
          </p>
          <ul style={{
            margin: '0',
            paddingLeft: '1.5rem',
            color: '#fff',
            lineHeight: '1.8'
          }}>
            {version.novedades.map((novedad, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{novedad}</li>
            ))}
          </ul>
        </div>

        <div style={{
          backgroundColor: '#1e1e2e',
          padding: '1rem',
          borderRadius: '6px',
          border: `1px solid ${version.color}`
        }}>
          <p style={{ margin: '0 0 0.5rem 0', color: '#aaa', fontSize: '0.9rem' }}>Ejemplo:</p>
          <p style={{
            margin: 0,
            color: version.color,
            fontWeight: 'bold',
            fontFamily: 'monospace',
            fontSize: '0.95rem'
          }}>
            {version.ejemplo}
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: version.color,
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Concepto clave:
        </p>
        <p style={{ color: '#fff' }}>
          React ha evolucionado constantemente. Cada versión resuelve problemas reales y facilita más el desarrollo. Hooks fue el cambio más importante que revolucionó cómo escribimos React.
        </p>
      </div>
    </div>
  );
}

export default Ejemplo13;
