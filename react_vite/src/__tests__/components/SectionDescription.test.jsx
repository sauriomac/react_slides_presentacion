import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SectionDescription from '../../components/SectionDescription';

describe('SectionDescription Component', () => {
  it('debe renderizar la descripción proporcionada', () => {
    const description = 'Esta es una descripción de prueba';
    render(<SectionDescription description={description} />);
    
    expect(screen.getByText(description)).toBeInTheDocument();
  });

  it('debe renderizar como párrafo', () => {
    render(<SectionDescription description="Test description" />);
    
    const paragraph = screen.getByText('Test description');
    expect(paragraph.tagName).toBe('P');
  });

  it('debe manejar descripciones largas', () => {
    const longDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'.repeat(5);
    render(<SectionDescription description={longDescription} />);
    
    expect(screen.getByText(longDescription)).toBeInTheDocument();
  });

  it('debe renderizar descripciones vacías sin errores', () => {
    render(<SectionDescription description="" />);
    
    const paragraph = screen.getByRole('paragraph');
    expect(paragraph).toBeInTheDocument();
  });
});
