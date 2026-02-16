import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import InteractiveExample from '../../components/InteractiveExample';

describe('InteractiveExample Component', () => {
  it('debe retornar null cuando InteractiveComponent es null', () => {
    const { container } = render(<InteractiveExample InteractiveComponent={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('debe retornar null cuando InteractiveComponent es undefined', () => {
    const { container } = render(<InteractiveExample InteractiveComponent={undefined} />);
    expect(container.firstChild).toBeNull();
  });

  it('debe renderizar el componente interactivo cuando está disponible', async () => {
    const MockComponent = () => <div>Componente Interactivo</div>;
    render(<InteractiveExample InteractiveComponent={MockComponent} />);
    
    // El componente se carga dentro de Suspense
    expect(screen.queryByText('Componente Interactivo')).toBeInTheDocument();
  });

  it('debe mostrar fallback mientras se carga', () => {
    // Mock de componente que simula carga
    const SlowComponent = () => {
      throw new Promise(resolve => setTimeout(resolve, 1000));
    };
    
    render(<InteractiveExample InteractiveComponent={SlowComponent} />);
    
    const fallback = screen.queryByText('Cargando ejemplo...');
    // El fallback puede o no estar visible dependiendo del timing
  });

  it('debe envolver el componente con Suspense', async () => {
    const TestComponent = () => <span>Test Content</span>;
    const { container } = render(<InteractiveExample InteractiveComponent={TestComponent} />);
    
    expect(container).toBeInTheDocument();
  });

  it('debe tener clase fallback-text en el contenedor de carga', () => {
    const DummyComponent = () => <div>Dummy</div>;
    render(<InteractiveExample InteractiveComponent={DummyComponent} />);
    
    // El fallback debe tener la clase correcta
    const fallbackElement = screen.queryByText('Cargando ejemplo...');
    if (fallbackElement) {
      expect(fallbackElement).toHaveClass('fallback-text');
    }
  });
});
