import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import NumberNavigation from '../../components/NumberNavigation';

// Mock de allSections
vi.mock('../../data/sections', () => ({
  default: [
    { id: 1, title: 'Section 1' },
    { id: 2, title: 'Section 2' },
    { id: 3, title: 'Section 3' },
    { id: 4, title: 'Section 4' },
    { id: 5, title: 'Section 5' },
  ],
}));

describe('NumberNavigation Component', () => {
  const mockHandlers = {
    onJumpToSection: vi.fn(),
    onPrevious: vi.fn(),
    onNext: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe renderizar los botones de navegación', () => {
    render(
      <NumberNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    expect(screen.getByRole('button', { name: '⟨⟨' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '←' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '→' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '⟩⟩' })).toBeInTheDocument();
  });

  it('debe llamar onPrevious cuando se hace clic en el botón ←', () => {
    render(
      <NumberNavigation
        currentSectionIndex={2}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: '←' }));
    expect(mockHandlers.onPrevious).toHaveBeenCalledOnce();
  });

  it('debe llamar onNext cuando se hace clic en el botón →', () => {
    render(
      <NumberNavigation
        currentSectionIndex={2}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: '→' }));
    expect(mockHandlers.onNext).toHaveBeenCalledOnce();
  });

  it('debe llamar onJumpToSection(0) cuando se hace clic en ⟨⟨', () => {
    render(
      <NumberNavigation
        currentSectionIndex={3}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: '⟨⟨' }));
    expect(mockHandlers.onJumpToSection).toHaveBeenCalledWith(0);
  });

  it('debe llamar onJumpToSection(4) cuando se hace clic en ⟩⟩', () => {
    render(
      <NumberNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: '⟩⟩' }));
    expect(mockHandlers.onJumpToSection).toHaveBeenCalledWith(4);
  });

  it('debe mostrar números activos alrededor del índice actual', () => {
    render(
      <NumberNavigation
        currentSectionIndex={2}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    const numberButtons = screen.getAllByRole('button');
    const numberButtonsWithClass = numberButtons.filter(btn => btn.classList.contains('nav-number'));
    expect(numberButtonsWithClass.length).toBeGreaterThan(0);
  });

  it('debe marcar como activo el número de la sección actual', () => {
    render(
      <NumberNavigation
        currentSectionIndex={1}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    const activeButton = screen.getByRole('button', { name: '2' });
    expect(activeButton).toHaveClass('active');
  });

  it('debe permitir saltar a una sección específica', () => {
    render(
      <NumberNavigation
        currentSectionIndex={0}
        onJumpToSection={mockHandlers.onJumpToSection}
        onPrevious={mockHandlers.onPrevious}
        onNext={mockHandlers.onNext}
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: '3' }));
    expect(mockHandlers.onJumpToSection).toHaveBeenCalledWith(2);
  });
});
