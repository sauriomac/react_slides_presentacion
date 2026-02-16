import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFetch } from '../../hooks/useFetch';

describe('useFetch Hook', () => {
  it('debe inicializar con estado cargando false y sin datos', () => {
    const { result } = renderHook(() => useFetch(''));
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('debe no hacer fetch cuando no hay URL', () => {
    const { result } = renderHook(() => useFetch(''));
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it('debe manejar errores de red', async () => {
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));
    
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));
    
    // Esperar a que se actualice el estado
    await vi.waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.error).toBeDefined();
  });

  it('debe manejar respuestas no OK', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 404,
    });
    
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));
    
    await vi.waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.error).toBeDefined();
  });

  it('debe parsear respuesta JSON correctamente', async () => {
    const mockData = { id: 1, name: 'Test' };
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });
    
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));
    
    await vi.waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.data).toEqual(mockData);
  });

  it('debe mantener el estado de loading durante la petición', async () => {
    let resolveRequest;
    global.fetch = vi.fn(
      () => new Promise(resolve => {
        resolveRequest = resolve;
      })
    );
    
    const { result } = renderHook(() => useFetch('https://api.example.com/data'));
    
    expect(result.current.loading).toBe(true);
    
    resolveRequest({
      ok: true,
      json: async () => ({ test: 'data' }),
    });
    
    await vi.waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });
});
