import { describe, expect, it } from 'vitest';
import { codigoSolicitud, enlaceWhatsApp, formatoCOP, formatoFecha, formatoUnidad } from '../services/formato';
import { puedeCambiar, resumenProductor } from '../services/resumen';
import { motivoRechazoValido, validarSolicitud } from '../services/validaciones';
import { SOLICITUDES } from '../data/semilla';

const producto = { disponible: 40, unidad: 'kg' as const };
const valida = { cantidad: 10, fecha_entrega: '2026-12-05', lugar_entrega: 'Recoger en la finca', consumidor_telefono: '3012223344' };

describe('validarSolicitud (RF-05)', () => {
  it('acepta una solicitud completa', () => {
    expect(validarSolicitud(valida, producto, '2026-11-28')).toEqual({});
  });
  it('rechaza cantidad mayor a la disponible y explica cuánto hay', () => {
    expect(validarSolicitud({ ...valida, cantidad: 41 }, producto, '2026-11-28').cantidad).toContain('40 disponibles');
  });
  it('rechaza cantidad cero o vacía', () => {
    expect(validarSolicitud({ ...valida, cantidad: 0 }, producto, '2026-11-28').cantidad).toBeDefined();
    expect(validarSolicitud({ ...valida, cantidad: NaN }, producto, '2026-11-28').cantidad).toBeDefined();
  });
  it('la fecha debe ser desde mañana', () => {
    expect(validarSolicitud({ ...valida, fecha_entrega: '2026-11-28' }, producto, '2026-11-28').fecha_entrega).toBeDefined();
    expect(validarSolicitud({ ...valida, fecha_entrega: '2026-11-29' }, producto, '2026-11-28').fecha_entrega).toBeUndefined();
  });
  it('exige lugar y celular colombiano de 10 dígitos', () => {
    const e = validarSolicitud({ ...valida, lugar_entrega: '', consumidor_telefono: '12345' }, producto, '2026-11-28');
    expect(Object.keys(e).sort()).toEqual(['consumidor_telefono', 'lugar_entrega']);
    expect(validarSolicitud({ ...valida, consumidor_telefono: '301 222 3344' }, producto, '2026-11-28')).toEqual({});
  });
  it('el motivo de rechazo debe tener al menos 5 caracteres', () => {
    expect(motivoRechazoValido('no')).toBe(false);
    expect(motivoRechazoValido('Sin disponibilidad')).toBe(true);
  });
});

describe('formato', () => {
  it('pesos colombianos con punto de miles', () => {
    expect(formatoCOP(70000)).toBe('$70.000');
    expect(formatoCOP(1250000)).toBe('$1.250.000');
  });
  it('unidades en singular y plural', () => {
    expect(formatoUnidad('bulto', 1)).toBe('bulto');
    expect(formatoUnidad('libra', 3)).toBe('libras');
  });
  it('fechas legibles en español', () => {
    expect(formatoFecha('2026-11-28')).toBe('Sáb 28 nov 2026');
  });
  it('código y enlace de WhatsApp', () => {
    expect(codigoSolicitud(998)).toBe('S-0998');
    expect(enlaceWhatsApp('312 456 7890', 'Hola')).toBe('https://wa.me/573124567890?text=Hola');
  });
});

describe('reglas del productor (HU-08)', () => {
  it('resume las solicitudes de Hernando', () => {
    const deHernando = SOLICITUDES.filter((s) => ['fresa', 'tomate'].includes(s.producto_id));
    expect(resumenProductor(deHernando)).toMatchObject({ pendientes: 2, aceptadas: 1, entregadas: 1, ventas: 38000 + 56000 });
  });
  it('solo permite transiciones válidas de estado', () => {
    expect(puedeCambiar('pendiente', 'aceptada')).toBe(true);
    expect(puedeCambiar('pendiente', 'entregada')).toBe(false);
    expect(puedeCambiar('rechazada', 'aceptada')).toBe(false);
    expect(puedeCambiar('aceptada', 'entregada')).toBe(true);
  });
});
