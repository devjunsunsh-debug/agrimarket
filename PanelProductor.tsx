import { Link } from 'react-router-dom';
import { Cargando, MensajeError } from '../../components/EstadoVacio';
import { InsigniaEstado } from '../../components/InsigniaEstado';
import { LayoutProductor } from '../../components/LayoutProductor';
import { useSesion } from '../../hooks/useSesion';
import { useSolicitudes } from '../../hooks/useSolicitudes';
import { codigoSolicitud, formatoCOP, formatoFecha } from '../../services/formato';
import { resumenProductor } from '../../services/resumen';

/** R01 · Panel del productor: indicadores y últimas solicitudes. */
export default function PanelProductor() {
  const { usuario } = useSesion();
  const { solicitudes, cargando, error, recargar } = useSolicitudes('productor', usuario?.productor_id);
  const r = resumenProductor(solicitudes);
  const kpis = [
    { v: r.pendientes, l: 'Solicitudes pendientes', destacar: r.pendientes > 0 },
    { v: r.aceptadas, l: 'Aceptadas por entregar' },
    { v: r.entregadas, l: 'Entregadas' },
    { v: formatoCOP(r.ventas), l: 'Ventas (aceptadas y entregadas)' },
  ];
  return (
    <LayoutProductor titulo="Panel" pendientes={r.pendientes}>
      <div className="row between" style={{ marginBottom: 24 }}>
        <div><h1 style={{ fontSize: 28 }}>Hola, {usuario?.nombre.split(' ')[0]}</h1><div className="muted">Así va Finca El Rosal esta semana.</div></div>
        {r.pendientes > 0 && <Link className="btn btn-primary" to="/productor/solicitudes">Responder {r.pendientes} {r.pendientes === 1 ? 'solicitud' : 'solicitudes'}</Link>}
      </div>
      {cargando && <Cargando />}
      {error && <MensajeError texto={error} reintentar={recargar} />}
      {!cargando && !error && (
        <>
          <div className="kpis">
            {kpis.map((k) => (
              <div key={k.l} className="card kpi" style={k.destacar ? { borderLeft: '4px solid var(--color-accent-500)' } : undefined}>
                <div className="v">{k.v}</div><div className="l">{k.l}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 24 }}>
            <div className="row between pad" style={{ paddingBottom: 12 }}><h2 style={{ fontSize: 20 }}>Últimas solicitudes</h2><Link to="/productor/solicitudes">Ver todas</Link></div>
            <ul style={{ listStyle: 'none', margin: 0, padding: '0 24px 12px' }}>
              {solicitudes.slice(0, 5).map((s) => (
                <li key={s.id} className="row between" style={{ padding: '12px 0', borderTop: '1px solid var(--color-ink-100)' }}>
                  <div style={{ minWidth: 0 }}><b>{s.consumidor_nombre}</b> · {s.producto?.nombre} × {s.cantidad}<div className="small muted">{codigoSolicitud(s.numero)} · {formatoFecha(s.fecha_entrega)} · {formatoCOP(s.total)}</div></div>
                  <InsigniaEstado estado={s.estado} />
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </LayoutProductor>
  );
}
