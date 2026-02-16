import React, { useState } from 'react';
import { useLocalStorage } from '../../../hooks';

/**
 * Ejemplo 10 - Custom Hooks
 * Demuestra: useLocalStorage como custom hook reutilizable
 * Los custom hooks están en /src/hooks/ y se pueden importar en cualquier componente
 */

function Ejemplo10() {
  // Usando el custom hook
  const [nombre, setNombre] = useLocalStorage('mi_nombre', '');
  const [favoritos, setFavoritos] = useLocalStorage('mis_favoritos', []);
  const [contador, setContador] = useLocalStorage('contador_persistente', 0);

  const [entrada, setEntrada] = useState('');

  const agregarFavorito = () => {
    if (entrada.trim()) {
      setFavoritos([...favoritos, { id: Date.now(), texto: entrada }]);
      setEntrada('');
    }
  };

  const eliminarFavorito = (id) => {
    setFavoritos(favoritos.filter(f => f.id !== id));
  };

  const limpiarTodo = () => {
    setNombre('');
    setFavoritos([]);
    setContador(0);
    localStorage.clear();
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
        Demuestra: Custom Hooks (useLocalStorage)
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <h4 style={{ color: '#00ffff', marginTop: 0 }}>
          Datos persistentes (guardados en localStorage):
        </h4>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ color: '#ff00ff', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Tu nombre:
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Escribe tu nombre"
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ff00ff',
              backgroundColor: '#2d2d44',
              color: '#ff00ff',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: '#aaa' }}>
            Se guarda automáticamente en localStorage
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ color: '#00ff88', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Contador persistente:
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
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
              +1
            </button>
            <span style={{ color: '#00ff88', fontWeight: 'bold', fontSize: '1.2rem' }}>
              {contador}
            </span>
            <p style={{ margin: 0, marginLeft: '0.5rem', fontSize: '0.8rem', color: '#aaa' }}>
              Persiste en localStorage
            </p>
          </div>
        </div>

        <div>
          <label style={{ color: '#ffaa00', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Agregar a favoritos:
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarFavorito()}
              placeholder="Escribe algo"
              style={{
                flex: 1,
                padding: '0.5rem',
                borderRadius: '4px',
                border: '1px solid #ffaa00',
                backgroundColor: '#2d2d44',
                color: '#ffaa00',
                fontFamily: 'monospace'
              }}
            />
            <button
              onClick={agregarFavorito}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ffaa00',
                color: '#1e1e2e',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Agregar
            </button>
          </div>
        </div>
      </div>

      {(nombre || favoritos.length > 0 || contador > 0) && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          border: '1px solid #00ffff'
        }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#00ffff' }}>
            Datos guardados:
          </h4>

          {nombre && (
            <p style={{ margin: '0.5rem 0', color: '#ff00ff' }}>
              Nombre: <strong>{nombre}</strong>
            </p>
          )}

          {contador > 0 && (
            <p style={{ margin: '0.5rem 0', color: '#00ff88' }}>
              Contador: <strong>{contador}</strong>
            </p>
          )}

          {favoritos.length > 0 && (
            <div style={{ marginTop: '0.75rem' }}>
              <p style={{ margin: '0.5rem 0', color: '#ffaa00' }}>
                Favoritos ({favoritos.length}):
              </p>
              <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                {favoritos.map((fav) => (
                  <li
                    key={fav.id}
                    style={{
                      color: '#aaa',
                      marginBottom: '0.25rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span>{fav.texto}</span>
                    <button
                      onClick={() => eliminarFavorito(fav.id)}
                      style={{
                        padding: '0.25rem 0.5rem',
                        backgroundColor: '#9d00ff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '0.75rem'
                      }}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={limpiarTodo}
            style={{
              marginTop: '1rem',
              width: '100%',
              padding: '0.5rem',
              backgroundColor: '#ff6b6b',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Limpiar todo
          </button>
        </div>
      )}

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#00ffff',
        lineHeight: '1.6'
      }}>
        <p style={{ marginTop: 0, color: '#9d00ff', fontWeight: 'bold' }}>
          Concepto clave - Custom Hooks:
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Los custom hooks reutilizan lógica de React</li>
          <li>Deben comenzar con 'use' (convención)</li>
          <li>Pueden llamar a otros hooks (useState, useEffect, etc.)</li>
          <li>useLocalStorage persiste datos en el navegador</li>
          <li>Se pueden extraer y compartir en otros componentes</li>
          <li>Recarga la página - los datos persisten</li>
        </ul>

        <p style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #00ffff', color: '#00ff88', fontWeight: 'bold' }}>
          Carpeta de Custom Hooks:
        </p>
        <p style={{ margin: '0.5rem 0', color: '#aaa', fontSize: '0.85rem', fontFamily: 'monospace' }}>
          src/hooks/<br />
          ├─ index.js (exporta todos)<br />
          ├─ useLocalStorage.js<br />
          ├─ useToggle.js<br />
          ├─ useCounter.js<br />
          ├─ useFetch.js<br />
          └─ useForm.js
        </p>
      </div>
    </div>
  );
}

export default Ejemplo10;
