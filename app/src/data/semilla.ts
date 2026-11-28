// Datos SIMULADOS para el MVP (no corresponden a personas ni fincas reales).
// Son los mismos que se cargan en Supabase con supabase/seed.sql.
import type { Productor, Producto, Solicitud, Usuario } from '../types';

export const PRODUCTORES: Productor[] = [
  { id: 'hernando', nombre: 'Hernando Rodríguez', finca: 'Finca El Rosal', municipio: 'Subachoque', telefono: '3124567890', descripcion: 'Cultivamos fresa y tomate desde hace 22 años. Cosechamos martes y viernes.' },
  { id: 'gloria', nombre: 'Gloria Cárdenas', finca: 'Finca La Esperanza', municipio: 'Facatativá', telefono: '3105551290', descripcion: 'Papa pastusa y criolla de tierra fría.' },
  { id: 'luis', nombre: 'Luis Pinzón', finca: 'Finca San José', municipio: 'Madrid', telefono: '3207778811', descripcion: 'Hortalizas de hoja y arveja.' },
  { id: 'marta', nombre: 'Marta Suárez', finca: 'Finca Santa Lucía', municipio: 'Funza', telefono: '3154440099', descripcion: 'Mora de Castilla sin químicos.' },
  { id: 'jorge', nombre: 'Jorge Rincón', finca: 'Finca Los Alpes', municipio: 'Mosquera', telefono: '3001234455', descripcion: 'Lácteos campesinos.' },
  { id: 'rosa', nombre: 'Rosa Méndez', finca: 'Finca Buenavista', municipio: 'Subachoque', telefono: '3112223344', descripcion: 'Uchuva de exportación para el mercado local.' },
];

const p = (id: string, nombre: string, categoria: Producto['categoria'], precio: number, unidad: Producto['unidad'], disponible: number, productor_id: string, descripcion: string, creado: string): Producto => ({
  id, nombre, categoria, precio, unidad, disponible, productor_id, descripcion, creado,
  municipio: PRODUCTORES.find((x) => x.id === productor_id)!.municipio,
});

export const PRODUCTOS: Producto[] = [
  p('fresa', 'Fresa fresca', 'Frutas', 7000, 'kg', 40, 'hernando', 'Fresa variedad Albión, cosechada esta semana. Se entrega en canastilla.', '2026-11-27T08:00:00Z'),
  p('papa', 'Papa pastusa', 'Tubérculos', 45000, 'bulto', 18, 'gloria', 'Bulto de 50 kg, papa lavada y seleccionada.', '2026-11-26T08:00:00Z'),
  p('arveja', 'Arveja verde', 'Verduras', 5500, 'libra', 60, 'luis', 'Arveja desgranada del día.', '2026-11-25T08:00:00Z'),
  p('mora', 'Mora de Castilla', 'Frutas', 6000, 'kg', 25, 'marta', 'Mora madura, ideal para jugos y mermeladas.', '2026-11-24T08:00:00Z'),
  p('cuajada', 'Cuajada campesina', 'Lácteos', 9000, 'unidad', 30, 'jorge', 'Cuajada de 500 g envuelta en hoja de plátano.', '2026-11-23T08:00:00Z'),
  p('tomate', 'Tomate chonto', 'Verduras', 3800, 'kg', 50, 'hernando', 'Tomate de invernadero, punto pintón.', '2026-11-22T08:00:00Z'),
  p('uchuva', 'Uchuva', 'Frutas', 8500, 'kg', 15, 'rosa', 'Uchuva con capacho, dulce y firme.', '2026-11-21T08:00:00Z'),
  p('lechuga', 'Lechuga crespa', 'Verduras', 2500, 'unidad', 80, 'luis', 'Lechuga hidropónica.', '2026-11-20T08:00:00Z'),
];

/** Cuentas de demostración (usuarios simulados de las Actividades 1 y 2). */
export const USUARIOS: Usuario[] = [
  { id: 'laura', nombre: 'Laura Martínez', rol: 'consumidor', telefono: '3012223344', correo: 'laura.martinez@correo.com' },
  { id: 'u-hernando', nombre: 'Hernando Rodríguez', rol: 'productor', telefono: '3124567890', correo: 'hernando.rodriguez@correo.com', productor_id: 'hernando' },
];

export const SOLICITUDES: Solicitud[] = [
  { id: 's-1040', numero: 1040, producto_id: 'tomate', consumidor_id: 'pedro', consumidor_nombre: 'Pedro Gómez', consumidor_telefono: '3105551290', cantidad: 20, total: 76000, fecha_entrega: '2026-12-02', lugar_entrega: 'Plaza de mercado de Mosquera', nota: null, estado: 'pendiente', motivo_rechazo: null, creada: '2026-11-27T14:10:00Z' },
  { id: 's-1038', numero: 1038, producto_id: 'fresa', consumidor_id: 'ana', consumidor_nombre: 'Ana Sofía Ruiz', consumidor_telefono: '3207778811', cantidad: 5, total: 35000, fecha_entrega: '2026-12-03', lugar_entrega: 'Recoger en la finca', nota: 'Llego en la tarde, después de las 3.', estado: 'pendiente', motivo_rechazo: null, creada: '2026-11-27T10:00:00Z' },
  { id: 's-1031', numero: 1031, producto_id: 'mora', consumidor_id: 'laura', consumidor_nombre: 'Laura Martínez', consumidor_telefono: '3012223344', cantidad: 3, total: 18000, fecha_entrega: '2026-11-30', lugar_entrega: 'Parque principal de Funza', nota: null, estado: 'aceptada', motivo_rechazo: null, creada: '2026-11-25T09:00:00Z' },
  { id: 's-1029', numero: 1029, producto_id: 'tomate', consumidor_id: 'camilo-t', consumidor_nombre: 'Camilo Torres', consumidor_telefono: '3154440099', cantidad: 10, total: 38000, fecha_entrega: '2026-11-29', lugar_entrega: 'Recoger en la finca', nota: null, estado: 'aceptada', motivo_rechazo: null, creada: '2026-11-24T09:00:00Z' },
  { id: 's-1015', numero: 1015, producto_id: 'fresa', consumidor_id: 'diana', consumidor_nombre: 'Diana Peña', consumidor_telefono: '3001234455', cantidad: 8, total: 56000, fecha_entrega: '2026-11-21', lugar_entrega: 'Parque principal de Funza', nota: null, estado: 'entregada', motivo_rechazo: null, creada: '2026-11-18T09:00:00Z' },
  { id: 's-1007', numero: 1007, producto_id: 'papa', consumidor_id: 'laura', consumidor_nombre: 'Laura Martínez', consumidor_telefono: '3012223344', cantidad: 1, total: 45000, fecha_entrega: '2026-11-14', lugar_entrega: 'Recoger en la finca', nota: null, estado: 'entregada', motivo_rechazo: null, creada: '2026-11-10T09:00:00Z' },
  { id: 's-0998', numero: 998, producto_id: 'cuajada', consumidor_id: 'laura', consumidor_nombre: 'Laura Martínez', consumidor_telefono: '3012223344', cantidad: 4, total: 36000, fecha_entrega: '2026-11-08', lugar_entrega: 'Parque principal de Funza', nota: null, estado: 'rechazada', motivo_rechazo: 'Sin disponibilidad para esa fecha', creada: '2026-11-05T09:00:00Z' },
];

export const MUNICIPIOS = ['Facatativá', 'Funza', 'Madrid', 'Mosquera', 'Subachoque'];
export const LUGARES_ENTREGA = ['Recoger en la finca', 'Parque principal de Funza', 'Plaza de mercado de Mosquera', 'Parque principal de Madrid'];
