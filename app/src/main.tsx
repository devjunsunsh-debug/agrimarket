import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AvisoProvider } from './hooks/useAviso';
import { SesionProvider } from './hooks/useSesion';
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SesionProvider>
        <AvisoProvider>
          <App />
        </AvisoProvider>
      </SesionProvider>
    </BrowserRouter>
  </StrictMode>,
);
