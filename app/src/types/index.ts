// Tipos del dominio de AgriMarket (coinciden con las tablas de Supabase).

export type Categoria = 'Frutas' | 'Verduras' | 'Tubérculos' | 'Lácteos';
export type Unidad = 'kg' | 'libra' | 'bulto' | 'unidad';
export type EstadoSolicitud = 'pendiente' | 'aceptada' | 'rechazada' | 'entregada';
export type Rol = 'consumidor' | 'productor';

export interface Productor {
  id: string;
  nombre: string;
  finca: string;
  municipio: string;
  telefono: string;
  descripcion: string;
}

export interface Producto {
  id: string;
  nombre: string;
  categoria: Categoria;
  precio: number;
  unidad: Unidad;
  disponible: number;
  municipio: string;
  descripcion: string;
  productor_id: string;
  creado: string;
  productor?: Productor;
}

export interface Solicitud {
  id: string;
  numero: number;
  producto_id: string;
  consumidor_id: string;
  consumidor_nombre: string;
  consumidor_telefono: string;
  cantidad: number;
  total: number;
  fecha_entrega: string; // AAAA-MM-DD
  lugar_entrega: string;
  nota: string | null;
  estado: EstadoSolicitud;
  motivo_rechazo: string | null;
  creada: string; // ISO
  producto?: Producto;
}

export interface NuevaSolicitud {
  producto_id: string;
  consumidor_id: string;
  consumidor_nombre: string;
  consumidor_telefono: string;
  cantidad: number;
  fecha_entrega: string;
  lugar_entrega: string;
  nota?: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  rol: Rol;
  telefono: string;
  correo: string;
  productor_id?: string;
}

export type Orden = 'recientes' | 'precio-asc' | 'precio-desc';

export interface FiltrosCatalogo {
  texto: string;
  categoria: Categoria | 'Todas';
  municipio: string; // '' = todos
  orden: Orden;
}

/** Contrato que cumplen las dos fuentes de datos (Supabase y almacenamiento local). */
export interface ApiAgriMarket {
  listarProductos(): Promise<Producto[]>;
  obtenerProducto(id: string): Promise<Producto | null>;
  crearSolicitud(datos: NuevaSolicitud): Promise<Solicitud>;
  solicitudesDeConsumidor(consumidorId: string): Promise<Solicitud[]>;
  solicitudesDeProductor(productorId: string): Promise<Solicitud[]>;
  cambiarEstado(id: string, estado: EstadoSolicitud, motivo?: string): Promise<Solicitud>;
}
