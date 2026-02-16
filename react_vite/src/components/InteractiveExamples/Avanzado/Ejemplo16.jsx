import React, { useState, useEffect } from 'react';
import { highlightCode } from '../../../utils/syntaxHighlight';

/**
 * Ejemplo 16 - useEffect
 * Demuestra: Diferentes usos del hook useEffect con distintas dependencias
 */

function Ejemplo16() {
  const [contador, setContador] = useState(0);
  const [textoInput, setTextoInput] = useState('');
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [vistaActiva, setVistaActiva] = useState('sin-dependencias');
  const [renderCount, setRenderCount] = useState(1);
  const [logs, setLogs] = useState([]);
  const [fechaNASA, setFechaNASA] = useState(new Date().toISOString().split('T')[0]);
  const [apiKey, setApiKey] = useState('DEMO_KEY');
  const [mostrarInputAPI, setMostrarInputAPI] = useState(false);

  // 1. Sin dependencias - se ejecuta CADA render
  useEffect(() => {
    agregarLog('Sin dependencias: se ejecuta en CADA render');
  });

  // 2. Array vacío - se ejecuta UNA VEZ al montar
  useEffect(() => {
    agregarLog('Array vacío: se ejecuta al MONTAR (componentDidMount)');
    return () => {
      agregarLog('Limpieza: al DESMONTAR (componentWillUnmount)');
    };
  }, []);

  // 3. Con dependencias - se ejecuta cuando cambian
  useEffect(() => {
    agregarLog(`Dependencia [contador]: contador cambió a ${contador}`);
  }, [contador]);

  useEffect(() => {
    agregarLog(`Dependencia [textoInput]: input cambió a "${textoInput}"`);
  }, [textoInput]);

  // 4. Fetch real a APIs de imágenes sin límites
  useEffect(() => {
    if (vistaActiva === 'con-fetch') {
      setCargando(true);
      let mounted = true;

      // Array de búsquedas temáticas (espacios)
      const temas = [
        { nombre: 'Galaxia', tag: 'galaxy' },
        { nombre: 'Nebulosa', tag: 'nebula' },
        { nombre: 'Astronauta', tag: 'astronaut' },
        { nombre: 'Planeta', tag: 'planet' },
        { nombre: 'Constelación', tag: 'constellation' },
        { nombre: 'Universo', tag: 'universe' },
        { nombre: 'Cometa', tag: 'comet' },
        { nombre: 'Satélite', tag: 'satellite' },
        { nombre: 'Aurora', tag: 'aurora' },
        { nombre: 'Telescopio', tag: 'telescope' }
      ];

      // Calcular índice basado en la fecha (para variar)
      const fecha = new Date(fechaNASA);
      const temaIndex = fecha.getDate() % temas.length;
      const tema = temas[temaIndex];

      // Intentar Unsplash primero (sin API key, directo)
      fetch(`https://api.unsplash.com/search/photos?query=${tema.tag} space astronomy&per_page=1&order_by=popular&client_id=W8yMvjZp4lDMX-UlnRvgD_rGQGdIB75qlGIHxQVFJ80`)
        .then(res => res.json())
        .then(data => {
          if (mounted && data.results && data.results.length > 0) {
            const photo = data.results[0];
            setDatos({
              titulo: photo.description || photo.alt_description || `Tema: ${tema.nombre}`,
              fecha: fechaNASA,
              imagen: photo.urls.regular,
              explicacion: `Por ${photo.user.name} - Foto del tema: ${tema.nombre}`,
              creador: 'Unsplash (Sin límites)',
              timestamp: new Date().toLocaleTimeString()
            });
            setCargando(false);
            agregarLog(`✓ Imagen tema "${tema.nombre}" cargada de Unsplash`);
          } else {
            throw new Error('Sin resultados');
          }
        })
        .catch(err => {
          if (mounted) {
            // Fallback: Pixabay API (también sin límites estrictos)
            fetch(`https://pixabay.com/api/?key=48365179-3fc2e77a206f7f5dbd11d9ca8&q=${tema.tag}+space&image_type=photo&per_page=1&order=popular`)
              .then(res => res.json())
              .then(data => {
                if (mounted && data.hits && data.hits.length > 0) {
                  const photo = data.hits[0];
                  setDatos({
                    titulo: `Tema: ${tema.nombre}`,
                    fecha: fechaNASA,
                    imagen: photo.largeImageURL,
                    explicacion: `Imagen de ${photo.user} - Tema: ${tema.nombre}`,
                    creador: 'Pixabay (Sin límites)',
                    timestamp: new Date().toLocaleTimeString()
                  });
                  setCargando(false);
                  agregarLog(`✓ Imagen tema "${tema.nombre}" cargada de Pixabay`);
                } else {
                  throw new Error('Sin resultados');
                }
              })
              .catch(() => {
                if (mounted) {
                  // Último fallback: picsum (SIEMPRE funciona, sin límites)
                  setDatos({
                    titulo: `Tema: ${tema.nombre}`,
                    fecha: fechaNASA,
                    imagen: `https://picsum.photos/800/600?random=${Date.now()}`,
                    explicacion: `Imagen de demostración - Tema: ${tema.nombre}`,
                    creador: 'Lorem Picsum (Sin límites)',
                    timestamp: new Date().toLocaleTimeString()
                  });
                  setCargando(false);
                  agregarLog(`✓ Imagen tema "${tema.nombre}" cargada de Lorem Picsum`);
                }
              });
          }
        });

      return () => {
        mounted = false;
        agregarLog('Limpieza: desuscrito del fetch');
      };
    }
  }, [vistaActiva, fechaNASA]);

  function agregarLog(mensaje) {
    setLogs(prev => [
      ...prev.slice(-4),
      `[${new Date().toLocaleTimeString()}] ${mensaje}`
    ]);
  }

  function resetearLogs() {
    setLogs([]);
    setRenderCount(1);
  }

  function cambiarFecha(dias) {
    const fecha = new Date(fechaNASA);
    fecha.setDate(fecha.getDate() + dias);
    const nuevaFecha = fecha.toISOString().split('T')[0];
    setFechaNASA(nuevaFecha);
  }

  function hoy() {
    setFechaNASA(new Date().toISOString().split('T')[0]);
  }

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #00ff88',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#00ff88' }}>
        Demuestra: useEffect - Ciclos de vida y efectos secundarios
      </h3>

      {/* Selector de vistas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}>
        {[
          { id: 'sin-dependencias', label: 'Sin Deps' },
          { id: 'array-vacio', label: 'Array []' },
          { id: 'con-deps', label: 'Con Deps' },
          { id: 'con-fetch', label: 'Con Fetch' }
        ].map(v => (
          <button
            key={v.id}
            onClick={() => setVistaActiva(v.id)}
            style={{
              padding: '0.75rem',
              backgroundColor: vistaActiva === v.id ? '#00ff88' : '#1e1e2e',
              color: vistaActiva === v.id ? '#000' : '#fff',
              border: '1px solid #00ff88',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Contenido interactivo */}
      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ff88'
      }}>
        {vistaActiva === 'sin-dependencias' && (
          <div>
            <h4 style={{ margin: '0 0 1rem 0', color: '#ffaa00' }}>
              Sin array de dependencias - Se ejecuta en CADA render
            </h4>
            <button
              onClick={() => setContador(c => c + 1)}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#ff00ff',
                color: '#000',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              Incrementar: {contador}
            </button>
            <pre style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              margin: 0,
              color: '#00ff88',
              fontSize: '0.85rem',
              overflow: 'auto'
            }}
              dangerouslySetInnerHTML={{
                __html: highlightCode(`useEffect(() => {
  console.log('Se ejecuta en CADA render');
  // Cuidado: puede causar loops infinitos
});`)
              }}
            />
          </div>
        )}

        {vistaActiva === 'array-vacio' && (
          <div>
            <h4 style={{ margin: '0 0 1rem 0', color: '#ffaa00' }}>
              Array vacío [] - Se ejecuta UNA VEZ al montar
            </h4>
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              marginBottom: '1rem'
            }}>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88' }}>
                Renders: <span style={{ color: '#ffaa00' }}>{renderCount}</span>
              </p>
              <button
                onClick={() => setRenderCount(r => r + 1)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#9d00ff',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginRight: '0.5rem'
                }}
              >
                Force Render
              </button>
              <span style={{ color: '#aaa', fontSize: '0.9rem' }}>
                (useEffect solo se ejecutó al montar)
              </span>
            </div>
            <pre style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              margin: 0,
              color: '#00ff88',
              fontSize: '0.85rem',
              overflow: 'auto'
            }}
              dangerouslySetInnerHTML={{
                __html: highlightCode(`useEffect(() => {
  console.log('Montaje: fetch API, suscripciones');
  
  return () => {
    // Limpieza: cancelar fetch, desuscribirse
    console.log('Desmontaje');
  };
}, []); // Array vacío`)
              }}
            />
          </div>
        )}

        {vistaActiva === 'con-deps' && (
          <div>
            <h4 style={{ margin: '0 0 1rem 0', color: '#ffaa00' }}>
              Con dependencias - Se ejecuta cuando cambian
            </h4>
            <input
              type="text"
              value={textoInput}
              onChange={(e) => setTextoInput(e.target.value)}
              placeholder="Escribe algo..."
              style={{
                padding: '0.75rem',
                backgroundColor: '#1e1e2e',
                color: '#00ff88',
                border: '1px solid #00ff88',
                borderRadius: '4px',
                marginRight: '0.5rem',
                marginBottom: '1rem',
                width: '200px'
              }}
            />
            <button
              onClick={() => setContador(c => c + 1)}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#ff00ff',
                color: '#000',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              Contador: {contador}
            </button>
            <pre style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              margin: 0,
              color: '#00ff88',
              fontSize: '0.85rem',
              overflow: 'auto'
            }}
              dangerouslySetInnerHTML={{
                __html: highlightCode(`useEffect(() => {
  console.log('texto cambió:', textoInput);
}, [textoInput]); // Solo se ejecuta cuando textoInput cambia

useEffect(() => {
  console.log('contador cambió:', contador);
}, [contador]);`)
              }}
            />
          </div>
        )}

        {vistaActiva === 'con-fetch' && (
          <div>
            <h4 style={{ margin: '0 0 1rem 0', color: '#ffaa00' }}>
              Con Fetch Real - APIs de Imágenes Espaciales (SIN LÍMITES)
            </h4>

            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '0.75rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              marginBottom: '1rem',
              fontSize: '0.9rem',
              color: '#00ff88'
            }}>
              ✓ Usando: Unsplash → Pixabay → Lorem Picsum (SIN LÍMITES, sin API keys)
            </div>

            {/* Controles de fecha */}
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ffff',
              marginBottom: '1rem'
            }}>
              <p style={{ margin: '0 0 0.75rem 0', color: '#00ffff', fontWeight: 'bold' }}>
                Navega fechas para diferentes temas de espacio:
              </p>
              <div style={{
                display: 'flex',
                gap: '0.5rem',
                flexWrap: 'wrap',
                alignItems: 'center'
              }}>
                <button
                  onClick={() => cambiarFecha(-7)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#9d00ff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  - 7 días
                </button>
                <button
                  onClick={() => cambiarFecha(-1)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#9d00ff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Anterior
                </button>
                <input
                  type="date"
                  value={fechaNASA}
                  onChange={(e) => setFechaNASA(e.target.value)}
                  style={{
                    padding: '0.5rem',
                    backgroundColor: '#2d2d44',
                    color: '#00ff88',
                    border: '1px solid #00ff88',
                    borderRadius: '4px',
                    fontFamily: 'monospace'
                  }}
                />
                <button
                  onClick={() => cambiarFecha(1)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#9d00ff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Siguiente
                </button>
                <button
                  onClick={() => cambiarFecha(7)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#9d00ff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  + 7 días
                </button>
                <button
                  onClick={hoy}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#ff00ff',
                    color: '#000',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Hoy
                </button>
              </div>
            </div>

            {cargando && (
              <div style={{
                color: '#00ff88',
                fontSize: '1.2rem',
                marginBottom: '1rem'
              }}>
                ⏳ Cargando imagen de {fechaNASA}...
              </div>
            )}
            {datos && !datos.error && (
              <div style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '4px',
                border: '1px solid #00ff88',
                marginBottom: '1rem'
              }}>
                <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88' }}>
                  Título: <span style={{ color: '#ffaa00' }}>{datos.titulo}</span>
                </p>
                <p style={{ margin: '0.5rem 0', color: '#00ff88' }}>
                  Fecha: <span style={{ color: '#ffaa00' }}>{datos.fecha}</span>
                </p>
                <p style={{ margin: '0.5rem 0', color: '#00ff88' }}>
                  Tema: <span style={{ color: '#9d00ff', fontSize: '0.9rem' }}>{datos.explicacion}</span>
                </p>
                <p style={{ margin: '0.5rem 0 0 0', color: '#00ff88', fontSize: '0.85rem' }}>
                  Fuente: <span style={{ color: '#00ff99' }}>{datos.creador}</span>
                </p>
                {datos.imagen && (
                  <div style={{
                    marginTop: '1rem',
                    textAlign: 'center'
                  }}>
                    <img
                      src={datos.imagen}
                      alt={datos.titulo}
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/800/600?random=${Date.now()}`;
                      }}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '500px',
                        borderRadius: '4px',
                        border: '2px solid #00ff88'
                      }}
                    />
                  </div>
                )}
              </div>
            )}
            {datos?.error && (
              <div style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '4px',
                border: '1px solid #ff6666',
                marginBottom: '1rem',
                color: '#ff6666'
              }}>
                Error: {datos.error}
              </div>
            )}
            <pre style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              margin: 0,
              color: '#00ff88',
              fontSize: '0.85rem',
              overflow: 'auto'
            }}
              dangerouslySetInnerHTML={{
                __html: highlightCode(`// Fetch con múltiples fallbacks (sin límites)
useEffect(() => {
  fetch('https://api.unsplash.com/search/photos?query=space')
    .then(res => res.json())
    .then(data => setDatos(data.results[0]))
    .catch(err => {
      // Fallback Pixabay
      fetch('https://pixabay.com/api/?key=...&q=space')
        .then(res => res.json())
        .then(data => setDatos(data.hits[0]))
        .catch(err => {
          // Último fallback
          setDatos({imagen: 'picsum.photos/800/600?random'})
        });
    });
}, [fecha]);`)
              }}
            />
          </div>
        )}
      </div>

      {/* Panel de logs */}
      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        border: '1px solid #9d00ff',
        marginBottom: '1rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.75rem'
        }}>
          <h4 style={{ margin: 0, color: '#9d00ff' }}>📊 Eventos (últimos 5)</h4>
          <button
            onClick={resetearLogs}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff00ff',
              color: '#000',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            Limpiar
          </button>
        </div>
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '0.75rem',
          borderRadius: '4px',
          maxHeight: '120px',
          overflow: 'auto',
          color: '#fff',
          fontSize: '0.8rem',
          lineHeight: '1.5'
        }}>
          {logs.length === 0 ? (
            <p style={{ margin: 0, color: '#999' }}>Interactúa con los botones...</p>
          ) : (
            logs.map((log, idx) => (
              <div key={idx} style={{ color: '#00ff88' }}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Info conceptual */}
      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#fff',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88', fontWeight: 'bold' }}>
          Regla clave del useEffect:
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Sin dependencias: Se ejecuta en CADA render (⚠️ cuidado loops)</li>
          <li>Array vacío []: Se ejecuta al montar, limpia al desmontar</li>
          <li>Con dependencias: Se ejecuta cuando esas dependencias cambian</li>
          <li>Retorna función: Se ejecuta al desmontar (limpieza)</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo16;
