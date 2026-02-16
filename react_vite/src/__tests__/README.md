# Testing en React Vite

Esta carpeta contiene los tests unitarios para todos los componentes, hooks y utilidades del proyecto.

## Estructura

```
src/__tests__/
├── components/          # Tests de componentes React
│   ├── Header.test.jsx
│   └── MainContent.test.jsx
├── hooks/              # Tests de custom hooks
│   ├── useCounter.test.js
│   └── useToggle.test.js
├── utils/              # Tests de utilidades
│   └── syntaxHighlight.test.js
├── setup.js            # Configuración de tests
```

## Comandos

### Ejecutar tests en modo watch
```bash
npm run test
```

### Ejecutar tests una sola vez
```bash
npm run test:run
```

### Ver cobertura de tests
```bash
npm run test:coverage
```

### Interfaz UI para tests
```bash
npm run test:ui
```

## Tecnologías utilizadas

- **Vitest**: Framework de testing rápido compatible con Vite
- **@testing-library/react**: Librería para testing de componentes React
- **@testing-library/jest-dom**: Matchers personalizados para DOM
- **jsdom**: Simulador de ambiente DOM en Node.js

## Escribir nuevos tests

### Test de componente
```jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from '../../components/MyComponent';

describe('MyComponent', () => {
  it('debe renderizar correctamente', () => {
    render(<MyComponent />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
```

### Test de hook
```js
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useMyHook from '../../hooks/useMyHook';

describe('useMyHook', () => {
  it('debe retornar el valor inicial', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.value).toBe(initialValue);
  });
});
```

### Test de utilidad
```js
import { describe, it, expect } from 'vitest';
import { myFunction } from '../../utils/myUtil';

describe('myFunction', () => {
  it('debe procesar correctamente', () => {
    const result = myFunction('input');
    expect(result).toBe('expected');
  });
});
```

## Mejores prácticas

1. **Nombres claros**: Describe qué hace el test con claridad
2. **Una asserción por test**: Mantén tests enfocados en una sola cosa
3. **AAA Pattern**: Arrange, Act, Assert
4. **No tests de implementación**: Testea comportamiento, no detalles internos
5. **Fixtures comunes**: Usa `beforeEach` para código común

## Referencias

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Docs](https://testing-library.com/)
- [React Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
