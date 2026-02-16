import React from 'react';
import './index.css';
import App from './App';

const root = document.getElementById('root');
const reactRoot = require('react-dom/client').createRoot(root);
reactRoot.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
