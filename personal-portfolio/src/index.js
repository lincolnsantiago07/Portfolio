import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// ?motion=full libera as animações mesmo quando o sistema pede movimento reduzido.
// Serve para pré-visualizar o site; sem o parâmetro o padrão acessível continua.
try {
  const motion = new URLSearchParams(window.location.search).get('motion');
  if (motion === 'full') document.documentElement.classList.add('force-motion');
} catch {
  // URLSearchParams indisponível: segue o padrão do sistema.
}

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
