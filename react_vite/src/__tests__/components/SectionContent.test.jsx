import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SectionContent from '../../components/SectionContent';

// Mock de los componentes y utilidades
vi.mock('../../components/Section', () => ({
  default: ({ children, title, id }) => (
    <section id={id} data-testid="section">
      <h2>{title}</h2>
      {children}
    </section>
  ),
}));

vi.mock('../../components/SectionDescription', () => ({
  default: ({ description }) => <p data-testid="description">{description}</p>,
}));

vi.mock('../../components/CodeExample', () => ({
  default: ({ codeExample }) => (
    codeExample ? <pre data-testid="code-example">{codeExample}</pre> : null
  ),
}));

vi.mock('../../components/InteractiveExample', () => ({
  default: ({ InteractiveComponent }) => (
    InteractiveComponent ? <div data-testid="interactive">Interactive</div> : null
  ),
}));

describe('SectionContent Component', () => {
  const mockSection = {
    id: 1,
    title: 'Test Section',
    description: 'Test Description',
    codeExample: 'const x = 1;',
  };

  it('debe renderizar el componente Section', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.getByTestId('section')).toBeInTheDocument();
  });

  it('debe pasar el título correcto a Section', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.getByText('Test Section')).toBeInTheDocument();
  });

  it('debe renderizar SectionDescription con la descripción correcta', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.getByTestId('description')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('debe renderizar CodeExample cuando hay código', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.getByTestId('code-example')).toBeInTheDocument();
  });

  it('debe renderizar InteractiveExample cuando hay componente interactivo', () => {
    const MockComponent = () => <div>Mock</div>;
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={MockComponent}
      />
    );
    
    expect(screen.getByTestId('interactive')).toBeInTheDocument();
  });

  it('debe generar el ID correcto de la sección', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    const section = screen.getByTestId('section');
    expect(section).toHaveAttribute('id', 'section-1');
  });

  it('debe manejar secciones sin código ejemplo', () => {
    const sectionSinCodigo = {
      ...mockSection,
      codeExample: null,
    };
    
    render(
      <SectionContent 
        section={sectionSinCodigo} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.getByTestId('section')).toBeInTheDocument();
  });

  it('debe manejar secciones sin componente interactivo', () => {
    render(
      <SectionContent 
        section={mockSection} 
        InteractiveComponent={null}
      />
    );
    
    expect(screen.queryByTestId('interactive')).not.toBeInTheDocument();
  });
});
