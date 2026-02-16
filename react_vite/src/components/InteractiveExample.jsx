import React, { Suspense } from 'react';

const InteractiveExample = ({ InteractiveComponent }) => {
  if (!InteractiveComponent) return null;

  return (
    <Suspense fallback={<div className="fallback-text">Cargando ejemplo...</div>}>
      <InteractiveComponent />
    </Suspense>
  );
};

export default InteractiveExample;
