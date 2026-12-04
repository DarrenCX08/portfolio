import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/fonts.css';
import './styles/base.css';
import './styles/screens.css';
import './styles/spinner.css';
import './styles/wcase.css';
import './styles/scan.css';
import './styles/tajador.css';
import './styles/gatakiriba.css';
import './styles/sagohzo.css';
import './styles/shauta.css';
import './styles/latorartar.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
