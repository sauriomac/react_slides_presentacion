import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useToggle from '../../hooks/useToggle';

describe('useToggle Hook', () => {
  it('debe inicializar con false por defecto', () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current[0]).toBe(false);
  });

  it('debe cambiar de false a true al llamar toggle', () => {
    const { result } = renderHook(() => useToggle());
    
    act(() => {
      result.current[1]();
    });
    
    expect(result.current[0]).toBe(true);
  });

  it('debe cambiar de true a false al llamar toggle', () => {
    const { result } = renderHook(() => useToggle(true));
    
    act(() => {
      result.current[1]();
    });
    
    expect(result.current[0]).toBe(false);
  });

  it('debe inicializar con valor personalizado', () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current[0]).toBe(true);
  });

  it('debe alternar múltiples veces correctamente', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current[1](); // true
      result.current[1](); // false
      result.current[1](); // true
    });
    
    expect(result.current[0]).toBe(true);
  });

  it('debe alternar un número par de veces y volver al estado inicial', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current[1]();
      result.current[1]();
      result.current[1]();
      result.current[1]();
    });
    
    expect(result.current[0]).toBe(false);
  });

  it('debe retornar un array con estado y función', () => {
    const { result } = renderHook(() => useToggle());
    
    expect(Array.isArray(result.current)).toBe(true);
    expect(typeof result.current[0]).toBe('boolean');
    expect(typeof result.current[1]).toBe('function');
  });

  it('debe mantener el estado entre renders', () => {
    const { result, rerender } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current[1]();
    });
    
    expect(result.current[0]).toBe(true);
    
    rerender();
    
    expect(result.current[0]).toBe(true);
  });

  it('debe funcionar con valores iniciales distintos', () => {
    const { result: result1 } = renderHook(() => useToggle(true));
    const { result: result2 } = renderHook(() => useToggle(false));
    
    expect(result1.current[0]).toBe(true);
    expect(result2.current[0]).toBe(false);
  });

  it('debe ser independiente entre diferentes hooks', () => {
    const { result: toggle1 } = renderHook(() => useToggle(false));
    const { result: toggle2 } = renderHook(() => useToggle(false));
    
    act(() => {
      toggle1.current[1]();
    });
    
    expect(toggle1.current[0]).toBe(true);
    expect(toggle2.current[0]).toBe(false);
  });
});
