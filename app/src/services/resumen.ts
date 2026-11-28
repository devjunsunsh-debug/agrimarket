import type { EstadoSolicitud, Solicitud } from '../types';

/** Indicadores del panel del productor calculados a partir de sus solicitudes. */
export function resumenProductor(sols: Solicitud[]) {
  const n = (e: EstadoSolicitud) => sols.filter((s) => s.estado === e).length;
  return {
    pendientes: n('pendiente'),
    aceptadas: n('aceptada'),
    entregadas: n('entregada'),
    rechazadas: n('rechazada'),
    ventas: sols.filter((s) => s.estado === 'aceptada' || s.estado === 'entregada').reduce((t, s) => t + s.total, 0),
  };
}

/** Transiciones permitidas: pendiente → aceptada/rechazada; aceptada → entregada. */
export function puedeCambiar(de: EstadoSolicitud, a: EstadoSolicitud): boolean {
  return (de === 'pendiente' && (a === 'aceptada' || a === 'rechazada')) || (de === 'aceptada' && a === 'entregada');
}
