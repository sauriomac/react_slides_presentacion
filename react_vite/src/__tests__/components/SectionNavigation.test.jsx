import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import SectionNavigation from '../../components/SectionNavigation';

// Mock de NumberNavigation
vi.mock('../../components/NumberNavigation', () => ({
  default: ({ currentSectionIndex, onJumpToSection, onPrevious, onNext }) => (
    <div data-testid="number-navigation">
      <button onClick={onPrevious} data-testid="prev-btn">Anterior</button>
      <button onClick={onNext} data-testid="next-btn">Siguiente</button>
      <button onClick={() => onJumpToSection(currentSectionIndex)} data-testid="jump-btn">
        {currentSectionIndex}
      </button>
    </div>
  ),
}));

describe('SectionNavigation Component', () => {
  const mockHandlers = {
    onJumpToSection: vi.fn(),
    onPrevious: vi.fn(),
    onNext: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe renderizar el contenedor de navegación', () => {
    render(
      <SectionNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(screen.getByRole('region', { hidden: true })).toBeInTheDocument();
  });

  it('debe tener la clase section-navigation', () => {
    const { container } = render(
      <SectionNavigation
        currentSectionIndex={1}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(container.querySelector('.section-navigation')).toBeInTheDocument();
  });

  it('debe renderizar NumberNavigation con los props correctos', () => {
    render(
      <SectionNavigation
        currentSectionIndex={2}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(screen.getByTestId('number-navigation')).toBeInTheDocument();
  });

  it('debe pasar los handlers a NumberNavigation', () => {
    render(
      <SectionNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    const prevBtn = screen.getByTestId('prev-btn');
    const nextBtn = screen.getByTestId('next-btn');
    
    expect(prevBtn).toBeInTheDocument();
    expect(nextBtn).toBeInTheDocument();
  });

  it('debe actualizar NumberNavigation cuando cambia currentSectionIndex', () => {
    const { rerender } = render(
      <SectionNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(screen.getByTestId('jump-btn')).toHaveTextContent('0');
    
    rerender(
      <SectionNavigation
        currentSectionIndex={3}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(screen.getByTestId('jump-btn')).toHaveTextContent('3');
  });
});
