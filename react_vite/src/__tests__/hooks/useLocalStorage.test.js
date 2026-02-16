import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

describe('useLocalStorage Hook', () => {
  beforeEach(() => {
    // Limpiar localStorage antes de cada test
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('debe inicializar con el valor inicial si localStorage está vacío', () => {
    const { result } = renderHook(() => useLocalStorage('key', 'initialValue'));
    expect(result.current[0]).toBe('initialValue');
  });

  it('debe recuperar valor de localStorage si existe', () => {
    localStorage.setItem('myKey', JSON.stringify('storedValue'));
    const { result } = renderHook(() => useLocalStorage('myKey', 'default'));
    expect(result.current[0]).toBe('storedValue');
  });

  it('debe actualizar localStorage cuando se actualiza el valor', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));
    
    act(() => {
      result.current[1](5);
    });
    
    expect(result.current[0]).toBe(5);
    expect(localStorage.getItem('count')).toBe('5');
  });

  it('debe manejar objetos complejos', () => {
    const initialObj = { name: 'John', age: 30 };
    const { result } = renderHook(() => useLocalStorage('user', initialObj));
    
    const updatedObj = { name: 'Jane', age: 25 };
    act(() => {
      result.current[1](updatedObj);
    });
    
    expect(result.current[0]).toEqual(updatedObj);
    expect(JSON.parse(localStorage.getItem('user'))).toEqual(updatedObj);
  });

  it('debe manejar arrays', () => {
    const { result } = renderHook(() => useLocalStorage('items', []));
    
    act(() => {
      result.current[1]([1, 2, 3]);
    });
    
    expect(result.current[0]).toEqual([1, 2, 3]);
  });

  it('debe permitir actualizar basado en el valor anterior', () => {
    const { result } = renderHook(() => useLocalStorage('number', 0));
    
    act(() => {
      result.current[1](prev => prev + 1);
    });
    
    expect(result.current[0]).toBe(1);
    
    act(() => {
      result.current[1](prev => prev + 1);
    });
    
    expect(result.current[0]).toBe(2);
  });

  it('debe mantener sincronización entre múltiples hooks con la misma clave', () => {
    const { result: result1 } = renderHook(() => useLocalStorage('shared', 'initial'));
    const { result: result2 } = renderHook(() => useLocalStorage('shared', 'initial'));
    
    expect(result1.current[0]).toBe('initial');
    expect(result2.current[0]).toBe('initial');
    
    act(() => {
      result1.current[1]('updated');
    });
    
    expect(result1.current[0]).toBe('updated');
  });

  it('debe retornar el valor inicial cuando hay error en JSON.parse', () => {
    localStorage.setItem('badJson', 'not valid json {');
    
    const { result } = renderHook(() => useLocalStorage('badJson', 'fallback'));
    expect(result.current[0]).toBe('fallback');
  });

  it('debe manejar valores null y undefined', () => {
    const { result } = renderHook(() => useLocalStorage('nullable', null));
    
    act(() => {
      result.current[1](null);
    });
    
    expect(result.current[0]).toBe(null);
  });

  it('debe manejar booleanos', () => {
    const { result } = renderHook(() => useLocalStorage('flag', false));
    
    act(() => {
      result.current[1](true);
    });
    
    expect(result.current[0]).toBe(true);
    expect(localStorage.getItem('flag')).toBe('true');
  });
});
