import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { initMotionPreference } from './hooks/useMotionPreference';

// Aplica a preferência de movimento salva (ligado por padrão) antes de renderizar.
initMotionPreference();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const setVW = () =>
  document.documentElement.style.setProperty("--vw", `${window.innerWidth}px`);
setVW();
window.addEventListener("resize", setVW);

reportWebVitals();
