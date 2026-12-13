import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArteProducto } from '../../components/ArteProducto';
import { Encabezado } from '../../components/Encabezado';
import { Cargando, EstadoVacio, MensajeError } from '../../components/EstadoVacio';
import { Icono } from '../../components/Icono';
import { PiePagina } from '../../components/PiePagina';
import { LUGARES_ENTREGA } from '../../data/semilla';
import { useAviso } from '../../hooks/useAviso';
import { useProducto } from '../../hooks/useProductos';
import { useSesion } from '../../hooks/useSesion';
import { api } from '../../services/api';
import { codigoSolicitud, formatoCOP, formatoUnidad } from '../../services/formato';
import { hoyISO, validarSolicitud, type ErroresSolicitud } from '../../services/validaciones';

/** C01 · Formulario de solicitud de compra (HU-09 · RF-12, RF-13). Guarda la solicitud en la base de datos. */
export default function SolicitarCompra() {
  const { id } = useParams();
  const { producto: p, cargando } = useProducto(id);
  const { usuario } = useSesion();
  const aviso = useAviso();
  const ir = useNavigate();
  const [cantidad, setCantidad] = useState(1);
  const [fecha, setFecha] = useState('');
  const [lugar, setLugar] = useState('');
  const [telefono, setTelefono] = useState(usuario?.telefono ?? '');
  const [nota, setNota] = useState('');
  const [errores, setErrores] = useState<ErroresSolicitud>({});
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);

  if (cargando) return <><Encabezado /><div className="wrap page"><Cargando /></div></>;
  if (!p || !usuario) return <><Encabezado /><div className="wrap page"><EstadoVacio titulo="Este producto ya no está disponible"><Link className="btn btn-secondary" to="/">Volver al catálogo</Link></EstadoVacio></div></>;

  const total = (Number.isFinite(cantidad) ? cantidad : 0) * p.precio;

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const datos = { cantidad, fecha_entrega: fecha, lugar_entrega: lugar, consumidor_telefono: telefono.replace(/\D/g, '') };
    const errs = validarSolicitud(datos, p);
    setErrores(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`campo-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setEnviando(true); setErrorEnvio(null);
    try {
      const s = await api.crearSolicitud({ ...datos, producto_id: p.id, consumidor_id: usuario.id, consumidor_nombre: usuario.nombre, nota });
      aviso(`Solicitud ${codigoSolicitud(s.numero)} enviada a ${p.productor?.nombre ?? 'el productor'}`);
      ir('/mis-solicitudes', { state: { nueva: s.id } });
    } catch (err) {
      setErrorEnvio((err as Error).message);
      setEnviando(false);
    }
  };

  // Mejora de usabilidad (iteración 2): el error de un campo desaparece apenas el usuario lo corrige.
  const limpiar = (k: keyof ErroresSolicitud) => errores[k] && setErrores((e) => ({ ...e, [k]: undefined }));
  const campo = (k: keyof ErroresSolicitud) => ({ id: `campo-${k}`, 'aria-invalid': !!errores[k], 'aria-describedby': errores[k] ? `error-${k}` : undefined });
  const errorDe = (k: keyof ErroresSolicitud) => errores[k] && <div className="field-error" id={`error-${k}`}>{errores[k]}</div>;

  return (
    <>
      <Encabezado />
      <div className="wrap page" style={{ maxWidth: 1040 }}>
        <nav className="crumbs" aria-label="Ruta"><Link to={`/producto/${p.id}`}>{p.nombre}</Link> › Solicitar compra</nav>
        <h1 style={{ margin: '12px 0 24px' }}>Solicitar compra</h1>
        <div className="split">
          <form className="card pad" onSubmit={enviar} noValidate>
            {errorEnvio && <div style={{ marginBottom: 16 }}><MensajeError texto={errorEnvio} /></div>}
            {Object.values(errores).filter(Boolean).length > 1 && <div className="alert alert-error" role="alert" style={{ marginBottom: 16 }}><Icono nombre="info" tam={18} />Revisa los {Object.values(errores).filter(Boolean).length} campos marcados en rojo.</div>}
            <div className="fgrid">
              <div className="full">
                <label className="field-label" htmlFor="campo-cantidad">¿Cuánto necesitas? ({formatoUnidad(p.unidad, 2)}) <span className="required">*</span></label>
                <div className="qty">
                  <button type="button" className="btn btn-secondary btn-sm" aria-label="Restar uno" onClick={() => { setCantidad((c) => Math.max(1, c - 1)); limpiar('cantidad'); }}>−</button>
                  <input className="input" type="number" min={1} max={p.disponible} inputMode="numeric" value={Number.isNaN(cantidad) ? '' : cantidad} onChange={(e) => { setCantidad(parseInt(e.target.value, 10)); limpiar('cantidad'); }} {...campo('cantidad')} />
                  <button type="button" className="btn btn-secondary btn-sm" aria-label="Sumar uno" onClick={() => { setCantidad((c) => Math.min(p.disponible, (c || 0) + 1)); limpiar('cantidad'); }}>+</button>
                  <span className="muted small">de {p.disponible} disponibles</span>
                </div>
                {errorDe('cantidad')}
              </div>
              <div>
                <label className="field-label" htmlFor="campo-fecha_entrega">Fecha de entrega <span className="required">*</span></label>
                <input className="input" type="date" min={hoyISO()} value={fecha} onChange={(e) => { setFecha(e.target.value); limpiar('fecha_entrega'); }} {...campo('fecha_entrega')} />
                {errorDe('fecha_entrega') || <div className="help">Desde mañana. El productor confirma si puede.</div>}
              </div>
              <div>
                <label className="field-label" htmlFor="campo-lugar_entrega">Lugar de entrega <span className="required">*</span></label>
                <select className="input" value={lugar} onChange={(e) => { setLugar(e.target.value); limpiar('lugar_entrega'); }} {...campo('lugar_entrega')}>
                  <option value="">Elige un lugar</option>
                  {LUGARES_ENTREGA.map((l) => <option key={l}>{l}</option>)}
                </select>
                {errorDe('lugar_entrega')}
              </div>
              <div className="full">
                <label className="field-label" htmlFor="campo-consumidor_telefono">Tu celular (WhatsApp) <span className="required">*</span></label>
                <input className="input" type="tel" inputMode="numeric" autoComplete="tel" value={telefono} onChange={(e) => { setTelefono(e.target.value); limpiar('consumidor_telefono'); }} {...campo('consumidor_telefono')} />
                {errorDe('consumidor_telefono') || <div className="help">El productor lo verá solo si acepta tu solicitud.</div>}
              </div>
              <div className="full">
                <label className="field-label" htmlFor="nota">Nota para el productor (opcional)</label>
                <textarea id="nota" className="input" maxLength={200} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ej.: fresas no tan maduras, son para el domingo." />
              </div>
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 24, height: 56 }} disabled={enviando}>
              {enviando ? 'Enviando…' : `Enviar solicitud · ${formatoCOP(total)}`}
            </button>
            <p className="small muted" style={{ marginBottom: 0 }}><Icono nombre="shield" tam={16} /> No pagas nada ahora. Pagas al recibir el pedido.</p>
          </form>
          <aside className="card" style={{ overflow: 'hidden' }} aria-label="Resumen del pedido">
            <ArteProducto id={p.id} alt={`Foto de ${p.nombre}`} />
            <div className="pad stack">
              <div><b style={{ fontSize: 18 }}>{p.nombre}</b><div className="small muted">{p.productor?.finca} · {p.municipio}</div></div>
              <div className="row between"><span className="muted">Precio</span><span>{formatoCOP(p.precio)} / {formatoUnidad(p.unidad)}</span></div>
              <div className="row between"><span className="muted">Cantidad</span><span>{Number.isFinite(cantidad) ? cantidad : 0} {formatoUnidad(p.unidad, cantidad)}</span></div>
              <div className="row between" style={{ borderTop: '1px solid var(--color-ink-100)', paddingTop: 12 }}><b>Total a pagar al recibir</b><span className="price">{formatoCOP(total)}</span></div>
            </div>
          </aside>
        </div>
      </div>
      <PiePagina />
    </>
  );
}
