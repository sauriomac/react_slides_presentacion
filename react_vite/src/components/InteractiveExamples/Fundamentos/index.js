import { lazy } from 'react';

export const Ejemplo1 = lazy(() => import('./Ejemplo1.jsx'));
export const Ejemplo2 = lazy(() => import('./Ejemplo2.jsx'));

export default {
  1: Ejemplo1,
  2: Ejemplo2,
};
