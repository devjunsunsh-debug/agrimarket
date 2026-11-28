// Fuente de datos local: guarda en localStorage del navegador.
// Se usa en las pruebas unitarias y como respaldo si Supabase no está configurado.
import { PRODUCTORES, PRODUCTOS, SOLICITUDES } from '../data/semilla';
import type { ApiAgriMarket, EstadoSolicitud, NuevaSolicitud, Producto, Solicitud } from '../types';

const CLAVE = 'agrimarket.solicitudes.v1';

function leer(): Solicitud[] {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (raw) return JSON.parse(raw) as Solicitud[];
  } catch { /* almacenamiento no disponible */ }
  return SOLICITUDES.map((s) => ({ ...s }));
}
function guardar(lista: Solicitud[]) {
  try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch { /* sin persistencia */ }
}
function conProductor(p: Producto): Producto {
  return { ...p, productor: PRODUCTORES.find((x) => x.id === p.productor_id) };
}
function conProducto(s: Solicitud): Solicitud {
  const p = PRODUCTOS.find((x) => x.id === s.producto_id);
  return { ...s, producto: p ? conProductor(p) : undefined };
}
const porFecha = (a: Solicitud, b: Solicitud) => b.creada.localeCompare(a.creada);

export function crearApiLocal(): ApiAgriMarket {
  return {
    async listarProductos() { return PRODUCTOS.map(conProductor); },
    async obtenerProducto(id) {
      const p = PRODUCTOS.find((x) => x.id === id);
      return p ? conProductor(p) : null;
    },
    async crearSolicitud(d: NuevaSolicitud) {
      const lista = leer();
      const producto = PRODUCTOS.find((x) => x.id === d.producto_id);
      if (!producto) throw new Error('El producto ya no está disponible.');
      const numero = Math.max(1041, ...lista.map((s) => s.numero)) + 1;
      const nueva: Solicitud = {
        id: 's-' + numero, numero, ...d, nota: d.nota?.trim() || null,
        total: d.cantidad * producto.precio, estado: 'pendiente', motivo_rechazo: null, creada: new Date().toISOString(),
      };
      guardar([nueva, ...lista]);
      return conProducto(nueva);
    },
    async solicitudesDeConsumidor(consumidorId) {
      return leer().filter((s) => s.consumidor_id === consumidorId).sort(porFecha).map(conProducto);
    },
    async solicitudesDeProductor(productorId) {
      const ids = PRODUCTOS.filter((p) => p.productor_id === productorId).map((p) => p.id);
      return leer().filter((s) => ids.includes(s.producto_id)).sort(porFecha).map(conProducto);
    },
    async cambiarEstado(id: string, estado: EstadoSolicitud, motivo?: string) {
      const lista = leer();
      const s = lista.find((x) => x.id === id);
      if (!s) throw new Error('No encontramos la solicitud.');
      s.estado = estado;
      s.motivo_rechazo = estado === 'rechazada' ? (motivo ?? null) : null;
      guardar(lista);
      return conProducto(s);
    },
  };
}

/** Borra los cambios locales y vuelve a los datos iniciales (útil en pruebas). */
export function reiniciarDatosLocales() {
  try { localStorage.removeItem(CLAVE); } catch { /* nada */ }
}
