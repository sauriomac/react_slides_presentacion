import React, { useState } from 'react';

/**
 * Ejemplo 4 - ¿Qué es una Librería?
 * Demuestra: Funciones flecha, operaciones ES6+, async/await
 */
function Ejemplo4() {
  const [numero1, setNumero1] = useState(5);
  const [numero2, setNumero2] = useState(3);
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  // Función flecha simple - suma
  const sumar = (a, b) => a + b;

  // Función flecha con operaciones ES6+
  const restar = (a, b) => a - b;
  const multiplicar = (a, b) => a * b;
  const dividir = (a, b) => (b !== 0 ? a / b : 'Infinito');

  // Función async/await simulando una API
  const fetchOperacion = async (operacion) => {
    setCargando(true);
    setResultado(null);
    
    try {
      // Simulamos una llamada API con delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let res;
      switch (operacion) {
        case 'suma':
          res = sumar(numero1, numero2);
          break;
        case 'resta':
          res = restar(numero1, numero2);
          break;
        case 'multiplicacion':
          res = multiplicar(numero1, numero2);
          break;
        case 'division':
          res = dividir(numero1, numero2);
          break;
        default:
          res = 0;
      }
      
      setResultado(res);
    } catch (error) {
      console.error('Error:', error);
      setResultado('Error');
    } finally {
      setCargando(false);
    }
  };

  // Destructuring de valores
  const [n1Str, n2Str] = [String(numero1), String(numero2)];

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
        Demuestra: Arrow Functions, Destructuring, Async/Await
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <label style={{ color: '#ff00ff', fontWeight: 'bold' }}>Número 1:</label>
          <input
            type="number"
            value={numero1}
            onChange={(e) => setNumero1(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '0.5rem',
              marginTop: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ff00ff',
              backgroundColor: '#1e1e2e',
              color: '#ff00ff',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div>
          <label style={{ color: '#00ff88', fontWeight: 'bold' }}>Número 2:</label>
          <input
            type="number"
            value={numero2}
            onChange={(e) => setNumero2(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '0.5rem',
              marginTop: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #00ff88',
              backgroundColor: '#1e1e2e',
              color: '#00ff88',
              fontFamily: 'monospace',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}>
        <button
          onClick={() => fetchOperacion('suma')}
          disabled={cargando}
          style={{
            padding: '0.75rem',
            backgroundColor: '#ffaa00',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer',
            opacity: cargando ? 0.6 : 1,
            fontSize: '0.9rem'
          }}
        >
          Suma
        </button>
        <button
          onClick={() => fetchOperacion('resta')}
          disabled={cargando}
          style={{
            padding: '0.75rem',
            backgroundColor: '#9d00ff',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer',
            opacity: cargando ? 0.6 : 1,
            fontSize: '0.9rem'
          }}
        >
          Resta
        </button>
        <button
          onClick={() => fetchOperacion('multiplicacion')}
          disabled={cargando}
          style={{
            padding: '0.75rem',
            backgroundColor: '#00ffff',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer',
            opacity: cargando ? 0.6 : 1,
            fontSize: '0.9rem'
          }}
        >
          Multiplicación
        </button>
        <button
          onClick={() => fetchOperacion('division')}
          disabled={cargando}
          style={{
            padding: '0.75rem',
            backgroundColor: '#00ff88',
            color: '#1e1e2e',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer',
            opacity: cargando ? 0.6 : 1,
            fontSize: '0.9rem'
          }}
        >
          División
        </button>
      </div>

      {cargando && (
        <div style={{
          textAlign: 'center',
          color: '#ffaa00',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          Procesando...
        </div>
      )}

      {resultado !== null && !cargando && (
        <div style={{
          backgroundColor: '#1e1e2e',
          padding: '1.5rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          border: '2px solid #ffaa00',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: '#aaa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            {n1Str} • Operación • {n2Str}
          </p>
          <p style={{ margin: 0, fontSize: '2rem', color: '#ffaa00', fontWeight: 'bold' }}>
            = {resultado}
          </p>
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
          Conceptos JavaScript (ES6+):
        </p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: '#fff' }}>
          <li><strong>Arrow Functions</strong> - {'const sumar = (a, b) => a + b'}</li>
          <li><strong>Destructuring</strong> - {'const [n1, n2] = [valor1, valor2]'}</li>
          <li><strong>Async/Await</strong> - Simulamos una API call con delay</li>
          <li><strong>Number()</strong> - Conversión de tipo con operador unario</li>
          <li>Los botones se deshabilitan mientras se procesa (async)</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo4;
