import React, { useState } from 'react';
import '../../../styles/examples.css';

/**
 * Ejemplo 21 - Herramientas Necesarias
 * Demuestra: Herramientas y versiones recomendadas
 */

function Ejemplo21() {
  const tools = [
    { name: 'Node.js', required: true, version: '18.x o superior', command: 'node --version' },
    { name: 'npm', required: true, version: '9.x o superior', command: 'npm --version' },
    { name: 'VS Code', required: true, version: 'Última', command: 'https://code.visualstudio.com' },
    { name: 'Git', required: true, version: 'Cualquiera', command: 'git --version' },
    { name: 'Navegador Dev Tools', required: true, version: 'Chrome/Firefox', command: 'F12' }
  ];

  const [expandedTool, setExpandedTool] = useState(0);

  return (
    <div className="example-container example-container-green">
      <h3 className="example-title color-text-green">
        Demuestra: Herramientas Necesarias
      </h3>

      <div className="selector-grid selector-grid-1col">
        {tools.map((tool, idx) => (
          <div 
            key={idx} 
            className="tool-item"
            style={{
              borderColor: expandedTool === idx ? '#00ff88' : '#444'
            }}
            onClick={() => setExpandedTool(expandedTool === idx ? -1 : idx)}
          >
            <div className="tool-header">
              <div>
                <span className="tool-status color-text-green">
                  {tool.required ? '✓' : '○'} {tool.name}
                </span>
                <span className="tool-version">
                  v{tool.version}
                </span>
              </div>
              <span className="color-text-green">
                {expandedTool === idx ? '▼' : '▶'}
              </span>
            </div>

            {expandedTool === idx && (
              <div className="tool-detail">
                <p className="tool-label color-text-green">Comando:</p>
                <code className="tool-command">
                  {tool.command}
                </code>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="tool-info color-text-green">
        <p className="tool-info-label">
          ✓ = Requerido | ○ = Opcional
        </p>
        <p className="tool-info-text">
          Asegúrate de tener instaladas todas las herramientas requeridas antes de empezar.
        </p>
      </div>
    </div>
  );
}

export default Ejemplo21;
