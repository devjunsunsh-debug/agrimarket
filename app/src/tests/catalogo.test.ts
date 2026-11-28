import { describe, expect, it } from 'vitest';
import { PRODUCTORES, PRODUCTOS } from '../data/semilla';
import { FILTROS_INICIALES, filtrarProductos, normalizar } from '../services/catalogo';

const productos = PRODUCTOS.map((p) => ({ ...p, productor: PRODUCTORES.find((x) => x.id === p.productor_id) }));

describe('filtrarProductos (HU-03 buscar y filtrar)', () => {
  it('sin filtros devuelve todo, del más reciente al más antiguo', () => {
    const r = filtrarProductos(productos, FILTROS_INICIALES);
    expect(r).toHaveLength(8);
    expect(r[0].id).toBe('fresa');
  });
  it('filtra por categoría y municipio a la vez (misión M3 de Maze)', () => {
    const r = filtrarProductos(productos, { ...FILTROS_INICIALES, categoria: 'Frutas', municipio: 'Subachoque' });
    expect(r.map((p) => p.id).sort()).toEqual(['fresa', 'uchuva']);
  });
  it('la búsqueda ignora tildes y mayúsculas, y busca por finca', () => {
    expect(filtrarProductos(productos, { ...FILTROS_INICIALES, texto: 'FACATATIVA' }).map((p) => p.id)).toEqual(['papa']);
    expect(filtrarProductos(productos, { ...FILTROS_INICIALES, texto: 'el rosal' })).toHaveLength(2);
  });
  it('sin coincidencias devuelve una lista vacía', () => {
    expect(filtrarProductos(productos, { ...FILTROS_INICIALES, texto: 'aguacate hass' })).toEqual([]);
  });
  it('ordena por precio de menor a mayor', () => {
    const precios = filtrarProductos(productos, { ...FILTROS_INICIALES, orden: 'precio-asc' }).map((p) => p.precio);
    expect(precios).toEqual([...precios].sort((a, b) => a - b));
  });
  it('oculta productos agotados', () => {
    const agotado = { ...productos[0], disponible: 0 };
    expect(filtrarProductos([agotado], FILTROS_INICIALES)).toEqual([]);
  });
  it('normalizar quita tildes', () => {
    expect(normalizar('  Tubérculos ')).toBe('tuberculos');
  });
});
