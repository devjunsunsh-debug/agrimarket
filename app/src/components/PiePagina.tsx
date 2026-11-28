import { modoDatos } from '../services/api';

export function PiePagina() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© 2026 AgriMarket · Sabana de Bogotá · MVP académico con datos simulados</span>
        <span>Pago contra entrega · Sin comisiones para el productor{modoDatos === 'local' ? ' · modo sin conexión' : ''}</span>
      </div>
    </footer>
  );
}
