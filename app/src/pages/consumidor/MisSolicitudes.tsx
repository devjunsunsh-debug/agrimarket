import { Link, useLocation } from 'react-router-dom';
import { ArteProducto } from '../../components/ArteProducto';
import { Encabezado } from '../../components/Encabezado';
import { Cargando, EstadoVacio, MensajeError } from '../../components/EstadoVacio';
import { Icono } from '../../components/Icono';
import { InsigniaEstado } from '../../components/InsigniaEstado';
import { LineaTiempo } from '../../components/LineaTiempo';
import { PiePagina } from '../../components/PiePagina';
import { useSesion } from '../../hooks/useSesion';
import { useSolicitudes } from '../../hooks/useSolicitudes';
import { codigoSolicitud, enlaceWhatsApp, formatoCOP, formatoFecha, formatoUnidad } from '../../services/formato';
import type { Solicitud } from '../../types';

const QUE_SIGUE: Record<Solicitud['estado'], string> = {
  pendiente: 'El productor tiene hasta 24 horas para responder. Te avisamos aquí cuando lo haga.',
  aceptada: 'El productor aceptó. Escríbele por WhatsApp para confirmar la hora de entrega.',
  rechazada: 'El productor no puede atender este pedido. Puedes buscar el producto en otra finca.',
  entregada: 'Pedido entregado. ¡Gracias por comprar directo al productor!',
};

/** C03 · Mis solicitudes: estado de cada pedido y qué sigue. */
export default function MisSolicitudes() {
  const { usuario } = useSesion();
  const { solicitudes, cargando, error, recargar } = useSolicitudes('consumidor', usuario?.id);
  const nueva = (useLocation().state as { nueva?: string } | null)?.nueva;
  const pendientes = solicitudes.filter((s) => s.estado === 'pendiente').length;

  return (
    <>
      <Encabezado pendientes={pendientes} />
      <div className="wrap page" style={{ maxWidth: 960 }}>
        <div className="row between" style={{ marginBottom: 24 }}>
          <div><h1>Mis solicitudes</h1><div className="muted">Sigue el estado de tus pedidos.</div></div>
          <button className="btn btn-secondary btn-sm" onClick={recargar}>Actualizar</button>
        </div>
        {cargando && <Cargando />}
        {error && <MensajeError texto={error} reintentar={recargar} />}
        {!cargando && !error && solicitudes.length === 0 && (
          <EstadoVacio icono="bag" titulo="Aún no tienes solicitudes" texto="Busca un producto y pulsa «Solicitar compra»."><Link className="btn btn-primary" to="/">Ir al catálogo</Link></EstadoVacio>
        )}
        {solicitudes.map((s) => {
          const p = s.producto;
          return (
            <article key={s.id} className="card req-card" style={s.id === nueva ? { boxShadow: '0 0 0 3px var(--color-accent-500)' } : undefined} aria-labelledby={`t-${s.id}`}>
              <div className="thumb" style={{ width: 96 }}>{p && <ArteProducto id={p.id} alt="" />}</div>
              <div style={{ flex: 1, minWidth: 0, width: '100%' }}>
                <div className="row between" style={{ gap: 8 }}>
                  <h3 id={`t-${s.id}`} style={{ fontSize: 18 }}>{p?.nombre} · {s.cantidad} {p && formatoUnidad(p.unidad, s.cantidad)}</h3>
                  <InsigniaEstado estado={s.estado} />
                </div>
                <div className="small muted">{codigoSolicitud(s.numero)} · {p?.productor?.finca} · Entrega {formatoFecha(s.fecha_entrega)} · {s.lugar_entrega}</div>
                <LineaTiempo estado={s.estado} />
                <div className={`alert ${s.estado === 'rechazada' ? 'alert-error' : s.estado === 'aceptada' ? 'alert-ok' : 'alert-info'}`} style={{ marginTop: 8 }}>
                  <Icono nombre="info" tam={18} />
                  <span style={{ flex: 1 }}><b>¿Qué sigue? </b>{QUE_SIGUE[s.estado]}{s.motivo_rechazo && <> Motivo: «{s.motivo_rechazo}».</>}</span>
                </div>
                <div className="row between" style={{ marginTop: 12 }}>
                  <span className="price">{formatoCOP(s.total)} <span className="small muted" style={{ fontFamily: 'var(--font-body)' }}>al recibir</span></span>
                  {s.estado === 'aceptada' && p?.productor && (
                    <a className="btn btn-whatsapp btn-sm" target="_blank" rel="noreferrer" href={enlaceWhatsApp(p.productor.telefono, `Hola ${p.productor.nombre}, soy ${s.consumidor_nombre}. Te escribo por la solicitud ${codigoSolicitud(s.numero)} de AgriMarket.`)}>
                      <Icono nombre="wa" />Escribir por WhatsApp
                    </a>
                  )}
                  {s.estado === 'rechazada' && <Link className="btn btn-secondary btn-sm" to="/">Buscar en otra finca</Link>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <PiePagina />
    </>
  );
}
