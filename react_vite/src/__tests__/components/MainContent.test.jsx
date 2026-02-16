import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import MainContent from '../../components/MainContent';

// Mock del data
vi.mock('../../data/sections', () => ({
  default: [
    {
      id: 1,
      title: 'Introducción',
      description: 'Descripción de introducción',
      codeExample: 'const x = 1;',
    },
    {
      id: 2,
      title: 'Conceptos Básicos',
      description: 'Descripción de conceptos básicos',
      codeExample: 'const y = 2;',
    },
    {
      id: 3,
      title: 'Tercera Sección',
      description: 'Descripción',
      codeExample: null,
    },
  ],
}));

// Mock del loader
vi.mock('../../components/InteractiveExamples/loader', () => ({
  default: {},
}));

describe('MainContent Component', () => {
  it('debe renderizar la primera sección por defecto', () => {
    render(<MainContent />);
    expect(screen.getByText('Introducción')).toBeInTheDocument();
  });

  it('debe mostrar la descripción de la sección actual', () => {
    render(<MainContent />);
    expect(screen.getByText('Descripción de introducción')).toBeInTheDocument();
  });

  it('debe mostrar el código de la sección actual', () => {
    render(<MainContent />);
    expect(screen.getByText(/const x = 1;/)).toBeInTheDocument();
  });

  it('debe navegar a la siguiente sección con el botón →', () => {
    render(<MainContent />);
    const nextButton = screen.getByRole('button', { name: '→' });
    fireEvent.click(nextButton);
    expect(screen.getByText('Conceptos Básicos')).toBeInTheDocument();
  });

  it('debe navegar a la sección anterior con el botón ←', () => {
    render(<MainContent />);
    const nextButton = screen.getByRole('button', { name: '→' });
    fireEvent.click(nextButton);
    
    const prevButton = screen.getByRole('button', { name: '←' });
    fireEvent.click(prevButton);
    
    expect(screen.getByText('Introducción')).toBeInTheDocument();
  });

  it('debe ir al inicio con el botón ⟨⟨', () => {
    render(<MainContent />);
    const nextButton = screen.getByRole('button', { name: '→' });
    fireEvent.click(nextButton);
    fireEvent.click(nextButton);
    
    const firstButton = screen.getByRole('button', { name: '⟨⟨' });
    fireEvent.click(firstButton);
    
    expect(screen.getByText('Introducción')).toBeInTheDocument();
  });

  it('debe ir al final con el botón ⟩⟩', () => {
    render(<MainContent />);
    const lastButton = screen.getByRole('button', { name: '⟩⟩' });
    fireEvent.click(lastButton);
    
    expect(screen.getByText('Tercera Sección')).toBeInTheDocument();
  });

  it('debe permitir saltar a una sección específica', () => {
    render(<MainContent />);
    const sectionButtons = screen.getAllByRole('button');
    const section2Button = sectionButtons.find(btn => btn.textContent === '2');
    
    fireEvent.click(section2Button);
    expect(screen.getByText('Conceptos Básicos')).toBeInTheDocument();
  });

  it('debe mostrar el navegador de números', () => {
    render(<MainContent />);
    const numberNavigation = screen.getByRole('button', { name: '1' });
    expect(numberNavigation).toBeInTheDocument();
  });
});
