import React, { useState, useReducer } from 'react';
import { highlightCode } from '../../../utils/syntaxHighlight';

/**
 * Ejemplo 18 - Redux vs React Puro
 * Demuestra: Redux vs Context API / useState para estado global
 */

// Simulamos Redux con useReducer
const reduxReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;
    case 'DECREMENT':
      return state - 1;
    case 'RESET':
      return 0;
    case 'ADD':
      return state + (action.payload || 1);
    default:
      return state;
  }
};

function Ejemplo18() {
  const [vistaActiva, setVistaActiva] = useState('comparacion');
  const [reduxLogs, setReduxLogs] = useState([]);

  // Redux con useReducer
  const [reduxState, dispatch] = useReducer(reduxReducer, 0);

  // React Puro con useState
  const [reactState, setReactState] = useState(0);

  function agregarReduxLog(accion) {
    setReduxLogs(prev => [
      ...prev.slice(-4),
      `[${new Date().toLocaleTimeString()}] ${accion}`
    ]);
  }

  function reduxIncrement() {
    dispatch({ type: 'INCREMENT' });
    agregarReduxLog('dispatch({type: "INCREMENT"})');
  }

  function reduxDecrement() {
    dispatch({ type: 'DECREMENT' });
    agregarReduxLog('dispatch({type: "DECREMENT"})');
  }

  function reduxReset() {
    dispatch({ type: 'RESET' });
    agregarReduxLog('dispatch({type: "RESET"})');
  }

  function reduxAdd(valor) {
    dispatch({ type: 'ADD', payload: valor });
    agregarReduxLog(`dispatch({type: "ADD", payload: ${valor}})`);
  }

  const alternativas = [
    {
      id: 'comparacion',
      titulo: 'Comparacion lado a lado',
      icono: '⚖️'
    },
    {
      id: 'redux-puro',
      titulo: 'Redux (Pattern)',
      icono: '🔴'
    },
    {
      id: 'react-puro',
      titulo: 'React Puro',
      icono: '⚛️'
    },
    {
      id: 'cuando-usar',
      titulo: 'Cuando usar cada uno',
      icono: '🤔'
    }
  ];

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #ff00ff',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#ff00ff' }}>
        Demuestra: Redux vs React Puro - Estado Global
      </h3>

      {/* Selector de vistas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}>
        {alternativas.map(v => (
          <button
            key={v.id}
            onClick={() => setVistaActiva(v.id)}
            style={{
              padding: '0.75rem',
              backgroundColor: vistaActiva === v.id ? '#ff00ff' : '#2d2d44',
              color: vistaActiva === v.id ? '#000' : '#fff',
              border: '1px solid #ff00ff',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
          >
            {v.icono} {v.titulo}
          </button>
        ))}
      </div>

      {/* Comparacion lado a lado */}
      {vistaActiva === 'comparacion' && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #ff00ff',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            {/* Redux */}
            <div>
              <h4 style={{ margin: '0 0 1rem 0', color: '#ff00ff', textAlign: 'center' }}>
                Redux (Pattern)
              </h4>
              <div style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '2px solid #ff00ff',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  margin: '1rem 0',
                  color: '#ff00ff',
                  fontWeight: 'bold'
                }}>
                  {reduxState}
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  <button
                    onClick={reduxDecrement}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#9d00ff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    -1
                  </button>
                  <button
                    onClick={reduxIncrement}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#9d00ff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    +1
                  </button>
                  <button
                    onClick={() => reduxAdd(5)}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#00ff88',
                      color: '#000',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    +5
                  </button>
                  <button
                    onClick={reduxReset}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#ff6666',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* React Puro */}
            <div>
              <h4 style={{ margin: '0 0 1rem 0', color: '#00ff88', textAlign: 'center' }}>
                React Puro
              </h4>
              <div style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '2px solid #00ff88',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  margin: '1rem 0',
                  color: '#00ff88',
                  fontWeight: 'bold'
                }}>
                  {reactState}
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  <button
                    onClick={() => setReactState(s => s - 1)}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#9d00ff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    -1
                  </button>
                  <button
                    onClick={() => setReactState(s => s + 1)}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#9d00ff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    +1
                  </button>
                  <button
                    onClick={() => setReactState(s => s + 5)}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#00ff88',
                      color: '#000',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    +5
                  </button>
                  <button
                    onClick={() => setReactState(0)}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#ff6666',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Logs de Redux */}
          <div style={{
            backgroundColor: '#1e1e2e',
            padding: '1rem',
            borderRadius: '6px',
            border: '1px solid #ff00ff'
          }}>
            <h5 style={{ margin: '0 0 0.75rem 0', color: '#ff00ff' }}>
              Flujo de Redux (Acciones Despachadas):
            </h5>
            <div style={{
              backgroundColor: '#2d2d44',
              padding: '0.75rem',
              borderRadius: '4px',
              maxHeight: '120px',
              overflow: 'auto',
              fontSize: '0.8rem',
              lineHeight: '1.5',
              color: '#ff00ff'
            }}>
              {reduxLogs.length === 0 ? (
                <p style={{ margin: 0, color: '#999' }}>Haz clic en botones de Redux...</p>
              ) : (
                reduxLogs.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Redux Puro */}
      {vistaActiva === 'redux-puro' && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #ff00ff'
        }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#ff00ff' }}>
            Redux Pattern: Acciones → Reducer → Estado
          </h4>
          <pre style={{
            backgroundColor: '#1e1e2e',
            padding: '1rem',
            borderRadius: '6px',
            border: '1px solid #ff00ff',
            overflow: 'auto',
            color: '#ff00ff',
            fontSize: '0.85rem',
            margin: 0
          }}
            dangerouslySetInnerHTML={{
              __html: highlightCode(`// 1. ACTIONS - Describen qué ocurrió
const INCREMENT = { type: 'INCREMENT' }
const DECREMENT = { type: 'DECREMENT' }
const ADD = { type: 'ADD', payload: 5 }

// 2. REDUCER - Pura función que calcula nuevo estado
function reducer(state, action) {
  switch(action.type) {
    case 'INCREMENT': return state + 1
    case 'DECREMENT': return state - 1
    case 'ADD': return state + action.payload
    default: return state
  }
}

// 3. STORE - Estado global
let store = 0

// 4. DISPATCH - Envías acciones
dispatch(INCREMENT) // store = 1
dispatch(ADD) // store = 6

// 5. SUBSCRIBE - Escuchas cambios
subscribe(() => console.log('Store:', store))`)
            }}
          />
        </div>
      )}

      {/* React Puro */}
      {vistaActiva === 'react-puro' && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #00ff88'
        }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#00ff88' }}>
            React Puro: useState o Lifting State
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88', fontWeight: 'bold' }}>
                Opción 1: useState Simple
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid #00ff88',
                overflow: 'auto',
                color: '#00ff88',
                fontSize: '0.8rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        +1
      </button>
      <Componente valor={count} />
    </>
  )
}

// Componente hijo recibe el valor
function Componente({ valor }) {
  return <p>{valor}</p>
}`)
                }}
              />
            </div>
            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88', fontWeight: 'bold' }}>
                Opción 2: Context API
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid #00ff88',
                overflow: 'auto',
                color: '#00ff88',
                fontSize: '0.8rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`// 1. Crear contexto
const CounterContext = createContext()

// 2. Provider (nivel superior)
<CounterContext.Provider value={{count, setCount}}>
  <App />
</CounterContext.Provider>

// 3. Consumir desde cualquier lugar
function Componente() {
  const { count, setCount } = useContext(CounterContext)
  return <button onClick={() => setCount(c => c + 1)}>
    {count}
  </button>
}`)
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Cuando usar */}
      {vistaActiva === 'cuando-usar' && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #00ffff'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem'
          }}>
            {/* Redux */}
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '6px',
              border: '2px solid #ff00ff'
            }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#ff00ff' }}>
                Redux - Usa si:
              </h5>
              <ul style={{
                margin: 0,
                paddingLeft: '1.5rem',
                color: '#fff',
                lineHeight: '1.8'
              }}>
                <li>App GRANDE con estado complejo</li>
                <li>Necesitas DevTools y Time Travel</li>
                <li>Equipo acostumbrado a Redux</li>
                <li>Lógica de negocio compeja</li>
                <li>Testing predecible</li>
              </ul>
            </div>

            {/* React Puro */}
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '6px',
              border: '2px solid #00ff88'
            }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#00ff88' }}>
                React Puro - Usa si:
              </h5>
              <ul style={{
                margin: 0,
                paddingLeft: '1.5rem',
                color: '#fff',
                lineHeight: '1.8'
              }}>
                <li>App PEQUEÑA o mediana</li>
                <li>Estado simple/local</li>
                <li>Menos boilerplate preferible</li>
                <li>Curva aprendizaje baja</li>
                <li>Prototipado rápido</li>
              </ul>
            </div>
          </div>

          {/* Comparacion resumida */}
          <table style={{
            width: '100%',
            marginTop: '1.5rem',
            borderCollapse: 'collapse',
            color: '#fff',
            fontSize: '0.9rem'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ff00ff' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#ff00ff' }}>Aspecto</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#ff00ff' }}>Redux</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#00ff88' }}>React Puro</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Complejidad</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Alta</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Baja</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Boilerplate</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Mucho</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Poco</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Testing</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Fácil (puras funciones)</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Más difícil</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>DevTools</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Excelentes</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Limitadas</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem' }}>Apps</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Grandes/Complejas</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Pequeñas/Medianas</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Info */}
      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#fff',
        marginTop: '1.5rem',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontWeight: 'bold' }}>
          Modernamente:
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#fff' }}>
          <li>Zustand: Redux simple y moderno</li>
          <li>TanStack Query: Para datos remotos</li>
          <li>Jotai: Atoms / estado atómico</li>
          <li>React Router: También maneja estado</li>
          <li>React 19: Actions nativas</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo18;
