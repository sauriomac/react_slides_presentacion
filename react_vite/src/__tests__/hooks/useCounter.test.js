import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useCounter from '../../hooks/useCounter';

describe('useCounter Hook', () => {
  it('debe inicializar con el valor por defecto (0)', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('debe incrementar el contador en 1', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });

  it('debe decrementar el contador en 1', () => {
    const { result } = renderHook(() => useCounter(5));
    
    act(() => {
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(4);
  });

  it('debe incrementar múltiples veces', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    
    expect(result.current.count).toBe(3);
  });

  it('debe decrementar múltiples veces', () => {
    const { result } = renderHook(() => useCounter(10));
    
    act(() => {
      result.current.decrement();
      result.current.decrement();
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(7);
  });

  it('debe resetear el contador a 0', () => {
    const { result } = renderHook(() => useCounter(15));
    
    act(() => {
      result.current.reset();
    });
    
    expect(result.current.count).toBe(0);
  });

  it('debe inicializar con un valor inicial personalizado', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it('debe permitir números negativos', () => {
    const { result } = renderHook(() => useCounter(0));
    
    act(() => {
      result.current.decrement();
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(-2);
  });

  it('debe combinar incrementos y decrementos', () => {
    const { result } = renderHook(() => useCounter(5));
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(6);
  });

  it('debe resetear al valor inicial cuando se proporciona', () => {
    const { result } = renderHook(() => useCounter(100));
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });
    
    expect(result.current.count).toBe(100);
  });
});
