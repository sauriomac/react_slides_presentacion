import React from 'react';

/**
 * Componente Section
 * Crea una sección reutilizable con título y contenido
 * 
 * Props:
 * - id: identificador único de la sección
 * - title: título de la sección
 * - children: contenido de la sección
 */
const Section = ({ id, title, children }) => {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
};

export default Section;
