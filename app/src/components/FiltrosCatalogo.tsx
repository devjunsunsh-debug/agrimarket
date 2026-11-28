import type { Categoria, FiltrosCatalogo as Filtros } from '../types';
import { MUNICIPIOS } from '../data/semilla';
import { Icono } from './Icono';

const CATEGORIAS: (Categoria | 'Todas')[] = ['Todas', 'Frutas', 'Verduras', 'Tubérculos', 'Lácteos'];

export function FiltrosCatalogo({ filtros, cambiar }: { filtros: Filtros; cambiar: (f: Partial<Filtros>) => void }) {
  return (
    <div className="row chips" role="group" aria-label="Filtrar por categoría y municipio">
      {CATEGORIAS.map((c) => (
        <button key={c} type="button" className="chip" aria-pressed={filtros.categoria === c} onClick={() => cambiar({ categoria: c })}>{c}</button>
      ))}
      <span aria-hidden="true" style={{ width: 1, height: 28, background: 'var(--color-ink-300)', margin: '0 4px' }} />
      <label className="chip" aria-pressed={!!filtros.municipio} style={{ paddingRight: 8 }}>
        <Icono nombre="pin" tam={18} />
        <span className="sr-only">Municipio</span>
        <select aria-label="Municipio" value={filtros.municipio} onChange={(e) => cambiar({ municipio: e.target.value })}
          style={{ border: 'none', background: 'transparent', fontWeight: 500, cursor: 'pointer' }}>
          <option value="">Todos los municipios</option>
          {MUNICIPIOS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
    </div>
  );
}
