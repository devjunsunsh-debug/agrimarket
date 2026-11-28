import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AvisoProvider } from '../hooks/useAviso';
import { SesionProvider } from '../hooks/useSesion';

/** Renderiza un componente con enrutador, sesión y avisos, como en la app real. */
export function renderizar(ui: ReactElement, { ruta = '/', patron = '*' }: { ruta?: string; patron?: string } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <SesionProvider>
        <AvisoProvider>
          <Routes>
            <Route path={patron} element={ui} />
            <Route path="*" element={<div>otra página</div>} />
          </Routes>
        </AvisoProvider>
      </SesionProvider>
    </MemoryRouter>,
  );
}

export function iniciarComo(id: 'laura' | 'u-hernando') {
  localStorage.setItem('agrimarket.sesion.v1', id);
}
