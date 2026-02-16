import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from '../../components/Header';

describe('Header Component', () => {
  beforeEach(() => {
    render(<Header />);
  });

  it('debe renderizar el componente Header', () => {
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  it('debe mostrar el título de la guía de React', () => {
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toBeInTheDocument();
    expect(title.textContent).toMatch(/React|Guía/i);
  });

  it('debe tener estilos aplicados', () => {
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('header');
  });
});
