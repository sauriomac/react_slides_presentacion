import React, { useState, useReducer, createContext, useContext } from 'react';
import { highlightCode } from '../../../utils/syntaxHighlight';

/**
 * Ejemplo 19 - Redux sin Redux
 * Demuestra: Context API + useReducer para replicar Redux sin dependencias
 */

// Crear contexto global
const GlobalContext = createContext();

// Reducer similar a Redux
function globalReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, counter: state.counter + 1 };
    case 'DECREMENT':
      return { ...state, counter: state.counter - 1 };
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.payload, done: false }]
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        )
      };
    case 'REMOVE_TODO':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload)
      };
    case 'RESET':
      return { counter: 0, todos: [] };
    default:
      return state;
  }
}

// Provider component - nivel superior del app
function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(globalReducer, {
    counter: 0,
    todos: []
  });

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
}

// Hook custom para usar el contexto
function useGlobalState() {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalState debe estar dentro de GlobalProvider');
  }
  return context;
}

// Componente 1: Contador
function CounterComponent() {
  const { state, dispatch } = useGlobalState();
  return (
    <div style={{
      backgroundColor: '#1e1e2e',
      padding: '1rem',
      borderRadius: '6px',
      border: '2px solid #00ff88',
      flex: 1
    }}>
      <h5 style={{ margin: '0 0 1rem 0', color: '#00ff88' }}>Contador</h5>
      <div style={{
        fontSize: '2rem',
        color: '#00ff88',
        fontWeight: 'bold',
        marginBottom: '1rem',
        textAlign: 'center'
      }}>
        {state.counter}
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.5rem'
      }}>
        <button
          onClick={() => dispatch({ type: 'DECREMENT' })}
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
          -1
        </button>
        <button
          onClick={() => dispatch({ type: 'INCREMENT' })}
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
          +1
        </button>
      </div>
    </div>
  );
}

// Componente 2: Gestor de TODOs
function TodoComponent() {
  const { state, dispatch } = useGlobalState();
  const [input, setInput] = useState('');

  function agregarTodo() {
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  }

  return (
    <div style={{
      backgroundColor: '#1e1e2e',
      padding: '1rem',
      borderRadius: '6px',
      border: '2px solid #ff00ff',
      flex: 1
    }}>
      <h5 style={{ margin: '0 0 1rem 0', color: '#ff00ff' }}>TODOs</h5>
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1rem'
      }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && agregarTodo()}
          placeholder="Nueva tarea..."
          style={{
            flex: 1,
            padding: '0.5rem',
            backgroundColor: '#2d2d44',
            border: '1px solid #ff00ff',
            color: '#fff',
            borderRadius: '4px'
          }}
        />
        <button
          onClick={agregarTodo}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#ff00ff',
            color: '#000',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Agregar
        </button>
      </div>

      <div style={{
        maxHeight: '150px',
        overflowY: 'auto'
      }}>
        {state.todos.length === 0 ? (
          <p style={{ margin: 0, color: '#999' }}>Sin tareas</p>
        ) : (
          state.todos.map(todo => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                gap: '0.5rem',
                padding: '0.5rem',
                backgroundColor: '#2d2d44',
                borderRadius: '4px',
                marginBottom: '0.5rem',
                alignItems: 'center'
              }}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                style={{
                  cursor: 'pointer',
                  width: '18px',
                  height: '18px'
                }}
              />
              <span style={{
                flex: 1,
                color: todo.done ? '#999' : '#fff',
                textDecoration: todo.done ? 'line-through' : 'none'
              }}>
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}
                style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#ff6666',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '3px',
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Ejemplo19() {
  const [vistaActiva, setVistaActiva] = useState('demo');

  const alternativas = [
    {
      id: 'demo',
      titulo: 'Demo Funcional',
      icono: '🎯'
    },
    {
      id: 'codigo',
      titulo: 'Código Implementación',
      icono: '💻'
    },
    {
      id: 'patron',
      titulo: 'Pattern vs Redux',
      icono: '📊'
    },
    {
      id: 'ventajas',
      titulo: 'Ventajas / Desventajas',
      icono: '⚖️'
    }
  ];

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
        Demuestra: Redux sin Redux (Context API + useReducer)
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
              backgroundColor: vistaActiva === v.id ? '#00ffff' : '#2d2d44',
              color: vistaActiva === v.id ? '#000' : '#fff',
              border: '1px solid #00ffff',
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

      {/* Demo Funcional */}
      {vistaActiva === 'demo' && (
        <GlobalProvider>
          <div style={{
            backgroundColor: '#2d2d44',
            padding: '1.5rem',
            borderRadius: '6px',
            border: '1px solid #00ffff',
            marginBottom: '1.5rem'
          }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#00ffff', textAlign: 'center' }}>
              Componentes compartiendo estado GLOBAL sin props
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <CounterComponent />
              <TodoComponent />
            </div>

            <p style={{
              margin: 0,
              padding: '1rem',
              backgroundColor: '#1e1e2e',
              borderRadius: '6px',
              border: '1px solid #00ffff',
              color: '#fff',
              fontSize: '0.9rem',
              lineHeight: '1.5'
            }}>
              <span style={{ color: '#00ffff' }}>✓ Sin props drilling:</span> Ambos componentes acceden al mismo estado global.
              Cambios en uno se ven al instante en el otro.
              <br /><br />
              <span style={{ color: '#00ffff' }}>✓ Una única fuente de verdad:</span> Todo el estado en el reducer.
            </p>
          </div>
        </GlobalProvider>
      )}

      {/* Código */}
      {vistaActiva === 'codigo' && (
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
            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontWeight: 'bold' }}>
                1. Crear Contexto + Reducer
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #00ffff',
                overflow: 'auto',
                color: '#00ffff',
                fontSize: '0.75rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`const GlobalContext = createContext()

function globalReducer(state, action) {
  switch(action.type) {
    case 'INCREMENT':
      return { ...state, counter: state.counter + 1 }
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, {...}]
      }
    default:
      return state
  }
}`)
                }}
              />
            </div>

            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontWeight: 'bold' }}>
                2. Crear Provider Component
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #00ffff',
                overflow: 'auto',
                color: '#00ffff',
                fontSize: '0.75rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(
    globalReducer,
    { counter: 0, todos: [] }
  )

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  )
}`)
                }}
              />
            </div>

            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontWeight: 'bold' }}>
                3. Custom Hook para consumir
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #00ffff',
                overflow: 'auto',
                color: '#00ffff',
                fontSize: '0.75rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`function useGlobalState() {
  const context = useContext(GlobalContext)
  if (!context) {
    throw new Error(
      'useGlobalState debe estar dentro de GlobalProvider'
    )
  }
  return context
}`)
                }}
              />
            </div>

            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontWeight: 'bold' }}>
                4. Usar en componentes
              </p>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #00ffff',
                overflow: 'auto',
                color: '#00ffff',
                fontSize: '0.75rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`// En App.js
<GlobalProvider>
  <ComponenteA />
  <ComponenteB />
</GlobalProvider>

// En cualquier componente
function ComponenteA() {
  const { state, dispatch } = useGlobalState()
  
  return (
    <button onClick={() => 
      dispatch({ type: 'INCREMENT' })
    }>
      {state.counter}
    </button>
  )
}`)
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pattern vs Redux */}
      {vistaActiva === 'patron' && (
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
            <div>
              <h4 style={{ margin: '0 0 1rem 0', color: '#ff00ff' }}>Redux Pattern</h4>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid #ff00ff',
                overflow: 'auto',
                color: '#ff00ff',
                fontSize: '0.8rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`// Redux flujo
View → Action Creator → Dispatch
  ↓
Store → Reducer → (state, action)
  ↓
Nuevo State
  ↓
View se suscribe y actualiza

Herramientas:
- createStore()
- combinReducers()
- Middleware (thunk, saga)
- Redux DevTools
- Selector pattern`)
                }}
              />
            </div>

            <div>
              <h4 style={{ margin: '0 0 1rem 0', color: '#00ffff' }}>Context + useReducer Pattern</h4>
              <pre style={{
                backgroundColor: '#1e1e2e',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid #00ffff',
                overflow: 'auto',
                color: '#00ffff',
                fontSize: '0.8rem',
                margin: 0
              }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(`// Context API + useReducer flujo
useGlobalState() → action
  ↓
dispatch → Reducer → (state, action)
  ↓
Nuevo State en Context
  ↓
useContext() actualiza automático

Incluido en React:
- useReducer()
- createContext()
- useContext()
- Sin boilerplate
- Sin DevTools nativa`)
                }}
              />
            </div>
          </div>

          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#1e1e2e',
            borderRadius: '6px',
            border: '1px solid #00ffff',
            color: '#fff'
          }}>
            <p style={{ margin: 0, lineHeight: '1.6' }}>
              <span style={{ color: '#00ffff' }}>Equivalencia:</span> Context API + useReducer es
              <span style={{ color: '#00ff88' }}> prácticamente el Redux Pattern</span>, pero
              <span style={{ color: '#ff00ff' }}> sin dependencias externas</span> y
              <span style={{ color: '#ffaa00' }}> sin DevTools</span>.
            </p>
          </div>
        </div>
      )}

      {/* Ventajas / Desventajas */}
      {vistaActiva === 'ventajas' && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #00ffff'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '6px',
              border: '2px solid #00ff88'
            }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#00ff88' }}>✓ Ventajas</h5>
              <ul style={{
                margin: 0,
                paddingLeft: '1.5rem',
                color: '#fff',
                lineHeight: '1.8'
              }}>
                <li>Nativo de React (sin dependencias)</li>
                <li>Menos boilerplate que Redux</li>
                <li>Curva aprendizaje suave</li>
                <li>Perfecto para apps medianas</li>
                <li>Fácil de debuggear</li>
                <li>Props drilling eliminado</li>
                <li>Reducer es función pura (testeable)</li>
              </ul>
            </div>

            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '6px',
              border: '2px solid #ff6666'
            }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#ff6666' }}>✗ Desventajas</h5>
              <ul style={{
                margin: 0,
                paddingLeft: '1.5rem',
                color: '#fff',
                lineHeight: '1.8'
              }}>
                <li>Sin DevTools avanzados</li>
                <li>Sin middleware integrado</li>
                <li>Re-renders innecesarios posibles</li>
                <li>Sin selector memoization</li>
                <li>Performance limitado en apps GRANDES</li>
                <li>Sin time-travel debugging</li>
                <li>Comunidad más pequeña</li>
              </ul>
            </div>
          </div>

          {/* Comparativa */}
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            color: '#fff',
            fontSize: '0.85rem'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #00ffff' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#00ffff' }}>Característica</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#00ffff' }}>Redux</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', color: '#00ffff' }}>Context + useReducer</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Instalación</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>npm install</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Nativa</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Líneas de código</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>200+</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>50-100</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>DevTools</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Excelentes</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Básicas</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Middleware</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Sí</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>No</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #666' }}>
                <td style={{ padding: '0.75rem' }}>Performance</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Optimizado</td>
                <td style={{ padding: '0.75rem', color: '#ffaa00' }}>Bueno</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem' }}>Para apps</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Grandes</td>
                <td style={{ padding: '0.75rem', color: '#00ff88' }}>Pequeñas/Medianas</td>
              </tr>
            </tbody>
          </table>

          <p style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#1e1e2e',
            borderRadius: '6px',
            border: '1px solid #00ffff',
            color: '#fff',
            lineHeight: '1.6',
            margin: '1.5rem 0 0 0'
          }}>
            <span style={{ color: '#00ffff' }}>Decisión práctica:</span> Empieza con Context + useReducer.
            Si la app crece y necesitas DevTools o middleware, migra a Redux o usa Zustand.
          </p>
        </div>
      )}

      {/* Concepto clave */}
      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        backgroundColor: '#1e1e2e',
        borderRadius: '6px',
        border: '2px solid #00ffff',
        color: '#00ffff'
      }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>
          🔑 Concepto Clave: Context API + useReducer es
          <span style={{ color: '#00ff88' }}> el Redux Pattern nativo de React</span>.
          Perfecta para apps medianas sin boilerplate de Redux.
        </p>
      </div>
    </div>
  );
}

export default Ejemplo19;
