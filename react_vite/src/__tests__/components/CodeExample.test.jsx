import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import CodeExample from '../../components/CodeExample';

// Mock de la función highlightCode
vi.mock('../../utils/syntaxHighlight', () => ({
  highlightCode: (code) => `<span class="highlighted">${code}</span>`,
}));

describe('CodeExample Component', () => {
  it('debe retornar null cuando no hay codeExample', () => {
    const { container } = render(<CodeExample codeExample={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('debe retornar null cuando codeExample es undefined', () => {
    const { container } = render(<CodeExample codeExample={undefined} />);
    expect(container.firstChild).toBeNull();
  });

  it('debe renderizar código cuando codeExample está presente', () => {
    const code = 'const x = 1;';
    render(<CodeExample codeExample={code} />);
    
    expect(screen.getByText('Código:')).toBeInTheDocument();
  });

  it('debe mostrar el título "Código:"', () => {
    render(<CodeExample codeExample="const y = 2;" />);
    
    const title = screen.getByText('Código:');
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('STRONG');
  });

  it('debe renderizar bloque pre con clase hljs', () => {
    render(<CodeExample codeExample="console.log('hello');" />);
    
    const preElement = screen.getByRole('code').closest('pre');
    expect(preElement).toHaveClass('hljs');
  });

  it('debe procesar el código mediante highlightCode', () => {
    render(<CodeExample codeExample="const z = 3;" />);
    
    const codeElement = screen.getByRole('code');
    expect(codeElement).toHaveClass('language-javascript');
  });

  it('debe manejar código con múltiples líneas', () => {
    const multilineCode = `function hello() {
  console.log('Hello');
}`;
    render(<CodeExample codeExample={multilineCode} />);
    
    expect(screen.getByText('Código:')).toBeInTheDocument();
  });
});
