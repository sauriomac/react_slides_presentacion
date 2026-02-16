import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useForm } from '../../hooks/useForm';

describe('useForm Hook', () => {
  it('debe inicializar con valores iniciales', () => {
    const initialValues = { name: '', email: '' };
    const { result } = renderHook(() => useForm(initialValues));
    
    expect(result.current.values).toEqual(initialValues);
  });

  it('debe actualizar valores con handleChange', () => {
    const { result } = renderHook(() => useForm({ name: '', email: '' }));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John', type: 'text' }
      });
    });
    
    expect(result.current.values.name).toBe('John');
  });

  it('debe manejar checkboxes correctamente', () => {
    const { result } = renderHook(() => useForm({ agree: false }));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'agree', type: 'checkbox', checked: true }
      });
    });
    
    expect(result.current.values.agree).toBe(true);
  });

  it('debe resetear valores al estado inicial', () => {
    const initialValues = { name: 'John', email: 'john@example.com' };
    const { result } = renderHook(() => useForm(initialValues));
    
    act(() => {
      result.current.setFieldValue('name', 'Jane');
    });
    
    expect(result.current.values.name).toBe('Jane');
    
    act(() => {
      result.current.reset();
    });
    
    expect(result.current.values).toEqual(initialValues);
  });

  it('debe permitir establecer valores individuales con setFieldValue', () => {
    const { result } = renderHook(() => useForm({ name: '', age: 0 }));
    
    act(() => {
      result.current.setFieldValue('age', 25);
    });
    
    expect(result.current.values.age).toBe(25);
  });

  it('debe llamar onSubmit con los valores actuales', () => {
    const { result } = renderHook(() => useForm({ name: 'Test' }));
    const onSubmit = vi.fn();
    
    act(() => {
      const handleSubmit = result.current.handleSubmit(onSubmit);
      handleSubmit({ preventDefault: () => {} });
    });
    
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Test' });
  });

  it('debe permitir establecer errores', () => {
    const { result } = renderHook(() => useForm({ name: '' }));
    
    act(() => {
      result.current.setErrors({ name: 'El nombre es requerido' });
    });
    
    expect(result.current.errors.name).toBe('El nombre es requerido');
  });

  it('debe inicializar con objeto vacío si no se proporciona initialValues', () => {
    const { result } = renderHook(() => useForm());
    expect(result.current.values).toEqual({});
  });

  it('debe actualizar múltiples campos', () => {
    const { result } = renderHook(() => useForm({ name: '', email: '', age: 0 }));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John', type: 'text' }
      });
      result.current.handleChange({
        target: { name: 'email', value: 'john@example.com', type: 'text' }
      });
      result.current.handleChange({
        target: { name: 'age', value: '30', type: 'text' }
      });
    });
    
    expect(result.current.values.name).toBe('John');
    expect(result.current.values.email).toBe('john@example.com');
    expect(result.current.values.age).toBe('30');
  });
});
