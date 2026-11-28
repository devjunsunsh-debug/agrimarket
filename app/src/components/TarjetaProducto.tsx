import { Link } from 'react-router-dom';
import type { Producto } from '../types';
import { formatoCOP, formatoUnidad } from '../services/formato';
import { ArteProducto } from './ArteProducto';
import { Icono } from './Icono';

export function TarjetaProducto({ producto: p }: { producto: Producto }) {
  const finca = p.productor?.finca ?? '';
  return (
    <Link className="card pcard" to={`/producto/${p.id}`} aria-label={`${p.nombre}, ${formatoCOP(p.precio)} por ${formatoUnidad(p.unidad)}, ${p.municipio}`}>
      <ArteProducto id={p.id} alt={`Foto de ${p.nombre}`} />
      <div className="body">
        <div className="name">{p.nombre}</div>
        <div className="loc"><Icono nombre="pin" tam={16} />{p.municipio}{finca && ` · ${finca}`}</div>
        <div className="row between" style={{ gap: 8 }}>
          <span className="price">{formatoCOP(p.precio)} <span className="small muted" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>/ {formatoUnidad(p.unidad)}</span></span>
          <span className="seal"><Icono nombre="shield" tam={14} />Contra entrega</span>
        </div>
      </div>
    </Link>
  );
}
