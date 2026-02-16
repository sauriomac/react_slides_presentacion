import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 25 - Babel
 * Demuestra: Transpilación de código moderno
 */

function Ejemplo25() {
  const [codigoOriginal, setCodigoOriginal] = useState(0);

  const ejemplos = [
    {
      titulo: 'Arrow Functions',
      original: 'const saludar = (nombre) => `Hola ${nombre}`',
      transpilado: 'var saludar = function(nombre) { return "Hola " + nombre; }',
      explicacion: 'Convierte arrow functions a function expressions compatibles'
    },
    {
      titulo: 'Destructuring',
      original: 'const { nombre, edad } = usuario',
      transpilado: 'var nombre = usuario.nombre, edad = usuario.edad',
      explicacion: 'Convierte destructuring en asignaciones normales'
    },
    {
      titulo: 'Template Literals',
      original: '`Hola ${nombre}, tienes ${edad} años`',
      transpilado: '"Hola " + nombre + ", tienes " + edad + " años"',
      explicacion: 'Convierte template literals a concatenación de strings'
    },
    {
      titulo: 'Clases',
      original: `class Usuario {
  constructor(name) { this.name = name }
  saludar() { return this.name }
}`,
      transpilado: `function Usuario(name) { this.name = name }
Usuario.prototype.saludar = function() { return this.name }`,
      explicacion: 'Convierte clases ES6 a funciones constructoras'
    },
    {
      titulo: 'Import/Export',
      original: 'export const saludar = () => "Hola"',
      transpilado: 'exports.saludar = function() { return "Hola"; }',
      explicacion: 'Convierte módulos ES6 a CommonJS'
    }
  ];

  return (
    <div className="example-container" style={{ borderColor: '#ff69b4' }}>
      <h3 className="example-title" style={{ color: '#ff69b4' }}>
        Demuestra: Babel - Transpilador
      </h3>

      {/* Selector de ejemplos */}
      <div className="selector-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', marginBottom: '1.5rem' }}>
        {ejemplos.map((ej, idx) => (
          <button
            key={idx}
            className={`selector-button ${codigoOriginal === idx ? 'selector-button-active' : 'selector-button-inactive'}`}
            onClick={() => setCodigoOriginal(idx)}
            style={{
              backgroundColor: codigoOriginal === idx ? '#ff69b4' : '#1e1e2e',
              color: codigoOriginal === idx ? '#000' : '#ff69b4',
              borderColor: '#ff69b4'
            }}
          >
            {ej.titulo}
          </button>
        ))}
      </div>

      {/* Comparación antes/después */}
      <div className="comparison-grid" style={{ marginBottom: '1.5rem' }}>
        {/* Original */}
        <div>
          <p className="mt-0" style={{ color: '#ff69b4', fontWeight: 'bold' }}>
            📝 Código Original (ES6+)
          </p>
          <code
            style={{
              display: 'block',
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              color: '#00ff88',
              border: '2px solid #ff69b4',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontSize: '0.9rem',
              lineHeight: '1.5',
              minHeight: '120px'
            }}
          >
            {ejemplos[codigoOriginal].original}
          </code>
        </div>

        {/* Transpilado */}
        <div>
          <p className="mt-0" style={{ color: '#ff69b4', fontWeight: 'bold' }}>
            ⚙️ Transpilado (ES5)
          </p>
          <code
            style={{
              display: 'block',
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              color: '#00ff88',
              border: '2px solid #444',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontSize: '0.9rem',
              lineHeight: '1.5',
              minHeight: '120px'
            }}
          >
            {ejemplos[codigoOriginal].transpilado}
          </code>
        </div>
      </div>

      {/* Explicación */}
      <div className="example-content" style={{ borderColor: '#ff69b4', borderLeftWidth: '4px' }}>
        <p className="mt-0" style={{ color: '#ff69b4', fontWeight: 'bold' }}>
          💡 Explicación:
        </p>
        <p className="mb-0" style={{ color: '#fff', fontSize: '0.95rem', lineHeight: '1.6' }}>
          {ejemplos[codigoOriginal].explicacion}
        </p>
      </div>

      {/* Nota */}
      <div className="tool-info" style={{ marginTop: '1rem', color: '#ff69b4' }}>
        <p className="mt-0" style={{ fontWeight: 'bold' }}>
          📌 Nota: Vite moderniza este proceso. En desarrollo usa transpilación on-demand.
        </p>
      </div>
    </div>
  );
}

export default Ejemplo25;
