import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Encabezado } from '../../components/Encabezado';
import { Cargando, EstadoVacio, MensajeError } from '../../components/EstadoVacio';
import { FiltrosCatalogo } from '../../components/FiltrosCatalogo';
import { Icono } from '../../components/Icono';
import { PiePagina } from '../../components/PiePagina';
import { TarjetaProducto } from '../../components/TarjetaProducto';
import { useProductos } from '../../hooks/useProductos';
import { useSesion } from '../../hooks/useSesion';
import { FILTROS_INICIALES, filtrarProductos } from '../../services/catalogo';
import type { FiltrosCatalogo as Filtros, Orden } from '../../types';

/** P01/P02 · Catálogo con búsqueda, filtros por categoría y municipio, y orden. */
export default function Catalogo() {
  const { productos, cargando, error, recargar } = useProductos();
  const { usuario } = useSesion();
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [texto, setTexto] = useState('');
  const cambiar = (f: Partial<Filtros>) => setFiltros((x) => ({ ...x, ...f }));
  const resultado = useMemo(() => filtrarProductos(productos, filtros), [productos, filtros]);
  const fincas = new Set(resultado.map((p) => p.productor_id)).size;
  const filtrado = filtros.texto || filtros.categoria !== 'Todas' || filtros.municipio;
  const titulo = filtrado
    ? [filtros.categoria !== 'Todas' ? filtros.categoria : 'Productos', filtros.municipio && `en ${filtros.municipio}`, filtros.texto && `· «${filtros.texto}»`].filter(Boolean).join(' ')
    : 'Cosechas disponibles esta semana';

  const buscar = (e: FormEvent) => { e.preventDefault(); cambiar({ texto }); };
  const limpiar = () => { setTexto(''); setFiltros(FILTROS_INICIALES); };

  return (
    <>
      <Encabezado />
      <section className="hero">
        <div className="wrap">
          <h1>Productos frescos, directo de la finca</h1>
          <p>Compra a productores de la Sabana de Bogotá. Pagas cuando recibes.</p>
          <form className="search" role="search" onSubmit={buscar}>
            <input className="input" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="¿Qué producto buscas? Ej.: fresa, Subachoque" aria-label="Buscar productos" />
            <button className="btn btn-primary"><Icono nombre="search" /><span className="label">Buscar</span></button>
          </form>
        </div>
      </section>
      <div className="wrap page">
        <FiltrosCatalogo filtros={filtros} cambiar={cambiar} />
        <div className="row between" style={{ margin: '28px 0 16px' }}>
          <div>
            <h2>{titulo}</h2>
            {!cargando && !error && <div className="muted small" aria-live="polite">{resultado.length} {resultado.length === 1 ? 'producto' : 'productos'} · {fincas} {fincas === 1 ? 'finca' : 'fincas'}</div>}
          </div>
          <label className="row small" style={{ gap: 8 }}>
            <span className="muted">Ordenar por</span>
            <select className="input" style={{ width: 'auto', height: 40 }} value={filtros.orden} onChange={(e) => cambiar({ orden: e.target.value as Orden })}>
              <option value="recientes">Más recientes</option>
              <option value="precio-asc">Menor precio</option>
              <option value="precio-desc">Mayor precio</option>
            </select>
          </label>
        </div>
        {cargando && <Cargando texto="Cargando cosechas…" />}
        {error && <MensajeError texto={error} reintentar={recargar} />}
        {!cargando && !error && (resultado.length > 0 ? (
          <div className="pgrid">{resultado.map((p) => <TarjetaProducto key={p.id} producto={p} />)}</div>
        ) : (
          <EstadoVacio titulo={`No encontramos ${filtros.texto ? `«${filtros.texto}»` : 'productos'}${filtros.municipio ? ` en ${filtros.municipio}` : ''}`} texto="Prueba con otro municipio cercano o revisa todas las categorías.">
            {filtros.municipio && <button className="chip" onClick={() => cambiar({ municipio: '' })}><Icono nombre="pin" tam={18} />Todos los municipios</button>}
            <button className="btn btn-secondary" onClick={limpiar}>Ver todo el catálogo</button>
          </EstadoVacio>
        ))}
        {usuario?.rol !== 'consumidor' && (
          <div className="band" style={{ marginTop: 32 }}>
            <Icono nombre="box" tam={40} color="var(--color-secondary-600)" />
            <div style={{ flex: 1 }}><h3>¿Eres productor? Vende tu cosecha sin intermediarios</h3><div className="muted">Publicar es gratis y no cobramos comisión. Tus clientes te pagan al recibir.</div></div>
            <Link className="btn btn-primary" to={usuario?.rol === 'productor' ? '/productor' : '/ingresar'} state={{ rol: 'productor', volver: '/productor' }}>{usuario?.rol === 'productor' ? 'Ir a mi panel' : 'Entrar como productor'}</Link>
          </div>
        )}
      </div>
      <PiePagina />
    </>
  );
}
