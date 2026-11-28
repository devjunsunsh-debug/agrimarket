import { useState } from 'react';
import { ArteProducto } from '../../components/ArteProducto';
import { Cargando, EstadoVacio, MensajeError } from '../../components/EstadoVacio';
import { Icono } from '../../components/Icono';
import { InsigniaEstado, ETIQUETA_ESTADO } from '../../components/InsigniaEstado';
import { LayoutProductor } from '../../components/LayoutProductor';
import { Modal } from '../../components/Modal';
import { useAviso } from '../../hooks/useAviso';
import { useSesion } from '../../hooks/useSesion';
import { useSolicitudes } from '../../hooks/useSolicitudes';
import { codigoSolicitud, enlaceWhatsApp, formatoCOP, formatoFecha, formatoUnidad } from '../../services/formato';
import { resumenProductor } from '../../services/resumen';
import { motivoRechazoValido } from '../../services/validaciones';
import type { EstadoSolicitud, Solicitud } from '../../types';

const PESTANAS: EstadoSolicitud[] = ['pendiente', 'aceptada', 'entregada', 'rechazada'];
const MOTIVOS = ['Sin disponibilidad para esa fecha', 'No entrego en ese lugar', 'La cantidad es muy pequeña'];

/** R04/R05 · Solicitudes recibidas: aceptar, rechazar con motivo y marcar como entregada (HU-08). */
export default function SolicitudesRecibidas() {
  const { usuario } = useSesion();
  const aviso = useAviso();
  const { solicitudes, cargando, error, recargar, cambiarEstado } = useSolicitudes('productor', usuario?.productor_id);
  const [pestana, setPestana] = useState<EstadoSolicitud>('pendiente');
  const [rechazando, setRechazando] = useState<Solicitud | null>(null);
  const [motivo, setMotivo] = useState('');
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [errorAccion, setErrorAccion] = useState<string | null>(null);
  const r = resumenProductor(solicitudes);
  const lista = solicitudes.filter((s) => s.estado === pestana);

  const ejecutar = async (s: Solicitud, estado: EstadoSolicitud, texto: string, m?: string) => {
    setOcupado(s.id); setErrorAccion(null);
    try {
      await cambiarEstado(s.id, estado, m);
      aviso(texto);
      return true;
    } catch (e) {
      setErrorAccion((e as Error).message);
      return false;
    } finally { setOcupado(null); }
  };

  const confirmarRechazo = async () => {
    if (!rechazando || !motivoRechazoValido(motivo)) return;
    if (await ejecutar(rechazando, 'rechazada', `Rechazaste la solicitud de ${rechazando.consumidor_nombre}. Le avisamos el motivo.`, motivo.trim())) {
      setRechazando(null); setMotivo('');
    }
  };

  return (
    <LayoutProductor titulo="Solicitudes" pendientes={r.pendientes}>
      <div className="row between" style={{ marginBottom: 20 }}>
        <div><h1 style={{ fontSize: 28 }}>Solicitudes</h1><div className="muted">Responde en menos de 24 horas para no perder la venta.</div></div>
        <button className="btn btn-secondary btn-sm" onClick={recargar}>Actualizar</button>
      </div>
      <div className="tabs" role="tablist" aria-label="Filtrar por estado">
        {PESTANAS.map((e) => {
          const n = solicitudes.filter((s) => s.estado === e).length;
          return (
            <button key={e} role="tab" aria-selected={pestana === e} onClick={() => setPestana(e)}>
              {ETIQUETA_ESTADO[e]}s{n > 0 && <span className={e === 'pendiente' ? 'count' : 'muted'} style={e === 'pendiente' ? undefined : { marginLeft: 6 }}>{e === 'pendiente' ? n : `(${n})`}</span>}
            </button>
          );
        })}
      </div>
      {errorAccion && <div style={{ marginBottom: 16 }}><MensajeError texto={errorAccion} /></div>}
      {cargando && <Cargando />}
      {error && <MensajeError texto={error} reintentar={recargar} />}
      {!cargando && !error && lista.length === 0 && (
        <EstadoVacio icono="inbox" titulo={pestana === 'pendiente' ? 'Estás al día' : `No tienes solicitudes ${ETIQUETA_ESTADO[pestana].toLowerCase()}s`} texto={pestana === 'pendiente' ? 'No hay solicitudes esperando respuesta.' : undefined} />
      )}
      {lista.map((s) => {
        const p = s.producto;
        return (
          <article key={s.id} className="card req-card" aria-labelledby={`r-${s.id}`}>
            <div className="thumb">{p && <ArteProducto id={p.id} alt="" />}</div>
            <div style={{ flex: 1, minWidth: 0, width: '100%' }}>
              <div className="row between" style={{ gap: 8 }}>
                <h3 id={`r-${s.id}`} style={{ fontSize: 18 }}>{s.consumidor_nombre} · {p?.nombre} × {s.cantidad} {p && formatoUnidad(p.unidad, s.cantidad)}</h3>
                <InsigniaEstado estado={s.estado} />
              </div>
              <div className="small muted" style={{ margin: '4px 0 8px' }}>
                {codigoSolicitud(s.numero)} · <Icono nombre="cal" tam={14} /> {formatoFecha(s.fecha_entrega)} · <Icono nombre="pin" tam={14} /> {s.lugar_entrega} · <b style={{ color: 'var(--color-ink-900)' }}>{formatoCOP(s.total)}</b>
              </div>
              {s.nota && <div className="note">«{s.nota}»</div>}
              {s.motivo_rechazo && <div className="small muted">Motivo: {s.motivo_rechazo}</div>}
              <div className="row" style={{ marginTop: 12, gap: 10 }}>
                {s.estado === 'pendiente' && (
                  <>
                    <button className="btn btn-primary btn-sm" disabled={ocupado === s.id} onClick={() => ejecutar(s, 'aceptada', `Aceptaste la solicitud de ${s.consumidor_nombre}. Escríbele para coordinar.`)}><Icono nombre="check" />Aceptar</button>
                    <button className="btn btn-danger btn-sm" disabled={ocupado === s.id} onClick={() => { setRechazando(s); setMotivo(''); }}><Icono nombre="x" />Rechazar</button>
                  </>
                )}
                {s.estado === 'aceptada' && (
                  <>
                    <a className="btn btn-whatsapp btn-sm" target="_blank" rel="noreferrer" href={enlaceWhatsApp(s.consumidor_telefono, `Hola ${s.consumidor_nombre}, soy ${usuario?.nombre} de Finca El Rosal. Acepté tu solicitud ${codigoSolicitud(s.numero)} en AgriMarket.`)}><Icono nombre="wa" />WhatsApp {s.consumidor_telefono.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')}</a>
                    <button className="btn btn-secondary btn-sm" disabled={ocupado === s.id} onClick={() => ejecutar(s, 'entregada', `Marcaste como entregada la solicitud ${codigoSolicitud(s.numero)}.`)}>Marcar como entregada</button>
                  </>
                )}
              </div>
            </div>
          </article>
        );
      })}
      {rechazando && (
        <Modal titulo={`¿Rechazar la solicitud de ${rechazando.consumidor_nombre}?`} alCerrar={() => setRechazando(null)}>
          <p className="muted" style={{ marginTop: 0 }}>Le contaremos el motivo para que pueda buscar en otra finca.</p>
          <div className="row" style={{ gap: 8, marginBottom: 12 }}>
            {MOTIVOS.map((m) => <button key={m} type="button" className="chip" aria-pressed={motivo === m} onClick={() => setMotivo(m)}>{m}</button>)}
          </div>
          <label className="field-label" htmlFor="motivo">Motivo <span className="required">*</span></label>
          <textarea id="motivo" className="input" value={motivo} onChange={(e) => setMotivo(e.target.value)} aria-invalid={motivo.length > 0 && !motivoRechazoValido(motivo)} />
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20, gap: 10 }}>
            <button className="btn btn-text" onClick={() => setRechazando(null)}>Cancelar</button>
            <button className="btn btn-danger" disabled={!motivoRechazoValido(motivo) || ocupado === rechazando.id} onClick={confirmarRechazo}>Rechazar solicitud</button>
          </div>
        </Modal>
      )}
    </LayoutProductor>
  );
}
