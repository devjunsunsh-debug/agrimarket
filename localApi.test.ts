import { describe, expect, it } from 'vitest';
import { crearApiLocal } from '../services/localApi';

describe('persistencia local (respaldo de Supabase)', () => {
  it('crea una solicitud pendiente con total calculado y la guarda', async () => {
    const api = crearApiLocal();
    const s = await api.crearSolicitud({ producto_id: 'fresa', consumidor_id: 'laura', consumidor_nombre: 'Laura Martínez', consumidor_telefono: '3012223344', cantidad: 10, fecha_entrega: '2026-12-05', lugar_entrega: 'Parque principal de Funza' });
    expect(s).toMatchObject({ numero: 1042, estado: 'pendiente', total: 70000 });
    const otraSesion = crearApiLocal();
    expect((await otraSesion.solicitudesDeConsumidor('laura'))[0].id).toBe(s.id);
  });
  it('el productor solo ve solicitudes de sus productos', async () => {
    const lista = await crearApiLocal().solicitudesDeProductor('hernando');
    expect(lista.every((s) => s.producto?.productor_id === 'hernando')).toBe(true);
    expect(lista).toHaveLength(4);
  });
  it('rechazar guarda el motivo y aceptar lo borra', async () => {
    const api = crearApiLocal();
    const r = await api.cambiarEstado('s-1040', 'rechazada', 'Sin disponibilidad');
    expect(r.motivo_rechazo).toBe('Sin disponibilidad');
    expect((await api.cambiarEstado('s-1040', 'aceptada')).motivo_rechazo).toBeNull();
  });
});
