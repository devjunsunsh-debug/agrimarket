import { Navigate, Route, Routes } from 'react-router-dom';
import { RutaProtegida } from './components/RutaProtegida';
import Ingresar from './pages/Ingresar';
import Catalogo from './pages/consumidor/Catalogo';
import DetalleProducto from './pages/consumidor/DetalleProducto';
import MisSolicitudes from './pages/consumidor/MisSolicitudes';
import SolicitarCompra from './pages/consumidor/SolicitarCompra';
import PanelProductor from './pages/productor/PanelProductor';
import SolicitudesRecibidas from './pages/productor/SolicitudesRecibidas';

/** Rutas del MVP. Siguen el mapa de navegación de la Actividad 2 (Figura 14). */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Catalogo />} />
      <Route path="/producto/:id" element={<DetalleProducto />} />
      <Route path="/ingresar" element={<Ingresar />} />
      <Route path="/producto/:id/solicitar" element={<RutaProtegida rol="consumidor"><SolicitarCompra /></RutaProtegida>} />
      <Route path="/mis-solicitudes" element={<RutaProtegida rol="consumidor"><MisSolicitudes /></RutaProtegida>} />
      <Route path="/productor" element={<RutaProtegida rol="productor"><PanelProductor /></RutaProtegida>} />
      <Route path="/productor/solicitudes" element={<RutaProtegida rol="productor"><SolicitudesRecibidas /></RutaProtegida>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
