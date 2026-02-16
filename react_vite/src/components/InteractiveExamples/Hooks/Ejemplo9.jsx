import React, { useState, useEffect } from 'react';

/**
 * Ejemplo 9 - Hooks
 * Demuestra: useState, useEffect con dependencies array, y ciclo de vida
 */
function Ejemplo9() {
  const [texto, setTexto] = useState('');
  const [contador, setContador] = useState(0);
  const [logs, setLogs] = useState([]);
  const [titulo, setTitulo] = useState('Mi aplicación');

  // useEffect sin dependencies - se ejecuta después de CADA render
  useEffect(() => {
    const mensaje = `Render ejecutado en ${new Date().toLocaleTimeString()}`;
    setLogs(l => [...l.slice(-4), mensaje]);
  });

  // useEffect con dependency array vacío - se ejecuta UNA SOLA VEZ al montar
  useEffect(() => {
    setLogs(l => [...l, 'Componente montado']);
    return () => {
      console.log('Componente desmontado (cleanup)');
    };
  }, []);

  // useEffect con dependencies - se ejecuta cuando 'texto' cambia
  useEffect(() => {
    if (texto.trim()) {
      document.title = `React: ${texto}`;
      setLogs(l => [...l, `Texto cambió: "${texto}"`]);
    }
  }, [texto]);

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #9d00ff',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#9d00ff' }}>
        Demuestra: Hooks y useEffect
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #9d00ff'
      }}>
        <h4 style={{ color: '#9d00ff', marginTop: 0 }}>Inputs con useEffect:</h4>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ color: '#9d00ff', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Texto (useEffect disparado):
          </label>
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe algo..."
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #9d00ff',
              backgroundColor: '#2d2d44',
              color: '#9d00ff',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: '#aaa' }}>
            useEffect con [texto] - se ejecuta cuando el texto cambia
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ color: '#00ff88', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Contador:
          </label>
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center'
          }}>
            <button
              onClick={() => setContador(c => c + 1)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#00ff88',
                color: '#1e1e2e',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              +
            </button>
            <span style={{ color: '#00ff88', fontWeight: 'bold', fontSize: '1.2rem' }}>
              {contador}
            </span>
            <p style={{ margin: '0 0 0 0.5rem', fontSize: '0.8rem', color: '#aaa' }}>
              (sin useEffect - solo re-renderiza)
            </p>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #9d00ff',
        maxHeight: '150px',
        overflowY: 'auto'
      }}>
        <h4 style={{ margin: '0 0 0.75rem 0', color: '#9d00ff' }}>
          Logs de useEffect ({logs.length}):
        </h4>
        <div style={{
          fontSize: '0.85rem',
          color: '#aaa',
          lineHeight: '1.4',
          fontFamily: 'monospace'
        }}>
          {logs.length === 0 ? (
            <p style={{ margin: 0, color: '#666' }}>Los logs aparecerán aquí...</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={{ marginBottom: '0.25rem', color: '#00ffff' }}>
                [{index + 1}] {log}
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#9d00ff',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#00ff88', fontWeight: 'bold' }}>
          Concepto clave - useEffect:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Sin [] → se ejecuta después de CADA render</li>
          <li>[] vacío → se ejecuta UNA SOLA VEZ al montar</li>
          <li>[dependencias] → se ejecuta cuando las dependencias cambian</li>
          <li>El return es cleanup (se ejecuta antes de desmontar)</li>
          <li>Se usa para efectos secundarios: llamadas API, timers, etc.</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo9;
