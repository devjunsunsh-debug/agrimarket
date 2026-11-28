import type { EstadoSolicitud } from '../types';

export const ETIQUETA_ESTADO: Record<EstadoSolicitud, string> = {
  pendiente: 'Pendiente', aceptada: 'Aceptada', rechazada: 'Rechazada', entregada: 'Entregada',
};

export function InsigniaEstado({ estado }: { estado: EstadoSolicitud }) {
  return <span className={`badge badge-${estado}`}>{ETIQUETA_ESTADO[estado]}</span>;
}
