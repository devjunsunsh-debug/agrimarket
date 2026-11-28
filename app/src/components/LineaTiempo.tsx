import type { EstadoSolicitud } from '../types';

/** Muestra en qué paso va la solicitud: Enviada → Aceptada → Entregada (o Rechazada). */
export function LineaTiempo({ estado }: { estado: EstadoSolicitud }) {
  const rechazada = estado === 'rechazada';
  const pasos = ['Enviada', rechazada ? 'Rechazada' : 'Aceptada', 'Entregada'];
  const hecho = { pendiente: 1, aceptada: 2, rechazada: 2, entregada: 3 }[estado];
  return (
    <ol className="tl" aria-label={`Estado: ${pasos[hecho - 1]}`} style={{ listStyle: 'none', padding: 0 }}>
      {pasos.map((p, i) => {
        const cls = rechazada && i === 1 ? 'st rej' : i < hecho ? 'st done' : 'st';
        return (
          <li key={p} className={cls} aria-current={i === hecho - 1 ? 'step' : undefined}>
            <span className="dot">{rechazada && i === 1 ? '✕' : i < hecho ? '✓' : i + 1}</span>{p}
          </li>
        );
      })}
    </ol>
  );
}
