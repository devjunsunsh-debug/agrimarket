import type { Unidad } from '../types';

/** $ 7.000 — pesos colombianos sin decimales, separador de miles con punto. */
export function formatoCOP(valor: number): string {
  return '$' + Math.round(valor).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

const UNIDADES: Record<Unidad, [string, string]> = {
  kg: ['kg', 'kg'], libra: ['libra', 'libras'], bulto: ['bulto', 'bultos'], unidad: ['unidad', 'unidades'],
};
export function formatoUnidad(unidad: Unidad, cantidad = 1): string {
  return UNIDADES[unidad][cantidad === 1 ? 0 : 1];
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
/** '2026-12-02' → 'Mié 2 dic 2026' (sin depender de la zona horaria). */
export function formatoFecha(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  const f = new Date(Date.UTC(a, m - 1, d));
  return `${DIAS[f.getUTCDay()]} ${d} ${MESES[m - 1]} ${a}`;
}

export function codigoSolicitud(numero: number): string {
  return 'S-' + String(numero).padStart(4, '0');
}

export function enlaceWhatsApp(telefono: string, mensaje: string): string {
  const num = telefono.replace(/\D/g, '');
  return `https://wa.me/57${num}?text=${encodeURIComponent(mensaje)}`;
}

export function iniciales(nombre: string): string {
  return nombre.split(' ').filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
}
