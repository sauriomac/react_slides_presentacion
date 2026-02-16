import React, { useState } from 'react';

/**
 * Ejemplo 14 - Frameworks sobre React
 * Demuestra: Frameworks principales y documentación
 */

const frameworks = [
  {
    nombre: 'Next.js',
    logo: '▶️',
    color: '#000',
    bgColor: '#fff',
    descripcion: 'Framework full-stack para React con SSR/SSG, API routes, y optimizaciones automáticas.',
    caracteristicas: [
      'Enrutamiento basado en archivos',
      'Server-side rendering (SSR)',
      'Static Site Generation (SSG)',
      'API routes integradas',
      'Image optimization automática',
      'Built-in analytics'
    ],
    docs: 'https://nextjs.org/docs',
    sitio: 'https://nextjs.org'
  },
  {
    nombre: 'Remix',
    logo: '🎭',
    color: '#fff',
    bgColor: '#000',
    descripcion: 'Framework enfocado en carga de datos, rendimiento y experiencia del usuario.',
    caracteristicas: [
      'Loaders y actions para datos',
      'Nested routing',
      'Form handling avanzado',
      'Progressive enhancement',
      'Streaming SSR',
      'Error boundaries integradas'
    ],
    docs: 'https://remix.run/docs',
    sitio: 'https://remix.run'
  },
  {
    nombre: 'Gatsby',
    logo: '🟣',
    color: '#fff',
    bgColor: '#663399',
    descripcion: 'Generador de sitios estáticos con React. Perfecto para blogs y contenido estático.',
    caracteristicas: [
      'Generación de sitios estáticos',
      'GraphQL para datos',
      'Plugins para integración',
      'Image optimization',
      'PWA ready',
      'Fast performance'
    ],
    docs: 'https://www.gatsbyjs.com/docs',
    sitio: 'https://www.gatsbyjs.com'
  },
  {
    nombre: 'Vite + React',
    logo: '⚡',
    color: '#fff',
    bgColor: '#646cff',
    descripcion: 'Build tool moderno y rápido para proyectos React. Desarrollo ágil sin config.',
    caracteristicas: [
      'HMR (Hot Module Replacement)',
      'Build extremadamente rápido',
      'Configuración mínima',
      'Soporte para TypeScript',
      'Optimización de assets',
      'Comunidad creciente'
    ],
    docs: 'https://vitejs.dev/guide',
    sitio: 'https://vitejs.dev'
  },
  {
    nombre: 'Create React App',
    logo: '⚛️',
    color: '#61dafb',
    bgColor: '#1e1e2e',
    descripcion: 'Herramienta oficial para crear aplicaciones React con zero config.',
    caracteristicas: [
      'Zero configuration',
      'Scripts de build/dev optimizados',
      'Webpack incluido',
      'Testing setup',
      'Ejection si necesitas customizar',
      'Comunidad grande'
    ],
    docs: 'https://create-react-app.dev',
    sitio: 'https://create-react-app.dev'
  }
];

function Ejemplo14() {
  const [seleccionado, setSeleccionado] = useState(0);
  const fw = frameworks[seleccionado];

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
        Demuestra: Frameworks sobre React
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem' }}>
          {frameworks.map((f, idx) => (
            <button
              key={idx}
              onClick={() => setSeleccionado(idx)}
              style={{
                padding: '1rem',
                backgroundColor: seleccionado === idx ? f.bgColor : '#2d2d44',
                color: seleccionado === idx ? f.color : '#aaa',
                border: '2px solid ' + (seleccionado === idx ? '#00ffff' : '#666'),
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              {f.logo} {f.nombre}
            </button>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <div style={{
          padding: '2rem 1.5rem',
          backgroundColor: fw.bgColor,
          borderRadius: '6px',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            {fw.logo}
          </div>
          <h2 style={{
            margin: '0 0 1rem 0',
            color: fw.color,
            fontSize: '2rem'
          }}>
            {fw.nombre}
          </h2>
          <p style={{
            margin: 0,
            color: fw.color === '#fff' ? '#999' : '#666',
            fontSize: '0.95rem'
          }}>
            {fw.descripcion}
          </p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 0.75rem 0', color: '#00ffff', fontWeight: 'bold' }}>
            Características principales:
          </p>
          <ul style={{
            margin: 0,
            paddingLeft: '1.5rem',
            color: '#fff',
            lineHeight: '1.8'
          }}>
            {fw.caracteristicas.map((car, idx) => (
              <li key={idx} style={{ marginBottom: '0.25rem' }}>{car}</li>
            ))}
          </ul>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem'
        }}>
          <a
            href={fw.sitio}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.75rem 1rem',
              backgroundColor: '#00ffff',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              textAlign: 'center',
              textDecoration: 'none',
              display: 'block'
            }}
          >
            Sitio Oficial
          </a>
          <a
            href={fw.docs}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.75rem 1rem',
              backgroundColor: '#00ff88',
              color: '#1e1e2e',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              textAlign: 'center',
              textDecoration: 'none',
              display: 'block'
            }}
          >
            Documentación
          </a>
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
          Concepto clave - Frameworks sobre React:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>React es una librería, no un framework completo</li>
          <li>Los frameworks añaden enrutamiento, SSR, optimizaciones</li>
          <li>Cada framework resuelve problemas específicos</li>
          <li>Elige según necesidades: SSR, Static, Fast Dev, etc.</li>
          <li>Next.js es el más popular para producción</li>
          <li>Remix es excelente para aplicaciones interactivas</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo14;
