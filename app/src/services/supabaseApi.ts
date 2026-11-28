// Fuente de datos remota: base de datos PostgreSQL en Supabase.
// El frontend usa la clave pública (anon); las políticas RLS de supabase/schema.sql limitan lo que puede hacer.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ApiAgriMarket, EstadoSolicitud, NuevaSolicitud, Producto, Solicitud } from '../types';

const SEL_PRODUCTO = '*, productor:productores(*)';
const SEL_SOLICITUD = '*, producto:productos(*, productor:productores(*))';

function verificar<T>(r: { data: T | null; error: { message: string } | null }): T {
  if (r.error) throw new Error('No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.');
  return r.data as T;
}

export function crearApiSupabase(url: string, clave: string, cliente?: SupabaseClient): ApiAgriMarket {
  const db = cliente ?? createClient(url, clave);
  return {
    async listarProductos() {
      return verificar(await db.from('productos').select(SEL_PRODUCTO).gt('disponible', 0).order('creado', { ascending: false })) as Producto[];
    },
    async obtenerProducto(id) {
      return verificar(await db.from('productos').select(SEL_PRODUCTO).eq('id', id).maybeSingle()) as Producto | null;
    },
    async crearSolicitud(d: NuevaSolicitud) {
      // El total lo calcula la base de datos (disparador) a partir del precio vigente.
      return verificar(await db.from('solicitudes').insert({ ...d, nota: d.nota?.trim() || null }).select(SEL_SOLICITUD).single()) as Solicitud;
    },
    async solicitudesDeConsumidor(consumidorId) {
      return verificar(await db.from('solicitudes').select(SEL_SOLICITUD).eq('consumidor_id', consumidorId).order('creada', { ascending: false })) as Solicitud[];
    },
    async solicitudesDeProductor(productorId) {
      return verificar(await db.from('solicitudes').select('*, producto:productos!inner(*, productor:productores(*))').eq('producto.productor_id', productorId).order('creada', { ascending: false })) as Solicitud[];
    },
    async cambiarEstado(id: string, estado: EstadoSolicitud, motivo?: string) {
      return verificar(await db.from('solicitudes').update({ estado, motivo_rechazo: estado === 'rechazada' ? motivo ?? null : null }).eq('id', id).select(SEL_SOLICITUD).single()) as Solicitud;
    },
  };
}
