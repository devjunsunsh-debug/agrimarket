import type { NuevaSolicitud, Producto } from '../types';

export type ErroresSolicitud = Partial<Record<'cantidad' | 'fecha_entrega' | 'lugar_entrega' | 'consumidor_telefono', string>>;

/** Fecha local de hoy en formato AAAA-MM-DD. */
export function hoyISO(hoy = new Date()): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${hoy.getFullYear()}-${z(hoy.getMonth() + 1)}-${z(hoy.getDate())}`;
}

/** Reglas RF-05 / HU-05: cantidad entre 1 y lo disponible, fecha desde mañana, lugar y celular de 10 dígitos. */
export function validarSolicitud(d: Pick<NuevaSolicitud, 'cantidad' | 'fecha_entrega' | 'lugar_entrega' | 'consumidor_telefono'>, producto: Pick<Producto, 'disponible' | 'unidad'>, hoy = hoyISO()): ErroresSolicitud {
  const e: ErroresSolicitud = {};
  if (!Number.isInteger(d.cantidad) || d.cantidad < 1) e.cantidad = 'Escribe una cantidad de al menos 1.';
  else if (d.cantidad > producto.disponible) e.cantidad = `El productor tiene ${producto.disponible} disponibles. Pide esa cantidad o menos.`;
  if (!d.fecha_entrega) e.fecha_entrega = 'Elige la fecha en que quieres recibir el pedido.';
  else if (d.fecha_entrega <= hoy) e.fecha_entrega = 'La fecha debe ser a partir de mañana, para que el productor alcance a cosechar.';
  if (!d.lugar_entrega) e.lugar_entrega = 'Elige dónde quieres recibir el pedido.';
  if (!/^3\d{9}$/.test(d.consumidor_telefono.replace(/\D/g, ''))) e.consumidor_telefono = 'Escribe un celular de 10 dígitos que empiece por 3.';
  return e;
}

export function motivoRechazoValido(motivo: string): boolean {
  return motivo.trim().length >= 5;
}
