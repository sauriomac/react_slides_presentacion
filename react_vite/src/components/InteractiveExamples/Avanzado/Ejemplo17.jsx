import React, { useState } from 'react';
import { highlightCode } from '../../../utils/syntaxHighlight';

/**
 * Ejemplo 17 - Mutadores de Estado
 * Demuestra: Patrones correctos e incorrectos de actualización inmutable
 */

function Ejemplo17() {
  const [vistaActiva, setVistaActiva] = useState('objeto-simple');
  const [logs, setLogs] = useState([]);

  // Estados para demostración
  const [contador, setContador] = useState(0);
  const [usuario, setUsuario] = useState({ nombre: 'Juan', edad: 28, email: 'juan@ejemplo.com' });
  const [items, setItems] = useState([
    { id: 1, nombre: 'Item 1', completado: false },
    { id: 2, nombre: 'Item 2', completado: true },
    { id: 3, nombre: 'Item 3', completado: false }
  ]);
  const [anidado, setAnidado] = useState({
    usuario: { nombre: 'Ana', direccion: { ciudad: 'Madrid', cp: '28001' } },
    permisos: ['read', 'write']
  });

  function agregarLog(accion, correcto) {
    setLogs(prev => [
      ...prev.slice(-4),
      { accion, correcto, timestamp: new Date().toLocaleTimeString() }
    ]);
  }

  // Demostraciones
  const actualizacionesObjeto = {
    incorrecto: () => {
      // INCORRECTO: mutar directamente
      usuario.nombre = 'Pedro';
      setUsuario(usuario);
      agregarLog('INCORRECTO: Mutación directa - No detecta cambios', false);
    },
    correcto: () => {
      setUsuario(prev => ({ ...prev, nombre: 'Pedro' }));
      agregarLog('CORRECTO: Spread operator - Crea nueva referencia', true);
    }
  };

  const actualizacionesArray = {
    incorrecto: () => {
      items.push({ id: 4, nombre: 'Item 4', completado: false });
      setItems(items);
      agregarLog('INCORRECTO: Array.push() - Muta original', false);
    },
    correcto: () => {
      setItems(prev => [...prev, { id: prev.length + 1, nombre: `Item ${prev.length + 1}`, completado: false }]);
      agregarLog('CORRECTO: [...prev, nuevoItem] - Nueva referencia', true);
    }
  };

  const actualizacionesAnidado = {
    incorrecto: () => {
      anidado.usuario.nombre = 'Luis';
      setAnidado(anidado);
      agregarLog('INCORRECTO: Mutación anidada - No se actualiza', false);
    },
    correcto: () => {
      setAnidado(prev => ({
        ...prev,
        usuario: { ...prev.usuario, nombre: 'Luis' }
      }));
      agregarLog('CORRECTO: Spread anidado - Actualiza correctamente', true);
    }
  };

  const alternativasState = [
    {
      id: 'objeto-simple',
      titulo: 'Objeto Simple',
      codigoIncorrecto: `// ❌ INCORRECTO
const usuario = { nombre: 'Juan', edad: 28 }
usuario.nombre = 'Pedro'
setUsuario(usuario) // ⚠️ No detecta cambios`,
      codigoCorrect: `// ✅ CORRECTO
setUsuario(prev => ({
  ...prev,
  nombre: 'Pedro'
}))`,
      demo: actualizacionesObjeto,
      estado: usuario,
      estadoDisplay: JSON.stringify(usuario, null, 2)
    },
    {
      id: 'array-items',
      titulo: 'Array de Items',
      codigoIncorrecto: `// ❌ INCORRECTO
const items = [...estado]
items.push(nuevoItem)
setItems(items) // Muta referencias`,
      codigoCorrect: `// ✅ CORRECTO
setItems(prev => [...prev, nuevoItem])
// O con filter/map para modificar
setItems(prev => 
  prev.map(item => 
    item.id === 2 ? {...item, completado: true} : item
  )
)`,
      demo: actualizacionesArray,
      estado: items,
      estadoDisplay: JSON.stringify(items, null, 2)
    },
    {
      id: 'array-modificar',
      titulo: 'Modificar Item en Array',
      codigoIncorrecto: `// ❌ INCORRECTO
items[0].completado = true
setItems(items)`,
      codigoCorrect: `// ✅ CORRECTO
setItems(prev => prev.map((item, i) =>
  i === 0 ? {...item, completado: !item.completado} : item
))`,
      demo: {
        incorrecto: () => {
          items[0].completado = !items[0].completado;
          setItems(items);
          agregarLog('INCORRECTO: items[0].prop = value', false);
        },
        correcto: () => {
          setItems(prev => prev.map((item, i) =>
            i === 0 ? { ...item, completado: !item.completado } : item
          ));
          agregarLog('CORRECTO: prev.map() con spread', true);
        }
      },
      estado: items,
      estadoDisplay: JSON.stringify(items, null, 2)
    },
    {
      id: 'estado-anidado',
      titulo: 'Estado Anidado Profundo',
      codigoIncorrecto: `// ❌ INCORRECTO
anidado.usuario.nombre = 'Luis'
setAnidado(anidado)

// Sigue siendo incorrecto
const copy = {...anidado}
copy.usuario.nombre = 'Luis' // Shallow copy`,
      codigoCorrect: `// ✅ CORRECTO
setAnidado(prev => ({
  ...prev,
  usuario: {
    ...prev.usuario,
    nombre: 'Luis'
  }
}))

// O para address:
setAnidado(prev => ({
  ...prev,
  usuario: {
    ...prev.usuario,
    direccion: {
      ...prev.usuario.direccion,
      ciudad: 'Barcelona'
    }
  }
}))`,
      demo: actualizacionesAnidado,
      estado: anidado,
      estadoDisplay: JSON.stringify(anidado, null, 2)
    },
    {
      id: 'operadores-utiles',
      titulo: 'Operadores Utiles',
      codigoIncorrecto: `// Metodos que MUTAN (evitar):
arr.push(item)
arr.splice(0, 1)
arr.pop()
obj.prop = value`,
      codigoCorrect: `// Metodos que NO mutan (usar):
[...arr, item]
arr.filter((_, i) => i !== 0)
arr.slice(0, -1)
{...obj, prop: value}
[...arr].reverse() // copia luego invierte`,
      demo: null,
      estado: null,
      estadoDisplay: null
    }
  ];

  const vistaActual = alternativasState.find(v => v.id === vistaActiva);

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
        Demuestra: Mutadores de Estado - Patrones Inmutables
      </h3>

      {/* Selector de vistas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}>
        {alternativasState.map(v => (
          <button
            key={v.id}
            onClick={() => {
              setVistaActiva(v.id);
              setLogs([]);
            }}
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
            {v.titulo}
          </button>
        ))}
      </div>

      {vistaActual && (
        <div style={{
          backgroundColor: '#2d2d44',
          padding: '1.5rem',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          border: '1px solid #ff00ff'
        }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#ff00ff' }}>
            {vistaActual.titulo}
          </h4>

          {/* Comparación de código */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            {/* Incorrecto */}
            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#ff6666', fontWeight: 'bold' }}>
                ❌ INCORRECTO
              </p>
              <pre
                style={{
                  backgroundColor: '#1e1e2e',
                  padding: '1rem',
                  borderRadius: '4px',
                  border: '1px solid #ff6666',
                  margin: 0,
                  color: '#ff6666',
                  fontSize: '0.8rem',
                  overflow: 'auto',
                  maxHeight: '200px'
                }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(vistaActual.codigoIncorrecto)
                }}
              />
            </div>

            {/* Correcto */}
            <div>
              <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88', fontWeight: 'bold' }}>
                ✅ CORRECTO
              </p>
              <pre
                style={{
                  backgroundColor: '#1e1e2e',
                  padding: '1rem',
                  borderRadius: '4px',
                  border: '1px solid #00ff88',
                  margin: 0,
                  color: '#00ff88',
                  fontSize: '0.8rem',
                  overflow: 'auto',
                  maxHeight: '200px'
                }}
                dangerouslySetInnerHTML={{
                  __html: highlightCode(vistaActual.codigoCorrect)
                }}
              />
            </div>
          </div>

          {/* Demostración interactiva */}
          {vistaActual.demo && (
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1.5rem',
              borderRadius: '6px',
              border: '1px solid #00ffff',
              marginBottom: '1.5rem'
            }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#00ffff' }}>
                Demostración Interactiva:
              </h5>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <button
                  onClick={vistaActual.demo.incorrecto}
                  style={{
                    padding: '0.75rem',
                    backgroundColor: '#ff6666',
                    color: '#000',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Probar Incorrecto
                </button>
                <button
                  onClick={vistaActual.demo.correcto}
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
                  Probar Correcto
                </button>
              </div>

              {/* Estado actual */}
              {vistaActual.estadoDisplay && (
                <div style={{
                  backgroundColor: '#2d2d44',
                  padding: '1rem',
                  borderRadius: '4px',
                  border: '1px solid #00ffff'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', color: '#00ffff', fontSize: '0.9rem' }}>
                    Estado actual:
                  </p>
                  <pre style={{
                    margin: 0,
                    color: '#00ff88',
                    fontSize: '0.75rem',
                    overflow: 'auto',
                    maxHeight: '150px'
                  }}>
                    {vistaActual.estadoDisplay}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Logs */}
          {vistaActual.demo && (
            <div style={{
              backgroundColor: '#1e1e2e',
              padding: '1rem',
              borderRadius: '6px',
              border: '1px solid #9d00ff'
            }}>
              <h5 style={{ margin: '0 0 0.75rem 0', color: '#9d00ff' }}>
                Eventos (últimos 5):
              </h5>
              <div style={{
                backgroundColor: '#2d2d44',
                padding: '0.75rem',
                borderRadius: '4px',
                maxHeight: '100px',
                overflow: 'auto',
                fontSize: '0.8rem',
                lineHeight: '1.4'
              }}>
                {logs.length === 0 ? (
                  <p style={{ margin: 0, color: '#999' }}>Prueba los botones...</p>
                ) : (
                  logs.map((log, idx) => (
                    <div key={idx} style={{
                      color: log.correcto ? '#00ff88' : '#ff6666',
                      marginBottom: idx < logs.length - 1 ? '0.25rem' : 0
                    }}>
                      [{log.timestamp}] {log.accion}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Info conceptual */}
      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#fff',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', color: '#ff00ff', fontWeight: 'bold' }}>
          Por que inmutabilidad?
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#fff' }}>
          <li>React detecta cambios comparando referencias, no contenido</li>
          <li>Mutaciones directas no crean nuevas referencias, sin re-render</li>
          <li>Spread operator (...) crea nueva referencia inmediatamente</li>
          <li>Para anidados, necesitas spread en cada nivel</li>
          <li>map/filter/slice crean nuevos arrays (no mutan)</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo17;
