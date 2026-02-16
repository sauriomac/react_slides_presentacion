import { useState } from 'react';

/**
 * useForm - Custom Hook
 * Gestiona formularios con validación y reset
 */
export function useForm(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(v => ({
      ...v,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  const reset = () => setValues(initialValues);

  const setFieldValue = (name, value) => {
    setValues(v => ({ ...v, [name]: value }));
  };

  return { values, errors, setErrors, handleChange, handleSubmit, reset, setFieldValue };
}

export default useForm;
