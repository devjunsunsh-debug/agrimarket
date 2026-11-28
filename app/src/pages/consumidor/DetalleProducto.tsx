import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArteProducto } from '../../components/ArteProducto';
import { Encabezado } from '../../components/Encabezado';
import { Cargando, EstadoVacio } from '../../components/EstadoVacio';
import { Icono } from '../../components/Icono';
import { PiePagina } from '../../components/PiePagina';
import { useProducto } from '../../hooks/useProductos';
import { useSesion } from '../../hooks/useSesion';
import { formatoCOP, formatoUnidad, iniciales } from '../../services/formato';

/** P03 · Detalle del producto con datos del productor y botón «Solicitar compra». */
export default function DetalleProducto() {
  const { id } = useParams();
  const { producto: p, cargando } = useProducto(id);
  const { usuario } = useSesion();
  const ir = useNavigate();
  const destino = `/producto/${id}/solicitar`;

  const solicitar = () => {
    if (usuario?.rol === 'consumidor') ir(destino);
    else ir('/ingresar', { state: { volver: destino, rol: 'consumidor' } });
  };

  return (
    <>
      <Encabezado />
      <div className="wrap page">
        {cargando ? <Cargando /> : !p ? (
          <EstadoVacio titulo="Este producto ya no está disponible" texto="Puede que el productor lo haya retirado."><Link className="btn btn-secondary" to="/">Volver al catálogo</Link></EstadoVacio>
        ) : (
          <>
            <nav className="crumbs" aria-label="Ruta"><Link to="/">Catálogo</Link> › {p.categoria} › {p.nombre}</nav>
            <div className="split" style={{ marginTop: 16 }}>
              <div><div className="card" style={{ overflow: 'hidden' }}><ArteProducto id={p.id} alt={`Foto de ${p.nombre}, ${p.productor?.finca}`} /></div></div>
              <div className="stack">
                <div><span className="chip" aria-pressed="true" style={{ height: 30, fontSize: 13, cursor: 'default' }}>{p.categoria}</span></div>
                <h1>{p.nombre}</h1>
                <div><span className="price" style={{ fontSize: 32 }}>{formatoCOP(p.precio)}</span> <span className="muted">por {formatoUnidad(p.unidad)}</span></div>
                <div className="row" style={{ gap: 10 }}>
                  <span className="badge badge-stock">Disponible: {p.disponible} {formatoUnidad(p.unidad, p.disponible)}</span>
                  <span className="seal" style={{ fontSize: 14, padding: '5px 12px' }}><Icono nombre="shield" tam={16} />Pago contra entrega: pagas al recibir</span>
                </div>
                <p style={{ margin: 0 }}>{p.descripcion}</p>
                {p.productor && (
                  <div className="card row" style={{ gap: 14, padding: 16 }}>
                    <span className="avatar" style={{ width: 52, height: 52, fontSize: 18 }}>{iniciales(p.productor.nombre)}</span>
                    <div style={{ flex: 1 }}><b>{p.productor.nombre}</b><div className="small muted"><Icono nombre="pin" tam={14} /> {p.productor.finca} · {p.municipio}</div><div className="small">{p.productor.descripcion}</div></div>
                  </div>
                )}
                {usuario?.rol === 'productor' ? (
                  <div className="alert alert-info"><Icono nombre="info" tam={18} />Estás con la cuenta de productor. Para solicitar, entra como consumidora.</div>
                ) : (
                  <button className="btn btn-primary btn-block" style={{ height: 56, fontSize: 17 }} onClick={solicitar}><Icono nombre="bag" />Solicitar compra</button>
                )}
                <div className="small muted"><Icono nombre="info" tam={16} /> Envías una solicitud; el productor la acepta y acuerdan la entrega por WhatsApp.</div>
              </div>
            </div>
          </>
        )}
      </div>
      <PiePagina />
    </>
  );
}
