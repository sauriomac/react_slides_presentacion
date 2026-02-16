import { lazy } from 'react';

// Importar index.js de cada categoría
import fundamentosEjemplos from './Fundamentos/index.js';
import hooksEjemplos from './Hooks/index.js';
import estadoEjemplos from './Estado/index.js';
import avanzadoEjemplos from './Avanzado/index.js';

// Combinar todos los ejemplos en un objeto
const ejemploComponents = {
  ...fundamentosEjemplos,
  ...hooksEjemplos,
  ...estadoEjemplos,
  ...avanzadoEjemplos,
};

// Override para ejemplos intercambiados (swap)
ejemploComponents[18] = lazy(() => import('./Avanzado/Ejemplo19.jsx')); // Redux sin Redux
ejemploComponents[19] = lazy(() => import('./Avanzado/Ejemplo18.jsx')); // Redux

export default ejemploComponents;

