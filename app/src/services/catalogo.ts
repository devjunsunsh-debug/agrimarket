import type { FiltrosCatalogo, Producto } from '../types';

export const FILTROS_INICIALES: FiltrosCatalogo = { texto: '', categoria: 'Todas', municipio: '', orden: 'recientes' };

/** Quita tildes y pasa a minúsculas para que «papa» encuentre «Papá» y «facatativa» encuentre «Facatativá». */
export function normalizar(t: string): string {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Aplica búsqueda por texto (producto, finca o municipio), categoría, municipio y orden. */
export function filtrarProductos(productos: Producto[], f: FiltrosCatalogo): Producto[] {
  const q = normalizar(f.texto);
  const r = productos.filter((p) => {
    if (p.disponible <= 0) return false;
    if (f.categoria !== 'Todas' && p.categoria !== f.categoria) return false;
    if (f.municipio && p.municipio !== f.municipio) return false;
    if (!q) return true;
    const texto = normalizar([p.nombre, p.municipio, p.productor?.finca ?? '', p.categoria].join(' '));
    return q.split(/\s+/).every((palabra) => texto.includes(palabra));
  });
  const orden = [...r];
  if (f.orden === 'precio-asc') orden.sort((a, b) => a.precio - b.precio);
  else if (f.orden === 'precio-desc') orden.sort((a, b) => b.precio - a.precio);
  else orden.sort((a, b) => b.creado.localeCompare(a.creado));
  return orden;
}
