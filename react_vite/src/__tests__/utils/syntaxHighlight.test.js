import { describe, it, expect } from 'vitest';
import { highlightCode } from '../../utils/syntaxHighlight';

describe('syntaxHighlight Utility', () => {
  it('debe exportar la función highlightCode', () => {
    expect(typeof highlightCode).toBe('function');
  });

  it('debe retornar un string', () => {
    const result = highlightCode('const x = 1;');
    expect(typeof result).toBe('string');
  });

  it('debe procesar código JavaScript simple', () => {
    const code = 'const x = 1;';
    const result = highlightCode(code);
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  it('debe manejar código vacío', () => {
    const result = highlightCode('');
    expect(typeof result).toBe('string');
  });

  it('debe procesar código con múltiples líneas', () => {
    const code = `function hello() {
  console.log('Hello, World!');
}`;
    const result = highlightCode(code);
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  it('debe procesar JSX', () => {
    const code = '<Component prop="value" />';
    const result = highlightCode(code);
    expect(result).toBeDefined();
  });
});
